import Image from "next/image";
import { Motif, WovenStrip } from "@/components/art";
import { keepHyphens } from "@/components/ui";
import monogramWhite from "@/public/brand/monogram-white.png";

/** 3D book mockup: the real cover when there is one, else drawn with the brand colours. */
export function EbookCover({
  slug,
  title,
  subtitle,
  image,
}: {
  slug: string;
  title: string;
  subtitle: string;
  image?: string;
}) {
  return (
    <div className="relative w-[12.5rem] [perspective:1400px] sm:w-[16rem]">
      <div className="relative aspect-[3/4.25] transition-transform duration-700 [transform-style:preserve-3d] [transform:rotateY(-20deg)_rotateX(5deg)] hover:[transform:rotateY(-6deg)_rotateX(2deg)]">
        {/* back board and page edges */}
        <div className="absolute inset-0 rounded-r-xl bg-orange-deep [transform:translate3d(10px,3px,-22px)]" />
        <div className="absolute inset-y-[1.5%] -right-2 w-5 rounded-r-sm bg-[repeating-linear-gradient(90deg,#fff_0_2px,#ddd5c6_2px_3px)] [transform:translateZ(-8px)]" />

        {image ? (
          <div className="absolute inset-0 overflow-hidden rounded-l-md rounded-r-xl shadow-[30px_40px_60px_-20px_rgb(0_0_0/0.65)]">
            <Image src={image} alt={`Couverture du livre « ${title} »`} fill sizes="(min-width: 640px) 16rem, 12.5rem" className="object-cover" />
            <div aria-hidden className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-black/5 to-white/10" />
          </div>
        ) : (
        <div className="absolute inset-0 overflow-hidden rounded-l-md rounded-r-xl bg-teal-grad text-white shadow-[30px_40px_60px_-20px_rgb(0_0_0/0.65)]">
          <Motif name="sun" className="absolute -right-16 -top-16 h-52 w-52 text-orange-light/70" />
          <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/45 via-black/10 to-white/10" />

          <div className="relative flex h-full flex-col p-5 pl-8 sm:p-6 sm:pl-9">
            <Image src={monogramWhite} alt="" aria-hidden className="h-auto w-11" />
            <p className="mt-auto text-[0.6rem] font-bold uppercase tracking-[0.24em] text-orange-light">E-book</p>
            <p className="mt-1 font-display text-[1.5rem] font-bold leading-[1.08] sm:text-3xl">{keepHyphens(title)}</p>
            <p className="mt-2 text-[0.7rem] leading-snug text-white/75">{subtitle}</p>
            <WovenStrip id={`woven-${slug}`} className="my-4" />
            <p className="text-[0.7rem] font-semibold tracking-wide">Yérima Na&apos;ari</p>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
