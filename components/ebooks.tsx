import Image from "next/image";
import { Check, Clock, CreditCard, Smartphone } from "lucide-react";
import { EbookCover } from "@/components/ebook-cover";
import { WhatsAppIcon } from "@/components/icons";
import { Cta, GroupButton, keepHyphens, SectionLabel } from "@/components/ui";
import { whatsappUrl } from "@/lib/contact";
import { EBOOKS, EBOOK_THEMES, type Ebook } from "@/lib/content";
import monogram from "@/public/brand/monogram.png";

function formatFcfa(n: number) {
  return `${new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, "\u00a0")} FCFA`;
}

/** Small phone showing that the e-book can be read on it. Text lines are placeholders. */
function ReaderPhone({ title }: { title: string }) {
  return (
    <div
      aria-hidden
      className="float absolute -bottom-2 right-1 w-[7.25rem] rounded-[1.4rem] border-[5px] border-[#0c0f14] bg-cream p-3 text-ink shadow-[0_30px_50px_-18px_rgb(0_0_0/0.75)] sm:right-6 sm:w-[9rem]"
    >
      <div className="mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-ink/20" />
      <Image src={monogram} alt="" className="h-auto w-6" />
      <p className="mt-2 font-display text-[0.72rem] font-bold leading-tight sm:text-sm">{keepHyphens(title)}</p>
      <div className="mt-2 h-0.5 w-8 bg-orange-light" />
      <div className="mt-3 grid gap-1.5">
        {[100, 92, 96, 70, 100, 84, 94, 55].map((w, i) => (
          <span key={i} className="h-1 rounded-full bg-ink/12" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

function EbookFeature({ ebook }: { ebook: Ebook }) {
  const soon = ebook.status === "bientot";
  return (
    <article className="reveal grain grid overflow-hidden rounded-[2.25rem] bg-ink text-white sm:rounded-[2.75rem] lg:grid-cols-[0.95fr_1.05fr]">
      {/* stage */}
      <div className="relative grid min-h-[25rem] place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1f7f92_0%,#0f4f63_38%,#0b2f41_75%)] px-6 py-14 sm:min-h-[32rem]">
        <div aria-hidden className="absolute left-1/2 top-[44%] h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12 sm:h-[28rem] sm:w-[28rem]" />
        <div aria-hidden className="absolute left-1/2 top-[44%] h-[16rem] w-[16rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20 sm:h-[21rem] sm:w-[21rem]" />
        <div aria-hidden className="absolute bottom-6 left-1/2 h-10 w-4/5 -translate-x-1/2 rounded-[100%] bg-black/45 blur-xl" />

        <div className="relative -translate-x-6 sm:-translate-x-10">
          <EbookCover slug={ebook.slug} title={ebook.title} subtitle={ebook.subtitle} />
        </div>
        <ReaderPhone title={ebook.title} />

        <span
          className={`absolute left-5 top-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] ${
            soon ? "bg-orange-light text-white" : "bg-white text-teal-dark"
          }`}
        >
          {soon ? <Clock className="h-4 w-4" /> : <Check className="h-4 w-4" />}
          {soon ? "Bientôt" : "Disponible"}
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-10 lg:p-12">
        <h3 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">{keepHyphens(ebook.title)}</h3>
        <p className="mt-2 text-white/65">{ebook.subtitle}</p>

        <p className="slashes mt-9 text-white/80">Les thèmes de nos e-books</p>
        <ol className="mt-4 border-t border-white/12">
          {EBOOK_THEMES.map((t, i) => (
            <li key={t} className="flex items-baseline gap-4 border-b border-white/12 py-3.5">
              <span className="font-display text-sm font-bold text-orange-light">0{i + 1}</span>
              <span className="font-display text-lg font-medium leading-snug sm:text-xl">{t}</span>
            </li>
          ))}
        </ol>

        <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
          <li className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2">
            <Smartphone className="h-4 w-4 text-orange-light" />
            Mobile Money
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2">
            <CreditCard className="h-4 w-4 text-orange-light" />
            Carte bancaire
          </li>
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          {soon ? (
            <GroupButton className="w-full sm:w-auto" title="Me prévenir" sub="De la sortie, sur WhatsApp" />
          ) : (
            <Cta
              href={whatsappUrl(`Bonjour, je veux acheter l'e-book « ${ebook.title} ».`)}
              external
              icon={<WhatsAppIcon />}
              title="Commander l'e-book"
              sub="Sur WhatsApp"
              className="w-full sm:w-auto"
            />
          )}
          {ebook.priceFcfa ? (
            <span className="font-display text-3xl font-bold">{formatFcfa(ebook.priceFcfa)}</span>
          ) : null}
        </div>
        {soon && (
          <p className="mt-4 text-sm text-white/55">
            La sortie sera annoncée en premier dans le groupe WhatsApp.
          </p>
        )}
      </div>
    </article>
  );
}

export function Ebooks() {
  return (
    <section id="ebooks" className="anchor shell py-20 sm:py-28">
      <SectionLabel n="03">E-books</SectionLabel>
      <div className="mt-7 grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <h2 className="display-lg font-bold">
          La bibliothèque <span className="text-orange-grad">Yérima Na&apos;ari</span>
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Des e-books clairs et concrets, pensés pour le Grand Nord, à lire où vous voulez, même sur
          votre téléphone.
        </p>
      </div>
      <div className="mt-12 grid gap-8 sm:mt-14">
        {EBOOKS.map((e) => (
          <EbookFeature key={e.slug} ebook={e} />
        ))}
      </div>
    </section>
  );
}
