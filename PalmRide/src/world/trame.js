// Texture calcolate, non scaricate: rumore ripetibile e facciate delle case. Si preparano nel worker, fuori dal filo dell'interfaccia.
// ---- Trama di rumore ripetibile: R fine, G media, B nuvole ----
export const LATO = 256;
const caso = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
export function rumore() {
  const N = LATO, d = new Uint8Array(N * N * 4).fill(255), I = new Uint16Array(N), J = new Uint16Array(N), A = new Float32Array(N), S = new Float32Array(N * N);
  const ottava = (p, s, k) => { // un reticolo p × p interpolato, sommato con peso k
    const T = new Float32Array(p * p); for (let y = 0; y < p; y++) for (let x = 0; x < p; x++) T[y * p + x] = caso(x, y, s);
    for (let x = 0; x < N; x++) { const u = x * p / N; I[x] = u; const a = u - I[x]; A[x] = a * a * (3 - 2 * a); J[x] = (I[x] + 1) % p; }
    for (let y = 0; y < N; y++) { const r = I[y] * p, q = J[y] * p, b = A[y]; for (let x = 0; x < N; x++) { const i = I[x], j = J[x], a = A[x], t = T[r + i] + (T[r + j] - T[r + i]) * a; S[y * N + x] += k * (t + (T[q + i] + (T[q + j] - T[q + i]) * a - t) * b); } }
  };
  [[[128, 1, 0.45], [64, 2, 0.35], [22, 3, 0.2]], [[7, 4, 0.40], [17, 5, 0.32], [41, 6, 0.28]], [[5, 7, 0.5], [11, 8, 0.27], [23, 9, 0.15], [47, 10, 0.08]]].forEach((l, c) => { S.fill(0); for (const o of l) ottava(...o); for (let i = 0; i < N * N; i++) d[i * 4 + c] = 255 * S[i]; });
  return d;
}
// La grana larga del suolo (canale G, 72 m di periodo) in tre misure, da stendere sulle tele dipinte. Vale 0,80…1,20, qui diviso 1,2.
export function grana(d) {
  let N = LATO, v = Float32Array.from({ length: N * N }, (_, i) => d[i * 4 + 1] / 255); const out = [];
  for (; N >= 64; N >>= 1) {
    const c = new OffscreenCanvas(N, N), g = c.getContext('2d', { willReadFrequently: true }), m = g.createImageData(N, N); for (let i = 0; i < N * N; i++) { m.data[i * 4] = m.data[i * 4 + 1] = m.data[i * 4 + 2] = Math.round(255 * (0.80 + 0.40 * v[i]) / 1.2); m.data[i * 4 + 3] = 255; } g.putImageData(m, 0, 0); out.push(c);
    const M = N >> 1, w = new Float32Array(M * M); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const p = 2 * y * N + 2 * x; w[y * M + x] = (v[p] + v[p + 1] + v[p + N] + v[p + N + 1]) / 4; } v = w;
  }
  return out;
}

