import type { Lang } from "@/lib/offer";

/** The three versions of the book: how each is named, shown and downloaded. */
export const EBOOK_FILES: Record<
  Lang,
  { label: string; inFrench: string; title: string; cover: string; pages: number; filename: string }
> = {
  fr: {
    label: "Français",
    inFrench: "français",
    title: "Quitte la pauvreté, deviens quelqu'un qui possède",
    cover: "/ebook/couverture-fr.jpg",
    pages: 60,
    filename: "Quitte-la-pauvrete-Yerima-Naari.pdf",
  },
  ff: {
    label: "Fulfulde",
    inFrench: "fulfulde",
    title: "Eggou talakaakou, warta djaoumou ndjaoudi",
    cover: "/ebook/couverture-ff.jpg",
    pages: 44,
    filename: "Eggou-talakaakou-Yerima-Naari.pdf",
  },
  en: {
    label: "English",
    inFrench: "anglais",
    title: "Leave poverty behind, become an owner",
    cover: "/ebook/couverture-en.jpg",
    pages: 60,
    filename: "Leave-poverty-behind-Yerima-Naari.pdf",
  },
};

/** Where the browser keeps the reference of a started payment, to find the purchase again. */
export const PURCHASE_KEY = "yeri-achat";
export const GROUP_PURCHASE_KEY = "yeri-groupe";
