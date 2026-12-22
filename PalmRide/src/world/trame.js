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
// Tribune: otto file da sedici posti, circa sette su dieci occupati.
function spalti(g, sedie, maglie) {
  let k = 7; const r = () => (k = (k * 16807) % 2147483647) / 2147483647, pelle = ['#e3b493', '#d29d7a', '#c48f6d', '#8d5f43', '#e8c2a5'], testa = ['#2b211b', '#4a3526', '#6b4c30', '#8b8b8b', '#1d1a18', '#a5762f'];
  g.fillStyle = '#85888c'; g.fillRect(0, 0, 128, 128); const tondo = (x, y, w, h, q, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, q); g.fill(); };
  for (let y = 0; y < 8; y++) {
    const b = y * 16; g.fillStyle = '#5c5f63'; g.fillRect(0, b + 13, 128, 3);
    for (let x = 0; x < 16; x++) {
      const a = x * 8 + (r() - 0.5); tondo(x * 8 + 1, b + 5, 6, 8.5, 1, sedie[Math.floor(r() * sedie.length)]); if (r() > 0.7) continue;
      tondo(a + 0.6, b + 5.2, 6.8, 8.4, 2, maglie[Math.floor(r() * maglie.length)]); if (r() < 0.12) for (const q of [0.4, 6.2]) tondo(a + q, b - 0.5, 1.5, 7, 0.7, pelle[0]); // braccia alzate
      tondo(a + 2.2, b + 0.6, 3.6, 5, 1.8, pelle[Math.floor(r() * pelle.length)]); tondo(a + 2, b + 0.2, 4, 2.3, 1.1, testa[Math.floor(r() * testa.length)]);
    }
  }
}
export const STRATI = 7;
export function facciate() {
  const S = 128, L = STRATI, Q = 2, D = S * Q, all = new Uint8Array(D * D * 4 * L), c = new OffscreenCanvas(D, D), g = c.getContext('2d', { willReadFrequently: true }); g.scale(Q, Q); // disegno a 128, pixel doppi
  const glass = [];
  const pane = (x, y, w, h, col, layer) => { g.fillStyle = col; g.fillRect(x, y, w, h); glass.push([layer, x, y, w, h]); };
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
    () => spalti(g, ['#eceef0', '#e2e5e8', '#f4f5f6'], ['#1d1f22', '#26292d', '#f2f3f4', '#ffffff', '#c9ccd0', '#3a3d42', '#f0c23a', '#7f8b99']), // seggiolini chiari
    () => spalti(g, ['#7a1e2c', '#6d1826', '#862434'], ['#7f1a2b', '#941f33', '#6a1523', '#f1ece4', '#2a2c30', '#c9b9a6', '#4d5a6b', '#d9b13c']), // seggiolini granata
  ];
  draw.forEach((f, l) => {
    f(); const d = g.getImageData(0, 0, D, D).data;
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const a = (y * D + x) * 4, b = (l * D * D + (D - 1 - y) * D + x) * 4; all[b] = d[a]; all[b + 1] = d[a + 1]; all[b + 2] = d[a + 2]; all[b + 3] = 255; }
    for (const [k, px, py, w, h] of glass) if (k === l) for (let y = py * Q; y < (py + h) * Q; y++) for (let x = px * Q; x < (px + w) * Q; x++) all[(l * D * D + (D - 1 - y) * D + x) * 4 + 3] = 0;
  });
  return all;
}
