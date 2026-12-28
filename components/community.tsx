import Image from "next/image";
import { CheckCheck, ChevronLeft } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { FacebookIcon, TikTokIcon } from "@/components/icons";
import { InstallApp } from "@/components/install-app";
import { Cta, GroupButton } from "@/components/ui";
import { FACEBOOK_URL, TIKTOK_FOLLOWERS, TIKTOK_URL } from "@/lib/contact";
import { UI } from "@/lib/fulfulde";
import { formatFcfa, GROUP_PRICE_FCFA } from "@/lib/offer";
import qr from "@/public/brand/qr-groupe.svg";

/** Illustration of what arrives in the group (not real messages: marked "Aperçu"). */
const PREVIEW = [
  "Bienvenue 👋 Ici, on apprend ensemble, en Fulfulde.",
  "📘 Le livre « Quitte la pauvreté, deviens quelqu'un qui possède » est disponible en trois langues.",
  "🎓 L'ouverture des formations sera annoncée dans ce groupe.",
];

const STEPS = [
  { title: "Laissez vos coordonnées", text: "Cinq réponses, depuis votre téléphone." },
  { title: `Payez ${formatFcfa(GROUP_PRICE_FCFA)}`, text: "Mobile Money ou carte, une seule fois. Offert avec le livre." },
  { title: "Entrez dans le groupe", text: "Le lien s'affiche dès que le paiement est confirmé." },
];

function ChatPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div aria-hidden className="absolute -inset-6 rounded-full border border-white/20 sm:-inset-10" />
      <div className="relative rounded-[2.6rem] border-[7px] border-[#10131a] bg-[#efe7dc] shadow-[0_50px_80px_-30px_rgb(60_25_0/0.8)]">
        <div className="flex items-center gap-3 rounded-t-[2.15rem] bg-teal-deep px-3 py-4 text-white">
          <ChevronLeft aria-hidden className="h-5 w-5 opacity-70" />
          <Avatar className="h-10 w-10" alt="" />
          <span className="leading-tight">
            <span className="block text-sm font-bold">Yérima Na&apos;ari</span>
            <span className="block text-[0.7rem] text-white/70">Groupe WhatsApp</span>
          </span>
        </div>

        <div className="dot-grid grid gap-2.5 px-3 pb-6 pt-4 text-ink">
          <span className="mx-auto rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">
            Aperçu
          </span>
          {PREVIEW.map((m) => (
            <p key={m} className="reveal max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[0.82rem] leading-snug shadow-sm">
              {m}
            </p>
          ))}
          <p className="reveal ml-auto flex items-end gap-1.5 rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2.5 text-[0.82rem] leading-snug shadow-sm">
            Je suis partant&nbsp;!
            <CheckCheck aria-hidden className="h-4 w-4 text-[#34b7f1]" />
          </p>
        </div>
      </div>
    </div>
  );
}

export function Community() {
  return (
    <section id="rejoindre" className="anchor grain relative overflow-hidden bg-orange-grad text-white">
      {/* curve with its white thread, from the business card */}
      <svg aria-hidden viewBox="0 0 400 600" preserveAspectRatio="none" className="absolute right-0 top-0 hidden h-full w-[38%] lg:block">
        <path d="M400 0 H230 C60 190 60 410 230 600 H400 Z" fill="var(--teal-deep)" />
        <path d="M200 0 C30 190 30 410 200 600" stroke="#fff" strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="shell relative py-20 sm:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="slashes text-white" style={{ "--slash": "#fff" } as React.CSSProperties}>
              La communauté
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,1.4rem+4.6vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              Ne restez pas seul. Rejoignez-nous.
            </h2>
            <p className="mt-4 font-display text-2xl font-semibold text-white">
              <span lang="ff">{UI.together.ff}</span>
              <span className="mt-1 block text-base font-medium text-white/75">{UI.together.fr}</span>
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
              Déjà <strong className="text-white">{TIKTOK_FOLLOWERS} personnes</strong> suivent Yérima
              Na&apos;ari sur TikTok. Sur WhatsApp, vous recevez tout en premier. L&apos;accès au groupe coûte{" "}
              <strong className="text-white">{formatFcfa(GROUP_PRICE_FCFA)}</strong>, pour réunir des personnes vraiment motivées.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <GroupButton tone="paper" className="w-full sm:w-auto" />
              <Cta
                href={TIKTOK_URL}
                external
                tone="glass"
                icon={<TikTokIcon />}
                title="Suivre sur TikTok"
                sub="Les vidéos en Fulfulde"
                className="w-full sm:w-auto"
              />
              <Cta href={FACEBOOK_URL} external tone="glass" icon={<FacebookIcon />} title="Facebook" sub="Suivre la page" className="w-full sm:w-auto" />
            </div>
            <InstallApp tone="glass" className="mt-5 w-full sm:w-auto" />

            {/* On a computer, the phone camera is the quickest way in. */}
            <div className="mt-10 hidden items-center gap-5 md:flex">
              <span className="rounded-2xl bg-white p-2.5">
                <Image src={qr} alt="Code QR de la page du groupe" unoptimized className="h-28 w-28" />
              </span>
              <p className="max-w-[14rem] text-sm leading-relaxed text-white/85">
                <strong className="block font-display text-lg text-white">Sur ordinateur&nbsp;?</strong>
                Scannez ce code avec l&apos;appareil photo de votre téléphone.
              </p>
            </div>
          </div>

          <ChatPhone />
        </div>

        <ol className="mt-20 grid gap-4 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal flex items-start gap-4 rounded-3xl border border-white/20 bg-night/30 p-5 backdrop-blur-sm sm:p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-bold text-orange">
                {i + 1}
              </span>
              <span>
                <span className="block font-display text-lg font-semibold leading-snug">{s.title}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-white/85">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
