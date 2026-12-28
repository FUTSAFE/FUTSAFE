// Il tifo lungo la strada: cartelloni, lenzuoli, bandiere, gruppetti di tifosi e scritte sull'asfalto, con il nome di chi pedala.
// Tutti i disegni stanno in due immagini preparate prima della partenza: in corsa si aggiungono solo pochi triangoli.
import * as THREE from 'three';
import { F_STADIO } from './stadi.js';
import { at, F_TUNNEL, ROAD } from './route.js';
import { canvasTex, F, face, Kit } from './props.js';
import { disegnaAnnunci, uvAnnuncio } from './pubblicita.js';
import { ARCHI } from './torino.js';
import { CALDI, GALLERIE } from './sanremo.js';

const caso = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const nomeTifo = n => { const s = (n || '').trim().toUpperCase().replace(/\s+/g, ' '); return s.length > 12 ? s.split(' ')[0].slice(0, 14) : s; };

// ---- Dove: sempre negli stessi punti per lo stesso percorso, più fitto in salita ----
export function semina(r) {
  const k4 = Math.max(1, Math.round(4 / r.ds)), cart = [], scritte = [], L = r.length, corto = r.closed && L < 2500, i = s => Math.max(0, Math.min(r.n - 1, Math.round(s / r.ds))), sale = s => r.G[i(s)] > 0.035, caldo = s => !!r.costa && CALDI.some(([a, b]) => r.O[i(s)] > a && r.O[i(s)] < b), coperto = q => !!r.costa && GALLERIE.some(([a, b]) => r.O[q] > a - 24 && r.O[q] < b + 24); // coperto: sotto le gallerie paramassi niente striscioni
  if (r.circuito) { for (let s = 60, k = 0; s < L - 60; s += 270) { const q = i(s); if (!(r.F[q] & F_TUNNEL)) scritte.push({ s, v: k++ }); } return { cart, scritte }; } // sul circuito cartelli e annunci li mette gp.js
  if (corto) { for (const f of [0.1, 0.36, 0.62, 0.87]) scritte.push({ s: L * f, v: scritte.length }); return { cart, scritte }; }
  for (let s = 45, k = 0; s < L - 60; k++) { const q = i(s); if (!(r.F[q] & F_TUNNEL) && !coperto(q) && r.T[q] !== ROAD.sterrato && !(r.roma === 'olimpico' && (r.F[q] & F_STADIO || r.T[q] === ROAD.lastre))) scritte.push({ s, v: k }); s += r.F[q] & F_STADIO ? 130 : (caldo(s) ? 120 : sale(s) ? 190 : 330) + caso(k) * 90; }
  for (let s = 115, k = 0; s < L - 70; k++) { // lontano da lampioni, paletti di margine e cartelli dei chilometri
    let q = Math.round(i(s) / k4); q += ((4 - q) % 8 + 8) % 8; if (q % 24 === 12) q += 8; q *= k4; const d = q * r.ds, m = d % 1000;
    if (q < r.n - 8 * k4 && m > 26 && m < 974 && !coperto(q) && !(r.F[q] & (F_TUNNEL | F_STADIO))) cart.push({ i: q, s: d, v: cart.length, lato: caso(k + 50) < 0.68 ? 1 : -1 }); s = d + (r.E ? 150 : caldo(d) ? 64 : sale(d) ? 210 : 340) + caso(k + 9) * (r.E ? 60 : caldo(d) ? 30 : 110);
  }
  if (r.E) { // giro dei tre stadi: cartelloni più fitti, un annuncio ogni quattro, e gli archi di tela dei quartieri
    const liberi = cart.filter((c, j) => j % 4 !== 2), ann = cart.filter((c, j) => j % 4 === 2).map((c, j) => ({ ...c, v: 1000 + j, pub: j % 4 })), archi = []; ARCHI.forEach(([lon, lat], a) => { let b = 1e9, q = -1; const x = r.frame.x(lon), z = r.frame.z(lat); for (let i = 4; i < r.n - 4; i++) if (r.E[i]) { const d = Math.hypot(r.X[i] - x, r.Z[i] - z); if (d < b) { b = d; q = i; } } if (q >= 0 && b < 60) archi.push({ i: q, s: q * r.ds, v: 2000 + a, arco: a, lato: 1 }); });
    const lontani = c => archi.every(a => Math.abs(a.s - c.s) > 34); return { cart: [...liberi.filter(lontani).map((c, j) => ({ ...c, v: j })), ...ann.filter(lontani), ...archi], scritte };
  }
  // Un cartellone pubblicitario a metà strada tra due di tifo.
  const libero = q => { const m = (q * r.ds) % 1000; return q > 0 && q < r.n - 8 * k4 && m > 26 && m < 974 && !coperto(q) && !(r.F[q] & (F_TUNNEL | F_STADIO)); }, tifo = cart.slice(); let n = 0;
  for (let j = 0; j + 1 < tifo.length; j++) { const a = tifo[j].i, b = tifo[j + 1].i; if ((b - a) * r.ds < 120) continue; let q = Math.round((a + b) / 2 / k4); q += ((4 - q) % 8 + 8) % 8; if (q % 24 === 12) q += 8; q *= k4; if (libero(q)) { cart.push({ i: q, s: q * r.ds, v: 1000 + n, pub: n % 4, lato: caso(n + 90) < 0.6 ? 1 : -1 }); n++; } }
  return { cart, scritte };
}

