// Un circuito da gran premio attorno alla strada: guard-rail, cordoli, griglia, semaforo, tribune con il pubblico, barche in porto, palme, cartelli delle curve e annunci.
// Tutto è diviso in tratti di circa 280 metri: si disegnano solo quelli vicini. Niente marchi veri.
import * as THREE from 'three';
import { Mesher, TREES, plant } from './world/mesher.js';
import { CIRCUITI } from './circuiti.js';
import { at } from './route.js';
import { canvasTex, F, face, Kit } from './props.js';
import { annuncio } from './pubblicita.js';
import { Arena } from './arena.js';
import { nomeTifo } from './tifo.js';

const ROSSO = [214, 44, 40], BIANCO = [246, 247, 248], ACCIAIO = [214, 219, 224], T1 = [1, 1, 1], caso = n => { const x = Math.sin(n * 127.1 + 4.7) * 43758.5453; return x - Math.floor(x); }, mix = (a, b, f) => a + (b - a) * f, unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const GUARDRAIL = 16, SEDILI = 8; // strati di trame.js

// Quadrilatero rivolto verso una direzione data: niente facce al rovescio.
function faccia(m, a, b, c, d, verso, col, strato = 0, uv = null, luce = null) {
  const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - b[0], wy = d[1] - b[1], wz = d[2] - b[2]; let n = unit([uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx]);
  if (n[0] * verso[0] + n[1] * verso[1] + n[2] * verso[2] >= 0) m.quad(a, b, c, d, luce || n, col, strato, uv); else m.quad(d, c, b, a, luce || n.map(v => -v), col, strato, uv && [uv[6], uv[7], uv[4], uv[5], uv[2], uv[3], uv[0], uv[1]]);
}

// ---- Immagine unica dei cartelli, 1024 × 1024 ----
const RIGA = 40, Z = { nome: i => [0, i * RIGA, 512, RIGA], metri: i => [520 + i * 132, 0, 128, 128], rosso: [520, 140, 128, 96], scacchi: [652, 140, 128, 96], pannello: n => [520 + (n % 2) * 250, 250 + Math.floor(n / 2) * 80, 246, 77], ponte: n => [0, 648 + n * 74, 1024, 72], arco: [0, 946, 1024, 76] };
const uv = ([x, y, w, h], e = 1.2) => [(x + e) / 1024, 1 - (y + h - e) / 1024, (x + w - e) / 1024, 1 - (y + e) / 1024];
const immagine = C => canvasTex(1024, 1024, g => {
  const testo = (t, x, y, w, corpo, col, al = 'center') => { g.font = F(700, corpo); g.fillStyle = col; g.textBaseline = 'middle'; g.textAlign = al; const k = Math.min(1, w / g.measureText(t).width); g.save(); g.translate(x, y + corpo * 0.05); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); };
  C.curve.forEach(([, n], i) => { const [x, y, w, h] = Z.nome(i); g.fillStyle = '#ffffff'; g.fillRect(x, y, w, h); g.fillStyle = '#c8202a'; g.fillRect(x, y, 62, h); testo(String(i + 1), x + 31, y + h / 2, 50, 36, '#fff'); testo(n.toUpperCase(), x + 78, y + h / 2, w - 92, 35, '#17181b', 'left'); });
  ['100', '50'].forEach((t, i) => { const [x, y, w, h] = Z.metri(i); g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.fillStyle = '#17181b'; g.fillRect(x + 6, y + 6, w - 12, h - 12); testo(t, x + w / 2, y + h / 2, w - 22, 96, '#fff'); });
  { const [x, y, w, h] = Z.rosso; g.fillStyle = '#d2222a'; g.fillRect(x, y, w, h / 2); g.fillStyle = '#fff'; g.fillRect(x, y + h / 2, w, h / 2); } { const [x, y, w, h] = Z.scacchi; for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#fff'; g.fillRect(x + i * w / 8, y + j * h / 6, w / 8 + 1, h / 6 + 1); } }
  for (let n = 0; n < 4; n++) { annuncio(g, n, ...Z.pannello(n)); annuncio(g, n, ...Z.ponte(n)); } const [x, y, w, h] = Z.arco; g.fillStyle = '#c8202a'; g.fillRect(x, y, w, h); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) for (const s of [0, 1]) { g.fillStyle = (i + j) % 2 ? '#111' : '#fff'; g.fillRect(s ? w - 114 + i * 19 : i * 19, y + j * 19, 19, 19); } testo(`GRAN PREMIO DI ${C.nome.toUpperCase()}`, w / 2, y + h / 2, w - 280, 66, '#fff');
}, 8);

