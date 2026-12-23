// Forma del ciclista e della bici: si costruisce nel worker, la scena riceve solo gli array.
export const SLOT = { pelle: 0, maglia: 1, maglia2: 2, pantaloni: 3, casco: 4, scarpe: 5, calze: 6, telaio: 7, gomma: 8, metallo: 9, occhiali: 10, capelli: 11, cerchi: 12, numero: 13 };
export const B = { telaio: 0, ruotaA: 1, ruotaP: 2, guarnitura: 3, cosciaS: 4, gambaS: 5, piedeS: 6, cosciaD: 7, gambaD: 8, piedeD: 9, busto: 10, testa: 11, braccioS: 12, avambrS: 13, braccioD: 14, avambrD: 15 };
export const NB = 16;

// Misure in metri. Asse z verso il retro: si pedala verso −z.
export const RW = 0.336, BB = [0, 0.272, 0], AX_P = [0, RW, 0.412], AX_A = [0, RW, -0.578], CRANK = 0.172;
export const HIP = [0.088, 1.045, 0.168], THIGH = 0.435, SHIN = 0.445, SHOULDER = [0.185, 0.475, 0.0], UPARM = 0.30, FOREARM = 0.275;
export const HAND = [0.204, 0.950, -0.562], SPINE = 0.88; // inclinazione del busto (rad dall'orizzontale)

