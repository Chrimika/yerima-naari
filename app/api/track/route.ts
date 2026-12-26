import { FieldValue } from "firebase-admin/firestore";
import { db, firebaseConfigured } from "@/lib/server/firebase-admin";
import { clientIp, limited } from "@/lib/server/limit";
import { dayKey, encodeKey } from "@/lib/analytics";

/**
 * POST /api/track — public, called by components/analytics.tsx.
 * Anonymous: a random visitor id, never a name. Never fails loudly (204).
 */

const BOT_RE = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|telegram/i;
const MOBILE_RE = /android|iphone|ipad|ipod|mobile/i;
const PATH_RE = /^\/[A-Za-z0-9/_\-.%~]*$/;
const VISITOR_RE = /^[a-z0-9-]{8,40}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

/** Our own pages as a path, external links as host + path. */
function cleanHref(value: unknown, ownHost: string): string {
  if (typeof value !== "string" || value.length > 1000) return "";
  try {
    const url = new URL(value);
    if (!/^https?:$/.test(url.protocol)) return "";
    return url.host === ownHost ? url.pathname.slice(0, 120) : `${url.host}${url.pathname}`.slice(0, 160);
  } catch {
    return "";
  }
}

function header(request: Request, name: string) {
  try {
    return clean(decodeURIComponent(request.headers.get(name) || ""), 60);
  } catch {
    return "";
  }
}

const empty = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  try {
    const ua = request.headers.get("user-agent") || "";
    if (!firebaseConfigured() || !ua || BOT_RE.test(ua)) return empty();
    if (limited(`track:${clientIp(request)}`, 120, 60_000)) return empty();

    const raw = await request.text();
    if (raw.length > 4000) return empty();
    const body = JSON.parse(raw) as Record<string, unknown>;

    const type = body.type === "page_view" || body.type === "click" ? body.type : null;
    const path = typeof body.path === "string" ? body.path.split(/[?#]/)[0].slice(0, 120) : "";
    const visitorId = typeof body.visitorId === "string" && VISITOR_RE.test(body.visitorId) ? body.visitorId : "";
    if (!type || !PATH_RE.test(path) || !visitorId || path.startsWith("/admin")) return empty();

    const label = type === "click" ? clean(body.label, 80) : "";
    const href = type === "click" ? cleanHref(body.href, new URL(request.url).host) : "";
    const referrer = clean(body.referrer, 100).toLowerCase().replace(/[^a-z0-9.-]/g, "");
    const device = MOBILE_RE.test(ua) ? "mobile" : "desktop";
    const country = header(request, "x-vercel-ip-country").slice(0, 2).toUpperCase();
    const city = header(request, "x-vercel-ip-city");

    const now = new Date();
    const inc = FieldValue.increment(1);
    const daily: Record<string, unknown> = {
      date: dayKey(now),
      visitors: { [encodeKey(visitorId)]: true },
    };
    if (type === "page_view") {
      daily.views = inc;
      daily.pages = { [encodeKey(path)]: inc };
      daily.devices = { [device]: inc };
      if (country) daily.countries = { [country]: inc };
      if (city) daily.cities = { [encodeKey(city)]: inc };
      if (referrer) daily.referrers = { [encodeKey(referrer)]: inc };
    } else {
      daily.clicks = inc;
      daily.clickLabels = { [encodeKey(label || href || "(sans nom)")]: inc };
    }

    await Promise.all([
      db().collection("analyticsDaily").doc(dayKey(now)).set(daily, { merge: true }),
      db().collection("analyticsEvents").add({
        type,
        path,
        label,
        href,
        visitorId,
        device,
        country,
        city,
        referrer,
        createdAt: now.toISOString(),
      }),
    ]);
    return empty();
  } catch (error) {
    console.error("[track]", error);
    return empty();
  }
}
