const CACHE_NAME = "vga-cache-v8.1.0";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json?v=8.1.0",
  "./data.js?v=8.1.0",
  "./data-loader.js?v=8.1.0",
  "./supabase-client.js?v=8.1.0",
  "./export-sheet.js?v=8.1.0",
  "./flashcards.js?v=8.1.0",
  "./grammar-guide.js?v=8.1.0",
  "./listening.js?v=8.1.0",
  "./reading.js?v=8.1.0",
  "./grammar-pro.js?v=8.1.0",
  "./mock-exam.js?v=8.1.0",
  "./quick-dict.js?v=8.1.0",
  "./app.js?v=8.1.0"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never intercept Supabase or Google Apps Script API calls
  if (
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("script.google.com") ||
    url.hostname.includes("script.googleusercontent.com")
  ) {
    return;
  }

  // Same-origin static assets (JS, HTML, MP3): network-first with cache fallback
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
  }
});
