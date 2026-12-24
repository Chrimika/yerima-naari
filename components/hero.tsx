import Image from "next/image";
import { ArrowRight, BookOpen, MapPin, Quote } from "lucide-react";
import { TikTokIcon, WhatsAppIcon } from "@/components/icons";
import {
  TIKTOK_FOLLOWERS,
  TIKTOK_HANDLE,
  TIKTOK_LIKES,
  TIKTOK_URL,
  WHATSAPP_GROUP_URL,
} from "@/lib/contact";
import monogram from "@/public/brand/monogram.png";
import monogramLight from "@/public/brand/monogram-light.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Big faded monogram, like the letterhead and the sweater of the brand guide. */}
      <Image
        src={monogram}
        alt=""
        aria-hidden
        loading="eager"
        className="pointer-events-none select-none absolute -right-28 -top-6 w-[560px] max-w-none opacity-[0.07] hidden md:block"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-8 sm:pt-14 pb-20 sm:pb-24 grid lg:grid-cols-[1.22fr_0.78fr] gap-14 lg:gap-12 items-center">
        <div>
          <span className="pill bg-white border border-line text-ink/80 shadow-sm">
            <MapPin className="w-4 h-4 text-orange" />
            Grand Nord Cameroun · Fulfulde de Garoua
          </span>

          <h1 className="mt-6 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight">
            La pauvreté n&apos;est pas{" "}
            <span className="text-orange-grad">une fatalité.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted leading-relaxed max-w-xl">
            Yérima Na&apos;ari transmet, en Fulfulde, les clés du{" "}
            <strong className="text-ink font-semibold">développement personnel</strong>, de l&apos;
            <strong className="text-ink font-semibold">éducation financière</strong> et de l&apos;
            <strong className="text-ink font-semibold">entrepreneuriat</strong>. Pour une jeunesse
            du Grand Nord consciente, instruite et autonome.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Rejoindre le groupe WhatsApp
            </a>
            <a href="#ebooks" className="btn btn-ghost">
              Découvrir les e-books
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-4 group"
          >
            <span className="grid place-items-center w-12 h-12 rounded-full bg-ink text-white transition-transform group-hover:scale-105">
              <TikTokIcon className="w-5 h-5" />
            </span>
            <span className="text-sm leading-snug">
              <span className="block text-ink">
                <strong className="font-display text-xl font-bold">{TIKTOK_FOLLOWERS}</strong>{" "}
                abonnés ·{" "}
                <strong className="font-display text-xl font-bold">{TIKTOK_LIKES}</strong> j&apos;aime
              </span>
              <span className="text-muted group-hover:text-orange transition-colors">
                sur TikTok {TIKTOK_HANDLE}
              </span>
            </span>
          </a>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:mr-0">
      <div className="relative min-h-[30rem] lg:min-h-[33rem] rounded-[2.25rem] bg-teal-grad text-white p-8 pb-16 sm:p-10 sm:pb-16 flex flex-col justify-between overflow-hidden shadow-[0_40px_80px_-30px_rgb(11_63_79/0.65)]">
        {/* Orange curve with a white thread, taken from the business card. */}
        <svg
          viewBox="0 0 200 500"
          preserveAspectRatio="none"
          className="absolute right-0 top-0 h-full w-[30%]"
          aria-hidden
        >
          <defs>
            <linearGradient id="hero-band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--orange-light)" />
              <stop offset="1" stopColor="var(--orange)" />
            </linearGradient>
          </defs>
          <path d="M118 0 C -12 170, -12 330, 118 500" stroke="#fff" strokeWidth="3" fill="none" opacity="0.85" />
          <path d="M150 0 C 20 170, 20 330, 150 500 L200 500 C 70 330, 70 170, 200 0 Z" fill="url(#hero-band)" />
        </svg>

        <Image src={monogramLight} alt="" aria-hidden className="relative w-24 sm:w-28 h-auto" priority />

        <figure className="relative pr-[24%]">
          <Quote className="w-8 h-8 text-orange-light" aria-hidden />
          <blockquote>
            <p lang="ff" className="mt-3 font-display text-[1.5rem] sm:text-[1.65rem] font-semibold leading-[1.18]">
              Tokkam, mi hollétée noy a wourtirta talakaakou.
            </p>
          </blockquote>
          <figcaption className="mt-4 text-sm text-white/75 leading-relaxed">
            « Suivez-moi, je vous montre comment sortir de la pauvreté. »
            <span className="block mt-1 font-semibold text-white">Yérima Na&apos;ari</span>
          </figcaption>
        </figure>
      </div>

      <div className="float absolute -right-3 sm:-right-8 top-10 card !rounded-2xl px-4 py-3 flex items-center gap-3">
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-sand text-orange">
          <BookOpen className="w-5 h-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs text-muted">Premier e-book</span>
          <span className="block text-sm font-bold">Bientôt disponible</span>
        </span>
      </div>

      <div
        className="float absolute right-4 sm:right-8 -bottom-7 card !rounded-2xl px-4 py-3 flex items-center gap-3"
        style={{ animationDelay: "-3s" }}
      >
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#25D366] text-white">
          <WhatsAppIcon className="w-5 h-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs text-muted">Communauté</span>
          <span className="block text-sm font-bold">Gratuite, sur WhatsApp</span>
        </span>
      </div>
    </div>
  );
}
