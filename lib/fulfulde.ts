/**
 * Fulfulde Garwa, with its French. Do not write new sentences here without a
 * speaker: every long text is copied word for word from the two editions of
 * Yérima's book (Fulfulde and French). The few button labels written for the
 * site are marked. The Fulfulde edition is not proofread yet.
 */

export type Pair = { ff: string; fr: string };

export const SLOGAN: Pair = {
  ff: "Eggou talakaakou, warta djaoumou ndjaoudi",
  fr: "Quitte la pauvreté, deviens quelqu'un qui possède",
};

/** The book's six steps (both tables of contents). */
export const STEPS_FF: Pair[] = [
  { ff: "Annda toy a iwi", fr: "Comprendre d'où tu viens" },
  { ff: "Accu kulol", fr: "Vaincre ta peur" },
  { ff: "Walla hoore maa", fr: "Te prendre en main" },
  { ff: "Annda ceede maa", fr: "Maîtriser ton argent" },
  { ff: "Yahdu be himɓe", fr: "Grandir avec les autres" },
  { ff: "Nyiɓu, accan ɓikkoy maa", fr: "Bâtir et transmettre" },
];

/** Yérima's words in his videos, as printed in both editions. */
export const QUOTES: Pair[] = [
  { ff: "Talakaaku ɗo, naa ɗum kiita Jawmiraawo.", fr: "La pauvreté, ce n'est pas un décret de Dieu." },
  { ff: "Walaa mo yiɗata ma ɓura hoore maa.", fr: "Personne ne t'aimera plus que toi-même." },
  {
    ff: "Fodde ko a waawa jogugo miliyoŋ, sey a waawa jogugo borowol.",
    fr: "Avant de savoir tenir un million, il faut savoir tenir mille francs.",
  },
  {
    ff: "Aɗo huwa weeti fuu. Aɗo heɓa ceede. Ammaa a anndaa haa toye ceede man dillata.",
    fr: "Tu travailles chaque matin. Tu gagnes de l'argent. Mais tu ne sais pas où cet argent s'en va.",
  },
  {
    ff: "Ko a fuɗɗi fuu, haɓdu, a timmina tawon, fodde ko a fuɗɗa hunde feere.",
    fr: "Tout ce que tu commences, bats-toi et termine-le d'abord, avant de commencer autre chose.",
  },
  {
    ff: "Accu yeccugo mo ɓillaaji maa, ngam walaa mo walaa ɓilla.",
    fr: "Arrête de lui raconter tes problèmes, car personne n'est sans problème.",
  },
];

/** « To mi iwi » / « D'où je viens ». */
export const WHERE_FROM: Pair[] = [
  { ff: "Min ɗum Yérima Na'ari.", fr: "Je suis Yérima Na'ari." },
  {
    ff: "Mi waawi bolle ɗuuɗɗe, mi jangi masin. Ammaa mi tawi mi ɗon yejjita wolde nde mi muyni.",
    fr: "Je parle plusieurs langues. J'ai étudié, j'ai appris beaucoup de choses. Mais un jour, je me suis rendu compte que j'étais en train d'oublier la langue que j'ai tétée avec le lait de ma mère.",
  },
  {
    ff: "Ngam maajum mi waɗata TikTok am be fulfulde: ngam mi siftora toy mi iwi, ngam mi siftora toy baaba am iwi.",
    fr: "C'est pour cela que je fais mes vidéos en fulfulde. Pour me rappeler d'où je viens. Pour me rappeler d'où vient mon père.",
  },
  { ff: "To a anndaa toy a iwi, a anndataa toy a yahata.", fr: "Celui qui ne sait pas d'où il vient ne sait pas où il va." },
  {
    ff: "To wolde maa ɗon yejjitee, tefu nde, ekkitu nde, wolwu nde. Jangin ɓikkoy maa fulfulde tawon, ngam ɓe annda toy ɓe iwi, ɓe annda moy woni baaba maɓɓe, ɓe annda leñol maɓɓe.",
    fr: "Si ta langue commence à t'échapper, cherche-la, réapprends-la, parle-la. Apprends-la d'abord à tes enfants, avant toutes les autres. Ainsi ils sauront qui est leur père, quelle est leur terre et quelle est leur lignée.",
  },
];

/** « Suudu baaba maa » / « La maison de ton père ». */
export const FATHERS_HOUSE = {
  title: { ff: "Suudu baaba maa", fr: "La maison de ton père" },
  image: { ff: "Huɗo, tolna, plafon. An boo, tokku.", fr: "La paille, la tôle, puis le plafond. À toi de continuer." },
  story: {
    ff: "Kaaka maa jooɗi nder suudu huɗo. Baaba maa ummi, wurti nder huɗo, nyiɓi suudu be tolna. Plafon walaa. An kam, a lortoto nder huɗo naa? Aa'a. Fuɗɗu ha to baaba maa dari. Waɗu plafon, ɓesdu suudu feere. Waɗu ko ɓuri ko baaba maa waɗi, ko ɓuri ko daada maa waɗi, ko ɓuri ko kaawu maa waɗi.",
    fr: "Ton grand-père vivait sous un toit de paille. Ton père s'est levé. Il a quitté la paille, il a construit une chambre avec un toit de tôle. Il n'a pas pu mettre le plafond. Et toi ? Vas-tu retourner sous la paille ? Non. Tu commences là où ton père s'est arrêté. Tu mets le plafond, puis tu ajoutes une chambre. Fais mieux que ton père. Fais mieux que ta mère. Fais mieux que ton oncle.",
  },
};

export const KEEP_GOING: Pair = { ff: "Taa accu yahugo yeeso.", fr: "N'arrête pas d'avancer." };
export const THANKS = "Useko";

/** Button labels and short lines of the Fulfulde page. */
export const UI = {
  words: { ff: "Bolle Yérima", fr: "Les paroles de Yérima" },
  steps: { ff: "Kuuje jeegom", fr: "Les six étapes" },
  together: { ff: "En tokkita yahdugo", fr: "Continuons ensemble" }, // table of contents
  write: { ff: "Windan yam ha WhatsApp", fr: "Écrivez-moi sur WhatsApp" }, // book
  tiktok: { ff: "Tokkam boo dow TikTok", fr: "Suivez-moi aussi sur TikTok" }, // book
  facebook: { ff: "Tokkam boo dow Facebook", fr: "Suivez-moi aussi sur Facebook" }, // same sentence as the book's
  languages: { ff: "Deftere nde ɗo ɗon woodi be faransiire e inngilisiire.", fr: "Le livre en vente est en français et en anglais." }, // book
  buy: { ff: "Soodu deftere", fr: "Acheter le livre" }, // written for the site
  join: { ff: "Nastu nder groupe WhatsApp", fr: "Rejoindre le groupe WhatsApp" }, // written for the site
};
