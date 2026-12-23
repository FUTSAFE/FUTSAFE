// Quote del terreno dalle tile aperte in formato Terrarium (AWS Open Data, "elevation-tiles-prod").
import { CIRC } from '../geo.js';

const PIANA = 4; // raggio della pulizia, in punti da circa 26 m
export class Dem {
  // piana: in pianura toglie dal terreno i palazzi, che il modello scambia per colline.
  constructor(z, fetchTile, max = 24, piana = false) { this.z = z; this.get = fetchTile; this.tiles = new Map(); this.max = max; this.size = 256; this.failed = 0; this.bordo = piana ? 2 * PIANA + 4 : 0; }
  setFrame(frame) { this.frame = frame; }

  // Coordinate globali in pixel DEM (centro del pixel = intero).
  gx(x) { return (x / this.frame.k + this.frame.mx0 + CIRC / 2) / CIRC * 2 ** this.z * this.size - 0.5; }
  gy(z) { return (CIRC / 2 - (-z / this.frame.k + this.frame.my0)) / CIRC * 2 ** this.z * this.size - 0.5; }

  async load(x0, z0, x1, z1) {
    const s = this.size, m = 3 + this.bordo, jobs = [];
    const ax = Math.floor((this.gx(x0) - m) / s), bx = Math.floor((this.gx(x1) + m) / s), ay = Math.floor((this.gy(z0) - m) / s), by = Math.floor((this.gy(z1) + m) / s);
    for (let ty = ay; ty <= by; ty++) for (let tx = ax; tx <= bx; tx++) jobs.push(this.tile(tx, ty));
    await Promise.all(jobs);
  }
  tile(tx, ty) {
    const k = tx + '/' + ty; let t = this.tiles.get(k);
    if (t) { this.tiles.delete(k); this.tiles.set(k, t); return t.p; }
    t = { data: null }; this.tiles.set(k, t);
    t.p = this.get(this.z, tx, ty).then(d => { t.data = d; }, () => { this.failed++; this.tiles.delete(k); });
    while (this.tiles.size > this.max) { const old = this.tiles.keys().next().value; if (old === k) break; this.tiles.delete(old); }
    return t.p;
  }
  // Finestra di quote già caricate, con campionamento B-spline cubico (niente gradini tra i pixel).
  window(x0, z0, x1, z1) {
    const m = 2 + this.bordo, gx0 = Math.floor(this.gx(x0)) - m, gy0 = Math.floor(this.gy(z0)) - m;
    const w = Math.ceil(this.gx(x1)) + 1 + m - gx0, h = Math.ceil(this.gy(z1)) + 1 + m - gy0;
    let d = new Float32Array(w * h); const s = this.size; let ok = 0;
    for (let j = 0; j < h; j++) {
      const gy = gy0 + j, ty = Math.floor(gy / s), iy = gy - ty * s;
      for (let i = 0; i < w;) {
        const gx = gx0 + i, tx = Math.floor(gx / s), ix = gx - tx * s, n = Math.min(w - i, s - ix);
        const t = this.tiles.get(tx + '/' + ty)?.data;
        if (t) { d.set(t.subarray(iy * s + ix, iy * s + ix + n), j * w + i); ok += n; } else d.fill(NaN, j * w + i, j * w + i + n);
        i += n;
      }
    }
    if (!ok) return null;
    if (ok < w * h) fillHoles(d, w, h);
    const crudo = d; let basso = null; if (this.bordo) { basso = estremo(d, w, h, PIANA, false); d = spiana(d, w, h, basso); }
    const ax = 1 / this.frame.k / CIRC * 2 ** this.z * s, bx = this.gx(0) - gx0, bz = this.gy(0) - gy0;
    const sample = (x, z) => {
      let u = x * ax + bx, v = z * ax + bz;
      u = u < 1 ? 1 : u > w - 2.001 ? w - 2.001 : u; v = v < 1 ? 1 : v > h - 2.001 ? h - 2.001 : v;
      const i = u | 0, j = v | 0, f = u - i, g = v - j;
      const f2 = f * f, f3 = f2 * f, g2 = g * g, g3 = g2 * g;
      const a0 = (1 - 3 * f + 3 * f2 - f3) / 6, a1 = (4 - 6 * f2 + 3 * f3) / 6, a2 = (1 + 3 * f + 3 * f2 - 3 * f3) / 6, a3 = f3 / 6;
      const b0 = (1 - 3 * g + 3 * g2 - g3) / 6, b1 = (4 - 6 * g2 + 3 * g3) / 6, b2 = (1 + 3 * g + 3 * g2 - 3 * g3) / 6, b3 = g3 / 6;
      const p = (j - 1) * w + i - 1, q = p + w, r = q + w, t = r + w;
      return b0 * (a0 * d[p] + a1 * d[p + 1] + a2 * d[p + 2] + a3 * d[p + 3]) + b1 * (a0 * d[q] + a1 * d[q + 1] + a2 * d[q + 2] + a3 * d[q + 3])
        + b2 * (a0 * d[r] + a1 * d[r + 1] + a2 * d[r + 2] + a3 * d[r + 3]) + b3 * (a0 * d[t] + a1 * d[t + 1] + a2 * d[t + 2] + a3 * d[t + 3]);
    };
    sample.acqua = (x, z) => { const u = Math.max(0, Math.min(w - 1.001, x * ax + bx)), v = Math.max(0, Math.min(h - 1.001, z * ax + bz)), i = u | 0, j = v | 0, f = u - i, g = v - j, b = basso || d, p = j * w + i; return (b[p] * (1 - f) + b[p + 1] * f) * (1 - g) + (b[p + w] * (1 - f) + b[p + w + 1] * f) * g; }; // livello dell'acqua: il minimo entro un centinaio di metri
    // Acqua: nel modello del terreno laghi e mare sono perfettamente piatti.
    sample.flat = (x, z) => {
      const i = Math.max(1, Math.min(w - 2, Math.round(x * ax + bx))), j = Math.max(1, Math.min(h - 2, Math.round(z * ax + bz)));
      const d = crudo, c = d[j * w + i];
      return c < 0.5 ? c < 0.05 : Math.abs(d[j * w + i - 1] - c) + Math.abs(d[j * w + i + 1] - c) + Math.abs(d[(j - 1) * w + i] - c) + Math.abs(d[(j + 1) * w + i] - c) < 0.02;
    };
    return sample;
  }
}

