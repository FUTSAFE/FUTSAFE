// I corsi di Torino attorno alla strada del percorso: carreggiate, controviali, banchine alberate, auto in sosta, semafori e la gente ai lati.
// Ogni pezzo si costruisce nella cella in cui cade il suo centro: niente doppioni ai confini, e le ombre arrivano dalla tela giusta.
import { FOLLE, LUOGHI, VIALI } from '../torino.js';
import { F_BRIDGE } from '../route.js';
import { TREES, plant } from './mesher.js';
import { TELI } from './trame.js';
import { clamp, hash2, hex, smooth } from './noise.js';

const FOGLIE = ['#6b9a43', '#5c8c3b', '#78a54a', '#648f3f', '#83ab52'].map(hex), CORTECCIA = [128, 118, 98], FERRO = [92, 98, 103], CEMENTO = [176, 174, 167];
const VERNICI = ['#e9ebec', '#e9ebec', '#dfe2e4', '#f4f5f5', '#a4a9ad', '#8c9196', '#c3c7ca', '#c3c7ca', '#3c4046', '#23262a', '#2b2e33', '#3f5f8c', '#24405f', '#9a2a2c', '#6d7f5c', '#b9a27a'].map(hex), VETRO = [46, 56, 66], GOMMA = [30, 31, 33];
const TENDE = ['#f4f2ea', '#f4f2ea', '#efe9da', '#dfe8ef', '#e9dfe0'].map(hex), MERCE = ['#c93a2e', '#e8a02c', '#5f9a3c', '#d8c23a', '#8a3f7a', '#e06a3a', '#3f7fb0'].map(hex), TEMA = [[0, 1, 2, 3], [4, 5, 4, 0], [6, 7, 6, 1]];

// Dove cade davvero un punto della sezione: le carreggiate parallele stanno alla distanza misurata sulla mappa, le banchine in mezzo si allargano o si stringono.
export function vero(R, i, o) {
  const v = VIALI[R.V[i]], N = v?.nodi[o > 0 ? 0 : 1]; if (!N || !R.U || N.length < 2) return o; const a = Math.abs(o), S = n => (N[n][1] < 0 ? 0 : R.U[i * 3 + N[n][1]]); if (a <= v.w / 2) return o;
  for (let n = 1; n < N.length; n++) if (a <= Math.abs(N[n][0]) + 1e-6) { const p = Math.abs(N[n - 1][0]), q = Math.abs(N[n][0]), f = (a - p) / (q - p || 1); return o + S(n - 1) + (S(n) - S(n - 1)) * f; }
  return o + S(N.length - 1);
}
const FUORI = 7; // fin dove un marciapiede si allunga per arrivare al palazzo
// Una volta per percorso: quanto è larga la fascia piana attorno a ogni punto e quanta gente c'è.
export function prepara(R, frame) {
  const n = R.n, L = R.sx = new Float32Array(n), D = R.dx = new Float32Array(n), P = R.folla = new Float32Array(n), T = R.tinta = new Uint8Array(n), Q = FOLLE.map(([a, b, r, t]) => [frame.x(a), frame.z(b), r, t]);
  for (let i = 0; i < n; i++) {
    const v = R.E[i] && VIALI[R.V[i]], w = (R.W[i] || 6) / 2 + 2; L[i] = v ? 1.5 + FUORI - vero(R, i, v.L) : w; D[i] = v ? 1.5 + FUORI + vero(R, i, v.D) : w; if (!R.V[i]) continue;
    for (const [x, z, r, t] of Q) { const f = smooth(r, r * 0.55, Math.hypot(R.X[i] - x, R.Z[i] - z)); if (f > P[i]) { P[i] = f; T[i] = t; } }
  }
  for (const A of [L, D]) { for (let i = 1; i < n; i++) A[i] = Math.max(A[i], A[i - 1] - R.ds * 0.9); for (let i = n - 2; i >= 0; i--) A[i] = Math.max(A[i], A[i + 1] - R.ds * 0.9); } // ai capi la fascia si stringe piano: niente gradini nel terreno
}

const verso = (R, i) => { const a = Math.max(0, i - 1), b = Math.min(R.n - 1, i + 1), x = R.X[b] - R.X[a], z = R.Z[b] - R.Z[a], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
// Quanto manca a un muro: negativo dentro la casa. p: vertici in fila, x e z.
const alMuro = (p, x, z) => { let c = false, d = 1e9; for (let a = 0, b = p.length - 2; a < p.length; b = a, a += 2) { if ((p[a + 1] > z) !== (p[b + 1] > z) && x < (p[b] - p[a]) * (z - p[a + 1]) / (p[b + 1] - p[a + 1]) + p[a]) c = !c; d = Math.min(d, lontano([p[a], p[a + 1], p[b], p[b + 1]], x, z)); } return c ? -d : d; };
const lontano = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], l = dx * dx + dz * dz || 1, t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / l, 0, 1); return Math.hypot(s[0] + dx * t - x, s[1] + dz * t - z); };

