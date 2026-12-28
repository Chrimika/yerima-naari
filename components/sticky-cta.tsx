"use client";

import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Cta } from "@/components/ui";

/**
 * Shortcut to the book once the first screen is gone: a bottom bar on phones,
 * a round button on larger screens. Hidden at the footer, which has its own links.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const footer = document.getElementById("pied");
      const atFooter = !!footer && footer.getBoundingClientRect().top < window.innerHeight - 60;
      setVisible(window.scrollY > window.innerHeight * 0.75 && !atFooter);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed z-30 inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-6 sm:bottom-6 transition-[translate,opacity] duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-night/90 p-1.5 pb-2.5 shadow-[0_20px_40px_-16px_rgb(0_0_0/0.6)] backdrop-blur-lg sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
        <Cta href="/inscription" icon={<BookOpen />} size="sm" title="Prendre le livre" className="flex-1" />
        <a
          href="/groupe"
          aria-label="Rejoindre le groupe WhatsApp"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_3px_0_#178a45] active:translate-y-0.5 sm:hidden"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
