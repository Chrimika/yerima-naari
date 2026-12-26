"use client";

import { useEffect, useState } from "react";
import { Chip, formatDate, Stat, type AdminFetch } from "@/components/admin/ui";

type Row = { key: string; count: number };
type Traffic = {
  totals: { visitors: number; views: number; clicks: number };
  series: { date: string; views: number; visitors: number }[];
  pages: Row[];
  clicks: Row[];
  referrers: Row[];
  devices: Row[];
  countries: Row[];
  cities: Row[];
  events: {
    id: string;
    type: string;
    path: string;
    label: string;
    visitor: string;
    device: string;
    city: string;
    country: string;
    referrer: string;
    createdAt: string;
  }[];
};

const PERIODS = [
  { days: 1, label: "Aujourd'hui" },
  { days: 7, label: "7 jours" },
  { days: 30, label: "30 jours" },
];

function Ranking({ title, rows }: { title: string; rows: Row[] }) {
  const max = rows[0]?.count ?? 0;
  return (
    <section className="rounded-3xl border border-line bg-white p-5">
      <h3 className="font-bold">{title}</h3>
      {!rows.length && <p className="mt-3 text-sm text-muted">Rien pour l&apos;instant.</p>}
      <ul className="mt-3 grid gap-2.5 text-sm">
        {rows.map((r) => (
          <li key={r.key}>
            <div className="flex justify-between gap-3">
              <span className="min-w-0 truncate">{r.key}</span>
              <strong>{r.count}</strong>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-ink/5">
              <div className="h-full rounded-full bg-teal-dark" style={{ width: `${(r.count / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function VisitesTab({ adminFetch }: { adminFetch: AdminFetch }) {
  const [days, setDays] = useState(7);
  const [result, setResult] = useState<{ days: number; data?: Traffic; error?: string } | null>(null);

  useEffect(() => {
    let stopped = false;
    adminFetch(`/api/admin/visites?days=${days}`)
      .then(async (res) => {
        const data = await res.json();
        if (!stopped) setResult(res.ok ? { days, data } : { days, error: data.error });
      })
      .catch(() => !stopped && setResult({ days, error: "Chargement impossible." }));
    return () => {
      stopped = true;
    };
  }, [adminFetch, days]);

  const data = result?.days === days ? result.data : undefined;
  const max = Math.max(1, ...(data?.series.map((d) => d.visitors) ?? []));

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <Chip key={p.days} active={days === p.days} onClick={() => setDays(p.days)}>
            {p.label}
          </Chip>
        ))}
      </div>

      {result?.days === days && result.error && <p role="alert" className="text-red-800">{result.error}</p>}
      {!data && !(result?.days === days && result.error) && <p className="text-muted">Chargement…</p>}

      {data && (
        <>
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Visiteurs" value={data.totals.visitors} />
            <Stat label="Pages vues" value={data.totals.views} />
            <Stat label="Clics" value={data.totals.clicks} />
          </div>

          {days > 1 && (
            <section className="rounded-3xl border border-line bg-white p-5">
              <h3 className="font-bold">Visiteurs par jour</h3>
              <div className="mt-5 flex h-40 items-end gap-[2px]">
                {data.series.map((d) => (
                  <div key={d.date} title={`${d.date} : ${d.visitors} visiteurs, ${d.views} pages vues`} className="flex h-full min-w-0 flex-1 flex-col justify-end">
                    {days <= 7 && <span className="text-center text-xs font-bold">{d.visitors}</span>}
                    <div className="rounded-t bg-teal-dark" style={{ height: `${(d.visitors / max) * 85}%`, minHeight: d.visitors ? 3 : 1 }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted">
                <span>{data.series[0]?.date.slice(5).split("-").reverse().join("/")}</span>
                <span>{data.series.at(-1)?.date.slice(5).split("-").reverse().join("/")}</span>
              </div>
            </section>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Ranking title="Pages" rows={data.pages} />
            <Ranking title="Clics" rows={data.clicks} />
            <Ranking title="D'où ils viennent" rows={data.referrers} />
            <Ranking title="Villes" rows={data.cities} />
            <Ranking title="Pays" rows={data.countries} />
            <Ranking title="Appareils" rows={data.devices} />
          </div>

          <section className="rounded-3xl border border-line bg-white p-5">
            <h3 className="font-bold">Dernières visites et clics</h3>
            {!data.events.length && <p className="mt-3 text-sm text-muted">Rien pour l&apos;instant.</p>}
            <ul className="mt-3 divide-y divide-line text-sm">
              {data.events.map((e) => (
                <li key={e.id} className="grid gap-0.5 py-2.5 sm:grid-cols-[11rem_1fr_14rem] sm:gap-4">
                  <span className="text-muted">{formatDate(e.createdAt)}</span>
                  <span className="min-w-0 break-words">
                    {e.type === "click" ? <>Clic sur « {e.label} »</> : <>Visite de {e.path}</>}
                    {e.type === "page_view" && e.referrer ? ` (depuis ${e.referrer})` : ""}
                  </span>
                  <span className="text-muted">
                    #{e.visitor} · {e.device === "mobile" ? "téléphone" : "ordinateur"}
                    {e.city || e.country ? ` · ${e.city || e.country}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
