import Image from "next/image";
import { SLOGAN } from "@/lib/fulfulde";
import { ArrowUpRight } from "lucide-react";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import { InstallApp } from "@/components/install-app";
import {
  FACEBOOK_URL,
  TIKTOK_HANDLE,
  TIKTOK_URL,
  WHATSAPP_NUMBER_DISPLAY,
  whatsappUrl,
} from "@/lib/contact";
import { NAV } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { PROMOTER } from "@/lib/site";
import logoLight from "@/public/brand/logo-horizontal-light.png";

/** One half of the scrolling invitation (two halves make a seamless loop). */
function Invite() {
  return (
    <span aria-hidden className="flex shrink-0 items-center">
      {[0, 1].map((i) => (
        <span key={i} className="flex items-center gap-8 pr-8 font-display text-4xl font-bold whitespace-nowrap sm:text-7xl">
          Rejoignez le mouvement
          <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-grad sm:h-20 sm:w-20">
            <ArrowUpRight className="h-6 w-6 sm:h-10 sm:w-10" />
          </span>
        </span>
      ))}
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const follow = [
    { href: "/groupe", label: "Groupe WhatsApp", Icon: WhatsAppIcon },
    { href: TIKTOK_URL, label: `TikTok ${TIKTOK_HANDLE}`, Icon: TikTokIcon },
    { href: FACEBOOK_URL, label: "Facebook", Icon: FacebookIcon },
    { href: whatsappUrl(), label: WHATSAPP_NUMBER_DISPLAY, Icon: WhatsAppIcon },
  ];

  return (
    <footer id="pied" className="mt-auto overflow-hidden bg-night text-white">
      <a
        href="/groupe"
        aria-label="Rejoignez le mouvement : groupe WhatsApp"
        className="block border-b border-white/10 py-9 transition-colors hover:bg-white/5 sm:py-12"
      >
        <span className="marquee flex w-max" style={{ "--speed": "30s" } as React.CSSProperties}>
          <Invite />
          <Invite />
        </span>
      </a>

      <div className="shell grid gap-12 pb-12 pt-16 sm:grid-cols-2 md:grid-cols-[1.3fr_0.8fr_1.4fr] md:gap-8">
        <div className="sm:col-span-2 md:col-span-1">
          <Image src={logoLight} alt="Yérima Na'ari" className="h-16 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/65">
            Éveiller les consciences et transformer les mentalités du Grand Nord Cameroun, par la
            transmission du savoir, la culture et l&apos;éducation financière.
          </p>
          <p lang="ff" className="mt-5 max-w-sm font-display text-xl font-semibold leading-snug text-orange-light">
            {SLOGAN.ff}
          </p>
          <InstallApp className="mt-7 w-full max-w-sm" />
        </div>

        <nav aria-label="Liens du pied de page">
          <p className="slashes text-white/80">Le site</p>
          <ul className="mt-5 grid gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1.5 text-white/70 transition-colors hover:text-orange-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="slashes text-white/80">Nous suivre</p>
          <ul className="mt-5 grid gap-2.5">
            {follow.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex items-center gap-3 rounded-2xl border border-white/12 p-2 pr-4 text-sm font-semibold transition-colors hover:border-orange-light"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/40" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* giant name */}
      <p
        aria-hidden
        className="select-none whitespace-nowrap bg-gradient-to-b from-white/25 to-white/0 bg-clip-text pt-2 text-center font-display text-[min(15.4vw,13.5rem)] font-extrabold leading-[1.05] tracking-tight text-transparent"
      >
        Yérima Na&apos;ari
      </p>

      <div className="shell flex flex-col justify-between gap-2 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row">
        <p>
          © {year} Yérima Na&apos;ari. Tous droits réservés.{" "}
          <a href="/confidentialite" className="underline underline-offset-2 hover:text-orange-light">
            Confidentialité
          </a>
          {" · "}
          <a href="/admin" rel="nofollow" className="underline underline-offset-2 hover:text-orange-light">
            Se connecter
          </a>
        </p>
        <p>
          Un projet porté par <span className="font-semibold text-white/85">{PROMOTER}</span>
        </p>
      </div>
      <details className="shell pb-5 text-xs leading-relaxed text-white/55">
        <summary className="cursor-pointer py-2 font-semibold">Crédits photos</summary>
        <p className="mt-1">
          Photos d&apos;illustration, recadrées et redimensionnées. Les personnes de ces photos ne sont
          pas liées à Yérima Na&apos;ari.
        </p>
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {Object.values(PHOTOS).map((p) => (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-orange-light">
                {p.alt}
              </a>
              {" · "}
              {p.by}, {p.source} ·{" "}
              <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-orange-light">
                {p.license}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <div className="brand-band" />
    </footer>
  );
}
