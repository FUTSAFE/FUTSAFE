// Accumula triangoli in array tipizzati: posizione, normale, colore (+ strato della facciata), uv.
export class Mesher {
  constructor(cap = 4096) {
    this.nv = 0; this.ni = 0; this.cap = cap; this.icap = cap * 2;
    this.P = new Float32Array(cap * 3); this.N = new Int8Array(cap * 4); this.C = new Uint8Array(cap * 4); this.U = new Float32Array(cap * 2);
    this.I = new Uint32Array(this.icap);
  }
  room(v, i) {
    if (this.nv + v > this.cap) {
      while (this.nv + v > this.cap) this.cap *= 2;
      const g = (A, a, k) => { const b = new A(this.cap * k); b.set(a); return b; };
      this.P = g(Float32Array, this.P, 3); this.N = g(Int8Array, this.N, 4); this.C = g(Uint8Array, this.C, 4); this.U = g(Float32Array, this.U, 2);
    }
    if (this.ni + i > this.icap) { while (this.ni + i > this.icap) this.icap *= 2; const b = new Uint32Array(this.icap); b.set(this.I); this.I = b; }
  }
  v(x, y, z, nx, ny, nz, c, layer = 0, u = 0, w = 0) {
    const k = this.nv++, p = k * 3, q = k * 4, r = k * 2;
    this.P[p] = x; this.P[p + 1] = y; this.P[p + 2] = z;
    this.N[q] = nx * 127; this.N[q + 1] = ny * 127; this.N[q + 2] = nz * 127;
    this.C[q] = c[0]; this.C[q + 1] = c[1]; this.C[q + 2] = c[2]; this.C[q + 3] = layer;
    this.U[r] = u; this.U[r + 1] = w;
    return k;
  }
  t(a, b, c) { const i = this.ni; this.I[i] = a; this.I[i + 1] = b; this.I[i + 2] = c; this.ni = i + 3; }
  // Quadrilatero a→b→c→d in senso antiorario visto da fuori.
  quad(a, b, c, d, n, col, layer = 0, uv = null) {
    this.room(4, 6);
    const i = this.nv, u = uv || [0, 0, 0, 0, 0, 0, 0, 0];
    this.v(a[0], a[1], a[2], n[0], n[1], n[2], col, layer, u[0], u[1]); this.v(b[0], b[1], b[2], n[0], n[1], n[2], col, layer, u[2], u[3]);
    this.v(c[0], c[1], c[2], n[0], n[1], n[2], col, layer, u[4], u[5]); this.v(d[0], d[1], d[2], n[0], n[1], n[2], col, layer, u[6], u[7]);
    this.t(i, i + 1, i + 2); this.t(i, i + 2, i + 3);
  }
  // Triangolo orientato verso l'alto o come indicato dal punto interno "in".
  tri(a, b, c, col, layer = 0, up = true, inside = null) {
    this.room(3, 3);
    let nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const flip = inside ? nx * (a[0] - inside[0]) + ny * (a[1] - inside[1]) + nz * (a[2] - inside[2]) < 0 : up && ny < 0;
    if (flip) { nx = -nx; ny = -ny; nz = -nz; [b, c] = [c, b]; }
    const i = this.nv;
    this.v(a[0], a[1], a[2], nx, ny, nz, col, layer); this.v(b[0], b[1], b[2], nx, ny, nz, col, layer); this.v(c[0], c[1], c[2], nx, ny, nz, col, layer);
    this.t(i, i + 1, i + 2);
  }
  // Scatola orientata: centro della base, direzione (dx,dz), metà larghezza, metà profondità, altezza.
  box(x, y, z, dx, dz, hw, hd, h, col, top = col) {
    const px = -dz, pz = dx, P = (a, b, c) => [x + dx * a * hd + px * b * hw, y + c * h, z + dz * a * hd + pz * b * hw];
    const f = (a, b, n) => this.quad(P(a[0], a[1], 0), P(b[0], b[1], 0), P(b[0], b[1], 1), P(a[0], a[1], 1), n, col);
    f([1, 1], [1, -1], [dx, 0, dz]); f([-1, -1], [-1, 1], [-dx, 0, -dz]);
    f([-1, 1], [1, 1], [px, 0, pz]); f([1, -1], [-1, -1], [-px, 0, -pz]);
    this.quad(P(1, 1, 1), P(1, -1, 1), P(-1, -1, 1), P(-1, 1, 1), [0, 1, 0], top);
  }
  done() {
    const n = this.nv;
    return n ? {
      P: this.P.slice(0, n * 3), N: this.N.slice(0, n * 4), C: this.C.slice(0, n * 4), U: this.U.slice(0, n * 2),
      I: n < 65536 ? Uint16Array.from(this.I.subarray(0, this.ni)) : this.I.slice(0, this.ni),
    } : null;
  }
}