// ---- Disegni ----
const BLU = '#0b57a4', GIALLO = '#f7c600', ROSSO = '#c8102e', NERO = '#1b1d1f', TELA = '#f3efe4';
// Scrive un testo dentro una larghezza, a corpo pieno.
export function riga(g, t, x, y, w, corpo, col, max = 1.25) { g.font = F(700, corpo); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; const k = Math.min(max, w / g.measureText(t).width); g.save(); g.translate(x, y); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); }
// Lettere dipinte a mano: ognuna un po' storta, più o meno carica di vernice.
export function pennello(g, t, x, y, w, corpo, col, seme = 1) {
  g.font = F(700, corpo); g.textAlign = 'left'; g.textBaseline = 'middle'; const l = [...t], m = l.map(c => g.measureText(c).width), tot = m.reduce((a, b) => a + b, 0), k = Math.min(1.35, w / tot); let q = -tot / 2;
  g.save(); g.translate(x, y); g.scale(k, 1); g.fillStyle = g.strokeStyle = col; g.lineJoin = 'round'; l.forEach((c, i) => { const a = caso(i * 3 + seme * 17), b = caso(i * 5 + seme * 31); g.save(); g.translate(q + m[i] / 2, (a - 0.5) * corpo * 0.07); g.rotate((b - 0.5) * 0.10); g.lineWidth = corpo * (0.02 + 0.035 * a); g.globalAlpha = 0.9 + 0.1 * b; g.fillText(c, -m[i] / 2, 0); g.strokeText(c, -m[i] / 2, 0); g.restore(); q += m[i]; }); g.restore();
}
export const cuore = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.7, y - r * 0.15, x - r * 0.9, y - r * 1.25, x, y - r * 0.35); g.bezierCurveTo(x + r * 0.9, y - r * 1.25, x + r * 1.7, y - r * 0.15, x, y + r); g.fill(); };
const pieghe = (g, x, y, w, h) => { for (let i = 0; i < 9; i++) { const a = x + w * (i + 0.5) / 9, l = g.createLinearGradient(a - w / 18, 0, a + w / 18, 0); l.addColorStop(0, 'rgba(60,54,44,0)'); l.addColorStop(0.5, `rgba(60,54,44,${0.06 + 0.07 * caso(i)})`); l.addColorStop(1, 'rgba(60,54,44,0)'); g.fillStyle = l; g.fillRect(a - w / 18, y, w / 9, h); } };

