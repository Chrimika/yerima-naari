"use client";

import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { EBOOK_FILES } from "@/lib/ebook";
import { bookPrice, BOOK_FROM_FCFA, formatFcfa, GROUP_PRICE_FCFA, LANGS, PACK_PRICES, type Lang } from "@/lib/offer";

const list = (words: string[]) => (words.length > 1 ? `${words.slice(0, -1).join(", ")} et ${words.at(-1)}` : words[0]);

/** "français et fulfulde" */
export const versionNames = (langs: Lang[]) => list(langs.map((l) => EBOOK_FILES[l].inFrench));

/**
 * The buyer ticks the versions they want and sees at once what they will
 * receive and what it costs.
 */
export function VersionPicker({ langs, onChange }: { langs: Lang[]; onChange: (next: Lang[]) => void }) {
  const count = langs.length;
  const missing = LANGS.filter((l) => !langs.includes(l));
  const toggle = (l: Lang) => onChange(LANGS.filter((x) => (x === l ? !langs.includes(x) : langs.includes(x))));
  const saved = count ? count * BOOK_FROM_FCFA - bookPrice(count) : 0;

  return (
    <section id="versions" aria-labelledby="versions-title" className="scroll-mt-4 rounded-[2rem] border border-line bg-white p-4 sm:p-7">
      <h2 id="versions-title" className="text-2xl font-bold">
        Choisissez vos versions
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        Le même livre, dans la langue de votre choix. Touchez une couverture pour l&apos;ajouter ou la retirer.
      </p>

      <ul aria-label="Les prix" className="mt-4 grid grid-cols-3 gap-1.5 text-center">
        {PACK_PRICES.map((p, i) => (
          <li
            key={p}
            aria-current={count === i + 1 || undefined}
            className="rounded-xl bg-sand px-1 py-2 leading-tight transition-colors aria-current:bg-orange-grad aria-current:text-white"
          >
            <span className="block text-xs font-semibold opacity-75">
              {i + 1} version{i ? "s" : ""}
            </span>
            <strong className="block font-display text-base sm:text-lg">{p.toLocaleString("fr-FR")} F</strong>
          </li>
        ))}
      </ul>

      <fieldset className="mt-5">
        <legend className="sr-only">Versions du livre</legend>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {LANGS.map((l) => {
            const v = EBOOK_FILES[l];
            return (
              <label
                key={l}
                className="group relative flex cursor-pointer flex-col items-center rounded-2xl border-2 border-line bg-cream p-2 text-center transition-colors has-checked:border-teal-dark has-checked:bg-teal-dark/8 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-light sm:p-3"
              >
                <input type="checkbox" checked={langs.includes(l)} onChange={() => toggle(l)} className="peer sr-only" />
                <span
                  aria-hidden
                  className="absolute -right-2 -top-2 z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-white text-transparent shadow-md peer-checked:border-white peer-checked:bg-teal-dark peer-checked:text-white"
                >
                  <Check className="h-4 w-4" />
                </span>
                <Image
                  src={v.cover}
                  alt=""
                  width={875}
                  height={1240}
                  sizes="(min-width: 640px) 10rem, 28vw"
                  className="h-auto w-full rounded-lg opacity-55 shadow-lg transition-[opacity,translate] group-hover:-translate-y-0.5 peer-checked:opacity-100"
                />
                <span className="mt-2.5 block font-display text-base font-bold leading-tight sm:text-lg">{v.label}</span>
                <span className="block text-xs text-muted">{v.pages} pages · PDF</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div aria-live="polite" className="grain mt-5 overflow-hidden rounded-3xl bg-night p-5 text-white sm:p-6">
        {count === 0 ? (
          <p className="font-semibold">Choisissez au moins une version pour voir votre prix.</p>
        ) : (
          <>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-light">Vous recevez</p>
            <ul className="mt-3 grid gap-2.5 text-[0.95rem] leading-snug">
              {[
                <>
                  <strong>{count > 1 ? `${count} livres` : "1 livre"} en PDF</strong> : {versionNames(langs)}
                </>,
                <>
                  <strong>L&apos;accompagnement offert</strong> sur WhatsApp
                </>,
                <>
                  <strong>L&apos;accès au groupe WhatsApp</strong> offert{" "}
                  <span className="text-white/55">(au lieu de {formatFcfa(GROUP_PRICE_FCFA)})</span>
                </>,
              ].map((line, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange-light">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-white/15 pt-4">
              <span className="text-sm text-white/70">
                Total pour {count} version{count > 1 ? "s" : ""}
              </span>
              <span className="font-display text-4xl font-bold tracking-tight">{formatFcfa(bookPrice(count))}</span>
            </p>
            {saved > 0 && (
              <p className="mt-1 text-right text-sm font-semibold text-orange-light">Vous économisez {formatFcfa(saved)}</p>
            )}
          </>
        )}
      </div>

      {count > 0 && missing.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {missing.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => toggle(l)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-teal/50 px-4 py-2 text-sm font-semibold text-teal-dark hover:border-teal-dark hover:bg-teal-dark/5"
            >
              <Plus aria-hidden className="h-4 w-4" />
              {EBOOK_FILES[l].label} pour {formatFcfa(bookPrice(count + 1) - bookPrice(count))} de plus
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
