"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { FacebookIcon, TikTokIcon } from "@/components/icons";
import { Cta, GroupButton } from "@/components/ui";
import { InstallApp } from "@/components/install-app";
import { FACEBOOK_URL, TIKTOK_HANDLE, TIKTOK_URL } from "@/lib/contact";
import { NAV } from "@/lib/content";
import logo from "@/public/brand/logo-horizontal.png";
import logoLight from "@/public/brand/logo-horizontal-light.png";
import monogramWhite from "@/public/brand/monogram-white.png";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the full-screen menu is open: lock the page, close on Escape or on a wide screen.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onWide = () => wide.matches && close();
    document.body.style.overflow = "hidden";
    const focus = window.setTimeout(() => closeRef.current?.focus(), 60);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.clearTimeout(focus);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <div aria-hidden className="progress fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-orange-light" />

      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex h-[3.75rem] max-w-[75rem] items-center justify-between gap-4 rounded-full border pl-4 pr-1.5 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-500 sm:h-[4.25rem] sm:pl-6 sm:pr-2.5 ${
            scrolled
              ? "border-line bg-white/90 shadow-[0_18px_40px_-22px_rgb(20_35_58/0.45)]"
              : "border-white/80 bg-white/90"
          }`}
        >
          <Link href="/" aria-label="Yérima Na'ari, accueil" className="shrink-0 rounded-lg">
            <Image src={logo} alt="Yérima Na'ari" priority className="h-9 w-auto sm:h-10" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink xl:px-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Cta href="/inscription" icon={<BookOpen />} size="sm" title="Le livre" className="hidden whitespace-nowrap sm:inline-grid lg:hidden xl:inline-grid" />
            <a
              href="/inscription"
              aria-label="Prendre le livre"
              className="grid h-12 w-12 place-items-center rounded-full bg-orange-grad text-white sm:hidden lg:grid xl:hidden"
            >
              <BookOpen className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Ouvrir le menu"
              className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu. Sibling of the header: a blurred parent would trap a fixed child. */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-0 z-50 overflow-y-auto bg-[linear-gradient(170deg,var(--night)_0%,var(--teal-deep)_55%,var(--teal-dark)_100%)] text-white transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] lg:hidden ${
          open
            ? "visible [clip-path:circle(160%_at_calc(100%_-_2.5rem)_2.5rem)]"
            : "invisible [clip-path:circle(0%_at_calc(100%_-_2.5rem)_2.5rem)]"
        }`}
      >
        <Image
          src={monogramWhite}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-10 h-auto w-72 opacity-[0.07]"
        />
        <div className="relative flex min-h-full flex-col px-6 pb-8">
          <div className="flex h-[5.25rem] shrink-0 items-center justify-between">
            <Image src={logoLight} alt="Yérima Na'ari" className="h-10 w-auto" />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="mt-2">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="border-b border-white/15">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-4 py-4 transition-[opacity,translate] duration-500 ${
                      open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                    style={{ transitionDelay: open ? `${0.15 + i * 0.06}s` : "0s" }}
                  >
                    <span className="w-7 text-xs font-bold text-orange-light">0{i + 1}</span>
                    <span className="font-display text-[2rem] font-semibold leading-none">{item.label}</span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-white/50" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3 pt-8">
            <Cta href="/inscription" icon={<BookOpen />} title="Prendre le livre" sub="Groupe WhatsApp offert" className="w-full" />
            <GroupButton tone="paper" className="w-full" />
            <Cta
              href={TIKTOK_URL}
              external
              tone="glass"
              icon={<TikTokIcon />}
              title={`TikTok ${TIKTOK_HANDLE}`}
              sub="Les vidéos en Fulfulde"
              className="w-full"
            />
            <Cta href={FACEBOOK_URL} external tone="glass" icon={<FacebookIcon />} title="Facebook" sub="La page Yérima Na'ari" className="w-full" />
            <InstallApp tone="glass" className="w-full" />
          </div>
        </div>
      </div>
    </>
  );
}
