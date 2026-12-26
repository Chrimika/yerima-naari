import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { verifyAdmin } from "@/lib/server/admin-auth";
import { reconcile, reconcilePending, REFERENCE_RE, REGISTRATIONS } from "@/lib/server/registrations";

export const maxDuration = 60;

const denied = () => Response.json({ error: "Accès refusé." }, { status: 401 });
const notReady = () => Response.json({ error: "La clé du serveur Firebase n'est pas encore en place." }, { status: 503 });

/** GET — the latest registrations (search and filters are done in the browser). */
export async function GET(request: Request) {
  if (!firebaseConfigured()) return notReady();
  if (!(await verifyAdmin(request))) return denied();
  await reconcilePending();
  const snap = await db().collection(REGISTRATIONS).orderBy("createdAt", "desc").limit(2000).get();
  return Response.json({ registrations: snap.docs.map((d) => d.data()) });
}

/** POST { reference, action: "verify" | "delivered", value? } */
export async function POST(request: Request) {
  if (!firebaseConfigured()) return notReady();
  if (!(await verifyAdmin(request))) return denied();
  const body = await request.json().catch(() => null);
  const reference = typeof body?.reference === "string" ? body.reference : "";
  if (!REFERENCE_RE.test(reference)) return Response.json({ error: "Référence invalide." }, { status: 400 });

  if (body.action === "verify") {
    return Response.json({ status: await reconcile(reference, "admin") });
  }
  if (body.action === "delivered") {
    await db().collection(REGISTRATIONS).doc(reference).update({ delivered: body.value === true });
    return Response.json({ ok: true });
  }
  return Response.json({ error: "Action inconnue." }, { status: 400 });
}
