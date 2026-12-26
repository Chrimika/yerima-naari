/** Page views and clicks → POST /api/track, read in the admin « Visites » tab. */

export type TrackType = "page_view" | "click";

export type TrackPayload = {
  type: TrackType;
  path: string;
  label?: string;
  href?: string;
  visitorId: string;
  referrer?: string;
};

/** "YYYY-MM-DD" in Cameroon time. */
export function dayKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Douala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Firestore map keys may not contain "." safely: encode them reversibly. */
export function encodeKey(value: string): string {
  return encodeURIComponent(value).replace(/\./g, "%2E").slice(0, 200) || "_";
}

export function decodeKey(key: string): string {
  try {
    return decodeURIComponent(key);
  } catch {
    return key;
  }
}

const VISITOR_KEY = "yeri-vid";
/** Set on the admin's own devices so their visits are not counted. */
export const ADMIN_DEVICE_KEY = "yeri-admin";
const DEBUG_KEY = "yeri-track-debug";

function visitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id || !/^[a-z0-9-]{8,40}$/.test(id)) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return "anonymous";
  }
}

/** Nothing is sent from an admin device or from a local server (unless forced). */
function enabled(): boolean {
  try {
    if (localStorage.getItem(ADMIN_DEVICE_KEY) === "1") return false;
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
    return !local || localStorage.getItem(DEBUG_KEY) === "1";
  } catch {
    return true;
  }
}

/** Fire-and-forget: survives navigation and never throws. */
export function sendTrack(payload: Omit<TrackPayload, "visitorId">): void {
  if (!enabled()) return;
  try {
    void fetch("/api/track", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, visitorId: visitorId() }),
    }).catch(() => {});
  } catch {
    // analytics must never break the page
  }
}