export class Gp {
  constructor(world, route, nome) {
    const C = this.C = CIRCUITI[route.circuito], L = route.length, n = Math.round(L / 280); this.w = world; this.route = route; this.N = nomeTifo(nome); this.ola = null; this.quando = 0; this.tratti = []; this.tex = immagine(C); world.renderer.initTexture(this.tex);
    const curve = this.zone(route); for (let i = 0; i < n; i++) this.tratti.push(this.tratto(i * L / n, (i + 1) * L / n, curve));
    this.semaforo(); this.schermone();
  }
  // Tratti in curva: inizio, fine, lato interno (1 destra, -1 sinistra).
  zone(r) {
    const Q = [], k = 1 / 85; for (let i = 0; i < r.n - 1; i++) { const e = Math.abs(r.K[i]) > k ? Math.sign(r.K[i]) : 0, u = Q[Q.length - 1]; if (!e) continue; if (u && u[2] === e && i * r.ds - u[1] < 7) u[1] = i * r.ds; else Q.push([i * r.ds, i * r.ds, e]); }
    return Q.filter(q => q[1] - q[0] > 5);
  }
  tratto(a, b, curve) {
    const r = this.route, L = r.length, o = at(r, (a + b) / 2), m = new Mesher(6000), g = new Mesher(3000), k = new Kit(), d = new Kit(), C = this.C, q = {}, P = (s, off, h) => { at(r, s, q); return [q.x - q.tz * off - o.x, q.y + h - o.y, q.z + q.tx * off - o.z]; }, W = s => at(r, s, q).width / 2, D = (s, e) => { at(r, s, q); return [-q.tz * e, 0, q.tx * e]; }, dentro = s => s >= a - 1e-6 && s < b - 1e-6; // D: direzione verso il lato e
    const tribuna = (s, e) => C.tribune.some(t => t[2] === e && s > t[0] - 2 && s < t[1] + 2), PASSO = 3, m3 = Math.max(1, Math.round((b - a) / PASSO)), st = (b - a) / m3;
    for (let i = 0; i < m3; i++) { // guard-rail a tre lame su tutti e due i lati, bianco e rosso nelle curve
      const s0 = a + i * st, s1 = s0 + st, w0 = W(s0) + 0.55, w1 = W(s1) + 0.55, z = curve.find(c => s0 > c[0] - 14 && s0 < c[1] + 10), col = z ? (Math.floor(s0 / PASSO) % 2 ? ROSSO : BIANCO) : ACCIAIO;
      for (const e of [-1, 1]) { const A = P(s0, e * w0, 0), B = P(s1, e * w1, 0), Bh = P(s1, e * w1, 1.02), Ah = P(s0, e * w0, 1.02), v = D(s0, -e); faccia(m, A, B, Bh, Ah, v, col, GUARDRAIL, [0, 0, 1, 0, 1, 1, 0, 1]); if (!tribuna(s0, e)) faccia(m, A, B, Bh, Ah, v.map(x => -x), [128, 134, 139]); }
      const g5 = Math.floor(s0 / 60), pos = s0 - g5 * 60; if (pos >= 20 && pos < 35 && !z) { const e = g5 % 2 ? 1 : -1, x = 0.49, u = uv(Z.pannello(g5 % 4)), Q = [P(s0 + 0.04, e * (w0 - 0.55 + x), 0.05), P(s1 - 0.04, e * (w1 - 0.55 + x), 0.05), P(s1 - 0.04, e * (w1 - 0.55 + x), 0.98), P(s0 + 0.04, e * (w0 - 0.55 + x), 0.98)], v = D(s0, -e); e < 0 ? k.quad(...Q, v, T1, 1, u) : k.quad(Q[1], Q[0], Q[3], Q[2], v, T1, 1, u); }
    }
    for (const [c0, c1, e] of curve) for (const [x0, x1, lato] of [[c0 - 4, c1 + 4, e], [c1 - 3, c1 + 15, -e]]) for (let s = Math.ceil(x0 / 1.2) * 1.2; s < x1; s += 1.2) { const S = ((s % L) + L) % L; if (!dentro(S)) continue; const w0 = W(S), w1 = W(S + 1.2), col = Math.round(s / 1.2) % 2 ? ROSSO : BIANCO; faccia(m, P(S, lato * (w0 - 0.42), 0.022), P(S + 1.2, lato * (w1 - 0.42), 0.022), P(S + 1.2, lato * (w1 + 0.45), 0.075), P(S, lato * (w0 + 0.45), 0.075), [0, 1, 0], col); }
    const riga = (s0, s1, x0, x1) => { const S = ((s0 % L) + L) % L; if (dentro(S)) d.quad(P(S, x0, 0.012), P(S, x1, 0.012), P(S + s1 - s0, x1, 0.012), P(S + s1 - s0, x0, 0.012), [0, 1, 0], [0.96, 0.96, 0.95]); }; // segni sull'asfalto
    { const w = W(0) - 0.25; riga(-0.3, 0.3, -w, w); for (let j = 1; j <= 20; j++) { const s = -8 * j, c = (j % 2 ? 1 : -1) * 2.35; riga(s, s + 0.16, c - 1.25, c + 1.25); for (const e of [-1.25, 1.13]) riga(s - 1.1, s, c + e, c + e + 0.12); } }
    this.C.curve.forEach(([s, ], i) => { // nome della curva e distanze prima delle staccate
      const z = curve.find(c => s > c[0] - 25 && s < c[1] + 25), e = z ? -z[2] : 1, qui = s - 26, cartello = (S, y0, y1, l, zona, h) => { const p = at(r, S), v = [-p.tx, 0, -p.tz], x = -p.tz * e, zz = p.tx * e, w = p.width / 2 + 1.15 + l / 2, c = [p.x + x * w - o.x, p.y - o.y, p.z + zz * w - o.z], R = [-p.tz, 0, p.tx], X = (t, y, f = 0) => [c[0] + R[0] * t + v[0] * f, c[1] + y, c[2] + R[2] * t + v[2] * f]; k.quad(X(-l / 2, y0, 0.02), X(l / 2, y0, 0.02), X(l / 2, y1, 0.02), X(-l / 2, y1, 0.02), v, T1, 1, uv(zona)); k.quad(X(l / 2, y0), X(-l / 2, y0), X(-l / 2, y1), X(l / 2, y1), v.map(t => -t), [0.4, 0.42, 0.45]); for (const t of [-l * 0.38, l * 0.38]) k.quad(X(t - 0.03, -0.3, 0.01), X(t + 0.03, -0.3, 0.01), X(t + 0.03, h, 0.01), X(t - 0.03, h, 0.01), v, [0.55, 0.57, 0.6]); };
      if (dentro(qui) && !tribuna(qui, e)) cartello(qui, 1.35, 1.35 + 2.7 * RIGA / 512 * 1.6, 2.7, Z.nome(i), 1.4); if ([0, 4, 9, 10, 13].includes(i)) for (const [j, t] of [[0, 100], [1, 50]]) { const S = s - t; if (dentro(S) && !tribuna(S, e)) cartello(S, 1.15, 1.95, 0.8, Z.metri(j), 1.2); }
    });
    for (const [j, s] of [610, 2010, 2300].entries()) if (dentro(s)) this.ponte(k, s, o, uv(Z.ponte(j === 1 ? 0 : j + 1))); // annunci sopra la pista
    for (const t of C.tribune) this.tribuna(m, g, k, t, a, b, P, D, W);
    C.barche.forEach(([x0, x1, e, dist], z) => { for (let s = x0, i = 0; s < x1; i++) { const c = caso(z * 31 + i), l = 24 + 22 * c, l2 = 5.6 + l * 0.075; if (dentro(s)) this.barca(m, P(s, e * (W(s) + dist), 0), D(s, e), l, l2 / 2, i + z * 9, -at(r, s).y - 0.15); s += l2 + 1.6 + 2 * caso(i + 50); } });
    if (C.palme) for (const [x0, x1, e, p] of [[8, 196, -1, 14], [3104, 3292, -1, 14], [862, 936, 1, 12], [2210, 2390, 1, 18]]) for (let s = x0, i = 0; s < x1; s += p, i++) if (dentro(s)) { const c = P(s, e * (W(s) + 2.1), 0); plant(m, TREES.palma[0], c[0], c[1] - 0.1, c[2], 8.5 + 3 * caso(i + x0), 1, caso(i * 3) * 6, [92, 136, 60], [128, 106, 82]); }
    const G = new THREE.Group(); G.position.set(o.x, o.y, o.z); const geo = (M, mat, ord) => { const t = M.done(); if (!t) return; const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(t.P, 3)); b.setAttribute('normal', new THREE.BufferAttribute(t.N, 4, true)); b.setAttribute('aCol', new THREE.BufferAttribute(t.C, 4, true)); b.setAttribute('aUv', new THREE.BufferAttribute(t.U, 2)); b.setIndex(new THREE.BufferAttribute(t.I, 1)); const x = new THREE.Mesh(b, mat); x.renderOrder = ord; G.add(x); };
    geo(m, this.w.matObj, 2); geo(g, this.w.matFolla, 1); if (k.p.length) G.add(k.mesh(this.w.light, this.tex, { lit: 0.62, side: THREE.FrontSide })); if (d.p.length) G.add(d.mesh(this.w.light, this.tex, { decal: true, side: THREE.DoubleSide }));
    this.w.scene.add(G); G.updateMatrixWorld(true); for (const x of [G, ...G.children]) x.matrixAutoUpdate = false; return G;
  }
  ponte(k, s, o, u) { // striscione rigido sopra la pista
    const p = at(this.route, s), w = p.width / 2 + 1.1, R = [-p.tz, 0, p.tx], v = [-p.tx, 0, -p.tz], X = (t, y, f = 0) => [p.x - o.x + R[0] * t + v[0] * f, p.y - o.y + y, p.z - o.z + R[2] * t + v[2] * f], g = [0.30, 0.32, 0.35];
    k.quad(X(-w, 5, 0.22), X(w, 5, 0.22), X(w, 6.35, 0.22), X(-w, 6.35, 0.22), v, T1, 1, u); k.quad(X(w, 5, -0.22), X(-w, 5, -0.22), X(-w, 6.35, -0.22), X(w, 6.35, -0.22), v.map(t => -t), T1, 1, u); k.quad(X(-w, 5, -0.22), X(w, 5, -0.22), X(w, 5, 0.22), X(-w, 5, 0.22), [0, -1, 0], g);
    for (const e of [-1, 1]) { const c = X(e * w, 0); for (const [a, b, c2, d, n] of [[[-0.16, 0.16], [0.16, 0.16], 0, 0, v], [[0.16, -0.16], [-0.16, -0.16], 0, 0, v.map(t => -t)], [[0.16, 0.16], [0.16, -0.16], 0, 0, R], [[-0.16, -0.16], [-0.16, 0.16], 0, 0, R.map(t => -t)]]) { const Y = (q, y) => X(e * w + q[0], y, q[1]); k.quad(Y(a, -0.4), Y(b, -0.4), Y(b, 6.35), Y(a, 6.35), n, g); } }
  }
  // Tribuna a gradoni lungo la pista: seggiolini bianchi e rossi, pubblico in piedi, annunci sul parapetto, bandiere in cima.
  tribuna(m, g, k, [t0, t1, e, dist, file], a, b, P, D, W) {
    const n = Math.max(1, Math.round((t1 - t0) / 6)), st = (t1 - t0) / n, base = 2.0, alza = 0.44, prof = 0.84, off = (s, r) => e * (W(s) + dist + r * prof), H = r => base + r * alza;
    for (let i = 0; i < n; i++) {
      const s0 = t0 + i * st, s1 = s0 + st; if (s0 < a || s0 >= b) continue; const v = D(s0, -e), fu = v.map(x => -x), nn = unit([v[0] * alza, prof, v[2] * alza]), col = Math.floor(i / 2) % 2 ? [255, 255, 255] : [236, 84, 78], q = (r0, h0, r1, h1) => [P(s0, off(s0, r0), h0), P(s1, off(s1, r0), h0), P(s1, off(s1, r1), h1), P(s0, off(s0, r1), h1)];
      faccia(m, ...q(0, H(0), file, H(file)), [0, 1, 0], col, SEDILI, [0, 0, st / 8, 0, st / 8, file / 8, 0, file / 8], nn); faccia(m, ...q(file, -0.6, file, H(file) + 1.1), fu, [70, 92, 128]); faccia(m, ...q(file, H(file), file, H(file) + 1.1), v, [226, 230, 234]); faccia(m, ...q(0, -0.6, 0, base), v, [226, 230, 234]);
      for (const [x, s] of [[i === 0, s0], [i === n - 1, s1]]) if (x) { const A = P(s, off(s, 0), -0.6), B = P(s, off(s, file), -0.6), c = P(s, off(s, file), H(file) + 1.1), d = P(s, off(s, 0), base), l = P(s + (s === s0 ? -1 : 1), 0, 0), c0 = P(s, 0, 0); faccia(m, A, B, c, d, [l[0] - c0[0], 0, l[2] - c0[2]], [206, 212, 218]); }
      { const u = uv(Z.pannello(Math.floor(i / 3) % 4)); for (const j of [0, 1]) { const x0 = s0 + st * j / 2 + 0.03, x1 = s0 + st * (j + 1) / 2 - 0.03, Q = [P(x0, off(x0, 0) - e * 0.05, 1.04), P(x1, off(x1, 0) - e * 0.05, 1.04), P(x1, off(x1, 0) - e * 0.05, 1.96), P(x0, off(x0, 0) - e * 0.05, 1.96)]; e < 0 ? k.quad(...Q, v, T1, 1, u) : k.quad(Q[1], Q[0], Q[3], Q[2], v, T1, 1, u); } }
      for (let r = 0; r < file; r++) { const y = H(r + 0.4), Q = [P(s0, off(s0, r + 0.4), y - 0.03), P(s1, off(s1, r + 0.4), y - 0.03), P(s1, off(s1, r + 0.4), y + 1.22), P(s0, off(s0, r + 0.4), y + 1.22)], c = caso(i * 7 + r * 13 + t0), u0 = Math.floor(c * 20) / 20, u1 = u0 + st / 10, f = Math.floor(caso(i * 3 + r * 5 + t0) * 8), v1 = f / 8 + 0.002, v0 = (f + 1) / 8 - 0.002, t = 255 * (1 - 0.14 * r / file) * (0.9 + 0.1 * c); faccia(g, ...Q, v, [t, t, t], Math.round(254 * ((t0 + i * st) / this.route.length)), [u0, v0, u1, v0, u1, v1, u0, v1], unit([v[0], 0.55, v[2]])); }
      if (i % 2 === 0) { const A = P(s0, off(s0, file), 0), hh = H(file) + 1.1, u = uv(i % 4 ? Z.scacchi : Z.rosso), al = D(s0, 1), t = [-al[2], 0, al[0]], X = (f, y) => [A[0] + t[0] * f, A[1] + y, A[2] + t[2] * f]; k.box(A[0] - 0.03, A[1] + hh - 0.4, A[2] - 0.03, A[0] + 0.03, A[1] + hh + 2.6, A[2] + 0.03, [0.7, 0.72, 0.75]); for (let j = 0; j < 4; j++) { const f0 = j / 4, f1 = (j + 1) / 4, U = f => u[0] + (u[2] - u[0]) * f, z = 6.1 + 0.2 * j; k.quad(X(f0 * 1.7, hh + 1.3), X(f1 * 1.7, hh + 1.3), X(f1 * 1.7, hh + 2.55), X(f0 * 1.7, hh + 2.55), al, T1, z, [U(f0), u[1], U(f1), u[3]]); k.quad(X(f1 * 1.7, hh + 1.3), X(f0 * 1.7, hh + 1.3), X(f0 * 1.7, hh + 2.55), X(f1 * 1.7, hh + 2.55), al.map(x => -x), T1, z, [U(f1), u[1], U(f0), u[3]]); } }
    }
  }
  // Barca ormeggiata di poppa. c: poppa in banchina, dir: verso il largo, l: lunghezza, b: mezza larghezza, y: quota dell'acqua rispetto alla pista.
  barca(m, c, dir, l, b, seme, y) {
    const la = [-dir[2], 0, dir[0]], X = (f, t, h) => [c[0] + dir[0] * f * l + la[0] * t * b, c[1] + y + h, c[2] + dir[2] * f * l + la[2] * t * b], S = [[0, 0.94, 1.7], [0.12, 1, 1.75], [0.55, 1, 2.1], [0.80, 0.70, 2.7], [1, 0.03, 3.5]], scafo = [[250, 251, 252], [252, 252, 252], [246, 244, 238], [250, 251, 252], [44, 70, 118]][seme % 5], alto = [252, 252, 252], vetro = [74, 98, 122];
    for (let i = 0; i + 1 < S.length; i++) { const [f0, t0, h0] = S[i], [f1, t1, h1] = S[i + 1]; for (const e of [-1, 1]) faccia(m, X(f0, e * t0 * 0.86, -0.3), X(f1, e * t1 * 0.86, -0.3), X(f1, e * t1, h1), X(f0, e * t0, h0), la.map(v => v * e), scafo); faccia(m, X(f0, -t0, h0), X(f1, -t1, h1), X(f1, t1, h1), X(f0, t0, h0), [0, 1, 0], [214, 190, 156]); }
    faccia(m, X(0, -0.8, -0.3), X(0, 0.8, -0.3), X(0, 0.94, 1.7), X(0, -0.94, 1.7), dir.map(v => -v), scafo); let h = 1.9; const piani = l > 34 ? 3 : 2;
    for (let p = 0; p < piani; p++) { const f0 = 0.14 + p * 0.07, f1 = 0.68 - p * 0.13, t = 0.82 - p * 0.15, a = p === 2 ? 1.7 : 2.25, sm = 0.05; const B = (h0, h1, tt, col, k = 0) => { for (const e of [-1, 1]) faccia(m, X(f0 - k, e * tt, h0), X(f1 + k, e * tt, h0), X(f1 - sm + k, e * tt, h1), X(f0 - k, e * tt, h1), la.map(v => v * e), col); faccia(m, X(f1 + k, -tt, h0), X(f1 + k, tt, h0), X(f1 - sm + k, tt, h1), X(f1 - sm + k, -tt, h1), dir, col); }; B(h, h + a, t, alto); B(h + a * 0.42, h + a * 0.76, t + 0.012, vetro, 0.002); faccia(m, X(f0, -t, h), X(f0, t, h), X(f0, t, h + a), X(f0, -t, h + a), dir.map(v => -v), alto); faccia(m, X(f0 - 0.002, -t * 0.8, h + 0.1), X(f0 - 0.002, t * 0.8, h + 0.1), X(f0 - 0.002, t * 0.8, h + a * 0.8), X(f0 - 0.002, -t * 0.8, h + a * 0.8), dir.map(v => -v), vetro); faccia(m, X(f0 - 0.05, -t - 0.06, h + a), X(f1, -t - 0.06, h + a), X(f1, t + 0.06, h + a), X(f0 - 0.05, t + 0.06, h + a), [0, 1, 0], alto); h += a; }
    for (const e of [-1, 1]) m.box(...X(0.34, e * 0.30, h), dir[0], dir[2], 0.07, 0.30, 1.3, [226, 230, 234]); m.box(...X(0.34, 0, h + 1.3), dir[0], dir[2], b * 0.36, 0.36, 0.16, [236, 239, 242]); m.box(...X(0.34, 0, h + 1.46), dir[0], dir[2], 0.36, 0.36, 0.5, [250, 251, 252]); m.box(...X(0.33, 0.12, h + 1.46), dir[0], dir[2], 0.03, 0.03, 1.9, [150, 156, 162]);
  }
  // Portale del traguardo con cinque semafori: si spengono quando parti.
  semaforo() {
    const r = this.route, s = 5, p = at(r, s), w = p.width / 2 + 1.2, k = new Kit(), G = [0.16, 0.17, 0.20], u = uv(Z.arco), l = new Kit(); for (const e of [-1, 1]) k.box(e * w - 0.22, -0.8, -0.22, e * w + 0.22, 6.9, 0.22, G); k.box(-w - 0.22, 5.6, -0.3, w + 0.22, 6.95, 0.3, G); k.quad([-w, 5.68, 0.31], [w, 5.68, 0.31], [w, 6.87, 0.31], [-w, 6.87, 0.31], [0, 0, 1], T1, 1, u); k.quad([w, 5.68, -0.31], [-w, 5.68, -0.31], [-w, 6.87, -0.31], [w, 6.87, -0.31], [0, 0, -1], T1, 1, u);
    for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.95; k.box(x - 0.3, 4.35, -0.12, x + 0.3, 5.6, 0.16, [0.06, 0.065, 0.075]); for (const y of [4.68, 5.24]) for (const [K, c, z] of [[k, [0.26, 0.05, 0.05], 0.168], [l, [1, 0.12, 0.08], 0.176]]) { const N = 10, q = (j, R) => [x + Math.cos(j / N * 2 * Math.PI) * R, y + Math.sin(j / N * 2 * Math.PI) * R, z]; for (let j = 0; j < N; j += 2) K.quad([x, y, z], q(j, 0.22), q(j + 1, 0.22), q(j + 2, 0.22), [0, 0, 1], c); } }
    this.portale = face(k.mesh(this.w.light, this.tex, { lit: 0.7 }), p); this.luci = face(l.mesh(this.w.light, this.tex, { lit: 0 }), p); for (const m of [this.portale, this.luci]) { this.w.scene.add(m); m.updateMatrixWorld(true); m.matrixAutoUpdate = false; }
  }
  schermone() { // maxischermo in fondo al rettilineo, con i dati della corsa
    const r = this.route, p = at(r, 168), k = new Kit(), a = 4.2, h = a * 1.17, y = 3.4; this.tela = canvasTex(384, 224, () => {}, 4); k.quad([-a, y, 0.02], [a, y, 0.02], [a, y + h, 0.02], [-a, y + h, 0.02], [0, 0, 1], T1, 1); k.box(-a - 0.25, y - 0.25, -0.6, a + 0.25, y + h + 0.25, 0, [0.14, 0.15, 0.17]); for (const x of [-2.6, 2.6]) k.box(x - 0.14, -0.6, -0.45, x + 0.14, y, -0.17, [0.5, 0.52, 0.55]);
    const m = this.video = face(k.mesh(this.w.light, this.tela, { lit: 0 }), p, p.width / 2 + 7.2); m.rotation.y -= 0.16; this.w.scene.add(m); m.updateMatrixWorld(true); m.matrixAutoUpdate = false;
  }
  parti() { this.ola = performance.now(); }
  aggiorna(r, now) {
    const f = this.w.festa.value, spinta = Math.min(1, r.watts / (r.athlete.ftp * 1.1)); f.z += (0.02 + 0.075 * spinta * spinta - f.z) * 0.05; if (this.ola !== null) { const t = (now - this.ola) / 7000; if (t > 1) { this.ola = null; f.y = 0; } else { f.x = t % 1; f.y = 0.62 * Math.min(1, t * 6, (1 - t) * 4); } }
    this.luci.visible = r.state !== 'corsa' && r.t === 0; const p = r.p; if (now - this.quando > 990) { this.quando = now; for (const G of this.tratti) G.visible = Math.hypot(G.position.x - p.x, G.position.z - p.z) < 560; if (Math.hypot(this.video.position.x - p.x, this.video.position.z - p.z) < 320) Arena.prototype.schermo.call(this, r); } return true;
  }
  dispose() { const via = m => { m.geometry.dispose(); if (m.material !== this.w.matObj && m.material !== this.w.matFolla) m.material.dispose(); }; for (const G of this.tratti) { this.w.scene.remove(G); G.children.forEach(via); } for (const m of [this.portale, this.luci, this.video]) { this.w.scene.remove(m); via(m); } this.tex.dispose(); this.tela.dispose(); this.w.festa.value.set(0, 0, 0.03); }
}
