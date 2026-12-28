"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Send } from "lucide-react";
import { FieldBox } from "@/components/field-box";
import { PaymentReturn } from "@/components/payment-return";
import { GroupButton } from "@/components/ui";
import { VersionPicker, versionNames } from "@/components/version-picker";
import { FIELDS, STEPS, validate, type Values } from "@/lib/registration";
import { bookPrice, formatFcfa, parseLangs, type Lang } from "@/lib/offer";
import { PURCHASE_KEY } from "@/lib/ebook";

/** Private mode may refuse storage: the purchase link then simply is not remembered. */
function savedPurchase() {
  try {
    return localStorage.getItem(PURCHASE_KEY);
  } catch {
    return null;
  }
}
const noSubscription = () => () => {};
/** ?versions=2 from the price cards: the matching boxes are ticked on arrival. */
const PRESETS: Record<string, Lang[]> = { "1": ["fr"], "2": ["fr", "ff"], "3": ["fr", "ff", "en"] };

export function RegistrationForm({ salesOpen }: { salesOpen: boolean }) {
  const params = useSearchParams();
  const reference = params.get("ref");
  const [langs, setLangs] = useState<Lang[]>(() => PRESETS[params.get("versions") ?? ""] ?? parseLangs(["fr"]));
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({ country: "Cameroun" });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Values>({});
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const purchase = useSyncExternalStore(noSubscription, savedPurchase, () => null);

  if (reference) return <PaymentReturn reference={reference} />;

  if (done) {
    return (
      <div role="status" className="rounded-[2rem] border border-line bg-white p-7 text-center sm:p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-grad text-white">
          <Check className="h-8 w-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold sm:text-3xl">Merci, c&apos;est noté !</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Votre inscription est enregistrée. Nous vous écrirons sur WhatsApp pour la suite.
        </p>
        <div className="mt-8 flex justify-center">
          <GroupButton />
        </div>
      </div>
    );
  }

  const last = step === STEPS.length - 1;
  const fields = FIELDS.filter((f) => f.step === step);

  const set = (name: string, v: string) => {
    setValues((all) => ({ ...all, [name]: v }));
    setErrors((all) => ({ ...all, [name]: "" }));
  };

  const goTo = (next: number) => {
    setStep(next);
    setMessage("");
    // Once the new step is drawn, bring its title into view.
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      form.current?.scrollIntoView({ block: "start" });
    });
  };

  /** Goes to the step of the first wrong answer and puts the cursor on it. */
  const showErrors = (found: Values) => {
    setErrors(found);
    const first = FIELDS.find((f) => found[f.name]);
    if (!first) return;
    setStep(first.step);
    requestAnimationFrame(() => {
      const input = document.getElementById(`f-${first.name}`);
      input?.focus({ preventScroll: true });
      input?.closest("[data-field]")?.scrollIntoView({ block: "center" });
    });
  };

  const price = langs.length ? bookPrice(langs.length) : 0;
  const toVersions = () => document.getElementById("versions")?.scrollIntoView({ block: "start" });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    if (!langs.length) {
      toVersions();
      return setMessage("Choisissez au moins une version du livre.");
    }
    const here = validate(values, fields).errors;
    if (Object.keys(here).length) return showErrors(here);
    if (!last) return goTo(step + 1);

    const found = validate(values).errors;
    if (Object.keys(found).length) return showErrors(found);
    if (!consent) return setMessage("Cochez la case pour continuer.");

    setSending(true);
    const website = new FormData(e.currentTarget).get("website");
    const res = await fetch("/api/inscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, consent, website, versions: langs, amount: price }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);

    if (!res?.ok || !data) {
      setSending(false);
      if (data?.errors) showErrors(data.errors);
      return setMessage(data?.error ?? "Connexion impossible. Vérifiez votre réseau puis réessayez.");
    }
    if (data.checkoutUrl) {
      try {
        localStorage.setItem(PURCHASE_KEY, data.reference);
      } catch {}
      return window.location.assign(data.checkoutUrl);
    }
    setSending(false);
    setDone(true);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="grid gap-6">
    <VersionPicker
      langs={langs}
      onChange={(next) => {
        setLangs(next);
        setMessage("");
      }}
    />
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="grid scroll-mt-4 gap-7 rounded-[2rem] border border-line bg-white/70 p-5 sm:p-9"
    >
      {purchase && step === 0 && (
        <p className="rounded-2xl bg-sand px-4 py-3 text-sm">
          Vous avez déjà payé sur ce téléphone&nbsp;?{" "}
          <a href={`/inscription?ref=${encodeURIComponent(purchase)}`} className="font-bold text-teal-dark underline">
            Retrouver mon livre
          </a>
        </p>
      )}

      <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl bg-night px-4 py-3 text-sm text-white">
        <span className="font-semibold">
          {langs.length ? `${langs.length} version${langs.length > 1 ? "s" : ""} · ${formatFcfa(price)}` : "Aucune version choisie"}
        </span>
        <button type="button" onClick={toVersions} className="font-bold text-orange-light underline underline-offset-2">
          Modifier
        </button>
      </p>

      <div>
        <p className="text-sm font-bold text-teal-dark">
          Étape {step + 1} sur {STEPS.length}
        </p>
        <h2 ref={title} tabIndex={-1} className="mt-1 text-2xl font-bold outline-none">
          {STEPS[step].title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{STEPS[step].text}</p>
        <div aria-hidden className="mt-4 grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <span key={s.title} className={`h-1.5 rounded-full ${i <= step ? "bg-orange-light" : "bg-line"}`} />
          ))}
        </div>
      </div>

      {fields.map((f) => (
        <FieldBox key={f.name} field={f} value={values[f.name] ?? ""} error={errors[f.name]} onChange={(v) => set(f.name, v)} />
      ))}

      {/* Honeypot: hidden from people, filled by bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {last && (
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
            J&apos;accepte que Yérima Na&apos;ari enregistre mes réponses et me contacte sur WhatsApp au sujet de
            l&apos;e-book, de l&apos;accompagnement et du projet.{" "}
            <a href="/confidentialite" target="_blank" className="font-semibold text-teal-dark underline">
              Ce que nous en faisons
            </a>
          </span>
        </label>
      )}

      {message && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {message}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
        {step > 0 && (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-line bg-white px-6 py-3.5 font-bold hover:border-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </button>
        )}
        <button type="submit" disabled={sending} className="cta cta-orange w-full disabled:opacity-70">
          <span aria-hidden className="cta-ico">
            {sending ? <LoaderCircle className="animate-spin" /> : last ? <Send /> : <ArrowRight />}
          </span>
          <span>
            <span className="cta-title">
              {!last ? "Continuer" : !salesOpen ? "Envoyer mon inscription" : price ? `Payer ${formatFcfa(price)}` : "Payer"}
            </span>
            <span className="cta-sub">
              {!last
                ? `Ensuite : ${STEPS[step + 1].title.toLowerCase()}`
                : salesOpen
                  ? `${langs.length ? `${versionNames(langs)} · ` : ""}Mobile Money ou carte`
                  : "Aucun paiement maintenant"}
            </span>
          </span>
          <span />
        </button>
      </div>
    </form>
    </div>
  );
}
