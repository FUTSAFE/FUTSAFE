// Stadi: suolo piatto, campo dipinto, tribune con gradoni, scale e uscite, pubblico in piedi fila per fila, copertura con le travi, varchi dove passa il percorso.
// Il pubblico è una maglia a parte (vedi folla in trame.js). Striscioni, cartelloni luminosi, schermi e bandiere li aggiunge src/arena.js.
import { contorno } from '../stadi.js';

const BIANCO = [236, 238, 240], GRIGIO = [176, 181, 187], SCURO = [44, 47, 52], CEMENTO = [190, 187, 181], GRANATA = [122, 30, 44], LUCE = [255, 252, 240], ACCIAIO = [206, 210, 214];
const VARCO = 5.2; // altezza libera sotto le tribune
// Strati di trame.js: 3 capannone, 4 vetro, 6 e 7 pubblico visto da lontano, 8 e 9 seggiolini, 10 sotto il tetto, 11 scale, 12 lamiera, 13 cemento, 14 fari, 15 facciata a pilastri.
// Sezione delle tribune, dal campo verso fuori: [profondità 0..1, quota, profondità, quota, colore, strato, verso]. Verso: i = interno, e = esterno, s = sopra, g = giù, t = gradinata.
const SEZIONI = {
  allianz: [
    [0, 0, 0, 1.1, [222, 225, 228], 13, 'i'], [0, 1.1, 0.38, 9.6, null, 8, 't'], [0.38, 9.6, 0.38, 13.2, [168, 184, 198], 4, 'i'], [0.36, 13.2, 0.9, 31, null, 8, 't'], [0.9, 31, 0.9, 35.2, [200, 214, 224], 4, 'i'],
    [0.05, 37.4, 0.98, 35.2, [232, 235, 238], 10, 'g'], [0.05, 37.4, 0.05, 38.8, BIANCO, 0, 'i'], [0.05, 38.8, 0.98, 36.6, BIANCO, 12, 's'], [1, 6, 0.98, 36.6, 'fasce', 12, 'e'], [1, 6, 1.75, 6, CEMENTO, 0, 's'], [1.75, 6, 1.75, 0, [214, 213, 208], 13, 'e'],
  ],
  olimpico: [
    [0, 0, 0, 1.3, [214, 208, 198], 13, 'i'], [0, 1.3, 0.52, 8.4, null, 9, 't'], [0.52, 8.4, 0.52, 10.6, [206, 201, 192], 13, 'i'], [0.5, 10.6, 0.93, 19.5, null, 9, 't'], [0.93, 19.5, 0.93, 24, [196, 210, 220], 4, 'i'],
    [0.1, 26.4, 1.02, 24, [226, 230, 233], 10, 'g'], [0.1, 26.4, 0.1, 27.5, BIANCO, 0, 'i'], [0.1, 27.5, 1.02, 25.1, [214, 219, 224], 12, 's'], [1, 0, 1, 11, [234, 223, 202], 15, 'e'], [1, 11, 1.02, 25.1, 'lamiera', 12, 'e'],
  ],
  roma: [ // la copertura e la facciata stanno in roma.js
    [0, 0, 0, 1.5, [226, 222, 214], 13, 'i'], [0, 1.5, 0.42, 10.4, null, 29, 't'], [0.42, 10.4, 0.42, 13, [214, 218, 222], 13, 'i'], [0.40, 13, 0.93, 27.6, null, 29, 't'], [0.93, 27.6, 0.93, 32.6, [150, 168, 182], 4, 'i'],
  ],
  filadelfia: [[0, 0, 0, 1, [206, 196, 184], 13, 'i'], [0, 1, 0.8, 3.4, null, 9, 't'], [0.8, 3.4, 1, 3.4, CEMENTO, 0, 's'], [1, 3.4, 1, 0, [178, 96, 80], 13, 'e']],
  tribuna: [[0, 0, 0, 1.4, [206, 196, 184], 13, 'i'], [0, 1.4, 0.72, 8.8, null, 9, 't'], [0.72, 8.8, 0.72, 13.2, [196, 110, 92], 13, 'i'], [0, 14.8, 1, 13.2, [224, 224, 222], 10, 'g'], [0, 14.8, 0, 15.7, GRANATA, 0, 'i'], [0, 15.7, 1, 14.1, [208, 210, 212], 12, 's'], [1, 0, 1, 14.1, [188, 104, 86], 5, 'e']],
};
const TETTO = { allianz: [0.05, 37.4, 0.98, 35.2], olimpico: [0.1, 26.4, 1.02, 24], roma: [0.05, 31, 1.3, 35], tribuna: [0, 14.8, 1, 13.2] }; // bordo sul campo e bordo esterno della copertura
const mix = (a, b, f) => a + (b - a) * f, lerp = (p, q, t) => p.map((v, i) => mix(v, q[i], t)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const hash = n => { const x = Math.sin(n * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };

// Quadrilatero orientato verso una direzione data: niente facce al rovescio.
function faccia(m, a, b, c, d, verso, col, strato = 0, uv = null, luce = null) {
  const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], wx = d[0] - b[0], wy = d[1] - b[1], wz = d[2] - b[2];
  let x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; const l = Math.hypot(x, y, z); if (l < 1e-6) return;
  const dritto = x * verso[0] + y * verso[1] + z * verso[2] >= 0, n = luce || (dritto ? [x / l, y / l, z / l] : [-x / l, -y / l, -z / l]);
  if (dritto) m.quad(a, b, c, d, n, col, strato, uv); else m.quad(d, c, b, a, n, col, strato, uv && [uv[6], uv[7], uv[4], uv[5], uv[2], uv[3], uv[0], uv[1]]);
}
// Trave tra due punti, a sezione quadrata.
function trave(m, a, b, r, col) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = unit(d), s = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const p = unit([n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]]), q = [n[1] * p[2] - n[2] * p[1], n[2] * p[0] - n[0] * p[2], n[0] * p[1] - n[1] * p[0]];
  const V = (o, i, j) => [0, 1, 2].map(k => o[k] + (p[k] * i + q[k] * j) * r), K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let i = 0; i < 4; i++) { const [x0, y0] = K[i], [x1, y1] = K[(i + 1) % 4]; faccia(m, V(a, x0, y0), V(a, x1, y1), V(b, x1, y1), V(b, x0, y0), [0, 1, 2].map(k => p[k] * (x0 + x1) + q[k] * (y0 + y1)), col); }
}

