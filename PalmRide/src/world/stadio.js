// Stadi: suolo piatto, campo dipinto, tribune a settori con pubblico, copertura, varchi dove passa il percorso.
import { contorno } from '../stadi.js';

const BIANCO = [236, 238, 240], GRIGIO = [176, 181, 187], SCURO = [58, 62, 68], CEMENTO = [186, 183, 176], GRANATA = [122, 30, 44], LUCE = [255, 251, 232];
const VARCO = 5.2; // altezza libera sotto le tribune
// Sezione delle tribune, dal campo verso fuori: [profondità 0..1, quota, profondità, quota, colore, strato, verso]. Verso: i = interno, e = esterno, s = sopra, g = giù.
const SEZIONI = {
  allianz: [
    [0, 0, 0, 1.1, BIANCO, 0, 'i'], [0, 1.1, 0.38, 9.6, null, 6, 'i'], [0.38, 9.6, 0.38, 13.2, [150, 168, 182], 4, 'i'], [0.36, 13.2, 0.9, 31, null, 6, 'i'], [0.9, 31, 0.9, 35.2, GRIGIO, 0, 'i'],
    [0.05, 37.4, 0.98, 35.2, [206, 211, 218], 0, 'g'], [0.05, 37.4, 0.05, 38.8, BIANCO, 0, 'i'], [0.05, 38.8, 0.98, 36.6, BIANCO, 0, 's'], [1, 6, 0.98, 36.6, 'fasce', 0, 'e'], [1, 6, 1.75, 6, CEMENTO, 0, 's'], [1.75, 6, 1.75, 0, [204, 203, 198], 0, 'e'],
  ],
  olimpico: [
    [0, 0, 0, 1.3, [214, 208, 196], 0, 'i'], [0, 1.3, 0.52, 8.4, null, 7, 'i'], [0.52, 8.4, 0.52, 10.6, [198, 194, 186], 0, 'i'], [0.5, 10.6, 0.93, 19.5, null, 7, 'i'], [0.93, 19.5, 0.93, 24, GRIGIO, 0, 'i'],
    [0.1, 26.4, 1.02, 24, [188, 194, 200], 0, 'g'], [0.1, 26.4, 0.1, 27.5, BIANCO, 0, 'i'], [0.1, 27.5, 1.02, 25.1, [206, 211, 216], 0, 's'], [1, 0, 1, 11, [230, 219, 197], 3, 'e'], [1, 11, 1.02, 25.1, 'lamiera', 0, 'e'],
  ],
  filadelfia: [[0, 0, 0, 1, [206, 196, 184], 0, 'i'], [0, 1, 0.8, 3.4, null, 7, 'i'], [0.8, 3.4, 1, 3.4, CEMENTO, 0, 's'], [1, 3.4, 1, 0, [168, 88, 74], 0, 'e']],
  tribuna: [[0, 0, 0, 1.4, [206, 196, 184], 0, 'i'], [0, 1.4, 0.72, 8.8, null, 7, 'i'], [0.72, 8.8, 0.72, 13.2, [214, 208, 200], 0, 'i'], [0, 14.8, 1, 13.2, [196, 196, 194], 0, 'g'], [0, 14.8, 0, 15.7, GRANATA, 0, 'i'], [0, 15.7, 1, 14.1, [204, 206, 208], 0, 's'], [1, 0, 1, 14.1, [178, 96, 80], 5, 'e']],
};
const mix = (a, b, f) => a + (b - a) * f;

// Quadrilatero orientato verso una direzione data: niente facce al rovescio.
function faccia(m, a, b, c, d, verso, col, strato = 0, uv = null, luce = null) {
  const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - b[0], wy = d[1] - b[1], wz = d[2] - b[2];
  let x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; const l = Math.hypot(x, y, z); if (l < 1e-6) return;
  if (luce) { const q = Math.hypot(...luce); x * verso[0] + y * verso[1] + z * verso[2] >= 0 ? m.quad(a, b, c, d, luce.map(v => v / q), col) : m.quad(d, c, b, a, luce.map(v => v / q), col); return; } // copertura traslucida: prende luce anche da sopra
  if (x * verso[0] + y * verso[1] + z * verso[2] >= 0) m.quad(a, b, c, d, [x / l, y / l, z / l], col, strato, uv);
  else m.quad(d, c, b, a, [-x / l, -y / l, -z / l], col, strato, uv && [uv[6], uv[7], uv[4], uv[5], uv[2], uv[3], uv[0], uv[1]]);
}
// Trave tra due punti, a sezione quadrata.
function trave(m, a, b, r, col) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, n = d.map(v => v / l), s = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  let p = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]; const pl = Math.hypot(...p); p = p.map(v => v / pl); const q = [n[1] * p[2] - n[2] * p[1], n[2] * p[0] - n[0] * p[2], n[0] * p[1] - n[1] * p[0]];
  const V = (o, i, j) => [0, 1, 2].map(k => o[k] + (p[k] * i + q[k] * j) * r), K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let i = 0; i < 4; i++) { const [x0, y0] = K[i], [x1, y1] = K[(i + 1) % 4]; faccia(m, V(a, x0, y0), V(a, x1, y1), V(b, x1, y1), V(b, x0, y0), [0, 1, 2].map(k => p[k] * (x0 + x1) + q[k] * (y0 + y1)), col); }
}