const A = 1024, Z = { // zone dell'immagine, in pixel: x, y, larghezza, altezza
  c0: [0, 0, 512, 216], c1: [512, 0, 512, 216], c2: [0, 216, 512, 216], c3: [512, 216, 512, 216], l0: [0, 432, 512, 158], l1: [512, 432, 512, 158], arco: [0, 590, 1024, 140],
  m0: [0, 730, 256, 168], m1: [256, 730, 256, 168], m2: [512, 730, 256, 168], m3: [768, 730, 256, 168], b0: [0, 898, 512, 126], b1: [512, 898, 512, 126],
};
const uv = k => { const [x, y, w, h] = Z[k], e = 1.5; return [(x + e) / A, 1 - (y + h - e) / A, (x + w - e) / A, 1 - (y + e) / A]; };
function disegni(N) {
  return canvasTex(A, A, g => {
    const in_ = (k, fn) => { const [x, y, w, h] = Z[k]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); fn(w, h); g.restore(); }, fondo = (c, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
    in_('c0', (w, h) => { fondo(BLU, w, h); g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.roundRect(13, 13, w - 26, h - 26, 18); g.stroke(); if (N) { riga(g, 'FORZA', w / 2, 58, w - 90, 62, '#fff'); riga(g, N + '!', w / 2, 139, w - 66, 132, '#fff', 1.5); } else riga(g, 'FORZA!', w / 2, h / 2 + 6, w - 80, 170, '#fff', 1.5); });
    in_('c1', (w, h) => { fondo(GIALLO, w, h); g.fillStyle = NERO; for (const x of [0, w - 58]) { g.save(); g.beginPath(); g.rect(x, 0, 58, h); g.clip(); for (let y = -80; y < h + 60; y += 54) { g.beginPath(); g.moveTo(x, y + 58); g.lineTo(x + 58, y); g.lineTo(x + 58, y + 27); g.lineTo(x, y + 85); g.fill(); } g.restore(); } if (N) { riga(g, 'VAI', w / 2, 60, 330, 76, NERO); riga(g, N, w / 2, 145, w - 142, 128, NERO, 1.5); } else riga(g, 'VAI COSÌ', w / 2, h / 2 + 6, w - 150, 170, NERO, 1.5); });
    in_('c2', (w, h) => { fondo('#fbfaf6', w, h); ['#0a8a4e', '#fbfaf6', ROSSO].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 3, h - 30, w / 3 + 1, 30); }); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, h - 32, w, 2); if (N) { riga(g, `DAI ${N}`, w / 2, 62, w - 44, 104, ROSSO, 1.4); riga(g, 'DAI DAI DAI!', w / 2, 142, w - 60, 78, NERO, 1.3); } else riga(g, 'DAI DAI DAI!', w / 2, h / 2 - 8, w - 60, 150, ROSSO, 1.5); });
    in_('c3', (w, h) => { fondo('#e6408f', w, h); g.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(w / 2, h * 1.2); const a = Math.PI * (1 + i / 12), b = a + Math.PI / 24; g.lineTo(w / 2 + Math.cos(a) * 600, h * 1.2 + Math.sin(a) * 600); g.lineTo(w / 2 + Math.cos(b) * 600, h * 1.2 + Math.sin(b) * 600); g.fill(); } if (N) { riga(g, 'GRANDE', w / 2, 58, w - 110, 72, '#fff'); riga(g, N, w / 2, 143, w - 56, 134, '#fff', 1.5); } else riga(g, 'SPINGI!', w / 2, h / 2 + 6, w - 80, 170, '#fff', 1.5); });
    in_('l0', (w, h) => { fondo(TELA, w, h); pieghe(g, 0, 0, w, h); if (N) { pennello(g, N, w / 2, 50, w - 40, 92, '#14509a', 2); pennello(g, 'NON MOLLARE', w / 2, 120, w - 60, 62, '#14509a', 5); } else pennello(g, 'NON MOLLARE', w / 2, h / 2 + 4, w - 40, 112, '#14509a', 2); });
    in_('l1', (w, h) => { fondo(TELA, w, h); pieghe(g, 0, 0, w, h); if (N) { pennello(g, 'TUTTI CON', w / 2 - 30, 42, w - 190, 60, NERO, 7); pennello(g, N, w / 2, 110, w - 40, 92, '#b3122a', 9); g.fillStyle = '#b3122a'; cuore(g, w - 62, 42, 24); } else pennello(g, 'SEI TUTTI NOI', w / 2, h / 2 + 4, w - 40, 108, '#b3122a', 9); });
    in_('arco', (w, h) => { fondo('#fbfaf6', w, h); g.fillStyle = BLU; g.fillRect(0, 0, w, 11); g.fillRect(0, h - 11, w, 11); riga(g, N ? `${N}, SEI TUTTI NOI!` : 'NON SI MOLLA!', w / 2, h / 2 + 5, w - 60, 112, BLU, 1.4); });
    const M = N ? [['W', N], [N, null], ['SPINGI', N], ['DAI', N]] : [['DAI', 'DAI'], ['VAI', null], ['SPINGI', null], ['FORZA', null]], TINTE = [['#ffffff', ROSSO], ['#ffd6e6', '#b3122a'], ['#ffe14a', NERO], ['#d9f1ff', '#14509a']];
    M.forEach(([a, b], i) => in_('m' + i, (w, h) => { fondo(TINTE[i][0], w, h); const c = TINTE[i][1]; if (b) { pennello(g, a, w / 2, 48, w - 60, 72, c, i + 3); pennello(g, b, w / 2, 118, w - 26, 84, c, i + 13); } else { pennello(g, a, w / 2, 56, w - 26, 88, c, i + 3); g.fillStyle = c; cuore(g, w / 2, 126, 26); } }));
    [[BLU, '#fff'], [GIALLO, NERO]].forEach(([f, t], i) => in_('b' + i, (w, h) => { fondo(f, w, h); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(0, 0, 40, h); riga(g, N || (i ? 'VAI!' : 'FORZA'), w / 2 + 16, h / 2 + 5, w - 96, 116, t, 1.5); }));
  }, 4);
}
const PAROLE = ['', 'FORZA', 'VAI', 'DAI', 'SU', 'GRANDE', 'SPINGI', 'NON', 'MOLLARE', '♥', '^', 'W', 'ORA', 'TUTTI', 'CON', '!!!'];
const FRASI = [[1, 0], [2, 0], [0, 9], [3, 3, 0], [5, 0], [0, 7, 8], [6, 0], [11, 0], [13, 14, 0], [10, 0, 10], [4, 4, 0], [12, 0, 15]], ANONIME = [[1], [2, 2, 2], [3, 3], [7, 8], [4, 4, 4], [10, 9], [6], [2, 10]], VERNICE = [[0.95, 0.95, 0.93], [0.95, 0.95, 0.93], [0.98, 0.82, 0.16], [0.95, 0.95, 0.93], [0.98, 0.56, 0.72]];
function vernice(N) { // sedici parole in una griglia 4 × 4, allungate dalla prospettiva: si leggono da chi arriva
  return canvasTex(A, A, g => {
    const c = A / 4; g.fillStyle = g.strokeStyle = '#fff'; g.lineJoin = 'round'; PAROLE.forEach((p, k) => {
      const t = k ? p : N; if (!t) return; const x = (k % 4) * c, y = Math.floor(k / 4) * c; g.save(); g.beginPath(); g.rect(x + 2, y + 2, c - 4, c - 4); g.clip(); g.translate(x + c / 2, y + c / 2);
      if (t === '♥') cuore(g, 0, 4, 84); else if (t === '^') { g.lineWidth = 30; for (const d of [-70, 0, 70]) { g.beginPath(); g.moveTo(-84, d + 34); g.lineTo(0, d - 26); g.lineTo(84, d + 34); g.stroke(); } } else { g.font = F(700, 262); g.textAlign = 'center'; g.textBaseline = 'middle'; g.scale(Math.min(1.5, (c - 14) / g.measureText(t).width), 1.06); g.fillText(t, 0, 14); }
      g.restore();
    });
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9000; i++) { g.globalAlpha = Math.random() * 0.5; g.fillRect(Math.random() * A, Math.random() * A, 1 + Math.random() * 3, 1 + Math.random() * 7); } // la grana dell'asfalto mangia la vernice
  }, 8);
}

