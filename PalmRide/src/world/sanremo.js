// La Riviera tra Alassio e Sanremo: gallerie paramassi, terrazze e ulivi, spiagge e scogli, porti, chiese e il faro. Forme semplici e originali, posizioni e misure vere.
import { BOSCHI, CABINA, CALDI, GALLERIE, PONTILI } from '../sanremo.js';
import { hash2, smooth, vnoise } from './noise.js';
import { TELI } from './trame.js';
import { anello, ARCATA, CHIARO, colonna, corpo, falde, fontana, LESENE, mansarda, MATTONI, PIOMBO, profilo, Q, scuro, statua, SU, TETTO, tondo, vano } from './solidi.js';

export const LIGURE = 31; // strato di trame.js: persiane verdi e cornici dipinte
// Intonaci della Riviera: rosa, ocra, giallo, rosso ligure, crema, qualche facciata chiara.
export const INTONACI = [[238, 196, 172], [236, 178, 142], [244, 214, 150], [240, 200, 118], [226, 146, 112], [214, 124, 98], [246, 228, 186], [242, 208, 196], [232, 188, 120], [248, 238, 214], [236, 204, 160], [222, 160, 130]];
export const VERDI_SR = { prato: '#a4a56c', erba: '#97a263', parco: '#7f9a55', bosco: '#55663c', arbusti: '#85905a', giardini: '#9ba26a', abitato: '#b4ae9b', riva: '#b9ad92' };
const ULIVO = [[142, 154, 118], [128, 144, 104], [152, 162, 130], [134, 148, 112]], CORTECCIA = [116, 104, 86], PINO = [[82, 112, 58], [92, 122, 66], [74, 104, 54]], MACCHIA = [[98, 118, 62], [112, 126, 72], [88, 108, 58], [126, 134, 84]];

// Che pianta mettere in un punto senza bosco sulla mappa: ulivi e macchia sui pendii, palme, pini e oleandri nei giardini dei paesi.
export function pianta(v, q, paese, y) {
  if (paese) return v < 0.20 && y < 70 ? ['palma', 7 + 4 * q, 1, [104, 142, 66]] : v < 0.36 ? ['pino', 9 + 5 * q, 1, PINO[Math.floor(q * 2.99)]] : v < 0.43 ? ['cipresso', 8 + 5 * q, 1, [54, 88, 52]] : v < 0.62 ? ['cespuglio', 1.6 + 1.6 * q, 1, q > 0.6 ? [206, 120, 150] : MACCHIA[Math.floor(q * 3.99)]] : null;
  return v < 0.56 ? ['ulivo', 3.6 + 2.0 * q, 1.28, ULIVO[Math.floor(q * 3.99)]] : v < 0.80 ? ['cespuglio', 1.2 + 1.8 * q, 1.1, MACCHIA[Math.floor(q * 3.99)]] : v < 0.94 ? ['pino', 8 + 6 * q, 0.95, PINO[Math.floor(q * 2.99)]] : ['cipresso', 7 + 5 * q, 1, [54, 88, 52]];
}
export const TRONCO = CORTECCIA;

