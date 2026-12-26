import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { clientIp, limited } from "@/lib/server/limit";
import { readEbook } from "@/lib/server/ebook";
import { reconcile, REFERENCE_RE, REGISTRATIONS } from "@/lib/server/registrations";
import { EBOOK_FILES } from "@/lib/ebook";

export const maxDuration = 60;

const fail = (status: number, message: string) =>
  new Response(message, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

/**
 * GET /api/ebook?ref=…&lang=fr|en — the book, only for a paid registration.
 * The unguessable reference is the buyer's key; the payment status is ours (or
 * read again from SasPay), never something the visitor says.
 */
export async function GET(request: Request) {
  if (!firebaseConfigured()) return fail(503, "Indisponible pour le moment.");
  if (limited(`ebook:${clientIp(request)}`, 20, 10 * 60_000)) return fail(429, "Patientez quelques minutes puis réessayez.");
  const url = new URL(request.url);
  const reference = url.searchParams.get("ref") ?? "";
  const lang = url.searchParams.get("lang") === "en" ? "en" : "fr";
  if (!REFERENCE_RE.test(reference)) return fail(404, "Lien invalide.");

  try {
    if ((await reconcile(reference, "return")) !== "paid") return fail(403, "Paiement non confirmé pour ce lien.");
    const file = await readEbook(lang);
    if (!file) return fail(503, "Le livre n'est pas disponible. Écrivez-nous sur WhatsApp.");

    await db()
      .collection(REGISTRATIONS)
      .doc(reference)
      .update({ delivered: true, downloadedAt: new Date().toISOString() })
      .catch((error: unknown) => console.error("[ebook] mark delivered:", error));

    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${EBOOK_FILES[lang].filename}"`,
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch (error) {
    console.error("[ebook]", error);
    return fail(500, "Une erreur est survenue. Réessayez dans un instant.");
  }
}
