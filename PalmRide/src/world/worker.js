// Tutto il lavoro pesante sulle mappe sta qui, fuori dal filo dell'interfaccia.
import { gaussian } from '../route.js';
import { abitato, zona } from '../orizzonte.js';
import { STADI, colloca } from '../stadi.js';
import { decodeTile } from '../mvt.js';
import { makeFrame, tileRect } from '../geo.js';
import { Dem, decodeTerrarium } from './dem.js';
import { buildChunk, indexTile, WANTED } from './chunk.js';
import { buildFar } from './far.js';
import { facciate, folla, grana, rumore, STRATI } from './trame.js';
import { corpo } from './corpo.js';
import { prepara } from './viale.js';
import { panorama, vicini } from './roma.js';
import { FORO, GIARDINI } from '../roma.js';
import { prepara as fiumi } from './torino.js';

const SRC = {
  tilejson: 'https://tiles.openfreemap.org/planet',
  dem: 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
};
const CACHE = 'palmride-mappe-1', DAYS = 90, MAXTILES = 2600;

// ---- Rete: al massimo 8 richieste insieme, copia locale per ripedalare senza rete ----
let running = 0; const queue = [];
const slot = () => new Promise(r => { if (running < 8) { running++; r(); } else queue.push(r); });
const free = () => { const n = queue.shift(); n ? n() : running--; };
const stats = { net: 0, cache: 0, bytes: 0, errors: 0 };
let store = null;
try { store = self.caches ? caches.open(CACHE).catch(() => null) : null; } catch { store = null; }

async function grab(url, key, ms = 20000) {
  const c = await store, id = 'https://palmride.local/' + key, hit = c && await c.match(id);
  const old = hit && Date.now() - +hit.headers.get('x-t') > DAYS * 864e5;
  if (hit && !old) { stats.cache++; return hit.arrayBuffer(); }
  await slot();
  try {
    for (let k = 0; ; k++) {
      const a = new AbortController(), t = setTimeout(() => a.abort(), ms);
      try {
        const r = await fetch(url, { signal: a.signal });
        if (r.status === 404 || r.status === 204) return new ArrayBuffer(0);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = await r.arrayBuffer(); stats.net++; stats.bytes += b.byteLength;
        if (c) c.put(id, new Response(b.slice(0), { headers: { 'x-t': String(Date.now()) } })).catch(() => {});
        return b;
      } catch (e) { if (k >= 2) { stats.errors++; if (hit) return hit.arrayBuffer(); throw e; } await new Promise(r => setTimeout(r, 600 * 2 ** k)); } finally { clearTimeout(t); }
    }
  } finally { free(); }
}
async function tidy() { const c = await store; if (!c) return; const k = await c.keys(); for (const q of k.slice(0, Math.max(0, k.length - MAXTILES))) await c.delete(q); }

let tpl = null;
const template = () => (tpl ||= grab(SRC.tilejson, 'planet.json').then(b => JSON.parse(new TextDecoder().decode(b)).tiles[0]).catch(e => { tpl = null; throw e; }));

