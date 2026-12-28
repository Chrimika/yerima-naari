import { db } from "@/lib/server/firebase-admin";
import type { Lang, Product } from "@/lib/offer";
import { getCheckout, saspayConfigured } from "@/lib/server/saspay";

/** SERVER ONLY. One document per submitted form: `registrations/{reference}`. */

export const REGISTRATIONS = "registrations";
export const REFERENCE_RE = /^yeri_[a-z0-9]{6,12}_[a-f0-9]{24}$/;

export type Registration = {
  reference: string;
  answers: Record<string, string>;
  /** Absent on the first registrations: see `purchaseOf` in lib/offer. */
  product?: Product;
  /** Book versions bought. */
  langs?: Lang[];
  amount: number;
  currency: string;
  /** "registered": form only, no online payment. */
  status: "registered" | "pending" | "paid" | "cancelled" | "failed";
  createdAt: string;
  consentAt: string;
  paidAt?: string;
  verifiedBy?: "return" | "webhook" | "admin";
  saspaySessionId?: string;
  /** E-book sent and support started (ticked by the admin). */
  delivered?: boolean;
  /** Last time the buyer downloaded the book. */
  downloadedAt?: string;
};

export type PaymentState = Registration["status"] | "not_found" | "mismatch" | "error";

/**
 * Ask SasPay for the real status and apply it. The status never comes from the
 * caller, so this is safe to call from the return page, the webhook or the admin.
 */
export async function reconcile(reference: string, verifiedBy: "return" | "webhook" | "admin"): Promise<PaymentState> {
  const ref = db().collection(REGISTRATIONS).doc(reference);
  const snap = await ref.get();
  if (!snap.exists) return "not_found";
  const r = snap.data() as Registration;
  if (r.status === "paid" || !r.saspaySessionId) return r.status;

  let session;
  try {
    session = await getCheckout(r.saspaySessionId);
  } catch (error) {
    console.error("[SasPay] lookup failed:", reference, error);
    return "error";
  }

  if (session.status === "PAID") {
    // Never accept less than the amount the session was created with.
    if (session.amount + 0.5 < r.amount) {
      console.error("[SasPay] amount mismatch:", { reference, expected: r.amount, paid: session.amount });
      return "mismatch";
    }
    await ref.update({ status: "paid", verifiedBy, paidAt: session.paidAt || new Date().toISOString() });
    return "paid";
  }

  if (session.status === "EXPIRED" || session.status === "CANCELLED") {
    await ref.update({ status: "cancelled" });
    return "cancelled";
  }
  return "pending";
}

/**
 * Buyers do not always come back to the site after paying on their phone: the
 * admin pages ask SasPay about the payments still open, so the balance is right.
 */
export async function reconcilePending(): Promise<void> {
  if (!saspayConfigured()) return;
  try {
    const open = await db().collection(REGISTRATIONS).where("status", "==", "pending").limit(40).get();
    await Promise.allSettled(open.docs.map((d) => reconcile(d.id, "admin")));
  } catch (error) {
    console.error("[reconcile pending]", error);
  }
}
