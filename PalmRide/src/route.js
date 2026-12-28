// Dal tracciato grezzo (lon, lat, quota) a una strada percorribile:
// curve arrotondate, campioni ogni 4 m, quote ripulite dal rumore, pendenza e curvatura.
import { F_STADIO, STADI, stadioVicino } from './stadi.js';
import { CIRCUITI, F_BOX, F_PIANO, F_PISTA } from './circuiti.js';
import { makeFrame, haversine } from './geo.js';
import { lineare } from './torino.js';

export const STEP = 4;

// Tipi di fondo e di sezione stradale, usati da disegno e fisica.
export const ROAD = { extra: 0, urbana: 1, stretta: 2, sterrato: 3, pave: 4, ciclabile: 5, lastre: 7 }; // 6 è il cordolo dei marciapiedi
export const CRR = [0.0045, 0.0045, 0.0050, 0.0110, 0.0085, 0.0045, 0.0050, 0.0050];
export const F_BRIDGE = 1, F_TUNNEL = 2; // 4 = dentro uno stadio (F_STADIO, in stadi.js)

const WIDTH = {
  motorway: 11, trunk: 9.5, primary: 8.2, secondary: 7.2, tertiary: 6.4, unclassified: 5.2, residential: 6,
  living_street: 5, minor: 5.6, service: 4.2, pedestrian: 5, track: 3.2, cycleway: 3, footway: 2.8, path: 2.8, busway: 6, raceway: 9,
};
export function roadLook(cls, surface = '', urban = false) {
  const base = cls.replace('_link', ''); if (base === 'stadio') return [3.6, ROAD.ciclabile]; if (base === 'pista') return [9.5, ROAD.extra];
  const w = WIDTH[base] || 6;
  if (/gravel|unpaved|ground|dirt|compacted|earth|grass|sand|mud|pebble/.test(surface)) return [Math.min(w, 5), ROAD.sterrato];
  if (surface === 'marble') return [w, ROAD.lastre]; if (/sett|cobble|paving_stones|unhewn/.test(surface)) return [w, ROAD.pave];
  if (base === 'cycleway' || base === 'footway' || base === 'path') return [w, ROAD.ciclabile];
  if (base === 'track' || base === 'service') return [w, ROAD.stretta];
  if (base === 'residential' || base === 'living_street' || base === 'pedestrian' || urban) return [w, ROAD.urbana];
  return [w, w < 5.6 ? ROAD.stretta : ROAD.extra];
}

