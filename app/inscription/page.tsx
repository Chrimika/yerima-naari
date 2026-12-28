import type { Metadata } from "next";
import { Suspense } from "react";
import { RegistrationForm } from "@/components/registration-form";
import { SubHeader } from "@/components/sub-header";
import { SALES_OPEN } from "@/lib/offer";
import { SLOGAN } from "@/lib/fulfulde";
import { Avatar } from "@/components/avatar";
import { TIKTOK_URL } from "@/lib/contact";
import { saspayConfigured } from "@/lib/server/saspay";

export const metadata: Metadata = {
  title: "Le livre",
  description: "Le livre de Yérima Na'ari en français, fulfulde ou anglais : 3 000, 5 000 ou 7 000 FCFA. Accompagnement et groupe WhatsApp offerts.",
  alternates: { canonical: "/inscription" },
};

export const revalidate = 300;

export default function InscriptionPage() {
  const salesOpen = SALES_OPEN && saspayConfigured();
  return (
    <>
      <SubHeader />
      <main className="shell grid flex-1 gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="slashes">Le livre</p>
          <h1 className="display-md mt-5 font-bold">
            Choisissez votre langue, <span className="text-orange-grad">l&apos;accompagnement est offert</span>
          </h1>
          <p lang="ff" className="mt-4 font-display text-xl font-semibold leading-snug text-teal-dark">
            {SLOGAN.ff}
          </p>

          <div className="mt-6 flex items-center gap-4 rounded-[1.5rem] border border-line bg-white p-3 pr-5">
            <Avatar className="h-20 w-20" />
            <p className="text-sm leading-snug">
              <strong className="block font-display text-lg leading-tight">Yérima Na&apos;ari · M. AMS</strong>
              <span className="mt-1 block text-muted">L&apos;auteur du livre.</span>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-teal-dark underline underline-offset-2">
                Voir ses vidéos
              </a>
            </p>
          </div>

          <p className="mt-6 leading-relaxed">
            Six étapes, dix chapitres, un exercice par chapitre, un cahier et un plan de trente jours.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Environ 3 minutes. Vos réponses restent confidentielles.
          </p>
          {salesOpen && (
            <p className="mt-2 text-sm leading-relaxed text-muted">Après le paiement, vous téléchargez le livre tout de suite.</p>
          )}
          {!salesOpen && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              L&apos;e-book arrive bientôt. Laissez-nous vos coordonnées : vous ne payez rien maintenant.
            </p>
          )}
        </div>

        <Suspense fallback={<div className="min-h-[40rem] rounded-[2rem] border border-line bg-white/70" />}>
          <RegistrationForm salesOpen={salesOpen} />
        </Suspense>
      </main>
      <div className="brand-band" />
    </>
  );
}
