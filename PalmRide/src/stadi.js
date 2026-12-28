// Stadi di Torino e di Roma. Posizione, orientamento e ingombro vengono da OpenStreetMap; tribune e coperture sono semplificate.
// Assi locali in metri dal centro del campo: u verso la curva nord, v verso la tribuna est. I contorni sono rettangoli stondati [metà lunghezza, metà larghezza, raggio].
const M = 111195, RAD = Math.PI / 180;
export const F_STADIO = 4;
// Striscioni appesi alle tribune. teli: lato, profondità tra il bordo del campo (0) e quello esterno (1), quota sotto e sopra, lunghezza massima, profondità del lembo basso se non pende a piombo.
const CONTESTA = 'URBANO CAIRO DEVI VENDERE, VATTENE!';
export const STADI = {
  olimpico: { name: 'Stadio Olimpico Grande Torino', lon: 7.650019, lat: 45.041747, az: -1.5, pista: [84.5, 44, 40], dentro: [93.5, 53, 48.5], fuori: [122, 81.5, 77], area: [124, 84, 78], oltre: 1.03, settori: [1, 9, 8], testo: CONTESTA, teli: [['N', 0.494, 9.55, 12.2, 47], ['S', 0.494, 9.55, 12.2, 47]] },
  allianz: { name: 'Allianz Stadium', lon: 7.641264, lat: 45.109584, az: -16.7, pista: [57.8, 39.4, 11.5], dentro: [62, 43, 9], fuori: [107, 89, 52], area: [142, 126, 86], oltre: 1.78, settori: [7, 11, 6], testo: 'DAVIDE PALMIERI', teli: [['N', 0.352, 10.7, 14.2, 32], ['S', 0.352, 10.7, 14.2, 32]] },
  filadelfia: { name: 'Stadio Filadelfia', lon: 7.658539, lat: 45.038105, az: 26.1, pista: [58.2, 39, 11.5], dentro: [62.5, 43, 10], fuori: [68, 49, 14], area: [70, 61, 14], oltre: 1.1, settori: [7, 11, 3], testo: CONTESTA, teli: [['N', 1.02, 4.6, 7.4, 47], ['S', 1.02, 4.6, 7.4, 47], ['W', 1.735, 10.2, 13, 47]] },
  // Olimpico di Roma: pista vera da 400 metri, tribuna Monte Mario a ovest, Tevere a est. Lo striscione sta solo in Curva Sud.
  roma: { name: 'Stadio Olimpico', lon: 12.454751, lat: 41.933986, az: -11.4, pista: [83, 40.8, 40.8], dentro: [96, 56, 52], fuori: [140, 104, 98], area: [160, 122, 116], oltre: 1.36, settori: [1, 9, 10], testo: 'SPERAVO DE MORÌ PRIMA', teli: [['S', 0.397, 9.95, 14.3, 54, 0.328]] }, // appeso alla balaustra e tenuto teso in basso dalle ultime file
};
// Contorno a tratti: lato nord, angolo NO, lato ovest, angolo SO, lato sud, angolo SE, lato est, angolo NE (senso antiorario visto dall'alto).
export function contorno([A, B, r], pezzo, f) {
  const a = A - r, b = B - r, q = pezzo >> 1;
  if (pezzo & 1) { const t = (q + f) * Math.PI / 2; return [[a, -a, -a, a][q] + r * Math.cos(t), [-b, -b, b, b][q] - r * Math.sin(t)]; }
  return [[A, b * (1 - 2 * f)], [a * (1 - 2 * f), -B], [-A, b * (2 * f - 1)], [a * (2 * f - 1), B]][q];
}
// Striscia lunga L metri al centro di un lato (N, W, S, E), alla profondità f tra il bordo del campo e quello esterno: punti [u, v] ogni due metri circa, da destra a sinistra per chi guarda dal campo.
export function striscia(S, lato, f, L) {
  const p0 = { N: 0, W: 2, S: 4, E: 6 }[lato], q = [], n = 24; for (const p of [(p0 + 7) % 8, p0, (p0 + 1) % 8]) for (let i = 0; i <= n; i++) { const a = contorno(S.dentro, p, i / n), b = contorno(S.fuori, p, i / n), c = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], u = q[q.length - 1]; if (!u || Math.hypot(u[0] - c[0], u[1] - c[1]) > 0.02) q.push(c); }
  const d = [0]; for (let i = 1; i < q.length; i++) d.push(d[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const T = d[d.length - 1], m = Math.max(2, Math.round(L / 2)), out = [];
  for (let k = 0; k <= m; k++) { const s = T / 2 - L / 2 + L * k / m; let i = 1; while (i < q.length - 1 && d[i] < s) i++; const t = Math.max(0, Math.min(1, (s - d[i - 1]) / (d[i] - d[i - 1] || 1))); out.push([q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t]); }
  return out;
}
const giroLungo = ([A, B, r]) => 4 * (A - r) + 4 * (B - r) + 2 * Math.PI * r;
// Punto della pista a s metri dal vertice nord, in senso antiorario.
export function pista(S, s) {
  const [A, B, r] = S.pista, P = giroLungo(S.pista), l = [2 * (B - r), Math.PI * r / 2, 2 * (A - r), Math.PI * r / 2];
  let d = (((s + (B - r)) % P) + P) % P; for (let k = 0; ; k = (k + 1) % 8) { const n = l[k % 4]; if (d <= n) return contorno(S.pista, k, n ? d / n : 0); d -= n; }
}
export function coord(S, u, v) {
  const s = Math.sin(S.az * RAD), c = Math.cos(S.az * RAD); return [S.lon + (u * s + v * c) / M / Math.cos(S.lat * RAD), S.lat + (u * c - v * s) / M];
}
const LATI = { N: [1, 0, 0, -1, 0], W: [0, -1, -1, 0, 1], S: [-1, 0, 0, 1, 2], E: [0, 1, 1, 0, 3] }; // verso l'esterno (u, v), verso di marcia (u, v), quarto di giro
// Giro di campo. Senza varchi è un anello che parte davanti alla tribuna ovest; con "da" e "a" si entra e si esce sotto le tribune.
export function giro(key, { da = null, a = null, giri = 1 } = {}) {
  const S = STADI[key], P = giroLungo(S.pista), R = 8, out = [], put = (u, v) => out.push(coord(S, u, v));
  const apice = L => (L[4] % 2 ? S.pista[1] : S.pista[0]), porta = L => { const k = L[4] % 2; return S.dentro[k] + (S.fuori[k] - S.dentro[k]) * S.oltre + 4; };
  const E = da && LATI[da], U = a && LATI[a]; let s0 = P / 4, s1;
  if (E) { const q = apice(E); s0 = E[4] * P / 4; put(E[0] * porta(E), E[1] * porta(E)); for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2, o = q + R - R * Math.sin(t), d = R - R * Math.cos(t); put(E[0] * o + E[2] * d, E[1] * o + E[3] * d); } }
  s1 = s0 + giri * P; const x0 = E ? s0 + R + 2 : s0, x1 = U ? s1 - R - 2 : s1, n = Math.round((x1 - x0) / 2.5);
  for (let i = 0; i <= n; i++) put(...pista(S, x0 + (x1 - x0) * i / n));
  if (U) { const q = apice(U); for (let i = 0; i <= 5; i++) { const t = i / 5 * Math.PI / 2, o = q + R - R * Math.cos(t), d = -R + R * Math.sin(t); put(U[0] * o + U[2] * d, U[1] * o + U[3] * d); } put(U[0] * porta(U), U[1] * porta(U)); }
  return out;
}
// Stadio nel sistema del mondo 3D (x est, z sud). y è la quota del campo.
export function colloca(key, frame, y = null) {
  const S = STADI[key], s = Math.sin(S.az * RAD), c = Math.cos(S.az * RAD), k = frame.k / Math.cos(S.lat * RAD), x = frame.x(S.lon), z = frame.z(S.lat);
  const o = { ...S, key, x, z, k, y, ux: s, uz: -c, vx: c, vz: s, R: Math.hypot(S.area[0], S.area[1]) };
  o.mondo = (u, v) => [x + (u * s + v * c) * k, z + (-u * c + v * s) * k];
  o.locale = (px, pz) => { const a = (px - x) / k, b = (pz - z) / k; return [a * s - b * c, a * c + b * s]; };
  // Distanza dal bordo dell'area dello stadio: negativa dentro.
  o.bordo = (px, pz) => { const [u, v] = o.locale(px, pz), [A, B, r] = S.area, a = Math.abs(u) - A + r, b = Math.abs(v) - B + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
  return o;
}
// Stadio in cui cade un punto [lon, lat].
export const stadioVicino = (lon, lat) => Object.keys(STADI).find(k => Math.hypot((lon - STADI[k].lon) * Math.cos(lat * RAD), lat - STADI[k].lat) * M < 200) || null;
