// La collina e le rive attorno ai percorsi di Torino: bosco fitto con gli alberi veri a filo strada e la chioma continua dietro, muri di sostegno, guardrail, staccionate e muro di riva.
import { plant, TREES } from './mesher.js';
import { MATTONI, Q, scuro, SU } from './solidi.js';
import { clamp, hash2, smooth, vnoise } from './noise.js';

const FOGLIA = 21, VERDI = [[84, 116, 54], [104, 134, 64], [92, 126, 58], [118, 140, 72], [76, 108, 52]], CORTECCIA = [112, 98, 82], SASSO = [176, 168, 152], FERRO = [176, 182, 186], RINGHIERA = [74, 92, 82];
const verso = (R, i) => { const a = Math.max(0, i - 1), b = Math.min(R.n - 1, i + 1), x = R.X[b] - R.X[a], z = R.Z[b] - R.Z[a], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };

// Lungo le strade la mappa lascia un vuoto tra il ciglio e il bosco: se il bosco è a due passi, arriva fino alla strada. Corregge la maschera e dà i punti riempiti, da dipingere.
export function avvicina(mask, M, C, R, near, ox, oz, oltre) {
  const out = [], s = M / (C + 2 * oltre), leggi = (x, z) => { const i = Math.floor((x + oltre) * s), j = Math.floor((z + oltre) * s); return i < 0 || j < 0 || i >= M || j >= M ? -1 : (j * M + i) * 4; };
  for (const i of near) { if (R.F[i]) continue; const w = (R.W[i] || 6) / 2, [tx, tz] = verso(R, i), x = R.X[i] - ox, z = R.Z[i] - oz;
    for (const l of [-1, 1]) { let fin = 0; for (let d = 2; d < 30; d += 1.8) { const p = leggi(x - tz * l * (w + d), z + tx * l * (w + d)); if (p < 0) continue; if (mask[p] > 200) { fin = d; break; } if (d > 3.4 && mask[p + 2] > 100) break; }
      for (let d = 1.7; d < fin; d += 1.5) for (const a of [-1.4, 0, 1.4]) { const X = x - tz * l * (w + d) + tx * a, Z = z + tx * l * (w + d) + tz * a, p = leggi(X, Z); if (p >= 0 && mask[p + 2] < 200) { mask[p] = 255; mask[p + 1] = mask[p + 2] = 0; if (!a) out.push(X, Z); } } } }
  return out;
}
// La chioma: una coperta di foglie sopra il bosco. Un vertice sì e uno no è la cima di una pianta, gli altri sono i vuoti scuri tra una e l'altra; ai margini scende fino a terra.
export function chioma(m, { C, ox, oz, dist, surf, maskAt, roadDist, evita, collina, tinta = null, quota = -1e9 }) {
  const n = dist < 40 ? 46 : dist < 170 ? 28 : dist < 400 ? 16 : 10, s = C / n, N = n + 1, H = new Float32Array(N * N), Y = new Float32Array(N * N), K = new Float32Array(N * N), XX = new Float32Array(N * N), ZZ = new Float32Array(N * N), idx = new Int32Array(N * N).fill(-1), e = Math.max(2.4, s * 0.45), fitta = dist < 170, macchie = collina && dist >= 40; let c_ = 0; // ville e giardini: alberi a macchie, tra una casa e l'altra
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const p = j * N + i, cima = (i + j) % 2 === 0, dentro = i && j && i < n && j < n && fitta ? 0.34 * s : 0, x = i * s + dentro * (hash2(i * 3 + ox, j * 7 + oz, 36) * 2 - 1), z = j * s + dentro * (hash2(i * 5 + ox, j * 3 + oz, 37) * 2 - 1); XX[p] = x; ZZ[p] = z; Y[p] = surf(x, z);
    let c = 0, verde = 0; for (const [a, b] of [[0, 0], [e, 0], [-e, 0], [0, e], [0, -e]]) { const q = maskAt(x + a, z + b); if (q[0] > 200) c += 0.2; else if (macchie && Y[p] > quota && q[0] < 90 && q[2] < 20 && (q[1] < 10 || q[1] > 170)) { c += 0.2; verde += 0.2; } } if (c < 0.3 || (verde > 0.5 && vnoise((x + ox) / 23, (z + oz) / 23, 38) < 0.47)) continue;
    let k = smooth(0.25, 0.85, c); const rd = dist < 40 ? roadDist(x, z) : 99; k *= smooth(7.5, 10, rd); if (evita.some(q => (q[0] - x) ** 2 + (q[1] - z) ** 2 < q[2] * 1.2)) k = 0; if (k < 0.06) continue;
    const X = Math.round(x + ox), Z = Math.round(z + oz); K[p] = k; H[p] = k * (0.42 + 0.58 * smooth(9, 19, rd)) * ((verde > 0.5 ? 8 : 11) + 4 * vnoise(X / 46, Z / 46, 31) + (fitta ? (cima ? 2.6 * hash2(X, Z, 32) : -3.4 - 2 * hash2(X, Z, 33)) : 3.2 * (hash2(X, Z, 32) - 0.5))); c_++;
  }
  if (!c_) return; for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) { const p = j * N + i; if (!H[p]) continue; let q = 0; for (const o of [-N - 1, -N, 1 - N, -1, 1, N - 1, N, N + 1]) if (K[p + o] > 0.2) q++; if (q < 4) H[p] *= 0.25; } // niente tende isolate
  const T = (i, j) => { const p = clamp(j, 0, n) * N + clamp(i, 0, n); return Y[p] + H[p]; };
  const V = (i, j) => { const p = j * N + i; if (idx[p] >= 0) return idx[p]; const gx = (T(i - 1, j) - T(i + 1, j)) / (2 * s), gz = (T(i, j - 1) - T(i, j + 1)) / (2 * s), l = Math.hypot(gx, 1.2, gz), X = XX[p] + ox, Z = ZZ[p] + oz, a = VERDI[Math.floor(hash2(Math.round(X), Math.round(Z), 34) * 4.99)], q = VERDI[Math.floor(vnoise(X / 34, Z / 34, 35) * 4.99)], luce = !fitta ? 1.02 : (i + j) % 2 ? 0.60 : 1.24, u = luce * (0.5 + 0.5 * smooth(0.1, 0.75, K[p])) * 1.16; m.room(1, 0); return (idx[p] = m.v(XX[p], H[p] > 0.4 ? Y[p] + H[p] : Y[p] - 0.6, ZZ[p], gx / l, 1.2 / l, gz / l, [0, 1, 2].map(k => Math.min(255, (a[k] * 0.55 + q[k] * 0.45) * u * (tinta ? tinta[k] : 1))), FOGLIA)); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = j * N + i; if (Math.max(H[p], H[p + 1], H[p + N], H[p + N + 1]) < 0.5) continue; const a = V(i, j), b = V(i + 1, j), c = V(i, j + 1), d = V(i + 1, j + 1); m.room(0, 6); if ((i + j) % 2) { m.t(a, c, b); m.t(b, c, d); } else { m.t(a, c, d); m.t(a, d, b); } } // la diagonale parte sempre dalla cima
}
// Gli alberi del bosco a filo strada: tronchi, chiome e sottobosco nella fascia tra il ciglio e la coperta di foglie.
export function margine(m, W, { C, ox, oz, cx, cy, surf, maskAt, roadDist, evita, shade, libero }) {
  const g = 4.3, n = Math.round(C / g), k = W.detail > 1 ? 1.2 : 1;
  const F = 6; for (let j = -F; j < n + F; j++) for (let i = -F; i < n + F; i++) {
    const I = cx * n + i, J = cy * n + j, h0 = hash2(I, J, 41), h1 = hash2(I, J, 42), h2 = hash2(I, J, 43), h3 = hash2(I, J, 44), x = (i + 0.12 + 0.76 * h0) * C / n, z = (j + 0.12 + 0.76 * h1) * C / n, fuori = i < 0 || j < 0 || i >= n || j >= n, rd = roadDist(x, z); if (rd < 1.4 || rd > 13) continue; // le piante appena oltre il confine danno solo l'ombra
    if (maskAt(x, z)[0] < 200 || evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2]) || !libero(x, z)) continue; if (fuori) { if (rd > 2.9 && h2 <= 0.7) { const h = 11 + 6 * h3; shade.push({ x, z, h, r: h * 0.2 }); } continue; } const y = surf(x, z), col = VERDI[Math.floor(h3 * 4.99)].map(v => Math.min(255, v * (1.02 + 0.16 * h2)));
    if (rd < 2.9 || h2 > 0.74) { if (h2 > 0.36 && rd < 11) { const h = 1 + 1.5 * h3; plant(m, TREES.siepe[0], x, y - 0.1, z, h, 0.95, h0 * 6.28, col, CORTECCIA); } continue; } // felci e cespugli
    if (h2 > 0.70 * k) continue; if (W.route.costa && h1 < 0.72) { const h = 7 + 5 * h3; plant(m, TREES.pino[rd < 9 ? 0 : 1], x, y - 0.2, z, h, 1.02 + 0.3 * h0, h0 * 6.28, [72 + 18 * h3, 100 + 16 * h2, 54], [120, 98, 80]); shade.push({ x, z, h, r: h * 0.28 }); continue; } const riga = rd < 4 ? 0 : rd < 6.4 ? 1 : 2, h = 11 + 6 * h3; plant(m, TREES.bosco[riga], x, y - 0.2, z, h, 0.98 + 0.34 * h1, h0 * 6.28, col, CORTECCIA.map(v => v * (0.86 + 0.3 * h1))); shade.push({ x, z, h, r: h * 0.2 });
  }
}

