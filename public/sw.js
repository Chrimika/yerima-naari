/* Yérima Na'ari service worker: makes the site installable. No cache, so the
   app never shows an old price. Served with no-cache headers (next.config.ts). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