const vt = new Map();
function vector(tx, ty) {
  const k = tx + '/' + ty; let t = vt.get(k);
  if (t) { vt.delete(k); vt.set(k, t); return t; }
  t = template().then(u => grab(u.replace('{z}', 14).replace('{x}', tx).replace('{y}', ty), `v/14/${k}`)).then(b => (b.byteLength ? indexTile(decodeTile(b, WANTED)) : indexTile({}))).catch(() => { vt.delete(k); return null; });
  vt.set(k, t); while (vt.size > 14) vt.delete(vt.keys().next().value);
  return t;
}
const cv = new OffscreenCanvas(256, 256), cx2 = cv.getContext('2d', { willReadFrequently: true });
async function terrarium(z, x, y) {
  const n = 2 ** z; if (y < 0 || y >= n) throw 0; x = ((x % n) + n) % n;
  const b = await grab(SRC.dem.replace('{z}', z).replace('{x}', x).replace('{y}', y), `q/${z}/${x}/${y}`);
  const bmp = await createImageBitmap(new Blob([b]), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  cx2.drawImage(bmp, 0, 0, 256, 256); bmp.close();
  return decodeTerrarium(cx2.getImageData(0, 0, 256, 256).data);
}
const dem = new Dem(12, terrarium, 20, true), dem11 = new Dem(11, terrarium, 12), dem10 = new Dem(10, terrarium, 18), dem8 = new Dem(8, terrarium, 9); // l'ultimo solo per le Alpi viste da Torino

// ---- Mondo attuale ----
let W = null, epoch = 0, GRANA = null;
function setWorld(m) {
  const R = m.route; epoch = m.epoch;
  R.dup = new Uint8Array(R.n);
  const cell = 64, map = new Map(), key = (a, b) => a * 65536 + b;
  for (let i = 0; i < R.n; i++) { const k = key(Math.floor(R.X[i] / cell), Math.floor(R.Z[i] / cell)); (map.get(k) || map.set(k, []).get(k)).push(i); }
  const nearby = (x0, z0, x1, z1) => {
    const out = [];
    for (let a = Math.floor(x0 / cell); a <= Math.floor(x1 / cell); a++) for (let b = Math.floor(z0 / cell); b <= Math.floor(z1 / cell); b++) for (const i of map.get(key(a, b)) || []) if (R.X[i] >= x0 && R.X[i] <= x1 && R.Z[i] >= z0 && R.Z[i] <= z1) out.push(i);
    return out.sort((a, b) => a - b);
  };
  R.lift = new Float32Array(R.n); for (let i = 0, a = 0; i < R.n; i++) { if (!(R.F[i] & 4)) a = i + 1; else R.lift[i] = Math.min(0.04, (i - a) * 1e-4); } // negli stadi il secondo giro sta un velo sopra il primo
  for (let i = 0; i < R.n; i++) { // secondo passaggio sulla stessa strada: non si ridisegna
    if (i * R.ds < 240) continue; const lim = R.F[i] & 4 ? 0.7 : 2.6;
    for (const j of nearby(R.X[i] - 2.6, R.Z[i] - 2.6, R.X[i] + 2.6, R.Z[i] + 2.6)) if ((i - j) * R.ds >= 240 && Math.abs(R.H[i] - R.H[j]) < 2 && Math.hypot(R.X[i] - R.X[j], R.Z[i] - R.Z[j]) < lim) { R.dup[i] = 1; break; }
  }
  const distance = (x, z) => { let b = 1e18; for (let i = 0; i < R.n; i += 6) { const d = (R.X[i] - x) ** 2 + (R.Z[i] - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); };
  const fallbackHeight = (x, z) => { let b = 1e18, h = 0; for (let i = 0; i < R.n; i += 6) { const d = (R.X[i] - x) ** 2 + (R.Z[i] - z) ** 2; if (d < b) { b = d; h = R.H[i]; } } return h; };
  W = { frame: makeFrame(m.lon0, m.lat0), route: R, sun: m.sun, detail: m.detail, nearby, distance, fallbackHeight, grana: GRANA ||= grana(rumore()), tifo: new Map((m.tifo || []).map(t => [t.i, t])) };
  W.stadi = Object.keys(STADI).filter(k => k !== 'roma' || m.quote?.roma !== undefined).map(k => colloca(k, W.frame, m.quote?.[k] ?? null)).filter(S => distance(S.x, S.z) < 1600);
  W.po = R.torino ? fiumi(W) : null; W.scarto = R.D && (R.costa || /superga|maddalena/.test(R.torino)) ? gaussian(Float32Array.from(R.D, (v, i) => R.H[i] - v), 45 / R.ds) : null; W.foro = R.roma ? FORO.map(([a, b]) => [W.frame.x(a), W.frame.z(b)]) : null; W.giardini = R.roma ? GIARDINI.map(([a, b]) => [W.frame.x(a), W.frame.z(b)]) : null; W.monumenti = vicini(R, W.frame); for (const o of W.monumenti) if (o.tipo === 'olimpico') o.aperto = W.stadi.some(S => S.key === 'roma'); // Colosseo, San Pietro e gli altri: su ogni percorso che ci passa accanto
  if (R.E?.some(v => v)) prepara(R, W.frame); else R.E = null; // i corsi di Torino
  dem.setFrame(W.frame); dem11.setFrame(W.frame); dem10.setFrame(W.frame); dem8.setFrame(W.frame); W.zona = zona(m.lon0, m.lat0); W.citta = abitato(W.zona, W.frame);
}

const jobs = {
  // Tutto ciò che si calcola una volta sola per la scheda grafica: rumore, facciate, forma del ciclista.
  async trame() { const noise = rumore(), fac = facciate(), corpi = [corpo(1), corpo(0.5)]; GRANA = grana(noise); return { noise, fac, strati: STRATI, corpi, transfer: [noise.buffer, fac.buffer, ...corpi.flatMap(c => [c.P.buffer, c.N.buffer, c.S.buffer, c.I.buffer])] }; },
  async folla({ tipo }) { const bitmap = folla(tipo); return { bitmap, transfer: [bitmap] }; }, // pubblico degli stadi: solo se il percorso ne tocca uno
  async heights({ lon0, lat0, X, Z }) { // quote del terreno lungo il percorso
    const frame = makeFrame(lon0, lat0), d = new Dem(12, terrarium, 60, true); d.setFrame(frame);
    const out = new Float32Array(X.length), step = 250;
    const tratti = []; for (let a = 0; a < X.length; a += step) {
      const b = Math.min(X.length, a + step + 1); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      for (let i = a; i < b; i++) { x0 = Math.min(x0, X[i]); x1 = Math.max(x1, X[i]); z0 = Math.min(z0, Z[i]); z1 = Math.max(z1, Z[i]); }
      tratti.push([a, b, x0, z0, x1, z1]);
    }
    for (let g = 0; g < tratti.length; g += 16) { // 16 km alla volta: le tessere del gruppo si scaricano insieme
      const l = tratti.slice(g, g + 16); await Promise.all(l.map(t => d.load(...t.slice(2))));
      for (const [a, b, ...q] of l) { const w = d.window(...q); if (!w || d.failed) return { fail: true }; for (let i = a; i < b; i++) out[i] = w(X[i], Z[i]); }
    }
    return { H: out, transfer: [out.buffer] };
  },
  async world(m) { setWorld(m); tidy().catch(() => {}); return {}; },
  async chunk({ cx, cy, epoch: e }) {
    const w = W; if (!w || e !== epoch) return { stale: true };
    const tr = tileRect(w.frame, 14, cx >> 3, cy >> 3), C = tr.size / 8, x0 = tr.x + (cx & 7) * C, z0 = tr.z + (cy & 7) * C, pad = 40;
    const [tile] = await Promise.all([vector(cx >> 3, cy >> 3), dem.load(x0 - pad, z0 - pad, x0 + C + pad, z0 + C + pad).catch(() => {})]);
    for (const S of w.stadi) if (S.y === null && S.bordo(x0 + C / 2, z0 + C / 2) < C + 60) { // stadio visto da fuori: quota media del terreno
      await dem.load(S.x - 60, S.z - 60, S.x + 60, S.z + 60).catch(() => {}); const q = dem.window(S.x - 60, S.z - 60, S.x + 60, S.z + 60); if (q) { let y = 0; for (const [a, b] of [[0, 0], [40, 0], [-40, 0], [0, 40], [0, -40]]) y += q(S.x + a, S.z + b) / 5; S.y = y; }
    }
    if (w !== W) return { stale: true };
    const t0 = performance.now(), r = buildChunk(w, cx, cy, tile, dem.window(x0 - pad, z0 - pad, x0 + C + pad, z0 + C + pad));
    r.ms = performance.now() - t0; r.bare = !tile;
    const tf = [r.ground.P.buffer, r.ground.N.buffer, r.ground.C.buffer, r.ground.I.buffer, r.bitmap];
    for (const o of [r.objects, r.folla]) if (o) tf.push(o.P.buffer, o.N.buffer, o.C.buffer, o.U.buffer, o.I.buffer);
    if (r.persone) tf.push(r.persone.buffer); if (r.acqua) tf.push(r.acqua.P.buffer, r.acqua.I.buffer);
    if (r.road) tf.push(r.road.P.buffer, r.road.N.buffer, r.road.A.buffer, r.road.I.buffer);
    r.transfer = tf; return r;
  },
  async far({ x, z, epoch: e }) {
    const w = W; if (!w || e !== epoch) return { stale: true };
    const alpi = w.zona === 'torino' ? dem8.load(x - 94000, z - 94000, x + 94000, z + 94000).catch(() => {}) : null; await Promise.all([alpi, dem10.load(x - 32500, z - 32500, x + 32500, z + 32500), dem11.load(x - 9900, z - 9900, x + 9900, z + 9900), dem.load(x - 2700, z - 2700, x + 2700, z + 2700)]);
    if (w !== W) return { stale: true };
    const f = dem10.window(x - 32900, z - 32900, x + 32900, z + 32900), m = dem11.window(x - 10000, z - 10000, x + 10000, z + 10000), n = dem.window(x - 2750, z - 2750, x + 2750, z + 2750); if (!f) return { fail: true };
    const r = buildFar(w.frame, x, z, n, m, f, { citta: w.citta, collina: w.zona === 'torino' || w.zona === 'riviera', macchia: w.zona === 'riviera', alpi: alpi && dem8.window(x - 94500, z - 94500, x + 94500, z + 94500) }); r.transfer = [r.P.buffer, r.N.buffer, r.C.buffer, r.I.buffer]; return r;
  },
  // Ciò che si riconosce da lontano: basiliche, torri, il fiume. Un pezzo per luogo, da nascondere quando arriva la sua cella.
  async panorama({ epoch: e }) {
    const w = W; if (!w || e !== epoch) return { stale: true }; const r = panorama(w), transfer = []; for (const o of [...r.luoghi, r.fiume]) if (o) for (const k of ['P', 'N', 'C', 'U', 'I']) if (o[k]) transfer.push(o[k].buffer); return { ...r, giro: w.citta?.giro || 0, transfer };
  },
  // Scarica in anticipo le mappe del percorso, per pedalare senza rete.
  async offline({ lon0, lat0, X, Z }) {
    const frame = makeFrame(lon0, lat0), v = new Set(), q = new Set(); const u = await template();
    const size = tileRect(frame, 14, 0, 0).size, a0 = tileRect(frame, 14, 0, 0), s12 = size * 4, b0 = tileRect(frame, 12, 0, 0), s11 = size * 8, d0 = tileRect(frame, 11, 0, 0), s10 = size * 16, c0 = tileRect(frame, 10, 0, 0);
    for (let i = 0; i < X.length; i += 20) for (const [dx, dz] of [[-650, -650], [650, -650], [-650, 650], [650, 650]]) {
      v.add(Math.floor((X[i] + dx - a0.x) / size) + '/' + Math.floor((Z[i] + dz - a0.z) / size)); q.add('12/' + Math.floor((X[i] + dx * 2 - b0.x) / s12) + '/' + Math.floor((Z[i] + dz * 2 - b0.z) / s12));
    }
    for (let i = 0; i < X.length; i += 400) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) q.add('11/' + Math.floor((X[i] + a * 9900 - d0.x) / s11) + '/' + Math.floor((Z[i] + b * 9900 - d0.z) / s11)).add('10/' + Math.floor((X[i] + a * 30000 - c0.x) / s10) + '/' + Math.floor((Z[i] + b * 30000 - c0.z) / s10));
    const list = [...[...v].map(k => [u.replace('{z}/{x}/{y}', '14/' + k), 'v/14/' + k]), ...[...q].map(k => [SRC.dem.replace('{z}/{x}/{y}', k), 'q/' + k])];
    if (list.length > 900) throw new Error('Percorso troppo lungo da salvare: il limite è circa 80 km.');
    let done = 0, bad = 0; const next = async () => { while (list.length) { const [url, k] = list.pop(); try { await grab(url, k); } catch { bad++; } done++; if (done % 5 === 0) postMessage({ progress: done, of: done + list.length }); } };
    await Promise.all([next(), next(), next(), next()]); return { done, bad };
  },
  async stats() { return { ...stats, dem: dem.failed }; },
  async sources(m) { Object.assign(SRC, m.src); tpl = null; return {}; },
};

onmessage = async ({ data }) => {
  const { id, t } = data;
  try { const { transfer = [], ...r } = await jobs[t](data); postMessage({ id, ...r }, transfer); } catch (e) { postMessage({ id, error: String(e?.message || e) }); }
};
