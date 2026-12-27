"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleAlert, Clock, Download, LoaderCircle, Send } from "lucide-react";
import { GroupButton } from "@/components/ui";
import { FIELDS, STEPS, validate, type Field, type Values } from "@/lib/registration";
import { formatFcfa } from "@/lib/offer";
import { EBOOK_FILES, PURCHASE_KEY, type EbookLang } from "@/lib/ebook";
import { THANKS } from "@/lib/fulfulde";

const inputClass =
  "w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-teal";

function FieldBox({
  field,
  value,
  error,
  onChange,
}: {
  field: Field;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const id = `f-${field.name}`;
  const describe = [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: field.name,
    value,
    required: field.required,
    "aria-invalid": Boolean(error),
    "aria-describedby": describe,
    className: `${inputClass} ${error ? "border-red-600" : "border-line"}`,
  };

  const label = (
    <>
      {field.label}
      {!field.required && <span className="ml-2 font-normal text-muted">(facultatif)</span>}
    </>
  );
  const messages = (
    <>
      {field.hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-red-700">
          <CircleAlert className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </>
  );

  // Choices are shown as buttons: easier to tap than a drop-down list on a phone.
  if (field.type === "choice") {
    return (
      <fieldset data-field aria-describedby={describe}>
        <legend className="mb-2.5 text-sm font-bold">{label}</legend>
        <div className="flex flex-wrap gap-2.5">
          {field.options!.map((o, i) => (
            <label
              key={o}
              className="relative cursor-pointer rounded-full border-2 border-line bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:border-teal has-checked:border-teal-dark has-checked:bg-teal-dark has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-light"
            >
              <input
                type="radio"
                id={i === 0 ? id : undefined}
                name={field.name}
                value={o}
                checked={value === o}
                required={field.required}
                onChange={() => onChange(o)}
                className="sr-only"
              />
              {o}
            </label>
          ))}
        </div>
        {messages}
      </fieldset>
    );
  }

  return (
    <div data-field>
      <label htmlFor={id} className="mb-2.5 block text-sm font-bold">
        {label}
      </label>
      {field.type === "textarea" ? (
        <textarea {...common} rows={4} maxLength={field.max} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...common}
          type={field.type}
          maxLength={field.max}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {messages}
    </div>
  );
}

/** Private mode may refuse storage: the purchase link then simply is not remembered. */
function savedPurchase() {
  try {
    return localStorage.getItem(PURCHASE_KEY);
  } catch {
    return null;
  }
}
const noSubscription = () => () => {};
const DOWNLOAD_LABEL: Record<EbookLang, string> = { fr: "Le livre en français", en: "Le livre en anglais" };

/** Screen after SasPay: asks our server for the real status until it is settled. */
function PaymentReturn({ reference }: { reference: string }) {
  const [status, setStatus] = useState("checking");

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
      const data = await res?.json().catch(() => null);
      if (stopped) return;
      const next: string = data?.status ?? "error";
      if ((next === "pending" || next === "error") && ++tries < 20) {
        setStatus("checking");
        timer = setTimeout(check, 6000);
      } else {
        setStatus(next);
      }
    };
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [reference]);

  const screens: Record<string, { icon: React.ReactNode; title: string; text: string }> = {
    checking: {
      icon: <LoaderCircle className="h-8 w-8 animate-spin" />,
      title: "Nous vérifions votre paiement",
      text: "Cela prend quelques secondes. Laissez cette page ouverte.",
    },
    paid: {
      icon: <Check className="h-8 w-8" />,
      title: `${THANKS} ! Paiement reçu`,
      text: "Téléchargez votre livre. Gardez le lien de cette page pour le retrouver. Nous vous écrirons sur WhatsApp pour votre accompagnement offert.",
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
    <div role="status" className="rounded-[2rem] border border-line bg-white p-7 text-center sm:p-10">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-teal-grad text-white">{screen.icon}</span>
      <h2 className="mt-6 text-2xl font-bold sm:text-3xl">{screen.title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">{screen.text}</p>
      {status === "paid" && (
        <>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {(Object.keys(EBOOK_FILES) as EbookLang[]).map((lang) => (
              <a
                key={lang}
                href={`/api/ebook?ref=${encodeURIComponent(reference)}&lang=${lang}`}
                download
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-white"
              >
                <Download className="h-5 w-5" />
                {DOWNLOAD_LABEL[lang]}
              </a>
            ))}
          </div>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Le téléchargement ne démarre pas&nbsp;? Ouvrez cette page dans Chrome ou Safari.
          </p>
        </>
      )}
      <div className="mt-8 flex justify-center">
        <GroupButton />
      </div>
    </div>
  );
}

export function RegistrationForm({ price, salesOpen }: { price: number; salesOpen: boolean }) {
  const reference = useSearchParams().get("ref");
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
          Votre inscription est enregistrée. Nous vous écrirons sur WhatsApp pour la suite. En attendant,
          rejoignez le groupe.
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

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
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
      body: JSON.stringify({ ...values, consent, website, amount: price }),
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
            <span className="cta-title">{!last ? "Continuer" : salesOpen ? "Payer mon e-book" : "Envoyer mon inscription"}</span>
            <span className="cta-sub">
              {!last
                ? `Ensuite : ${STEPS[step + 1].title.toLowerCase()}`
                : salesOpen
                  ? `${formatFcfa(price)}, Mobile Money ou carte`
                  : "Aucun paiement maintenant"}
            </span>
          </span>
          <span />
        </button>
      </div>
    </form>
  );
}
