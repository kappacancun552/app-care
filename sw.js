/* APP CARE: todo se pide primero a la red (así llegan las actualizaciones) y se guarda una copia;
   sin señal se usa la copia, para poder capturar en obra sin internet. */
const CACHE = 'appcare-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icono-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const guardar = res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; };
  e.respondWith(fetch(r).then(guardar).catch(() => caches.match(r).then(x => x || (r.mode === 'navigate' ? caches.match('./') : undefined))));
});
