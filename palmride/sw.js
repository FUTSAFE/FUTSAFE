// PalmRide: l'app si apre dalla copia locale, subito e anche senza rete. La versione nuova si scarica dietro le quinte (vedi aggiorna.js).
// Le mappe stanno in una cache a parte (palmride-mappe-…) gestita dall'app; qui si toccano solo i file di PalmRide.
const VERSIONE = '1.12.0', CACHE = 'palmride-app-' + VERSIONE, FILES = ["index.html","app-1.12.0.js","mondo-MVQJ373R.js","chunk-QR76T3EJ.js","manifest.webmanifest","palmride-192.png","palmride-512.png","palmride-maskable-512.png","palmride-180.png"];
const salva = async () => {
  const c = await caches.open(CACHE);
  await Promise.all(FILES.map(async f => { // il numero di versione nell'indirizzo evita le copie vecchie dei server intermedi
    const r = await fetch(new Request(`${f}?v=${VERSIONE}`, { cache: 'reload' })); if (!r.ok) throw new Error(f + ' ' + r.status);
    if (f === 'index.html' && !(await r.clone().text()).includes(`app-${VERSIONE}.js`)) throw new Error('pagina non ancora aggiornata'); await c.put(f, r);
  }));
};
self.addEventListener('install', e => e.waitUntil(salva()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('palmride-app-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'attiva') self.skipWaiting(); else if (e.data === 'versione') e.ports[0]?.postMessage(VERSIONE); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), base = new URL('./', self.location).pathname; if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(base)) return;
  const f = u.pathname.slice(base.length) || 'index.html'; if (!FILES.includes(f) || (u.searchParams.has('v') && r.mode !== 'navigate')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(f)).then(h => h || fetch(r)));
});
/* blocco 06e13caf */