// ---- Forme: asse z verso chi arriva, x verso destra ----
const T1 = [1, 1, 1], PALO = [0.60, 0.62, 0.64], LEGNO = [0.62, 0.50, 0.36];
const pannello = (k, x0, y0, x1, y1, z, zona, modo = 1) => { k.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1], T1, modo, zona); k.quad([x1, y0, z - 0.03], [x0, y0, z - 0.03], [x0, y1, z - 0.03], [x1, y1, z - 0.03], [0, 0, -1], T1, modo, zona); };
function telo(k, x0, y0, x1, y1, z, zona, onda, n = 9) { for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, X = f => x0 + (x1 - x0) * f, U = f => zona[0] + (zona[2] - zona[0]) * f, m = 6 + onda; k.quad([X(a), y0, z], [X(b), y0, z], [X(b), y1, z], [X(a), y1, z], [0, 0, 1], T1, m, [U(a), zona[1], U(b), zona[3]]); k.quad([X(b), y0, z - 0.02], [X(a), y0, z - 0.02], [X(a), y1, z - 0.02], [X(b), y1, z - 0.02], [0, 0, -1], T1, m, [U(1 - b), zona[1], U(1 - a), zona[3]]); } }
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), PELLE = ['#f1c8a4', '#d9a07a', '#c08a63', '#8a5638', '#e8bd9a'].map(hex), MAGLIE = ['#c8102e', '#f7c600', '#0b57a4', '#ffffff', '#1f8a5b', '#e6408f', '#2b2d31', '#f08a24', '#8fc7ea'].map(hex), CALZONI = ['#2c3a55', '#1f2226', '#8a7a62', '#4a5563', '#5b2f3a'].map(hex), CHIOME = ['#2b211b', '#4a3526', '#8b6a3f', '#1d1a18', '#a8a39c', '#6b3a22'].map(hex);
// Una persona alta circa 1,75 m. braccia: 'su', 'cartello', 'lato' (regge un telo), 'mani' (batte le mani).
function persona(k, x, z, n, braccia, fase, verso = 1) {
  const q = braccia === 'lato' ? 0 : 2 + Math.min(0.98, fase), c = j => caso(n * 13 + j), pelle = PELLE[Math.floor(c(1) * PELLE.length)], maglia = MAGLIE[(n * 4 + Math.floor(c(2) * 3)) % MAGLIE.length], calzoni = CALZONI[(n * 2 + Math.floor(c(3) * 2)) % CALZONI.length], chioma = CHIOME[Math.floor(c(4) * CHIOME.length)], h = 0.94 + 0.12 * c(5), g = 0.92 + 0.2 * c(6), P = (a, b, d) => [x + a * g, b * h, z + d], t = (l, col, lati) => k.tubo(l, col, lati, q);
  for (const s of [-1, 1]) { t([{ p: P(s * 0.10, 0.10, 0), a: 0.052 }, { p: P(s * 0.095, 0.48, 0.02), a: 0.062 }, { p: P(s * 0.085, 0.90, 0), a: 0.088 }], calzoni, 6); t([{ p: P(s * 0.10, 0.05, -0.08), a: 0.045 }, { p: P(s * 0.105, 0.045, 0.06), a: 0.05 }, { p: P(s * 0.11, 0.03, 0.17), a: 0.03 }], [0.9, 0.9, 0.88], 5); }
  t([{ p: P(0, 0.84, 0), a: 0.175, b: 0.12 }, { p: P(0, 1.02, 0), a: 0.165, b: 0.115 }, { p: P(0, 1.24, 0), a: 0.20, b: 0.125 }, { p: P(0, 1.40, 0), a: 0.205, b: 0.105 }, { p: P(0, 1.47, 0), a: 0.10, b: 0.075 }], maglia, 8); t([{ p: P(0, 1.44, 0), a: 0.052 }, { p: P(0, 1.56, 0.01), a: 0.05 }], pelle, 6); k.palla(P(0, 1.645, 0.015), [0.088, 0.115, 0.10], pelle, q); k.palla(P(0, 1.668, -0.008), [0.099, 0.115, 0.108], chioma, q, 8, 3, Math.PI * 0.52);
  for (const s of [-1, 1]) {
    const [e, m] = braccia === 'su' ? [[s * 0.33, 1.58, 0.03], [s * (0.27 + 0.12 * c(7)), 1.86, 0.07]] : braccia === 'cartello' ? [[s * 0.31, 1.50, 0.10], [s * 0.30, 1.80, 0.13]] : braccia === 'mani' ? [[s * 0.27, 1.22, 0.14], [s * 0.045, 1.38, 0.30]] : s === verso ? [[s * 0.31, 1.40, 0.10], [s * 0.37, 1.64, 0.12]] : [[s * 0.25, 1.17, 0.05], [s * 0.19, 1.02, 0.18]];
    t([{ p: P(s * 0.185, 1.39, 0), a: 0.058 }, { p: P(...e), a: 0.045 }], maglia, 6); t([{ p: P(...e), a: 0.042 }, { p: P(...m), a: 0.033 }], pelle, 5); k.palla(P(m[0], m[1] + 0.035, m[2]), [0.042, 0.05, 0.036], pelle, q, 5, 4);
  }
}
const palo = (k, x, h, z = -0.10, r = 0.035, col = PALO) => k.box(x - r, -0.5, z - r, x + r, h, z + r, col);
// Ogni forma occupa in larghezza da 0 a 3,3 m, con lo zero verso la strada (s = lato: 1 destra, −1 sinistra).
const FORME = {
  cartellone(k, s, v) { const x0 = Math.min(s * 0.05, s * 3.25), x1 = x0 + 3.2; palo(k, x0 + 0.35, 2.05); palo(k, x1 - 0.35, 2.05); k.box(x0 - 0.04, 0.70, -0.055, x1 + 0.04, 2.13, -0.012, PALO); k.quad([x0, 0.74, 0.005], [x1, 0.74, 0.005], [x1, 2.09, 0.005], [x0, 2.09, 0.005], [0, 0, 1], T1, 1, uv('c' + v % 4)); k.quad([x1, 0.74, -0.15], [x0, 0.74, -0.15], [x0, 2.09, -0.15], [x1, 2.09, -0.15], [0, 0, -1], T1, 1, uv('c' + (v + 1) % 4)); },
  lenzuolo(k, s, v) { const m = s * 1.65; persona(k, m - 1.60, -0.06, v * 7 + 1, 'lato', 0, 1); persona(k, m + 1.60, -0.06, v * 7 + 2, 'lato', 0, -1); telo(k, m - 1.36, 0.86, m + 1.36, 1.72, 0.05, uv('l' + v % 2), 0.45); if (v % 3) persona(k, m + 0.2, -0.75, v * 7 + 3, 'su', caso(v)); },
  tifosi(k, s, v) {
    const n = 3 + v % 2; for (let i = 0; i < n; i++) { const x = s * (0.45 + i * 0.78), z = (caso(v * 5 + i) - 0.5) * 0.7, f = caso(v * 3 + i), cart = i === 1 || (i === 3 && v % 3 === 0); persona(k, x, z, v * 11 + i, cart ? 'cartello' : caso(v + i * 7) < 0.55 ? 'su' : 'mani', f); if (cart) { const y = 1.74, zc = z + 0.16, u = uv('m' + (v + i) % 4), q = 4 + Math.min(0.98, f); k.quad([x - 0.46, y, zc], [x + 0.46, y, zc], [x + 0.46, y + 0.60, zc], [x - 0.46, y + 0.60, zc], [0, 0, 1], T1, q, u); k.quad([x + 0.46, y, zc - 0.012], [x - 0.46, y, zc - 0.012], [x - 0.46, y + 0.60, zc - 0.012], [x + 0.46, y + 0.60, zc - 0.012], [0, 0, -1], LEGNO, 2 + Math.min(0.98, f)); } }
  },
  bandiere(k, s, v) { for (let i = 0; i < 2; i++) { const x = s * (0.7 + i * 1.7), u = uv('b' + (v + i) % 2), H = 3.5; palo(k, x - 0.36, H, 0, 0.018, [0.2, 0.21, 0.22]); const n = 7, larga = f => 0.72 * (f > 0.82 ? Math.sqrt(Math.max(0, 1 - ((f - 0.82) / 0.18) ** 2)) * 0.8 + 0.2 : 1); for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n, y = f => 0.62 + 2.86 * f, V = f => u[0] + (u[2] - u[0]) * f, X = f => x - 0.34 + larga(f); for (const e of [1, -1]) { const p = [[x - 0.34, y(a), e * 0.006], [X(a), y(a), e * 0.006], [X(b), y(b), e * 0.006], [x - 0.34, y(b), e * 0.006]], q = e > 0 ? p : [p[1], p[0], p[3], p[2]], o = k.p.length / 3; k.quad(...q, [0, 0, e], T1, 6.4); const W = (g, f) => u[3] - (u[3] - u[1]) * (e > 0 ? g : 1 - g), c = larga(a) / 0.72, d = larga(b) / 0.72, t = e > 0 ? [[V(a), W(0)], [V(a), W(c)], [V(b), W(d)], [V(b), W(0)]] : [[V(a), W(c)], [V(a), W(0)], [V(b), W(0)], [V(b), W(d)]]; k.u.splice(o * 2, 8, ...t.flat()); } } } },
};
const GIRO = ['cartellone', 'tifosi', 'bandiere', 'cartellone', 'lenzuolo'];
function transenne(k, s, v, ds, dir, zona = i => uv('c' + (v + i + 4) % 4)) { for (let i = -1; i <= 1; i++) { const x = i * 2.36, a = x - 1.14, b = x + 1.14, u = zona(i); k.box(a, 1.02, -0.02, b, 1.07, 0.02, PALO); for (const p of [a, b - 0.04]) { k.box(p, 0, -0.02, p + 0.04, 1.04, 0.02, PALO); k.box(p, 0, -0.27, p + 0.04, 0.035, 0.27, PALO); } pannello(k, a + 0.05, 0.14, b - 0.05, 1.0, 0.035, u); k.quad([b - 0.05, 0.14, -0.035], [a + 0.05, 0.14, -0.035], [a + 0.05, 1.0, -0.035], [b - 0.05, 1.0, -0.035], [0, 0, -1], T1, 1, u); } }

