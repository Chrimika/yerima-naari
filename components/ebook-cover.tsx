import Image from "next/image";
import monogramLight from "@/public/brand/monogram-light.png";

/** Stops "e-book" from breaking across two lines. */
function keepHyphens(text: string) {
  return text.replace(/-/g, "\u2011");
}

/** Book mockup drawn in CSS with the brand colours, until real covers exist. */
export function EbookCover({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="relative mx-auto w-[230px] sm:w-[260px] [perspective:1200px]">
      <div className="relative aspect-[3/4.2] rounded-r-2xl rounded-l-md bg-teal-grad text-white overflow-hidden shadow-[18px_28px_50px_-18px_rgb(11_63_79/0.7)] [transform:rotateY(-14deg)_rotateX(4deg)] transition-transform duration-500 hover:[transform:rotateY(-4deg)_rotateX(2deg)]">
        {/* spine */}
        <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
        {/* diagonal band, from the letterhead */}
        <div className="absolute -right-12 top-9 w-44 h-4 bg-orange-light rotate-[38deg]" />
        <div className="absolute -right-12 top-[4.4rem] w-44 h-1 bg-white/70 rotate-[38deg]" />

        <div className="relative h-full flex flex-col p-6 pl-8">
          <Image src={monogramLight} alt="" aria-hidden className="w-12 h-auto" />
          <p className="mt-auto text-[0.65rem] font-bold uppercase tracking-[0.2em] text-orange-light">
            E-book
          </p>
          <p className="mt-1 font-display text-2xl font-bold leading-tight">{keepHyphens(title)}</p>
          <p className="mt-2 text-xs text-white/75 leading-snug">{subtitle}</p>
          <p className="mt-6 pt-3 border-t border-white/20 text-xs font-semibold tracking-wide">
            Yérima Na&apos;ari
          </p>
        </div>
      </div>
      {/* pages */}
      <div className="absolute top-2 bottom-2 -right-2 w-3 rounded-r-md bg-[repeating-linear-gradient(90deg,#fff_0_2px,#ece6dc_2px_3px)] -z-10 [transform:rotateY(-14deg)]" />
    </div>
  );
}
