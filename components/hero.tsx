import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Swoosh, WovenStrip, WovenStripVertical } from "@/components/art";
import { TikTokIcon } from "@/components/icons";
import { Cta, GroupButton } from "@/components/ui";
import { TIKTOK_FOLLOWERS, TIKTOK_HANDLE, TIKTOK_LIKES, TIKTOK_URL } from "@/lib/contact";
import { PORTRAIT } from "@/lib/photos";
import { PROMOTER } from "@/lib/site";
import { ebookPrice, formatFcfa, isPromo, PROMO_END_LABEL } from "@/lib/offer";

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

/** First screen: his face, the promise, the two actions. */
export function Hero() {
  return (
    <section className="relative isolate bg-night text-white">
      <div className="lg:grid lg:min-h-[min(100svh,58rem)] lg:grid-cols-[1.12fr_0.88fr]">
        {/* His portrait: on top on phones, right half on computers. */}
        <div className="relative h-[56svh] max-h-[36rem] min-h-[22rem] lg:order-2 lg:h-auto lg:max-h-none">
          <div className="absolute inset-x-0 bottom-0 top-[4.75rem] lg:top-[5.5rem]">
            <Image
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-top"
            />
            {/* the studio backdrop melts into the night of the page */}
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_85%_at_50%_36%,transparent_46%,var(--night)_100%)]" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-night to-transparent" />
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-night via-night/65 to-transparent lg:hidden" />
          <WovenStripVertical id="woven-seam" className="absolute inset-y-0 left-0 hidden lg:block" />
          <Quote className="rise absolute bottom-12 -left-14 hidden w-[20rem] lg:block xl:-left-20 xl:w-[22rem]" />
        </div>

        <div className="relative z-10 -mt-28 flex flex-col justify-center px-5 pb-14 sm:px-8 lg:order-1 lg:mt-0 lg:pb-20 lg:pl-[max(2rem,calc((100vw-77.5rem)/2+2rem))] lg:pr-24 lg:pt-32 lg:weave-bg">
          <p className="rise mb-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full border border-white/25 bg-night/75 px-3.5 py-2 backdrop-blur">
              <strong className="font-semibold">Yérima Na&apos;ari</strong> <span className="text-white/65">· {PROMOTER}</span>
            </span>
            <Link href="/ff" lang="ff" className="rounded-full bg-orange-light px-4 py-2 font-bold transition-transform hover:-translate-y-0.5">
              En fulfulde
            </Link>
          </p>

          <h1 className="rise text-[clamp(3.1rem,1rem+8vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.035em] lg:text-[clamp(3.6rem,0.5rem+5vw,6rem)]">
            La pauvreté n&apos;est pas une{" "}
            <span className="relative inline-block text-orange-light">
              fatalité.
              <Swoosh className="absolute -bottom-[0.18em] left-0 h-[0.3em] w-full" />
            </span>
          </h1>

          <p className="rise mt-6 max-w-[33rem] sm:mt-8 text-[1.05rem] leading-relaxed text-white/75 sm:text-xl" style={delay(0.1)}>
            Yérima Na&apos;ari transmet, en Fulfulde, les clés du{" "}
            <strong className="font-semibold text-white">développement personnel</strong>, de l&apos;
            <strong className="font-semibold text-white">éducation financière</strong> et de l&apos;
            <strong className="font-semibold text-white">entrepreneuriat</strong>, pour une jeunesse du
            Grand Nord consciente, instruite et autonome.
          </p>

          <div className="rise mt-7 flex flex-col sm:mt-9 gap-4 sm:w-[22rem]" style={delay(0.18)}>
            <GroupButton className="w-full" />
            <Cta
              href="/inscription"
              tone="glass"
              icon={<BookOpen />}
              title={`L'e-book à ${formatFcfa(ebookPrice())}`}
              sub="Accompagnement offert"
              className="w-full"
            />
          </div>
          {isPromo() && (
            <p className="rise mt-5 text-sm text-white/70" style={delay(0.22)}>
              <strong className="font-semibold text-orange-light">Promotion</strong> jusqu&apos;au {PROMO_END_LABEL}.
            </p>
          )}

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Sur TikTok ${TIKTOK_HANDLE} : ${TIKTOK_FOLLOWERS} abonnés, ${TIKTOK_LIKES} mentions j'aime`}
            className="rise group mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 self-start text-sm text-white/60 max-[359px]:gap-x-2.5 max-[359px]:text-xs"
            style={delay(0.26)}
          >
            <span className="grid h-11 w-11 max-[359px]:h-9 max-[359px]:w-9 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors group-hover:border-orange-light group-hover:bg-orange">
              <TikTokIcon className="h-4 w-4" />
            </span>
            <span>
              <strong className="font-display text-xl font-bold text-white max-[359px]:text-base">{TIKTOK_FOLLOWERS}</strong> abonnés
            </span>
            <span aria-hidden className="h-5 w-px bg-white/20" />
            <span>
              <strong className="font-display text-xl font-bold text-white max-[359px]:text-base">{TIKTOK_LIKES}</strong> j&apos;aime
            </span>
          </a>

          <Quote className="mt-10 max-w-md lg:hidden" />
        </div>
      </div>

      <WovenStrip id="woven-hero" />
    </section>
  );
}

/** Yérima's own words, in Fulfulde first. */
function Quote({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-[1.5rem] border-t-4 border-orange-light bg-cream p-5 text-ink shadow-[0_30px_50px_-24px_rgb(0_0_0/0.65)] sm:p-6 ${className}`}>
      <blockquote>
        <p lang="ff" className="font-display text-[1.3rem] font-semibold leading-[1.22]">
          Tokkam, mi hollétée noy a wourtirta talakaakou.
        </p>
      </blockquote>
      <p className="mt-2.5 text-[0.85rem] leading-relaxed text-muted">
        Suivez-moi, je vous montre comment sortir de la pauvreté.
      </p>
      <figcaption className="mt-3 flex items-center gap-2 text-xs font-bold text-orange">
        <span className="h-px w-6 bg-orange" />
        Yérima Na&apos;ari · {PROMOTER}
      </figcaption>
    </figure>
  );
}