// Un tratto di muro o di barriera tra il campione i e il successivo, a distanza o dal centro della strada: P(o, dy) dà i due capi.
const capi = (R, i, ox, oz) => { const A = verso(R, i), B = verso(R, i + 1), a = [R.X[i] - ox, R.Z[i] - oz], b = [R.X[i + 1] - ox, R.Z[i + 1] - oz]; return (o, dy, e) => (e ? [b[0] - B[1] * o, R.H[i + 1] + dy, b[1] + B[0] * o] : [a[0] - A[1] * o, R.H[i] + dy, a[1] + A[0] * o]); };
// Bordi della strada in collina e lungo il fiume. bagnato(x, z): metri dall'acqua; maskAt dice dove c'è bosco, prato o niente (ville e giardini).
export function bordi(m, W, R, mine, ox, oz, surf, via, bagnato, collina, maskAt, C, evita, costa = null) {
  const k = R.k4, da = costa ? 0 : R.torino === 'maddalena' ? 640 : 90, eliminati = new Map(), km = i => (R.O ? R.O[i] : i * R.ds), caso = (i, s, passo, seme) => hash2(Math.floor(km(i) / passo), s + 2, seme), libero = new Map();
  const giardino = (i, s) => { const c = i * 2 + (s > 0 ? 1 : 0); let v = libero.get(c); if (v !== undefined) return v; const w = (R.W[i] || 6) / 2, [tx, tz] = verso(R, i), q = [4, 9].map(o => maskAt(R.X[i] - ox - tz * s * (w + o), R.Z[i] - oz + tx * s * (w + o))); v = km(i) > da && via.mark(i) && via.largo(i, s) < 0.5 && R.H[i] - surf(R.X[i] - ox - tz * s * (w + 5), R.Z[i] - oz + tx * s * (w + 5)) < 1.8 && q.every(a => a[0] < 90 && (a[1] < 20 || a[1] > 170) && a[2] < 200) && !evita.some(e => (e[0] - R.X[i] + ox) ** 2 + (e[1] - R.Z[i] + oz) ** 2 < e[2]) ? 1 : 0; libero.set(c, v); return v; };
  const tratto = (i, s) => { const c = i * 2 + (s > 0 ? 1 : 0); let v = eliminati.get(c); if (v !== undefined) return v; v = 1; for (const d of [-1, 1]) for (let j = 1; j < 5 && i + d * j >= 0 && i + d * j < R.n && giardino(i + d * j, s); j++) v++; eliminati.set(c, v); return v; };
  for (const i of mine) {
    if (i >= R.n - 1 || R.dup[i] || R.F[i] || R.F[i + 1] || costa?.salta(i)) continue; const w = (R.W[i] || 6) / 2, w1 = (R.W[i + 1] || 6) / 2, [tx, tz] = verso(R, i), at = capi(R, i, ox, oz), x0 = R.X[i] - ox, z0 = R.Z[i] - oz, y0 = R.H[i];
    for (const s of [-1, 1]) {
      const pt = o => [x0 - tz * s * o, z0 + tx * s * o], N = [-tz * s, 0, tx * s], M = [tz * s, 0, -tx * s], L = i * R.ds, L1 = (i + 1) * R.ds, P = (d, h, e) => at(s * ((e ? w1 : w) + d), h, e), F = (d0, h0, d1, h1, n, col, st = 0, uv = null) => Q(m, P(d0, h0, 0), P(d0, h0, 1), P(d1, h1, 1), P(d1, h1, 0), n, col, st, uv), muro = (o, h0, h1, col, spess = 0.42, st = MATTONI) => { F(o, h0, o, h1, M, col, st, st ? [L / 3, h0 / 3, L1 / 3, h0 / 3, L1 / 3, h1 / 3, L / 3, h1 / 3] : null); F(o - 0.05, h1, o + spess, h1, SU, scuro(col, 1.1)); F(o + spess, h0, o + spess, h1, N, scuro(col, 0.92)); };
      if (bagnato && [1.6, 3, 4.6, 6.4].some(d => bagnato(...pt(w + d)) < 0.5)) { // riva: cordolo di pietra, muro fino all'acqua e ringhiera verde
        const giu = (W.po ? W.po.livello(x0 + ox, z0 + oz)[0] : 0) - y0 - 0.6; F(-0.05, -0.05, 2.05, -0.05, SU, [172, 164, 146]); F(2.05, giu, 2.05, 0.1, N, SASSO, MATTONI, [L / 4, 0, L1 / 4, 0, L1 / 4, -giu / 4, L / 4, -giu / 4]); F(1.6, 0.1, 2.12, 0.1, SU, [206, 198, 182]); F(1.6, -0.1, 1.6, 0.1, M, [196, 188, 172]);
        for (const [h, t] of [[1.02, 0.07], [0.56, 0.05]]) for (const [d, n] of [[1.84, M], [1.88, N]]) F(d, h, d, h + t, n, RINGHIERA); if (i % k === 0) { const q = at(s * (w + 1.86), 0, 0); m.box(q[0], q[1] + 0.05, q[2], tx, tz, 0.035, 0.035, 1.04, RINGHIERA); } continue;
      }
      if (!collina || !via.mark(i) || !via.mark(i + 1)) continue; const [ax, az] = pt(w + 6.5), su = surf(ax, az) - y0, [bx, bz] = pt(w + 5), giu = y0 - surf(bx, bz), villa = (!costa || s > 0 && costa.town > 7 && costa.town < 34 && R.T[i] !== 1 && su > -0.4) && giardino(i, s) && giardino(Math.min(R.n - 1, i + 1), s) && tratto(i, s) > 4;
      if (villa) { // ville della collina: muri intonacati, siepi, cancellate
        const passo = 27, t = caso(i, s, passo, 61), q = km(i) % passo, tinta = [[226, 206, 168], [214, 190, 150], [205, 196, 178], [190, 178, 158], [222, 196, 158]][Math.floor(caso(i, s, passo, 62) * 4.99)], base = Math.max(-0.4, Math.min(0, su * 0.1)), alto = (costa ? 0.9 : 1.5) + 0.8 * caso(i, s, passo, 63);
        if (q > 11 && q < 11 + R.ds + 0.01 && t < 0.78) { for (const e of [0, 1]) { const c = at(s * ((e ? w1 : w) + 1.5), 0, e); m.box(c[0], c[1] - 0.3, c[2], tx, tz, 0.26, 0.26, alto + 0.85, scuro(tinta, 1.04)); m.box(c[0], c[1] + alto + 0.55, c[2], tx, tz, 0.34, 0.34, 0.12, [206, 198, 184]); } const FERRI = [52, 66, 58]; for (const [h0, h1] of [[0.12, 0.2], [1.0, 1.06], [alto + 0.1, alto + 0.18]]) for (const n of [M, N]) F(1.5, h0, 1.5, h1, n, FERRI); for (let e = 1; e < 14; e++) { const f = e / 14, a = P(1.5, 0, 0), b = P(1.5, 0, 1); m.box(a[0] + (b[0] - a[0]) * f, y0 + 0.1, a[2] + (b[2] - a[2]) * f, tx, tz, 0.018, 0.018, alto + 0.25, FERRI); } } // il cancello
        else if (t < 0.42 || su > 1.8) muro(1.3, -0.5, costa && t < 0.2 ? alto * 0.66 : alto, scuro(tinta, 0.94 + 0.1 * caso(i, s, passo, 64)), 0.34, t < 0.2 ? 0 : MATTONI);
        else if (t < 0.78) { const h = 1.45 + 0.6 * caso(i, s, passo, 65), g = VERDI[Math.floor(caso(i, s, passo, 66) * 4.99)], v = 0.12 * Math.sin(L * 1.9), v1 = 0.12 * Math.sin(L1 * 1.9); Q(m, P(1.2, -0.4, 0), P(1.2, -0.4, 1), P(1.32 + v1, h + v1, 1), P(1.32 + v, h + v, 0), M, scuro(g, 0.98), FOGLIA); Q(m, P(1.32 + v, h + v, 0), P(1.32 + v1, h + v1, 1), P(2.2, h, 1), P(2.2, h, 0), SU, scuro(g, 1.22), FOGLIA); Q(m, P(2.3, -0.4, 0), P(2.3, -0.4, 1), P(2.2, h, 1), P(2.2, h, 0), N, scuro(g, 0.8), FOGLIA); }
        else if (t < 0.95) { muro(1.3, -0.4, 0.55, tinta, 0.3); for (const [h0, h1] of [[0.78, 0.83], [1.52, 1.58]]) for (const n of [M, N]) F(1.45, h0, 1.45, h1, n, RINGHIERA); for (let e = 0; e < 8; e++) { const f = (e + 0.5) / 8, a = P(1.45, 0, 0), b = P(1.45, 0, 1); m.box(a[0] + (b[0] - a[0]) * f, y0 + 0.5, a[2] + (b[2] - a[2]) * f, tx, tz, 0.014, 0.014, 1.12, RINGHIERA); } }
        continue;
      }
      if (su > 1.2 && caso(i, s, 34, 51) < (costa ? 0.74 : 0.66)) muro(0.95, -0.35, 0.9 + 1.15 * caso(i, s, 34, 52), scuro(costa ? [206, 203, 194] : [186, 172, 150], 0.9 + 0.2 * caso(i, s, 34, 53))); // muro di sostegno
      else if (giu > 0.95) {
        if (caso(i, s, costa ? 90 : 58, 54) < (costa ? 0.55 : 0.30)) muro(0.7, -0.3, costa ? 0.86 : 0.72, costa ? [226, 222, 210] : [188, 180, 164], 0.36); // parapetto di pietra
        else { for (const [d0, h0, d1, h1, c] of [[0.66, 0.44, 0.60, 0.50, 0.82], [0.60, 0.50, 0.60, 0.56, 1.1], [0.60, 0.56, 0.67, 0.62, 0.95], [0.67, 0.62, 0.60, 0.68, 0.8], [0.60, 0.68, 0.60, 0.74, 1.12], [0.60, 0.74, 0.66, 0.79, 1.02]]) F(d0, h0, d1, h1, [M[0], (d1 - d0) * 6, M[2]], scuro(FERRO, c)); F(0.7, 0.44, 0.7, 0.79, N, scuro(FERRO, 0.86)); if (i % k === 0) { const q = at(s * (w + 0.78), 0, 0); m.box(q[0], q[1] - 0.6, q[2], tx, tz, 0.05, 0.05, 1.34, [146, 150, 154]); } } // guardrail a doppia onda
      }
    }
  }
}

