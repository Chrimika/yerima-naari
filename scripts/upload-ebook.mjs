// Puts a book in the database (never in this public repository).
//   node --env-file=.env.local scripts/upload-ebook.mjs fr private/ebook/<file>.pdf
import { readFileSync } from "node:fs";
import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const [lang, path] = process.argv.slice(2);
if (!["fr", "ff", "en"].includes(lang) || !path) {
  console.error("Usage: upload-ebook.mjs fr|ff|en <file.pdf>");
  process.exit(1);
}
const file = readFileSync(path);
if (file.subarray(0, 5).toString() !== "%PDF-") throw new Error("Not a PDF file.");

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
});
const db = getFirestore();
const books = db.collection("ebooks");
const SIZE = 900_000;
const parts = Math.ceil(file.length / SIZE);
for (let i = 0; i < parts; i++) await books.doc(`${lang}_${i}`).set({ data: file.subarray(i * SIZE, (i + 1) * SIZE) });
// Written last: the book is only served once all its parts are there.
await books.doc(lang).set({ parts, size: file.length, updatedAt: new Date().toISOString() });
console.log(`${lang}: ${file.length} octets en ${parts} partie(s).`);
