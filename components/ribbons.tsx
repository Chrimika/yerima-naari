import { STEPS_FF } from "@/lib/fulfulde";

const TOP = ["Développement personnel", "Éducation financière", "Entrepreneuriat", "Patrimoine"];
const BOTTOM = ["Eggou talakaakou", ...STEPS_FF.slice(1, 4).map((s) => s.ff), "Taa accu yahugo yeeso"];

function Row({ items, reverse = false, lang }: { items: string[]; reverse?: boolean; lang?: string }) {
  // Two identical halves: the animation slides one half, then loops unnoticed.
  const half = (hidden: boolean) => (
    <ul lang={lang} className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((t, i) => (
        <li
          key={`${t}-${i}`}
          aria-hidden={i >= items.length || undefined}
          className="flex items-center gap-6 pr-6 font-display text-lg font-semibold whitespace-nowrap sm:gap-9 sm:pr-9 sm:text-2xl"
        >
          {t}
          <span aria-hidden className="h-2.5 w-2.5 rotate-45 bg-white/80" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`flex w-max ${reverse ? "marquee-reverse" : "marquee"}`} style={{ "--speed": "48s" } as React.CSSProperties}>
      {half(false)}
      {half(true)}
    </div>
  );
}

/** Two crossed ribbons announcing the themes. */
export function Ribbons() {
  return (
    <div className="relative h-36 overflow-hidden sm:h-48">
      <div className="absolute left-[-6%] top-1/2 w-[112%] -translate-y-1/2 rotate-[3deg] bg-teal-deep py-3 text-white sm:py-4 sm:rotate-2">
        <Row items={BOTTOM} reverse lang="ff" />
      </div>
      <div className="absolute left-[-6%] top-1/2 w-[112%] -translate-y-1/2 -rotate-[3deg] bg-orange-grad py-3 text-white shadow-xl sm:py-4 sm:-rotate-2">
        <Row items={TOP} />
      </div>
    </div>
  );
}
