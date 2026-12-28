import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { WovenStrip } from "@/components/art";
import { Footer } from "@/components/footer";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import { PriceLadder } from "@/components/price-ladder";
import { Quotes } from "@/components/quotes";
import { SubHeader } from "@/components/sub-header";
import { Cta, GroupButton } from "@/components/ui";
import { formatFcfa, GROUP_PRICE_FCFA } from "@/lib/offer";
import { FACEBOOK_URL, TIKTOK_URL, whatsappUrl } from "@/lib/contact";
import { FATHERS_HOUSE, KEEP_GOING, SLOGAN, STEPS_FF, UI, WHERE_FROM, type Pair } from "@/lib/fulfulde";
import { PHOTOS, PORTRAIT } from "@/lib/photos";

/** The site in Fulfulde, French underneath. Linked, but kept out of search engines until a speaker has proofread it. */
export const metadata: Metadata = {
  title: "Fulfulde",
  description: SLOGAN.ff,
  robots: { index: false, follow: false },
};

// The book price changes at the end of the promotion.
export const revalidate = 300;

/** A Fulfulde line with its French under it. */
function Line({ text, className = "", fr = "text-muted" }: { text: Pair; className?: string; fr?: string }) {
  return (
    <p className={className}>
      <span lang="ff" className="block">
        {text.ff}
      </span>
      <span className={`mt-1.5 block font-sans text-sm font-normal leading-relaxed ${fr}`}>{text.fr}</span>
    </p>
  );
}

const ff = (text: string) => <span lang="ff">{text}</span>;

export default function FulfuldePage() {
  const [name, ...story] = WHERE_FROM;
  return (
    <>
      <SubHeader />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden bg-night text-white">
          <div className="lg:grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative h-[46svh] min-h-[20rem] lg:order-2 lg:h-auto">
              <Image src={PORTRAIT.src} alt={PORTRAIT.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" placeholder="blur" loading="eager" className="object-cover object-top" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_90%_at_50%_34%,transparent_46%,var(--night)_100%)]" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night to-transparent" />
            </div>
            <div className="relative -mt-20 px-5 pb-14 sm:px-8 lg:mt-0 lg:py-24 lg:pl-[max(2rem,calc((100vw-77.5rem)/2+2rem))]">
              <p className="mb-4 inline-block rounded-full border border-white/25 bg-night/75 px-3.5 py-2 text-sm backdrop-blur">
                <strong className="font-semibold">Yérima Na&apos;ari</strong> <span className="text-white/65">· M. AMS</span>
              </p>
              <h1 className="text-[clamp(2.1rem,1rem+5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                {ff(SLOGAN.ff)}
              </h1>
              <p className="mt-5 text-lg text-white/70">{SLOGAN.fr}</p>
              <div className="mt-8 grid gap-4 sm:w-[24rem]">
                <Cta href="/inscription" icon={<BookOpen />} title={ff(UI.buy.ff)} sub={UI.buy.fr} className="w-full" />
                <GroupButton tone="glass" title={ff(UI.join.ff)} sub={`${UI.join.fr} : ${formatFcfa(GROUP_PRICE_FCFA)}`} className="w-full" />
              </div>
              <p className="mt-5 text-sm text-white/60">
                Page en fulfulde en cours de relecture.{" "}
                <a href={whatsappUrl("Page en fulfulde : j'ai une correction à proposer : ")} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Une faute&nbsp;? Écrivez-nous.
                </a>
              </p>
            </div>
          </div>
          <WovenStrip id="woven-ff" />
        </section>

        <section className="shell grid gap-10 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <Line text={name} className="font-display text-3xl font-bold leading-tight sm:text-5xl" />
            <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full lg:block">
              <Image src={PHOTOS.puits.src} alt={PHOTOS.puits.alt} fill sizes="28rem" placeholder="blur" className="object-cover" />
            </div>
          </div>
          <div className="grid gap-8">
            {story.map((p) => (
              <Line key={p.ff} text={p} className="reveal border-l-4 border-orange-light pl-5 font-display text-xl font-semibold leading-snug sm:text-2xl" />
            ))}
          </div>
        </section>

        <section className="bg-sand py-20 sm:py-28">
          <div className="shell">
            <Line text={UI.steps} className="display-lg font-bold" />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS_FF.map((s, i) => (
                <li key={s.ff} className="reveal flex gap-4 rounded-3xl bg-white p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-grad font-display font-bold text-white">{i + 1}</span>
                  <Line text={s} className="font-display text-xl font-semibold leading-snug" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="shell grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full">
            <Image src={PHOTOS.soleil.src} alt={PHOTOS.soleil.alt} fill sizes="(min-width: 1024px) 34rem, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <div>
            <Line text={FATHERS_HOUSE.title} className="display-md font-bold" />
            <Line text={FATHERS_HOUSE.image} className="mt-6 font-display text-2xl font-semibold leading-snug text-orange" />
            <Line text={FATHERS_HOUSE.story} className="mt-6 text-lg leading-relaxed" />
          </div>
        </section>

        <Quotes />

        <section className="grain bg-night py-20 text-white sm:py-28">
          <div className="shell grid items-center gap-10 sm:grid-cols-[14rem_1fr] sm:gap-14">
            <Image src="/ebook/couverture-ff.jpg" alt={`Couverture du livre en fulfulde « ${SLOGAN.ff} »`} width={875} height={1240} sizes="14rem" className="mx-auto h-auto w-52 rounded-xl shadow-2xl sm:w-full" />
            <div>
              <Line text={UI.languages} fr="text-white/60" className="mb-7 font-display text-2xl font-semibold leading-snug" />
              <PriceLadder />
              <Cta href="/inscription" icon={<BookOpen />} title={ff(UI.buy.ff)} sub={UI.buy.fr} className="mt-8 w-full sm:w-auto" />
            </div>
          </div>
        </section>

        <section className="bg-orange-grad py-20 text-white sm:py-28">
          <div className="shell">
            <Line text={UI.together} fr="text-white/85" className="display-lg font-bold" />
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <GroupButton tone="paper" title={ff(UI.join.ff)} sub={`${UI.join.fr} : ${formatFcfa(GROUP_PRICE_FCFA)}`} className="w-full sm:w-auto" />
              <Cta href={whatsappUrl()} external tone="glass" icon={<WhatsAppIcon />} title={ff(UI.write.ff)} sub={UI.write.fr} className="w-full sm:w-auto" />
              <Cta href={TIKTOK_URL} external tone="glass" icon={<TikTokIcon />} title={ff(UI.tiktok.ff)} sub={UI.tiktok.fr} className="w-full sm:w-auto" />
              <Cta href={FACEBOOK_URL} external tone="glass" icon={<FacebookIcon />} title={ff(UI.facebook.ff)} sub={UI.facebook.fr} className="w-full sm:w-auto" />
            </div>
            <Line text={KEEP_GOING} fr="text-white/85" className="mt-12 font-display text-3xl font-semibold" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
