"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Chip, formatDate, Stat, type AdminFetch } from "@/components/admin/ui";
import { formatFcfa } from "@/lib/offer";
import { MIN_WITHDRAWAL, OPERATORS, type Role, type Wallet, type Withdrawal } from "@/lib/wallet";

type Data = { role: Role; wallet: Wallet; withdrawals: Withdrawal[] };
/** Sends one action to the server; true when it was accepted. */
type Act = (payload: Record<string, unknown>) => Promise<boolean>;

const STATUS: Record<Withdrawal["status"], { label: string; className: string }> = {
  pending: { label: "En attente", className: "bg-orange-light text-white" },
  paid: { label: "Versé", className: "bg-teal-dark text-white" },
  rejected: { label: "Refusé", className: "bg-red-100 text-red-800" },
  cancelled: { label: "Annulé", className: "bg-ink/10 text-ink" },
};

const inputClass = "w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-base outline-none focus:border-teal";
const solid = "rounded-full bg-ink px-6 py-3 font-bold text-white disabled:opacity-40";
const outline = "rounded-full border-2 border-line bg-white px-6 py-3 font-bold hover:border-ink disabled:opacity-40";

/** The manager's answer to a request, confirmed in a second step. */
function Decision({ request, busy, act }: { request: Withdrawal; busy: boolean; act: Act }) {
  const [choice, setChoice] = useState<"pay" | "reject" | null>(null);
  const [note, setNote] = useState("");

  if (!choice) {
    return (
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => setChoice("pay")} className={solid}>
          J&apos;ai envoyé l&apos;argent
        </button>
        <button type="button" onClick={() => setChoice("reject")} className={outline}>
          Refuser
        </button>
      </div>
    );
  }

  return (
    <div className="mt-5 grid gap-3">
      <p className="font-semibold">
        {choice === "pay"
          ? `Confirmez : ${formatFcfa(request.amount)} envoyés au ${request.phone} ? Le solde va diminuer.`
          : "Confirmez le refus de cette demande. Le solde ne change pas."}
      </p>
      <label className="grid gap-2 text-sm font-bold">
        {choice === "pay" ? "Référence de la transaction (facultatif)" : "Motif (facultatif)"}
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} className={inputClass} />
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={busy} onClick={() => act({ action: choice, id: request.id, note })} className={solid}>
          {choice === "pay" ? "Oui, valider" : "Oui, refuser"}
        </button>
        <button type="button" disabled={busy} onClick={() => setChoice(null)} className={outline}>
          Retour
        </button>
      </div>
    </div>
  );
}

function PendingRequest({ request, role, busy, act }: { request: Withdrawal; role: Role; busy: boolean; act: Act }) {
  const [copied, setCopied] = useState(false);
  const notice = `Bonjour, je demande un retrait de ${formatFcfa(request.amount)} sur ${request.operator} ${request.phone} (${request.holder}). Merci de le valider ici : ${window.location.origin}/admin`;

  return (
    <section className="rounded-3xl border-2 border-orange-light bg-white p-5 sm:p-7">
      <h2 className="text-lg font-bold">{role === "manager" ? "Demande à traiter" : "Votre demande attend la validation"}</h2>
      <p className="mt-2 font-display text-3xl font-bold">{formatFcfa(request.amount)}</p>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted">{request.operator}</dt>
          <dd className="flex items-center gap-2 text-base font-bold">
            {request.phone}
            <button
              type="button"
              aria-label="Copier le numéro"
              onClick={() => navigator.clipboard?.writeText(request.phone).then(() => setCopied(true))}
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-line"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </dd>
        </div>
        <div>
          <dt className="text-muted">Nom du compte</dt>
          <dd className="text-base font-bold">{request.holder}</dd>
        </div>
        <div>
          <dt className="text-muted">Demandé le</dt>
          <dd className="font-semibold">{formatDate(request.createdAt)}</dd>
        </div>
      </dl>

      {role === "manager" ? (
        <Decision request={request} busy={busy} act={act} />
      ) : (
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(notice)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Prévenir sur WhatsApp
          </a>
          <button type="button" disabled={busy} onClick={() => act({ action: "cancel", id: request.id })} className={outline}>
            Annuler la demande
          </button>
        </div>
      )}
    </section>
  );
}

