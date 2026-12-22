// PalmLab: funzionamento offline. Rete prima (gli aggiornamenti arrivano subito), copia locale se offline.
// Cancella solo le proprie cache: sullo stesso dominio c'è anche DualHR.
const CACHE = 'palmlab-1.3';
const FILES = ['./', './index.html', './manifest.webmanifest', './palmlab-192.png', './palmlab-512.png', './palmlab-maskable-512.png', './palmlab-180.png', './palmlab-48.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('palmlab-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  /* la pagina si ricontrolla sempre sul server: GitHub Pages la terrebbe in cache 10 minuti */
  const net = req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : req;
  e.respondWith(fetch(net).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.open(CACHE).then(c => c.match(req)).then(hit => hit || caches.open(CACHE).then(c => c.match('./index.html')))));
});