// I capi sono coperti di pini e macchia fino al ciglio, ma la mappa spesso non lo dice: lì il bosco si aggiunge alla maschera, dove non ci sono case, orti o strade. Dà i punti riempiti lungo la strada, da dipingere.
export function rimbosca(mask, M, { C, W, ox, oz, oltre, surf, bagnato, case_ }) {
  const R = W.route; W.boschi ||= (() => { const l = []; for (let i = 0; i < R.n; i += 12) if (BOSCHI.some(([a, b]) => R.O[i] > a && R.O[i] < b)) l.push([R.X[i], R.Z[i], ...verso(R, i)]); return l; })(); const L = W.boschi.filter(([x, z]) => x > ox - 420 && x < ox + C + 420 && z > oz - 420 && z < oz + C + 420); if (!L.length) return;
  const s = (C + 2 * oltre) / M; for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const p = (j * M + i) * 4; if (mask[p] > 90 || mask[p + 2] > 20 || mask[p + 1] > 90 && mask[p + 1] < 170) continue; const x = (i + 0.5) * s - oltre, z = (j + 0.5) * s - oltre, X = x + ox, Z = z + oz; let d = 1e9, v = null; for (const q of L) { const D = (q[0] - X) ** 2 + (q[1] - Z) ** 2; if (D < d) { d = D; v = q; } } if (d > 400 * 400) continue; const mare = d < 75 * 75 && v[2] * (Z - v[1]) - v[3] * (X - v[0]) < 0; // tra la strada e il mare solo macchia rada: la vista resta aperta
    const e = Math.sqrt(d) / 400, n = 0.6 * vnoise(X / 58, Z / 58, 87) + 0.4 * vnoise(X / 17, Z / 17, 88); if (n < (mare ? 0.68 : 0.34 + 0.28 * smooth(0.6, 1, e)) || bagnato && bagnato(x, z) < 14 || case_.some(q => x > q[0] - 9 && x < q[2] + 9 && z > q[1] - 9 && z < q[3] + 9)) continue; mask[p] = 255; mask[p + 1] = mask[p + 2] = 0;
  }
}
// ---- Il suolo: fasce con i muretti a secco sui pendii, sabbia e scogli lungo l'acqua. Un punto dell'immagine ogni due pixel della cella. ----
export function dipingiCosta(tela, { N, C, ox, oz, surf, maskAt, bagnato, dist }) {
  const c = tela('f', N), g = c.ctx, I = g.createImageData(N, N), D = I.data, s = C / N, H = new Float32Array((N + 1) * (N + 1)); let pieno = false;
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) H[j * (N + 1) + i] = surf(i * s, j * s);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const p = j * (N + 1) + i, h = H[p], gx = (H[p + 1] - h) / s, gz = (H[p + N + 1] - h) / s, pend = Math.hypot(gx, gz), x = (i + 0.5) * s, z = (j + 0.5) * s, o = (j * N + i) * 4; let col = null, a = 0;
    const r = bagnato ? bagnato(x, z) : 1e3, onda = vnoise((x + ox) / 9, (z + oz) / 9, 81);
    if (r > 0 && r < 24 && h < 7) { // riva: sabbia dove è piatta, scogli dove il pendio scende in acqua
      const scoglio = smooth(0.16, 0.34, pend + (onda - 0.5) * 0.16), l = 0.86 + 0.24 * hash2(Math.floor((x + ox) / 1.7), Math.floor((z + oz) / 1.7), 82), b = smooth(1, 6, r); a = smooth(24, 13, r + onda * 8);
      col = [0, 1, 2].map(k => { const S = [196, 178, 142][k] * (1 - b) + [226, 209, 170][k] * b, R = [148, 140, 126][k] * l; return S + (R - S) * scoglio; });
    } else if (h > 6 && pend > 0.12 && pend < 1.1) {
      const m = maskAt(x, z), verde = m[0] < 90 && (m[2] < 30 || m[2] > 60 && m[2] < 110) && (m[1] < 90 || m[1] > 170); if (!verde) continue;
      const fasce = smooth(0.36, 0.46, vnoise((x + ox) / 150, (z + oz) / 150, 83) * 0.75 + 0.25 * vnoise((x + ox) / 40, (z + oz) / 40, 84)); if (fasce < 0.05) continue;
      const passo = 2.7, f = h / passo - Math.floor(h / passo), muro = Math.min(0.5, pend * Math.max(0.85, s * 0.8) / passo), sotto = Math.min(0.3, muro * 0.8);
      if (f < muro) { const l = 0.82 + 0.3 * hash2(Math.floor((x + ox) / 1.1), Math.floor((z + oz) / 1.1), 85); col = [170 * l, 160 * l, 140 * l]; a = 0.88 * fasce; } else if (f > 1 - sotto) { col = [92, 96, 62]; a = 0.5 * fasce; } else { const l = 0.95 + 0.1 * onda; col = f > 0.6 ? [176 * l, 172 * l, 112 * l] : [150 * l, 156 * l, 96 * l]; a = 0.38 * fasce; }
    }
    if (col && a > 0.02) { D[o] = col[0]; D[o + 1] = col[1]; D[o + 2] = col[2]; D[o + 3] = 255 * a; pieno = true; }
  }
  if (!pieno) return null; g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(I, 0, 0); return c;
}