// Tribune e arredi il cui centro cade nella cella (ox, oz, C).
export function stadio(m, S, ox, oz, C, R, near, dist) {
  const qui = (u, v) => { const [x, z] = S.mondo(u, v); return x >= ox && z >= oz && x < ox + C && z < oz + C; };
  const P = (u, v, h) => { const [x, z] = S.mondo(u, v); return [x - ox, S.y + h, z - oz]; }, giu = [0, -1, 0], su = [0, 1, 0];
  const passaggi = []; for (const i of near) if (R.F[i] & 4) passaggi.push(S.locale(R.X[i], R.Z[i]));
  // Un settore: bordo interno a→b, bordo esterno d→c (coordinate locali u, v).
  const settore = (a, b, c, d, sez, n, chiudi = 0) => {
    const cu = (a[0] + b[0] + c[0] + d[0]) / 4, cv = (a[1] + b[1] + c[1] + d[1]) / 4; if (!qui(cu, cv)) return;
    const F = S.oltre, at = (e, f, h) => (e ? P(mix(b[0], c[0], f), mix(b[1], c[1], f), h) : P(mix(a[0], d[0], f), mix(a[1], d[1], f), h));
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]), W2 = Math.hypot(c[0] - d[0], c[1] - d[1]), D = Math.hypot((c[0] + d[0] - a[0] - b[0]) / 2, (c[1] + d[1] - a[1] - b[1]) / 2) || 1;
    const fuori = at(0, 1, 0).map((v, i) => v - at(0, 0, 0)[i]), dentro = fuori.map((v, i) => (i === 1 ? D * 0.8 : -v));
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = ((c[0] + d[0]) / 2 - mx) / D, ny = ((c[1] + d[1]) / 2 - my) / D;
    const varco = passaggi.some(([u, v]) => { const du = u - mx, dv = v - my, f = (du * nx + dv * ny) / D; return f > -0.02 && f < F && Math.abs(-du * ny + dv * nx) < mix(w, W2, Math.max(0, f)) / 2; });
    let f5 = null, f6 = null;
    for (const [f0, h0, f1, h1, col, strato, verso] of SEZIONI[sez]) {
      let g0 = f0, y0 = h0, g1 = f1, y1 = h1;
      if (varco && Math.min(h0, h1) < VARCO) { // si libera il passaggio sotto quota VARCO
        if (Math.max(h0, h1) <= VARCO) continue; const t = (VARCO - h0) / (h1 - h0), gf = mix(f0, f1, t);
        if (h0 < h1) { g0 = gf; y0 = VARCO; } else { g1 = gf; y1 = VARCO; } if (verso === 'i') f5 ??= gf; else f6 = gf;
      }
      const c0 = col === 'lamiera' ? (n % 2 ? [186, 193, 200] : [170, 177, 185]) : col === 'fasce' ? (n % 3 === 0 ? [92, 97, 104] : n % 3 === 1 ? BIANCO : [168, 173, 180]) : col || [255, 255, 255], rake = Math.hypot((g1 - g0) * D, y1 - y0);
      const l0 = mix(w, W2, g0), uv = strato >= 6 ? [0, 0, l0 / 8, 0, l0 / 8, rake / 0.85 / 8, 0, rake / 0.85 / 8] : strato ? [0, 0, Math.max(1, Math.round(l0 / 4)), 0, Math.max(1, Math.round(l0 / 4)), Math.max(1, Math.round((y1 - y0) / 3.4)), 0, Math.max(1, Math.round((y1 - y0) / 3.4))] : null;
      faccia(m, at(0, g0, y0), at(1, g0, y0), at(1, g1, y1), at(0, g1, y1), verso === 'i' ? dentro : verso === 'e' ? fuori : verso === 's' ? su : giu, c0, strato, uv, verso === 'g' ? [dentro[0] / D, 0.25, dentro[2] / D] : null);
    }
    if (varco && f5 !== null) { // galleria sotto la tribuna: soffitto, pareti, bordo segnalato
      const e = f6 ?? 1; faccia(m, at(0, f5, VARCO), at(1, f5, VARCO), at(1, e, VARCO), at(0, e, VARCO), giu, [120, 122, 126]);
      const lato = at(1, 0.5, 0).map((v, i) => v - at(0, 0.5, 0)[i]);
      for (const k of [0, 1]) { faccia(m, at(k, 0, 0), at(k, f5, 0), at(k, f5, VARCO), at(k, 0, 1.2), k ? lato.map(v => -v) : lato, [170, 172, 174]); faccia(m, at(k, f5, 0), at(k, e, 0), at(k, e, VARCO), at(k, f5, VARCO), k ? lato.map(v => -v) : lato, [150, 152, 156]); }
      for (let f = f5 + 0.08; f < e - 0.03; f += 0.16) faccia(m, at(0.0, f, VARCO - 0.03).map((v, i) => mix(v, at(1, f, VARCO - 0.03)[i], 0.42)), at(0, f, VARCO - 0.03).map((v, i) => mix(v, at(1, f, VARCO - 0.03)[i], 0.58)), at(0, f + 0.05, VARCO - 0.03).map((v, i) => mix(v, at(1, f + 0.05, VARCO - 0.03)[i], 0.58)), at(0, f + 0.05, VARCO - 0.03).map((v, i) => mix(v, at(1, f + 0.05, VARCO - 0.03)[i], 0.42)), giu, LUCE);
    }
    for (const k of [1, 2]) if (chiudi & k) { const e = k - 1, lato = at(1, 0.5, 0).map((v, i) => (v - at(0, 0.5, 0)[i]) * (e ? 1 : -1)); for (const [f0, h0, f1, h1, , , v] of SEZIONI[sez]) if (v === 'i' && f1 > f0) faccia(m, at(e, f0, 0), at(e, f1, 0), at(e, f1, h1), at(e, f0, h0), lato, CEMENTO); }
    if (sez === 'allianz' || sez === 'olimpico') { const [f, h] = sez === 'allianz' ? [0.05, 37.2] : [0.1, 26.2], p = at(0, f, h), q = at(1, f, h), z = t => p.map((v, i) => mix(v, q[i], t)), dn = fuori.map(v => v / D * 0.5); for (const t of [0.3, 0.7]) { const o = z(t); m.box(o[0] + dn[0], o[1] - 0.7, o[2] + dn[2], dn[0] * 2, dn[2] * 2, 1.1, 0.3, 0.6, LUCE); } }
  };
  const [ns, nl, na] = S.settori; let n = 0;
  for (let p = 0; p < 8; p++) { const K = p & 1 ? na : p % 4 ? nl : ns; for (let i = 0; i < K; i++, n++) { if (S.key === 'filadelfia' && p === 2 && i > 0 && i < K - 1) continue; const g = i / K, h = (i + 1) / K; settore(contorno(S.dentro, p, g), contorno(S.dentro, p, h), contorno(S.fuori, p, h), contorno(S.fuori, p, g), S.key, n); } }
  if (S.key === 'filadelfia') { for (let i = 0; i < 8; i++) { const a = 40.2 - i * 9.84, b = a - 9.84; settore([a, -42.6], [b, -42.6], [b, -58.2], [a, -58.2], 'tribuna', i, i === 0 ? 1 : i === 7 ? 2 : 0); } for (const [u, v] of [[60, 52], [60, -52], [-60, 52], [-60, -52]]) if (qui(u, v)) { const c = P(u, v, 0); m.box(c[0], c[1] - 0.5, c[2], S.ux, S.uz, 0.28, 0.28, 25, [150, 154, 158]); m.box(c[0], c[1] + 24, c[2], S.ux, S.uz, 2, 0.3, 1.7, LUCE); } }
  if (S.key === 'allianz') for (const s of [-1, 1]) if (qui(s * 118, 0)) { // pennoni e stralli
    const top = P(s * 128, 0, 86); for (const v of [-9, 9]) { trave(m, P(s * 121, v, 0), P(s * 126, v * 0.35, 58), 0.9, BIANCO); trave(m, P(s * 126, v * 0.35, 58), top, 0.7, v < 0 ? [40, 140, 84] : [206, 58, 54]); } trave(m, P(s * 123.5, -5.4, 32), P(s * 123.5, 5.4, 32), 0.6, BIANCO);
    for (const [u, v, h] of [[64, 40, 38.8], [64, -40, 38.8], [66, 14, 38.8], [66, -14, 38.8], [104, 34, 36.6], [104, -34, 36.6]]) trave(m, top, P(s * u, v, h), 0.13, [196, 200, 206]);
  }
  if (S.key === 'olimpico') {
    if (qui(135, 1)) { const N = 5; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = a + 0.9; trave(m, P(135 + Math.cos(a) * 3.4, 1 + Math.sin(a) * 3.4, 0), P(135 + Math.cos(b) * 1.5, 1 + Math.sin(b) * 1.5, 54), 0.42, [188, 194, 200]); } const c = P(135, 1, 54); m.box(c[0], c[1], c[2], S.ux, S.uz, 2, 2, 3, [206, 210, 214]); } // braciere olimpico
    if (qui(85, 113)) { const c = P(85, 113, 0); m.box(c[0], c[1] - 1, c[2], S.ux, S.uz, 2.6, 2.6, 41, [214, 202, 180]); m.box(c[0], c[1] + 40, c[2], S.ux, S.uz, 3.3, 3.3, 1.2, [226, 216, 196]); for (const s of [-1, 1]) { const q = P(85, 113 + s * 2.62, 0); m.box(q[0], q[1] + 2, q[2], S.ux, S.uz, 0.1, 0.9, 35, SCURO); } } // Torre Maratona
  }
  if (dist > 150) return;
  // Cartelloni, porte, bandierine, panchine, schermi
  const fila = (u0, v0, u1, v1) => { const L = Math.hypot(u1 - u0, v1 - v0), K = Math.round(L / 6), TIN = [[11, 87, 164], [240, 240, 238], [255, 200, 0], [38, 41, 46], [16, 150, 96]]; for (let i = 0; i < K; i++) { const f = (i + 0.5) / K, u = mix(u0, u1, f), v = mix(v0, v1, f); if (!qui(u, v) || passaggi.some(p => Math.hypot(p[0] - u, p[1] - v) < 1.6)) continue; const c = P(u, v, 0), du = (u1 - u0) / L, dv = (v1 - v0) / L, x = du * S.ux + dv * S.vx, z = du * S.uz + dv * S.vz; m.box(c[0], c[1], c[2], x, z, 0.09, L / K / 2 - 0.04, 0.85, TIN[(i * 2 + (u0 > 0 ? 1 : 0)) % 5]); } };
  const bu = 55.1, bv = 36.4; fila(-bu + 6, bv, bu - 6, bv); fila(-bu + 6, -bv, bu - 6, -bv); fila(bu, -bv + 6, bu, bv - 6); fila(-bu, -bv + 6, -bu, bv - 6);
  for (const s of [-1, 1]) if (qui(s * 52.5, 0)) {
    const g = s * 52.5, b = s * 54.6, r = 0.06, B = [250, 250, 250]; trave(m, P(g, -3.66, 0), P(g, -3.66, 2.44), r, B); trave(m, P(g, 3.66, 0), P(g, 3.66, 2.44), r, B); trave(m, P(g, -3.72, 2.44), P(g, 3.72, 2.44), r, B);
    for (let i = 0; i <= 8; i++) { const v = mix(-3.66, 3.66, i / 8); trave(m, P(s * 53.3, v, 2.4), P(b, v, 0.05), 0.014, [226, 228, 230]); } for (let i = 1; i < 5; i++) { const f = i / 5; trave(m, P(mix(s * 53.3, b, f), -3.66, 2.4 * (1 - f)), P(mix(s * 53.3, b, f), 3.66, 2.4 * (1 - f)), 0.014, [226, 228, 230]); } for (const v of [-3.66, 3.66]) trave(m, P(g, v, 2.42), P(s * 53.3, v, 2.4), 0.025, [226, 228, 230]);
  }
  for (const u of [-52.5, 52.5]) for (const v of [-34, 34]) if (qui(u, v)) { trave(m, P(u, v, 0), P(u, v, 1.5), 0.025, [250, 250, 250]); const a = P(u, v, 1.5), b = P(u, v, 1.15), c = P(u + 0.42, v, 1.32); m.tri(a, b, c, [226, 40, 36], 0, false); m.tri(a, c, b, [226, 40, 36], 0, false); }
  if (S.key === 'olimpico') for (const u of [-15, 15]) if (qui(u, -50)) { const c = P(u, -50, 0), q = P(u, -50.8, 0), t = P(u, -50.1, 2.1); m.box(c[0], c[1], c[2], S.vx, S.vz, 5, 0.5, 0.5, GRANATA); m.box(q[0], q[1], q[2], S.vx, S.vz, 5.2, 0.06, 2.1, [150, 172, 186]); m.box(t[0], t[1], t[2], S.vx, S.vz, 5.2, 0.75, 0.08, [176, 194, 206]); }
  if (S.key !== 'filadelfia') for (const s of [-1, 1]) { const u = s * (S.dentro[0] + (S.key === 'allianz' ? 6 : 8)), h = S.key === 'allianz' ? 27.5 : 17.5; if (qui(u, 0)) { const c = P(u, 0, h); m.box(c[0], c[1], c[2], S.ux, S.uz, 8, 0.4, 8, SCURO); const q = P(u - s * 0.45, 0, h + 0.6); m.box(q[0], q[1], q[2], S.ux, S.uz, 7.4, 0.1, 6.8, [58, 104, 168]); } }
}