function RequestForm({ available, last, busy, act }: { available: number; last?: Withdrawal; busy: boolean; act: Act }) {
  const [amount, setAmount] = useState("");
  // The last receiving account is offered again.
  const [operator, setOperator] = useState(last?.operator ?? OPERATORS[0]);
  const [phone, setPhone] = useState(last?.phone ?? "");
  const [holder, setHolder] = useState(last?.holder ?? "");
  const enough = available >= MIN_WITHDRAWAL;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (await act({ action: "request", amount: Number(amount), operator, phone, holder })) setAmount("");
      }}
      className="grid gap-5 rounded-3xl border border-line bg-white p-5 sm:p-7"
    >
      <div>
        <h2 className="text-lg font-bold">Demander un retrait</h2>
        <p className="mt-1 text-sm text-muted">
          {enough
            ? `Minimum ${formatFcfa(MIN_WITHDRAWAL)}, maximum ${formatFcfa(available)}.`
            : `Il faut au moins ${formatFcfa(MIN_WITHDRAWAL)} disponibles pour demander un retrait.`}
        </p>
      </div>

      <div>
        <label htmlFor="w-amount" className="mb-2 block text-sm font-bold">
          Montant (FCFA)
        </label>
        <div className="flex gap-2">
          <input
            id="w-amount"
            type="number"
            inputMode="numeric"
            min={MIN_WITHDRAWAL}
            max={available}
            step={1}
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
          <button type="button" disabled={!enough} onClick={() => setAmount(String(available))} className={`${outline} shrink-0 px-4`}>
            Tout
          </button>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-bold">Recevoir sur</legend>
        <div className="flex flex-wrap gap-2">
          {OPERATORS.map((o) => (
            <Chip key={o} active={operator === o} onClick={() => setOperator(o)}>
              {o}
            </Chip>
          ))}
        </div>
      </fieldset>

      <label className="grid gap-2 text-sm font-bold">
        Numéro qui reçoit l&apos;argent
        <input type="tel" required maxLength={24} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="6 78 99 02 61" className={inputClass} />
      </label>
      <label className="grid gap-2 text-sm font-bold">
        Nom affiché sur ce compte Mobile Money
        <input required maxLength={80} value={holder} onChange={(e) => setHolder(e.target.value)} className={inputClass} />
      </label>

      <button type="submit" disabled={busy || !enough} className={solid}>
        Demander le retrait
      </button>
    </form>
  );
}

export function RetraitsTab({ adminFetch, onPending }: { adminFetch: AdminFetch; onPending: (count: number) => void }) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/retraits").catch(() => null);
    const body = await res?.json().catch(() => null);
    if (!res?.ok || !body) return setError(body?.error ?? "Chargement impossible.");
    setData(body);
    onPending((body as Data).withdrawals.filter((w) => w.status === "pending").length);
  }, [adminFetch, onPending]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const act: Act = async (payload) => {
    setBusy(true);
    setError("");
    const res = await adminFetch("/api/admin/retraits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);
    const body = await res?.json().catch(() => null);
    if (!res?.ok) setError(body?.error ?? "Action impossible. Réessayez.");
    await load();
    setBusy(false);
    return Boolean(res?.ok);
  };

  if (!data) return error ? <p role="alert" className="text-red-800">{error}</p> : <p className="text-muted">Chargement…</p>;

  const { role, wallet, withdrawals } = data;
  const pending = withdrawals.find((w) => w.status === "pending");
  const history = withdrawals.filter((w) => w.status !== "pending");

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Solde (FCFA)" value={wallet.balance.toLocaleString("fr-FR")} />
        <Stat label="Disponible au retrait" value={wallet.available.toLocaleString("fr-FR")} />
        <Stat label="Total des ventes" value={wallet.earned.toLocaleString("fr-FR")} />
        <Stat label="Déjà versé" value={wallet.withdrawn.toLocaleString("fr-FR")} />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {role === "manager"
            ? "Vous envoyez l'argent, puis vous validez : le solde diminue à ce moment-là."
            : "Vos demandes sont traitées par le gestionnaire du site. Le solde diminue après validation."}
        </p>
        <button type="button" onClick={load} aria-label="Actualiser" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-line bg-white">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}

      {pending ? (
        <PendingRequest key={pending.id} request={pending} role={role} busy={busy} act={act} />
      ) : role === "owner" ? (
        <RequestForm available={wallet.available} last={history[0]} busy={busy} act={act} />
      ) : (
        <p className="rounded-3xl border border-dashed border-line p-6 text-center text-muted">Aucune demande à traiter.</p>
      )}

      {history.length > 0 && (
        <section>
          <h2 className="text-lg font-bold">Historique</h2>
          <ul className="mt-3 grid gap-2">
            {history.map((w) => (
              <li key={w.id} className="rounded-3xl border border-line bg-white px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-lg font-bold">{formatFcfa(w.amount)}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS[w.status].className}`}>{STATUS[w.status].label}</span>
                </div>
                <p className="mt-1 break-words text-sm text-muted">
                  {formatDate(w.createdAt)} · {w.operator} {w.phone}
                  {w.note && ` · ${w.note}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
