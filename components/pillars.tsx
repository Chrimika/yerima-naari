import Image from "next/image";
import { Landmark, Lightbulb, TrendingUp, Users, Wallet } from "lucide-react";
import { WovenStrip, WovenStripVertical } from "@/components/art";
import { GroupButton } from "@/components/ui";
import { PILLARS } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";

const LOOK: Record<
  (typeof PILLARS)[number]["icon"],
  { icon: typeof Landmark; photo: keyof typeof PHOTOS; crop: string; card: string; chip: string; text: string }
> = {
  landmark: {
    icon: Landmark,
    photo: "peule",
    crop: "object-[50%_40%]",
    card: "bg-white border border-line",
    chip: "bg-sand text-orange",
    text: "text-muted",
  },
  lightbulb: {
    icon: Lightbulb,
    photo: "classe",
    crop: "object-[48%_50%]",
    card: "bg-teal-grad text-white",
    chip: "bg-white/15 text-white",
    text: "text-white/80",
  },
  wallet: {
    icon: Wallet,
    photo: "marche",
    crop: "object-[50%_68%]",
    card: "bg-sand border border-orange/15",
    chip: "bg-white text-teal-dark",
    text: "text-ink/70",
  },
  trending: {
    icon: TrendingUp,
    photo: "sourire",
    crop: "object-[50%_20%]",
    card: "bg-orange-grad text-white",
    chip: "bg-white/15 text-white",
    text: "text-white/90",
  },
  users: {
    icon: Users,
    photo: "ordinateurs",
    crop: "object-[55%_50%]",
    card: "bg-ink text-white",
    chip: "bg-white/10 text-orange-light",
    text: "text-white/75",
  },
};

/** The five commitments: cards that stack on top of each other while scrolling. */
export function Pillars() {
  return (
    <section className="shell pb-20 sm:pb-28">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="display-lg font-bold">
            Cinq <span className="text-teal-grad">engagements</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Ce sur quoi Yérima Na&apos;ari s&apos;engage, pour que chaque jeune du Grand Nord prenne
            son avenir en main.
          </p>
          <GroupButton className="mt-8 hidden lg:inline-grid" />
        </div>

        <ol className="grid gap-5">
          {PILLARS.map((p, i) => {
            const look = LOOK[p.icon];
            const Icon = look.icon;
            const photo = PHOTOS[look.photo];
            return (
              <li
                key={p.title}
                className={`sticky grid overflow-hidden rounded-[2rem] shadow-[0_-12px_40px_-24px_rgb(20_35_58/0.45)] sm:min-h-[20rem] sm:grid-cols-[1.15fr_0.85fr] ${look.card}`}
                style={{ top: `calc(5.75rem + ${i * 0.9}rem)` }}
              >
                <div className="relative h-52 sm:order-2 sm:h-auto">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
                    placeholder="blur"
                    className={`object-cover ${look.crop}`}
                  />
                  <WovenStripVertical id={`woven-v${i}`} className="absolute inset-y-0 left-0 hidden sm:block" />
                  <WovenStrip id={`woven-h${i}`} className="absolute inset-x-0 bottom-0 bg-night sm:hidden" />
                </div>
                <div className="flex flex-col p-6 sm:p-9">
                  <div className="flex items-center gap-4">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${look.chip}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-bold tracking-[0.18em] opacity-70">
                      0{i + 1} / 0{PILLARS.length}
                    </span>
                  </div>
                  <h3 className="mt-auto pt-5 text-[1.6rem] font-bold leading-[1.1] sm:pt-10 sm:text-[2rem]">
                    {p.title}
                  </h3>
                  <p className={`mt-3 leading-relaxed ${look.text}`}>{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
