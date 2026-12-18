// La radice ora è la dashboard e non ha bisogno di un service worker.
// Questo file serve solo a togliere quello vecchio dei buoni pasto (spostati in /buoni/) dai dispositivi dove era installato.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
  })());
});
