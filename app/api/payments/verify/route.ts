import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { readGroupLink } from "@/lib/server/group";
import { clientIp, limited } from "@/lib/server/limit";
import { reconcile, REFERENCE_RE, REGISTRATIONS } from "@/lib/server/registrations";
import { purchaseOf } from "@/lib/offer";

export const maxDuration = 60;

/**
 * POST /api/payments/verify { reference } — called by the return page.
 * The reference is unguessable: it is the buyer's key. Once paid, the answer
 * says what was bought and gives the group invite link.
 */
export async function POST(request: Request) {
  if (!firebaseConfigured()) return Response.json({ status: "error" }, { status: 503 });
  if (limited(`verify:${clientIp(request)}`, 40, 10 * 60_000)) {
    return Response.json({ status: "error" }, { status: 429 });
  }
  const body = await request.json().catch(() => null);
  const reference = typeof body?.reference === "string" ? body.reference : "";
  if (!REFERENCE_RE.test(reference)) return Response.json({ status: "not_found" }, { status: 400 });
  try {
    const status = await reconcile(reference, "return");
    if (status !== "paid") return Response.json({ status });
    const registration = (await db().collection(REGISTRATIONS).doc(reference).get()).data() ?? {};
    return Response.json({ status, ...purchaseOf(registration), groupUrl: await readGroupLink() });
  } catch (error) {
    console.error("[verify]", error);
    return Response.json({ status: "error" }, { status: 500 });
  }
}