// Media mobile tripla: equivale a un filtro gaussiano, in tempo lineare.
export function gaussian(a, sigma, closed = false) {
  const n = a.length, r = Math.max(0, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
  if (!r || n < 3) return Float64Array.from(a);
  let src = Float64Array.from(a), dst = new Float64Array(n);
  const at = closed ? (s, i) => s[((i % n) + n) % n]
    : (s, i) => (i < 0 ? 2 * s[0] - s[Math.min(n - 1, -i)] : i >= n ? 2 * s[n - 1] - s[Math.max(0, 2 * n - 2 - i)] : s[i]);
  for (let pass = 0; pass < 3; pass++) {
    let sum = 0;
    for (let i = -r; i <= r; i++) sum += at(src, i);
    for (let i = 0; i < n; i++) { dst[i] = sum / (2 * r + 1); sum += at(src, i + r + 1) - at(src, i - r); }
    [src, dst] = [dst, src];
  }
  return src;
}

function clean(points) {
  const out = [];
  for (const p of points) {
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
    const q = out[out.length - 1];
    if (q && haversine(q[1], q[0], p[1], p[0]) < 0.4) { if (q[2] == null && p[2] != null) q[2] = p[2]; continue; }
    out.push([p[0], p[1], Number.isFinite(p[2]) ? p[2] : null]);
  }
  // Toglie gli "andata e ritorno" di pochi metri che i GPS e i motori di calcolo lasciano nei punti di passaggio.
  for (let i = 1; i < out.length - 1; i++) {
    const a = out[i - 1], b = out[i], c = out[i + 1];
    const ab = haversine(a[1], a[0], b[1], b[0]), bc = haversine(b[1], b[0], c[1], c[0]), ac = haversine(a[1], a[0], c[1], c[0]);
    if (Math.min(ab, bc) < 25 && ac < 0.15 * (ab + bc)) { out.splice(i, 1); i = Math.max(0, i - 2); }
  }
  return out;
}

// src: { points: [[lon,lat,quota?]…], ways: [{ to: metri, cls, surface, bridge, tunnel }]?, name }. quote = false: le quote arrivano subito dopo da setElevation.
export function buildRoute(src, quote = true) {
  const pts = clean(src.points);
  if (pts.length < 2) throw new Error('Il percorso ha meno di due punti.');
  const frame = makeFrame(pts[0][0], pts[0][1]);
  const m = pts.length, px = new Float64Array(m), pz = new Float64Array(m), pd = new Float64Array(m);
  for (let i = 0; i < m; i++) {
    px[i] = frame.x(pts[i][0]); pz[i] = frame.z(pts[i][1]);
    if (i) pd[i] = pd[i - 1] + haversine(pts[i - 1][1], pts[i - 1][0], pts[i][1], pts[i][0]);
  }
  const total = pd[m - 1];
  if (total < 60) throw new Error('Il percorso è troppo corto: servono almeno 60 metri.');
  const closed = haversine(pts[0][1], pts[0][0], pts[m - 1][1], pts[m - 1][0]) < 45 && total > 200;

  // Campionamento fitto, arrotondamento degli spigoli, ricampionamento uniforme.
  const dense = 2, nd = Math.max(8, Math.round(total / dense));
  let x = new Float64Array(nd + 1), z = new Float64Array(nd + 1), od = new Float64Array(nd + 1), h = new Float64Array(nd + 1);
  const hasEle = pts.every(p => p[2] != null);
  for (let i = 0, j = 0; i <= nd; i++) {
    const d = total * i / nd;
    while (j < m - 2 && pd[j + 1] < d) j++;
    const f = pd[j + 1] > pd[j] ? (d - pd[j]) / (pd[j + 1] - pd[j]) : 0;
    x[i] = px[j] + (px[j + 1] - px[j]) * f; z[i] = pz[j] + (pz[j + 1] - pz[j]) * f; od[i] = d;
    h[i] = hasEle ? pts[j][2] + (pts[j + 1][2] - pts[j][2]) * f : NaN;
  }
  if (closed) { // il giro si chiude davvero sul punto di partenza
    const dx = x[0] - x[nd], dz = z[0] - z[nd], k = Math.min(nd, 20);
    for (let i = 0; i <= k; i++) { const f = 1 - i / k; x[nd - i] += dx * f; z[nd - i] += dz * f; }
    const arrotonda = src.circuito ? 0.8 : 2.4; x = gaussian(x.subarray(0, nd), arrotonda, true); z = gaussian(z.subarray(0, nd), arrotonda, true); // la linea di un circuito è già quella giusta
    x = Float64Array.from([...x, x[0]]); z = Float64Array.from([...z, z[0]]);
  } else { x = gaussian(x, 2.4); z = gaussian(z, 2.4); }

  const scale = i => Math.cos(frame.lat(z[i]) * Math.PI / 180) / frame.k; // metri veri per metro del mondo
  const acc = new Float64Array(nd + 1);
  for (let i = 1; i <= nd; i++) acc[i] = acc[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1]) * scale(i);
  const passo = src.ways?.some(w => w.cls === 'stadio' || w.cls === 'pista') && total < 30000 ? 1.5 : STEP; // le curve strette di un giro di campo vogliono punti più fitti
  const length = acc[nd], n = Math.max(4, Math.round(length / passo)) + 1, ds = length / (n - 1);
  const X = new Float64Array(n), Z = new Float64Array(n), H0 = new Float64Array(n), W = new Float32Array(n), T = new Uint8Array(n), F = new Uint8Array(n), corsi = !!src.ways?.some(w => w.viale), V = corsi ? new Uint8Array(n) : null, E = corsi ? new Uint8Array(n) : null, U = corsi ? new Float32Array(n * 3) : null; // U: di quanto si spostano le carreggiate parallele; V: sezione del corso (torino.js), E: 1 dove si disegna
  const metri = o => { let v = o; for (const [a, b] of src.metri || []) if (o >= a) v = b + o - a; return v; }; // un percorso fatto di pezzi tiene le etichette dei metri di ciascuno
  const O = src.roma || src.torino || src.costa ? new Float32Array(n) : null; // a quale metro del tracciato di partenza corrisponde ogni campione: nomi, filari e statue sono segnati lì
  for (let i = 0, j = 0, w = 0; i < n; i++) {
    const d = i * ds;
    while (j < nd - 1 && acc[j + 1] < d) j++;
    const f = acc[j + 1] > acc[j] ? Math.min(1, (d - acc[j]) / (acc[j + 1] - acc[j])) : 0;
    X[i] = x[j] + (x[j + 1] - x[j]) * f; Z[i] = z[j] + (z[j + 1] - z[j]) * f; H0[i] = h[j] + (h[j + 1] - h[j]) * f;
    const o = od[j] + (od[j + 1] - od[j]) * f; if (O) O[i] = metri(src.inverso ? total - o : o);
    if (src.ways?.length) {
      while (w < src.ways.length - 1 && src.ways[w].to < o) w++;
      const y = src.ways[w], [wd, look] = roadLook(y.cls, y.surface);
      W[i] = y.w || wd; T[i] = look; F[i] = (y.cls === 'pista' ? F_PISTA : 0) | (y.bridge ? F_BRIDGE : 0) | (y.tunnel ? F_TUNNEL : 0) | (y.cls === 'stadio' ? F_STADIO : 0);
      if (y.viale) { V[i] = y.viale; y.scarti?.forEach((T, g) => { U[i * 3 + g] = lineare(T, o - (w ? src.ways[w - 1].to : 0)); }); E[i] = o >= (w ? src.ways[w - 1].to : 0) + y.m[0] && o <= y.to - y.m[1] ? 1 : 0; }
    }
  }
  if (src.ways?.length) { // passaggi sotto i palazzi e gallerie brevissime non contano come gallerie
    dropShort(F, F_TUNNEL, Math.round(45 / ds)); dropShort(F, F_BRIDGE, Math.round(9 / ds)); uniforma(T, W, F, ds);
    const s = gaussian(W, 12 / ds); for (let i = 0; i < n; i++) W[i] = s[i];
  }
  const r = {
    name: src.name || 'Percorso', key: src.key || null, frame, n, ds, length, closed, X, Z, W, T, F, V, E, U, raw: H0,
    H: new Float64Array(n), G: new Float32Array(n), K: new Float32Array(n), known: !!src.ways?.length, eleFrom: hasEle ? (src.eleFrom || 'file') : null,
    points: pts, ascent: 0, descent: 0, min: 0, max: 0, zone: [], circuito: src.circuito || null, roma: src.roma || false, torino: src.torino || null, costa: src.costa || null, O,
  };
  if (r.circuito) { const C = CIRCUITI[r.circuito], piano = ([a, b], f) => { for (let i = Math.max(0, Math.floor((a - 12) / ds)); i < Math.min(n, (b + 12) / ds); i++) F[i] |= f; }; for (const t of [...C.tribune, ...C.barche]) piano(t, F_PIANO); piano(C.box, F_BOX); }
  for (let i = 0; i < n; i++) if (F[i] & F_STADIO) { // tratti dentro gli stadi: quota unica, quella del campo
    let j = i; while (j < n - 1 && F[j + 1] & F_STADIO) j++; const m = (i + j) >> 1, key = stadioVicino(frame.lon(X[m]), frame.lat(Z[m])); if (key) r.zone.push({ key, name: STADI[key].name, a: i, b: j, y: 0 }); i = j;
  }
  if (quote) setElevation(r, hasEle ? H0 : new Float64Array(n), hasEle ? (src.eleFrom === 'router' ? 45 : 22) : 0);
  // Curvatura con segno (1/m), su una finestra di circa 16 m.
  const q = Math.max(2, Math.round(8 / ds)); for (let i = 0; i < n; i++) {
    const [ax, az] = tangent(r, i - q), [bx, bz] = tangent(r, i + q);
    r.K[i] = Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / (2 * q * ds);
  }
  return r;
}

