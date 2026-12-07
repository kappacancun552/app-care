/* APP CARE: todo se pide primero a la red (así llegan las actualizaciones) y se guarda una copia;
   sin señal se usa la copia, para poder capturar en obra sin internet. */
const CACHE = 'appcare-v5';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icono-192.png', 'lib/jspdf.umd.min.js', 'lib/jspdf.plugin.autotable.min.js', 'lib/xlsx.full.min.js']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.url.includes('.supabase.co')) return; // los datos del servidor nunca se guardan en caché
  const guardar = res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; };
  e.respondWith(fetch(r).then(guardar).catch(() => caches.match(r).then(x => x || (r.mode === 'navigate' ? caches.match('./') : undefined))));
});
