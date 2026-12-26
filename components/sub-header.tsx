import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import logo from "@/public/brand/logo-horizontal.png";

/** Header of the inner pages: the logo and the way back. */
export function SubHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" aria-label="Yérima Na'ari, accueil" className="shrink-0 rounded-lg">
          <Image src={logo} alt="Yérima Na'ari" loading="eager" className="h-10 w-auto" />
        </Link>
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink">
          <ArrowLeft className="h-4 w-4" />
          Accueil
        </Link>
      </div>
    </header>
  );
}
