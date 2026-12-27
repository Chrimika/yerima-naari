import Image from "next/image";
import { PORTRAIT } from "@/lib/photos";

/** His face in a circle, framed tight (the source photo is a bust). */
export function Avatar({ className = "h-14 w-14", alt = PORTRAIT.alt }: { className?: string; alt?: string }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}>
      <Image src={PORTRAIT.src} alt={alt} fill sizes="12rem" className="origin-[49%_32%] scale-[1.55] object-cover" />
    </span>
  );
}
