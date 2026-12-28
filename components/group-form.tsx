"use client";

import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { Check, LoaderCircle } from "lucide-react";
import { FieldBox } from "@/components/field-box";
import { WhatsAppIcon } from "@/components/icons";
import { PaymentReturn } from "@/components/payment-return";
import { GROUP_FIELDS, validate, type Values } from "@/lib/registration";
import { formatFcfa, GROUP_PRICE_FCFA } from "@/lib/offer";
import { GROUP_PURCHASE_KEY } from "@/lib/ebook";

function savedAccess() {
  try {
    return localStorage.getItem(GROUP_PURCHASE_KEY);
  } catch {
    return null;
  }
}
const noSubscription = () => () => {};

/** Paid access to the WhatsApp group: a few details, then SasPay. */
export function GroupForm({ salesOpen }: { salesOpen: boolean }) {
  const reference = useSearchParams().get("ref");
  const [values, setValues] = useState<Values>({});
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Values>({});
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const access = useSyncExternalStore(noSubscription, savedAccess, () => null);

  if (reference) return <PaymentReturn reference={reference} />;

  if (done) {
    return (
      <div role="status" className="rounded-[2rem] border border-line bg-white p-7 text-center sm:p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-grad text-white">
          <Check className="h-8 w-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold sm:text-3xl">Merci, c&apos;est noté !</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">Nous vous écrirons sur WhatsApp pour la suite.</p>
      </div>
    );
  }

  const showErrors = (found: Values) => {
    setErrors(found);
    const first = GROUP_FIELDS.find((f) => found[f.name]);
    if (first) requestAnimationFrame(() => document.getElementById(`f-${first.name}`)?.focus());
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    const found = validate(values, GROUP_FIELDS).errors;
    if (Object.keys(found).length) return showErrors(found);
    if (!consent) return setMessage("Cochez la case pour continuer.");

    setSending(true);
    const website = new FormData(e.currentTarget).get("website");
    const res = await fetch("/api/inscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, product: "group", consent, website, amount: GROUP_PRICE_FCFA }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);

    if (!res?.ok || !data) {
      setSending(false);
      if (data?.errors) showErrors(data.errors);
      return setMessage(data?.error ?? "Connexion impossible. Vérifiez votre réseau puis réessayez.");
    }
    if (data.checkoutUrl) {
      try {
        localStorage.setItem(GROUP_PURCHASE_KEY, data.reference);
      } catch {}
      return window.location.assign(data.checkoutUrl);
    }
    setSending(false);
    setDone(true);
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 rounded-[2rem] border border-line bg-white/70 p-5 sm:p-9">
      {access && (
        <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
          Vous avez déjà payé sur ce téléphone&nbsp;?{" "}
          <a href={`/groupe?ref=${encodeURIComponent(access)}`} className="font-bold text-teal-dark underline">
            Retrouver mon accès
          </a>
        </p>
      )}
      <div>
        <h2 className="text-2xl font-bold">Vos coordonnées</h2>
        <p className="mt-1.5 text-sm text-muted">Cinq réponses, puis le paiement.</p>
      </div>

      {GROUP_FIELDS.map((f) => (
        <FieldBox
          key={f.name}
          field={f}
          value={values[f.name] ?? ""}
          error={errors[f.name]}
          onChange={(v) => {
            setValues((all) => ({ ...all, [f.name]: v }));
            setErrors((all) => ({ ...all, [f.name]: "" }));
          }}
        />
      ))}

      {/* Honeypot: hidden from people, filled by bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setMessage("");
          }}
          className="mt-0.5 h-5 w-5 shrink-0 accent-teal-dark"
        />
        <span>
          J&apos;accepte que Yérima Na&apos;ari enregistre mes réponses et me contacte sur WhatsApp.{" "}
          <a href="/confidentialite" target="_blank" className="font-semibold text-teal-dark underline">
            Ce que nous en faisons
          </a>
        </span>
      </label>

      {message && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {message}
        </p>
      )}

      <button type="submit" disabled={sending} className="cta cta-orange w-full disabled:opacity-70">
        <span aria-hidden className="cta-ico">
          {sending ? <LoaderCircle className="animate-spin" /> : <WhatsAppIcon />}
        </span>
        <span>
          <span className="cta-title">{salesOpen ? `Payer ${formatFcfa(GROUP_PRICE_FCFA)}` : "Envoyer ma demande"}</span>
          <span className="cta-sub">{salesOpen ? "Mobile Money ou carte" : "Aucun paiement maintenant"}</span>
        </span>
        <span />
      </button>
    </form>
  );
}