// Cartelloni pubblicitari. d: lato della strada rispetto a chi arriva, n: annuncio.
const FERRO = [0.40, 0.43, 0.46], RETRO = [0.52, 0.55, 0.58];
function quadro(k, x0, y0, x1, y1, z) { k.quad([x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0], [0, 0, 1], T1, 1, z); const b = 0.07; k.box(x0 - b, y0 - b, -0.12, x1 + b, y1 + b, -0.015, RETRO); }
function grande(k, d, n) { const m = d * 3.1, g = [0.36, 0.39, 0.42]; quadro(k, m - 3, 2.1, m + 3, 5.1, uvAnnuncio('poster', n)); for (const e of [-1.9, 1.9]) { k.box(m + e - 0.11, -0.8, -0.34, m + e + 0.11, 5.0, -0.12, g); } for (const e of [-2, 0, 2]) { k.box(m + e - 0.02, 5.17, -0.1, m + e + 0.02, 5.3, 0.62, g); k.box(m + e - 0.16, 5.22, 0.50, m + e + 0.16, 5.31, 0.70, [0.9, 0.9, 0.86]); } }
function medio(k, d, n) { const m = d * 1.7; quadro(k, m - 1.6, 0.8, m + 1.6, 2.4, uvAnnuncio('poster', n)); for (const e of [-1.1, 1.1]) k.box(m + e - 0.04, -0.5, -0.2, m + e + 0.04, 2.35, -0.12, FERRO); }
function manifesto(k, d, n) { const m = d * 0.75, u = uvAnnuncio('manifesto', n), v = uvAnnuncio('manifesto', n + 1); k.box(m - 0.68, 0.42, -0.10, m + 0.68, 2.52, 0.10, FERRO); k.box(m - 0.45, -0.4, -0.08, m + 0.45, 0.42, 0.08, FERRO); k.quad([m - 0.6, 0.56, 0.105], [m + 0.6, 0.56, 0.105], [m + 0.6, 2.36, 0.105], [m - 0.6, 2.36, 0.105], [0, 0, 1], T1, 1, u); k.quad([m + 0.6, 0.56, -0.105], [m - 0.6, 0.56, -0.105], [m - 0.6, 2.36, -0.105], [m + 0.6, 2.36, -0.105], [0, 0, -1], T1, 1, v); }
function barriera(k, n) { transenne(k, 0, 0, 0, 0, i => uvAnnuncio('transenna', n + i + 4)); }

