"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Check, Clock, Download, LoaderCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Cta } from "@/components/ui";
import { whatsappUrl } from "@/lib/contact";
import { EBOOK_FILES } from "@/lib/ebook";
import { THANKS } from "@/lib/fulfulde";
import type { Lang, Product } from "@/lib/offer";

type Result = { status: string; product?: Product; langs?: Lang[]; groupUrl?: string | null };

function GroupAccess({ url }: { url?: string | null }) {
  if (!url) {
    return <p className="mx-auto max-w-md leading-relaxed text-muted">Nous vous enverrons le lien du groupe sur WhatsApp.</p>;
  }
  return (
    <div className="grid justify-items-center gap-3">
      <Cta href={url} external icon={<WhatsAppIcon />} title="Entrer dans le groupe" sub="Ouvre WhatsApp" className="w-full sm:w-auto" />
      <p className="max-w-sm text-sm text-muted">Ne partagez pas ce lien : le groupe est réservé aux personnes inscrites.</p>
    </div>
  );
}

/** Screen after SasPay: asks our server for the real status until it is settled. */
export function PaymentReturn({ reference }: { reference: string }) {
  const [result, setResult] = useState<Result>({ status: "checking" });

  useEffect(() => {
    let stopped = false;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const check = async () => {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference }),
      }).catch(() => null);
      const data = (await res?.json().catch(() => null)) as Result | null;
      if (stopped) return;
      const next = data?.status ?? "error";
      if ((next === "pending" || next === "error") && ++tries < 20) {
        setResult({ status: "checking" });
        timer = setTimeout(check, 6000);
      } else {
        setResult({ ...data, status: next });
      }
    };
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [reference]);

  const { status, product, langs = [], groupUrl } = result;
  const screens: Record<string, { icon: React.ReactNode; title: string; text: string }> = {
    checking: {
      icon: <LoaderCircle className="h-8 w-8 animate-spin" />,
      title: "Nous vérifions votre paiement",
      text: "Cela prend quelques secondes. Laissez cette page ouverte.",
    },
    paid: {
      icon: <Check className="h-8 w-8" />,
      title: `${THANKS} ! Paiement reçu`,
      text:
        product === "group"
          ? "Votre accès au groupe est ouvert. Gardez le lien de cette page pour le retrouver."
          : "Téléchargez ce que vous avez choisi. Gardez le lien de cette page pour le retrouver. Nous vous écrirons sur WhatsApp pour votre accompagnement offert.",
    },
    registered: {
      icon: <Check className="h-8 w-8" />,
      title: "Votre inscription est enregistrée",
      text: "Nous vous écrirons sur WhatsApp pour la suite.",
    },
  };
  const screen = screens[status] ?? {
    icon: <Clock className="h-8 w-8" />,
    title: "Paiement non confirmé",
    text: "Si vous avez été débité, écrivez-nous sur WhatsApp avec l'heure du paiement : nous vérifierons.",
  };

  return (
    <div role="status" className="rounded-[2rem] border border-line bg-white p-6 text-center sm:p-10">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-grad text-white">{screen.icon}</span>
      <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{screen.title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">{screen.text}</p>

      {status === "paid" && product !== "group" && (
        <>
          <ul className="mx-auto mt-7 grid max-w-md gap-3 text-left">
            {langs.map((lang) => (
              <li key={lang} className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-3">
                <Image src={EBOOK_FILES[lang].cover} alt="" width={875} height={1240} sizes="4rem" className="h-auto w-14 rounded-md shadow" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-bold leading-tight">{EBOOK_FILES[lang].label}</span>
                  <span className="block text-xs text-muted">{EBOOK_FILES[lang].pages} pages · PDF</span>
                </span>
                <a
                  href={`/api/ebook?ref=${encodeURIComponent(reference)}&lang=${lang}`}
                  download
                  aria-label={`Télécharger le livre en ${EBOOK_FILES[lang].inFrench}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-bold text-white"
                >
                  <Download className="h-4 w-4" />
                  Télécharger
                </a>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Le téléchargement ne démarre pas&nbsp;? Ouvrez cette page dans Chrome ou Safari.
          </p>
          <div className="mt-8 border-t border-line pt-8">
            <h3 className="mb-4 text-lg font-bold">Votre groupe WhatsApp, inclus</h3>
            <GroupAccess url={groupUrl} />
          </div>
        </>
      )}

      {status === "paid" && product === "group" && (
        <div className="mt-7">
          <GroupAccess url={groupUrl} />
        </div>
      )}

      {status !== "paid" && status !== "checking" && (
        <div className="mt-8 flex justify-center">
          <Cta
            href={whatsappUrl("Bonjour, j'ai une question sur mon paiement.")}
            external
            icon={<WhatsAppIcon />}
            title="Nous écrire"
            sub="Sur WhatsApp"
          />
        </div>
      )}
    </div>
  );
}
