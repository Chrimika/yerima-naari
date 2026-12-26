/**
 * The e-book offer: price, promotion and what comes with it.
 * The server always recomputes the price from here (never from the request).
 */

export const PRICE_PROMO_FCFA = 3000;
export const PRICE_FCFA = 5000;

/** End of the promotion: 31 January 2027 at midnight, Cameroon time (UTC+1, no daylight saving). */
export const PROMO_END_ISO = "2027-02-01T00:00:00+01:00";
export const PROMO_END_LABEL = "31 janvier à minuit";

/**
 * Online payment opens only when this is true AND the SasPay key is configured.
 * Keep false until the e-book exists.
 */
export const SALES_OPEN = false;

/**
 * The free support explained in Fulfulde. To be written by Yérima Na'ari:
 * the block stays hidden while this is empty.
 */
export const ACCOMPAGNEMENT_FULFULDE = "";

export const isPromo = (now: number = Date.now()) => now < Date.parse(PROMO_END_ISO);

export const ebookPrice = (now: number = Date.now()) => (isPromo(now) ? PRICE_PROMO_FCFA : PRICE_FCFA);

export function formatFcfa(n: number) {
  return `${new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, "\u00a0")}\u00a0FCFA`;
}