// Tribune e arredi il cui centro cade nella cella (ox, oz, C). m: maglia degli oggetti, gente: maglia del pubblico.
export function stadio(m, gente, S, ox, oz, C, R, near, dist, sun) {
  const qui = (u, v) => { const [x, z] = S.mondo(u, v); return x >= ox && z >= oz && x < ox + C && z < oz + C; }, vicino = dist < 60;
  const P = (u, v, h) => { const [x, z] = S.mondo(u, v); return [x - ox, S.y + h, z - oz]; }, giu = [0, -1, 0], su = [0, 1, 0];
  const ce = 1 / Math.hypot(1, 1 / sun.cot), sole = [-sun.dx * ce, ce / sun.cot, -sun.dz * ce]; // verso il sole
  const ombrata = n => { const d = dot(n, sole); return d <= 0 ? n : unit(n.map((v, i) => v - sole[i] * d)); }; // stessa superficie, senza sole diretto
  const passaggi = []; for (const i of near) if (R.F[i] & 4) passaggi.push(S.locale(R.X[i], R.Z[i]));
  // Un settore: bordo interno a→b, bordo esterno d→c (coordinate locali u, v).
  const settore = (a, b, c, d, sez, n, chiudi = 0) => {
    const cu = (a[0] + b[0] + c[0] + d[0]) / 4, cv = (a[1] + b[1] + c[1] + d[1]) / 4; if (!qui(cu, cv)) return;
    const F = S.oltre, at = (e, f, h) => P(mix(mix(a[0], b[0], e), mix(d[0], c[0], e), f), mix(mix(a[1], b[1], e), mix(d[1], c[1], e), f), h);
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]), W2 = Math.hypot(c[0] - d[0], c[1] - d[1]), D = Math.hypot((c[0] + d[0] - a[0] - b[0]) / 2, (c[1] + d[1] - a[1] - b[1]) / 2) || 1, lung = f => mix(w, W2, f);
    const o0 = at(0.5, 0, 0), o1 = at(0.5, 1, 0), fuori = unit([o1[0] - o0[0], 0, o1[2] - o0[2]]), dentro = fuori.map(v => -v), lato = unit([0, 1, 2].map(i => at(1, 0.5, 0)[i] - at(0, 0.5, 0)[i]));
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = ((c[0] + d[0]) / 2 - mx) / D, ny = ((c[1] + d[1]) / 2 - my) / D;
    const varco = passaggi.some(([u, v]) => { const du = u - mx, dv = v - my, f = (du * nx + dv * ny) / D; return f > -0.02 && f < F && Math.abs(-du * ny + dv * nx) < mix(w, W2, Math.max(0, f)) / 2; });
    // Il tetto fa ombra a chi sta troppo indietro: fin dove arriva il sole su una gradinata, in profondità.
    const T = TETTO[sez], verso = dot(sole, dentro) / ce, fineSole = (f0, h0, f1, h1) => { if (!T) return f1; if (verso < 0.04) return f0; const s = (h1 - h0) / (f1 - f0), k = D / (verso * sun.cot); return Math.max(f0, Math.min(f1, (T[1] - h0 + f0 * s + T[0] * k) / (s + k))); };
    let f5 = null, f6 = null;
    for (const [f0, h0, f1, h1, col, strato, dir] of SEZIONI[sez]) {
      let g0 = f0, y0 = h0, g1 = f1, y1 = h1;
      if (varco && Math.min(h0, h1) < VARCO) { // si libera il passaggio sotto quota VARCO
        if (Math.max(h0, h1) <= VARCO) continue; const t = (VARCO - h0) / (h1 - h0), gf = mix(f0, f1, t);
        if (h0 < h1) { g0 = gf; y0 = VARCO; } else { g1 = gf; y1 = VARCO; } if (dir === 'i' || dir === 't') f5 ??= gf; else f6 = gf;
      }
      if (dir === 't') { gradinata(g0, y0, g1, y1, strato, n + (h0 > 5 ? 40 : 0), h0 > 5); continue; }
      const c0 = col === 'lamiera' ? (n % 2 ? [198, 205, 212] : [184, 191, 199]) : col === 'fasce' ? (n % 3 === 0 ? [104, 109, 116] : n % 3 === 1 ? [244, 246, 248] : [182, 187, 194]) : col, alto = Math.hypot((g1 - g0) * D, y1 - y0), L0 = lung(g0), L1 = lung(g1);
      const k = { 3: 4, 4: 4, 5: 4, 10: 8, 12: 8, 13: 6, 15: 4 }[strato], kv = { 3: 3.4, 4: 3.4, 5: 3.4, 10: 8, 12: 8, 13: 6, 15: 11 }[strato], uv = strato ? [-L0 / 2 / k, 0, L0 / 2 / k, 0, L1 / 2 / k, alto / kv, -L1 / 2 / k, alto / kv] : null;
      if (dir === 'g') { // sotto il tetto: chiaro verso il campo, più scuro in fondo
        const luce = unit([dentro[0], 0.25, dentro[2]]); for (let i = 0; i < 2; i++) { const p = mix(g0, g1, i / 2), q = mix(g0, g1, (i + 1) / 2), hp = mix(y0, y1, i / 2), hq = mix(y0, y1, (i + 1) / 2), Lp = lung(p), Lq = lung(q); faccia(m, at(0, p, hp), at(1, p, hp), at(1, q, hq), at(0, q, hq), giu, c0.map(v => v * (i ? 0.8 : 1)), strato, [-Lp / 16, i * alto / 16, Lp / 16, i * alto / 16, Lq / 16, (i + 1) * alto / 16, -Lq / 16, (i + 1) * alto / 16], luce); }
        continue;
      }
      faccia(m, at(0, g0, y0), at(1, g0, y0), at(1, g1, y1), at(0, g1, y1), dir === 'i' ? dentro : dir === 'e' ? fuori : dir === 's' ? su : giu, c0, strato, uv, dir === 'i' && T && y0 > 5 ? ombrata(dentro) : null);
    }
    // Gradinata: seggiolini a file, una scala a sinistra, un'uscita ogni tre settori, poi il pubblico in piedi, una striscia per fila.
    function gradinata(f0, h0, f1, h1, strato, seme, sopra) {
      const H = f => mix(h0, h1, (f - f0) / (f1 - f0)), run = (f1 - f0) * D, file = Math.max(1, Math.round(run / 0.82)), n0 = unit([dentro[0] * (h1 - h0), run, dentro[2] * (h1 - h0)]), nO = ombrata(n0), fs = fineSole(f0, h0, f1, h1), grigio = f => { const k = 1 - 0.30 * (f - f0) / (f1 - f0) - (sopra ? 0.03 : 0); return [255 * k, 255 * k, 255 * k]; }, u = (e, f) => (e - 0.5) * lung(f) / 8, V = f => (f - f0) / (f1 - f0) * file / 8;
      const st = vicino ? strato : strato - (strato > 27 ? 1 : 2), tappe = [f0, ...(fs > f0 + 0.004 && fs < f1 - 0.004 ? [fs] : []), f1], piano = (e0, e1, p, q, alza, str, uv, k = 1) => faccia(m, at(e0, p, H(p) + alza), at(e1, p, H(p) + alza), at(e1, q, H(q) + alza), at(e0, q, H(q) + alza), su, grigio((p + q) / 2).map(v => v * k * ((p + q) / 2 > fs ? 0.86 : 1)), str, uv, (p + q) / 2 > fs ? nO : n0);
      for (let i = 0; i + 1 < tappe.length; i++) { const p = tappe[i], q = tappe[i + 1]; piano(0, 1, p, q, 0, st, [u(0, p), V(p), u(1, p), V(p), u(1, q), V(q), u(0, q), V(q)]); if (vicino) piano(0, 1.05 / lung((p + q) / 2), p, q, 0.05, 11, [0, V(p), 1, V(p), 1, V(q), 0, V(q)], 0.96); }
      if (!vicino) return;
      const porta = n % 3 === 1 && run > 11, fp = mix(f0, f1, sopra ? 0.24 : 0.34), alta = 2.35, fb = Math.min(f1, fp + alta / (h1 - h0) * (f1 - f0)), hp = H(fp), de = f => 1.35 / lung(f);
      if (porta) { // uscita: muretti, architrave, buio dentro
        const s0 = 0.5 - de(fp), s1 = 0.5 + de(fp), t0 = 0.5 - de(fb), t1 = 0.5 + de(fb), top = hp + alta, nd = fp > fs ? ombrata(dentro) : dentro, cem = [186, 186, 184];
        faccia(m, at(s0, fp, hp - 0.3), at(s1, fp, hp - 0.3), at(s1, fp, top), at(s0, fp, top), dentro, cem, 0, null, nd); const r0 = mix(s0, s1, 0.13), r1 = mix(s0, s1, 0.87), fz = fp - 0.03 / D; faccia(m, at(r0, fz, hp - 0.25), at(r1, fz, hp - 0.25), at(r1, fz, top - 0.32), at(r0, fz, top - 0.32), dentro, [30, 31, 35]);
        faccia(m, at(s0, fp, top), at(s1, fp, top), at(t1, fb, top), at(t0, fb, top), su, cem, 0, null, fp > fs ? ombrata(su) : su); for (const [e, g, z] of [[s0, t0, -1], [s1, t1, 1]]) { const A = at(e, fp, hp), B = at(e, fp, top), Z = at(g, fb, top); m.tri(A, B, Z, cem, 0, false, at(0.5, fp, hp).map((v, i) => v - lato[i] * z * 9)); }
      }
      for (let r = 0; r < file; r++) { // il pubblico
        const f = mix(f0, f1, (r + 0.4) / file), h = H(f), L = lung(f), ombra = f > fs, nn = ombra ? ombrata(unit([dentro[0], 0.55, dentro[2]])) : unit([dentro[0], 0.55, dentro[2]]), k = (ombra ? 0.84 : 1) * (1 - 0.26 * r / file) * (0.88 + 0.12 * hash(seme * 31 + r)) * 255, tinta = [k, k, k], onda = Math.round((Math.atan2(cv, cu) / (2 * Math.PI) + 0.5) * 254), riga = Math.floor(hash(seme * 17 + r * 7) * 4) + (strato === 9 || strato === 29 && r % 2 ? 4 : 0), v1 = riga / 8 + 0.002, v0 = (riga + 1) / 8 - 0.002, spo = Math.floor(hash(seme * 7 + r * 3) * 20) / 20;
        const tratto = (e0, e1) => { if ((e1 - e0) * L < 0.8) return; const u0 = e0 * L / 10 + spo, u1 = e1 * L / 10 + spo; faccia(gente, at(e0, f, h - 0.03), at(e1, f, h - 0.03), at(e1, f, h + 1.22), at(e0, f, h + 1.22), dentro, tinta, onda, [u0, v0, u1, v0, u1, v1, u0, v1], nn); };
        const i0 = 1.1 / L, i1 = 1 - 0.06 / L; if (porta && f > fp - 0.5 / D && h < hp + alta + 0.05) { tratto(i0, 0.5 - de(f) - 0.02); tratto(0.5 + de(f) + 0.02, i1); } else tratto(i0, i1);
      }
      if (sopra) { const r = [at(0, f0, h0 + 1.02), at(1, f0, h0 + 1.02)]; trave(m, ...r, 0.035, ACCIAIO); trave(m, at(0, f0, h0 + 0.55), at(1, f0, h0 + 0.55), 0.02, ACCIAIO); trave(m, at(0, f0, h0 - 0.1), r[0], 0.03, ACCIAIO); trave(m, at(0.5, f0, h0 - 0.1), lerp(...r, 0.5), 0.03, ACCIAIO); }
    }
    if (varco && f5 !== null) { // galleria sotto la tribuna: soffitto, pareti, luci
      const e = f6 ?? 1; faccia(m, at(0, f5, VARCO), at(1, f5, VARCO), at(1, e, VARCO), at(0, e, VARCO), giu, [120, 122, 126]);
      for (const k of [0, 1]) { faccia(m, at(k, 0, 0), at(k, f5, 0), at(k, f5, VARCO), at(k, 0, 1.2), k ? dentro.map((_, i) => -lato[i]) : lato, [170, 172, 174]); faccia(m, at(k, f5, 0), at(k, e, 0), at(k, e, VARCO), at(k, f5, VARCO), k ? lato.map(v => -v) : lato, [150, 152, 156]); }
      if (S.key === 'roma') for (const k of [0, 1]) for (const [y0, y1, c] of [[1.15, 1.95, [140, 27, 43]], [1.95, 2.35, [240, 174, 37]]]) { const o = k ? 1 - 0.03 / w : 0.03 / w; faccia(m, at(o, f5 * 0.5, y0), at(o, e, y0), at(o, e, y1), at(o, f5 * 0.5, y1), k ? lato.map(v => -v) : lato, c); } // una fascia giallorossa sulle pareti
      for (let f = f5 + 0.08; f < e - 0.03; f += 0.16) faccia(m, at(0.42, f, VARCO - 0.03), at(0.58, f, VARCO - 0.03), at(0.58, f + 0.05, VARCO - 0.03), at(0.42, f + 0.05, VARCO - 0.03), giu, LUCE, 14, [0, 0, 1, 0, 1, 1, 0, 1], su); // sempre accese
    }
    for (const k of [1, 2]) if (chiudi & k) { const e = k - 1, l = e ? lato : lato.map(v => -v); for (const [f0, h0, f1, h1, , , v] of SEZIONI[sez]) if (v === 't') faccia(m, at(e, f0, 0), at(e, f1, 0), at(e, f1, h1), at(e, f0, h0), l, [198, 116, 98], 13, [0, 0, (f1 - f0) * D / 6, 0, (f1 - f0) * D / 6, h1 / 6, 0, h0 / 6]); }
    if (T && dist < 150 && S.key !== 'roma') { // travi, colonne e fari sotto la copertura. All'Olimpico di Roma li mette roma.js
      const [f0, h0, f1, h1] = T, H = f => mix(h0, h1, (f - f0) / (f1 - f0)), fc = { allianz: 0.9, olimpico: 0.93, roma: 0.95, tribuna: 0.72 }[sez], hc = { allianz: 31, olimpico: 19.5, roma: 27.6, tribuna: 8.8 }[sez], bianco = sez === 'tribuna' ? [150, 50, 60] : [216, 220, 224];
      trave(m, at(0, f0 + 0.02, H(f0 + 0.02) - 0.25), at(0, fc, H(fc) - 0.9), 0.17, bianco); trave(m, at(0, f0 + 0.02, H(f0 + 0.02) - 0.25), at(0, mix(f0, fc, 0.5), H(mix(f0, fc, 0.5)) - 1.5), 0.10, bianco); trave(m, at(0, mix(f0, fc, 0.5), H(mix(f0, fc, 0.5)) - 1.5), at(0, fc, H(fc) - 0.9), 0.10, bianco); trave(m, at(0, fc, hc), at(0, fc, H(fc)), 0.24, bianco);
      const p = at(0, f0, h0 - 0.2), q = at(1, f0, h0 - 0.2), giuDentro = unit([-fuori[0] * 0.5, -0.8, -fuori[2] * 0.5]);
      for (const t of [0.14, 0.60]) { const A = lerp(p, q, t), B = lerp(p, q, t + 0.26), sp = v => v.map((x, i) => x + fuori[i] * 0.8 - (i === 1 ? 0.55 : 0)); faccia(m, A, B, sp(B), sp(A), giuDentro, LUCE, 14, [0, 0, 3, 0, 3, 1, 0, 1]); faccia(m, A, B, sp(B), sp(A), giuDentro.map(v => -v), SCURO); }
    }
  };
  const [ns, nl, na] = S.settori; let n = 0;
  for (let p = 0; p < 8; p++) { const K = p & 1 ? na : p % 4 ? nl : ns; for (let i = 0; i < K; i++, n++) { if (S.key === 'filadelfia' && p === 2 && i > 0 && i < K - 1) continue; const g = i / K, h = (i + 1) / K; settore(contorno(S.dentro, p, g), contorno(S.dentro, p, h), contorno(S.fuori, p, h), contorno(S.fuori, p, g), S.key, n); } }
  if (S.key === 'filadelfia') {
    for (let i = 0; i < 8; i++) { const a = 40.2 - i * 9.84, b = a - 9.84; settore([a, -42.6], [b, -42.6], [b, -58.2], [a, -58.2], 'tribuna', i, i === 0 ? 1 : i === 7 ? 2 : 0); }
    for (const [u, v] of [[60, 52], [60, -52], [-60, 52], [-60, -52]]) if (qui(u, v)) { // torri faro a traliccio
      const top = P(u, v, 25), piede = [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]].map(([a, b]) => P(u + a, v + b, 0)); piede.forEach((q, i) => { const cima = lerp(q, top, 0.93); trave(m, q, cima, 0.09, ACCIAIO); for (let j = 0; j < 5; j++) trave(m, lerp(q, cima, j / 5), lerp(piede[(i + 1) % 4], lerp(piede[(i + 1) % 4], top, 0.93), (j + 1) / 5), 0.045, ACCIAIO); });
      const l = Math.hypot(u, v), dx = -u / l, dz = -v / l, Q = (e, y, k = 0) => P(u - dz * e + dx * k, v + dx * e + dz * k, y), n = [0, 1, 2].map(i => P(u + dx, v + dz, 24.6)[i] - P(u, v, 25)[i]); faccia(m, Q(-2, 23.6, 0.4), Q(2, 23.6, 0.4), Q(2, 25.8), Q(-2, 25.8), n, LUCE, 14, [0, 0, 2, 0, 2, 2, 0, 2]); faccia(m, Q(-2.1, 23.5, 0.3), Q(2.1, 23.5, 0.3), Q(2.1, 25.9, -0.1), Q(-2.1, 25.9, -0.1), n.map(v => -v), SCURO);
    }
  }
  if (S.key === 'allianz') for (const s of [-1, 1]) if (qui(s * 118, 0)) { // pennoni e stralli
    const top = P(s * 128, 0, 86); for (const v of [-9, 9]) { trave(m, P(s * 121, v, 0), P(s * 126, v * 0.35, 58), 0.9, BIANCO); trave(m, P(s * 126, v * 0.35, 58), top, 0.7, v < 0 ? [40, 140, 84] : [206, 58, 54]); } trave(m, P(s * 123.5, -5.4, 32), P(s * 123.5, 5.4, 32), 0.6, BIANCO);
    for (const [u, v, h] of [[64, 40, 38.8], [64, -40, 38.8], [66, 14, 38.8], [66, -14, 38.8], [104, 34, 36.6], [104, -34, 36.6]]) trave(m, top, P(s * u, v, h), 0.13, [196, 200, 206]);
  }
  if (S.key === 'olimpico') {
    if (qui(135, 1)) { const N = 5; for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = a + 0.9; trave(m, P(135 + Math.cos(a) * 3.4, 1 + Math.sin(a) * 3.4, 0), P(135 + Math.cos(b) * 1.5, 1 + Math.sin(b) * 1.5, 54), 0.42, [188, 194, 200]); } const c = P(135, 1, 54); m.box(c[0], c[1], c[2], S.ux, S.uz, 2, 2, 3, [206, 210, 214]); } // braciere olimpico
    if (qui(85, 113)) { const c = P(85, 113, 0); m.box(c[0], c[1] - 1, c[2], S.ux, S.uz, 2.6, 2.6, 41, [214, 202, 180]); m.box(c[0], c[1] + 40, c[2], S.ux, S.uz, 3.3, 3.3, 1.2, [226, 216, 196]); for (const s of [-1, 1]) { const q = P(85, 113 + s * 2.62, 0); m.box(q[0], q[1] + 2, q[2], S.ux, S.uz, 0.1, 0.9, 35, SCURO); } } // Torre Maratona
  }
  if (dist > 150) return;
  righe(m, S, P, qui); if (S.key === 'roma') corsie(m, P, qui);
  // Porte, bandierine, panchine
  for (const s of [-1, 1]) if (qui(s * 52.5, 0)) {
    const g = s * 52.5, b = s * 54.6, r = 0.06, B = [250, 250, 250]; trave(m, P(g, -3.66, 0), P(g, -3.66, 2.44), r, B); trave(m, P(g, 3.66, 0), P(g, 3.66, 2.44), r, B); trave(m, P(g, -3.72, 2.44), P(g, 3.72, 2.44), r, B);
    for (let i = 0; i <= 12; i++) { const v = mix(-3.66, 3.66, i / 12); trave(m, P(s * 53.3, v, 2.4), P(b, v, 0.05), 0.011, [226, 228, 230]); trave(m, P(g, v, 2.42), P(s * 53.3, v, 2.4), 0.011, [226, 228, 230]); } for (let i = 1; i < 8; i++) { const f = i / 8, q = mix(s * 53.3, b, f), h = 2.4 * (1 - f); trave(m, P(q, -3.66, h), P(q, 3.66, h), 0.011, [226, 228, 230]); for (const v of [-3.66, 3.66]) trave(m, P(g, v, h), P(q, v, h), 0.011, [226, 228, 230]); } for (const v of [-3.66, 3.66]) trave(m, P(g, v, 2.42), P(s * 53.3, v, 2.4), 0.025, [226, 228, 230]);
  }
  for (const u of [-52.5, 52.5]) for (const v of [-34, 34]) if (qui(u, v)) { trave(m, P(u, v, 0), P(u, v, 1.5), 0.025, [250, 250, 250]); const a = P(u, v, 1.5), b = P(u, v, 1.15), c = P(u + 0.42, v, 1.32); m.tri(a, b, c, [226, 40, 36], 0, false); m.tri(a, c, b, [226, 40, 36], 0, false); }
  const pv = -50.6, ps = -1, c = GRANATA; // panchine: seggiolini sotto una pensilina curva. Solo dove tra pista e tribuna c'è posto
  if (S.key === 'olimpico') for (const u of [-14, 14]) if (qui(u, pv)) {
    const arco = [[0.75, 0.05], [0.95, 1.1], [0.72, 1.85], [0.1, 2.2], [-0.55, 2.25]].map(([v, h]) => [pv + ps * v, h]);
    for (let i = 0; i + 1 < arco.length; i++) { const [v0, h0] = arco[i], [v1, h1] = arco[i + 1]; for (const e of [1, -1]) faccia(m, P(u - 5.4, v0, h0), P(u + 5.4, v0, h0), P(u + 5.4, v1, h1), P(u - 5.4, v1, h1), [0, 1, 2].map(k => (P(u, pv, 0.9)[k] - P(u, (v0 + v1) / 2, (h0 + h1) / 2)[k]) * e), i > 2 ? [206, 218, 226] : [168, 186, 198]); }
    for (let i = 0; i < 12; i++) { const x = u - 4.7 + i * 0.855, q = P(x, pv + ps * 0.25, 0.42), z = P(x, pv + ps * 0.5, 0.42); m.box(q[0], q[1], q[2], S.vx, S.vz, 0.3, 0.26, 0.1, c); m.box(z[0], z[1], z[2], S.vx, S.vz, 0.3, 0.06, 0.75, c); } const f = P(u, pv + ps * 0.3, 0); m.box(f[0], f[1], f[2], S.vx, S.vz, 5.4, 0.5, 0.12, [150, 152, 156]);
  }
}