// I disegni dipendono solo dal nome: si preparano mentre si è nel menu e restano buoni per tutte le uscite.
let pronti = null;
export function disegniTifo(world, nome) {
  const N = nomeTifo(nome); if (pronti?.N === N) return pronti; pronti?.tc.dispose(); pronti?.tv.dispose(); pronti = { N, tc: disegni(N), tv: vernice(N), tp: pronti?.tp || canvasTex(A, A, disegnaAnnunci, 8) }; for (const t of [pronti.tc, pronti.tv, pronti.tp]) world.renderer.initTexture(t); return pronti; // subito sulla scheda grafica: nessuno scatto al primo cartellone
}
// Gli archi dei quartieri: otto scritte, una per riga, in un'immagine preparata solo per il giro dei tre stadi.
let archi = null; const ARCO = [['#7f1a2b', '#f3ead8'], ['#0b57a4', '#ffffff'], ['#c8202a', '#ffffff'], ['#138a56', '#ffffff'], ['#f7c600', '#1b1d1f'], ['#0b57a4', '#ffd21a'], ['#ffffff', '#c8202a'], ['#17181b', '#f4f5f6']];
export function telaArchi(world, N) {
  if (archi?.N === N) return archi.t; archi?.t.dispose(); archi = { N, t: canvasTex(A, A, g => ARCHI.forEach(([, , con, senza], i) => { const y = i * 128, [fondo, col] = ARCO[i]; g.fillStyle = fondo; g.fillRect(0, y, A, 128); g.fillStyle = col; g.fillRect(0, y + 7, A, 4); g.fillRect(0, y + 117, A, 4); riga(g, N ? con.replace('{N}', N) : senza, A / 2, y + 67, A - 60, 96, col, 1.5); }), 4) }; world.renderer.initTexture(archi.t); return archi.t;
}
export class Tifo {
  constructor(world, route, nome) {
    this.w = world; this.route = route; this.piano = world.piano; this.vivi = new Map(); this.qui = null;
    const { N, tc, tv, tp } = disegniTifo(world, nome); this.N = N; const k = () => { const q = new Kit(); q.quad([0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 1, 0], T1, 1); return q; }, a = k().mesh(world.light, tc, { lit: 0.74 }), b = k().mesh(world.light, tv, { alpha: true, decal: true, side: THREE.DoubleSide }); this.mc = a.material; this.mv = b.material; const c = k().mesh(world.light, tp, { lit: 0.72 }); this.mp = c.material; if (route.E) { const d = k().mesh(world.light, telaArchi(world, N), { lit: 0.72 }); this.ma = d.material; d.geometry.dispose(); } for (const m of [a, b, c]) m.geometry.dispose(); this.mv.uniforms.uA.value = 1;
  }
  // Tiene in scena ciò che sta vicino al ciclista. dir: verso di marcia, che si inverte in fondo ai percorsi non chiusi.
  aggiorna(s, dir) {
    const q = Math.floor(s / 25) * dir, n = this.w.posti.size; if (q === this.qui && n === this.visti && this.w.epoch === this.ep) return; this.qui = q; this.visti = n; this.ep = this.w.epoch; const L = this.route.length, lung = d => (this.route.closed ? Math.min(Math.abs(d), L - Math.abs(d)) : Math.abs(d));
    this.cura('s', this.piano.scritte, 130, 170, s, dir, lung, x => this.scritta(x, dir)); this.cura('c', this.piano.cart, 330, 380, s, dir, lung, x => { const p = this.w.posti.get(x.v); return p ? this.cartello(x, p, dir) : null; });
  }
  cura(t, lista, dentro, fuori, s, dir, lung, crea) {
    for (const x of lista) { const k = t + x.v, m = this.vivi.get(k), d = lung(x.s - s); if (m && (d > fuori || m.dir !== dir)) { this.togli(k, m); } if (d < dentro && !this.vivi.has(k)) { const n = crea(x); if (n) { n.dir = dir; this.w.scene.add(n); n.updateMatrixWorld(true); n.matrixAutoUpdate = false; this.vivi.set(k, n); } } }
  }
  togli(k, m) { this.w.scene.remove(m); m.geometry.dispose(); this.vivi.delete(k); }
  scritta({ s, v }, dir) {
    const T = this.N ? FRASI : ANONIME, f = T[v % T.length], n = f.length * 4, L = 3.3 * f.length, larga = at(this.route, s).width || 6, w = larga > 5 ? Math.min(3.1, larga * 0.44) : Math.min(3.1, larga * 0.8), off = larga > 5 ? 1.35 : 0, V = [], k = new Kit(), R = this.route, len = R.length;
    for (let i = 0; i <= n; i++) { let a = s + dir * L * i / n; a = R.closed ? ((a % len) + len) % len : Math.max(0, Math.min(len, a)); const p = at(R, a), tx = p.tx * dir, tz = p.tz * dir; for (const e of [-w / 2, w / 2]) V.push([p.x - tz * (off + e), p.y + 0.012 + (p.flags & F_STADIO ? 0.04 : 0), p.z + tx * (off + e)]); }
    const c = V[0], col = VERNICE[v % VERNICE.length]; for (let i = 0; i < n; i++) { const j = f[i >> 2], x = (j % 4) / 4, y = 1 - (Math.floor(j / 4) + 1) / 4, b = (i % 4) / 4, z = [x, y + b / 4, x + 0.25, y + (b + 0.25) / 4], q = [V[i * 2], V[i * 2 + 1], V[i * 2 + 3], V[i * 2 + 2]].map(a => [a[0] - c[0], a[1] - c[1], a[2] - c[2]]); k.quad(...q, [0, 1, 0], j === 9 ? [0.86, 0.16, 0.24] : j === 0 || f.length < 3 ? col : VERNICE[0], 1, z); }
    const m = k.mesh(this.w.light, null, { mat: this.mv, decal: true }); m.position.set(...c); return m;
  }
  cartello({ i, s, v, pub, arco }, [lato, forma, y], dir) {
    const p = at(this.route, s), k = new Kit(), d = dir * lato, w = (p.width || 6) / 2; if (dir < 0) { p.tx = -p.tx; p.tz = -p.tz; } // chi torna indietro vede i cartelloni dall'altra parte, sempre rivolti a lui
    if (pub !== undefined) { const m = face((forma === 1 ? barriera(k, pub) : forma === 3 ? grande(k, d, pub) : forma === 4 ? manifesto(k, d, pub) : medio(k, d, pub), k.mesh(this.w.light, null, { mat: this.mp })), p, d * (w + (forma === 1 ? 0.55 : forma === 3 ? 1.5 : 0.75)), y - p.y); m.rotation.y -= d * (forma === 1 ? Math.PI / 2 : 0.2); return m; }
    if (arco !== undefined) { const x = w + 0.75, G = [0.86, 0.87, 0.88], b = 1 - arco / 8, z = [0.002, b - 0.123, 0.998, b - 0.002]; for (const e of [-1, 1]) { k.box(e * x - 0.11, -0.8, -0.11, e * x + 0.11, 6.75, 0.11, G); k.box(e * x - 0.55, -0.1, -0.4, e * x + 0.55, 0.32, 0.4, [0.30, 0.32, 0.35]); } telo(k, -x + 0.11, 5.05, x - 0.11, 6.6, 0.08, z, 0.25, 16); return face(k.mesh(this.w.light, null, { mat: this.ma }), p, 0, 0); }
    if (forma === 2) { const x = w + 0.95; for (const e of [-1, 1]) k.box(e * x - 0.05, -0.8, -0.05, e * x + 0.05, 5.95, 0.05, PALO); telo(k, -x + 0.05, 4.75, x - 0.05, 5.85, 0.06, uv('arco'), 0.35, 14); return face(k.mesh(this.w.light, null, { mat: this.mc }), p, 0, 0); }
    if (forma === 1) { transenne(k, d, v); const m = face(k.mesh(this.w.light, null, { mat: this.mc }), p, d * (w + 0.55), y - p.y); m.rotation.y -= d * Math.PI / 2; return m; }
    FORME[GIRO[v % GIRO.length]](k, d, v); const m = face(k.mesh(this.w.light, null, { mat: this.mc }), p, d * (w + 0.75), y - p.y); m.rotation.y -= d * 0.2; return m;
  }
  dispose() { for (const [k, m] of [...this.vivi]) this.togli(k, m); this.mc.dispose(); this.mv.dispose(); this.mp.dispose(); this.ma?.dispose(); }
}
