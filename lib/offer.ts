/**
 * What is sold and at what price.
 * The server always recomputes the price from here (never from the request).
 */

export const LANGS = ["fr", "ff", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** The book: price for one, two or three versions. */
export const PACK_PRICES = [3000, 5000, 7000] as const;
export const BOOK_FROM_FCFA = PACK_PRICES[0];
export const bookPrice = (versions: number): number => PACK_PRICES[versions - 1];

/** Access to the WhatsApp group alone; included with any book purchase. */
export const GROUP_PRICE_FCFA = 1000;

export type Product = "book" | "group";

/** The valid versions of a request, each once, in the site's order. */
export const parseLangs = (input: unknown): Lang[] =>
  Array.isArray(input) ? LANGS.filter((l) => input.includes(l)) : [];

/** What a registration bought. The first buyers (27 Dec 2026) got the French and English book. */
export function purchaseOf(r: { product?: Product; langs?: Lang[] }): { product: Product; langs: Lang[] } {
  if (r.product === "group") return { product: "group", langs: [] };
  return { product: "book", langs: r.langs ?? ["fr", "en"] };
}

/**
 * Online payment opens only when this is true AND the SasPay key is configured.
 */
export const SALES_OPEN = true;

/**
 * The free support explained in Fulfulde. To be written by Yérima Na'ari:
 * the block stays hidden while this is empty.
 */
export const ACCOMPAGNEMENT_FULFULDE = "";

export function formatFcfa(n: number) {
  return `${new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, "\u00a0")}\u00a0FCFA`;
}
