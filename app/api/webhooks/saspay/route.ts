import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { validSignature } from "@/lib/server/saspay";
import { reconcile, REFERENCE_RE, REGISTRATIONS } from "@/lib/server/registrations";

export const maxDuration = 60;

const str = (v: unknown) => (typeof v === "string" && v.length > 0 && v.length < 200 ? v : "");
const obj = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});

/**
 * POST /api/webhooks/saspay — the payload is only a hint: the status is always
 * read again from SasPay, so a forged call can never mark anything as paid.
 * With SASPAY_WEBHOOK_SECRET set, the signature is required too.
 */
export async function POST(request: Request) {
  if (!firebaseConfigured()) return Response.json({ received: false }, { status: 503 });
  try {
    const raw = await request.text();
    const secret = process.env.SASPAY_WEBHOOK_SECRET;
    if (secret) {
      const signature = request.headers.get("x-webhook-signature") ?? "";
      const timestamp = request.headers.get("x-webhook-timestamp") ?? "";
      if (!validSignature(raw, signature, timestamp, secret)) {
        return Response.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    const data = obj(obj(JSON.parse(raw)).data);
    const session = obj(data.checkout_session);
    let reference = [obj(data.metadata).reference, obj(session.metadata).reference, data.reference]
      .map(str)
      .find((v) => REFERENCE_RE.test(v));

    if (!reference) {
      for (const id of [data.checkout_session_id, session.id, data.session_id, data.id].map(str).filter(Boolean)) {
        const snap = await db().collection(REGISTRATIONS).where("saspaySessionId", "==", id).limit(1).get();
        if (!snap.empty) {
          reference = snap.docs[0].id;
          break;
        }
      }
    }

    // Acknowledge unknown events so SasPay does not retry them forever.
    if (!reference) return Response.json({ received: true, matched: false });
    return Response.json({ received: true, status: await reconcile(reference, "webhook") });
  } catch (error) {
    console.error("[SasPay webhook]", error);
    return Response.json({ error: "Internal error" }, { status: 500 });
  }
}
