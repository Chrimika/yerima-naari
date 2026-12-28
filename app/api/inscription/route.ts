import { randomBytes } from "crypto";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { clientIp, limited } from "@/lib/server/limit";
import { createCheckout, payerCountry, saspayConfigured } from "@/lib/server/saspay";
import { REGISTRATIONS, type Registration } from "@/lib/server/registrations";
import { FIELDS, fullName, GROUP_FIELDS, validate } from "@/lib/registration";
import { bookPrice, GROUP_PRICE_FCFA, parseLangs, SALES_OPEN, type Product } from "@/lib/offer";
import { EBOOK_FILES } from "@/lib/ebook";

export const maxDuration = 60;

const fail = (status: number, error: string, extra: object = {}) => Response.json({ error, ...extra }, { status });

/**
 * POST /api/inscription — public. Saves the form (book, or group access alone)
 * and, when sales are open, returns a SasPay payment page.
 *
 * Every field is re-validated here; the price is the server's (the body amount
 * is only compared with it); the return URL stays on our own site.
 */
export async function POST(request: Request) {
  try {
    if (!firebaseConfigured()) return fail(503, "Les inscriptions ne sont pas encore ouvertes.");
    if (limited(`form:${clientIp(request)}`, 8, 10 * 60_000)) {
      return fail(429, "Trop d'essais. Patientez quelques minutes puis réessayez.");
    }

    const raw = await request.text();
    if (raw.length > 20000) return fail(400, "Requête trop longue.");
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw) ?? {};
    } catch {
      return fail(400, "Requête invalide.");
    }
    // Honeypot: a field people never see. Bots fill it.
    if (body.website) return Response.json({ reference: "", checkoutUrl: null });

    const product: Product = body.product === "group" ? "group" : "book";
    const langs = product === "book" ? parseLangs(body.versions) : [];
    if (product === "book" && !langs.length) return fail(400, "Choisissez au moins une version du livre.");

    const { values, errors } = validate(body, product === "group" ? GROUP_FIELDS : FIELDS);
    const phone = parsePhoneNumberFromString(values.whatsapp || "", "CM");
    if (!errors.whatsapp && !phone?.isValid()) errors.whatsapp = "Numéro WhatsApp invalide.";
    if (Object.keys(errors).length) return fail(400, "Vérifiez les champs signalés.", { errors });
    values.whatsapp = phone!.number;

    if (body.consent !== true) return fail(400, "Cochez la case pour continuer.");

    // Never charge (or promise) an amount the visitor did not see.
    const amount = product === "group" ? GROUP_PRICE_FCFA : bookPrice(langs.length);
    if (Number(body.amount) !== amount) {
      return fail(409, "Le prix a changé. Rechargez la page pour voir le nouveau montant.");
    }

    // Unguessable: the reference is also the key of the return page.
    const reference = `yeri_${Date.now().toString(36)}_${randomBytes(12).toString("hex")}`;
    const payer = payerCountry(values.whatsapp);
    const pay = SALES_OPEN && saspayConfigured();
    const now = new Date().toISOString();
    const registration: Registration = {
      reference,
      answers: values,
      product,
      ...(product === "book" && { langs }),
      amount,
      currency: payer.currency,
      status: pay ? "pending" : "registered",
      createdAt: now,
      consentAt: now,
    };
    const doc = db().collection(REGISTRATIONS).doc(reference);
    await doc.set(registration);
    if (!pay) return Response.json({ reference, checkoutUrl: null });

    const returnUrl = new URL(product === "group" ? "/groupe" : "/inscription", new URL(request.url).origin);
    returnUrl.searchParams.set("ref", reference);
    try {
      const session = await createCheckout({
        amount: amount.toFixed(2),
        currency: payer.currency,
        country: payer.country,
        customer_email: values.email,
        customer_name: fullName(values),
        description:
          product === "group"
            ? "Accès au groupe WhatsApp Yérima Na'ari"
            : `Livre Yérima Na'ari (${langs.map((l) => EBOOK_FILES[l].inFrench).join(", ")}) et accompagnement offert`,
        return_url: returnUrl.toString(),
        metadata: { reference, kind: "yerima" },
      });
      if (session.id) await doc.update({ saspaySessionId: session.id });
      return Response.json({ reference, checkoutUrl: session.checkout_url });
    } catch (error) {
      console.error("[inscription] SasPay:", error);
      await doc.update({ status: "failed" });
      return fail(502, "Le paiement n'a pas pu être préparé. Réessayez dans un instant.");
    }
  } catch (error) {
    console.error("[inscription]", error);
    return fail(500, "Une erreur est survenue. Réessayez dans un instant.");
  }
}