// ---- Facciate: un modulo di 3 × 3,1 m per strato, ripetuto sui muri. L'alfa segna i vetri. ----
// ---- Pubblico: una persona dalla cintola in su, disegnata una volta e ripetuta con vestiti, capelli e gesti diversi ----
const PELLE = ['#e6b796', '#d6a17d', '#c69170', '#8f6244', '#ecc6a8', '#dba888'], CHIOMA = ['#2b211b', '#3d2c20', '#5b4029', '#1d1a18', '#8f8a84', '#a5762f', '#6b4c30'];
const TIFO = {
  granata: { maglie: ['#7f1a2b', '#7f1a2b', '#8f2033', '#6a1523', '#9a2a3c', '#23262c', '#2c3340', '#e9e4da', '#6f7682', '#3b4a63', '#a39482'], sciarpe: [['#7f1a2b', '#efe8dc'], ['#8f2033', '#d9b13c']] },
  chiaro: { maglie: ['righe', 'righe', 'righe', 'righe', '#1b1d20', '#26292e', '#f3f4f5', '#f3f4f5', '#dfe2e5', '#3c424b', '#5a6270'], sciarpe: [['#17181b', '#f4f5f6'], ['#f4f5f6', '#17181b']] },
  roma: { maglie: ['#8c1b2b', '#8c1b2b', '#9b2434', '#791624', '#e9a51f', '#f0b32c', '#23262c', '#2c3340', '#e9e4da', '#6f7682', '#8c1b2b'], sciarpe: [['#8c1b2b', '#f0ae25'], ['#f0ae25', '#8c1b2b']] },
  misto: { maglie: ['#d62828', '#c8202a', '#e03131', '#f28c28', '#ff9f1c', '#1f6fb2', '#2a4d8f', '#ffffff', '#f4f4f0', '#ffd23f', '#1c1f24', '#3b4048', '#2f8f5b', '#e7d8c0'], sciarpe: [['#d2222a', '#ffffff'], ['#17181b', '#ffd23f']] }, // gran premio: colori di tutti
};
const scuro = (h, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
// x: centro, y: seduta, s: pixel per metro.
function spettatore(g, x, y, s, t, r) {
  const u = v => v * s, w = 0.92 + 0.16 * r(), h = 0.95 + 0.12 * r(), pelle = PELLE[Math.floor(r() * PELLE.length)], chioma = CHIOMA[Math.floor(r() * CHIOMA.length)], m = t.maglie[Math.floor(r() * t.maglie.length)], righe = m === 'righe', col = righe ? '#f0f1f2' : m, gesto = r(), Y = v => y - u(v * h), X = v => x + u(v * w), forma = (c, r1, ...p) => { g.fillStyle = c; g.beginPath(); g.roundRect(...p, r1); g.fill(); }, tratto = (c, l, ...p) => { g.strokeStyle = c; g.lineWidth = u(l); g.beginPath(); g.moveTo(...p[0]); for (const q of p.slice(1)) g.lineTo(...q); g.stroke(); };
  forma('#25282e', u(0.05), X(-0.19), Y(0.22), u(0.38 * w), u(0.26)); g.lineCap = g.lineJoin = 'round';
  g.save(); g.beginPath(); g.moveTo(X(-0.17), Y(0.12)); g.lineTo(X(-0.225), Y(0.60)); g.quadraticCurveTo(X(-0.20), Y(0.72), X(-0.07), Y(0.745)); g.lineTo(X(0.07), Y(0.745)); g.quadraticCurveTo(X(0.20), Y(0.72), X(0.225), Y(0.60)); g.lineTo(X(0.17), Y(0.12)); g.closePath(); g.fillStyle = col; g.fill(); g.clip();
  if (righe) { g.fillStyle = '#1a1b1e'; for (let i = -2; i <= 2; i++) g.fillRect(X(i * 0.112 - 0.028), Y(0.8), u(0.056 * w), u(0.8)); } const l = g.createLinearGradient(0, Y(0.76), 0, Y(0.1)); l.addColorStop(0, 'rgba(255,255,255,.16)'); l.addColorStop(0.45, 'rgba(0,0,0,0)'); l.addColorStop(1, 'rgba(0,0,0,.36)'); g.fillStyle = l; g.fillRect(X(-0.3), Y(0.8), u(0.6 * w), u(0.8)); g.restore();
  const br = righe ? '#26282c' : scuro(m, 0.84), sc = t.sciarpe[Math.floor(r() * 2)]; let mani = null;
  if (gesto < 0.24) { const a = 0.24 + 0.1 * r(), b = 1.10 + 0.08 * r(); for (const e of [-1, 1]) { tratto(br, 0.085, [X(e * 0.19), Y(0.64)], [X(e * 0.29), Y(0.86)]); tratto(pelle, 0.062, [X(e * 0.29), Y(0.87)], [X(e * a), Y(b)]); } mani = null; } // braccia in alto
  else if (gesto < 0.34) mani = sc; // sciarpa tesa sopra la testa
  else if (gesto < 0.56) for (const e of [-1, 1]) { tratto(br, 0.085, [X(e * 0.20), Y(0.62)], [X(e * 0.25), Y(0.36)]); tratto(pelle, 0.06, [X(e * 0.25), Y(0.36)], [X(e * 0.03), Y(0.52)]); } // batte le mani
  else for (const e of [-1, 1]) tratto(br, 0.085, [X(e * 0.205), Y(0.62)], [X(e * 0.23), Y(0.34)], [X(e * 0.11), Y(0.20)]);
  forma(scuro(pelle, 0.8), u(0.02), X(-0.045), Y(0.80), u(0.09 * w), u(0.1)); const T = (c, a, b, dx = 0, dy = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(X(dx), Y(0.905 + dy), u(a), u(b), 0, 0, 7); g.fill(); }; T(chioma, 0.098, 0.122, 0, 0.014); T(pelle, 0.080, 0.100, 0, -0.012); g.save(); g.beginPath(); g.rect(X(-0.12), Y(1.04), u(0.24 * w), u(0.085)); g.clip(); if (r() < 0.14) T(sc[0], 0.100, 0.118, 0, 0.006); else T(chioma, 0.094, 0.112, 0, 0.006); g.restore();
  if (gesto > 0.8) { forma(sc[0], u(0.03), X(-0.115), Y(0.79), u(0.23 * w), u(0.075)); forma(sc[1], 0, X(-0.03), Y(0.785), u(0.06 * w), u(0.065)); } // sciarpa al collo
  if (mani) { const a = Y(1.13), b = u(0.095); for (let i = 0; i < 8; i++) { g.fillStyle = sc[i % 2]; g.fillRect(X(-0.32 + i * 0.08), a, u(0.082 * w), b); } for (const e of [-1, 1]) { tratto(br, 0.08, [X(e * 0.19), Y(0.64)], [X(e * 0.32), Y(0.84)]); tratto(pelle, 0.06, [X(e * 0.32), Y(0.85)], [X(e * 0.315), Y(1.08)]); } }
}
const dado = k => () => (k = (k * 16807) % 2147483647) / 2147483647;
// Otto strisce da 10 metri per 1,25: le prime quattro chiare, le altre granata. Una striscia, una fila.
export function folla(tipo) {
  const c = new OffscreenCanvas(1024, 1024), g = c.getContext('2d'), s = 102.4, r = dado(11); for (let f = 0; f < 8; f++) { const t = TIFO[tipo] ? TIFO[tipo] : f < 4 ? TIFO.chiaro : TIFO.granata, y = (f + 1) * 128; g.save(); g.beginPath(); g.rect(0, y - 127, 1024, 126); g.clip(); const posti = Array.from({ length: 20 }, (_, i) => i).filter(() => r() < 0.93); for (const i of posti.sort(() => r() - 0.5)) { const x = (i + 0.5 + (r() - 0.5) * 0.24) * 51.2, k = Math.floor(r() * 2e9); spettatore(g, x, y, s, t, dado(k + 1)); if (x < 40) spettatore(g, x + 1024, y, s, t, dado(k + 1)); if (x > 984) spettatore(g, x - 1024, y, s, t, dado(k + 1)); } g.restore(); }
  return c.transferToImageBitmap();
}
// Le stesse persone viste da lontano: otto file da sedici posti in un modulo che si ripete.
function spalti(g, t, tinte) { sedili(g, tinte); const r = dado(7); for (let y = 0; y < 9; y++) for (let x = 0; x < 16; x++) if (r() < 0.86) { const k = Math.floor(r() * 2e9), X = x * 8 + 4 + (r() - 0.5) * 2; for (const d of X < 6 ? [0, 128] : X > 122 ? [0, -128] : [0]) spettatore(g, X + d, y * 16 + 10, 15.5, t, dado(k + 1)); } }
function sedili(g, tinte) { // otto file di sedici seggiolini, ognuna sul suo gradone
  const r = dado(5), forma = (c, q, ...p) => { g.fillStyle = c; g.beginPath(); g.roundRect(...p, q); g.fill(); }; g.fillStyle = '#a9abad'; g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 8; y++) { const b = y * 16; g.fillStyle = '#c2c3c4'; g.fillRect(0, b, 128, 3.4); g.fillStyle = 'rgba(28,30,34,.55)'; g.fillRect(0, b + 13, 128, 3); for (let x = 0; x < 16; x++) { const c = tinte[Math.floor(r() * tinte.length)], a = x * 8; forma('rgba(20,22,26,.35)', 1.2, a + 0.6, b + 4.4, 7, 9.6); forma(c, 1.4, a + 0.9, b + 3, 6.2, 7.6); g.fillStyle = 'rgba(255,255,255,.30)'; g.fillRect(a + 1.6, b + 3.3, 4.8, 0.9); forma(scuro(c, 0.80), 1, a + 0.7, b + 9.8, 6.6, 3.4); } }
}
export const STRATI = 31, TELI = 22; // teli delle transenne: 22 e 23; monumenti: 24 arcata, 25 colonnato, 26 facciata a lesene, 27 mattoni antichi; Olimpico di Roma: 28 pubblico da lontano, 29 seggiolini; 30 palazzi del Foro Italico; 31 case della Riviera
export function facciate() {
  const S = 128, L = STRATI, Q = 2, D = S * Q, all = new Uint8Array(D * D * 4 * L), c = new OffscreenCanvas(D, D), g = c.getContext('2d', { willReadFrequently: true }); g.scale(Q, Q); // disegno a 128, pixel doppi
  const glass = [];
  // Vetro: in alto riflette il cielo, in basso è più scuro, con un riflesso di traverso.
  const pane = (x, y, w, h, col, layer) => {
    const l = g.createLinearGradient(0, y, 0, y + h); l.addColorStop(0, scuro(col, 1.75)); l.addColorStop(0.45, scuro(col, 1.15)); l.addColorStop(1, scuro(col, 0.80)); g.fillStyle = l; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = 'rgba(255,255,255,.13)'; g.beginPath(); g.moveTo(x + w * 0.15, y); g.lineTo(x + w * 0.55, y); g.lineTo(x + w * 0.15, y + h); g.lineTo(x - w * 0.25, y + h); g.fill(); g.restore(); glass.push([layer, x, y, w, h]);
  };
  const draw = [
    () => { // case con persiane
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(120,100,80,.10)'; g.fillRect(0, S - 5, S, 5);
      g.fillStyle = '#e9e3d6'; g.fillRect(39, 27, 50, 70); pane(43, 31, 42, 62, '#56636d', 0); g.fillStyle = '#e4ded2'; g.fillRect(62, 31, 4, 62); g.fillRect(43, 58, 42, 3);
      g.fillStyle = '#789479'; g.fillRect(17, 29, 23, 66); g.fillRect(88, 29, 23, 66); g.fillStyle = '#5b7760'; for (let y = 33; y < 92; y += 5) { g.fillRect(19, y, 19, 2); g.fillRect(90, y, 19, 2); }
      g.fillStyle = '#c9c0ae'; g.fillRect(36, 97, 56, 5); g.fillStyle = 'rgba(60,50,40,.22)'; g.fillRect(36, 102, 56, 3);
    },
    () => { // condomini con balconi
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = '#d8d3c9'; g.fillRect(0, S - 7, S, 7);
      pane(16, 28, 36, 86, '#4d5a65', 1); pane(74, 34, 40, 46, '#566470', 1); g.fillStyle = '#efece4'; g.fillRect(32, 28, 3, 86); g.fillRect(92, 34, 3, 46);
      g.fillStyle = '#c3bdb1'; g.fillRect(6, 84, 58, 34); g.fillStyle = 'rgba(50,46,42,.25)'; g.fillRect(6, 118, 58, 5); g.fillStyle = '#aaa498'; for (let x = 10; x < 62; x += 7) g.fillRect(x, 88, 2, 28);
    },
    () => { // capannoni
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (let x = 0; x < S; x += 8) { g.fillStyle = 'rgba(70,80,86,.13)'; g.fillRect(x, 0, 3, S); } pane(0, 22, S, 24, '#7f929d', 2); g.fillStyle = '#dfe4e6'; for (let x = 0; x < S; x += 32) g.fillRect(x, 22, 3, 24);
    },
    () => { g.fillStyle = '#dfe9ee'; g.fillRect(0, 0, S, S); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) pane(x * 64 + 3, y * 64 + 3, 58, 58, (x + y) % 2 ? '#9db6c4' : '#8aa6b6', 3); },
    () => { // case senza persiane, finestre con cornice
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(120,100,80,.12)'; g.fillRect(0, S - 6, S, 6);
      g.fillStyle = '#f7f3ea'; g.fillRect(35, 24, 58, 76); g.fillStyle = 'rgba(70,60,50,.25)'; g.fillRect(35, 100, 58, 4); pane(42, 31, 44, 62, '#5b6a75', 4); g.fillStyle = '#f2eee4'; g.fillRect(62, 31, 4, 62); g.fillRect(42, 52, 44, 3);
    },
    () => spalti(g, TIFO.chiaro, ['#eceef0', '#e2e5e8', '#f4f5f6']), () => spalti(g, TIFO.granata, ['#7a1e2c', '#6d1826', '#862434']), // pubblico da lontano
    () => sedili(g, ['#eceef0', '#e6e8eb', '#f4f5f6', '#eceef0', '#2b2d31']), () => sedili(g, ['#7a1e2c', '#74192a', '#862434', '#7a1e2c', '#7a1e2c']),
    () => { // sotto la copertura: pannelli, arcarecci ogni due metri, controventi sottili
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (let y = 0; y < 4; y++) { const l = g.createLinearGradient(0, y * 32, 0, y * 32 + 32); l.addColorStop(0, 'rgba(60,72,84,.20)'); l.addColorStop(0.25, 'rgba(60,72,84,.05)'); l.addColorStop(1, 'rgba(60,72,84,0)'); g.fillStyle = l; g.fillRect(0, y * 32, S, 32); g.fillStyle = '#aeb6bd'; g.fillRect(0, y * 32, S, 2.4); g.fillStyle = '#e6eaed'; g.fillRect(0, y * 32 + 2.4, S, 0.8); }
      g.fillStyle = 'rgba(70,82,94,.22)'; for (let x = 0; x < S; x += 32) g.fillRect(x, 0, 1, S); g.strokeStyle = 'rgba(120,130,140,.55)'; g.lineWidth = 1.1; g.beginPath(); for (const [a, b] of [[0, S], [S, 0]]) { g.moveTo(a, 0); g.lineTo(b, S); } g.stroke();
    },
    () => { // scale tra i settori, con il bordo giallo
      g.fillStyle = '#b9babb'; g.fillRect(0, 0, S, S); for (let y = 0; y < 16; y++) { const b = y * 8; g.fillStyle = '#d3d4d4'; g.fillRect(0, b, S, 3.6); g.fillStyle = '#e8b400'; g.fillRect(8, b + 3.4, S - 16, 1.3); g.fillStyle = 'rgba(30,32,36,.42)'; g.fillRect(0, b + 5.8, S, 2.2); } g.fillStyle = '#8f9295'; g.fillRect(0, 0, 7, S); g.fillRect(S - 7, 0, 7, S);
    },
    () => { // lamiera grecata
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (let x = 0; x < S; x += 8) { const l = g.createLinearGradient(x, 0, x + 8, 0); l.addColorStop(0, 'rgba(40,50,60,.30)'); l.addColorStop(0.25, 'rgba(40,50,60,.02)'); l.addColorStop(0.7, 'rgba(40,50,60,.02)'); l.addColorStop(1, 'rgba(40,50,60,.20)'); g.fillStyle = l; g.fillRect(x, 0, 8, S); } g.fillStyle = 'rgba(30,38,46,.34)'; g.fillRect(0, 62, S, 2); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 64, S, 1);
    },
    () => { // pannelli di cemento
      const r = dado(3); g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(80,76,70,${0.03 * r()})`; const a = 4 + 22 * r(); g.fillRect(r() * S, r() * S, a, a * r() * 2); } g.fillStyle = 'rgba(60,58,54,.38)'; for (const x of [0, 64]) g.fillRect(x, 0, 1.6, S); g.fillRect(0, 0, S, 1.6); g.fillStyle = 'rgba(255,255,255,.7)'; for (const x of [0, 64]) g.fillRect(x + 1.6, 0, 0.8, S);
    },
    () => { g.fillStyle = '#3a3d42'; g.fillRect(0, 0, S, S); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { pane(x * 64 + 5, y * 64 + 5, 54, 54, '#fffdf4', 13); g.fillStyle = 'rgba(120,124,130,.5)'; for (let i = 1; i < 4; i++) g.fillRect(x * 64 + 5 + i * 13.5, y * 64 + 5, 1.2, 54); } }, // fari
    () => { // facciata a pilastri, un ordine alto quanto il muro
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(120,104,80,.16)'; g.fillRect(22, 10, 84, S - 22); for (const [y, h] of [[16, 26], [50, 26], [84, 28]]) { pane(30, y, 68, h, '#5d6f7c', 14); g.fillStyle = '#e9e2d2'; for (const x of [46, 63, 80]) g.fillRect(x, y, 2, h); g.fillStyle = 'rgba(70,60,44,.28)'; g.fillRect(26, y + h, 76, 3); }
      const l = g.createLinearGradient(0, 0, 22, 0); l.addColorStop(0, 'rgba(90,76,54,.30)'); l.addColorStop(0.5, 'rgba(90,76,54,0)'); g.fillStyle = l; g.fillRect(0, 0, 22, S); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(104, 0, 2, S); g.fillStyle = 'rgba(80,70,52,.30)'; g.fillRect(0, S - 9, S, 9); g.fillStyle = 'rgba(80,70,52,.22)'; g.fillRect(0, 0, S, 4);
    },
    () => { // guard-rail a tre lame: un modulo di 3 × 1 m
      g.fillStyle = '#4a4f55'; g.fillRect(0, 0, S, S); for (let k = 0; k < 3; k++) { const y = 3 + k * 42, l = g.createLinearGradient(0, y, 0, y + 37); for (const [f, c] of [[0, '#b9bec3'], [0.12, '#ffffff'], [0.30, '#d9dde0'], [0.48, '#8b9197'], [0.56, '#a9afb5'], [0.72, '#f6f8f9'], [0.9, '#c9ced2'], [1, '#7d838a']]) l.addColorStop(f, c); g.fillStyle = l; g.fillRect(0, y, S, 37); g.fillStyle = 'rgba(40,44,50,.55)'; for (const x of [5, 117]) g.fillRect(x, y + 15, 4, 5); } g.fillStyle = 'rgba(30,34,40,.35)'; g.fillRect(0, 0, 1.4, S);
    },
    () => { // 17: palazzo dell'Ottocento: portafinestra con cornice, gelosie e balconcino di ferro
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(110,92,66,.16)'; g.fillRect(0, S - 7, S, 7); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(0, S - 9, S, 2);
      g.fillStyle = '#f6f1e6'; g.fillRect(36, 20, 56, 90); g.fillRect(30, 11, 68, 8); g.fillStyle = 'rgba(80,66,46,.34)'; g.fillRect(30, 19, 68, 2.4); g.fillRect(34, 22, 2, 88); g.fillRect(92, 22, 2, 88);
      pane(44, 27, 40, 83, '#4c5a66', 16); g.fillStyle = 'rgba(244,240,230,.72)'; g.fillRect(44, 30, 7, 60); g.fillRect(77, 30, 7, 60); g.fillStyle = '#efe9dc'; g.fillRect(62.4, 27, 3.2, 83); g.fillRect(44, 48, 40, 2.6);
      for (const x of [15, 94]) { g.fillStyle = '#7f8b80'; g.fillRect(x, 26, 19, 84); g.fillStyle = 'rgba(48,58,50,.55)'; for (let y = 30; y < 106; y += 4) g.fillRect(x + 2, y, 15, 1.5); g.fillStyle = 'rgba(30,36,32,.35)'; g.fillRect(x + 18, 27, 2, 84); }
      g.fillStyle = 'rgba(34,36,40,.92)'; g.fillRect(24, 80, 80, 2.2); g.fillRect(24, 107, 80, 1.8); for (let x = 25; x < 104; x += 4.6) g.fillRect(x, 81, 1.2, 27); g.fillStyle = '#dcd4c4'; g.fillRect(21, 110, 86, 5); g.fillStyle = 'rgba(60,50,36,.42)'; g.fillRect(23, 115, 82, 4);
    },
    () => { // 18: condominio del dopoguerra: finestra larga con tapparella, balcone continuo
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(90,84,74,.10)'; for (let y = 6; y < S; y += 9) g.fillRect(0, y, S, 1);
      g.fillStyle = '#e8e5de'; g.fillRect(12, 18, 48, 74); g.fillRect(74, 18, 38, 92); pane(16, 22, 40, 66, '#51616d', 17); pane(78, 22, 30, 88, '#4a5965', 17); g.fillStyle = '#efede8'; g.fillRect(34.6, 22, 3, 66); g.fillRect(92, 22, 2.4, 88);
      for (const [x, w, h] of [[16, 40, 26], [78, 30, 44]]) { g.fillStyle = '#d6cdb9'; g.fillRect(x, 22, w, h); g.fillStyle = 'rgba(96,84,62,.40)'; for (let y = 25; y < 22 + h; y += 3.6) g.fillRect(x, y, w, 1); }
      g.fillStyle = 'rgba(214,220,222,.96)'; g.fillRect(0, 82, S, 34); g.fillStyle = 'rgba(84,96,104,.42)'; for (let x = 0; x < S; x += 32) g.fillRect(x, 82, 1.4, 34); g.fillStyle = '#8e959a'; g.fillRect(0, 80, S, 2.6); g.fillStyle = '#cfc9be'; g.fillRect(0, 116, S, 6); g.fillStyle = 'rgba(50,46,40,.38)'; g.fillRect(0, 122, S, 4);
    },
    () => { // 19: piano terra con due negozi, sei metri per modulo
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(70,62,52,.30)'; g.fillRect(0, 0, S, 5); g.fillStyle = '#b9b2a5'; g.fillRect(0, S - 9, S, 9);
      for (const [x, fondo, tenda, luce] of [[4, '#8c2f2a', 0, '#c9a35c'], [68, '#24506e', 1, '#b8c2c8']]) {
        g.fillStyle = '#3a3a3c'; g.fillRect(x, 24, 56, 95); pane(x + 3, 42, 34, 72, '#465058', 18); pane(x + 40, 42, 14, 77, '#3d464e', 18); g.globalAlpha = 0.55; const l = g.createLinearGradient(0, 60, 0, 112); l.addColorStop(0, 'rgba(255,220,150,0)'); l.addColorStop(1, luce); g.fillStyle = l; g.fillRect(x + 3, 60, 34, 54); g.globalAlpha = 1; for (let k = 0; k < 5; k++) { g.fillStyle = ['#b5463c', '#e2c46a', '#4d7c6a', '#d9d5cc', '#7a5a86'][(k + tenda * 2) % 5]; g.fillRect(x + 6 + k * 6, 92 + (k % 2) * 6, 4, 20 - (k % 2) * 6); }
        g.fillStyle = fondo; g.fillRect(x, 24, 56, 15); g.fillStyle = 'rgba(255,255,255,.86)'; for (let k = 0, q = x + 9; k < 7; k++) { const w = 3 + ((k * 5) % 4); g.fillRect(q, 29, w, 5.4); q += w + 1.8; }
        if (tenda) { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f1ece2' : '#2f6a58'; g.fillRect(x - 1 + k * 7.25, 39, 7.4, 13); } g.fillStyle = 'rgba(20,20,20,.35)'; g.fillRect(x - 1, 52, 58, 3.4); }
      }
    },
    () => { // 20: piano terra in bugnato, con portone e finestre con le grate, sei metri per modulo
      g.fillStyle = '#eeeae2'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(84,74,60,.30)'; for (let y = 10; y < S; y += 14) g.fillRect(0, y, S, 1.4); for (let y = 10, k = 0; y < S; y += 14, k++) for (let x = (k % 2) * 11; x < S; x += 22) g.fillRect(x, y, 1.1, 14); g.fillStyle = 'rgba(70,60,48,.34)'; g.fillRect(0, 0, S, 6); g.fillStyle = '#a8a196'; g.fillRect(0, S - 12, S, 12);
      g.fillStyle = '#f5f1e8'; g.beginPath(); g.moveTo(8, S); g.lineTo(8, 44); g.arc(31, 44, 23, Math.PI, 0); g.lineTo(54, S); g.fill(); g.fillStyle = '#4b3527'; g.beginPath(); g.moveTo(13, S); g.lineTo(13, 44); g.arc(31, 44, 18, Math.PI, 0); g.lineTo(49, S); g.fill(); g.fillStyle = 'rgba(20,12,8,.55)'; g.fillRect(30, 44, 2, 84); g.strokeStyle = 'rgba(255,230,190,.16)'; g.lineWidth = 1.6; for (const [x, y] of [[16, 52], [34, 52], [16, 88], [34, 88]]) g.strokeRect(x, y, 12, 30); g.fillStyle = '#c9a24e'; g.fillRect(27.4, 84, 2, 5);
      for (const x of [66, 98]) { g.fillStyle = '#f5f1e8'; g.fillRect(x - 3, 33, 26, 56); pane(x, 36, 20, 50, '#4a5762', 19); g.fillStyle = 'rgba(28,30,34,.9)'; for (let k = 1; k < 5; k++) g.fillRect(x + k * 4, 36, 1, 50); for (const y of [50, 66, 80]) g.fillRect(x, y, 20, 1); g.fillStyle = 'rgba(60,50,36,.34)'; g.fillRect(x - 4, 89, 28, 2.6); }
    },
    () => { // 21: foglie, un modulo di circa due metri. In media vale 0,79: chi la usa schiarisce la tinta altrettanto
      const r = dado(23); g.fillStyle = '#8d958a'; g.fillRect(0, 0, S, S);
      for (let i = 0; i < 1050; i++) { const x = r() * S, y = r() * S, a = r() * Math.PI, l = 2.6 + 2.6 * r(), q = Math.min(1, i / 700), v = 0.62 + 0.30 * q * r() + 0.10 * q, c = [Math.min(255, 262 * v), Math.min(255, 266 * v), 226 * v].map(Math.round); g.fillStyle = `rgb(${c})`; for (const ox of x < 6 ? [0, S] : x > S - 6 ? [0, -S] : [0]) for (const oy of y < 6 ? [0, S] : y > S - 6 ? [0, -S] : [0]) { g.beginPath(); g.ellipse(x + ox, y + oy, l, l * 0.52, a, 0, 7); g.fill(); } }
    },
    ...[[['TORINO', '#0b57a4', '#ffffff'], ['DAI DAI DAI', '#f7c600', '#1b1d1f'], ['VAI COSÌ!', '#c8202a', '#ffffff'], ['FORZA!', '#138a56', '#ffffff']], [['FORZA!', '#7f1a2b', '#f3ead8'], ['TORINO', '#f3ead8', '#7f1a2b'], ['FORZA!', '#17181b', '#f4f5f6'], ['VAI VAI!', '#f4f5f6', '#17181b']]].map(R => () => R.forEach(([t, fondo, col], i) => { // 22 e 23: teli delle transenne, quattro per strato
      const y = i * 32; g.fillStyle = fondo; g.fillRect(0, y, S, 32); g.fillStyle = col; g.fillRect(0, y + 29, S, 1.6); g.font = '700 27px "Roboto Condensed","Arial Narrow",sans-serif-condensed,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const k = Math.min(1.75, 116 / g.measureText(t).width); g.save(); g.translate(S / 2, y + 15.5); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); g.textAlign = 'start'; g.textBaseline = 'alphabetic';
    })),
    () => { // 24: arcata di travertino tra due semicolonne
      g.fillStyle = '#f6f0e3'; g.fillRect(0, 0, S, S); const r = dado(41); for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.6 ? 'rgba(120,98,66,.10)' : 'rgba(255,255,255,.25)'; g.fillRect(r() * S, r() * S, 2 + 9 * r(), 1 + 2.4 * r()); }
      const l = g.createLinearGradient(0, 30, 0, S); l.addColorStop(0, '#2b241d'); l.addColorStop(1, '#5e4f3e'); g.fillStyle = l; g.beginPath(); g.moveTo(30, S); g.lineTo(30, 62); g.arc(64, 62, 34, Math.PI, 0); g.lineTo(98, S); g.fill(); g.strokeStyle = '#fffaf0'; g.lineWidth = 5; g.beginPath(); g.moveTo(27, S); g.lineTo(27, 62); g.arc(64, 62, 37, Math.PI, 0); g.lineTo(101, S); g.stroke(); g.strokeStyle = 'rgba(80,62,40,.35)'; g.lineWidth = 1; g.beginPath(); g.arc(64, 62, 40, Math.PI, 0); g.stroke();
      for (const x of [-11, 117]) { const c = g.createLinearGradient(x, 0, x + 22, 0); c.addColorStop(0, '#cdbfa3'); c.addColorStop(0.45, '#fffcf4'); c.addColorStop(1, '#b3a386'); g.fillStyle = c; g.fillRect(x, 16, 22, S); g.fillStyle = '#fffaf0'; g.fillRect(x - 2, 15, 26, 5); } g.fillStyle = '#fdf8ec'; g.fillRect(0, 0, S, 14); g.fillStyle = 'rgba(80,62,40,.42)'; g.fillRect(0, 13, S, 2.2); g.fillRect(0, 5, S, 1.1);
    },
    () => { // 25: colonnato, due colonne per modulo con l'ombra dietro
      const l = g.createLinearGradient(0, 0, 0, S); l.addColorStop(0, '#352f28'); l.addColorStop(1, '#6d6152'); g.fillStyle = l; g.fillRect(0, 0, S, S); for (const x of [32, 96]) { const c = g.createLinearGradient(x - 12, 0, x + 12, 0); c.addColorStop(0, '#d9d0be'); c.addColorStop(0.42, '#ffffff'); c.addColorStop(1, '#a89d89'); g.fillStyle = c; g.fillRect(x - 11, 14, 22, 108); g.fillStyle = '#fffdf7'; g.fillRect(x - 15, 12, 30, 6); g.fillRect(x - 14, 118, 28, 6); }
      g.fillStyle = '#fbf6ec'; g.fillRect(0, 0, S, 12); g.fillRect(0, 123, S, 5); g.fillStyle = 'rgba(80,62,40,.4)'; g.fillRect(0, 11, S, 1.6);
    },
    () => { // 26: facciata a lesene, finestra con il timpano e finestrella sopra
      g.fillStyle = '#f4eee2'; g.fillRect(0, 0, S, S); for (const x of [-9, 119]) { const c = g.createLinearGradient(x, 0, x + 18, 0); c.addColorStop(0, '#e2d8c4'); c.addColorStop(0.4, '#ffffff'); c.addColorStop(1, '#cbbfa8'); g.fillStyle = c; g.fillRect(x, 10, 18, S); g.fillStyle = '#fffdf6'; g.fillRect(x - 3, 9, 24, 6); }
      g.fillStyle = '#fffcf4'; g.fillRect(38, 54, 52, 60); pane(45, 60, 38, 50, '#4c555c', 25); g.fillStyle = '#fffcf4'; g.fillRect(62, 60, 4, 50); g.beginPath(); g.moveTo(32, 54); g.lineTo(64, 40); g.lineTo(96, 54); g.fill(); g.fillStyle = 'rgba(80,62,40,.32)'; g.fillRect(32, 54, 64, 1.8); g.fillStyle = '#fffcf4'; g.fillRect(46, 18, 36, 17); pane(50, 21, 28, 11, '#4c555c', 25); g.fillStyle = '#fdf8ee'; g.fillRect(0, 0, S, 9); g.fillStyle = 'rgba(80,62,40,.4)'; g.fillRect(0, 8.4, S, 1.6); g.fillRect(0, 120, S, 1.4);
    },
    () => { // 27: muro di mattoni antichi, un modulo di quattro metri: corsi sottili, rappezzi, buche pontaie. Si ripete senza giunte
      const r = dado(57); g.fillStyle = '#d8cfc2'; g.fillRect(0, 0, S, S); for (let y = 0; y < 40; y++) for (let x = -7 * r(); x < S;) { const w = 5 + 6 * r(), t = 0.80 + 0.2 * r(); g.fillStyle = `rgb(${255 * t | 0},${247 * t | 0},${238 * t | 0})`; g.fillRect(x, y * 3.2 + 0.4, w - 0.6, 2.6); x += w; }
      const macchia = (x, y, a, b, c) => { g.fillStyle = c; for (const u of [-S, 0, S]) for (const v of [-S, 0, S]) { g.beginPath(); g.ellipse(x + u, y + v, a, b, 0.2, 0, 7); g.fill(); } }; for (let i = 0; i < 16; i++) macchia(S * r(), S * r(), 8 + 20 * r(), 5 + 12 * r(), i % 3 ? 'rgba(92,58,36,.10)' : 'rgba(255,248,232,.20)'); for (const [x, y] of [[22, 30], [86, 30], [54, 94], [118, 94]]) { g.fillStyle = '#5d4a3c'; g.fillRect(x, y, 3.4, 3.4); }
    },
    () => spalti(g, TIFO.roma, ['#8fb0d6', '#86a8d0', '#9bbadc']), () => sedili(g, ['#8fb0d6', '#86a8d0', '#9bbadc', '#8fb0d6', '#c9d6e4']),
    () => { // 30: palazzo del Foro Italico: intonaco rosso, finestra alta con la cornice di marmo, marcapiano bianco. Un modulo di 4,2 metri per 5,4
      const r = dado(71); g.fillStyle = '#a9563f'; g.fillRect(0, 0, S, S); for (let i = 0; i < 220; i++) { g.fillStyle = r() < 0.5 ? 'rgba(96,36,24,.07)' : 'rgba(255,214,190,.07)'; const a = 5 + 24 * r(); g.fillRect(r() * S, r() * S, a, a * (0.4 + r())); }
      g.fillStyle = '#f2ece0'; g.fillRect(35, 22, 58, 90); g.fillStyle = 'rgba(70,40,26,.36)'; g.fillRect(35, 112, 58, 3); g.fillRect(93, 24, 2, 88); g.fillStyle = '#fbf7ee'; g.fillRect(31, 17, 66, 6); g.fillStyle = 'rgba(70,40,26,.30)'; g.fillRect(31, 23, 66, 1.6); pane(42, 28, 44, 78, '#4d5963', 29); g.fillStyle = '#e9e2d4'; g.fillRect(62.6, 28, 2.8, 78); for (const y of [46, 74]) g.fillRect(42, y, 44, 2.4);
      g.fillStyle = '#efe8db'; g.fillRect(0, 0, S, 7); g.fillStyle = 'rgba(70,40,26,.34)'; g.fillRect(0, 7, S, 2);
    },
    () => { // 31: casa della Riviera: cornice bianca dipinta, persiane verdi, una aperta e una con la gelosia alzata
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = 'rgba(120,84,60,.10)'; g.fillRect(0, S - 4, S, 4); g.fillStyle = '#fffaf0'; g.fillRect(34, 20, 60, 82); g.beginPath(); g.moveTo(30, 21); g.lineTo(64, 9); g.lineTo(98, 21); g.fill(); g.fillStyle = 'rgba(110,80,56,.30)'; g.fillRect(30, 21, 68, 1.6); g.fillRect(34, 102, 60, 3);
      pane(42, 28, 44, 68, '#525e67', 30); g.fillStyle = '#efe9dc'; g.fillRect(62.4, 28, 3.2, 68); g.fillRect(42, 50, 44, 2.6); for (const [x, w] of [[17, 23], [88, 23]]) { g.fillStyle = '#3f7355'; g.fillRect(x, 26, w, 72); g.fillStyle = '#2c5a41'; for (let y = 30; y < 95; y += 4.4) g.fillRect(x + 2.4, y, w - 4.8, 2); g.fillStyle = '#4d8464'; g.fillRect(x, 60, w, 2.4); g.fillStyle = 'rgba(70,46,30,.30)'; g.fillRect(x + w, 28, 1.6, 70); g.fillRect(x, 98, w, 2); }
      g.fillStyle = '#d9d0be'; g.fillRect(32, 97, 64, 5);
    },
  ];
  draw.forEach((f, l) => {
    f(); const d = g.getImageData(0, 0, D, D).data;
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const a = (y * D + x) * 4, b = (l * D * D + (D - 1 - y) * D + x) * 4; all[b] = d[a]; all[b + 1] = d[a + 1]; all[b + 2] = d[a + 2]; all[b + 3] = 255; }
    for (const [k, px, py, w, h] of glass) if (k === l) for (let y = py * Q; y < (py + h) * Q; y++) for (let x = px * Q; x < (px + w) * Q; x++) all[(l * D * D + (D - 1 - y) * D + x) * 4 + 3] = 0;
  });
  return all;
}