// ---- Alberi: forme di altezza 1, copiate con scala, rotazione e tinta ----
export const FOGLIE = 21; // strato della trama con le foglie, in trame.js
function shape(parts) {
  const V = [], I = [];
  for (const [verts, tris] of parts) { const o = V.length; V.push(...verts); for (const t of tris) I.push(o + t[0], o + t[1], o + t[2]); }
  return { V, I };
}
const ICO = (() => {
  const t = (1 + Math.sqrt(5)) / 2, l = Math.hypot(1, t);
  const v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(p => p.map(q => q / l));
  const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  return { v, f };
})();
const ICO2 = (() => { // 80 facce: chiome morbide vicino alla strada
  const v = ICO.v.map(p => [...p]), mid = new Map(), f = [];
  const m = (a, b) => { const k = a < b ? a * 99 + b : b * 99 + a; let i = mid.get(k); if (i === undefined) { const p = [0, 1, 2].map(q => (v[a][q] + v[b][q]) / 2), l = Math.hypot(...p); i = v.length; v.push(p.map(q => q / l)); mid.set(k, i); } return i; };
  for (const [a, b, c] of ICO.f) { const d = m(a, b), e = m(b, c), g = m(c, a); f.push([a, d, g], [d, b, e], [g, e, c], [d, e, g]); }
  return { v, f };
})();
const OCT = { v: [[0, 1, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1, 0]], f: [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4], [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1]] };
// Ogni vertice: x,y,z, nx,ny,nz, luminosità, materiale (0 chioma, 1 tronco, 2 chioma con le foglie disegnate)
function blob(S, cx, cy, cz, rx, ry, rz, jit = 0, seed = 1) {
  const v = S.v.map((p, i) => { const j = 1 + jit * Math.sin(i * 12.9898 + seed * 78.233); return [cx + p[0] * rx * j, cy + p[1] * ry * j, cz + p[2] * rz * j, p[0], p[1] * 0.9 + 0.1, p[2], 0.72 + 0.34 * (p[1] * 0.5 + 0.5), S === OCT ? 0 : 2]; });
  return [v, S.f];
}
function cone(y0, y1, r, sides, lum = 1) {
  const v = [], f = [];
  for (let i = 0; i < sides; i++) { const a = i / sides * 2 * Math.PI; v.push([Math.cos(a) * r, y0, Math.sin(a) * r, Math.cos(a) * 0.85, 0.5, Math.sin(a) * 0.85, 0.66 * lum, 2]); }
  v.push([0, y1, 0, 0, 1, 0, 1.12 * lum, 2]);
  for (let i = 0; i < sides; i++) f.push([i, sides, (i + 1) % sides]);
  return [v, f];
}
function trunk(h, r, sides) {
  const v = [], f = [];
  for (let k = 0; k < 2; k++) for (let i = 0; i < sides; i++) { const a = i / sides * 2 * Math.PI; v.push([Math.cos(a) * r, k ? h : -0.04, Math.sin(a) * r, Math.cos(a), 0, Math.sin(a), k ? 0.8 : 1, 1]); }
  for (let i = 0; i < sides; i++) { const j = (i + 1) % sides; f.push([i, i + sides, j], [j, i + sides, j + sides]); }
  return [v, f];
}
// Chioma fatta di tante fronde: [x, y, z, raggio, schiacciamento]. La luce segue la chioma intera, non la singola fronda.
function fronde(lista, seme) {
  const v = [], f = [], c = lista.reduce((a, b) => a + b[1], 0) / lista.length;
  lista.forEach(([x, y, z, r, s = 0.86], n) => { const [a, t] = blob(ICO, x, y, z, r, r * s, r, 0.17, seme + n * 3.7), o = v.length; for (const p of a) { const q = [p[0], (p[1] - c) * 0.9, p[2]], l = Math.hypot(...q) || 1, m = [0, 1, 2].map(i => p[3 + i] * 0.45 + q[i] / l * 0.75), k = Math.hypot(...m) || 1; v.push([p[0], p[1], p[2], m[0] / k, m[1] / k, m[2] / k, 0.66 + 0.42 * Math.max(0, Math.min(1, (p[1] - c + 0.22) / 0.44)), 2]); } for (const q of t) f.push(q.map(i => i + o)); });
  return [v, f];
}
function tronco(lati, G = [[-0.04, 0.0235], [0.05, 0.0190], [0.42, 0.0150], [0.72, 0.0055]]) { // si assottiglia fin dentro la chioma
  const v = [], f = []; G.forEach(([y, r], k) => { for (let i = 0; i < lati; i++) { const a = i / lati * 2 * Math.PI; v.push([Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a), 0.05, Math.sin(a), k > 1 ? 0.78 : 1, 1]); if (k) { const p = (k - 1) * lati + i, q = (k - 1) * lati + (i + 1) % lati; f.push([p, p + lati, q], [q, p + lati, q + lati]); } } });
  return [v, f];
}
function rami(n, y0, y1, r, a0) { // rami che salgono dal tronco dentro la chioma
  const v = [], f = []; for (let i = 0; i < n; i++) { const a = a0 + i / n * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), o = v.length; for (const [d, y, g] of [[0, y0, 0.011], [r, y1, 0.006]]) for (let k = 0; k < 3; k++) { const b = k / 3 * 2 * Math.PI; v.push([c * d + Math.cos(b) * g, y, s * d + Math.sin(b) * g, Math.cos(b), 0.1, Math.sin(b), 0.72, 1]); } for (let k = 0; k < 3; k++) { const p = o + k, q = o + (k + 1) % 3; f.push([p, p + 3, q], [q, p + 3, q + 3]); } }
  return [v, f];
}
function palm() {
  const v = [], f = [], S = 5, seg = 4;
  for (let k = 0; k <= seg; k++) for (let i = 0; i < S; i++) { const a = i / S * 2 * Math.PI, y = k / seg * 0.82, r = 0.028 - 0.010 * k / seg, bx = 0.05 * (k / seg) ** 2; v.push([bx + Math.cos(a) * r, y - (k ? 0 : 0.03), Math.sin(a) * r, Math.cos(a), 0, Math.sin(a), k % 2 ? 0.9 : 1.05, 1]); }
  for (let k = 0; k < seg; k++) for (let i = 0; i < S; i++) { const a = k * S + i, b = k * S + (i + 1) % S; f.push([a, a + S, b], [b, a + S, b + S]); }
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * Math.PI + 0.2, c = Math.cos(a), s = Math.sin(a), up = i % 2 ? 0.1 : 0.17, o = v.length, w = 0.045;
    [[0, 0.82, 0.3], [0.16, 0.82 + up, 1], [0.30, 0.82 + up * 0.55, 0.85], [0.41, 0.82 - 0.10 + up * 0.3, 0.06]].forEach(([d, y, k]) => { for (const e of [-1, 1]) v.push([0.05 + c * d - s * w * k * e, y - 0.012, s * d + c * w * k * e, 0.3 * c, 0.95, 0.3 * s, 0.8 + 0.4 * k, 0]); });
    for (let k = 0; k < 3; k++) { const p = o + k * 2; f.push([p, p + 2, p + 1], [p + 1, p + 2, p + 3], [p, p + 1, p + 2], [p + 1, p + 3, p + 2]); }
  }
  return [v, f];
}
export const TREES = {
  latifoglia: [
    shape([trunk(0.44, 0.021, 5), blob(ICO2, 0, 0.62, 0, 0.30, 0.26, 0.30, 0.11, 1), blob(ICO, 0.14, 0.77, 0.08, 0.20, 0.19, 0.20, 0.10, 2), blob(ICO, -0.15, 0.74, -0.07, 0.19, 0.17, 0.19, 0.10, 5)]),
    shape([trunk(0.42, 0.025, 3), blob(ICO, 0, 0.66, 0, 0.31, 0.34, 0.31, 0.12, 3)]),
    shape([blob(OCT, 0, 0.56, 0, 0.33, 0.44, 0.33)])],
  conifera: [
    shape([trunk(0.2, 0.028, 4), cone(0.12, 0.60, 0.215, 7, 0.92), cone(0.36, 0.82, 0.165, 7), cone(0.60, 1.0, 0.115, 6, 1.06)]),
    shape([trunk(0.18, 0.030, 3), cone(0.12, 0.72, 0.21, 6, 0.95), cone(0.48, 1.0, 0.14, 5, 1.05)]),
    shape([cone(0.04, 1.0, 0.20, 5)])],
  cipresso: [
    shape([trunk(0.22, 0.02, 4), blob(ICO, 0, 0.54, 0, 0.088, 0.46, 0.088, 0.05, 4)]),
    shape([blob(ICO, 0, 0.52, 0, 0.088, 0.48, 0.088)]), shape([blob(OCT, 0, 0.5, 0, 0.10, 0.5, 0.10)])],
  pino: [
    shape([trunk(0.72, 0.024, 5), blob(ICO, 0, 0.84, 0, 0.34, 0.13, 0.34, 0.12, 5), blob(ICO, 0.06, 0.92, -0.05, 0.2, 0.09, 0.2, 0.1, 6)]),
    shape([trunk(0.72, 0.028, 3), blob(ICO, 0, 0.86, 0, 0.34, 0.14, 0.34, 0.1, 5)]), shape([blob(OCT, 0, 0.84, 0, 0.36, 0.18, 0.36)])],
  cespuglio: [
    shape([blob(ICO, 0, 0.35, 0, 0.55, 0.55, 0.55, 0.14, 7)]), shape([blob(OCT, 0, 0.35, 0, 0.6, 0.6, 0.6)]), shape([blob(OCT, 0, 0.35, 0, 0.6, 0.6, 0.6)])],
  viale: [shape([trunk(0.42, 0.016, 5), blob(ICO2, 0, 0.665, 0, 0.215, 0.285, 0.215, 0.13, 3), blob(ICO, 0.09, 0.80, 0.06, 0.150, 0.165, 0.150, 0.12, 2), blob(ICO, -0.10, 0.60, -0.08, 0.140, 0.135, 0.140, 0.12, 6)])], // albero da filare: tronco alto e chioma raccolta
  platano: [ // i viali di Torino: tronco alto, rami aperti, chioma larga
    shape([tronco(6), rami(3, 0.40, 0.62, 0.15, 0.6), fronde([[0, 0.79, 0, 0.165], [0.155, 0.68, 0.05, 0.145], [-0.145, 0.70, 0.085, 0.15], [0.03, 0.66, -0.165, 0.145], [-0.05, 0.59, 0.185, 0.125], [0.185, 0.555, -0.115, 0.12], [-0.195, 0.56, -0.085, 0.125], [0.085, 0.89, 0.06, 0.115], [-0.075, 0.87, -0.075, 0.12]], 3)]),
    shape([tronco(3, [[-0.04, 0.0235], [0.44, 0.0165], [0.74, 0.0055]]), fronde([[0, 0.80, 0.02, 0.19], [0.13, 0.65, 0.09, 0.19], [-0.14, 0.64, -0.02, 0.195], [0.05, 0.66, -0.15, 0.17]], 5)])],
  parco: [ // platani e tigli dei parchi: come i platani dei corsi, con meno fronde
    shape([tronco(5), rami(2, 0.40, 0.62, 0.15, 0.6), fronde([[0, 0.80, 0, 0.18], [0.16, 0.67, 0.05, 0.16], [-0.15, 0.69, 0.08, 0.165], [0.03, 0.64, -0.17, 0.16], [-0.05, 0.57, 0.19, 0.14], [0.06, 0.88, 0.05, 0.12]], 3)]),
    shape([tronco(3, [[-0.04, 0.0235], [0.44, 0.0165], [0.74, 0.0055]]), fronde([[0, 0.80, 0.02, 0.19], [0.13, 0.65, 0.09, 0.19], [-0.14, 0.64, -0.02, 0.195], [0.05, 0.66, -0.15, 0.17]], 5)])],
  ripa: [ // salici, pioppi giovani e robinie lungo il fiume: più tronchi bassi, chioma che scende
    shape([tronco(5, [[-0.05, 0.026], [0.2, 0.020], [0.62, 0.007]]), rami(2, 0.16, 0.46, 0.17, 1.1), fronde([[0, 0.79, 0, 0.18], [0.17, 0.60, 0.06, 0.185], [-0.16, 0.62, -0.07, 0.18], [0.03, 0.48, 0.19, 0.175], [-0.03, 0.44, -0.19, 0.17]], 9)]),
    shape([tronco(3, [[-0.05, 0.026], [0.3, 0.017], [0.6, 0.006]]), fronde([[0, 0.76, 0, 0.20], [0.16, 0.52, 0.08, 0.21], [-0.15, 0.50, -0.08, 0.21], [0.02, 0.42, -0.17, 0.18]], 4)])],
  pioppo: [shape([tronco(4, [[-0.04, 0.016], [0.3, 0.012], [0.8, 0.004]]), fronde([[0, 0.34, 0, 0.085, 1.5], [0.015, 0.56, 0.01, 0.095, 1.6], [-0.01, 0.76, -0.01, 0.075, 1.7], [0.05, 0.45, 0.05, 0.06, 1.5], [-0.05, 0.62, 0.04, 0.055, 1.5]], 6)]), shape([tronco(3, [[-0.04, 0.016], [0.3, 0.012], [0.8, 0.004]]), fronde([[0, 0.40, 0, 0.095, 1.8], [0.01, 0.70, 0.01, 0.085, 2]], 8)])],
  bosco: [ // latifoglie fitte del bosco: tronco dritto e alto, chioma stretta sopra la testa
    shape([tronco(5, [[-0.05, 0.0185], [0.4, 0.0135], [0.78, 0.005]]), rami(2, 0.38, 0.6, 0.11, 0.4), fronde([[0, 0.82, 0, 0.15], [0.12, 0.70, 0.05, 0.14], [-0.11, 0.68, 0.08, 0.145], [0.02, 0.62, -0.13, 0.14]], 7)]),
    shape([tronco(3, [[-0.05, 0.0185], [0.45, 0.013], [0.75, 0.005]]), fronde([[0, 0.80, 0.02, 0.165], [0.10, 0.64, 0.07, 0.155], [-0.10, 0.63, -0.05, 0.16]], 2)]),
    shape([trunk(0.5, 0.016, 3), blob(ICO, 0, 0.695, 0, 0.215, 0.275, 0.215, 0.15, 3)])],
  siepe: [shape([blob(ICO, 0, 0.42, 0, 0.62, 0.55, 0.62, 0.16, 8), blob(ICO, 0.42, 0.30, 0.2, 0.42, 0.40, 0.42, 0.16, 3)])],
  palma: [shape([palm()]), shape([palm()]), shape([blob(OCT, 0, 0.86, 0, 0.3, 0.12, 0.3)])],
};
export function plant(m, T, x, y, z, h, wide, rot, leaf, bark) {
  const n = T.V.length, c = Math.cos(rot), s = Math.sin(rot), o = m.nv, w = h * wide, col = [0, 0, 0];
  m.room(n, T.I.length);
  for (let i = 0; i < n; i++) {
    const p = T.V[i], f = p[7] === 2, k = f ? p[6] * 1.27 : p[6], b = p[7] === 1 ? bark : leaf;
    col[0] = Math.min(255, b[0] * k); col[1] = Math.min(255, b[1] * k); col[2] = Math.min(255, b[2] * k);
    m.v(x + (p[0] * c - p[2] * s) * w, y + p[1] * h, z + (p[0] * s + p[2] * c) * w, p[3] * c - p[5] * s, p[4], p[3] * s + p[5] * c, col, f ? FOGLIE : 0);
  }
  for (let i = 0; i < T.I.length; i += 3) m.t(o + T.I[i], o + T.I[i + 1], o + T.I[i + 2]);
}
