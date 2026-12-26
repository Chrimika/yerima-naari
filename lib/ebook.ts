/** The book's digital versions. The Fulfulde one is not proofread yet: not sold. */
export const EBOOK_FILES = {
  fr: { label: "Français", filename: "Quitte-la-pauvrete-Yerima-Naari.pdf" },
  en: { label: "English", filename: "Leave-poverty-behind-Yerima-Naari.pdf" },
} as const;

export type EbookLang = keyof typeof EBOOK_FILES;

/** Where the browser keeps the reference of a started payment, to find the book again. */
export const PURCHASE_KEY = "yeri-achat";