// ---- Lungo la strada ----
const verso = (R, i) => { const a = Math.max(0, i - 1), b = Math.min(R.n - 1, i + 1), x = R.X[b] - R.X[a], z = R.Z[b] - R.Z[a], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
export const inGalleria = (R, i, m = 0) => { const s = R.O[i]; return GALLERIE.some(([a, b]) => s > a - m && s < b + m); };
// Gallerie paramassi di Capo Mele: dal campione i al successivo. A destra il muro contro il monte, a sinistra pilastri e parapetto aperti sul mare, sopra la soletta coperta di terra.
const CEM = [196, 190, 178], TERRA = [138, 112, 84], ALTA = 5.5;
export function gallerie(m, R, mine, ox, oz, shade) {
  for (const i of mine) {
    if (i >= R.n - 1) continue; const g = GALLERIE.find(([a, b]) => R.O[i] >= a && R.O[i + 1] <= b); if (!g) continue;
    const A = verso(R, i), B = verso(R, i + 1), w = [(R.W[i] || 6) / 2, (R.W[i + 1] || 6) / 2], P = (o, h, e) => { const [tx, tz] = e ? B : A, j = i + e, d = (o < 0 ? -1 : 1) * w[e] + o; return [R.X[j] - ox - tz * d, R.H[j] + h, R.Z[j] - oz + tx * d]; }, [tx, tz] = A, DX = [-tz, 0, tx], SX = [tz, 0, -tx], F = (o0, h0, o1, h1, n, col, st = 0, uv = null) => Q(m, P(o0, h0, 0), P(o0, h0, 1), P(o1, h1, 1), P(o1, h1, 0), n, col, st, uv), L = i * R.ds / 4, L1 = (i + 1) * R.ds / 4;
    F(0.9, -0.4, 0.9, ALTA, SX, scuro(CEM, 0.80), MATTONI, [L, 0, L1, 0, L1, 1.5, L, 1.5]); // muro a monte
    F(-1.5, -0.4, -1.5, 1.0, DX, scuro(CEM, 0.92)); F(-1.9, -2.6, -1.9, 1.0, SX, CEM); F(-1.9, 1.0, -1.5, 1.0, SU, scuro(CEM, 1.12)); // parapetto
    { const a = P(-1.2, ALTA, 0), b = P(-1.2, ALTA, 1), c = P(0.95, ALTA, 1), d = P(0.95, ALTA, 0); Q(m, a, b, c, d, [0, -1, 0], scuro(CEM, 0.72)); }
    F(-2.0, ALTA - 0.5, -2.0, ALTA + 1.0, SX, scuro(CEM, 1.04)); F(-1.2, ALTA - 0.5, -1.2, ALTA, DX, scuro(CEM, 0.78)); { const a = P(-2.0, ALTA - 0.5, 0), b = P(-2.0, ALTA - 0.5, 1), c = P(-1.2, ALTA - 0.5, 1), d = P(-1.2, ALTA - 0.5, 0); Q(m, a, b, c, d, [0, -1, 0], scuro(CEM, 0.7)); } // trave sul mare
    F(-2.0, ALTA + 1.0, 1.2, ALTA + 1.5, SU, TERRA); F(1.2, ALTA + 1.5, 7, ALTA + 2.9, SU, scuro(TERRA, 0.94)); // terra sopra la soletta, fino al pendio
    if (i % R.k4 === 0) for (const h of [0]) { const p = P(-1.6, h, 0); if (Math.floor(R.O[i] / 5) !== Math.floor(R.O[Math.max(0, i - R.k4)] / 5)) m.box(p[0], p[1] - 0.4, p[2], tx, tz, 0.34, 0.30, ALTA + 0.2, scuro(CEM, 1.02)); }
    for (const [k, e] of [[g[0], 0], [g[1], 1]]) if (e ? R.O[Math.min(R.n - 1, i + 2)] > k : R.O[Math.max(0, i - 1)] < k) { // le due bocche: architrave e spalla
      const n = e ? [tx, 0, tz] : [-tx, 0, -tz]; Q(m, P(-2.0, ALTA - 0.5, e), P(1.3, ALTA - 0.5, e), P(1.3, ALTA + 1.5, e), P(-2.0, ALTA + 1.0, e), n, scuro(CEM, 1.06)); Q(m, P(0.85, -0.5, e), P(2.4, -0.5, e), P(2.4, ALTA + 1.6, e), P(0.85, ALTA + 1.5, e), n, scuro(CEM, 1.0)); Q(m, P(2.4, -0.5, e), P(7, 0.5, e), P(7, ALTA + 2.9, e), P(2.4, ALTA + 1.6, e), n, scuro(CEM, 0.94));
    }
    if (i % (2 * R.k4) === 0) shade.push({ x: R.X[i] - ox, z: R.Z[i] - oz, h: ALTA, r: w[0] + 2.2 });
  }
}
// La cabina telefonica in cima al Poggio, sul lato esterno della curva: vetri e telaio, senza scritte.
export function cabina(m, R, mine, ox, oz, surf) {
  for (const i of mine) { if (!(R.O[i] <= CABINA && R.O[Math.min(R.n - 1, i + 1)] > CABINA)) continue; const [tx, tz] = verso(R, i), o = (R.W[i] || 6) / 2 + 2.1, x = R.X[i] - ox - tz * o, z = R.Z[i] - oz + tx * o, y = Math.max(surf(x, z), R.H[i] - 0.3), T = [186, 44, 40];
    m.box(x, y - 0.4, z, tx, tz, 0.62, 0.62, 0.55, [150, 148, 142]); for (const a of [-0.5, 0.5]) for (const b of [-0.5, 0.5]) m.box(x + tx * a - tz * b, y + 0.15, z + tz * a + tx * b, tx, tz, 0.05, 0.05, 2.15, T); m.box(x, y + 2.3, z, tx, tz, 0.6, 0.6, 0.22, T); m.box(x, y + 0.15, z, tx, tz, 0.47, 0.47, 0.5, [170, 186, 190]); m.box(x - tz * 0.4, y + 1.05, z + tx * 0.4, tx, tz, 0.17, 0.10, 0.62, [70, 74, 80]); for (const h of [0.95, 1.65]) m.box(x, y + h, z, tx, tz, 0.5, 0.5, 0.04, T); }
}

// ---- La gente sui Capi, sulla Cipressa, sul Poggio e in via Roma. Otto numeri a testa, come in viale.js: x, y, z, verso, gesto, seme, colori, metri dalla partenza. ----
export const calca = (R, i) => { const s = R.O[i]; let f = 0; for (const [a, b, max] of CALDI) if (s > a && s < b) f = Math.max(f, max * smooth(a, a + 0.55 * (b - a), s) * smooth(b, b - 40, s)); return f; };
const GESTI = [0, 1, 2, 0, 6, 1, 0, 2, 5, 1, 6, 0], TEMI = [1, 2, 3, 7];
export function folla(m, R, mine, ox, oz, surf, { via, evita, libero, shade }) {
  const out = [], tieni = (x, z) => !evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2] * 0.7), dentro = (i, x, z) => { for (let j = Math.max(0, i - 8 * R.k4); j <= Math.min(R.n - 1, i + 8 * R.k4); j++) if (Math.hypot(R.X[j] - ox - x, R.Z[j] - oz - z) < (R.W[j] || 6) / 2 + 0.32) return true; return false; }; // all'interno di un tornante la strada gira addosso a chi guarda
  for (const i of mine) {
    if (i < 2 || i > R.n - 6 || R.dup[i]) continue; const F = calca(R, i); if (F < 0.02 || !via.mark(i)) continue; const [tx, tz] = verso(R, i), w = (R.W[i] || 6) / 2, arrivo = R.O[i] > CALDI[CALDI.length - 1][0], s0 = i * R.ds;
    for (const e of [-1, 1]) {
      const P = (o, a) => [R.X[i] - ox - tz * e * (w + o) + tx * a, R.Z[i] - oz + tx * e * (w + o) + tz * a], base = R.H[i] + (via.largo(i, e) > 0.8 ? 0.13 : -0.14);
      if (arrivo && F > 0.3) for (let q = 0; q < Math.max(1, Math.round(R.ds / 2)); q++) { // transenne con i teli
        const n = Math.max(1, Math.round(R.ds / 2)), a = P(0.35, (q + 0.03) / n * R.ds), b = P(0.35, (q + 0.97) / n * R.ds); if (!tieni(...a) || !libero(i, ...a) || !libero(i, ...b)) continue; const c = TEMI[Math.floor(hash2(i, q + e * 5, 41) * 4)], v = 1 - (c % 4) / 4, Y = (p, h) => [p[0], R.H[i] + h, p[1]], [sx, dx] = e > 0 ? [b, a] : [a, b], f = [tz * e, 0, -tx * e];
        m.quad(Y(sx, 0.12), Y(dx, 0.12), Y(dx, 0.98), Y(sx, 0.98), f, [250, 250, 250], TELI + (c >> 2), [0.004, v - 0.244, 0.996, v - 0.244, 0.996, v - 0.006, 0.004, v - 0.006]); m.quad(Y(dx, 0.12), Y(sx, 0.12), Y(sx, 0.98), Y(dx, 0.98), f.map(k => -k), [150, 154, 158]); m.box(a[0], R.H[i], a[1], tx, tz, 0.025, 0.02, 1.08, [186, 190, 194]);
      }
      for (let q = 0; q * 0.62 < R.ds; q++) for (const fila of [0, 1]) {
        const k = i * 8 + q, h = hash2(k, e * 3 + fila + 9, 52), gruppo = hash2(Math.floor(k / 26), e + 4, 53); if (h > F * (arrivo ? 0.8 : gruppo < 0.62 ? 0.72 : 0.22) * (fila ? 0.7 : 1)) continue; const c = hash2(k, e + fila * 3 + 5, 54), seme = hash2(k, e + fila * 5 + 8, 55), o = (arrivo ? 0.78 : 0.62) + fila * 0.62 + 0.3 * c, [x, z] = P(o, (q + c * 0.7) * 0.62); if (!tieni(x, z) || dentro(i, x, z) || !libero(i, x, z) || Math.abs(surf(x, z) - R.H[i]) > 0.75) continue;
        const a = 0.35 + 0.5 * (seme * 5 % 1); out.push(x, base, z, Math.atan2(tz * e - tx * a, -tx * e - tz * a), c < 0.16 ? 3 : c < 0.23 ? 4 : GESTI[Math.floor(seme * 12)], seme, 0, s0 + q * 0.62);
      }
    }
  }
  return out.length ? Float32Array.from(out) : null;
}

