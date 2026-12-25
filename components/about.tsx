import Image from "next/image";
import { ArrowUpRight, Building2, Languages, MapPin } from "lucide-react";
import { WovenStrip } from "@/components/art";
import { TikTokIcon } from "@/components/icons";
import { SectionLabel } from "@/components/ui";
import { TIKTOK_HANDLE, TIKTOK_URL } from "@/lib/contact";
import { PHOTOS } from "@/lib/photos";
import { PROMOTER } from "@/lib/site";
import logoVerticalLight from "@/public/brand/logo-vertical-light.png";
import monogramWhite from "@/public/brand/monogram-white.png";

const FACTS = [
  { icon: MapPin, label: "Ses racines", text: "Le village de Na'ari, Grand Nord" },
  { icon: Languages, label: "Sa langue", text: "Le Fulfulde de Garoua" },
  { icon: Building2, label: "Le porteur", text: PROMOTER },
];

export function About() {
  return (
    <section id="a-propos" className="anchor grain relative isolate overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[38rem] [mask-image:linear-gradient(#000_30%,transparent)]">
        <Image src={PHOTOS.mora.src} alt="" fill sizes="100vw" className="object-cover object-bottom opacity-40 mix-blend-luminosity" />
      </div>
      {/* ghost name sliding with the scroll */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden pt-10">
        <p
          className="drift outline-text whitespace-nowrap font-display text-[5.5rem] font-extrabold uppercase leading-none sm:text-[11rem]"
          style={{ "--stroke": "rgb(255 255 255 / 0.14)" } as React.CSSProperties}
        >
          Yérima Na&apos;ari · Yérima Na&apos;ari
        </p>
      </div>

      <div className="shell grid items-center gap-14 pb-24 pt-10 sm:pb-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* composed frame, with the curve of the business card */}
        <div className="reveal relative mx-auto w-full max-w-[26rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-teal-grad">
            <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden>
              <path d="M400 20 C250 130 250 370 400 480 Z" fill="var(--orange-light)" />
              <path d="M400 56 C292 160 292 340 400 444 Z" fill="var(--orange)" />
              <path d="M372 0 C202 140 202 360 372 500" stroke="#fff" strokeWidth="3" fill="none" />
            </svg>
            <Image
              src={monogramWhite}
              alt=""
              aria-hidden
              className="absolute -bottom-10 -left-14 w-72 h-auto opacity-[0.08]"
            />
            <Image
              src={logoVerticalLight}
              alt="Logo Yérima Na'ari"
              className="absolute left-[8%] top-1/2 w-[60%] h-auto -translate-y-1/2"
            />
            <div className="absolute inset-x-0 bottom-0 bg-night/70 py-2">
              <WovenStrip id="woven-about" />
            </div>
          </div>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-7 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white p-3 pr-4 text-ink shadow-[0_26px_50px_-20px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-1 sm:left-8 sm:right-8"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-white">
              <TikTokIcon className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold">Voir ses vidéos</span>
              <span className="block text-xs text-muted">TikTok {TIKTOK_HANDLE}</span>
            </span>
            <ArrowUpRight className="ml-auto h-5 w-5 text-orange" />
          </a>
        </div>

        <div>
          <SectionLabel n="02" dark>
            À propos
          </SectionLabel>
          <h2 className="display-lg mt-7 font-bold">
            Qui est <span className="whitespace-nowrap text-orange-light">Yérima Na&apos;ari</span>&nbsp;?
          </h2>

          <div className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-white/75 sm:text-lg">
            <p>
              Un jeune Camerounais originaire du village de Na&apos;ari. Très attaché à ses origines,
              à sa langue et à sa culture, il a fait du{" "}
              <strong className="font-semibold text-white">Fulfulde de Garoua</strong> son outil pour
              transmettre le savoir et éveiller les consciences.
            </p>
            <p>
              Dans ses contenus, il parle de développement personnel, d&apos;éducation financière,
              d&apos;entrepreneuriat et de patrimoine. Son combat&nbsp;: défaire les mentalités qui
              nous freinent et pousser les jeunes à prendre leur avenir en main.
            </p>
          </div>

          <blockquote className="reveal relative mt-10 rounded-3xl border border-white/12 bg-white/[0.05] p-6 pt-9 sm:p-8 sm:pt-10">
            <span aria-hidden className="absolute -top-7 left-6 font-display text-8xl font-bold leading-none text-orange-light">
              “
            </span>
            <p className="font-display text-xl font-semibold leading-snug sm:text-[1.65rem]">
              La pauvreté n&apos;est pas une fatalité. Le Grand Nord, et l&apos;Afrique, peuvent
              compter sur une génération autonome.
            </p>
            <footer className="mt-3 text-sm text-white/55">La conviction de Yérima Na&apos;ari</footer>
          </blockquote>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-3xl bg-white/12 sm:grid-cols-3">
            {FACTS.map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex items-start gap-4 bg-night p-5 sm:block">
                <Icon className="h-6 w-6 shrink-0 text-orange-light" />
                <div className="sm:mt-4">
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white/45">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
