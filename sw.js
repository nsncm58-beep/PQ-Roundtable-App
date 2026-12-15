/* Pit & Quarry Roundtable app: service worker. Delivers push announcements when the
   app is closed and keeps a copy of the app for spotty connections. */
importScripts("config.js");
const CACHE = "pqrt-" + APP_VERSION;
const BASE = new URL("./", self.location.href).pathname;

/* ---- push (Firebase Cloud Messaging). Skipped until config.js has a real config. ---- */
try {
  if (FIREBASE.config.apiKey) {
    importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
    importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");
    firebase.initializeApp(FIREBASE.config);
    firebase.messaging().onBackgroundMessage(payload => {
      const n = (payload && payload.notification) || {}, d = (payload && payload.data) || {};
      return self.registration.showNotification(n.title || d.title || PUSH_TITLE, {
        body: n.body || d.body || "",
        icon: BASE + "assets/brand/icon-192.png",
        badge: BASE + "assets/brand/icon-192.png",
        tag: "pqrt-" + (d.id || Date.now()),
        data: { url: BASE + "#/alerts" }
      });
    });
  }
} catch (e) { /* the push library could not load; caching below still works */ }

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || BASE;
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      if (c.url.includes(BASE) && "focus" in c) { c.postMessage({ go: "#/alerts" }); return c.focus(); }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});

/* ---- offline copy: always try the network first, fall back to the saved copy ---- */
const SHELL = ["", "index.html", "app.js", "data.js", "config.js", "manifest.json", "assets/brand/icon-192.png", "assets/brand/roundtable-stacked.png", "assets/brand/roundtable-horizontal.jpg"];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try { await cache.addAll(SHELL.map(u => new Request(BASE + u, { cache: "reload" }))); } catch (err) {}
    self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("pqrt-") && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  const code = /\.(html|js|json)$/.test(url.pathname) || url.pathname === BASE;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      /* no-cache makes the browser check with the server, so a new version is never held back */
      const res = await fetch(code ? new Request(req.url, { cache: "no-cache" }) : req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(req, { ignoreSearch: true })) || (req.mode === "navigate" ? await cache.match(BASE + "index.html") : null) || Response.error();
    }
  })());
});