// ---- Porti: pontili e barche a vela ormeggiate ----
export function porti(m, W, ox, oz, C, dist) {
  if (dist > 700) return; const f = W.frame; W.pontili ||= PONTILI.map(([a, b]) => [f.x(a[0]), f.z(a[1]), f.x(b[0]), f.z(b[1])]);
  for (const [ax, az, bx, bz] of W.pontili) { if (Math.min(ax, bx) > ox + C || Math.max(ax, bx) < ox || Math.min(az, bz) > oz + C || Math.max(az, bz) < oz) continue; const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L, dentro = (x, z) => x >= 0 && z >= 0 && x < C && z < C;
    for (let s = 3; s < L; s += 6) { const x = ax + tx * s - ox, z = az + tz * s - oz; if (dentro(x, z)) m.box(x, -0.5, z, tx, tz, 3.05, 1.0, 1.15, [186, 178, 162]); }
    for (let s = 5, k = 0; s < L - 2; k++) { const q = hash2(Math.round(ax + s), k, 91), l = 7.5 + 6 * q, w = 1.25 + 0.11 * l; for (const e of [-1, 1]) { const h = hash2(k, e + 5, Math.round(L)); if (h > 0.86) continue; const o = e * (1.6 + l / 2), x = ax + tx * s - tz * o - ox, z = az + tz * s + tx * o - oz; if (dentro(x, z)) barca(m, x, z, -tz * e, tx * e, l, w / 2, h, dist); } s += w + 0.7; } }
}
function barca(m, x, z, ux, uz, l, w, q, dist) {
  const P = (u, v, h) => [x + ux * u - uz * v, h, z + uz * u + ux * v], C = q < 0.62 ? [246, 247, 246] : q < 0.76 ? [44, 66, 104] : [232, 226, 210], n = (u, v) => [ux * u - uz * v, 0.15, uz * u + ux * v], a = l / 2, b = a * 0.25;
  for (const s of [-1, 1]) { Q(m, P(-a, s * w * 0.8, -0.1), P(b, s * w * 0.92, -0.1), P(b, s * w, 1.05), P(-a, s * w * 0.86, 0.95), n(0, s), C); Q(m, P(b, s * w * 0.92, -0.1), P(a * 0.96, 0, -0.1), P(a, 0, 1.3), P(b, s * w, 1.05), n(0.5, s), C); } Q(m, P(-a, -w * 0.8, -0.1), P(-a, w * 0.8, -0.1), P(-a, w * 0.86, 0.95), P(-a, -w * 0.86, 0.95), n(-1, 0), C);
  Q(m, P(-a, -w * 0.86, 0.95), P(-a, w * 0.86, 0.95), P(b, w, 1.05), P(b, -w, 1.05), SU, [222, 206, 176]); m.tri(P(b, -w, 1.05), P(b, w, 1.05), P(a, 0, 1.3), [234, 232, 224], 0, true, P(0, 0, 0)); if (dist < 420) corpo(m, P, -a * 0.3, b * 1.1, -w * 0.5, w * 0.5, 0.95, 1.5, [240, 240, 236]);
  if (q < 0.7) { const h = l * 1.18, r = 0.055; for (const [du, dv] of [[1, 0], [0, 1]]) for (const s of [-1, 1]) Q(m, P(du * r * s - dv * r, dv * r * s + du * -r, 1), P(du * r * s + dv * r, dv * r * s + du * r, 1), P(du * r * s + dv * r, dv * r * s + du * r, h), P(du * r * s - dv * r, dv * r * s - du * r, h), n(du * s, dv * s), [206, 210, 212]); if (dist < 420) corpo(m, P, -a * 0.75, 0, -0.09, 0.09, 1.9, 2.15, [60, 92, 146]); }
}