// Righe del campo in rilievo di due centimetri: nitide anche da vicino. Quelle dipinte sul prato servono da lontano.
function righe(m, S, P, qui) {
  const B = [248, 250, 248], s = 0.06, h = -0.105, seg = (a, b, c, d) => { const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 9)); for (let i = 0; i < n; i++) { const u0 = mix(a, c, i / n), v0 = mix(b, d, i / n), u1 = mix(a, c, (i + 1) / n), v1 = mix(b, d, (i + 1) / n); if (!qui((u0 + u1) / 2, (v0 + v1) / 2)) continue; const l = Math.hypot(u1 - u0, v1 - v0), pu = -(v1 - v0) / l * s, pv = (u1 - u0) / l * s; faccia(m, P(u0 + pu, v0 + pv, h), P(u0 - pu, v0 - pv, h), P(u1 - pu, v1 - pv, h), P(u1 + pu, v1 + pv, h), [0, 1, 0], B); } };
  const arco = (cu, cv, r, a, b, n) => { for (let i = 0; i < n; i++) { const p = mix(a, b, i / n), q = mix(a, b, (i + 1) / n); seg(cu + Math.cos(p) * r, cv + Math.sin(p) * r, cu + Math.cos(q) * r, cv + Math.sin(q) * r); } }, rett = (a, b, c, d) => { seg(a, b, c, b); seg(c, b, c, d); seg(c, d, a, d); seg(a, d, a, b); };
  rett(-52.5, -34, 52.5, 34); seg(0, -34, 0, 34); arco(0, 0, 9.15, 0, 2 * Math.PI, 44);
  for (const e of [-1, 1]) { rett(e * 52.5, -20.16, e * 36, 20.16); rett(e * 52.5, -9.16, e * 47, 9.16); const a = Math.acos(5.5 / 9.15), c = e > 0 ? Math.PI : 0; arco(e * 41.5, 0, 9.15, c - a, c + a, 12); for (const t of [-1, 1]) { const b = e > 0 ? (t > 0 ? Math.PI : Math.PI / 2) : t > 0 ? -Math.PI / 2 : 0; arco(e * 52.5, t * 34, 1, b, b + Math.PI / 2, 4); } }
}

