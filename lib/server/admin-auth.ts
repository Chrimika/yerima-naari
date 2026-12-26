import { auth } from "@/lib/server/firebase-admin";

/** Runs the site: receives the withdrawal requests, sends the money, validates. */
export const MANAGER_EMAIL = "mbachristian58@gmail.com";
/** Leads the project: the only one who can ask for a withdrawal. */
const OWNER_EMAIL = "237.mr.ams@gmail.com";

/** The only two accounts allowed into /admin. */
const ADMIN_EMAILS = [MANAGER_EMAIL, OWNER_EMAIL];

/** Gmail ignores dots and case: compare the mailbox, not the spelling. */
function mailbox(email: string) {
  const [user, domain] = email.toLowerCase().split("@");
  return domain === "gmail.com" ? `${user.replace(/\./g, "")}@${domain}` : `${user}@${domain}`;
}

/** For an email already returned by verifyAdmin. */
export const roleOf = (email: string) => (mailbox(email) === mailbox(MANAGER_EMAIL) ? "manager" : "owner");

/** The admin's email if `Authorization: Bearer <Google ID token>` belongs to one, else null. */
export async function verifyAdmin(request: Request): Promise<string | null> {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  try {
    const decoded = await auth().verifyIdToken(token);
    if (!decoded.email || !decoded.email_verified) return null;
    if (decoded.firebase?.sign_in_provider !== "google.com") return null;
    const mine = mailbox(decoded.email);
    return ADMIN_EMAILS.some((e) => mailbox(e) === mine) ? decoded.email : null;
  } catch {
    return null;
  }
}
