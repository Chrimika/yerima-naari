import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { PriceTag } from "@/components/price-tag";
import { RegistrationForm } from "@/components/registration-form";
import { SubHeader } from "@/components/sub-header";
import { ebookPrice, SALES_OPEN } from "@/lib/offer";
import { saspayConfigured } from "@/lib/server/saspay";

export const metadata: Metadata = {
  title: "Inscription",
  description: "Inscrivez-vous pour l'e-book Yérima Na'ari : l'accompagnement est offert.",
  alternates: { canonical: "/inscription" },
};

// The price changes at the end of the promotion.
export const revalidate = 300;

const INCLUDED = [
  "L'e-book Yérima Na'ari",
  "L'accompagnement offert, sans rien payer de plus",
];

export default function InscriptionPage() {
  const salesOpen = SALES_OPEN && saspayConfigured();
  return (
    <>
      <SubHeader />
      <main className="shell grid flex-1 gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="slashes">Inscription</p>
          <h1 className="display-md mt-5 font-bold">
            Payez l&apos;e-book, <span className="text-orange-grad">l&apos;accompagnement est offert</span>
          </h1>

          <div className="grain mt-8 overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-8">
            <PriceTag />
            <ul className="mt-6 grid gap-3 border-t border-white/15 pt-6">
              {INCLUDED.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange-light">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Environ 3 minutes. Vos réponses restent confidentielles.
          </p>
          {!salesOpen && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              L&apos;e-book arrive bientôt. Laissez-nous vos coordonnées : vous ne payez rien maintenant.
            </p>
          )}
        </div>

        <Suspense fallback={<div className="min-h-[40rem] rounded-[2rem] border border-line bg-white/70" />}>
          <RegistrationForm price={ebookPrice()} salesOpen={salesOpen} />
        </Suspense>
      </main>
      <div className="brand-band" />
    </>
  );
}
