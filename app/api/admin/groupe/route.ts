import { firebaseConfigured } from "@/lib/server/firebase-admin";
import { verifyAdmin } from "@/lib/server/admin-auth";
import { cleanGroupLink, readGroupLink, writeGroupLink } from "@/lib/server/group";

export const maxDuration = 60;

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** GET — the invite link buyers receive. */
export async function GET(request: Request) {
  if (!firebaseConfigured()) return fail(503, "La clé du serveur Firebase n'est pas encore en place.");
  if (!(await verifyAdmin(request))) return fail(401, "Accès refusé.");
  return Response.json({ url: await readGroupLink() });
}

/** POST { url } — a new invite link (after resetting it in WhatsApp). */
export async function POST(request: Request) {
  if (!firebaseConfigured()) return fail(503, "La clé du serveur Firebase n'est pas encore en place.");
  const email = await verifyAdmin(request);
  if (!email) return fail(401, "Accès refusé.");
  const url = cleanGroupLink((await request.json().catch(() => null))?.url);
  if (!url) return fail(400, "Collez le lien d'invitation du groupe (https://chat.whatsapp.com/…).");
  await writeGroupLink(url, email);
  return Response.json({ url });
}
