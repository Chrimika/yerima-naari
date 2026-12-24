import Image from "next/image";
import { TikTokIcon, WhatsAppIcon } from "@/components/icons";
import {
  TIKTOK_HANDLE,
  TIKTOK_URL,
  WHATSAPP_GROUP_URL,
  WHATSAPP_NUMBER_DISPLAY,
  whatsappUrl,
} from "@/lib/contact";
import { PROMOTER } from "@/lib/site";
import logoLight from "@/public/brand/logo-horizontal-light.png";

const LINKS = [
  { href: "#mission", label: "Mission" },
  { href: "#a-propos", label: "À propos" },
  { href: "#ebooks", label: "E-books" },
  { href: "#formations", label: "Formations" },
  { href: "#faq", label: "Questions" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-10 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src={logoLight} alt="Yérima Na'ari" className="h-14 w-auto" />
          <p className="mt-5 text-white/65 leading-relaxed max-w-sm">
            Éveiller les consciences et transformer les mentalités du Grand Nord Cameroun, par la
            transmission du savoir, la culture et l&apos;éducation financière.
          </p>
        </div>

        <nav aria-label="Liens du pied de page">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-light">Le site</p>
          <ul className="mt-4 grid gap-2.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/75 hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-light">
            Nous suivre
          </p>
          <ul className="mt-4 grid gap-3">
            <li>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white/75 hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Groupe WhatsApp
              </a>
            </li>
            <li>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white/75 hover:text-white transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
                TikTok {TIKTOK_HANDLE}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-white/75 hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-sm text-white/50">
        <p>© {year} Yérima Na&apos;ari. Tous droits réservés.</p>
        <p>
          Un projet porté par <span className="text-white/80 font-semibold">{PROMOTER}</span>
        </p>
      </div>
      <div className="brand-band" />
    </footer>
  );
}
