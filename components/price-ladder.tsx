import Image from "next/image";
import { EBOOK_FILES } from "@/lib/ebook";
import { bookPrice, BOOK_FROM_FCFA, formatFcfa, LANGS, PACK_PRICES } from "@/lib/offer";

/** The three book offers side by side, on a dark background. */
export function PriceLadder() {
  return (
    <div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {PACK_PRICES.map((price, i) => {
          const n = i + 1;
          const saved = n * BOOK_FROM_FCFA - bookPrice(n);
          return (
            <li key={price}>
              <a
                href={`/inscription?versions=${n}`}
                className={`flex h-full flex-col items-center rounded-2xl border-2 px-1.5 py-4 text-center text-white transition-[border-color,translate] hover:-translate-y-1 hover:border-orange-light sm:px-3 ${
                  n === LANGS.length ? "border-orange-light/70 bg-orange-light/12" : "border-white/15 bg-white/5"
                }`}
              >
                <span aria-hidden className="flex h-16 items-end justify-center sm:h-20">
                  {LANGS.slice(0, n).map((l, j) => (
                    <Image
                      key={l}
                      src={EBOOK_FILES[l].cover}
                      alt=""
                      width={875}
                      height={1240}
                      sizes="4rem"
                      className={`h-14 w-auto rounded shadow-[0_8px_16px_-6px_rgb(0_0_0/0.8)] sm:h-[4.5rem] ${j ? "-ml-6 sm:-ml-7" : ""}`}
                    />
                  ))}
                </span>
                <span className="mt-3 text-sm font-semibold text-white/75">
                  {n} version{n > 1 ? "s" : ""}
                </span>
                <span className="mt-1 font-display text-[1.6rem] font-bold leading-none tracking-tight sm:text-4xl">
                  {price.toLocaleString("fr-FR")}
                </span>
                <span className="text-xs font-semibold text-white/60">FCFA</span>
                <span className="mt-2 text-[0.7rem] font-semibold leading-tight text-orange-light sm:text-xs">
                  {saved ? `${formatFcfa(saved)} d'économie` : "Au choix"}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-white/70">
        Français, fulfulde ou anglais. Avec chaque achat : <strong className="text-white">l&apos;accompagnement</strong> et{" "}
        <strong className="text-white">le groupe WhatsApp</strong> offerts.
      </p>
    </div>
  );
}
