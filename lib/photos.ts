/**
 * Every photo of the site, with its credit (shown in the footer).
 * Stock and Wikimedia photos: the people shown are NOT members of Yérima Na'ari.
 * Replace them with Yérima's own photos (with the consent of the people) when available.
 */
import puits from "@/public/photos/puits.jpg";
import pompe from "@/public/photos/pompe.jpg";
import soleil from "@/public/photos/soleil.jpg";
import peule from "@/public/photos/peule.jpg";
import classe from "@/public/photos/classe.jpg";
import marche from "@/public/photos/marche.jpg";
import sourire from "@/public/photos/sourire.jpg";
import artisans from "@/public/photos/artisans.jpg";
import ordinateurs from "@/public/photos/ordinateurs.jpg";
import mora from "@/public/photos/mora.jpg";
import yerima from "@/public/photos/yerima.jpg";

/**
 * Yérima Na'ari himself (M. AMS), photo given by the project on 27 Dec 2026.
 * Not an illustration photo, so it stays out of PHOTOS (credits and disclaimer).
 */
export const PORTRAIT = { src: yerima, alt: "Yérima Na'ari (M. AMS), souriant, en tenue blanche" } as const;

export const PHOTOS = {
  puits: {
    src: puits,
    alt: "Une mère, son bébé sur le dos, puise de l'eau à un puits",
    by: "Darkshade Photos",
    source: "Pexels",
    url: "https://www.pexels.com/photo/traditional-african-scene-with-woman-and-child-30921147/",
    license: "Licence Pexels",
    licenseUrl: "https://www.pexels.com/license/",
  },
  pompe: {
    src: pompe,
    alt: "Une femme en tenue rouge actionne une pompe à eau",
    by: "Muhammad Zubair",
    source: "Pexels",
    url: "https://www.pexels.com/photo/traditional-woman-at-water-pump-in-samaru-nigeria-39261146/",
    license: "Licence Pexels",
    licenseUrl: "https://www.pexels.com/license/",
  },
  soleil: {
    src: soleil,
    alt: "Une femme portant sa charge sur la tête, au soleil couchant",
    by: "Aliburhan S",
    source: "Unsplash",
    url: "https://unsplash.com/photos/woman-balancing-buckets-on-her-head-at-sunset-2a71TZe_vG0",
    license: "Licence Unsplash",
    licenseUrl: "https://unsplash.com/license",
  },
  peule: {
    src: peule,
    alt: "Une femme souriante en tunique blanche brodée et colliers",
    by: "Muhammad-Taha Ibrahim",
    source: "Unsplash",
    url: "https://unsplash.com/photos/woman-wearing-white-blouse-Ty2WpsNiVtQ",
    license: "Licence Unsplash",
    licenseUrl: "https://unsplash.com/license",
  },
  classe: {
    src: classe,
    alt: "Un enseignant explique une leçon à sa classe",
    by: "David Geneugelijk",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-teacher-instructs-students-in-a-classroom-CXa6E3krENE",
    license: "Licence Unsplash",
    licenseUrl: "https://unsplash.com/license",
  },
  marche: {
    src: marche,
    alt: "Une commerçante derrière son étal de tomates au marché",
    by: "Tunde Buremo",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-group-of-people-standing-around-a-table-filled-with-tomatoes-cnVn4Gg4b00",
    license: "Licence Unsplash",
    licenseUrl: "https://unsplash.com/license",
  },
  sourire: {
    src: sourire,
    alt: "Une femme en robe bleue sourit, sûre d'elle",
    by: "Derrick Pare",
    source: "Unsplash",
    url: "https://unsplash.com/photos/a-woman-in-a-blue-dress-smiles-warmly-lAlulR3mQyM",
    license: "Licence Unsplash",
    licenseUrl: "https://unsplash.com/license",
  },
  artisans: {
    src: artisans,
    alt: "À Maroua, deux jeunes artisans fabriquent un siège en cuir et en corne",
    by: "Abdouraman20",
    source: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Apprenti_artisan_de_chaise_en_cuire_%C3%A0_base_de_la_corne.jpg",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  ordinateurs: {
    src: ordinateurs,
    alt: "Des femmes travaillent sur ordinateur dans une salle de formation",
    by: "Minette Lontsie",
    source: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:African_Women_working_on_computers.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  mora: {
    src: mora,
    alt: "La plaine de Mora et les monts Mandara, Extrême-Nord du Cameroun",
    by: "Serieminou",
    source: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Massif_de_Mora_-_Plaine_de_Mora_et_vue_des_Monts_Mandara.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
} as const;
