import Image from "next/image";
import { PHOTOS } from "@/lib/photos";

const KEYS = ["Savoir", "Culture", "Autonomie"];

/** Full-width photo of a woman at the pump, with the spirit of the project. */
export function Courage() {
  return (
    <section aria-label="Notre conviction" className="relative isolate flex h-[88svh] max-h-[46rem] min-h-[32rem] items-end overflow-hidden bg-night text-white lg:items-center">
      <Image
        src={PHOTOS.pompe.src}
        alt={PHOTOS.pompe.alt}
        fill
        sizes="(min-width: 1024px) 100vw, 190vw"
        placeholder="blur"
        className="parallax -z-10 object-cover object-[20%_50%] lg:object-center"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/35 to-transparent lg:bg-gradient-to-l lg:from-night/95 lg:via-night/55" />

      <div className="shell pb-10 sm:pb-14 lg:flex lg:justify-end lg:pb-0">
        <div className="reveal max-w-lg">
          <p className="display-md font-semibold">
            Le courage, nous l&apos;avons déjà. <span className="text-orange-light">Transmettons les clés.</span>
          </p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {KEYS.map((k) => (
              <li key={k} className="rounded-full border border-white/30 bg-night/40 px-4 py-2 text-sm font-semibold backdrop-blur">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