// Il campione più vicino a un metro del tracciato di partenza (serve O).
export function campione(r, s) { const v = r.O[0] > r.O[r.n - 1] ? -1 : 1; let a = 0, b = r.n - 1; while (a < b) { const m = (a + b) >> 1; if (r.O[m] * v < s * v) a = m + 1; else b = m; } return a; } // al contrario i metri scendono

function dropShort(F, bit, minLen) {
  for (let i = 0; i < F.length;) {
    if (!(F[i] & bit)) { i++; continue; }
    let j = i; while (j < F.length && F[j] & bit) j++;
    if (j - i < minLen) for (let k = i; k < j; k++) F[k] &= ~bit;
    i = j;
  }
}

// Agli incroci il tracciato passa per pochi metri su una ciclabile o un marciapiede che attraversa: il fondo resta quello della strada, senza strisce di traverso.
function uniforma(T, W, F, ds) {
  const corto = 48 / ds; for (let giro = 0; giro < 3000; giro++) {
    const R = []; for (let i = 0; i < T.length; i++) { const u = R[R.length - 1]; if (u && T[i] === T[u[0]] && !((F[i] ^ F[u[0]]) & F_STADIO)) u[1] = i; else R.push([i, i]); }
    let k = -1; for (let j = 0; j < R.length; j++) { const [a, b] = R[j], m = b - a + 1; if (m < corto && !(F[a] & F_STADIO) && (k < 0 || m < R[k][1] - R[k][0] + 1) && [R[j - 1], R[j + 1]].some(v => v && !(F[v[0]] & F_STADIO))) k = j; } if (k < 0) return; // si comincia dal pezzo più corto
    const [a, b] = R[k], v = [R[k - 1], R[k + 1]].filter(v => v && !(F[v[0]] & F_STADIO)).sort((x, y) => y[1] - y[0] - x[1] + x[0])[0], da = v[0] < a ? v[1] : v[0]; for (let i = a; i <= b; i++) { T[i] = T[da]; W[i] = W[da]; }
  }
}