// Le nove righe della pista di Roma e il traguardo alla fine del rettilineo ovest.
function corsie(m, P, qui) {
  const B = [246, 248, 252], s = 0.045, h = -0.1, seg = (a, b) => { if (!qui((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = -(b[1] - a[1]) / l * s, v = (b[0] - a[0]) / l * s; faccia(m, P(a[0] + u, a[1] + v, h), P(a[0] - u, a[1] - v, h), P(b[0] - u, b[1] - v, h), P(b[0] + u, b[1] + v, h), [0, 1, 0], B); };
  for (let k = 0; k < 9; k++) { const r = 36.5 + k * 1.22, c = [78.7 + k * 1.22, r, r]; for (let p = 1; p < 8; p++) { if (p === 4) continue; const n = p & 1 ? 16 : 9; for (let i = 0; i < n; i++) seg(contorno(c, p, i / n), contorno(c, p, (i + 1) / n)); } } for (const o of [0, 0.09, 0.18]) seg([-42.2 - o, -36.5], [-42.2 - o, -46.26]);
}
const tondo = (g, [A, B, r]) => g.roundRect(-A, -B, 2 * A, 2 * B, r);
// Dipinge l'area dello stadio sul suolo della cella. q = pixel per metro del mondo.
export function dipingi(g, S, ox, oz, q) {
  const k = S.k * q; g.setTransform(S.ux * k, S.uz * k, S.vx * k, S.vz * k, (S.x - ox) * q, (S.z - oz) * q); // x = u, y = v
  const px = 1 / k, F = (c, d) => { g.fillStyle = c; g.beginPath(); tondo(g, d); g.fill(); };
  F('#b9b5ab', S.area); F(S.key === 'olimpico' ? '#6f9a4c' : S.key === 'roma' ? '#2f5fb4' : '#5f8f45', S.dentro); if (S.key === 'roma') { F('#2a56a8', [88.4, 46.2, 46.2]); g.strokeStyle = 'rgba(255,255,255,.30)'; g.lineWidth = Math.max(px * 0.7, 0.1); for (let i = 0; i < 9; i++) { g.beginPath(); tondo(g, [78.7 + i * 1.22, 36.5 + i * 1.22, 36.5 + i * 1.22]); g.stroke(); } F('#4f8a3c', [78.4, 36.2, 36.2]); g.fillStyle = '#2f5fb4'; for (const s of [-1, 1]) { g.beginPath(); g.rect(s > 0 ? 58 : -78.4, -36.2, 20.4, 72.4); g.save(); g.clip(); g.beginPath(); tondo(g, [78.4, 36.2, 36.2]); g.fill(); g.restore(); } } // pista azzurra a otto corsie: le righe nitide sono in rilievo, vedi corsie
  if (S.key === 'filadelfia') { g.fillStyle = '#b9b5ab'; g.fillRect(-42, -60, 86, 17); }
  g.fillStyle = '#538a3e'; g.fillRect(-56, -37.5, 112, 75); // fascia d'erba oltre le linee
  const N = 20, L = 105 / N, scacchi = S.key === 'allianz' ? 13 : 1, A = 68 / scacchi; for (let i = 0; i < N; i++) for (let j = 0; j < scacchi; j++) { g.fillStyle = (i + j) % 2 ? '#5d9442' : '#4b8038'; g.fillRect(-52.5 + i * L, -34 + j * A, L + 0.03, A + 0.03); } // tagli del prato
  for (const s of [-1, 1]) for (const [u, v, a, b, o] of [[s * 50, 0, 4, 6, 0.20], [s * 41.5, 0, 1.6, 1.6, 0.16]]) { const l = g.createRadialGradient(0, 0, 0, 0, 0, 1); l.addColorStop(0, `rgba(146,132,78,${o})`); l.addColorStop(1, 'rgba(146,132,78,0)'); g.save(); g.translate(u, v); g.scale(a, b); g.fillStyle = l; g.fillRect(-1, -1, 2, 2); g.restore(); } // erba consumata davanti alle porte
  g.strokeStyle = 'rgba(255,255,255,.72)'; g.fillStyle = 'rgba(255,255,255,.9)'; g.lineWidth = Math.max(px * 0.8, 0.14); g.lineCap = 'butt'; g.lineJoin = 'miter';
  g.strokeRect(-52.5, -34, 105, 68); g.beginPath(); g.moveTo(0, -34); g.lineTo(0, 34); g.stroke(); g.beginPath(); g.arc(0, 0, 9.15, 0, 7); g.stroke(); const punto = (u, v) => { g.beginPath(); g.arc(u, v, Math.max(0.2, px * 0.7), 0, 7); g.fill(); }; punto(0, 0);
  for (const s of [-1, 1]) { g.strokeRect(s > 0 ? 36 : -52.5, -20.16, 16.5, 40.32); g.strokeRect(s > 0 ? 47 : -52.5, -9.16, 5.5, 18.32); punto(s * 41.5, 0); const a = Math.acos(5.5 / 9.15); g.beginPath(); s > 0 ? g.arc(41.5, 0, 9.15, Math.PI - a, Math.PI + a) : g.arc(-41.5, 0, 9.15, -a, a); g.stroke(); for (const t of [-1, 1]) { g.beginPath(); const b = s > 0 ? (t > 0 ? Math.PI : Math.PI / 2) : t > 0 ? -Math.PI / 2 : 0; g.arc(s * 52.5, t * 34, 1, b, b + Math.PI / 2); g.stroke(); } }
}
// Ombra di tribune e copertura sul suolo.
export function ombra(q, S, ox, oz, s, sun) {
  const k = S.k * s, H = { allianz: 37, olimpico: 26, filadelfia: 14, roma: 33 }[S.key], L = Math.min(44, H * sun.cot) * s;
  for (let i = 0; i <= 10; i++) { const t = i / 10; q.setTransform(S.ux * k, S.uz * k, S.vx * k, S.vz * k, (S.x - ox) * s + sun.dx * L * t, (S.z - oz) * s + sun.dz * L * t); q.beginPath(); if (S.key === 'filadelfia') q.rect(-38.5, -58.2, 78.7, 15.6); else { tondo(q, S.fuori); tondo(q, S.dentro); } q.fill('evenodd'); }
}
