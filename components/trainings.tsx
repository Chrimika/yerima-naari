import Image from "next/image";
import { Briefcase, Home, MoveRight, Sprout, Wallet } from "lucide-react";
import { Motif, type MotifName } from "@/components/art";
import { GroupButton, SectionLabel } from "@/components/ui";
import { TRAININGS } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";

const LOOK: Record<
  (typeof TRAININGS)[number]["icon"],
  { icon: typeof Sprout; motif: MotifName; head: string }
> = {
  sprout: { icon: Sprout, motif: "circles", head: "bg-teal-grad" },
  wallet: { icon: Wallet, motif: "growth", head: "bg-orange-grad" },
  briefcase: { icon: Briefcase, motif: "steps", head: "bg-ink" },
  home: { icon: Home, motif: "weave", head: "bg-teal-grad" },
};

export function Trainings() {
  return (
    <section id="formations" className="anchor overflow-hidden bg-sand py-20 sm:py-28">
      <div className="shell">
        <SectionLabel n="04">Formations · bientôt</SectionLabel>
        <div className="mt-7 grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <h2 className="display-lg font-bold">
            Des formations pour <span className="text-teal-grad">passer à l&apos;action</span>
          </h2>
          <p className="text-lg leading-relaxed text-ink/70">
            Elles sont en préparation. Rejoignez le groupe WhatsApp pour être informé en premier de
            leur ouverture.
          </p>
        </div>

        <figure className="reveal relative mt-10 h-56 overflow-hidden rounded-[2rem] sm:h-80">
          <Image
            src={PHOTOS.artisans.src}
            alt={PHOTOS.artisans.alt}
            fill
            sizes="(min-width: 1240px) 74rem, 100vw"
            placeholder="blur"
            className="object-cover object-[50%_40%]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
          <figcaption className="absolute inset-x-5 bottom-5 font-display text-2xl font-semibold text-white sm:inset-x-8 sm:bottom-7 sm:text-4xl">
            Apprendre, puis agir.
          </figcaption>
        </figure>

        {/* Phones: swipe sideways. Larger screens: grid. */}
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:pb-10 [&::-webkit-scrollbar]:hidden">
          {TRAININGS.map((t, i) => {
            const look = LOOK[t.icon];
            const Icon = look.icon;
            return (
              <li
                key={t.title}
                className={`group flex w-[78%] max-w-[19rem] shrink-0 snap-start flex-col rounded-[2rem] bg-white p-2.5 shadow-[0_24px_40px_-30px_rgb(20_35_58/0.55)] transition-transform duration-500 hover:-translate-y-2 sm:w-auto sm:max-w-none ${
                  i % 2 === 1 ? "lg:translate-y-10 lg:hover:translate-y-8" : ""
                }`}
              >
                <div className={`relative h-44 overflow-hidden rounded-[1.5rem] text-white ${look.head}`}>
                  <Motif name={look.motif} className="absolute -right-6 -top-6 h-44 w-44 text-white/20 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] backdrop-blur">
                    Bientôt
                  </span>
                  <span className="absolute bottom-4 left-4 grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal-dark">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    aria-hidden
                    className="outline-text absolute -bottom-3 right-3 font-display text-7xl font-bold leading-none"
                    style={{ "--stroke": "rgb(255 255 255 / 0.7)" } as React.CSSProperties}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="p-4 pb-5">
                  <h3 className="text-[1.35rem] font-bold leading-tight">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p aria-hidden className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-orange sm:hidden">
          Faites glisser
          <MoveRight className="h-4 w-4" />
        </p>

        <GroupButton
          className="mt-8 w-full sm:mt-10 sm:w-auto"
          title="Me tenir informé"
          sub="De l'ouverture, sur WhatsApp"
        />
      </div>
    </section>
  );
}
