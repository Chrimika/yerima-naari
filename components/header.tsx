"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { WHATSAPP_GROUP_URL } from "@/lib/contact";
import logo from "@/public/brand/logo-horizontal.png";

const NAV = [
  { href: "#mission", label: "Mission" },
  { href: "#a-propos", label: "À propos" },
  { href: "#ebooks", label: "E-books" },
  { href: "#formations", label: "Formations" },
  { href: "#faq", label: "Questions" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        open
          ? "bg-cream shadow-[0_1px_0_var(--line)]"
          : scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_var(--line)]"
            : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        <Link href="/" aria-label="Yérima Na'ari, accueil" className="shrink-0">
          <Image src={logo} alt="Yérima Na'ari" priority className="h-10 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink/75 hover:text-orange transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !py-2.5 !px-4 text-sm hidden sm:inline-flex"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Rejoindre le groupe
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="lg:hidden grid place-items-center w-11 h-11 rounded-full bg-white border border-line"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-line px-5 pb-6 pt-2"
        >
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-lg font-semibold font-display border-b border-line"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full mt-5"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Rejoindre le groupe WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