export function corso(R, near, cell, X, Zt, ox, oz, C) {
  const k = R.k4, qui = near.filter(i => R.E[i]); if (!qui.length) return null;
  const px = qui.map(i => R.X[i] - ox), pz = qui.map(i => R.Z[i] - oz), D = qui.map(i => verso(R, i));
  // Il punto del percorso più vicino e la distanza dall'asse: + a destra. Nullo oltre i capi del tratto.
  const lato = (x, z) => { let b = 1e9, j = -1; for (let q = 0; q < qui.length; q++) { const d = (px[q] - x) ** 2 + (pz[q] - z) ** 2; if (d < b) { b = d; j = q; } } const [tx, tz] = D[j], dx = x - px[j], dz = z - pz[j]; return Math.abs(dx * tx + dz * tz) > R.ds * 1.6 ? null : [qui[j], -tz * dx + tx * dz, j]; };
  const dentro = (x, z, m = 0) => { const q = lato(x, z); if (!q) return false; const v = VIALI[R.V[q[0]]]; return q[1] > vero(R, q[0], v.L) - m && q[1] < vero(R, q[0], v.D) + m; };
  // Strade della mappa: quelle che corrono assieme al corso le sostituisce la sezione vera, le altre lo attraversano.
  const croci = [], strade = []; if (cell) for (const o of cell.road) {
    const { g, r } = o; let tieni = [], tutte = true;
    const h = [g[0], g[1]]; for (let p = 0; p + 3 < g.length; p += 2) { const n = Math.max(1, Math.ceil(Math.hypot(X(g[p + 2]) - X(g[p]), Zt(g[p + 3]) - Zt(g[p + 1])) / 14)); for (let e = 1; e <= n; e++) h.push(g[p] + (g[p + 2] - g[p]) * e / n, g[p + 1] + (g[p + 3] - g[p + 1]) * e / n); } // a pezzi corti: un segmento lungo può uscire dal tratto
    for (let p = 0; p + 3 < h.length; p += 2) {
      const ax = X(h[p]), az = Zt(h[p + 1]), bx = X(h[p + 2]), bz = Zt(h[p + 3]), l = Math.hypot(bx - ax, bz - az), q = lato((ax + bx) / 2, (az + bz) / 2), v = q && VIALI[R.V[q[0]]], par = q && l > 0.1 && Math.abs((bx - ax) * D[q[2]][0] + (bz - az) * D[q[2]][1]) / l > 0.82, via = q && par && q[1] > vero(R, q[0], v.L) - 1 && q[1] < vero(R, q[0], v.D) + 1;
      if (via) { tutte = false; if (tieni.length) { strade.push({ g: tieni, r }); tieni = []; } } else if (tieni.length) tieni.push(h[p + 2], h[p + 3]); else tieni.push(h[p], h[p + 1], h[p + 2], h[p + 3]);
      if (!via && !r.tunnel && r.rank >= 2 && l > 0.5 && !par) croci.push([ax, az, bx, bz, r.w / 2, r.rank]);
    }
    if (tieni.length) strade.push(tutte ? o : { g: tieni, r });
  }
  const chiuso = (x, z, m = 0.6) => croci.some(s => Math.min(s[0], s[2]) - 8 < x && Math.max(s[0], s[2]) + 8 > x && Math.min(s[1], s[3]) - 8 < z && Math.max(s[1], s[3]) + 8 > z && lontano(s, x, z) < s[4] + m);
  // Case a ridosso del corso. Chioschi e pensiline che la mappa mette in mezzo alla sezione si tolgono; accanto alle altre si lascia il posto.
  const edifici = []; if (cell) for (const h of cell.house) {
    if (h.gone) continue; const b = [X(h.b[0]), Zt(h.b[1]), X(h.b[2]), Zt(h.b[3])]; let vicina = false; for (let q = 0; q < qui.length && !vicina; q += 4) vicina = px[q] > b[0] - 50 && px[q] < b[2] + 50 && pz[q] > b[1] - 50 && pz[q] < b[3] + 50; if (!vicina) continue;
    const p = h.p[0].map((c, j) => (j % 2 ? Zt(c) : X(c))); let A = 0, cx = 0, cz = 0; for (let j = 0; j + 3 < p.length; j += 2) { const f = p[j] * p[j + 3] - p[j + 2] * p[j + 1]; A += f; cx += (p[j] + p[j + 2]) * f; cz += (p[j + 1] + p[j + 3]) * f; }
    if (A && dentro(cx / A / 3, cz / A / 3, -1.5)) h.gone = true; else edifici.push({ b, p }); // conta il baricentro: una facciata che sporge un po' non basta a togliere il palazzo
  }
  const casa = (x, z, m) => edifici.some(({ b, p }) => x > b[0] - m && x < b[2] + m && z > b[1] - m && z < b[3] + m && alMuro(p, x, z) < m);
  // A: distanza vera dall'asse. P: distanza come nel disegno della sezione.
  const A = (i, o) => { const [tx, tz] = verso(R, i); return [R.X[i] - ox - tz * o, R.Z[i] - oz + tx * o]; }, P = (i, o) => A(i, vero(R, i, o)), mio = (x, z) => x >= 0 && z >= 0 && x < C && z < C;
  // Tratti continui con la stessa sezione, e i passi di circa quattro metri con cui si disegnano.
  const tratti = []; for (const i of qui) { const t = tratti[tratti.length - 1]; if (t && i === t.b + 1 && R.V[i] === t.v) t.b = i; else tratti.push({ a: i, b: i, v: R.V[i] }); }
  for (const t of tratti) { t.passi = []; for (let i = t.a; i <= t.b; i++) if (i % k === 0 || i === t.a || i === t.b) t.passi.push(i); if (R.E[t.b + 1]) t.passi.push(t.b + 1); } // tra due sezioni di seguito non resta uno spiraglio
  // Il marciapiede più esterno arriva alla facciata, se è vicina. Dà la distanza vera del bordo.
  const bordi = new Map(), bordo = (i, e) => {
    const c = i * 2 + (e > 0), h = bordi.get(c); if (h !== undefined) return h; const v = VIALI[R.V[i]], nom = vero(R, i, e > 0 ? v.D : v.L), M = v.strisce.find(s => s[2] === 'M' && s[e > 0 ? 1 : 0] === (e > 0 ? v.D : v.L)); let d = nom;
    if (M && !v.larga) { const da = Math.abs(vero(R, i, M[e > 0 ? 0 : 1])), [tx, tz] = verso(R, i), x = R.X[i] - ox, z = R.Z[i] - oz, nx = -tz * e, nz = tx * e; let b = Math.abs(nom) + FUORI;
      for (const { b: q, p } of edifici) { const m = b + 1; if (Math.min(x, x + nx * m) > q[2] || Math.max(x, x + nx * m) < q[0] || Math.min(z, z + nz * m) > q[3] || Math.max(z, z + nz * m) < q[1]) continue;
        for (let j = 0; j + 3 < p.length; j += 2) { const a0 = (p[j] - x) * tx + (p[j + 1] - z) * tz, a1 = (p[j + 2] - x) * tx + (p[j + 3] - z) * tz; if (a0 > 0 === a1 > 0) continue; const f = a0 / (a0 - a1), l = ((p[j] - x) * nx + (p[j + 1] - z) * nz) * (1 - f) + ((p[j + 2] - x) * nx + (p[j + 3] - z) * nz) * f; if (l > da - 2 && l < b) b = l; } }
      if (b < Math.abs(nom) + FUORI) d = e * Math.max(da + 0.5, b + 0.15); }
    bordi.set(c, d); return d;
  };
  return { R, k, C, ox, oz, tratti, croci, strade, chiuso, casa, dentro, lato, P, A, bordo, mio, D: qui };
}

