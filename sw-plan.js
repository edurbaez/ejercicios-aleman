const CACHE = "plan30-v4";

// Installing the plan PWA precaches every learning app so opening one from the
// plan (e.g. chat-voz) is instant; same scope "/" covers all these pages.
const CORE = [
  "/plan.html",
  "/manifest-plan.json",
  "/icon-plan.svg",
  "/plan.js",
  "/styles.css",
  "/config.js",
  "/auth.js",
  "/testimonial.js",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"
];
const APPS = [
  "/", "/index.html", "/onboarding.js",
  "/chat-voz.html", "/chat-personalize.js", "/personal-lists.js",
  "/mundliche.html", "/redemittel-data.js",
  "/lectura%20veloz.html", "/pdf-worksheet.js",
  "/escritura.html", "/kasus.html",
  "/chat-reformulaciones.html", "/reformulaciones-guias.js", "/reformulaciones-combos.js",
  "/gramatica.html", "/gramatica.js", "/grammar-data.js",
  "/grammar-data-a1.js", "/grammar-data-a2.js", "/grammar-data-b1.js",
  "/grammar-data-b2.js", "/grammar-data-c1.js", "/grammar-data-c2.js",
  "/diccionario.html", "/diccionario.js",
  "/corrector.html", "/corrector.js",
  "/oraciones.html", "/oraciones.js",
  "/aussprache.html", "/aussprache.js", "/aussprache-data.js",
  "/A1.html", "/A2.html", "/B1.html", "/B2.html", "/C1.html", "/C2.html", "/shared-game.js"
];
const ASSETS = CORE.concat(APPS);
const CDN_HOSTS = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com"];

// CORE must succeed; app files are best-effort so one 404 doesn't abort the install
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(CORE).then(() =>
        Promise.allSettled(APPS.map((a) => cache.add(a)))
      )
    )
  );
  self.skipWaiting();
});

// Activación: elimina cachés viejos
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("plan30-") && k !== CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// --- IndexedDB helpers (para leer/escribir fechas de uso y notificación) ---
function abrirUsageDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("sw-usage", 1);
    req.onupgradeneeded = (e) => {
      e.target.result.createObjectStore("meta", { keyPath: "key" });
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = (e) => reject(e.target.error);
  });
}
function getMeta(db, key) {
  return new Promise((resolve) => {
    const req = db.transaction("meta", "readonly").objectStore("meta").get(key);
    req.onsuccess = (e) => resolve(e.target.result ? e.target.result.value : null);
    req.onerror = () => resolve(null);
  });
}
function setMeta(db, key, value) {
  return new Promise((resolve) => {
    const tx = db.transaction("meta", "readwrite");
    tx.objectStore("meta").put({ key, value });
    tx.oncomplete = resolve;
    tx.onerror = resolve;
  });
}

// Periodic Background Sync: recordatorio a las 18:00 si no practicó hoy
self.addEventListener("periodicsync", (e) => {
  if (e.tag === "recordatorio-aleman-plan") {
    e.waitUntil(
      (async () => {
        const now = new Date();
        // Solo actuar entre las 18:00 y 20:00
        if (now.getHours() < 18 || now.getHours() >= 20) return;

        const hoy = now.toDateString();
        const db = await abrirUsageDB();

        // Si el usuario ya usó la app hoy, no notificar
        if (await getMeta(db, "lastUsed-plan") === hoy) return;

        // Si ya se notificó hoy, no repetir
        if (await getMeta(db, "lastNotified-plan") === hoy) return;

        await self.registration.showNotification("Plan 30 días", {
          body: "¡Todavía no revisaste tu día de hoy!",
          icon: "/icon-plan.svg",
          badge: "/icon-plan.svg",
          tag: "recordatorio-plan",
          renotify: true,
          data: { url: "/plan.html" }
        });
        await setMeta(db, "lastNotified-plan", hoy);
      })()
    );
  }
});

// Push notifications from server (Web Push API)
self.addEventListener("push", (e) => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || "¡Practica alemán! 🇩🇪", {
      body: data.body || "Es hora de tu sesión de estudio.",
      icon: "/icon-plan.svg",
      badge: "/icon-plan.svg",
      tag: "recordatorio-push",
      renotify: true,
      data: { url: data.url || "/plan.html" },
    })
  );
});

// Al hacer clic en la notificación, abre la app
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: "window" }).then((cs) => {
      const url = (e.notification.data && e.notification.data.url) || "/plan.html";
      const open = cs.find((c) => c.url.includes("plan.html") && "focus" in c);
      if (open) return open.focus();
      return clients.openWindow(url);
    })
  );
});

// Fetch: stale-while-revalidate — serve the cached copy instantly and refresh it
// in the background. /api/*, Supabase, SW scripts and Data*.json (handled by the
// quiz SWs) are never touched; timer.html has its own SW.
function isCacheable(url) {
  if (url.origin === self.location.origin) {
    const p = url.pathname;
    if (p.startsWith("/api/") || /^\/sw[-.]/.test(p) || /^\/Data[A-C]\d\.json$/.test(p)) return false;
    if (/^\/(admin|teacher|marketing)\//.test(p) || p.startsWith("/timer")) return false;
    return ASSETS.includes(p) || /\.(html|js|css|svg)$/.test(p);
  }
  return CDN_HOSTS.includes(url.hostname);
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (!isCacheable(url)) return;

  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request)
        .then((response) => {
          if (response.ok) cache.put(e.request, response.clone());
          return response;
        })
        .catch(() => cached);
      if (cached) {
        e.waitUntil(network);
        return cached;
      }
      return network;
    })
  );
});
