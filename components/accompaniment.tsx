import { BookOpen } from "lucide-react";
import { Cta } from "@/components/ui";
import { ACCOMPAGNEMENT_FULFULDE, BOOK_FROM_FCFA, formatFcfa } from "@/lib/offer";

const STEPS = [
  { title: "Vous vous inscrivez", text: "Un formulaire court, depuis votre téléphone." },
  { title: "Vous payez l'e-book", text: "Par Mobile Money ou par carte bancaire." },
  { title: "Vous êtes accompagné", text: "Nous vous contactons sur WhatsApp. Vous ne payez rien de plus." },
];

/** The promise that comes with the e-book: support at no extra cost. */
export function Accompaniment() {
  return (
    <div id="accompagnement" className="anchor reveal grain mt-8 grid gap-10 overflow-hidden rounded-[2.25rem] bg-orange-grad p-6 text-white sm:rounded-[2.75rem] sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-12">
      <div>
        <p className="slashes" style={{ "--slash": "#fff" } as React.CSSProperties}>
          Accompagnement offert
        </p>
        <h3 className="display-md mt-5 font-bold">Vous payez l&apos;e-book, l&apos;accompagnement est gratuit.</h3>
        {ACCOMPAGNEMENT_FULFULDE && (
          <p lang="ff" className="mt-5 border-l-4 border-white/70 pl-4 font-display text-xl font-semibold leading-snug">
            {ACCOMPAGNEMENT_FULFULDE}
          </p>
        )}
        <Cta
          href="/inscription"
          tone="paper"
          icon={<BookOpen />}
          title="Je m'inscris"
          sub={`Livre dès ${formatFcfa(BOOK_FROM_FCFA)}`}
          className="mt-9 w-full sm:w-auto"
        />
      </div>

      <ol className="grid content-center gap-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4 rounded-3xl bg-white p-5 text-ink">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-night font-display text-lg font-bold text-white">
              {i + 1}
            </span>
            <span>
              <span className="block font-display text-lg font-bold leading-tight">{s.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