// ---- Strisce: carreggiate, marciapiedi, aiuole. Aspetti di shaders.js: 6 cordolo, 7 lastre, 64 e oltre i corsi. ----
const SOPRA = { M: 7, B: 65, V: 66, S: 6, G: 68 }, ALTA = { M: 0.14, B: 0.12, V: 0.13, S: 0.17, G: 0.10 };
export function strisce(V, p, n, a, idx) {
  const { R } = V, giro = i => (i * R.ds) % 6045;
  const quadro = (i0, i1, u, h0, h1, k0, k1, nor, x0, x1, w, look) => { // u: distanze vere dei due bordi all'inizio e alla fine; h, k: quote del bordo sinistro e del destro, all'inizio e alla fine
    const q = p.length / 3, d0 = giro(i0); let d1 = giro(i1); if (d1 < d0) d1 = d0 + (i1 - i0) * R.ds;
    for (const [i, o, h, x, d] of [[i0, u[0], h0, x0, d0], [i0, u[1], k0, x1, d0], [i1, u[2], h1, x0, d1], [i1, u[3], k1, x1, d1]]) { const [x_, z_] = V.A(i, o), [tx, tz] = verso(R, i); p.push(x_, R.H[i] + h, z_); n.push(...(nor ? [-tz * nor * 110, 50, tx * nor * 110] : [0, 127, 0]), 0); a.push(x, d, w, look); }
    idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
  };
  for (const t of V.tratti) { const sez = VIALI[t.v]; for (const [o0, o1, tipo] of sez.strisce) {
    const m = (o0 + o1) / 2, w = (o1 - o0) / 2, alta = ALTA[tipo], S = t.passi, libero = S.map(i => !V.chiuso(...V.P(i, m), tipo === 'A' ? 0.4 : 0.9));
    for (let j = 0; j + 1 < S.length; j++) {
      const i0 = S[j], i1 = S[j + 1], A = V.P(i0, m), B = V.P(i1, m); if (!V.mio((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) continue; const su = libero[j] && libero[j + 1];
      const est = tipo === 'M', i9 = R.V[i1] === t.v ? i1 : i0, L = i => (est && o0 === sez.L ? V.bordo(i, -1) : vero(R, i, o0)), D = i => (est && o1 === sez.D ? V.bordo(i, 1) : vero(R, i, o1)), u = [L(i0), D(i0), L(i9), D(i9)], tra = (a, b) => [u[0] + a, u[0] + b, u[2] + a, u[2] + b], fra = (a, b) => [u[1] - a, u[1] - b, u[3] - a, u[3] - b];
      if (tipo === 'A' || tipo === 'U') quadro(i0, i1, u, 0.001, 0.001, 0.001, 0.001, 0, -w, w, w, tipo === 'U' ? 67 : 64 + (su ? 8 : 0));
      else if (tipo === 'F') quadro(i0, i1, u, -0.03, -0.03, -0.03, -0.03, 0, -w, w, w, 70);
      else if (tipo === 'P') { if (su) quadro(i0, i1, u, 0.003, 0.003, 0.003, 0.003, 0, m > 0 ? 0 : 2 * w, m > 0 ? 2 * w : 0, w, w > 1.6 ? 77 : 69); }
      else if (tipo === 'C') { if (su) quadro(i0, i1, u, 0.155, 0.155, 0.155, 0.155, 0, -w, w, w, 13); }
      else if (su) { // rialzata, con il cordolo ai due lati; agli incroci scende a filo
        const f0 = libero[j - 1] === false || (!j && t.a !== i0 - 1 && !R.E[i0 - 1]), f1 = libero[j + 2] === false || (j + 2 === S.length && !R.E[i1 + 1]), a0 = alta * (f0 ? 0.12 : 1), a1 = alta * (f1 ? 0.12 : 1), c = Math.min(0.24, (u[1] - u[0]) * 0.22, (u[3] - u[2]) * 0.22), g = -0.04;
        quadro(i0, i1, tra(0, 0.02), g, g, a0, a1, -1, 0, 0.1, w, 6); quadro(i0, i1, fra(0.02, 0), a0, a1, g, g, 1, 0.1, 0, w, 6);
        if (tipo === 'S') quadro(i0, i1, [u[0] + 0.02, u[1] - 0.02, u[2] + 0.02, u[3] - 0.02], a0, a1, a0, a1, 0, 0, 2 * w, w, 6);
        else { const x = tipo === 'G' ? [c - w, w - c] : [u[0] + c, u[1] - c]; quadro(i0, i1, tra(0.02, c), a0, a1, a0, a1, 0, 0, c, w, 6); quadro(i0, i1, fra(c, 0.02), a0, a1, a0, a1, 0, c, 0, w, 6); quadro(i0, i1, [u[0] + c, u[1] - c, u[2] + c, u[3] - c], a0, a1, a0, a1, 0, ...x, w, SOPRA[tipo]); }
      }
    }
  } }
  // Strisce pedonali prima e dopo ogni incrocio, sulle carreggiate del corso.
  for (const t of V.tratti) for (const [o0, o1, z] of [[-VIALI[t.v].w / 2, VIALI[t.v].w / 2, 1], ...VIALI[t.v].strisce.filter(s => s[2] === 'A' || s[2] === 'U').map(s => [s[0], s[1], 0])]) {
    const m = (o0 + o1) / 2, S = t.passi, libero = S.map(i => !V.chiuso(...V.P(i, m), 0.4));
    for (let j = 0; j + 1 < S.length; j++) if (libero[j] !== libero[j + 1]) {
      const e = libero[j] ? -1 : 1, i = libero[j] ? S[j] : S[j + 1], [x, z_] = V.P(i, m), [tx, tz] = verso(R, i), y = R.H[i] + 0.016; if (!V.mio(x, z_) || !V.croci.some(s => s[5] >= 4 && lontano(s, x, z_) < s[4] + 7)) continue; const G = R.G[i];
      for (let c = o0 + 0.5; c < o1 - 0.6; c += 1) { const q = p.length / 3, [cx, cz] = V.P(i, c); for (const [o, d] of [[0, e * 0.5], [0.5, e * 0.5], [0.5, e * 3], [0, e * 3]]) { p.push(cx - tz * o + tx * d, y + G * d, cz + tx * o + tz * d); n.push(0, 127, 0, 0); a.push(o, d, 4, 22); } e > 0 ? idx.push(q, q + 1, q + 2, q, q + 2, q + 3) : idx.push(q, q + 2, q + 1, q, q + 3, q + 2); }
    }
  }
}

// ---- Arredo ----
function faccia(m, a, b, c, d, v, col, nor = null) { // quadrilatero rivolto verso v
  const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - b[0], wy = d[1] - b[1], wz = d[2] - b[2]; let x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
  if (x * v[0] + y * v[1] + z * v[2] >= 0) m.quad(a, b, c, d, nor || [x, y, z], col); else m.quad(d, c, b, a, nor || [-x, -y, -z], col);
}
// Un'auto di circa quattro metri: muso verso (ux, uz). fine: ruote tonde e fari.
export function auto(m, x, y, z, ux, uz, seme, fine) {
  const col = VERNICI[Math.floor(seme * VERNICI.length)], lungo = 0.94 + 0.16 * ((seme * 7.3) % 1), alto = 0.96 + 0.14 * ((seme * 13.7) % 1), P = (a, b, h) => [x + ux * a * lungo - uz * b, y + h * alto, z + uz * a * lungo + ux * b], avanti = [ux, 0.25, uz], dietro = [-ux, 0.25, -uz], su = [0, 1, 0], tetto = seme % 0.11 < 0.02 ? VETRO : col;
  faccia(m, P(2.02, -0.84, 0.24), P(2.02, 0.84, 0.24), P(1.94, 0.80, 0.74), P(1.94, -0.80, 0.74), avanti, col); faccia(m, P(1.94, -0.80, 0.74), P(1.94, 0.80, 0.74), P(1.0, 0.80, 0.93), P(1.0, -0.80, 0.93), su, col);
  faccia(m, P(1.0, -0.78, 0.93), P(1.0, 0.78, 0.93), P(0.28, 0.63, 1.44), P(0.28, -0.63, 1.44), avanti, VETRO); faccia(m, P(0.28, -0.63, 1.44), P(0.28, 0.63, 1.44), P(-1.32, 0.63, 1.43), P(-1.32, -0.63, 1.43), su, tetto);
  faccia(m, P(-1.32, -0.63, 1.43), P(-1.32, 0.63, 1.43), P(-1.88, 0.78, 0.93), P(-1.88, -0.78, 0.93), dietro, VETRO); faccia(m, P(-1.88, -0.80, 0.93), P(-1.88, 0.80, 0.93), P(-2.0, 0.84, 0.26), P(-2.0, -0.84, 0.26), dietro, col);
  for (const e of [-1, 1]) {
    const f = [-uz * e, 0.1, ux * e]; faccia(m, P(2.02, e * 0.85, 0.22), P(1.0, e * 0.86, 0.93), P(-1.9, e * 0.86, 0.93), P(-2.0, e * 0.85, 0.22), f, col); faccia(m, P(1.0, e * 0.80, 0.93), P(0.28, e * 0.64, 1.43), P(-1.32, e * 0.64, 1.42), P(-1.88, e * 0.80, 0.93), f, VETRO);
    for (const a of [1.24, -1.22]) { const b = e * 0.875; if (!fine) { faccia(m, P(a - 0.3, b, 0), P(a + 0.3, b, 0), P(a + 0.3, b, 0.56), P(a - 0.3, b, 0.56), f, GOMMA); continue; } const g = j => { const t = j / 6 * 2 * Math.PI + 0.52; return P(a + Math.cos(t) * 0.32, b, 0.31 + Math.sin(t) * 0.32); }; faccia(m, g(0), g(1), g(2), g(3), f, GOMMA); faccia(m, g(3), g(4), g(5), g(0), f, GOMMA); faccia(m, P(a - 0.13, b + e * 0.012, 0.18), P(a + 0.13, b + e * 0.012, 0.18), P(a + 0.13, b + e * 0.012, 0.44), P(a - 0.13, b + e * 0.012, 0.44), f, [168, 172, 176]); }
    if (fine) { faccia(m, P(2.012, e * 0.44, 0.56), P(2.012, e * 0.78, 0.56), P(1.985, e * 0.76, 0.70), P(1.985, e * 0.44, 0.70), avanti, [250, 250, 240]); faccia(m, P(-1.985, e * 0.50, 0.62), P(-1.985, e * 0.82, 0.62), P(-1.955, e * 0.80, 0.80), P(-1.955, e * 0.50, 0.80), dietro, [176, 30, 28]); }
  }
}
function bancarella(m, x, y, z, ux, uz, seme) { // tenda bianca a quattro falde e cassette di frutta
  const col = TENDE[Math.floor(seme * TENDE.length)], P = (a, b, h) => [x + ux * a - uz * b, y + h, z + uz * a + ux * b], c = P(0, 0, 3.05);
  for (const [a, b, d, e] of [[-1.6, -1.6, 1.6, -1.6], [1.6, -1.6, 1.6, 1.6], [1.6, 1.6, -1.6, 1.6], [-1.6, 1.6, -1.6, -1.6]]) { const p = P(a, b, 2.35), q = P(d, e, 2.35), v = [(p[0] + q[0]) / 2 - x, 0.3, (p[2] + q[2]) / 2 - z]; m.tri(p, q, c, col); faccia(m, P(a, b, 2.12), P(d, e, 2.12), q, p, v, col.map(k => k * 0.93)); }
  for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]) { const p = P(a, b, 0); m.box(p[0], y, p[2], ux, uz, 0.03, 0.03, 2.3, [190, 194, 198]); }
  const t = P(0, 0, 0); m.box(t[0], y, t[2], ux, uz, 1.15, 0.62, 0.82, [120, 104, 84], [196, 186, 160]); for (let i = 0; i < 4; i++) { const p = P(0.02 * i, -0.8 + i * 0.53, 0); m.box(p[0], y + 0.82, p[2], ux, uz, 0.22, 0.45, 0.13, [150, 118, 80], MERCE[Math.floor(((seme * 31 + i * 0.37) % 1) * MERCE.length)]); }
}

