import { createHmac, timingSafeEqual } from "crypto";

/** SERVER ONLY. Same SasPay API as X-Gen. */
const API = "https://api.saspay.me/api/v1";

export const saspayConfigured = () => Boolean(process.env.SASPAY_API_KEY);

const COUNTRIES: Record<string, { country: string; currency: string }> = {
  "229": { country: "BJ", currency: "XOF" },
  "226": { country: "BF", currency: "XOF" },
  "225": { country: "CI", currency: "XOF" },
  "237": { country: "CM", currency: "XAF" },
  "242": { country: "CG", currency: "XAF" },
  "241": { country: "GA", currency: "XAF" },
  "223": { country: "ML", currency: "XOF" },
  "227": { country: "NE", currency: "XOF" },
  "221": { country: "SN", currency: "XOF" },
  "228": { country: "TG", currency: "XOF" },
};

/** Country and CFA currency of a payment from an E.164 number, Cameroon by default. */
export function payerCountry(e164: string) {
  return COUNTRIES[e164.replace(/\D/g, "").slice(0, 3)] ?? COUNTRIES["237"];
}

export async function createCheckout(request: {
  amount: string;
  currency: string;
  customer_email: string;
  customer_name: string;
  description: string;
  country: string;
  return_url: string;
  metadata: Record<string, string>;
}): Promise<{ id?: string; checkout_url: string }> {
  const response = await fetch(`${API}/checkout-sessions/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.SASPAY_API_KEY}` },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(25_000),
  });
  const body = await response.json().catch(() => null);
  const data = body?.data ?? body;
  if (!response.ok || !data?.checkout_url) {
    throw new Error(body?.message || body?.detail || `SasPay API error: ${response.status}`);
  }
  return data;
}

/** The source of truth for "was it paid?": the session read back from SasPay. */
export async function getCheckout(sessionId: string) {
  const response = await fetch(`${API}/checkout-sessions/${encodeURIComponent(sessionId)}/`, {
    headers: { Authorization: `Bearer ${process.env.SASPAY_API_KEY}` },
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
  });
  const body = await response.json().catch(() => null);
  const data = body?.data ?? body;
  if (!response.ok || !data?.status) throw new Error(body?.message || `SasPay API error: ${response.status}`);
  return {
    status: String(data.status).toUpperCase(),
    amount: Number(data.amount) || 0,
    paidAt: (data.paid_at ?? null) as string | null,
  };
}

export function validSignature(payload: string, signature: string, timestamp: string, secret: string) {
  const sentAt = Number(timestamp);
  if (!Number.isFinite(sentAt) || Math.abs(Date.now() / 1000 - sentAt) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex"));
  const received = Buffer.from(signature);
  return received.length === expected.length && timingSafeEqual(received, expected);
}
