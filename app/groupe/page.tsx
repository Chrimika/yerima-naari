import type { Metadata } from "next";
import { Suspense } from "react";
import { BookOpen, Check } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { GroupForm } from "@/components/group-form";
import { SubHeader } from "@/components/sub-header";
import { Cta } from "@/components/ui";
import { BOOK_FROM_FCFA, formatFcfa, GROUP_PRICE_FCFA, SALES_OPEN } from "@/lib/offer";
import { saspayConfigured } from "@/lib/server/saspay";

export const metadata: Metadata = {
  title: "Le groupe WhatsApp",
  description: "Rejoignez le groupe WhatsApp de Yérima Na'ari : accès à 1 000 FCFA, offert avec le livre.",
  alternates: { canonical: "/groupe" },
};

export const revalidate = 300;

const INCLUDED = [
  "Les conseils de Yérima Na'ari, en fulfulde",
  "Les nouveautés en premier : livres et formations",
  "Un groupe réservé aux personnes vraiment motivées",
];

export default function GroupePage() {
  return (
    <>
      <SubHeader />
      <main className="shell grid flex-1 gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <p className="slashes">La communauté</p>
          <h1 className="display-md mt-5 font-bold">
            Rejoignez le <span className="text-orange-grad">groupe WhatsApp</span>
          </h1>

          <div className="grain mt-7 overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-8">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16" alt="" />
              <p>
                <span className="block font-display text-4xl font-bold tracking-tight">{formatFcfa(GROUP_PRICE_FCFA)}</span>
                <span className="text-sm text-white/65">payés une seule fois</span>
              </p>
            </div>
            <ul className="mt-6 grid gap-3 border-t border-white/15 pt-6">
              {INCLUDED.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange-light">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-[2rem] border-2 border-dashed border-orange-light bg-white p-5 sm:p-6">
            <h2 className="text-xl font-bold">Vous voulez aussi le livre&nbsp;?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Le groupe est offert avec le livre : ne payez pas deux fois.
            </p>
            <Cta
              href="/inscription"
              icon={<BookOpen />}
              title="Prendre le livre"
              sub={`Dès ${formatFcfa(BOOK_FROM_FCFA)}, groupe inclus`}
              className="mt-4 w-full"
            />
          </div>
        </div>

        <Suspense fallback={<div className="min-h-[40rem] rounded-[2rem] border border-line bg-white/70" />}>
          <GroupForm salesOpen={SALES_OPEN && saspayConfigured()} />
        </Suspense>
      </main>
      <div className="brand-band" />
    </>
  );
}
