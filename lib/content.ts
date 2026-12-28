/**
 * Editable content of the home page: menu, mindset shifts, pillars, e-books, trainings.
 * Change the texts here, the components only render them.
 */

export const NAV = [
  { href: "/#mission", label: "Mission" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#ebooks", label: "E-books" },
  { href: "/#formations", label: "Formations" },
  { href: "/#faq", label: "Questions" },
  { href: "/ff", label: "Fulfulde" },
  { href: "/inscription", label: "S'inscrire" },
];

/**
 * "From one mindset to another", worded from the five objectives of the brand guide.
 * To be validated by Yérima Na'ari.
 */
export const MINDSET_SHIFTS = [
  { from: "De la résignation", to: "à l'action" },
  { from: "Des croyances qui freinent", to: "à la confiance" },
  { from: "De l'argent qui file", to: "à l'épargne qui grandit" },
  { from: "De l'attente d'un emploi", to: "à la création de richesse" },
  { from: "De l'oubli de ses racines", to: "à la fierté de sa culture" },
];

export type Pillar = {
  icon: "landmark" | "lightbulb" | "wallet" | "trending" | "users";
  title: string;
  text: string;
};

/** The five objectives listed in the brand guide (charte graphique, p. 5). */
export const PILLARS: Pillar[] = [
  {
    icon: "landmark",
    title: "Valoriser notre culture",
    text: "Préserver et faire vivre le Fulfulde, les traditions et les valeurs du Grand Nord.",
  },
  {
    icon: "lightbulb",
    title: "Éveiller les consciences",
    text: "Défaire les croyances qui nous limitent et refuser la résignation face à la pauvreté.",
  },
  {
    icon: "wallet",
    title: "Apprendre à gérer l'argent",
    text: "Comprendre l'épargne, l'investissement et l'entrepreneuriat, avec des mots simples.",
  },
  {
    icon: "trending",
    title: "Gagner son autonomie",
    text: "Encourager les jeunes à entreprendre, créer de la richesse et bâtir leur patrimoine.",
  },
  {
    icon: "users",
    title: "Inspirer une génération",
    text: "Faire grandir une jeunesse africaine consciente, ambitieuse et maîtresse de son avenir.",
  },
];

export type Ebook = {
  slug: string;
  /** Shown on the cover. Keep short. */
  title: string;
  subtitle: string;
  /** Front cover, in /public. */
  cover?: string;
};

/**
 * E-book catalogue. Price and promotion are in `lib/offer.ts`.
 */
export const EBOOKS: Ebook[] = [
  {
    slug: "quitte-la-pauvrete",
    title: "Quitte la pauvreté, deviens quelqu'un qui possède",
    subtitle: "Eggou talakaakou, warta djaoumou ndjaoudi",
    cover: "/ebook/couverture-fr.jpg",
  },
];

export type Training = {
  title: string;
  text: string;
  icon: "sprout" | "wallet" | "briefcase" | "home";
};

/** Trainings in preparation (themes of the brand guide, p. 4). */
export const TRAININGS: Training[] = [
  {
    icon: "sprout",
    title: "Développement personnel",
    text: "Prendre confiance, se fixer des objectifs et tenir le cap.",
  },
  {
    icon: "wallet",
    title: "Éducation financière",
    text: "Budget, épargne, dettes : reprendre la main sur son argent.",
  },
  {
    icon: "briefcase",
    title: "Entrepreneuriat",
    text: "Passer de l'idée à une activité qui fait vivre.",
  },
  {
    icon: "home",
    title: "Construction du patrimoine",
    text: "Investir avec prudence et bâtir sur le long terme.",
  },
];

export const FAQ = [
  {
    q: "Combien coûte le livre ?",
    a: "3 000 FCFA pour une version, 5 000 FCFA pour deux, 7 000 FCFA pour les trois. Vous choisissez les langues : français, fulfulde, anglais.",
  },
  {
    q: "Qu'y a-t-il dans le livre ?",
    a: "Six étapes et dix chapitres, avec un exercice par chapitre, un cahier et un plan de trente jours. 60 pages en français et en anglais, 44 pages en fulfulde.",
  },
  {
    q: "Que comprend l'achat du livre ?",
    a: "Les versions choisies en PDF, l'accompagnement offert et l'accès au groupe WhatsApp : vous ne payez rien de plus.",
  },
  {
    q: "Le groupe WhatsApp est-il gratuit ?",
    a: "L'accès coûte 1 000 FCFA, payés une seule fois, pour réunir des personnes vraiment motivées. Il est offert quand vous achetez le livre.",
  },
  {
    q: "Comment payer et recevoir ?",
    a: "Remplissez le formulaire, puis payez par Mobile Money ou par carte bancaire. Dès que le paiement est confirmé, vous téléchargez le livre ou vous recevez le lien du groupe.",
  },
  {
    q: "Qui porte le projet Yérima Na'ari ?",
    a: "C'est M. AMS, connu sous le nom de Yérima Na'ari : un Camerounais originaire du village de Na'ari. Il porte lui-même le projet.",
  },
];