class Geo {
  constructor(q = 1) { this.q = q; this.p = []; this.n = []; this.s = []; this.i = []; } // q: finezza, 1 = vicino, 0,5 = lontano e ombre
  lati(n, min) { return this.q === 1 ? n : Math.max(min, Math.round(n * this.q)); }
  add(verts, tris, bone, slot, flat = false) {
    if (flat) { const v = [], t = []; for (const [a, b, c] of tris) { t.push([v.length, v.length + 1, v.length + 2]); v.push(verts[a], verts[b], verts[c]); } verts = v; tris = t; }
    const n = verts.map(() => [0, 0, 0]);
    for (const [a, b, c] of tris) {
      const A = verts[a], P = verts[b], Q = verts[c], u = [P[0] - A[0], P[1] - A[1], P[2] - A[2]], w = [Q[0] - A[0], Q[1] - A[1], Q[2] - A[2]], x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      for (const k of [a, b, c]) { n[k][0] += x[0]; n[k][1] += x[1]; n[k][2] += x[2]; }
    }
    const o = this.p.length / 3; let m = 0;
    const push = (k, sl) => { const v = verts[k], l = Math.hypot(...n[k]) || 1; this.p.push(v[0], v[1], v[2]); this.n.push(n[k][0] / l, n[k][1] / l, n[k][2] / l); this.s.push(bone, sl); return o + m++; };
    if (typeof slot !== 'function') { verts.forEach((_, k) => push(k, slot)); for (const t of tris) this.i.push(o + t[0], o + t[1], o + t[2]); return; }
    const seen = new Map(); // il colore cambia per facce intere: i bordi di maglia e pantaloncini restano netti
    for (const t of tris) { const c = [0, 1, 2].map(q => (verts[t[0]][q] + verts[t[1]][q] + verts[t[2]][q]) / 3), sl = slot(c); for (const k of t) { const id = k * 32 + sl; if (!seen.has(id)) seen.set(id, push(k, sl)); this.i.push(seen.get(id)); } }
  }
  // Solido a sezioni ellittiche lungo un asse locale: sezioni { y, rx, rz, x, z }.
  loft(sec, bone, slot, sides = 9, caps = true, turn = 0) {
    sides = this.lati(sides, 5);
    const v = [], t = [];
    for (const c of sec) for (let k = 0; k < sides; k++) { const a = k / sides * 2 * Math.PI + turn, e = c.e || 1, ca = Math.cos(a), sa = Math.sin(a); v.push([(c.x || 0) + Math.sign(ca) * Math.abs(ca) ** e * c.rx, c.y, (c.z || 0) + Math.sign(sa) * Math.abs(sa) ** e * c.rz]); }
    const up = sec[sec.length - 1].y > sec[0].y;
    for (let j = 0; j < sec.length - 1; j++) for (let k = 0; k < sides; k++) { const a = j * sides + k, b = j * sides + (k + 1) % sides, c = a + sides, d = b + sides; up ? t.push([a, c, b], [b, c, d]) : t.push([a, b, c], [b, d, c]); }
    if (caps) for (const j of [0, sec.length - 1]) { const o = v.length, c = sec[j]; v.push([c.x || 0, c.y, c.z || 0]); for (let k = 0; k < sides; k++) { const a = j * sides + k, b = j * sides + (k + 1) % sides; (j === 0) === up ? t.push([o, a, b]) : t.push([o, b, a]); } }
    this.add(v, t, bone, slot);
  }
  // Tubo lungo una spezzata.
  tube(pts, r, bone, slot, sides = 7, flatten = 1) {
    sides = this.lati(sides, 3);
    const v = [], t = [], R = Array.isArray(r) ? r : pts.map(() => r); let ref = null;
    pts.forEach((p, j) => {
      const a = pts[Math.max(0, j - 1)], b = pts[Math.min(pts.length - 1, j + 1)], d = norm(sub(b, a));
      let s = ref && Math.abs(dot(ref, d)) < 0.95 ? norm(sub(ref, mul(d, dot(ref, d)))) : norm(cross(d, Math.abs(d[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0])); ref = s; const w = cross(d, s);
      for (let k = 0; k < sides; k++) { const g = k / sides * 2 * Math.PI, c = Math.cos(g) * R[j], e = Math.sin(g) * R[j] * flatten; v.push([p[0] + s[0] * c + w[0] * e, p[1] + s[1] * c + w[1] * e, p[2] + s[2] * c + w[2] * e]); }
    });
    for (let j = 0; j < pts.length - 1; j++) for (let k = 0; k < sides; k++) { const a = j * sides + k, b = j * sides + (k + 1) % sides, c = a + sides, d = b + sides; t.push([a, b, c], [b, d, c]); }
    for (const j of [0, pts.length - 1]) { const o = v.length; v.push(pts[j]); for (let k = 0; k < sides; k++) { const a = j * sides + k, b = j * sides + (k + 1) % sides; j ? t.push([o, a, b]) : t.push([o, b, a]); } }
    this.add(v, t, bone, slot);
  }
  sphere(c, r, bone, slot, w = 10, h = 7, from = 0, to = Math.PI) {
    w = this.lati(w, 5); h = this.lati(h, 4);
    const v = [], t = [], R = Array.isArray(r) ? r : [r, r, r];
    for (let j = 0; j <= h; j++) for (let k = 0; k < w; k++) { const a = from + (to - from) * j / h, b = k / w * 2 * Math.PI; v.push([c[0] + Math.sin(a) * Math.cos(b) * R[0], c[1] + Math.cos(a) * R[1], c[2] + Math.sin(a) * Math.sin(b) * R[2]]); }
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = j * w + k, b = j * w + (k + 1) % w; t.push([a, b, a + w], [b, b + w, a + w]); }
    this.add(v, t, bone, slot);
  }
}
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => mul(a, 1 / (Math.hypot(...a) || 1)), lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function wheel(g, bone, deep) {
  const n = g.lati(30, 16), m = g.lati(6, 3), v = [], t = []; // copertone
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const a = i / n * 2 * Math.PI, b = k / m * 2 * Math.PI, r = RW - 0.013 + Math.cos(b) * 0.013; v.push([Math.sin(b) * 0.013, Math.cos(a) * r, Math.sin(a) * r]); }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const a = i * m + k, b = i * m + (k + 1) % m, c = ((i + 1) % n) * m + k, d = ((i + 1) % n) * m + (k + 1) % m; t.push([a, c, b], [b, c, d]); }
  g.add(v, t, bone, SLOT.gomma);
  for (const s of [-1, 1]) { // cerchio
    const w = [], q = [];
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, c = Math.cos(a), e = Math.sin(a); w.push([s * 0.012, c * (RW - 0.022), e * (RW - 0.022)], [s * 0.012, c * (RW - 0.022 - deep * 0.6), e * (RW - 0.022 - deep * 0.6)], [s * 0.003, c * (RW - 0.022 - deep), e * (RW - 0.022 - deep)]); }
    for (let i = 0; i < n; i++) { const a = i * 3, b = ((i + 1) % n) * 3; for (const k of [0, 1]) s > 0 ? q.push([a + k, b + k, a + k + 1], [b + k, b + k + 1, a + k + 1]) : q.push([a + k, a + k + 1, b + k], [b + k, a + k + 1, b + k + 1]); }
    g.add(w, q, bone, SLOT.cerchi);
  }
  for (let i = 0, N = g.lati(14, 6); i < N; i++) { // raggi
    const a = i / N * 2 * Math.PI, c = Math.cos(a), e = Math.sin(a), s = i % 2 ? 1 : -1, r0 = 0.02, r1 = RW - 0.02 - deep, w = 0.0022;
    g.add([[s * 0.032, c * r0 - e * w, e * r0 + c * w], [s * 0.032, c * r0 + e * w, e * r0 - c * w], [0, c * r1 + e * w, e * r1 - c * w], [0, c * r1 - e * w, e * r1 + c * w]], [[0, 1, 2], [0, 2, 3], [0, 2, 1], [0, 3, 2]], bone, SLOT.metallo);
  }
  g.tube([[-0.05, 0, 0], [0.05, 0, 0]], 0.019, bone, SLOT.metallo, 8);
}

