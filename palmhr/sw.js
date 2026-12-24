// PalmHR: apertura immediata e funzionamento offline. La pagina si apre sempre dalla copia sul telefono, senza aspettare la rete; intanto si
// controlla se sul sito è cambiata: in quel caso la copia si aggiorna e la pagina aperta viene avvisata.
// Cancella solo le proprie cache: sullo stesso dominio ci sono altre app.
const CACHE = 'palmhr-1.18.0', V = CACHE.slice(7), PAGE = './';
const FILES = [PAGE, './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
const ROOT = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'no-cache'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => /^(palmhr|dualhr)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({type: 'window'}))
    .then(l => { for (const w of l) w.postMessage({palmhr: 'new', v: V}); }));
});

// la pagina appena aperta chiede se il controllo in corso ha trovato qualcosa
let last = null;
self.addEventListener('message', e => { if (last && e.data && e.data.palmhr === 'ask') e.waitUntil(last.then(m => { if (m) e.source.postMessage(m); })); });

// confronto con il sito: con lo stesso ETag il server risponde senza rimandare la pagina
const tag = r => (r.headers.get('etag') || '').replace(/^W\//, '');
async function refresh(old) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 60000);
  try {
    const res = await fetch(PAGE, {cache: 'no-cache', signal: stop.signal});
    if (!res.ok || res.redirected || (tag(res) && tag(res) === tag(old))) return null;
    const text = await res.clone().text(), m = /<meta name="version" content="([\d.]+)">/.exec(text);
    if (!m || !/<\/html>\s*$/.test(text)) return null;                        // pagina di accesso di un Wi-Fi o risposta a metà
    await (await caches.open(CACHE)).put(PAGE, res);
    return text === await old.text() ? null : {palmhr: 'new', v: m[1], page: true};
  } catch (e) { return null; } finally { clearTimeout(t); }               // senza rete resta la copia
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const app = req.mode === 'navigate' && (url.pathname === ROOT || url.pathname === ROOT + 'index.html');
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(app ? PAGE : req);
    if (hit) { if (app) e.waitUntil(last = refresh(hit.clone())); return hit; }
    return fetch(app ? new Request(req.url, {cache: 'no-cache', credentials: 'same-origin'}) : req);
  })());
});
