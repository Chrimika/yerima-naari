import { randomBytes } from "crypto";
import { db } from "@/lib/server/firebase-admin";
import { REGISTRATIONS } from "@/lib/server/registrations";
import { formatFcfa } from "@/lib/offer";
import { walletOf, type Withdrawal } from "@/lib/wallet";

/**
 * SERVER ONLY. No stored balance to keep in step: it is always computed from the
 * paid registrations and the withdrawals.
 */

const WITHDRAWALS = "withdrawals";
/** Every write to a withdrawal goes through this document, one at a time. */
const lock = () => db().collection("wallet").doc("lock");

async function earned() {
  const snap = await db().collection(REGISTRATIONS).where("status", "==", "paid").get();
  return snap.docs.reduce((total, d) => total + (Number(d.data().amount) || 0), 0);
}

export async function readWallet() {
  const [total, snap] = await Promise.all([earned(), db().collection(WITHDRAWALS).orderBy("createdAt", "desc").get()]);
  const withdrawals = snap.docs.map((d) => d.data() as Withdrawal);
  return { wallet: walletOf(total, withdrawals), withdrawals };
}

/**
 * Two requests sent at once cannot both pass the checks. The sales total is read
 * outside the transaction: a paid registration never goes back, so it can only be
 * too low, never too high.
 */
export async function createWithdrawal(
  input: Pick<Withdrawal, "amount" | "operator" | "phone" | "holder">,
  requestedBy: string
): Promise<{ withdrawal: Withdrawal } | { error: string }> {
  const total = await earned();
  const ref = db().collection(WITHDRAWALS).doc(`ret_${Date.now().toString(36)}_${randomBytes(6).toString("hex")}`);
  return db().runTransaction(async (tx) => {
    await tx.get(lock());
    const list = (await tx.get(db().collection(WITHDRAWALS))).docs.map((d) => d.data() as Withdrawal);
    if (list.some((w) => w.status === "pending")) return { error: "Une demande est déjà en attente." };
    const { available } = walletOf(total, list);
    if (input.amount > available) return { error: `Solde insuffisant : ${formatFcfa(available)} disponibles.` };

    const withdrawal: Withdrawal = {
      ...input,
      id: ref.id,
      status: "pending",
      requestedBy,
      createdAt: new Date().toISOString(),
    };
    tx.set(ref, withdrawal);
    tx.set(lock(), { updatedAt: withdrawal.createdAt });
    return { withdrawal };
  });
}

/** A pending request gets its final state once; a settled one never changes again. */
export async function settleWithdrawal(
  id: string,
  status: "paid" | "rejected" | "cancelled",
  processedBy: string,
  note: string
): Promise<{ ok: true } | { error: string }> {
  const ref = db().collection(WITHDRAWALS).doc(id);
  return db().runTransaction(async (tx) => {
    await tx.get(lock());
    const snap = await tx.get(ref);
    if (!snap.exists) return { error: "Demande introuvable." };
    if ((snap.data() as Withdrawal).status !== "pending") return { error: "Cette demande a déjà été traitée." };
    const processedAt = new Date().toISOString();
    tx.update(ref, { status, processedBy, processedAt, ...(note ? { note } : {}) });
    tx.set(lock(), { updatedAt: processedAt });
    return { ok: true };
  });
}