const idx = (r, i) => (r.closed ? ((i % (r.n - 1)) + (r.n - 1)) % (r.n - 1) : Math.max(0, Math.min(r.n - 1, i)));
export function tangent(r, i) {
  let a = idx(r, i - 1), b = idx(r, i + 1);
  let dx = r.X[b] - r.X[a], dz = r.Z[b] - r.Z[a];
  const l = Math.hypot(dx, dz) || 1;
  return [dx / l, dz / l];
}

// Quote: ponti e gallerie in linea retta, filtro gaussiano, pendenza massima plausibile.
// Quanto lisciare le quote del terreno, in metri: di più in pianura, dove il modello (un punto ogni 26 m) scambia argini e palazzi per dossi.
export const morbido = dem => { let a = Infinity, b = -Infinity; for (const h of dem) { a = Math.min(a, h); b = Math.max(b, h); } return b - a < 45 ? 110 : 55; };
// Quote definitive del percorso. dem: terreno del mondo 3D nei punti del percorso.
// Quelle di BRouter vengono da rilievi molto più puliti e si tengono: si aggiunge solo lo scarto lento dal terreno disegnato, così la strada non galleggia e le pendenze non cambiano.
export function quote(r, dem) {
  const lento = m => gaussian(Float64Array.from(dem, (v, i) => v - r.raw[i]), m / r.ds, r.closed), somma = d => Float64Array.from(r.raw, (v, i) => v + d[i]);
  if (r.eleFrom === 'fisso') { r.dem = dem; return setElevation(r, r.raw, 16); } // circuito: quote già pulite
  if (r.eleFrom === 'router') return setElevation(r, somma(lento(1400)), morbido(r.raw) > 55 ? 80 : 55);
  if (r.eleFrom === 'file') return setElevation(r, somma(lento(900)), 18); // la traccia di un file, riallineata al terreno
  return setElevation(r, dem, morbido(dem));
}
export function setElevation(r, raw, sigma, maxGrade = 0.19) {
  const n = r.n, h = Float64Array.from(raw);
  for (let i = 0; i < n;) {
    if (!(r.F[i] & 3)) { i++; continue; }
    let j = i; while (j < n && r.F[j] & 3) j++;
    const m = Math.max(2, Math.round(12 / r.ds)), a = Math.max(0, i - m), b = Math.min(n - 1, j - 1 + m);
    for (let k = a + 1; k < b; k++) h[k] = h[a] + (h[b] - h[a]) * (k - a) / (b - a);
    i = j;
  }
  mergeOverlaps(r, h);
  let s = sigma ? gaussian(h, sigma / r.ds, r.closed) : h;
  const lim = maxGrade * r.ds, f = Float64Array.from(s), b = Float64Array.from(s);
  for (let i = 1; i < n; i++) f[i] = Math.max(f[i - 1] - lim, Math.min(f[i - 1] + lim, s[i]));
  for (let i = n - 2; i >= 0; i--) b[i] = Math.max(b[i + 1] - lim, Math.min(b[i + 1] + lim, s[i]));
  for (let i = 0; i < n; i++) s[i] = (f[i] + b[i]) / 2;
  s = gaussian(s, 12 / r.ds, r.closed);
  if (r.closed) { const e = s[n - 1] - s[0]; for (let i = 0; i < n; i++) s[i] -= e * i / (n - 1); }
  for (const o of r.zone) { // campo piatto, con un raccordo dolce fuori dai varchi
    const k = Math.round(90 / r.ds), via = [o.a - k, o.b + k].filter(i => i >= 0 && i < n && !(r.F[i] & F_STADIO)); // il modello del terreno vede anche le tribune: se si entra dalla strada, vale la quota della strada
    let y = 0; if (via.length) for (const i of via) y += s[i] / via.length; else for (let i = o.a; i <= o.b; i++) y += h[i] / (o.b - o.a + 1); o.y = y; const da = y - s[o.a], db = y - s[o.b];
    for (let i = 1; i <= k; i++) { const f = (1 - i / k) ** 2 * (1 + 2 * i / k); if (o.a - i >= 0) s[o.a - i] += da * f; if (o.b + i < n) s[o.b + i] += db * f; } for (let i = o.a; i <= o.b; i++) s[i] = y;
  }
  r.H = s;
  let up = 0, down = 0, ref = s[0], lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) {
    lo = Math.min(lo, s[i]); hi = Math.max(hi, s[i]);
    const d = s[i] - ref; if (d > 2) { up += d; ref = s[i]; } else if (d < -2) { down -= d; ref = s[i]; }
    const a = idx(r, i - 2), c = idx(r, i + 2), span = r.closed ? 4 : c - a;
    r.G[i] = (s[c] - s[a]) / (span * r.ds);
  }
  r.ascent = up; r.descent = down; r.min = lo; r.max = hi;
  return r;
}

