// sert le jeu depuis la réserve du navigateur (voir index.html)
const NOM = "crypte-des-sept-";
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const base = new URL('./', location).pathname, f = u.pathname.slice(base.length);
  if (!u.pathname.startsWith(base) || f === '' || f === 'index.html' || f === 'sw.js' || /^jeu-\d+\.bin$/.test(f)) return;
  e.respondWith((async () => { const r = (await caches.keys()).filter((k) => k.startsWith(NOM)); for (const k of r) { const x = await (await caches.open(k)).match(base + f); if (x) return x; } return fetch(e.request); })());
});
