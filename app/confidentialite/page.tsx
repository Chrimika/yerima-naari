import type { Metadata } from "next";
import { SubHeader } from "@/components/sub-header";
import { WHATSAPP_NUMBER_DISPLAY, whatsappUrl } from "@/lib/contact";
import { PROMOTER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  alternates: { canonical: "/confidentialite" },
};

const SECTIONS = [
  {
    title: "Ce que nous enregistrons",
    text: "Les réponses du formulaire d'inscription (nom, sexe, âge, numéro WhatsApp, e-mail, ville, pays, activité, parcours, objectifs) et, si vous payez, ce que vous achetez, le montant, l'état du paiement et la date de téléchargement du livre. Pour le groupe seul, nous demandons uniquement nom, numéro WhatsApp, e-mail et ville. Nous ne voyons jamais votre code Mobile Money ni le numéro de votre carte : le paiement se fait chez notre prestataire SasPay.",
  },
  {
    title: "Pourquoi",
    text: "Pour vous remettre le livre ou l'accès au groupe, vous accompagner et vous donner des nouvelles du projet. Vos informations ne sont pas vendues.",
  },
  {
    title: "Les visites du site",
    text: "Nous comptons les visites et les clics avec un identifiant tiré au hasard, gardé dans votre navigateur, avec le type d'appareil, la ville approximative et le site d'où vous venez. Aucun nom n'y est associé.",
  },
  {
    title: "Qui y a accès",
    text: "Le porteur du projet et l'équipe technique du site. Les données sont hébergées chez Google (Firebase) et le site chez Vercel.",
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <SubHeader />
      <main className="shell max-w-3xl flex-1 py-12">
        <h1 className="display-md font-bold">Vos informations</h1>
        <p className="mt-4 text-muted">
          Yérima Na&apos;ari est un projet porté par {PROMOTER}.
        </p>
        {SECTIONS.map((s) => (
          <section key={s.title} className="mt-9">
            <h2 className="text-xl font-bold">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
          </section>
        ))}
        <section className="mt-9">
          <h2 className="text-xl font-bold">Voir, corriger ou supprimer</h2>
          <p className="mt-2 leading-relaxed text-muted">
            Écrivez-nous sur WhatsApp au{" "}
            <a href={whatsappUrl("Bonjour, au sujet de mes informations : ")} className="font-semibold text-teal-dark underline">
              {WHATSAPP_NUMBER_DISPLAY}
            </a>
            . Si vous avez moins de 18 ans, demandez l&apos;accord d&apos;un parent avant de vous inscrire.
          </p>
        </section>
      </main>
      <div className="brand-band" />
    </>
  );
}
