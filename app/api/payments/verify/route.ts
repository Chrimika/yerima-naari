import { firebaseConfigured } from "@/lib/server/firebase-admin";
import { clientIp, limited } from "@/lib/server/limit";
import { reconcile, REFERENCE_RE } from "@/lib/server/registrations";

export const maxDuration = 60;

/**
 * POST /api/payments/verify { reference } — called by the return page.
 * The reference is unguessable and the answer is only the payment status.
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
    return Response.json({ status: await reconcile(reference, "return") });
  } catch (error) {
    console.error("[verify]", error);
    return Response.json({ status: "error" }, { status: 500 });
  }
}
