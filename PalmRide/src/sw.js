// PalmRide: funzionamento offline. Rete prima (gli aggiornamenti arrivano subito), copia locale se la rete manca.
// Le mappe stanno in una cache a parte (palmride-mappe-…) gestita dall'app; qui si toccano solo i file di PalmRide.
const CACHE = 'palmride-app-__VERSION__';
const FILES = ['./', './index.html', './manifest.webmanifest', './palmride-192.png', './palmride-512.png', './palmride-maskable-512.png', './palmride-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('palmride-app-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(x => { if (x.ok && !new URL(r.url).search) { const c = x.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return x; }).catch(() => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }).then(h => h || c.match('./index.html')))));
});
