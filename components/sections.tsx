import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  Home,
  Landmark,
  Languages,
  Lightbulb,
  MapPin,
  Building2,
  MessageCircle,
  Sprout,
  TrendingUp,
  Users,
  Wallet,
  Smartphone,
} from "lucide-react";
import { EbookCover } from "@/components/ebook-cover";
import { TikTokIcon, WhatsAppIcon } from "@/components/icons";
import {
  TIKTOK_FOLLOWERS,
  TIKTOK_URL,
  WHATSAPP_GROUP_URL,
  whatsappUrl,
} from "@/lib/contact";
import { EBOOKS, EBOOK_THEMES, FAQ, PILLARS, TRAININGS, type Ebook } from "@/lib/content";
import { PROMOTER } from "@/lib/site";
import logoVerticalLight from "@/public/brand/logo-vertical-light.png";
import monogramWhite from "@/public/brand/monogram-white.png";

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

function SectionHeading({
  eyebrow,
  title,
  intro,
  word,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Large outlined word behind the title (brand guide covers). */
  word?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`relative ${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      {word && (
        <span
          aria-hidden
          className={`outline-word pointer-events-none select-none absolute -top-9 sm:-top-14 ${
            center ? "left-1/2 -translate-x-1/2" : "-left-1"
          } font-display font-bold text-[4.5rem] sm:text-[7.5rem] leading-none whitespace-nowrap ${
            dark ? "[-webkit-text-stroke-color:rgb(255_255_255/0.12)]" : ""
          }`}
        >
          {word}
        </span>
      )}
      <span className={`eyebrow relative ${dark ? "!text-orange-light" : ""}`}>{eyebrow}</span>
      <h2
        className={`relative mt-4 text-[2rem] leading-[1.08] sm:text-5xl font-bold tracking-tight ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`relative mt-5 text-lg leading-relaxed ${center ? "mx-auto" : ""} max-w-2xl ${
            dark ? "text-white/75" : "text-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

function GroupLink({
  children,
  className = "btn btn-primary",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon className="w-5 h-5" />
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Themes band                                                         */
/* ------------------------------------------------------------------ */

const THEMES = [
  "Développement personnel",
  "Éducation financière",
  "Entrepreneuriat",
  "Patrimoine",
  "Culture du Grand Nord",
  "Fulfulde de Garoua",
];

export function ThemesBand() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {THEMES.map((t) => (
        <li key={t} className="flex items-center gap-10 font-display text-lg sm:text-xl font-medium whitespace-nowrap">
          {t}
          <span className="text-orange-light" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="bg-teal-deep text-white py-5 overflow-hidden">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mission                                                             */
/* ------------------------------------------------------------------ */

const PILLAR_ICONS = {
  landmark: Landmark,
  lightbulb: Lightbulb,
  wallet: Wallet,
  trending: TrendingUp,
  users: Users,
};

export function Mission() {
  return (
    <section id="mission" className="scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading
        word="Mission"
        eyebrow="Notre mission"
        title={
          <>
            Éveiller les consciences, <span className="text-teal-grad">changer les mentalités.</span>
          </>
        }
        intro="Transmettre le savoir, valoriser notre culture et apprendre à chacun à faire grandir ce qu'il a. Voici les cinq engagements de Yérima Na'ari."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((p, i) => {
          const Icon = PILLAR_ICONS[p.icon];
          return (
            <article key={p.title} className="reveal card p-7 group transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between">
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-sand text-teal-dark transition-colors group-hover:bg-teal-dark group-hover:text-white">
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </span>
                <span className="font-display text-4xl font-bold text-orange-grad leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted leading-relaxed">{p.text}</p>
            </article>
          );
        })}

        <div className="reveal relative overflow-hidden rounded-[1.75rem] bg-teal-grad text-white p-7 flex flex-col">
          <Image
            src={monogramWhite}
            alt=""
            aria-hidden
            className="absolute -right-6 -bottom-8 w-40 h-auto opacity-10"
          />
          <h3 className="relative text-2xl font-bold leading-snug">
            Prêt à changer d&apos;état d&apos;esprit&nbsp;?
          </h3>
          <p className="relative mt-2 mb-7 text-white/75 text-[0.95rem] leading-relaxed">
            Rejoignez celles et ceux qui ont décidé de prendre leur avenir en main.
          </p>
          <GroupLink className="btn btn-light relative mt-auto self-start">
            Rejoindre le groupe
          </GroupLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function About() {
  const facts = [
    { icon: MapPin, text: "Originaire du village de Na'ari, dans le Grand Nord du Cameroun" },
    { icon: Languages, text: "Enseigne en Fulfulde de Garoua, la langue de chez nous" },
    { icon: Building2, text: `Projet porté par ${PROMOTER}` },
  ];

  return (
    <section id="a-propos" className="scroll-mt-20 bg-sand/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32 grid lg:grid-cols-2 gap-14 items-center">
        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-teal-grad aspect-[5/4] grid place-items-center p-10">
            <Image
              src={monogramWhite}
              alt=""
              aria-hidden
              className="absolute -left-10 -top-10 w-64 h-auto opacity-[0.07]"
            />
            <Image
              src={logoVerticalLight}
              alt="Logo Yérima Na'ari"
              className="relative w-full max-w-[340px] h-auto"
            />
            <div className="brand-band absolute inset-x-0 bottom-0" />
          </div>
          <ul className="mt-6 grid gap-3">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[0.95rem] font-medium">
                <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-white text-orange shadow-sm">
                  <Icon className="w-4 h-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading word="Yérima" eyebrow="À propos" title="Qui est Yérima Na'ari ?" />
          <div className="mt-6 space-y-5 text-lg text-muted leading-relaxed">
            <p>
              Yérima Na&apos;ari est un jeune Camerounais originaire du village de Na&apos;ari. Très
              attaché à ses origines, à sa langue et à sa culture, il a fait du{" "}
              <strong className="text-ink font-semibold">Fulfulde de Garoua</strong> son outil pour
              transmettre le savoir et éveiller les consciences.
            </p>
            <p>
              Dans ses contenus, il parle de développement personnel, d&apos;éducation financière,
              d&apos;entrepreneuriat et de patrimoine. Son combat&nbsp;: défaire les mentalités qui
              nous freinent et pousser les jeunes à prendre leur avenir en main.
            </p>
          </div>
          <p className="mt-8 border-l-4 border-orange pl-5 font-display text-2xl sm:text-[1.7rem] font-semibold leading-snug text-ink">
            Sa conviction&nbsp;: la pauvreté n&apos;est pas une fatalité. Le Grand Nord, et
            l&apos;Afrique, peuvent compter sur une génération autonome.
          </p>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost mt-9"
          >
            <TikTokIcon className="w-4 h-4" />
            Voir ses vidéos sur TikTok
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* E-books                                                             */
/* ------------------------------------------------------------------ */

function formatFcfa(n: number) {
  return `${new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, "\u00a0")} FCFA`;
}

function EbookCard({ ebook }: { ebook: Ebook }) {
  const soon = ebook.status === "bientot";
  return (
    <div className="reveal card overflow-hidden grid md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative bg-sand/70 py-14 px-6 grid place-items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.9),transparent_60%)]" />
        <EbookCover title={ebook.title} subtitle={ebook.subtitle} />
      </div>

      <div className="p-8 sm:p-10 flex flex-col">
        {soon ? (
          <span className="pill self-start bg-orange/10 text-orange">
            <Clock className="w-4 h-4" />
            Bientôt disponible
          </span>
        ) : (
          <span className="pill self-start bg-teal-dark/10 text-teal-dark">
            <Check className="w-4 h-4" />
            Disponible
          </span>
        )}

        <h3 className="mt-5 text-3xl font-bold leading-tight">{ebook.title}</h3>
        <p className="mt-2 text-muted">{ebook.subtitle}</p>

        <p className="mt-7 text-sm font-bold uppercase tracking-[0.14em] text-ink/60">
          Les thèmes de nos e-books
        </p>
        <ul className="mt-4 grid gap-3">
          {EBOOK_THEMES.map((t) => (
            <li key={t} className="flex items-start gap-3">
              <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-teal-dark text-white">
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              <span className="text-[0.95rem]">{t}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center gap-2 text-sm text-muted">
          <Smartphone className="w-4 h-4 text-orange" />
          Paiement par Mobile Money ou carte bancaire
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
          {soon ? (
            <GroupLink>Être prévenu de la sortie</GroupLink>
          ) : (
            <a
              href={whatsappUrl(`Bonjour, je veux acheter l'e-book « ${ebook.title} ».`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Commander l&apos;e-book
            </a>
          )}
          {ebook.priceFcfa ? (
            <span className="font-display text-2xl font-bold">{formatFcfa(ebook.priceFcfa)}</span>
          ) : (
            <span className="text-sm text-muted leading-snug max-w-[15rem]">
              La sortie sera annoncée en premier dans le groupe WhatsApp.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Ebooks() {
  return (
    <section id="ebooks" className="scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <SectionHeading
        word="E-books"
        eyebrow="E-books"
        title={
          <>
            La bibliothèque <span className="text-orange-grad">Yérima Na&apos;ari</span>
          </>
        }
        intro="Des e-books clairs et concrets, pensés pour le Grand Nord, à lire où vous voulez, même sur votre téléphone."
      />
      <div className="mt-14 grid gap-8">
        {EBOOKS.map((e) => (
          <EbookCard key={e.slug} ebook={e} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trainings                                                           */
/* ------------------------------------------------------------------ */

const TRAINING_ICONS = { sprout: Sprout, wallet: Wallet, briefcase: Briefcase, home: Home };

export function Trainings() {
  return (
    <section id="formations" className="scroll-mt-20 relative overflow-hidden bg-teal-grad text-white">
      <Image
        src={monogramWhite}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 w-[440px] max-w-none h-auto opacity-[0.05]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
        <SectionHeading
          dark
          word="Formations"
          eyebrow="Formations · bientôt"
          title="Des formations pour passer à l'action."
          intro="Elles sont en préparation. Rejoignez le groupe WhatsApp pour être informé en premier de leur ouverture."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAININGS.map((t) => {
            const Icon = TRAINING_ICONS[t.icon];
            return (
              <article
                key={t.title}
                className="reveal rounded-[1.75rem] border border-white/12 bg-white/[0.06] backdrop-blur-sm p-7 flex flex-col transition-colors hover:bg-white/[0.1]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-orange-grad text-white shadow-lg shadow-black/10">
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="pill bg-white/10 text-white/85 !text-xs">Bientôt</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-[0.95rem] text-white/70 leading-relaxed">{t.text}</p>
              </article>
            );
          })}
        </div>

        <GroupLink className="btn btn-light mt-12">Être informé de l&apos;ouverture</GroupLink>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Join the community (3 steps)                                        */
/* ------------------------------------------------------------------ */

export function Community() {
  const steps = [
    { title: "Appuyez sur « Rejoindre le groupe »", text: "WhatsApp s'ouvre tout seul sur votre téléphone." },
    { title: "Confirmez dans WhatsApp", text: "Appuyez sur « Rejoindre », c'est gratuit." },
    {
      title: "Recevez les nouveautés",
      text: "Conseils, annonces des e-books et des formations, en premier.",
    },
  ];

  return (
    <section id="rejoindre" className="scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-[linear-gradient(160deg,#c5680f_0%,var(--orange)_50%,var(--orange-deep)_100%)] text-white px-7 py-14 sm:px-14 sm:py-16">
        <Image
          src={monogramWhite}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-10 -bottom-16 w-80 h-auto opacity-10"
        />
        <div className="relative grid lg:grid-cols-[1fr_1.05fr] gap-12 items-center">
          <div>
            <span className="eyebrow !text-white/85">Communauté</span>
            <h2 className="mt-4 text-[2rem] leading-[1.08] sm:text-5xl font-bold tracking-tight">
              Rejoignez la communauté Yérima Na&apos;ari
            </h2>
            <p className="mt-5 text-lg text-white/85 leading-relaxed max-w-lg">
              Déjà <strong className="text-white">{TIKTOK_FOLLOWERS} personnes</strong> suivent
              Yérima Na&apos;ari sur TikTok. Sur WhatsApp, vous recevez tout en premier.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <GroupLink className="btn btn-light text-base">Rejoindre le groupe WhatsApp</GroupLink>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light text-base"
              >
                <TikTokIcon className="w-4 h-4" />
                Suivre sur TikTok
              </a>
            </div>
          </div>

          <ol className="grid gap-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex items-start gap-5 rounded-3xl bg-white/10 border border-white/15 p-5 sm:p-6"
              >
                <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-white text-orange font-display text-lg font-bold">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">{s.title}</span>
                  <span className="block mt-1 text-white/80 text-[0.95rem]">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 mx-auto max-w-6xl px-5 sm:px-8 pb-24 sm:pb-32 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
      <div>
        <SectionHeading eyebrow="Questions" title="Vos questions, nos réponses" />
        <p className="mt-5 text-muted leading-relaxed">Une autre question&nbsp;?</p>
        <a
          href={whatsappUrl("Bonjour Yérima Na'ari, j'ai une question : ")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 font-semibold text-teal-dark hover:text-orange transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Écrivez-nous sur WhatsApp
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid gap-3">
        {FAQ.map((f) => (
          <details key={f.q} className="group card !rounded-2xl px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
              {f.q}
              <ChevronDown className="w-5 h-5 shrink-0 text-orange transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
