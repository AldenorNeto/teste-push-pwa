// Service worker de teste: só recebe push e mostra o aviso. Sem cache.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// Necessário para o Chrome considerar o app instalável (sem cache, só repassa).
self.addEventListener("fetch", () => {});

self.addEventListener("push", (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (_) { d = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(
    self.registration.showNotification(d.title || "Aviso de teste", {
      body: d.body || "",
      icon: "icons/icon-192.png",
      badge: "icons/badge-96.png",
      silent: d.silent !== false,
      requireInteraction: false,
      tag: d.tag || undefined,
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (all.length) return all[0].focus();
    return self.clients.openWindow("./");
  })());
});