// ---- Luoghi: u verso la facciata, v alla sua destra ----
const GIALLINO = [246, 226, 176], ROSINO = [240, 206, 178], AVORIO = [246, 238, 220], SASSO = [206, 190, 160], VETRO = [66, 78, 88];
const ruota = { t0: 0, t1: 2 * Math.PI }, dritto = { t0: Math.PI / 4, t1: 2.25 * Math.PI };
// Campanile ligure: canna quadrata, cella con gli archi, ottagono e cupolino a maioliche.
function campanile(m, P, c, lato, h, col, maiolica, giro = dritto) {
  const r = lato * 0.707; anello(m, P, c, r, -3, r, h * 0.62, 4, col, giro); anello(m, P, c, r * 1.1, h * 0.62, r * 1.1, h * 0.645, 4, scuro(col, 1.06), giro); anello(m, P, c, r, h * 0.645, r, h * 0.83, 4, col, { ...giro, strato: ARCATA, rip: 4 }); anello(m, P, c, r * 1.14, h * 0.83, r * 1.14, h * 0.855, 4, scuro(col, 1.08), giro); anello(m, P, c, r * 1.14, h * 0.855, 0.05, h * 0.856, 4, scuro(col, 0.96), giro);
  profilo(m, P, c, [[r * 0.72, h * 0.855], [r * 0.72, h * 0.93]], 8, col); const [a, b] = maiolica; anello(m, P, c, r * 0.80, h * 0.93, r * 0.72, h * 0.955, 8, a); anello(m, P, c, r * 0.72, h * 0.955, r * 0.50, h * 0.98, 8, b); anello(m, P, c, r * 0.50, h * 0.98, 0.12, h, 8, a); corpo(m, P, c[0] - 0.06, c[0] + 0.06, c[1] - 0.06, c[1] + 0.06, h, h + 1.8, [90, 86, 80]);
}
// Frontone curvo barocco sopra una facciata: un ventaglio di fette.
// Fianchi e cornicione sotto il tetto: finestre alte sui due lati lunghi.
function fianchi(m, P, u0, u1, v, h0, h1, tetto, col) { corpo(m, P, u0 - 0.5, u1 + 0.1, -v - 0.6, v + 0.6, tetto - 0.5, tetto + 0.04, scuro(col, 1.05)); for (const s of [-1, 1]) for (let u = u0 + 4; u < u1 - 2; u += 5.5) { vano(m, P, s * (v + 0.03), u - 1.05, u + 1.05, h0 - 0.35, h1 + 0.35, s, true, [250, 246, 236]); vano(m, P, s * (v + 0.06), u - 0.7, u + 0.7, h0, h1, s, true, VETRO); } }
function frontone(m, P, u, v, h, alto, col) { const n = 8; for (let i = 0; i < n; i++) { const f = t => [v * Math.cos(t), h + alto * Math.sin(t) ** 0.8], [a, b] = f(Math.PI * i / n), [c, d] = f(Math.PI * (i + 1) / n), o = P(0, 0, 0), q = P(1, 0, 0); Q(m, P(u, a, h), P(u, c, h), P(u, c, d), P(u, a, b), [q[0] - o[0], 0, q[2] - o[2]], col); Q(m, P(u - 0.9, a, b), P(u, a, b), P(u, c, d), P(u - 0.9, c, d), SU, scuro(col, 1.08)); } }
const finestre = (m, P, u, vv, h0, h1, w = 0.7) => { for (const v of vv) { vano(m, P, u + 0.03, v - w - 0.3, v + w + 0.3, h0 - 0.35, h1 + 0.35, 1, false, [250, 246, 236]); vano(m, P, u + 0.06, v - w, v + w, h0, h1, 1, false, VETRO); } };
export const MODELLI_SR = {
  bastione(m, P) { profilo(m, P, [0, 0], [[9.6, -4], [8.6, 7.6]], 20, SASSO, tondo(9, 11)); profilo(m, P, [0, 0], [[9.0, 7.6], [9.0, 8.1], [8.8, 9.2], [8.2, 9.2]], 20, scuro(SASSO, 1.06)); anello(m, P, [0, 0], 8.2, 8.1, 0.05, 8.1, 20, [176, 164, 142]); for (let i = 0; i < 7; i++) { const t = i / 7 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); corpo(m, (u, v, h) => P(c * (8.75 + u) - s * v, s * (8.75 + u) + c * v, h), 0, 0.2, -0.45, 0.45, 5.2, 6.1, [70, 62, 54]); } }, // torrione di Laigueglia
  sanmatteo(m, P) { // Laigueglia: facciata barocca tra due campanili girati di quarantacinque gradi
    corpo(m, P, -36, 0, -10, 10, -4, 15, GIALLINO, { strato: LESENE, modulo: 9 }); fianchi(m, P, -36, 0, 10, 9, 12.4, 15, GIALLINO); falde(m, P, -36.4, 0, -10.6, 10.6, 15, 19.4, TETTO); anello(m, P, [-36, 0], 8, -4, 8, 13, 10, GIALLINO, { t0: Math.PI / 2, t1: 1.5 * Math.PI }); anello(m, P, [-36, 0], 8.4, 13, 0.05, 16.4, 10, TETTO, { t0: Math.PI / 2, t1: 1.5 * Math.PI });
    corpo(m, P, 0, 1.2, -9, 9, -4, 17, AVORIO); corpo(m, P, 1.2, 1.7, -9.4, 9.4, 8.6, 9.4, scuro(AVORIO, 1.05)); corpo(m, P, 0, 1.6, -9.4, 9.4, 16.2, 17, scuro(AVORIO, 1.05)); frontone(m, P, 1.2, 8.4, 17, 5, AVORIO); for (const v of [-8, -4.2, 4.2, 8]) corpo(m, P, 1.2, 1.6, v - 0.5, v + 0.5, 0, 16.2, scuro(AVORIO, 1.07)); vano(m, P, 1.25, -1.7, 1.7, 0, 5.2, 1, false, [104, 70, 46]); finestre(m, P, 1.2, [0], 10.6, 14.4, 1.2); finestre(m, P, 1.2, [-6, 6], 3, 6);
    for (const s of [-1, 1]) campanile(m, P, [-2.6, s * 13.4], 5.4, 33, GIALLINO, [[74, 130, 96], [232, 196, 92]], ruota);
  },
  faromele(m, P, o, lontano) { // casa bianca a tre piani e torre ottagonale con la lanterna
    const B = [246, 244, 238]; corpo(m, P, -7, 7, -9.5, 9.5, -4, 9.6, B, { sopra: [196, 190, 180] }); corpo(m, P, -7.4, 7.4, -9.9, 9.9, 9.4, 10.2, scuro(B, 1.03), { sopra: [200, 194, 184] }); for (const h of [1.2, 4.4, 7.4]) for (const v of [-7, -3.6, 3.6, 7]) { vano(m, P, 7.04, v - 0.95, v + 0.95, h - 0.2, h + 1.9, 1, false, [84, 124, 98]); vano(m, P, 7.07, v - 0.45, v + 0.45, h, h + 1.7, 1, false, VETRO); } vano(m, P, 7.05, -1, 1, 0, 2.8, 1, false, [92, 70, 52]);
    profilo(m, P, [-1, 0], [[4.0, 9.6], [3.7, 19.6], [4.9, 20.2], [4.9, 20.8], [2.4, 20.8]], 8, B); anello(m, P, [-1, 0], 4.8, 20.8, 4.8, 21.8, 12, [206, 210, 212]); profilo(m, P, [-1, 0], [[2.3, 20.8], [2.3, 21.6]], 10, B); profilo(m, P, [-1, 0], [[2.15, 21.6], [2.15, 24.2]], 10, [186, 214, 224]); profilo(m, P, [-1, 0], [[2.6, 24.2], [2.4, 24.7], [0.9, 26], [0.05, 26.6]], 10, [92, 116, 104]); if (!lontano) for (const h of [12, 15.4]) for (const s of [-1, 1]) vano(m, P, 2.62, s * 0.5 - 0.4, s * 0.5 + 0.4, h, h + 1.3, 1, false, VETRO);
  },
  corallini(m, P) { // Cervo, San Giovanni Battista: facciata concava di stucco chiaro, alta sul mare
    corpo(m, P, -36, -2, -9.5, 9.5, -10, 17, GIALLINO, { strato: LESENE, modulo: 9 }); fianchi(m, P, -36, -2, 9.5, 10.6, 14.2, 17, GIALLINO); falde(m, P, -36.4, -2, -10, 10, 17, 21, TETTO); anello(m, P, [-36, 0], 7.6, -10, 7.6, 14, 10, GIALLINO, { t0: Math.PI / 2, t1: 1.5 * Math.PI }); anello(m, P, [-36, 0], 8, 14, 0.05, 17.4, 10, TETTO, { t0: Math.PI / 2, t1: 1.5 * Math.PI });
    const n = 10, F = t => [2.2 * t * t, 11.5 * t], G = (c, h0, h1, e = 0) => { for (let i = 0; i < n; i++) { const [u0, v0] = F(-1 + 2 * i / n), [u1, v1] = F(-1 + 2 * (i + 1) / n), q = P(1, 0, 0), z = P(0, 0, 0); Q(m, P(u0 + e, v0, h0), P(u1 + e, v1, h0), P(u1 + e, v1, h1), P(u0 + e, v0, h1), [q[0] - z[0], 0, q[2] - z[2]], c); if (e) Q(m, P(u0, v0, h1), P(u0 + e, v0, h1), P(u1 + e, v1, h1), P(u1, v1, h1), SU, scuro(c, 1.05)); } }; G(AVORIO, -10, 18.4); G(scuro(AVORIO, 1.07), 9.4, 10.4, 0.6); G(scuro(AVORIO, 1.07), 17.6, 18.4, 0.6); for (const s of [-1, 1]) corpo(m, P, -3, 2.2, s * 11.5 - 0.6, s * 11.5 + 0.6, -10, 18.4, AVORIO);
    frontone(m, P, 0.4, 7.2, 18.4, 6.4, AVORIO); for (const t of [-0.92, -0.5, 0.5, 0.92]) { const [u, v] = F(t); corpo(m, P, u, u + 0.55, v - 0.55, v + 0.55, 0, 17.6, scuro(AVORIO, 1.06)); } vano(m, P, 0.12, -1.6, 1.6, 0, 5, 1, false, [96, 64, 44]); finestre(m, P, 0.1, [0], 11.6, 15.6, 1.4); for (const v of [-6, 6]) finestre(m, P, F(v / 11.5)[0] + 0.4, [v], 3.4, 6.6, 0.8); statua(m, P, 0.6, 0, 24.6, 2.6, AVORIO);
    for (let i = 0; i < 6; i++) anello(m, P, [2, 0], 7.6 - i * 0.8, i ? (i - 6) * 0.3 : -4, 7.6 - i * 0.8, (i - 5) * 0.3, 12, scuro(SASSO, 1.02), { t0: -Math.PI / 2, t1: Math.PI / 2 }); campanile(m, P, [-30, -12.6], 5.6, 36, GIALLINO, [[86, 128, 104], [214, 176, 96]]);
  },
  dante(m, P) { fontana(m, P, 0, 0, 4.1); }, // la fontana di piazza Dante, a Oneglia
  sanmaurizio(m, P, o, lontano) { // Porto Maurizio: la chiesa più grande della Liguria, neoclassica, con il pronao, due campanili e la cupola
    const B = [244, 226, 186]; corpo(m, P, -66, 0, -21, 21, -10, 13, B, { strato: LESENE, modulo: 9, sopra: [176, 164, 146] }); corpo(m, P, -64, -2, -11, 11, 13, 23, B, { strato: LESENE, modulo: 9 }); falde(m, P, -64.4, -2, -11.6, 11.6, 23, 28, [168, 160, 150]); corpo(m, P, -52, -30, -17, 17, 13, 23, B, { sopra: [176, 164, 146] }); anello(m, P, [-66, 0], 10, -10, 10, 20, 12, B, { t0: Math.PI / 2, t1: 1.5 * Math.PI }); anello(m, P, [-66, 0], 10.4, 20, 0.05, 24, 12, [168, 160, 150], { t0: Math.PI / 2, t1: 1.5 * Math.PI });
    corpo(m, P, 0, 9.4, -13.5, 13.5, -4, 0.9, scuro(CHIARO, 0.95)); for (let i = 0; i < 8; i++) colonna(m, P, 8.0, -11.9 + i * 3.4, 0.9, 14.6, 0.92, CHIARO, 8); for (const s of [-1, 1]) colonna(m, P, 3.6, s * 11.9, 0.9, 14.6, 0.92, CHIARO, 8); corpo(m, P, 0, 9.2, -13.4, 13.4, 14.6, 17.2, CHIARO); falde(m, P, 0, 9.6, -13.8, 13.8, 17.2, 21.8, [186, 178, 164]); vano(m, P, 0.05, -2.2, 2.2, 0.9, 8.4, 1, false, [92, 64, 44]); if (!lontano) finestre(m, P, 0, [-8, 8], 4, 8, 0.9);
    for (const s of [-1, 1]) { const c = [-4.6, s * 17], r = 4.6; anello(m, P, c, r, 13, r, 27, 4, B, dritto); anello(m, P, c, r * 1.12, 27, r * 1.12, 28, 4, scuro(B, 1.06), dritto); anello(m, P, c, r * 0.92, 28, r * 0.92, 34.5, 4, B, { ...dritto, strato: ARCATA, rip: 4 }); anello(m, P, c, r * 1.05, 34.5, r * 1.05, 35.3, 4, scuro(B, 1.06), dritto); profilo(m, P, c, [[3.2, 35.3], [2.9, 37.4], [1.6, 39.4], [0.5, 40.2], [0.4, 41.6], [0.05, 42.4]], 10, PIOMBO); }
    const c = [-41, 0]; profilo(m, P, c, [[12.4, 22], [12.4, 27]], 16, B); anello(m, P, c, 11, 27, 11, 34.6, 24, scuro(CHIARO, 1.02), { strato: LESENE, rip: 12 }); profilo(m, P, c, [[11.8, 34.6], [11.8, 35.8]], 24, scuro(CHIARO, 1.04)); const K = []; for (let i = 0; i <= 6; i++) { const a = i / 6 * 1.36; K.push([10.8 * Math.cos(a), 35.8 + 10.6 * Math.sin(a) / Math.sin(1.36)]); } profilo(m, P, c, K, 24, PIOMBO); profilo(m, P, c, [[2.1, 46.2], [2.1, 49.6], [2.5, 49.8], [0.1, 52.4]], 8, CHIARO);
  },
  chiesetta(m, P, o) { // Cipressa: la parrocchiale con il campanile accanto alla strada
    const B = o.colore; corpo(m, P, -17, 0, -7, 7, -6, 11, B); fianchi(m, P, -17, 0, 7, 6.2, 9, 11, B); falde(m, P, -17.4, 0, -7.6, 7.6, 11, 14.8, TETTO); vano(m, P, -17.04, -1, 1, 7.4, 9.4, -1, false, VETRO); corpo(m, P, 0, 0.8, -7.2, 7.2, -4, 12, AVORIO); corpo(m, P, 0, 1.1, -7.5, 7.5, 11.4, 12, scuro(AVORIO, 1.05)); frontone(m, P, 0.8, 6.2, 12, 3.4, AVORIO); for (const v of [-6.5, -3.4, 3.4, 6.5]) corpo(m, P, 0.8, 1.1, v - 0.35, v + 0.35, 0, 11.4, scuro(AVORIO, 1.07)); vano(m, P, 0.85, -1.2, 1.2, 0, 3.8, 1, false, [98, 66, 46]); finestre(m, P, 0.8, [0], 6.6, 9.4, 0.9); campanile(m, P, [-9, -9.4], 4.2, 25, scuro(B, 1.02), [[182, 116, 88], [196, 130, 98]]);
  },
  sacrocuore(m, P) { // Bussana nuova: il santuario con la grande cupola
    const B = [238, 220, 190]; corpo(m, P, -40, 0, -9, 9, -6, 17, B, { strato: LESENE, modulo: 9 }); corpo(m, P, -36, -4, -14, 14, -6, 10, B, { strato: LESENE, modulo: 9, sopra: [178, 126, 98] }); fianchi(m, P, -40, 0, 9, 12, 15, 17, B); falde(m, P, -40.4, 0, -9.6, 9.6, 17, 21, TETTO); corpo(m, P, 0, 1.4, -12, 12, -4, 15, AVORIO); corpo(m, P, 0, 1.4, -8, 8, 15, 21, AVORIO); falde(m, P, 0, 1.5, -8.4, 8.4, 21, 24.6, AVORIO); for (let i = 0; i < 4; i++) colonna(m, P, 2.4, -6 + i * 4, 0, 12.4, 0.62, CHIARO, 7); corpo(m, P, 1.4, 3.2, -7.4, 7.4, 12.4, 14, AVORIO); vano(m, P, 1.45, -1.4, 1.4, 0, 5, 1, false, [96, 64, 44]); finestre(m, P, 1.4, [0], 16.2, 19.6, 1.2);
    const c = [-30, 0]; profilo(m, P, c, [[9.4, 16], [9.4, 20]], 16, B); anello(m, P, c, 8.4, 20, 8.4, 27, 16, AVORIO, { strato: ARCATA, rip: 12 }); profilo(m, P, c, [[9, 27], [9, 27.9], [8.2, 27.9], [7.6, 31.4], [5.6, 34.8], [2.6, 36.8], [1.4, 37.2], [1.4, 39.8], [0.1, 42]], 16, [150, 166, 158]);
  },
  ormond(m, P) { const B = [246, 236, 208]; corpo(m, P, -9, 9, -13, 13, -4, 12.6, B, { strato: LIGURE, modulo: 4.2, piani: 4 }); corpo(m, P, -9.5, 9.5, -13.5, 13.5, 12.2, 13, scuro(B, 1.05)); mansarda(m, P, -9, 9, -13, 13, 13, 17, 3, [98, 134, 116]); corpo(m, P, 9, 13, -6, 6, -3, 4.6, scuro(B, 1.04)); for (const v of [-5, -1.8, 1.8, 5]) colonna(m, P, 12.4, v, 0, 4.4, 0.34, CHIARO, 6); for (let i = 0; i < 4; i++) corpo(m, P, 13, 17 - i, -4.6, 4.6, -3, 0.2 * (i + 1) - 0.6, CHIARO); }, // Villa Ormond, nel suo parco
};
export const INGOMBRI_SR = { bastione: [['e', 0, 0, 10, 10]], sanmatteo: [[-44, 2, -17, 17]], faromele: [[-8, 8, -10, 10]], corallini: [[-44, 10, -16, 13]], dante: [['e', 0, 0, 4.5, 4.5]], sanmaurizio: [[-76, 10, -22, 22]], chiesetta: [[-18, 2, -12, 8]], sacrocuore: [[-41, 4, -15, 15]], ormond: [[-10, 18, -14, 14]] };
