"use client";

import { useRef, useSyncExternalStore } from "react";
import { ArrowUpRight, Download, EllipsisVertical, Share, X } from "lucide-react";

/**
 * « Télécharger l'application »: the browser's own install window where it exists
 * (Chrome, Edge, Samsung), otherwise the steps to follow (iPhone, TikTok browser).
 */

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

let deferred: InstallPrompt | null = null;
let installed = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

// Registered as soon as the script loads: the browser may offer the install before the page is ready.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as InstallPrompt;
    emit();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    installed = true;
    emit();
  });
  navigator.serviceWorker?.register("/sw.js", { updateViaCache: "none" }).catch(() => {});
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

const isInApp = () =>
  installed ||
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

function platform() {
  const ua = navigator.userAgent;
  if (/musical_ly|Bytedance|TikTok|FBAN|FBAV|Instagram/i.test(ua)) return "embedded";
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  return "other";
}

const STEPS: Record<string, React.ReactNode[]> = {
  embedded: [
    "Vous êtes dans le navigateur d'une autre application (TikTok, Facebook…).",
    <>
      Ouvrez son menu <EllipsisVertical className="inline h-4 w-4" /> puis « Ouvrir dans le navigateur ».
    </>,
    "Appuyez de nouveau sur « Télécharger l'application ».",
  ],
  ios: [
    <>
      Dans Safari, appuyez sur le bouton Partager <Share className="inline h-4 w-4" />.
    </>,
    "Choisissez « Sur l'écran d'accueil ».",
    "Appuyez sur « Ajouter ».",
  ],
  other: [
    <>
      Ouvrez le menu du navigateur <EllipsisVertical className="inline h-4 w-4" />.
    </>,
    "Choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ».",
    "Confirmez.",
  ],
};

export function InstallApp({ tone = "paper", className = "" }: { tone?: "paper" | "glass"; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const hidden = useSyncExternalStore(subscribe, isInApp, () => false);
  const where = useSyncExternalStore(subscribe, platform, () => "other");
  if (hidden) return null;

  const install = async () => {
    if (!deferred) return dialog.current?.showModal();
    await deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    emit();
  };

  return (
    <>
      <button type="button" onClick={install} data-track="app:installer" className={`cta cta-${tone} ${className}`}>
        <span aria-hidden className="cta-ico">
          <Download />
        </span>
        <span>
          <span className="cta-title">Télécharger l&apos;application</span>
          <span className="cta-sub">Yérima Na&apos;ari sur votre téléphone</span>
        </span>
        <span aria-hidden className="cta-go">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Installer l'application"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[2rem] bg-cream p-0 text-ink backdrop:bg-night/70"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl font-bold leading-tight">Installer l&apos;application</h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Fermer"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ol className="mt-6 grid gap-4">
            {STEPS[where].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange-grad font-display font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </dialog>
    </>
  );
}