// Dove il percorso ripassa sulla stessa strada, i due passaggi devono avere la stessa quota.
function mergeOverlaps(r, h) {
  const cell = 12, map = new Map();
  for (let i = 0; i < r.n; i++) {
    const cx = Math.floor(r.X[i] / cell), cz = Math.floor(r.Z[i] / cell);
    let best = -1, bd = 36;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const j of map.get((cx + a) * 1e5 + cz + b) || []) {
      if ((i - j) * r.ds < 240 || r.F[i] !== r.F[j]) continue;
      const d = (r.X[i] - r.X[j]) ** 2 + (r.Z[i] - r.Z[j]) ** 2;
      if (d < bd) { bd = d; best = j; }
    }
    if (best >= 0 && Math.abs(h[i] - h[best]) < 8) h[i] = h[best];
    const k = cx * 1e5 + cz; (map.get(k) || map.set(k, []).get(k)).push(i);
  }
}

// Posizione continua a distanza s dalla partenza. out: x,y,z, tangente tx,tz, pendenza, curvatura.
export function at(r, s, out = {}) {
  const L = r.length; let u = s / r.ds;
  if (r.closed) { const m = r.n - 1; u = ((u % m) + m) % m; } else u = Math.max(0, Math.min(r.n - 1.0001, u));
  const i = Math.floor(u), f = u - i, j = idx(r, i + 1);
  const [ax, az] = tangent(r, i), [bx, bz] = tangent(r, i + 1);
  out.x = r.X[i] + (r.X[j] - r.X[i]) * f; out.z = r.Z[i] + (r.Z[j] - r.Z[i]) * f; out.y = r.H[i] + (r.H[j] - r.H[i]) * f;
  const tx = ax + (bx - ax) * f, tz = az + (bz - az) * f, l = Math.hypot(tx, tz) || 1;
  out.tx = tx / l; out.tz = tz / l;
  out.grade = r.G[i] + (r.G[j] - r.G[i]) * f; out.curv = r.K[i] + (r.K[j] - r.K[i]) * f;
  out.width = r.W[i] || 6; out.type = r.T[i]; out.flags = r.F[i]; out.i = i; out.s = L ? s : 0;
  return out;
}

// Salite del percorso, per l'altimetria: tratti con almeno 30 m di dislivello e 3% medio.
export function findClimbs(r) {
  const out = [], w = Math.max(1, Math.round(100 / r.ds)); let i = 0;
  while (i < r.n - 1) {
    if (r.G[i] < 0.02) { i++; continue; }
    let j = i, top = i, flat = 0;
    while (j < r.n - 1) {
      j++; if (r.H[j] > r.H[top]) { top = j; flat = 0; } else flat++;
      if (flat > 6 * w || r.H[top] - r.H[j] > 0.18 * (r.H[top] - r.H[i]) + 8) break;
    }
    const gain = r.H[top] - r.H[i], len = (top - i) * r.ds;
    if (gain >= 30 && gain / len >= 0.03) { out.push({ from: i * r.ds, to: top * r.ds, gain, grade: gain / len, max: maxGrade(r, i, top) }); i = top; }
    i++;
  }
  return out;
}
function maxGrade(r, a, b) {
  const w = Math.max(1, Math.round(100 / r.ds)); let m = 0;
  for (let i = a; i + w <= b; i++) m = Math.max(m, (r.H[i + w] - r.H[i]) / (w * r.ds));
  return m;
}
