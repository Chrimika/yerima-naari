"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Chip, formatDate, Stat, type AdminFetch } from "@/components/admin/ui";
import { FIELDS, fullName, GROUP_FIELDS, STEPS } from "@/lib/registration";
import { formatFcfa, purchaseOf } from "@/lib/offer";
import { EBOOK_FILES } from "@/lib/ebook";
import type { Registration } from "@/lib/server/registrations";

const STATUS: Record<Registration["status"], { label: string; className: string }> = {
  paid: { label: "Payé", className: "bg-teal-dark text-white" },
  registered: { label: "Inscrit", className: "bg-sand text-ink" },
  pending: { label: "Paiement en attente", className: "bg-orange-light text-white" },
  cancelled: { label: "Paiement abandonné", className: "bg-ink/10 text-ink" },
  failed: { label: "Paiement en échec", className: "bg-red-100 text-red-800" },
};

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** "Livre : Français, Fulfulde" or "Groupe seul". */
function boughtLabel(r: Registration) {
  const { product, langs } = purchaseOf(r);
  return product === "group" ? "Groupe seul" : `Livre : ${langs.map((l) => EBOOK_FILES[l].label).join(", ")}`;
}
const isBook = (r: Registration) => purchaseOf(r).product === "book";

/** A cell starting with = + - @ would be run as a formula by a spreadsheet. */
const csvCell = (v: unknown) => {
  const s = String(v ?? "");
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

function exportCsv(rows: Registration[]) {
  const head = ["Date", "Statut", "Achat", "Montant", "Livré", ...FIELDS.map((f) => f.short ?? f.label)];
  const lines = rows.map((r) => [
    formatDate(r.createdAt),
    STATUS[r.status]?.label ?? r.status,
    boughtLabel(r),
    r.amount,
    r.delivered ? "oui" : "non",
    ...FIELDS.map((f) => r.answers[f.name]),
  ]);
  const csv = [head, ...lines].map((l) => l.map(csvCell).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "inscrits-yerima-naari.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function InscritsTab({ adminFetch }: { adminFetch: AdminFetch }) {
  const [rows, setRows] = useState<Registration[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "paid" | "unpaid" | "todo">("all");
  const [busy, setBusy] = useState("");
  const [copied, setCopied] = useState("");

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/inscrits").catch(() => null);
    const data = await res?.json().catch(() => null);
    if (!res?.ok || !data) return setError(data?.error ?? "Chargement impossible.");
    setError("");
    setRows(data.registrations);
  }, [adminFetch]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const act = async (reference: string, action: string, value?: boolean) => {
    setBusy(reference);
    await adminFetch("/api/admin/inscrits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, action, value }),
    }).catch(() => null);
    await load();
    setBusy("");
  };

  const shown = useMemo(() => {
    const q = normalize(query.trim());
    const digits = q.replace(/\D/g, "");
    return (rows ?? []).filter((r) => {
      if (filter === "paid" && r.status !== "paid") return false;
      if (filter === "unpaid" && r.status === "paid") return false;
      if (filter === "todo" && (r.status !== "paid" || r.delivered || !isBook(r))) return false;
      if (!q) return true;
      // Both name orders: the database does not keep the fields in form order.
      const { firstName, lastName } = r.answers;
      const text = normalize(`${firstName} ${lastName} ${lastName} ${firstName} ${Object.values(r.answers).join(" ")}`);
      return text.includes(q) || (digits.length > 3 && r.answers.whatsapp?.includes(digits));
    });
  }, [rows, query, filter]);

  if (error) return <p role="alert" className="text-red-800">{error}</p>;
  if (!rows) return <p className="text-muted">Chargement…</p>;

  const paid = rows.filter((r) => r.status === "paid");

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Inscrits" value={rows.length} />
        <Stat label="Payés" value={paid.length} />
        <Stat label="Encaissé (FCFA)" value={paid.reduce((s, r) => s + r.amount, 0).toLocaleString("fr-FR")} />
        <Stat label="Livres à remettre" value={paid.filter((r) => !r.delivered && isBook(r)).length} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative w-full sm:w-80">
          <span className="sr-only">Rechercher une personne</span>
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nom, numéro, ville, e-mail…"
            className="w-full rounded-full border-2 border-line bg-white py-2.5 pl-11 pr-4 outline-none focus:border-teal"
          />
        </label>
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>Tous</Chip>
        <Chip active={filter === "paid"} onClick={() => setFilter("paid")}>Payés</Chip>
        <Chip active={filter === "unpaid"} onClick={() => setFilter("unpaid")}>Non payés</Chip>
        <Chip active={filter === "todo"} onClick={() => setFilter("todo")}>À remettre</Chip>
        <span className="ml-auto flex gap-2">
          <button type="button" onClick={load} aria-label="Actualiser" className="grid h-11 w-11 place-items-center rounded-full border-2 border-line bg-white">
            <RefreshCw className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => exportCsv(shown)} disabled={!shown.length} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40">
            <Download className="h-4 w-4" />
            Exporter ({shown.length})
          </button>
        </span>
      </div>

      {!shown.length && (
        <p className="rounded-3xl border border-dashed border-line p-8 text-center text-muted">
          {rows.length ? "Personne ne correspond à cette recherche." : "Aucune inscription pour le moment."}
        </p>
      )}

      <ul className="grid gap-3">
        {shown.map((r) => (
          <li key={r.reference} className="rounded-3xl border border-line bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
                <p className="truncate font-display text-lg font-bold">{fullName(r.answers)}</p>
                <p className="text-sm text-muted">
                  {r.answers.city} · {formatDate(r.createdAt)}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-teal-dark">
                  {boughtLabel(r)} · {formatFcfa(r.amount)}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS[r.status]?.className}`}>
                {STATUS[r.status]?.label ?? r.status}
              </span>
              <a
                href={`https://wa.me/${r.answers.whatsapp?.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Écrire
              </a>
            </div>

            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-teal-dark">Toutes les réponses</summary>
              <div className="mt-3 grid gap-5 text-sm">
                {STEPS.map((step, i) => (isBook(r) || i === 0) && (
                  <section key={step.title}>
                    <h3 className="font-bold text-teal-dark">{step.title}</h3>
                    <dl className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {(isBook(r) ? FIELDS.filter((f) => f.step === i) : GROUP_FIELDS).map((f) => (
                        <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : undefined}>
                          <dt className="text-muted">{f.short ?? f.label}</dt>
                          <dd className="whitespace-pre-line break-words font-semibold">{r.answers[f.name] || "—"}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
                <p>
                  <span className="text-muted">Montant : </span>
                  <span className="font-semibold">{formatFcfa(r.amount)}</span>
                </p>
              </div>
            </details>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              {(r.status === "pending" || r.status === "cancelled") && r.saspaySessionId && (
                <button type="button" disabled={busy === r.reference} onClick={() => act(r.reference, "verify")} className="rounded-full border-2 border-line px-4 py-1.5 font-semibold hover:border-ink disabled:opacity-40">
                  Vérifier auprès de SasPay
                </button>
              )}
              {r.status === "paid" && isBook(r) && (
                <label className="flex cursor-pointer items-center gap-2 font-semibold">
                  <input type="checkbox" checked={Boolean(r.delivered)} disabled={busy === r.reference} onChange={(e) => act(r.reference, "delivered", e.target.checked)} className="h-5 w-5 accent-teal-dark" />
                  Livre remis
                </label>
              )}
              {r.status === "paid" && (
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/${isBook(r) ? "inscription" : "groupe"}?ref=${r.reference}`).then(() => setCopied(r.reference))}
                  className="rounded-full border-2 border-line px-4 py-1.5 font-semibold hover:border-ink"
                >
                  {copied === r.reference ? "Lien copié" : isBook(r) ? "Copier le lien du livre" : "Copier le lien d'accès"}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