// Massimo o minimo in un quadrato di lato 2r + 1, una direzione per volta.
function estremo(a, w, h, r, max) {
  const f = max ? Math.max : Math.min, b = new Float32Array(w * h), c = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let v = a[j * w + i]; for (let k = Math.max(0, i - r); k <= Math.min(w - 1, i + r); k++) v = f(v, a[j * w + k]); b[j * w + i] = v; }
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { let v = b[j * w + i]; for (let k = Math.max(0, j - r); k <= Math.min(h - 1, j + r); k++) v = f(v, b[k * w + i]); c[j * w + i] = v; }
  return c;
}
// Dove il terreno è quasi piano, ciò che sporge per meno di 230 metri è un palazzo o uno stadio: si riporta al livello delle strade. In collina e in montagna non cambia niente.
export function spiana(d, w, h, basso = null, r = PIANA) {
  basso ||= estremo(d, w, h, r, false); const alto = estremo(d, w, h, r, true), aperto = estremo(basso, w, h, r, true), liscio = new Float32Array(w * h), out = new Float32Array(w * h), K = [0.06, 0.24, 0.40, 0.24, 0.06], q = (v, n) => (v < 0 ? 0 : v >= n ? n - 1 : v);
  let a = aperto, b = liscio; for (let giro = 0; giro < 2; giro++) { const t = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let v = 0; for (let k = -2; k <= 2; k++) v += K[k + 2] * a[j * w + q(i + k, w)]; t[j * w + i] = v; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let v = 0; for (let k = -2; k <= 2; k++) v += K[k + 2] * t[q(j + k, h) * w + i]; b[j * w + i] = v; } a = b.slice(); }
  for (let i = 0; i < w * h; i++) { const x = Math.max(0, Math.min(1, (alto[i] - basso[i] - 16) / 22)), t = x * x * (3 - 2 * x); out[i] = liscio[i] + (d[i] - liscio[i]) * t; }
  return out;
}
function fillHoles(d, w, h) { // tile mancante: propaga la quota nota più vicina
  for (let pass = 0; pass < 2; pass++) {
    for (let j = 0; j < h; j++) { let last = NaN; for (let i = 0; i < w; i++) { const k = j * w + i; if (d[k] === d[k]) last = d[k]; else if (last === last) d[k] = last; } last = NaN; for (let i = w - 1; i >= 0; i--) { const k = j * w + i; if (d[k] === d[k]) last = d[k]; else if (last === last) d[k] = last; } }
    for (let i = 0; i < w; i++) { let last = NaN; for (let j = 0; j < h; j++) { const k = j * w + i; if (d[k] === d[k]) last = d[k]; else if (last === last) d[k] = last; } last = NaN; for (let j = h - 1; j >= 0; j--) { const k = j * w + i; if (d[k] === d[k]) last = d[k]; else if (last === last) d[k] = last; } }
  }
}

export function decodeTerrarium(rgba) {
  const n = rgba.length / 4, h = new Float32Array(n);
  for (let i = 0, p = 0; i < n; i++, p += 4) h[i] = Math.max(-3, rgba[p] * 256 + rgba[p + 1] + rgba[p + 2] / 256 - 32768);
  return h;
}
