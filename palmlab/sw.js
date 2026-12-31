/* PalmLab 3.4-22cd377e · funzionamento offline.
   La pagina parte sempre dalla copia sul dispositivo: subito, anche con una rete lenta o assente. A ogni apertura il browser controlla
   se questo file è cambiato; in quel caso scarica la versione nuova per intero e avvisa la pagina, che decide quando ricaricarsi.
   Cancella solo le proprie copie: sullo stesso indirizzo ci sono altre app. */
const BUILD = '3.4-22cd377e', CACHE = 'palmlab-' + BUILD, FILES = ["palmlab-3.4-22cd377e.js", "manifest.webmanifest", "palmlab-48.png", "palmlab-180.png", "palmlab-192.png", "palmlab-512.png", "palmlab-maskable-512.png"];
const base = new URL('./', self.location).pathname, isPage = p => p === base || p === base + 'index.html';
self.addEventListener('install', e => {
  /* Chrome 123 e successivi: la pagina si legge dalla copia senza nemmeno avviare il service worker */
  try { if (e.addRoutes) e.addRoutes(['', ...FILES].map(f => ({ condition: { urlPattern: { pathname: base + f, search: '' }, requestMethod: 'get' }, source: { cacheName: CACHE } }))).catch(() => {}); } catch (x) { }
  e.waitUntil((async () => {
    const get = u => fetch(new Request(u, { cache: 'reload' }));
    /* il server può servire per qualche minuto la pagina vecchia: in quel caso si riprova alla prossima apertura */
    const page = await get('./'); if (!page.ok || !(await page.clone().text()).includes(BUILD)) throw new Error('pagina non ancora aggiornata');
    const all = await Promise.all(FILES.map(async f => [f, await get(f)])); if (all.some(([, r]) => !r.ok)) throw new Error('file mancanti');
    const c = await caches.open(CACHE); await c.put('./', page); for (const [f, r] of all) await c.put(f, r);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('palmlab-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage({ palmlab: BUILD });
})()));
/* la pagina chiede quale versione è attiva */
self.addEventListener('message', e => { if (e.data === 'versione' && e.source) e.source.postMessage({ palmlab: BUILD }); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(base)) return;
  const page = isPage(u.pathname); if (!page && !FILES.includes(u.pathname.slice(base.length))) return;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(page ? './' : e.request, { ignoreSearch: true })) || fetch(e.request))());
});
/* blocco 6f4eaf4f */
