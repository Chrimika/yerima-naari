/**
 * The registration form: one list of fields, used by the page and by the server.
 * Edit FIELDS only; the page, the validation, the admin table and the CSV export
 * follow. Questions adapted from the example membership form given by the project.
 * Rule: one-tap choices are required, long texts are optional.
 */

export type Field = {
  name: string;
  step: number;
  label: string;
  /** Short name for the admin screen and the CSV header. */
  short?: string;
  /** "choice": one answer among buttons. */
  type: "text" | "tel" | "email" | "choice" | "textarea";
  required: boolean;
  /** Maximum length (text fields). */
  max?: number;
  options?: string[];
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
};

export const STEPS = [
  { title: "Vos contacts", text: "Pour savoir qui vous êtes et comment vous joindre." },
  { title: "Votre activité", text: "Ce que vous faites aujourd'hui, ou voulez faire." },
  {
    title: "Votre parcours",
    text: "Tout est facultatif : ne partagez que ce que vous voulez. Plus vous en dites, mieux nous vous accompagnons.",
  },
  { title: "Vos objectifs", text: "Pour préparer votre accompagnement offert." },
];

const story = (name: string, label: string, short: string): Field => ({
  name,
  step: 2,
  label,
  short,
  type: "textarea",
  required: false,
  max: 700,
});

export const FIELDS: Field[] = [
  { name: "firstName", step: 0, label: "Prénom", type: "text", required: true, max: 50, autoComplete: "given-name" },
  { name: "lastName", step: 0, label: "Nom de famille", type: "text", required: true, max: 50, autoComplete: "family-name" },
  { name: "sex", step: 0, label: "Sexe", type: "choice", required: true, options: ["Homme", "Femme"] },
  {
    name: "age",
    step: 0,
    label: "Âge",
    type: "choice",
    required: true,
    options: ["Moins de 18 ans", "18 à 25 ans", "26 à 35 ans", "36 à 45 ans", "Plus de 45 ans"],
  },
  {
    name: "whatsapp",
    step: 0,
    label: "Numéro WhatsApp",
    type: "tel",
    required: true,
    max: 24,
    placeholder: "6 78 99 02 61",
    hint: "Nous vous contacterons sur ce numéro. Hors Cameroun, commencez par +.",
    autoComplete: "tel",
  },
  { name: "email", step: 0, label: "Adresse e-mail", type: "email", required: true, max: 120, autoComplete: "email" },
  { name: "city", step: 0, label: "Ville ou village", type: "text", required: true, max: 60, autoComplete: "address-level2" },
  { name: "country", step: 0, label: "Pays", type: "text", required: true, max: 40, autoComplete: "country-name" },

  {
    name: "occupation",
    step: 1,
    label: "Profession",
    type: "choice",
    required: true,
    options: [
      "Élève ou étudiant",
      "Salarié",
      "Commerçant",
      "Agriculteur ou éleveur",
      "Entrepreneur",
      "Freelance",
      "En recherche d'emploi",
      "Autre",
    ],
  },
  {
    name: "sector",
    step: 1,
    label: "Dans quel secteur travaillez-vous, ou voulez-vous travailler ?",
    short: "Secteur",
    type: "choice",
    required: true,
    options: [
      "Agriculture, élevage et agroalimentaire",
      "Commerce et distribution",
      "Santé",
      "Éducation et formation",
      "Finance et investissement",
      "Technologie et numérique",
      "Mode, beauté et textile",
      "Immobilier et construction",
      "Communication et médias",
      "Transport et logistique",
      "Services aux entreprises",
      "Autre",
    ],
  },
  {
    name: "stage",
    step: 1,
    label: "Où en est votre activité ?",
    short: "Niveau de l'activité",
    type: "choice",
    required: true,
    options: [
      "Pas encore d'activité",
      "Une idée à structurer",
      "Projet en lancement",
      "Activité qui fonctionne",
      "Entreprise en croissance",
      "Entreprise avec une équipe",
      "Plusieurs activités",
    ],
  },
  {
    name: "social",
    step: 1,
    label: "Lien de votre page Facebook, TikTok ou professionnelle",
    short: "Page ou réseau social",
    type: "text",
    required: false,
    max: 200,
  },

  story("background", "Présentez en quelques mots votre parcours familial ou personnel", "Parcours"),
  story("challenge", "Quel a été le plus grand défi de votre vie ?", "Plus grand défi"),
  story("reaction", "Comment avez-vous réagi ? Qu'avez-vous fait ?", "Réaction au défi"),
  story("firstMoney", "Votre première expérience pour gagner de l'argent ou entreprendre", "Première expérience"),
  story("lesson", "La principale leçon que vous en avez tirée", "Leçon tirée"),
  story("situation", "Votre situation actuelle : études, emploi, projet en cours", "Situation actuelle"),

  {
    name: "goal",
    step: 3,
    label: "Votre objectif prioritaire",
    short: "Objectif",
    type: "choice",
    required: true,
    options: [
      "Structurer mon activité",
      "Augmenter mes revenus",
      "Lancer une nouvelle activité",
      "Développer ma clientèle",
      "Améliorer ma visibilité",
      "Trouver des partenaires",
      "Suivre des formations pratiques",
      "Développer mon réseau",
      "Trouver des investissements",
      "Autre",
    ],
  },
  {
    name: "support",
    step: 3,
    label: "Quel accompagnement vous serait le plus utile ?",
    short: "Accompagnement souhaité",
    type: "choice",
    required: true,
    options: [
      "Structurer mon entreprise",
      "Stratégie commerciale",
      "Marketing et communication",
      "Gestion de l'argent",
      "Développement personnel et leadership",
      "Recherche de financement",
      "Mise en relation",
      "Suivi régulier",
      "Avoir plusieurs revenus",
      "Autre",
    ],
  },
  {
    name: "ambition",
    step: 3,
    label: "Qu'aimeriez-vous accomplir grâce à ce programme ?",
    short: "Ce que la personne veut accomplir",
    type: "textarea",
    required: false,
    max: 700,
  },
  {
    name: "availability",
    step: 3,
    label: "Participerez-vous aux rencontres et aux projets du groupe ?",
    short: "Participation",
    type: "choice",
    required: true,
    options: ["Oui, pleinement", "Oui, selon mes disponibilités", "Pour certaines activités", "Pas pour le moment"],
  },
];

export type Values = Record<string, string>;

/** The short form to join the group alone. */
export const GROUP_FIELDS = FIELDS.filter((f) => ["firstName", "lastName", "whatsapp", "email", "city"].includes(f.name));

export const fullName = (a: Values) => [a.firstName, a.lastName].filter(Boolean).join(" ");

const EMAIL_RE = /^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

/** Trim, collapse spaces, strip control characters, cut to length. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim()
    .slice(0, max);
}

/** Checks everything except the phone format (done on the server). */
export function validate(input: Record<string, unknown>, fields: Field[] = FIELDS): { values: Values; errors: Values } {
  const values: Values = {};
  const errors: Values = {};
  for (const f of fields) {
    const v = cleanText(input[f.name], f.max ?? 80);
    values[f.name] = f.type === "email" ? v.toLowerCase() : v;
    if (!v) {
      if (f.required) errors[f.name] = "Ce champ est obligatoire.";
    } else if (f.type === "email" && !EMAIL_RE.test(v.toLowerCase())) {
      errors[f.name] = "Adresse e-mail invalide.";
    } else if (f.type === "choice" && !f.options?.includes(v)) {
      errors[f.name] = "Choisissez une réponse dans la liste.";
    }
  }
  return { values, errors };
}
