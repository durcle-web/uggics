// Vital App: keeps the app working offline after the first visit.
const CACHE = "vital-v2";
const BASE = "/app-06lv6qd7v5";
const FILES = [BASE, BASE + "/manifest.webmanifest", BASE + "/icon-192.png", BASE + "/icon-512.png", BASE + "/apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fonte = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !fonte) return;
  // Files outside the app (e.g. /vital-pixel.js) always come from the network.
  if (url.origin === location.origin && !url.pathname.startsWith(BASE)) return;
  if (req.mode === "navigate") {
    // Page: network first (gets updates), cache when offline.
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put(BASE, c)); return r; }).catch(() => caches.match(BASE)));
    return;
  }
  // Icons and fonts: cache first.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(CACHE).then((k) => k.put(req, c)); } return r; })));
});
