import { db } from "@/lib/server/firebase-admin";

/**
 * SERVER ONLY. The WhatsApp group is paid: its invite link lives in the database
 * (`settings/group`), never in this public repository. Changed from /admin.
 */
const doc = () => db().collection("settings").doc("group");

/** The invite link without its tracking parameters, or null if it is not one. */
export function cleanGroupLink(input: unknown): string | null {
  const url = typeof input === "string" ? input.trim().split(/[?#]/)[0] : "";
  return /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]{10,40}$/.test(url) ? url : null;
}

export async function readGroupLink(): Promise<string | null> {
  return cleanGroupLink((await doc().get()).data()?.url);
}

export async function writeGroupLink(url: string, by: string): Promise<void> {
  await doc().set({ url, updatedBy: by, updatedAt: new Date().toISOString() });
}
