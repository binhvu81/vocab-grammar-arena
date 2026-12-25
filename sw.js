const CACHE_NAME = "vga-cache-v8.2.1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json?v=8.2.1",
  "./assets/logo-thay-binh.png?v=8.2.1",
  "./assets/icon-192.png?v=8.2.1",
  "./data.js?v=8.2.1",
  "./data-loader.js?v=8.2.1",
  "./supabase-client.js?v=8.2.1",
  "./export-sheet.js?v=8.2.1",
  "./flashcards.js?v=8.2.1",
  "./grammar-guide.js?v=8.2.1",
  "./listening.js?v=8.2.1",
  "./reading.js?v=8.2.1",
  "./grammar-pro.js?v=8.2.1",
  "./mock-exam.js?v=8.2.1",
  "./quick-dict.js?v=8.2.1",
  "./app.js?v=8.2.1"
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

  // Never intercept Supabase, Apps Script or Google Translate API calls
  if (
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("script.google.com") ||
    url.hostname.includes("script.googleusercontent.com") ||
    url.hostname.includes("translate.googleapis.com")
  ) {
    return;
  }

  // Same-origin static assets (JS, HTML, MP3, PNG): network-first with cache fallback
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

// ==================== WEB PUSH NOTIFICATIONS (v8.2.1) ====================
self.addEventListener("push", (event) => {
  let payload = {
    title: "Anh Ngữ Thanh Bình",
    body: "Đến giờ luyện 30 phút Tiếng Anh hôm nay rồi! Giữ vững chuỗi học nhé 🔥",
    url: "./index.html"
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      if (parsed && typeof parsed === "object") {
        payload = Object.assign(payload, parsed);
      }
    }
  } catch (_) {
    if (event.data) {
      payload.body = event.data.text() || payload.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || "Anh Ngữ Thanh Bình", {
      body: payload.body,
      icon: "assets/icon-192.png",
      badge: "assets/icon-192.png",
      vibrate: [120, 60, 120],
      data: { url: payload.url || "./index.html" }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "./index.html";

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if ("focus" in client) {
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
        return null;
      })
  );
});
