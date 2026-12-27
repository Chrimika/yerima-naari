import { Avatar } from "@/components/avatar";
import { TikTokIcon } from "@/components/icons";
import { TIKTOK_HANDLE, TIKTOK_URL } from "@/lib/contact";
import { QUOTES, UI } from "@/lib/fulfulde";

const TONES = [
  { card: "bg-white border border-line", mark: "text-orange", fr: "text-muted" },
  { card: "bg-teal-grad text-white", mark: "text-orange-light", fr: "text-white/80" },
  { card: "bg-sand border border-orange/15", mark: "text-teal-dark", fr: "text-ink/70" },
  { card: "bg-orange-grad text-white", mark: "text-white/80", fr: "text-white/90" },
  { card: "bg-ink text-white", mark: "text-orange-light", fr: "text-white/70" },
  { card: "bg-white border border-line", mark: "text-teal-dark", fr: "text-muted" },
];

/** Yérima's own words, in Fulfulde first. Swipe on phones, grid on larger screens. */
export function Quotes() {
  return (
    <section id="paroles" className="anchor shell py-20 sm:py-28">
      <div className="flex items-center gap-4 sm:gap-7">
        <Avatar className="h-20 w-20 shadow-[0_18px_30px_-18px_rgb(20_35_58/0.7)] ring-4 ring-white sm:h-32 sm:w-32" />
        <div>
          <p className="slashes text-ink">
            <span lang="ff">{UI.words.ff}</span>
          </p>
          <h2 className="display-lg mt-3 font-bold">{UI.words.fr}</h2>
        </div>
      </div>

      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
        {QUOTES.map((q, i) => {
          const tone = TONES[i % TONES.length];
          return (
            <li key={q.ff} className={`flex w-[82%] max-w-[22rem] shrink-0 snap-start flex-col rounded-[2rem] p-6 sm:w-auto sm:max-w-none sm:p-8 ${tone.card}`}>
              <span aria-hidden className={`font-display text-7xl font-bold leading-[0.6] ${tone.mark}`}>
                “
              </span>
              <figure className="mt-3 flex flex-1 flex-col">
                <blockquote lang="ff" className="font-display text-[1.45rem] font-semibold leading-[1.22]">
                  {q.ff}
                </blockquote>
                <figcaption className={`mt-auto pt-5 text-sm leading-relaxed ${tone.fr}`}>{q.fr}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-white py-2 pl-2 pr-5 text-sm font-semibold hover:border-ink">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white">
          <TikTokIcon className="h-4 w-4" />
        </span>
        Les entendre sur TikTok {TIKTOK_HANDLE}
      </a>
    </section>
  );
}
