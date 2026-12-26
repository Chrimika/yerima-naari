import { db } from "@/lib/server/firebase-admin";
import type { EbookLang } from "@/lib/ebook";

/**
 * SERVER ONLY. This repository is public, so the book is not in it: it is kept in
 * the database, cut into parts (a Firestore document is limited to 1 MiB).
 * `ebooks/{lang}` says how many parts; `ebooks/{lang}_{n}` holds the bytes.
 * Upload with `scripts/upload-ebook.mjs`.
 */
export async function readEbook(lang: EbookLang): Promise<Buffer | null> {
  const books = db().collection("ebooks");
  const meta = (await books.doc(lang).get()).data() as { parts: number; size: number } | undefined;
  if (!meta?.parts) return null;
  const snaps = await db().getAll(...Array.from({ length: meta.parts }, (_, i) => books.doc(`${lang}_${i}`)));
  const chunks = snaps.map((s) => (s.data()?.data as Buffer | undefined) ?? Buffer.alloc(0));
  const file = Buffer.concat(chunks);
  return file.length === meta.size ? file : null;
}
