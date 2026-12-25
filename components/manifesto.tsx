import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui";
import { MINDSET_SHIFTS } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";

/** Statement split into words that light up one line after the other while scrolling. */
const STATEMENT: { text: string; tone?: "teal" | "orange" }[] = [
  { text: "Nous transmettons le savoir, faisons vivre" },
  { text: "notre culture", tone: "teal" },
  { text: "et apprenons à chacun à faire grandir ce qu'il a, pour" },
  { text: "éveiller les consciences", tone: "orange" },
  { text: "du Grand Nord." },
];

export function Manifesto() {
  return (
    <section id="mission" className="anchor shell py-20 sm:py-28">
      <SectionLabel n="01">Notre mission</SectionLabel>

      <h2 className="display-md mt-8 max-w-[62rem] font-semibold sm:mt-10">
        {STATEMENT.map((part) =>
          part.text.split(" ").map((word, i) => (
            <span key={`${part.text}-${i}`}>
              <span
                className={`light-up ${
                  part.tone === "teal" ? "text-teal-dark" : part.tone === "orange" ? "text-orange" : ""
                }`}
              >
                {word}
              </span>{" "}
            </span>
          )),
        )}
      </h2>

      <div className="mt-16 sm:mt-24 lg:grid lg:grid-cols-[1fr_19rem] lg:gap-12 xl:grid-cols-[1fr_23rem]">
        <figure className="mx-auto mb-12 w-full max-w-[20rem] lg:order-2 lg:mb-0 lg:max-w-none">
          <div className="relative aspect-[3/4.2] overflow-hidden rounded-b-[2rem] rounded-t-full shadow-[0_40px_60px_-35px_rgb(20_35_58/0.6)] lg:sticky lg:top-28">
            <Image
              src={PHOTOS.soleil.src}
              alt={PHOTOS.soleil.alt}
              fill
              sizes="(min-width: 1280px) 23rem, 20rem"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </figure>

        <div>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-5">
          <h3 className="text-2xl font-bold sm:text-3xl">D&apos;un état d&apos;esprit à l&apos;autre</h3>
          <p className="text-sm text-muted">Le changement que nous voulons provoquer.</p>
        </div>

        <ul>
          {MINDSET_SHIFTS.map((s, i) => (
            <li
              key={s.to}
              className="reveal group grid grid-cols-[2.25rem_1fr] items-center gap-x-3 border-b border-line py-5 transition-colors hover:bg-white sm:grid-cols-[3.5rem_1fr_3rem_1.1fr] sm:gap-x-5 sm:py-7"
            >
              <span className="row-span-2 self-start pt-1 font-display text-sm font-bold text-orange sm:row-span-1 sm:self-center sm:pl-3 sm:pt-0">
                0{i + 1}
              </span>
              <span className="text-[0.95rem] text-muted sm:text-xl">
                <span className="strike">{s.from}</span>
              </span>
              <span className="hidden h-11 w-11 place-items-center rounded-full border border-line bg-white text-teal-dark transition-all duration-300 group-hover:-rotate-45 group-hover:border-orange group-hover:bg-orange group-hover:text-white sm:grid">
                <ArrowRight className="h-5 w-5" />
              </span>
              <span className="col-start-2 mt-1 font-display text-[1.6rem] font-semibold leading-tight text-ink sm:col-start-auto sm:mt-0 sm:text-4xl lg:text-3xl xl:text-4xl">
                {s.to}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
