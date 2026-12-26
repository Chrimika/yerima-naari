import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { verifyAdmin } from "@/lib/server/admin-auth";
import { dayKey, decodeKey } from "@/lib/analytics";

type Counts = Record<string, number>;

function addInto(target: Counts, source: unknown) {
  if (!source || typeof source !== "object") return;
  for (const [key, value] of Object.entries(source as Record<string, unknown>)) {
    if (typeof value === "number") {
      const k = decodeKey(key);
      target[k] = (target[k] ?? 0) + value;
    }
  }
}

const top = (counts: Counts, n: number) =>
  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([key, count]) => ({ key, count }));

/** GET /api/admin/visites?days=1|7|30 — traffic over the last N days. */
export async function GET(request: Request) {
  if (!firebaseConfigured()) {
    return Response.json({ error: "La clé du serveur Firebase n'est pas encore en place." }, { status: 503 });
  }
  if (!(await verifyAdmin(request))) return Response.json({ error: "Accès refusé." }, { status: 401 });

  const requested = Number(new URL(request.url).searchParams.get("days"));
  const days = Number.isFinite(requested) ? Math.min(90, Math.max(1, Math.round(requested))) : 7;
  const keys = Array.from({ length: days }, (_, i) => dayKey(new Date(Date.now() - (days - 1 - i) * 86_400_000)));
  // From midnight (Cameroon time) of the first day shown.
  const since = new Date(`${keys[0]}T00:00:00+01:00`).toISOString();

  const [dailySnaps, eventsSnap] = await Promise.all([
    db().getAll(...keys.map((k) => db().collection("analyticsDaily").doc(k))),
    db().collection("analyticsEvents").where("createdAt", ">=", since).orderBy("createdAt", "desc").limit(150).get(),
  ]);

  const counts: Record<"pages" | "clickLabels" | "referrers" | "devices" | "countries" | "cities", Counts> = {
    pages: {},
    clickLabels: {},
    referrers: {},
    devices: {},
    countries: {},
    cities: {},
  };
  const visitors = new Set<string>();
  const series = keys.map((date, i) => {
    const d = dailySnaps[i].data() ?? {};
    for (const name of Object.keys(counts) as (keyof typeof counts)[]) addInto(counts[name], d[name]);
    const ids = d.visitors && typeof d.visitors === "object" ? Object.keys(d.visitors) : [];
    ids.forEach((v) => visitors.add(v));
    return { date, views: Number(d.views) || 0, clicks: Number(d.clicks) || 0, visitors: ids.length };
  });

  return Response.json({
    totals: {
      visitors: visitors.size,
      views: series.reduce((s, d) => s + d.views, 0),
      clicks: series.reduce((s, d) => s + d.clicks, 0),
    },
    series,
    pages: top(counts.pages, 10),
    clicks: top(counts.clickLabels, 12),
    referrers: top(counts.referrers, 8),
    devices: top(counts.devices, 3),
    countries: top(counts.countries, 8),
    cities: top(counts.cities, 10),
    events: eventsSnap.docs.map((doc) => {
      const e = doc.data();
      return {
        id: doc.id,
        type: e.type,
        path: e.path,
        label: e.label || e.href,
        visitor: String(e.visitorId || "").slice(0, 6),
        device: e.device,
        city: e.city,
        country: e.country,
        referrer: e.referrer,
        createdAt: e.createdAt,
      };
    }),
  });
}
