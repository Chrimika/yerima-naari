"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sendTrack } from "@/lib/analytics";

/** Visible text of a clicked element, short and on one line. */
function labelOf(el: HTMLElement) {
  const text = el.getAttribute("data-track") || el.getAttribute("aria-label") || el.innerText || "";
  return text.replace(/\s+/g, " ").trim().slice(0, 80);
}

/** Records page views and clicks on links and buttons for the admin « Visites » tab. */
export function Analytics() {
  const pathname = usePathname();
  const skip = !pathname || pathname.startsWith("/admin");

  useEffect(() => {
    if (skip) return;
    let referrer = "";
    try {
      const from = document.referrer && new URL(document.referrer).host;
      if (from && from !== window.location.host) referrer = from;
    } catch {}
    const t = setTimeout(() => sendTrack({ type: "page_view", path: pathname, referrer }), 400);
    return () => clearTimeout(t);
  }, [pathname, skip]);

  useEffect(() => {
    if (skip) return;
    const onClick = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-track], a[href], button");
      if (!el) return;
      const href = el instanceof HTMLAnchorElement ? el.href : undefined;
      sendTrack({ type: "click", path: window.location.pathname, label: labelOf(el), href });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [skip]);

  return null;
}