// In collina il modello del terreno (un punto ogni 26 m) smussa i crinali: la strada vera ci starebbe sospesa sopra. Il terreno attorno si alza dello stesso scarto, che sfuma entro 300 metri.
export function alza(W, ox, oz, C) {
  const R = W.route, S = W.scarto, G = 300, G2 = G * G; if (!S) return null; const vic = W.nearby(ox - G - 20, oz - G - 20, ox + C + G + 20, oz + C + G + 20).filter(i => i % 4 === 0); if (!vic.length) return null;
  const n = vic.length, X = Float32Array.from(vic, i => R.X[i] - ox), Z = Float32Array.from(vic, i => R.Z[i] - oz), D = Float32Array.from(vic, i => S[i]);
  return (x, z) => { let a = 0, b = 0, m = 1e9; for (let i = 0; i < n; i++) { const dx = X[i] - x, dz = Z[i] - z, d = dx * dx + dz * dz; if (d >= G2) continue; if (d < m) m = d; const q = 1 - d / G2, w = q * q / ((d + 260) * Math.sqrt(d + 260)); a += w; b += w * D[i]; } return a ? b / a * smooth(G, 80, Math.sqrt(m)) : 0; };
}

// Le sponde del Po: salici, robinie e cespugli tra l'acqua e il prato, dove non ci sono banchine, case o strade.
export function rive(m, { C, ox, oz, cx, cy, dist, surf, maskAt, roadDist, evita, shade, bagnato, vuoto }) {
  const g = dist < 60 ? 5.2 : dist < 200 ? 7 : 9.5, n = Math.round(C / g); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const I = cx * n + i, J = cy * n + j, h0 = hash2(I, J, 71), h1 = hash2(I, J, 72), h2 = hash2(I, J, 73), h3 = hash2(I, J, 74), x = (i + 0.1 + 0.8 * h0) * C / n, z = (j + 0.1 + 0.8 * h1) * C / n, r = bagnato(x, z); if (r < 1 || r > 11 || h2 > 0.62) continue; const rd = dist < 60 ? roadDist(x, z) : 99; if (rd < 3.4 || maskAt(x, z)[2] === 130 || vuoto(x, z) || evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2])) continue;
    if (rd < 18 && h2 > 0.30) continue; const y = surf(x, z), col = [98 + 34 * h3, 132 + 22 * h2, 70 + 18 * h3], basso = r < 3.4 || h3 < 0.25 || rd < 6; if (basso) plant(m, rd < 40 ? TREES.siepe[0] : TREES.cespuglio[0], x, y - 0.4, z, 1.6 + 2.2 * h3, 1, h0 * 6.28, col, CORTECCIA); else { const h = 6.5 + 6 * h3; plant(m, rd < 16 ? TREES.ripa[1] : TREES.bosco[2], x, y - 0.3, z, h, 1.3, h0 * 6.28, col, CORTECCIA); if (dist < 200) shade.push({ x, z, h, r: h * 0.3 }); } }
}
// Panchine e lampioni lungo i viali del Valentino e le passeggiate sul fiume. tratti: [da, a] in metri.
export function passeggio(m, R, mine, ox, oz, surf, libero, tratti) {
  for (const i of mine) { const s = R.O[i], p = R.O[Math.max(0, i - 1)]; if (!tratti.some(([a, b]) => s > a && s < b) || R.F[i]) continue; const [tx, tz] = verso(R, i), w = (R.W[i] || 6) / 2, a = Math.floor(s / 34), qui = (lato, o) => [R.X[i] - ox - tz * lato * (w + o), R.Z[i] - oz + tx * lato * (w + o)];
    if (a !== Math.floor(p / 34)) { const l = a % 2 ? 1 : -1, [x, z] = [l, -l].map(e => qui(e, 1)).find(q => libero(...q)) || []; if (x !== undefined) { const y = surf(x, z), F = [48, 62, 54]; m.box(x, y - 0.1, z, tx, tz, 0.11, 0.11, 0.7, F); m.box(x, y + 0.5, z, tx, tz, 0.05, 0.05, 3.4, F); m.box(x, y + 3.85, z, tx, tz, 0.19, 0.19, 0.42, [252, 246, 224]); m.box(x, y + 4.27, z, tx, tz, 0.26, 0.26, 0.1, F); } }
    if (Math.floor((s + 17) / 51) !== Math.floor((p + 17) / 51)) { const l = Math.floor((s + 17) / 51) % 2 ? 1 : -1, q = [l, -l].map(e => [e, qui(e, 1.5)]).find(([, q]) => libero(...q)); if (q) { const [e, [x, z]] = q, y = Math.max(surf(x, z), R.H[i] - 0.2), L = [146, 104, 66]; m.box(x, y + 0.4, z, tx, tz, 0.22, 0.85, 0.06, L); m.box(x - tz * e * 0.24, y + 0.5, z + tx * e * 0.24, tx, tz, 0.03, 0.85, 0.42, L); for (const k of [-0.7, 0.7]) m.box(x + tx * k, y - 0.1, z + tz * k, tx, tz, 0.22, 0.05, 0.5, [60, 66, 64]); } } }
}
