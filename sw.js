/* GU In-House — Service Worker
   App-shell cache: page, data, images and manifest cached for fast
   app-like loading.

   This same file is deployed in two places:
   - sw.js at the site root (GitHub Pages: /gu-in-house/sw.js), so its
     scope covers the whole app;
   - assets/sw.js inside the Muse preview, where only index.html and
     assets/ are served.
   CORE paths are therefore resolved from the app root, whichever
   folder this script itself lives in.

   Excel (.xlsx) downloads are NEVER intercepted: the browser's own
   download manager handles them natively. Intercepting a download
   navigation with respondWith() makes Chrome on Android report
   "download failed" even when the file itself is fine. */
const CACHE = "gu-hub-v29";
const SW_DIR = new URL("./", self.location.href);
const APP_ROOT = SW_DIR.pathname.endsWith("/assets/")
  ? new URL("../", SW_DIR)
  : SW_DIR;
const CORE = [
  "",
  "index.html",
  "assets/data.js",
  "assets/manifest.webmanifest",
  "assets/gu-logo.jpg",
  "assets/pacific-workwears-logo.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png"
].map((p) => new URL(p, APP_ROOT).href);

function cachePut(request, res) {
  if (!res || !res.ok) return;
  const copy = res.clone();
  caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
}

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      // Cache each file on its own so one missing file cannot fail
      // the whole install (addAll is atomic and rejects on any 404).
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Excel downloads: do not intercept at all — native download only.
  if (url.pathname.toLowerCase().endsWith(".xlsx")) return;
  // Page and data script: network first, so content updates show
  // immediately; the cache is only an offline fallback.
  const isContent = e.request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("data.js");
  if (isContent) {
    e.respondWith(
      fetch(e.request)
        .then((res) => { cachePut(e.request, res); return res; })
        .catch(() =>
          caches.match(e.request).then((hit) =>
            hit || caches.match(new URL("index.html", APP_ROOT).href)
          )
        )
    );
    return;
  }
  // Everything else: cache first, then network (and cache the result).
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request)
        .then((res) => { cachePut(e.request, res); return res; })
        .catch(() => hit);
      return hit || net;
    })
  );
});
