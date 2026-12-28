// Mattoncini per costruire monumenti: pareti, anelli, cupole, tetti, colonne, statue. Forme semplici, misure in metri.
// P(u, v, h) porta dalle coordinate del monumento (avanti, a destra, in alto) a quelle della cella. Strati di trame.js: 24 arcata, 25 colonnato, 26 lesene con finestre, 27 mattoni antichi.
export const TRAV = [226, 212, 186], CHIARO = [240, 233, 218], MARMO = [246, 245, 241], PIOMBO = [150, 162, 170], MATTONE = [222, 170, 136], TETTO = [186, 122, 92], BRONZO = [84, 104, 92], GRANITO = [206, 176, 156], SU = [0, 1, 0];
export const ARCATA = 24, COLONNATO = 25, LESENE = 26, MATTONI = 27, muro = h => ({ strato: MATTONI, modulo: 4, piani: h / 4 }), tondo = (r, h) => ({ strato: MATTONI, rip: Math.round(2 * Math.PI * r / 4), v1: h / 4 }), unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, scuro = (c, k) => c.map(v => Math.min(255, v * k));
export function Q(m, a, b, c, d, verso, col, strato = 0, uv = null, luce = null) { // quadrilatero rivolto verso una direzione: a e b in basso, c e d in alto
  const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [d[0] - b[0], d[1] - b[1], d[2] - b[2]], n = unit([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]), ok = n[0] * verso[0] + n[1] * verso[1] + n[2] * verso[2] >= 0, N = luce || (ok ? n : n.map(v => -v));
  if (ok) m.quad(a, b, c, d, N, col, strato, uv); else m.quad(b, a, d, c, N, col, strato, uv && [uv[2], uv[3], uv[0], uv[1], uv[6], uv[7], uv[4], uv[5]]);
}
export const UV = (n, h = 1) => [0, 0, n, 0, n, h, 0, h];
// Giro di parete tra due anelli di raggi r0 e r1 [x, z]: cilindri, coni, cupole, ellissi. t0, t1 in radianti nel sistema locale.
export function anello(m, P, c, r0, h0, r1, h1, n, col, { t0 = 0, t1 = 2 * Math.PI, strato = 0, rip = 0, v0 = 0, v1 = 1, dentro = false } = {}) {
  const E = (r, t, h) => P(c[0] + r[0] * Math.cos(t), c[1] + r[1] * Math.sin(t), h), R = r => (Array.isArray(r) ? r : [r, r]); r0 = R(r0); r1 = R(r1); const o = P(c[0], c[1], 0);
  for (let i = 0; i < n; i++) { const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n, p = E([1, 1], (a + b) / 2, 0), su = h1 === h0 ? 9 : (Math.max(...r0) - Math.max(...r1)) / Math.abs(h1 - h0), v = [(p[0] - o[0]) * (dentro ? -1 : 1), su, (p[2] - o[2]) * (dentro ? -1 : 1)], k = rip / n; Q(m, E(r0, a, h0), E(r0, b, h0), E(r1, b, h1), E(r1, a, h1), v, col, strato, strato ? [i * k, v0, (i + 1) * k, v0, (i + 1) * k, v1, i * k, v1] : null); }
}
export const profilo = (m, P, c, punti, n, col, o) => { for (let i = 0; i + 1 < punti.length; i++) anello(m, P, c, punti[i][0], punti[i][1], punti[i + 1][0], punti[i + 1][1], n, col, o); };
// Parallelepipedo in coordinate locali: u0..u1 avanti, v0..v1 a destra. facce: strato e ripetizioni dei quattro lati.
export function corpo(m, P, u0, u1, v0, v1, h0, h1, col, { strato = 0, modulo = 8, piani = 1, sopra = col } = {}) {
  const A = [[u1, v0, u1, v1], [u1, v1, u0, v1], [u0, v1, u0, v0], [u0, v0, u1, v0]], c = P((u0 + u1) / 2, (v0 + v1) / 2, 0);
  for (const [a, b, d, e] of A) { const p = P((a + d) / 2, (b + e) / 2, 0), l = Math.hypot(d - a, e - b); Q(m, P(a, b, h0), P(d, e, h0), P(d, e, h1), P(a, b, h1), [p[0] - c[0], 0, p[2] - c[2]], col, strato, strato ? UV(Math.max(1, Math.round(l / modulo)), piani) : null); }
  if (sopra) Q(m, P(u0, v0, h1), P(u1, v0, h1), P(u1, v1, h1), P(u0, v1, h1), SU, sopra);
}
export function falde(m, P, u0, u1, v0, v1, h, colmo, col, lungoU = true) { // tetto a due falde e timpani
  const vm = (v0 + v1) / 2, um = (u0 + u1) / 2, c = P(um, vm, 0), verso = (u, v) => { const p = P(u, v, 0); return [p[0] - c[0], 2 * (lungoU ? v1 - v0 : u1 - u0), p[2] - c[2]]; };
  if (lungoU) { for (const v of [v0, v1]) Q(m, P(u0, v, h), P(u1, v, h), P(u1, vm, colmo), P(u0, vm, colmo), verso(um, v), col); for (const u of [u0, u1]) { const w = verso(u, vm); Q(m, P(u, v0, h), P(u, v1, h), P(u, vm + 0.01, colmo), P(u, vm - 0.01, colmo), [w[0], 0, w[2]], CHIARO); } }
  else { for (const u of [u0, u1]) Q(m, P(u, v0, h), P(u, v1, h), P(um, v1, colmo), P(um, v0, colmo), verso(u, vm), col); for (const v of [v0, v1]) { const w = verso(um, v); Q(m, P(u0, v, h), P(u1, v, h), P(um + 0.01, v, colmo), P(um - 0.01, v, colmo), [w[0], 0, w[2]], CHIARO); } }
}
// Parete tra due punti [u, v], rivolta dalla parte opposta a un punto interno: n moduli, una fetta v0..v1 della trama.
export function parete(m, P, a, b, h0, h1, col, strato, n, dentro, v0 = 0, v1 = 1) { const p = P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0), c = P(...dentro, 0); Q(m, P(...a, h0), P(...b, h0), P(...b, h1), P(...a, h1), [p[0] - c[0], 0, p[2] - c[2]], col, strato, strato ? [0, v0, n, v0, n, v1, 0, v1] : null); }
export function prisma(m, P, G, h0, h1, col, strato, modulo, sopra) { const c = G.reduce((s, p) => [s[0] + p[0] / G.length, s[1] + p[1] / G.length], [0, 0]); G.forEach((a, i) => { const b = G[(i + 1) % G.length]; parete(m, P, a, b, h0, h1, col, strato, Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / modulo)), c); }); Q(m, ...G.map(p => P(...p, h1)), SU, sopra); }
export const colonna = (m, P, u, v, h0, h1, r, col, n = 6) => { anello(m, P, [u, v], r, h0, r * 0.86, h1 - r * 1.2, n, col); corpo(m, P, u - r * 1.2, u + r * 1.2, v - r * 1.2, v + r * 1.2, h1 - r * 1.3, h1, scuro(col, 1.04), { sopra: null }); };
export const statua = (m, P, u, v, h, alta, col = CHIARO) => { profilo(m, P, [u, v], [[alta * 0.17, h], [alta * 0.13, h + alta * 0.5], [alta * 0.15, h + alta * 0.78], [alta * 0.04, h + alta * 0.86]], 5, col); profilo(m, P, [u, v], [[0.01, h + alta], [alta * 0.075, h + alta * 0.93], [alta * 0.03, h + alta * 0.84]], 5, col); };
export function guglia(m, P, u, v, base, alto, lato, col) { // obelisco su basamento a gradini
  corpo(m, P, u - lato * 1.7, u + lato * 1.7, v - lato * 1.7, v + lato * 1.7, -1, base * 0.35, CHIARO); corpo(m, P, u - lato * 0.85, u + lato * 0.85, v - lato * 0.85, v + lato * 0.85, base * 0.35, base, CHIARO); const a = lato / 2, b = lato * 0.32; anello(m, P, [u, v], a * 1.414, base, b * 1.414, base + alto * 0.93, 4, col, { t0: Math.PI / 4, t1: 2.25 * Math.PI }); anello(m, P, [u, v], b * 1.414, base + alto * 0.93, 0.02, base + alto, 4, scuro(col, 1.05), { t0: Math.PI / 4, t1: 2.25 * Math.PI });
}
export function fontana(m, P, u, v, r) { profilo(m, P, [u, v], [[r, -0.3], [r, 1.1], [r * 0.93, 1.1]], 16, CHIARO); anello(m, P, [u, v], r * 0.93, 0.8, 0.01, 0.8, 16, [92, 164, 190]); profilo(m, P, [u, v], [[r * 0.12, 0.8], [r * 0.10, 4.2], [r * 0.34, 4.8], [r * 0.34, 5.1], [0.01, 5.1]], 10, TRAV); profilo(m, P, [u, v], [[0.45, 5], [0.7, 7.4], [0.05, 9.4]], 6, [226, 240, 246]); }
// Finestra o porta: rettangolo scuro appena fuori dal muro. fuori: 1 o -1 lungo u (o lungo v se diV).
export function vano(m, P, r, a, b, h0, h1, fuori, diV = false, col = [58, 52, 48]) { const G = diV ? (x, h) => P(x, r, h) : (x, h) => P(r, x, h), n = diV ? P(0, fuori, 0) : P(fuori, 0, 0), o = P(0, 0, 0); Q(m, G(a, h0), G(b, h0), G(b, h1), G(a, h1), [n[0] - o[0], 0, n[2] - o[2]], col); }
// Tetto alto alla francese: quattro falde ripide e la cima piatta.
export function mansarda(m, P, u0, u1, v0, v1, h, cima, rientro, col, sopra = scuro(col, 1.12)) { const a = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], b = [[u0 + rientro, v0 + rientro], [u1 - rientro, v0 + rientro], [u1 - rientro, v1 - rientro], [u0 + rientro, v1 - rientro]], c = P((u0 + u1) / 2, (v0 + v1) / 2, 0); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, p = P((a[i][0] + a[j][0]) / 2, (a[i][1] + a[j][1]) / 2, 0); Q(m, P(...a[i], h), P(...a[j], h), P(...b[j], cima), P(...b[i], cima), [p[0] - c[0], rientro, p[2] - c[2]], scuro(col, i % 2 ? 1 : 0.93)); } Q(m, ...b.map(p => P(...p, cima)), SU, sopra); }
// Merli lungo un segmento, dal punto a al punto b.
export function merli(m, P, a, b, h, col, passo = 1.7, alti = 1.2, spessi = 0.45) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / passo)), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], G = (u, v, k) => P(a[0] + t[0] * u - t[1] * v, a[1] + t[1] * u + t[0] * v, k); for (let i = 0; i < n; i++) corpo(m, G, L * (i + 0.2) / n, L * (i + 0.75) / n, -spessi / 2, spessi / 2, h, h + alti, col); }