const tondo = (g, [A, B, r]) => g.roundRect(-A, -B, 2 * A, 2 * B, r);
// Dipinge l'area dello stadio sul suolo della cella. q = pixel per metro del mondo.
export function dipingi(g, S, ox, oz, q) {
  const k = S.k * q; g.setTransform(S.ux * k, S.uz * k, S.vx * k, S.vz * k, (S.x - ox) * q, (S.z - oz) * q); // x = u, y = v
  const px = 1 / k, F = (c, d) => { g.fillStyle = c; g.beginPath(); tondo(g, d); g.fill(); };
  F('#b9b5ab', S.area); F(S.key === 'olimpico' ? '#6f9a4c' : '#5f8f45', S.dentro);
  if (S.key === 'filadelfia') { g.fillStyle = '#b9b5ab'; g.fillRect(-42, -60, 86, 17); }
  for (let i = 0; i < 20; i++) { g.fillStyle = i % 2 ? '#63a03f' : '#549037'; g.fillRect(-52.5 + i * 5.25, -34, 5.27, 68); }
  g.strokeStyle = 'rgba(255,255,255,.93)'; g.fillStyle = 'rgba(255,255,255,.93)'; g.lineWidth = Math.max(px * 1.05, 0.16); g.lineCap = 'butt'; g.lineJoin = 'miter';
  g.strokeRect(-52.5, -34, 105, 68); g.beginPath(); g.moveTo(0, -34); g.lineTo(0, 34); g.stroke(); g.beginPath(); g.arc(0, 0, 9.15, 0, 7); g.stroke(); const punto = (u, v) => { g.beginPath(); g.arc(u, v, Math.max(0.22, px * 0.8), 0, 7); g.fill(); }; punto(0, 0);
  for (const s of [-1, 1]) { g.strokeRect(s > 0 ? 36 : -52.5, -20.16, 16.5, 40.32); g.strokeRect(s > 0 ? 47 : -52.5, -9.16, 5.5, 18.32); punto(s * 41.5, 0); const a = Math.acos(5.5 / 9.15); g.beginPath(); s > 0 ? g.arc(41.5, 0, 9.15, Math.PI - a, Math.PI + a) : g.arc(-41.5, 0, 9.15, -a, a); g.stroke(); for (const t of [-1, 1]) { g.beginPath(); const b = s > 0 ? (t > 0 ? Math.PI : Math.PI / 2) : t > 0 ? -Math.PI / 2 : 0; g.arc(s * 52.5, t * 34, 1, b, b + Math.PI / 2); g.stroke(); } }
}
// Ombra di tribune e copertura sul suolo.
export function ombra(q, S, ox, oz, s, sun) {
  const k = S.k * s, H = { allianz: 37, olimpico: 26, filadelfia: 14 }[S.key], L = Math.min(44, H * sun.cot) * s;
  for (let i = 0; i <= 10; i++) { const t = i / 10; q.setTransform(S.ux * k, S.uz * k, S.vx * k, S.vz * k, (S.x - ox) * s + sun.dx * L * t, (S.z - oz) * s + sun.dz * L * t); q.beginPath(); if (S.key === 'filadelfia') q.rect(-38.5, -58.2, 78.7, 15.6); else { tondo(q, S.fuori); tondo(q, S.dentro); } q.fill('evenodd'); }
}
