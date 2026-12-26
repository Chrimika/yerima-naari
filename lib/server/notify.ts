import { MANAGER_EMAIL } from "@/lib/server/admin-auth";

/**
 * SERVER ONLY. E-mail to the site manager through Resend, only if RESEND_API_KEY
 * is set. With Resend's test sender the manager's address must be the one of the
 * Resend account. A failed e-mail never fails the request that triggered it.
 */
export async function notifyManager(subject: string, text: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from: "Yérima Na'ari <onboarding@resend.dev>", to: [MANAGER_EMAIL], subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("[notify] Resend:", res.status);
    return res.ok;
  } catch (error) {
    console.error("[notify]", error);
    return false;
  }
}
