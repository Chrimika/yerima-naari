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
  status: "bientot" | "disponible";
};

/**
 * E-book catalogue. Price and promotion are in `lib/offer.ts`.
 */
export const EBOOKS: Ebook[] = [
  {
    slug: "ebook-1",
    title: "Le premier e-book",
    subtitle: "Titre dévoilé très bientôt",
    status: "bientot",
  },
];

/** What the e-books will cover (themes of the brand guide). */
export const EBOOK_THEMES = [
  "Changer sa façon de voir l'argent",
  "Épargner, même avec peu",
  "Lancer une activité qui rapporte",
  "Construire un patrimoine pour sa famille",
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
    q: "Le groupe WhatsApp est-il gratuit ?",
    a: "Oui. Il suffit d'ouvrir le lien et d'appuyer sur « Rejoindre le groupe ».",
  },
  {
    q: "Quand sortira le premier e-book ?",
    a: "Très bientôt. Vous pouvez déjà vous inscrire sur le site ; la sortie sera aussi annoncée dans le groupe WhatsApp.",
  },
  {
    q: "Que comprend l'achat de l'e-book ?",
    a: "L'e-book et un accompagnement offert : vous ne payez rien de plus pour être accompagné.",
  },
  {
    q: "Comment pourrai-je payer les e-books et formations ?",
    a: "Par Mobile Money ou par carte bancaire, directement sur ce site, dès l'ouverture des ventes.",
  },
  {
    q: "Qui porte le projet Yérima Na'ari ?",
    a: "Yérima Na'ari, jeune Camerounais originaire du village de Na'ari. Le projet est porté par M. AMS.",
  },
];
