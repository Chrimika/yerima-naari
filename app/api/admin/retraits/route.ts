import { parsePhoneNumberFromString } from "libphonenumber-js";
import { firebaseConfigured } from "@/lib/server/firebase-admin";
import { roleOf, verifyAdmin } from "@/lib/server/admin-auth";
import { createWithdrawal, readWallet, settleWithdrawal } from "@/lib/server/wallet";
import { notifyManager } from "@/lib/server/notify";
import { reconcilePending } from "@/lib/server/registrations";
import { cleanText } from "@/lib/registration";
import { formatFcfa } from "@/lib/offer";
import { MIN_WITHDRAWAL, OPERATORS } from "@/lib/wallet";

export const maxDuration = 60;

const fail = (status: number, error: string) => Response.json({ error }, { status });
const notReady = () => fail(503, "La clé du serveur Firebase n'est pas encore en place.");

/** GET — balance, withdrawals and what this account may do. */
export async function GET(request: Request) {
  if (!firebaseConfigured()) return notReady();
  const email = await verifyAdmin(request);
  if (!email) return fail(401, "Accès refusé.");
  await reconcilePending();
  return Response.json({ role: roleOf(email), ...(await readWallet()) });
}

/**
 * POST { action: "request", amount, operator, phone, holder }  — project owner
 *      { action: "cancel", id }                                — project owner
 *      { action: "pay" | "reject", id, note? }                 — site manager
 * The role comes from the signed-in account, never from the body.
 */
export async function POST(request: Request) {
  if (!firebaseConfigured()) return notReady();
  const email = await verifyAdmin(request);
  if (!email) return fail(401, "Accès refusé.");
  const role = roleOf(email);
  const body = await request.json().catch(() => null);
  const action = body?.action;

  if (action === "request") {
    if (role !== "owner") return fail(403, "Seul le porteur du projet peut demander un retrait.");
    const amount = Number(body.amount);
    if (!Number.isInteger(amount) || amount < MIN_WITHDRAWAL) {
      return fail(400, `Le retrait minimum est de ${formatFcfa(MIN_WITHDRAWAL)}, sans centimes.`);
    }
    const operator = cleanText(body.operator, 40);
    if (!OPERATORS.includes(operator)) return fail(400, "Choisissez l'opérateur.");
    const phone = parsePhoneNumberFromString(cleanText(body.phone, 24), "CM");
    if (!phone?.isValid()) return fail(400, "Numéro de réception invalide.");
    const holder = cleanText(body.holder, 80);
    if (!holder) return fail(400, "Indiquez le nom du compte Mobile Money.");

    const result = await createWithdrawal({ amount, operator, phone: phone.number, holder }, email);
    if ("error" in result) return fail(409, result.error);
    await notifyManager(
      `Retrait à valider : ${formatFcfa(amount)}`,
      `Une demande de retrait attend votre validation.\n\nMontant : ${formatFcfa(amount)}\n${operator} : ${phone.number}\nNom du compte : ${holder}\n\nEnvoyez l'argent, puis validez ici : ${new URL("/admin", request.url)}`
    );
    return Response.json({ ok: true });
  }

  const allowed = action === "cancel" ? "owner" : action === "pay" || action === "reject" ? "manager" : null;
  if (!allowed) return fail(400, "Action inconnue.");
  if (role !== allowed) return fail(403, "Ce compte ne peut pas faire cette action.");
  const id = typeof body.id === "string" && /^ret_[a-z0-9]+_[a-f0-9]{12}$/.test(body.id) ? body.id : "";
  if (!id) return fail(400, "Demande invalide.");
  const status = action === "pay" ? "paid" : action === "reject" ? "rejected" : "cancelled";
  const result = await settleWithdrawal(id, status, email, cleanText(body.note, 200));
  return "error" in result ? fail(409, result.error) : Response.json({ ok: true });
}
