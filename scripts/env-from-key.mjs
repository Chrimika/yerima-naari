/**
 * Copies a downloaded Firebase service-account key into .env.local, without
 * printing it. Run: node scripts/env-from-key.mjs ~/Downloads/<key>.json
 * Then import .env.local into Vercel and delete the downloaded file.
 */
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/env-from-key.mjs <key.json>");
  process.exit(1);
}
const key = JSON.parse(readFileSync(file, "utf8"));
if (key.type !== "service_account" || !key.private_key || !key.client_email) {
  console.error("This file is not a service-account key.");
  process.exit(1);
}
const values = {
  FIREBASE_ADMIN_PROJECT_ID: key.project_id,
  FIREBASE_ADMIN_CLIENT_EMAIL: key.client_email,
  FIREBASE_ADMIN_PRIVATE_KEY: key.private_key.replace(/\n/g, "\\n"),
};
const kept = existsSync(".env.local")
  ? readFileSync(".env.local", "utf8").split("\n").filter((l) => l && !Object.keys(values).some((k) => l.startsWith(`${k}=`)))
  : [];
const added = Object.entries(values).map(([k, v]) => `${k}="${v}"`);
writeFileSync(".env.local", [...kept, ...added, ""].join("\n"), { mode: 0o600 });
chmodSync(".env.local", 0o600);
console.log(".env.local updated:", Object.keys(values).join(", "));