// Alberi, auto, bancarelle, lampioni, muretti, semafori, transenne. surf: quota del terreno, evita: cerchi liberi davanti ai cartelloni.
export function arredo(V, m, shade, evita) {
  const { R, k } = V, largo = (x, z) => !evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2]), alta = (v, o) => { for (const s of v.strisce) if (o > s[0] && o < s[1] && ALTA[s[2]]) return ALTA[s[2]]; return 0; };
  // Posti a passo regolare lungo un tratto, sempre gli stessi da qualunque cella si guardi.
  const passo = (t, o, p, fase, fn) => { for (let j = Math.ceil((t.a * R.ds - fase) / p); j * p + fase <= t.b * R.ds; j++) { const s = j * p + fase, i = Math.round(s / R.ds); if (i < t.a || i > t.b) continue; const f = s - i * R.ds, [tx, tz] = verso(R, i), [x0, z0] = V.P(i, o), x = x0 + tx * f, z = z0 + tz * f; if (V.mio(x, z)) fn(x, z, i, tx, tz, j); } };
  for (const t of V.tratti) {
    const v = VIALI[t.v], ponte = i => R.F[i] & F_BRIDGE;
    for (const [n, [o, p, h, vicino]] of (v.filari || []).entries()) passo(t, o, p, n * 3.1 % p, (x, z, i, tx, tz, j) => {
      const q = hash2(j * 7 + n, t.v * 31 + n, 12); if (ponte(i) || q < 0.035 || V.chiuso(x, z, 1.5) || !largo(x, z) || V.casa(x, z, 1.6)) return; const y = R.H[i] + alta(v, o) - 0.05, H = h * (0.88 + 0.24 * hash2(j, n, 13)), leaf = FOGLIE[Math.floor(q * 977) % FOGLIE.length];
      plant(m, TREES.platano[vicino ? 0 : 1], x, y, z, H, 0.96, q * 6.283, leaf, CORTECCIA);
      for (let e = 0; e < 7; e++) { const a = (e + hash2(j, e + n * 9, 14)) * 2.4, d = Math.sqrt(hash2(j, e + n * 9, 15)) * 0.24 * H, r = H * (0.045 + 0.05 * hash2(j, e + n * 9, 16)); shade.push({ x: x + Math.cos(a) * d, z: z + Math.sin(a) * d, h: H * 0.7, r, macchia: true }); } // sotto una chioma la luce filtra: macchie, non un'ombra piena
      shade.push({ x, z, h: 1.4, r: 0.5 });
    });
    for (const [n, [o, d, pieno]] of (v.auto || []).entries()) passo(t, o, d ? 5.7 : 2.6, 1.3 * n, (x, z, i, tx, tz, j) => {
      const q = hash2(j * 5 + n, t.v * 17 + n, 21); if (ponte(i) || q > pieno || V.chiuso(x, z, 3.2) || !largo(x, z) || V.casa(x, z, 1) || (R.folla[i] > 0.5 && Math.abs(o) < v.w / 2 + 2.6)) return; const s = hash2(j, n + t.v * 9, 22), [ux, uz] = d ? [tx * d, tz * d] : s < 0.5 ? [-tz, tx] : [tz, -tx], g = (s - 0.5) * 0.05; auto(m, x, R.H[i] + alta(v, o), z, ux - uz * g, uz + ux * g, s, Math.abs(o) < 11); shade.push({ x, z, h: 1.2, r: 1.15 });
    });
    for (const [n, o] of (v.banchi || []).entries()) passo(t, o, 4.7, 0.6 * n, (x, z, i, tx, tz, j) => { const q = hash2(j, n, 31); if (q < 0.10 || V.chiuso(x, z, 2.6) || V.casa(x, z, 1.8)) return; bancarella(m, x, R.H[i] + alta(v, o), z, tx, tz, hash2(j, n, 32)); shade.push({ x, z, h: 2.6, r: 1.7 }); });
    for (const [n, [o, p, braccio]] of (v.lampioni || []).entries()) passo(t, o, p, 9 + n * p / 2, (x, z, i, tx, tz) => {
      if (V.chiuso(x, z, 1) || !largo(x, z) || V.casa(x, z, 0.2)) return; const y = R.H[i] + alta(v, o) - 0.1, bx = -tz * braccio, bz = tx * braccio; m.box(x, y, z, tx, tz, 0.075, 0.075, 9.6, FERRO);
      m.box(x + bx * 0.95, y + 9.45, z + bz * 0.95, bx, bz, 0.04, 0.95, 0.07, FERRO); m.box(x + bx * 2, y + 9.38, z + bz * 2, bx, bz, 0.13, 0.38, 0.11, [222, 224, 220], [110, 116, 120]);
    });
    const muro = (i0, i1, o, h0, h1, col, sp = 0.13) => { const a = V.P(i0, o - sp), b = V.P(i1, o - sp), c = V.P(i1, o + sp), d = V.P(i0, o + sp); if (!V.mio((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)) return; const y0 = R.H[i0], y1 = R.H[i1], [tx, tz] = verso(R, i0), dx = [-tz, 0, tx]; faccia(m, [a[0], y0 + h0, a[1]], [b[0], y1 + h0, b[1]], [b[0], y1 + h1, b[1]], [a[0], y0 + h1, a[1]], dx.map(q => -q), col); faccia(m, [d[0], y0 + h0, d[1]], [c[0], y1 + h0, c[1]], [c[0], y1 + h1, c[1]], [d[0], y0 + h1, d[1]], dx, col); faccia(m, [a[0], y0 + h1, a[1]], [b[0], y1 + h1, b[1]], [c[0], y1 + h1, c[1]], [d[0], y0 + h1, d[1]], [0, 1, 0], col.map(q => Math.min(255, q * 1.08))); };
    const S = t.passi; for (let j = 0; j + 1 < S.length; j++) {
      const i0 = S[j], i1 = S[j + 1]; for (const o of v.muri || []) muro(i0, i1, o, -1.2, 1.02, CEMENTO, 0.16);
      for (const [o0, o1, tipo] of v.strisce) if (tipo === 'F') for (const o of [o0 + 0.15, o1 - 0.15]) muro(i0, i1, o, -0.1, 0.92, CEMENTO);
      if (R.folla[i0] > 0.45 && R.folla[i1] > 0.45) for (const e of [-1, 1]) { // transenne con i teli dove la gente si accalca
        const o = e * (v.w / 2 + 0.28), A = V.P(i0, o), B = V.P(i1, o); if (V.chiuso(...A, 0.8) || V.chiuso(...B, 0.8) || !V.mio((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) continue; const T = TEMA[R.tinta[i0]], y0 = R.H[i0], y1 = R.H[i1], [tx, tz] = verso(R, i0), l = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round(l / 2.3)), f = [tz * e, 0, -tx * e];
        for (let q = 0; q < n; q++) { const G = g => [A[0] + (B[0] - A[0]) * g, y0 + (y1 - y0) * g, A[1] + (B[1] - A[1]) * g], a = G((q + 0.03) / n), b = G((q + 0.97) / n), c = T[Math.floor(hash2(i0, q + e * 5, 41) * 4)], Y = (p, h) => [p[0], p[1] + h, p[2]], v = 1 - (c % 4) / 4, [sx, dx] = e > 0 ? [b, a] : [a, b]; m.quad(Y(sx, 0.12), Y(dx, 0.12), Y(dx, 0.98), Y(sx, 0.98), f, [250, 250, 250], TELI + (c >> 2), [0.004, v - 0.244, 0.996, v - 0.244, 0.996, v - 0.006, 0.004, v - 0.006]); faccia(m, Y(a, 0.12), Y(b, 0.12), Y(b, 0.98), Y(a, 0.98), f.map(q => -q), [150, 154, 158]); m.box(a[0], a[1], a[2], tx, tz, 0.025, 0.02, 1.08, [186, 190, 194]); }
      }
    }
  }
  for (const t of V.tratti) { const v = VIALI[t.v]; if (!v.bocca) continue; const S = t.passi; // il muro in fondo alla rampa, dove la strada va sottoterra
    for (const [n, i] of [[0, S[0]], [1, S[S.length - 1]]]) { if (!v.bocca[n] || (n ? R.E[i + 1] && R.V[i + 1] === t.v : R.E[i - 1] && R.V[i - 1] === t.v)) continue; const [tx, tz] = verso(R, i), y = R.H[i], f = n ? -1 : 1; for (const [o0, o1, tipo] of v.strisce) if (tipo === 'F') { const a = V.P(i, o0), b = V.P(i, o1); if (!V.mio((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue; const Q = (p, h, d) => [p[0] + tx * d, y + h, p[1] + tz * d]; faccia(m, Q(a, -0.1, 0), Q(b, -0.1, 0), Q(b, 0.62, 0), Q(a, 0.62, 0), [tx * f, 0, tz * f], [52, 54, 58]); faccia(m, Q(a, 0.62, 0), Q(b, 0.62, 0), Q(b, 1.15, 0), Q(a, 1.15, 0), [tx * f, 0, tz * f], CEMENTO); faccia(m, Q(a, -0.1, -f * 0.4), Q(b, -0.1, -f * 0.4), Q(b, 1.15, -f * 0.4), Q(a, 1.15, -f * 0.4), [-tx * f, 0, -tz * f], CEMENTO); faccia(m, Q(a, 1.15, 0), Q(b, 1.15, 0), Q(b, 1.15, -f * 0.4), Q(a, 1.15, -f * 0.4), [0, 1, 0], CEMENTO); } }
  }
  // Semafori: agli incroci con le strade grandi, sul marciapiede prima dell'incrocio, a destra.
  for (const t of V.tratti) for (let j = 1; j < t.passi.length; j++) {
    const i = t.passi[j - 1], i1 = t.passi[j], v = VIALI[t.v], c = V.P(i1, 0); if (V.chiuso(...V.P(i, 0), 0.4) || !V.chiuso(...c, 0.4) || !V.croci.some(s => s[5] >= 5 && lontano(s, ...c) < s[4] + 6)) continue; const [tx, tz] = verso(R, i);
    for (const e of [-1, 1]) { const [x, z] = V.P(i, e * (v.w / 2 + 0.55)); if (!V.mio(x, z)) continue; const y = R.H[i] + 0.1; m.box(x, y, z, tx, tz, 0.05, 0.05, 3.3, [52, 88, 66]); m.box(x - tx * 0.12, y + 2.35, z - tz * 0.12, tx, tz, 0.15, 0.10, 0.86, [40, 62, 48]); [[2.98, [70, 26, 24]], [2.70, [78, 62, 22]], [2.42, [70, 235, 120]]].forEach(([h, col]) => { const X = -tz, Z = tx, q = 0.09, u = -0.232, P = (a, b) => [x + X * a + tx * u, y + h + b, z + Z * a + tz * u]; faccia(m, P(-q, 0), P(q, 0), P(q, 0.18), P(-q, 0.18), [-tx, 0, -tz], col); }); }
  }
}

// ---- La gente. Otto numeri a testa: x, y, z nella cella, verso, gesto, seme, colori, metri dalla partenza. ----
// Gesti: 0 applaude, 1 braccia al cielo, 2 saluta, 3 regge un cartello, 4 sventola una bandiera, 5 filma, 6 incita col pugno.
const GESTI = [0, 1, 2, 0, 6, 1, 0, 2, 5, 1, 6, 0];
export function persone(V, evita) {
  const { R } = V, out = []; const largo = (x, z) => !evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2]);
  for (const t of V.tratti) {
    const v = VIALI[t.v], alta = o => { for (const s of v.strisce) if (o > s[0] && o < s[1] && ALTA[s[2]]) return ALTA[s[2]]; return 0; };
    const metti = (s, o, gesto, seme, tinta) => { const i = Math.round(s / R.ds); if (i < t.a || i > t.b || Math.abs(vero(R, i, o)) < v.w / 2 + 0.3) return; /* spartitraffico troppo stretto */ const f = s - i * R.ds, [tx, tz] = verso(R, i), [x0, z0] = V.P(i, o), x = x0 + tx * f, z = z0 + tz * f; if (!V.mio(x, z) || V.chiuso(x, z, 1) || !largo(x, z) || V.casa(x, z, 0.35)) return; const e = o > 0 ? 1 : -1, a = 0.35 + 0.5 * (seme * 5 % 1); out.push(x, R.H[i] + alta(o), z, Math.atan2(tz * e - tx * a, -tx * e - tz * a), gesto, seme, tinta, s); };
    const tronco = (s, o) => (v.filari || []).some(([q, p], n) => Math.abs(o - q) < 0.85 && Math.abs(((s - n * 3.1 % p) % p + p * 1.5) % p - p / 2) < 0.85) || (v.lampioni || []).some(([q, p], n) => Math.abs(o - q) < 0.4 && Math.abs(((s - 9 - n * p / 2) % p + p * 1.5) % p - p / 2) < 0.5), bande = v.gente || [], p = 0.62; for (let j = Math.ceil(t.a * R.ds / p); j * p <= t.b * R.ds; j++) {
      const s = j * p, i = Math.min(R.n - 1, Math.round(s / R.ds)), F = R.folla[i], gruppo = hash2(Math.floor(j / 13), t.v, 51);
      for (const [n, [a, b, q]] of bande.entries()) {
        const h = hash2(j, n * 7 + t.v, 52), g2 = hash2(Math.floor(j / 13), n * 5 + t.v, 53), rado = g2 < 0.50 ? 0.40 : g2 < 0.75 ? 0.09 : 0.03; if (h > (F > 0.45 ? (n < 2 ? 0.74 : 0.25) : rado) * q) continue; const r = h * 1e4 % 1, c = hash2(j, n, 54), seme = hash2(j, n + 3, 55);
        const vicina = F > 0.45 ? Math.sign(a) * (v.w / 2 + 0.72 + (j % 2) * 0.62 + r * 0.2) : a + (b - a) * r; if (tronco(s + c * 0.4, vicina)) continue; metti(s + c * 0.4, vicina, c < (F > 0.45 ? 0.15 : 0.24) ? 3 : c < (F > 0.45 ? 0.21 : 0.29) ? 4 : GESTI[Math.floor(seme * 12)], seme, R.tinta[i]);
      }
    }
  }
  return out.length ? Float32Array.from(out) : null;
}

// ---- Luoghi ----
export function luoghi(m, W, ox, oz, C, surf, cell, X, Zt) {
  for (const o of LUOGHI) {
    const x = W.frame.x(o.lon) - ox, z = W.frame.z(o.lat) - oz; if (x < -140 || z < -140 || x > C + 140 || z > C + 140) continue; const raggio = o.tipo === 'chiesa' ? 26 : o.tipo === 'arena' ? 60 : o.r;
    if (cell) for (const h of cell.house) if (Math.hypot(X((h.b[0] + h.b[2]) / 2) - x, Zt((h.b[1] + h.b[3]) / 2) - z) < raggio) h.gone = true; if (x < 0 || z < 0 || x >= C || z >= C) continue; const y = surf(x, z); (o.tipo === 'arena' ? arena : o.tipo === 'chiesa' ? chiesa : palazzetto)(m, x, y, z, o);
  }
}
function arena(m, x, y, z) { // un parallelepipedo d'acciaio, 185 per 100 metri
  const a = 37.6 * Math.PI / 180, ux = Math.sin(a), uz = -Math.cos(a), P = (u, v, h) => [x + ux * u - uz * v, y + h, z + uz * u + ux * v], A = 94, B = 50, H = 15, S = 12;
  for (const [u0, v0, u1, v1] of [[-A, -B, A, -B], [A, -B, A, B], [A, B, -A, B], [-A, B, -A, -B]]) { const p = P(u0, v0, 0), q = P(u1, v1, 0), l = Math.hypot(q[0] - p[0], q[2] - p[2]), n = [(q[2] - p[2]) / l, 0, -(q[0] - p[0]) / l], f = n[0] * ((p[0] + q[0]) / 2 - x) + n[2] * ((p[2] + q[2]) / 2 - z) > 0 ? n : n.map(w => -w), k = Math.round(l / 6), T = (e, h) => [p[0] + (q[0] - p[0]) * e, y + h, p[2] + (q[2] - p[2]) * e], g = f === n; for (const [h0, h1, c, st] of [[-2, 3.4, [62, 74, 84], 4], [3.4, H, [206, 212, 216], S]]) { const r = [T(0, h0), T(1, h0), T(1, h1), T(0, h1)]; g ? m.quad(r[1], r[0], r[3], r[2], f, c, st, [k, 0, 0, 0, 0, 2, k, 2]) : m.quad(...r, f, c, st, [0, 0, k, 0, k, 2, 0, 2]); } }
  faccia(m, P(-A, -B, H), P(A, -B, H), P(A, B, H), P(-A, B, H), [0, 1, 0], [176, 182, 186]);
}
function palazzetto(m, x, y, z, o) { // cupola bassa a spicchi chiari e scuri
  const n = 32, r = o.r, sez = [[r, 0], [r, 7], [r * 1.02, 8.6], [r * 0.72, 14.5], [r * 0.38, 18], [0.5, 19.4]]; for (let j = 0; j < n; j++) for (let i = 0; i + 1 < sez.length; i++) { const Q = (t, [q, h]) => [x + Math.cos(t) * q, y + h, z + Math.sin(t) * q], t0 = j / n * 2 * Math.PI, t1 = (j + 1) / n * 2 * Math.PI, c = i === 0 ? [96, 112, 124] : i === 1 ? [214, 212, 204] : j % 2 ? [232, 231, 226] : [196, 198, 198], tm = (t0 + t1) / 2; faccia(m, Q(t0, sez[i]), Q(t1, sez[i]), Q(t1, sez[i + 1]), Q(t0, sez[i + 1]), [Math.cos(tm), i ? 0.8 : 0, Math.sin(tm)], c); }
}
function chiesa(m, x, y, z) { // mattoni, tetti chiari e il campanile in mezzo alla facciata, rivolta alla piazza
  const a = -24 * Math.PI / 180, ux = Math.sin(a), uz = -Math.cos(a), P = (u, v, h) => [x + ux * u - uz * v, y + h, z + uz * u + ux * v], MATTONE = [172, 112, 88], PIETRA = [222, 208, 186], TETTO = [168, 158, 142], BUIO = [58, 46, 42];
  const corpo = (u0, u1, v0, v1, h, col, giu = -1) => { const c = [(u0 + u1) / 2, (v0 + v1) / 2]; for (const [p, q] of [[[u0, v0], [u1, v0]], [[u1, v0], [u1, v1]], [[u1, v1], [u0, v1]], [[u0, v1], [u0, v0]]]) { const w = P((p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 0); faccia(m, P(...p, giu), P(...q, giu), P(...q, h), P(...p, h), [w[0] - x, 0, w[2] - z], col); } };
  const falde = (u0, u1, v0, v1, h, c) => { const vm = (v0 + v1) / 2; faccia(m, P(u0, v0, h), P(u1, v0, h), P(u1, vm, c), P(u0, vm, c), [uz * 0.4, 1, -ux * 0.4], TETTO); faccia(m, P(u0, v1, h), P(u1, v1, h), P(u1, vm, c), P(u0, vm, c), [-uz * 0.4, 1, ux * 0.4], TETTO); for (const u of [u0, u1]) m.tri(P(u, v0, h), P(u, v1, h), P(u, vm, c), MATTONE, 0, false, P((u0 + u1) / 2, vm, h)); };
  corpo(-17, 17, -11.5, 11.5, 9, MATTONE); falde(-17, 17, -12, 12, 9, 12.5); corpo(-20, 17, -6, 6, 16, MATTONE); falde(-20.2, 17.2, -6.5, 6.5, 16, 20.5); corpo(-9, 1, -13.5, 13.5, 13, MATTONE); falde(-9.2, 1.2, -14, 14, 13, 13.6);
  corpo(15, 21, -3, 3, 38, MATTONE); corpo(14.8, 21.2, -3.2, 3.2, 1.4, PIETRA); for (const h of [15, 27, 37.4]) corpo(14.75, 21.25, -3.25, 3.25, h + 0.7, PIETRA, h); corpo(20.9, 21.08, -1.3, 1.3, 5.2, BUIO); for (const h of [30]) { corpo(14.95, 21.05, -0.8, 0.8, h + 5.5, BUIO, h); corpo(17.2, 18.8, -3.05, 3.05, h + 5.5, BUIO, h); }
  for (const [p, r] of [[[15, -3], [21, -3]], [[21, -3], [21, 3]], [[21, 3], [15, 3]], [[15, 3], [15, -3]]]) m.tri(P(...p, 38.1), P(...r, 38.1), P(18, 0, 49), TETTO, 0, false, P(18, 0, 38));
}