// fine: 1 vicino, 0,5 per i compagni lontani e per le ombre
export function corpo(fine) {
  const g = new Geo(fine), F = B.telaio, S = SLOT;
  // Telaio
  const seatTop = [0, 0.80, 0.172], headTop = [0, 0.855, -0.418], headBot = [0, 0.715, -0.462], saddle = [0, 0.985, 0.222];
  g.tube([add(headBot, [0, 0.03, 0.01]), BB], [0.026, 0.028], F, S.telaio, 9, 0.86); g.tube([add(headTop, [0, -0.02, 0.01]), add(seatTop, [0, -0.02, 0])], [0.022, 0.017], F, S.telaio, 8, 0.8);
  g.tube([BB, seatTop], [0.021, 0.017], F, S.telaio, 8); g.tube([headBot, headTop], 0.024, F, S.telaio, 9);
  for (const x of [-1, 1]) {
    g.tube([[x * 0.022, BB[1], 0.03], [x * 0.05, RW - 0.02, AX_P[2] - 0.12], [x * 0.062, RW, AX_P[2]]], [0.013, 0.011, 0.009], F, S.telaio, 6); g.tube([[x * 0.014, 0.735, 0.158], [x * 0.052, RW + 0.05, AX_P[2] - 0.03], [x * 0.062, RW, AX_P[2]]], [0.010, 0.008, 0.008], F, S.telaio, 6);
    g.tube([[x * 0.022, headBot[1] - 0.01, headBot[2] - 0.004], [x * 0.044, 0.60, headBot[2] - 0.035], [x * 0.050, RW, AX_A[2]]], [0.017, 0.014, 0.009], F, S.telaio, 6, 0.8);
  }
  g.tube([seatTop, [0, 0.955, 0.212]], 0.0136, F, S.gomma, 7); // reggisella
  g.loft([{ y: 0.958, rx: 0.028, rz: 0.10, z: 0.205, e: 0.8 }, { y: 0.982, rx: 0.052, rz: 0.132, z: 0.215, e: 0.7 }, { y: 0.992, rx: 0.046, rz: 0.126, z: 0.215, e: 0.7 }], F, S.gomma, 12);
  g.tube([headTop, [0, 0.892, -0.432], [0, 0.905, -0.535]], [0.017, 0.018, 0.017], F, S.gomma, 7); // attacco
  for (const x of [-1, 1]) { // manubrio e leve
    g.tube([[0, 0.905, -0.535], [x * 0.10, 0.905, -0.535], [x * 0.185, 0.905, -0.545], [x * 0.203, 0.905, -0.60], [x * 0.207, 0.880, -0.632], [x * 0.209, 0.835, -0.628], [x * 0.210, 0.795, -0.585], [x * 0.211, 0.785, -0.525]], 0.0125, F, S.gomma, 7);
    g.tube([[x * 0.204, 0.905, -0.59], [x * 0.205, 0.925, -0.635], [x * 0.205, 0.955, -0.668]], [0.015, 0.018, 0.013], F, S.gomma, 7); g.tube([[x * 0.206, 0.925, -0.66], [x * 0.208, 0.86, -0.675], [x * 0.206, 0.815, -0.655]], [0.007, 0.006, 0.005], F, S.metallo, 5);
  }
  g.tube([[0, 0.40, -0.10], [0, 0.565, -0.235]], [0.036, 0.036], F, S.maglia2, 10); g.tube([[0, 0.565, -0.235], [0, 0.60, -0.263]], [0.026, 0.02], F, S.gomma, 8); // borraccia
  g.tube([[0.028, RW, AX_P[2]], [0.044, RW, AX_P[2]]], [0.052, 0.036], F, S.metallo, 14); // pignoni
  for (const y of [1, -1]) g.tube([[0.047, BB[1] + y * 0.088, 0.0], [0.047, RW + y * 0.045, AX_P[2]]], 0.0035, F, S.metallo, 4); // catena
  g.tube([[0.05, RW - 0.03, AX_P[2] + 0.01], [0.052, 0.21, AX_P[2] - 0.02]], [0.011, 0.012], F, S.gomma, 6);
  wheel(g, B.ruotaA, 0.05); wheel(g, B.ruotaP, 0.05);
  // Guarnitura (rotazione attorno al movimento centrale)
  g.tube([[0.040, 0, 0], [0.047, 0, 0]], [0.092, 0.092], B.guarnitura, S.metallo, 20); g.tube([[-0.06, 0, 0], [0.06, 0, 0]], 0.016, B.guarnitura, S.gomma, 8);
  for (const x of [-1, 1]) { g.tube([[x * 0.062, 0, 0], [x * 0.072, x * -CRANK, 0]], [0.014, 0.010], B.guarnitura, S.gomma, 7); }
  // Gambe: ossa lungo −y
  for (const [side, th, sh, ft] of [[-1, B.cosciaS, B.gambaS, B.piedeS], [1, B.cosciaD, B.gambaD, B.piedeD]]) {
    const short = v => (v[1] > -0.2965 ? S.pantaloni : S.pelle), L = THIGH;
    g.loft([{ y: 0.055, rx: 0.070, rz: 0.085, z: 0.012 }, { y: 0.0, rx: 0.088, rz: 0.104, z: 0.008 }, { y: -0.10, rx: 0.086, rz: 0.098, z: -0.004 }, { y: -0.20, rx: 0.076, rz: 0.086, z: -0.010 }, { y: -0.288, rx: 0.066, rz: 0.074, z: -0.010 }, { y: -0.296, rx: 0.062, rz: 0.070, z: -0.010 }, { y: -0.375, rx: 0.052, rz: 0.058, z: -0.006 }, { y: -L, rx: 0.049, rz: 0.054, z: -0.002 }, { y: -L - 0.035, rx: 0.036, rz: 0.040, z: 0 }], th, short, 11);
    const calf = v => (v[1] < -0.3005 ? S.calze : S.pelle);
    g.loft([{ y: 0.035, rx: 0.036, rz: 0.040, z: -0.004 }, { y: 0, rx: 0.046, rz: 0.050, z: -0.004 }, { y: -0.07, rx: 0.050, rz: 0.057, z: 0.012 }, { y: -0.14, rx: 0.053, rz: 0.062, z: 0.018 }, { y: -0.22, rx: 0.044, rz: 0.051, z: 0.013 }, { y: -0.30, rx: 0.034, rz: 0.038, z: 0.006 }, { y: -0.31, rx: 0.036, rz: 0.040, z: 0.006 }, { y: -0.40, rx: 0.030, rz: 0.034, z: 0.003 }, { y: -SHIN, rx: 0.033, rz: 0.038, z: 0.004 }, { y: -SHIN - 0.02, rx: 0.025, rz: 0.028, z: 0.004 }], sh, calf, 10);
    // Scarpa: origine alla caviglia, punta verso −z
    g.loft([{ y: 0.030, rx: 0.036, rz: 0.044, z: 0.006 }, { y: -0.010, rx: 0.038, rz: 0.062, z: -0.004, e: 0.85 }, { y: -0.040, rx: 0.042, rz: 0.118, z: -0.056, e: 0.85 }, { y: -0.066, rx: 0.042, rz: 0.138, z: -0.074, e: 0.8 }, { y: -0.074, rx: 0.037, rz: 0.132, z: -0.074, e: 0.8 }], ft, S.scarpe, 12);
    g.tube([[-0.045, -0.088, -0.098], [0.045, -0.088, -0.098]], [0.013, 0.013], ft, S.gomma, 6);
  }
  // Busto: asse y lungo la schiena, dal bacino alle spalle; +z è il dorso (in posizione, guarda in alto e indietro)
  const T = B.busto, jersey = v => (v[1] < 0.0155 ? S.pantaloni : S.maglia);
  g.loft([{ y: -0.150, rx: 0.075, rz: 0.055, z: -0.012 }, { y: -0.115, rx: 0.128, rz: 0.088, z: 0.0 }, { y: -0.055, rx: 0.164, rz: 0.112, z: 0.006, e: 0.92 }, { y: 0.015, rx: 0.160, rz: 0.110, z: 0.004, e: 0.92 }, { y: 0.024, rx: 0.160, rz: 0.110, z: 0.004, e: 0.92 }, { y: 0.10, rx: 0.146, rz: 0.104, z: 0.004, e: 0.92 }, { y: 0.19, rx: 0.147, rz: 0.106, z: 0.008, e: 0.9 }, { y: 0.29, rx: 0.163, rz: 0.114, z: 0.012, e: 0.88 }, { y: 0.38, rx: 0.178, rz: 0.113, z: 0.014, e: 0.88 }, { y: 0.45, rx: 0.172, rz: 0.094, z: 0.012, e: 0.92 }, { y: 0.505, rx: 0.118, rz: 0.070, z: 0.006 }, { y: 0.535, rx: 0.066, rz: 0.060, z: -0.002 }], T, jersey, 18);
  g.loft([{ y: 0.515, rx: 0.060, rz: 0.058, z: -0.006 }, { y: 0.55, rx: 0.053, rz: 0.054, z: -0.012 }, { y: 0.62, rx: 0.049, rz: 0.052, z: -0.022 }], T, v => (v[1] < 0.551 ? S.maglia2 : S.pelle), 11); // collo
  for (const x of [-0.078, 0, 0.078]) g.loft([{ y: 0.045, rx: 0.034, rz: 0.020, z: 0.108 }, { y: 0.085, rx: 0.036, rz: 0.028, z: 0.104 }, { y: 0.150, rx: 0.034, rz: 0.018, z: 0.104 }, { y: 0.158, rx: 0.031, rz: 0.010, z: 0.106 }], T, S.maglia, 8); // tasche
  g.add([[-0.078, 0.185, 0.1235], [0.078, 0.185, 0.1235], [0.078, 0.325, 0.1375], [-0.078, 0.325, 0.1375]], [[0, 1, 2], [0, 2, 3]], T, S.numero);
  // Testa: origine alla base del cranio
  const H = B.testa;
  g.sphere([0, 0.108, -0.020], [0.074, 0.103, 0.090], H, S.pelle, 14, 9); g.sphere([0, 0.046, -0.052], [0.053, 0.056, 0.058], H, S.pelle, 12, 8); // mandibola
  g.sphere([0, 0.080, -0.110], [0.011, 0.021, 0.016], H, S.pelle, 6, 5); for (const x of [-1, 1]) g.sphere([x * 0.076, 0.09, -0.008], [0.010, 0.027, 0.018], H, S.pelle, 6, 5);
  g.sphere([0, 0.103, -0.010], [0.080, 0.106, 0.092], H, S.capelli, 14, 8, 0.2, 2.02);
  g.loft([{ y: 0.128, rx: 0.079, rz: 0.040, z: -0.078, e: 0.8 }, { y: 0.105, rx: 0.080, rz: 0.044, z: -0.078, e: 0.8 }, { y: 0.088, rx: 0.070, rz: 0.038, z: -0.078, e: 0.8 }], H, S.occhiali, 14);
  helmet(g, H);
  // Braccia: ossa lungo −y
  for (const [ua, fa] of [[B.braccioS, B.avambrS], [B.braccioD, B.avambrD]]) {
    g.loft([{ y: 0.055, rx: 0.036, rz: 0.040 }, { y: 0.025, rx: 0.056, rz: 0.058 }, { y: -0.03, rx: 0.054, rz: 0.056 }, { y: -0.10, rx: 0.049, rz: 0.051 }, { y: -0.168, rx: 0.045, rz: 0.047 }, { y: -0.171, rx: 0.046, rz: 0.048 }, { y: -0.190, rx: 0.045, rz: 0.047 }, { y: -0.193, rx: 0.039, rz: 0.041 }, { y: -0.25, rx: 0.036, rz: 0.038 }, { y: -UPARM, rx: 0.034, rz: 0.036 }, { y: -UPARM - 0.025, rx: 0.024, rz: 0.026 }], ua, v => (v[1] > -0.1715 ? S.maglia : v[1] > -0.1935 ? S.maglia2 : S.pelle), 10);
    g.loft([{ y: 0.022, rx: 0.026, rz: 0.028 }, { y: -0.01, rx: 0.036, rz: 0.037 }, { y: -0.07, rx: 0.038, rz: 0.038 }, { y: -0.16, rx: 0.030, rz: 0.030 }, { y: -0.225, rx: 0.024, rz: 0.026 }, { y: -0.235, rx: 0.030, rz: 0.032 }], fa, S.pelle, 9);
    g.loft([{ y: -0.215, rx: 0.028, rz: 0.030 }, { y: -0.25, rx: 0.036, rz: 0.034 }, { y: -0.295, rx: 0.040, rz: 0.033, z: 0.004 }, { y: -0.335, rx: 0.034, rz: 0.028, z: 0.010 }, { y: -0.35, rx: 0.020, rz: 0.018, z: 0.012 }], fa, S.gomma, 9); // guanto
  }
  const nv = g.p.length / 3, N = new Int8Array(nv * 4), S4 = new Uint8Array(nv * 4);
  for (let i = 0; i < nv; i++) { for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.round(g.n[i * 3 + k] * 127); S4[i * 4] = g.s[i * 2]; S4[i * 4 + 1] = g.s[i * 2 + 1]; }
  return { P: new Float32Array(g.p), N, S: S4, I: new Uint16Array(g.i) };
}
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
function helmet(g, bone) {
  const S = SLOT, w = g.lati(16, 8), h = g.lati(6, 4), v = [], t = []; // calotta allungata verso la nuca, con prese d'aria scure
  for (let j = 0; j <= h; j++) for (let k = 0; k < w; k++) {
    const a = 0.02 + 1.62 * j / h, b = k / w * 2 * Math.PI, back = Math.sin(b) > 0 ? 1.18 : 1.0, vent = (k % 2 === 0) && j > 1 && j < h - 1; const r = vent ? 0.955 : 1.0;
    v.push([Math.sin(a) * Math.cos(b) * 0.099 * r, 0.118 + Math.cos(a) * 0.112 * r + (j === h ? (Math.sin(b) > 0.5 ? -0.028 : Math.sin(b) < -0.5 ? 0.012 : 0.004) : 0), -0.012 + Math.sin(a) * Math.sin(b) * 0.128 * back * r]);
  }
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = j * w + k, b = j * w + (k + 1) % w; t.push([a, b, a + w], [b, b + w, a + w]); }
  g.add(v, t, bone, S.casco); if (g.q < 1) return;
  for (const x of [-0.052, -0.018, 0.018, 0.052]) { const P = (z, up) => { const nx = x / 0.099, nz = (z + 0.012) / (z > -0.012 ? 0.151 : 0.128), y = 0.118 + 0.112 * Math.sqrt(Math.max(0, 1 - nx * nx - nz * nz)) + up; return [x, y, z]; }; g.tube([P(-0.095, 0.0), P(-0.05, 0.003), P(0, 0.003), P(0.05, 0.003), P(0.095, 0.0)], [0.004, 0.0075, 0.0085, 0.0075, 0.004], bone, S.gomma, 6, 0.5); }
}
