// Dentro gli stadi: striscioni alle balaustre, cartelloni luminosi attorno al campo, maxischermi con i dati della corsa, bandiere e ola.
// Tutto ciò che non si muove sta in una maglia sola, tutto ciò che è illuminato in un'altra.
import { colloca, STADI, striscia } from './stadi.js';
import { canvasTex, F, Kit } from './props.js';
import { nomeTifo } from './tifo.js';
import { annuncio } from './pubblicita.js';

const T1 = [1, 1, 1], time = s => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`, num = (v, d = 0) => v.toFixed(d).replace('.', ',');
// Immagine 2048 × 512: in alto lo striscione, sotto otto tabelloni lunghi (tifo e pubblicità alternati) e le tinte delle bandiere.
const LED = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [(i % 2) * 896, 198 + Math.floor(i / 2) * 78, 896, 76]);
const zona = ([x, y, w, h]) => [(x + 2) / 2048, 1 - (y + h - 2) / 512, (x + w - 2) / 2048, 1 - (y + 2) / 512];
function disegni(S, N, larga) { // larga: quanti pixel occupa la scritta dello striscione
  return canvasTex(2048, 512, g => {
    g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, 2048, 192); for (let i = 0; i < 40; i++) { const x = i * 52 + 20 * Math.sin(i * 2.7), l = g.createLinearGradient(x - 26, 0, x + 26, 0), k = 0.05 + 0.06 * Math.abs(Math.sin(i * 5.1)); l.addColorStop(0, 'rgba(70,62,50,0)'); l.addColorStop(0.5, `rgba(70,62,50,${k})`); l.addColorStop(1, 'rgba(70,62,50,0)'); g.fillStyle = l; g.fillRect(x - 26, 0, 52, 192); } // tela con le pieghe
    g.font = F(700, 168); g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const L = [...S.testo], m = L.map(c => g.measureText(c).width), tot = m.reduce((a, b) => a + b, 0), k = (larga - 56) / tot; let q = 28; const inchiostro = S.key === 'allianz' ? '#16171a' : '#6f1222';
    L.forEach((c, i) => { const a = Math.sin(i * 12.9) * 0.5, b = Math.sin(i * 7.3 + 1) * 0.5; g.save(); g.translate(q + m[i] * k / 2, 100 + a * 9); g.rotate(b * 0.05); g.scale(k, 1); g.fillStyle = g.strokeStyle = inchiostro; g.lineWidth = 3 + 3 * Math.abs(a); g.fillText(c, -m[i] / 2, 0); g.strokeText(c, -m[i] / 2, 0); g.restore(); q += m[i] * k; }); // dipinto a mano
    const testi = [[N ? `FORZA ${N}` : 'FORZA', '#0a1f3d', '#ffffff'], [N ? `VAI ${N} VAI` : 'VAI VAI VAI', '#0d5c3a', '#ffffff'], [N ? `${N} NON MOLLARE` : 'NON MOLLARE', '#b3122a', '#ffffff'], [N ? `DAI ${N}` : 'DAI DAI DAI', '#17181b', '#ffd21a']];
    LED.forEach(([x, y, w, h], i) => { if (i % 2) annuncio(g, i >> 1, x, y, w, h); else { const [t, f, c] = testi[i >> 1]; g.fillStyle = f; g.fillRect(x, y, w, h); g.font = F(700, 74); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; const l = g.measureText(t).width, n = l < w * 0.36 ? 2 : 1; for (let j = 0; j < n; j++) { g.save(); g.translate(x + w * (j + 0.5) / n, y + h / 2 + 4); g.scale(Math.min(1.25, (w / n - 50) / l), 1); g.fillText(t, 0, 0); g.restore(); } } g.fillStyle = 'rgba(0,0,0,.14)'; for (let j = 0; j < w; j += 4) g.fillRect(x + j, y, 1, h); }); // diodi
    const tinte = S.key === 'allianz' ? [['#f4f5f6', '#17181b'], ['#17181b', '#f4f5f6']] : [['#7f1a2b', '#7f1a2b'], ['#7f1a2b', '#f1ece0']]; tinte.forEach(([a, b], i) => { const y = 200 + i * 150; g.fillStyle = a; g.fillRect(1800, y, 240, 146); g.fillStyle = b; if (S.key === 'allianz') for (let x = 0; x < 240; x += 60) g.fillRect(1800 + x + 30, y, 30, 146); else if (i) g.fillRect(1800, y + 49, 240, 48); });
  }, 8);
}

export class Arena {
  constructor(world, route, zone, nome) {
    const S = this.S = colloca(zone.key, route.frame, zone.y), N = nomeTifo(nome); this.w = world; this.zone = zone; this.N = N; this.ola = null; const P = (u, v, h) => { const [x, z] = S.mondo(u, v); return [x - S.x, h, z - S.z]; }, quad = (k, a, b, c, d, tex, uv, col = T1) => { const x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n) || 1; k.quad(a, b, c, d, n.map(v => v / l), col, tex, uv); };
    // Striscioni: la tela segue la curva della tribuna. Le lettere sono alte circa due metri.
    const k = new Kit(), alt = S.teli[0][3] - S.teli[0][2], lung = Math.min(S.teli[0][4], alt * S.testo.length * 0.5 + 1.6), larga = Math.min(2048, Math.round(lung / alt * 192));
    for (const [lato, f, h0, h1] of S.teli) {
      const p = striscia(S, lato, f, lung), n = p.length - 1; for (let i = 0; i < n; i++) { const [a, b] = [p[i + 1], p[i]], u = j => (1 - j / n) * larga / 2048, z = [u(i + 1), 1 - 190 / 512, u(i), 1 - 2 / 512]; quad(k, P(...a, h0), P(...b, h0), P(...b, h1), P(...a, h1), 6.28, z); quad(k, P(...b, h0), P(...a, h0), P(...a, h1), P(...b, h1), 0, undefined, [0.86, 0.84, 0.80]); }
      if (S.key === 'filadelfia' && lato !== 'W') for (let i = 0; i <= n; i += Math.max(1, Math.round(n / 8))) this.palo(k, P(...p[i], 0), 0.05, 2.6, h1 + 0.12);
    }
    // Bandiere nelle curve; al Filadelfia nei distinti, di fronte alla tribuna
    const curve = S.key !== 'filadelfia'; for (const lato of curve ? ['N', 'S'] : ['E']) for (let i = 0; i < 7; i++) {
      const [x, y] = [[-0.36, 0.06], [-0.24, 0.13], [-0.12, 0.05], [0, 0.17], [0.12, 0.07], [0.24, 0.12], [0.36, 0.05]][i], f = curve ? 0.52 + y : 0.35, q = striscia(S, lato, f, 62), j = Math.round((0.5 + x) * (q.length - 1)), A = q[j], B = q[Math.min(q.length - 1, j + 1)], C = q[Math.max(0, j - 1)], L = Math.hypot(B[0] - C[0], B[1] - C[1]), d = i % 2 ? 1 : -1, tu = (B[0] - C[0]) / L * d, tv = (B[1] - C[1]) / L * d;
      const h = { olimpico: 10.6 + (f - 0.5) / 0.43 * 8.9, allianz: 13.2 + (f - 0.36) / 0.54 * 17.8, filadelfia: 2.1 }[S.key] + 1.3, y0 = 200 + 150 * (i % 2), z = [1802 / 2048, 1 - (y0 + 144) / 512, 2038 / 2048, 1 - (y0 + 2) / 512], U = t => z[0] + (z[2] - z[0]) * t, X = t => [A[0] + tu * t * 2.4, A[1] + tv * t * 2.4]; this.palo(k, P(...A, 0), 0.025, h - 1.3, h + 1.9);
      for (let j = 0; j < 5; j++) { const a = j / 5, b = (j + 1) / 5, m = 6.05 + 0.18 * j; quad(k, P(...X(a), h + 0.35), P(...X(b), h + 0.35), P(...X(b), h + 1.85), P(...X(a), h + 1.85), m, [U(a), z[1], U(b), z[3]]); quad(k, P(...X(b), h + 0.35), P(...X(a), h + 0.35), P(...X(a), h + 1.85), P(...X(b), h + 1.85), m, [U(b), z[1], U(a), z[3]]); }
    }
    const tex = this.tex = disegni(S, N, larga); world.renderer.initTexture(tex); const metti = m => { m.position.set(S.x, zone.y, S.z); world.scene.add(m); m.updateMatrixWorld(true); m.matrixAutoUpdate = false; return m; };
    this.fermo = metti(k.mesh(world.light, tex, { lit: 0.82 }));
    // Cartelloni luminosi attorno al campo, a due facce. Si aprono dove passa il percorso.
    const l = new Kit(), bu = 55.4, bv = 36.7, via = []; for (let i = zone.a; i <= zone.b; i++) via.push(S.locale(route.X[i], route.Z[i])); let q = 0;
    const fila = (u0, v0, u1, v1) => { const L = Math.hypot(u1 - u0, v1 - v0), K = Math.round(L / 8.2), a = (u1 - u0) / L, b = (v1 - v0) / L; for (let i = 0; i < K; i++, q++) { const s0 = i / K * L + 0.06, s1 = (i + 1) / K * L - 0.06, A = [u0 + a * s0, v0 + b * s0], B = [u0 + a * s1, v0 + b * s1], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (via.some(p => Math.hypot(p[0] - M[0], p[1] - M[1]) < 2.6)) continue; const z = zona(LED[q % 8]), z2 = zona(LED[(q + 3) % 8]), o = [b * 0.09, -a * 0.09], X = (p, e, h) => P(p[0] + o[0] * e, p[1] + o[1] * e, h); quad(l, X(A, 1, 0.08), X(B, 1, 0.08), X(B, 1, 0.98), X(A, 1, 0.98), 1, z); quad(l, X(B, -1, 0.08), X(A, -1, 0.08), X(A, -1, 0.98), X(B, -1, 0.98), 1, z2); quad(l, X(A, 1, 0.98), X(B, 1, 0.98), X(B, -1, 0.98), X(A, -1, 0.98), 0, undefined, [0.14, 0.15, 0.17]); } };
    fila(-bu + 5, bv, bu - 5, bv); fila(bu, bv - 5, bu, -bv + 5); fila(bu - 5, -bv, -bu + 5, -bv); fila(-bu, -bv + 5, -bu, bv - 5);
    this.led = metti(l.mesh(world.light, tex, { lit: 0.3 }));
    // Maxischermi: stessi dati su tutti e due
    this.tela = canvasTex(384, 224, () => {}, 4); this.tela.generateMipmaps = true; const s = new Kit(), al = { olimpico: [100.5, 15.4, 7.2], allianz: [67, 26.4, 7.6], filadelfia: [71, 8.4, 6] }[S.key], alto = al[2] * 1.17;
    for (const e of [-1, 1]) { const u = e * al[0], X = (v, h, d = 0) => P(u + e * d, v, h), c = [[al[2], al[1]], [-al[2], al[1]], [-al[2], al[1] + alto], [al[2], al[1] + alto]].map(([v, h]) => X(-v * e, h)); quad(s, ...c, 1, [0, 0, 1, 1]); const b = 0.35, D = [[al[2] + b, al[1] - b], [-al[2] - b, al[1] - b], [-al[2] - b, al[1] + alto + b], [al[2] + b, al[1] + alto + b]], cor = d => D.map(([v, h]) => X(-v * e, h, d)), f = cor(0.05), r = cor(0.75), nero = [0.15, 0.16, 0.18]; quad(s, ...f, 0, undefined, nero); quad(s, r[1], r[0], r[3], r[2], 0, undefined, nero); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(s, f[j], f[i], r[i], r[j], 0, undefined, nero); } if (S.key === 'filadelfia') for (const v of [-4.6, 4.6]) this.palo(s, X(v, 0, 0.4), 0.16, 0, al[1]); }
    this.schermi = metti(s.mesh(world.light, this.tela, { lit: 0 })); this.quando = 0;
  }
  palo(k, p, r, y0, y1) { k.box(p[0] - r, y0, p[2] - r, p[0] + r, y1, p[2] + r, [0.62, 0.64, 0.67]); }
  // La ola gira attorno al campo in sette secondi; il pubblico saltella di più quando chi pedala spinge.
  parti() { this.ola = performance.now(); }
  aggiorna(r, now) {
    const d = Math.hypot(r.p.x - this.S.x, r.p.z - this.S.z), qui = d < 420; if (this.fermo.visible !== qui) this.fermo.visible = this.led.visible = this.schermi.visible = qui; if (!qui) return false;
    const f = this.w.festa.value, spinta = Math.min(1, r.watts / (r.athlete.ftp * 1.1)); f.z += (0.015 + 0.075 * spinta * spinta - f.z) * 0.05; if (this.ola !== null) { const t = (now - this.ola) / 7000; if (t > 2) { this.ola = null; f.y = 0; } else { f.x = t % 1; f.y = 0.62 * Math.min(1, t * 6, (2 - t) * 4); } }
    if (now - this.quando > 990) { this.quando = now; this.schermo(r); } return true;
  }
  schermo(r) {
    const c = this.tela.image, g = c.getContext('2d'), W = 384, H = 224, giri = r.corto, t = giri ? r.t - r.tGiro : r.t, riga = (x, y, w, corpo, txt, col, al = 'left', peso = 700) => { g.font = F(peso, corpo); g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(txt, x, y, w); };
    g.fillStyle = '#07131f'; g.fillRect(0, 0, W, H); g.fillStyle = '#0b57a4'; g.fillRect(0, 0, W, 52); riga(16, 28, 230, 40, this.N || 'PALMRIDE', '#ffffff'); if (giri) riga(W - 16, 28, 130, 36, `GIRO ${r.giro + 1}`, '#ffd21a', 'right');
    riga(W / 2, 104, W - 30, 96, time(t), '#ffffff', 'center'); const cad = r.cadReal !== null ? r.cadReal : r.kind === 'manuale' ? r.cad : null, L = [[num(r.bike.v * 3.6, 1), 'km/h'], r.kind ? [num(r.watts), 'W'] : null, cad !== null ? [num(cad), 'rpm'] : null, r.tBest ? [time(r.tBest), 'migliore'] : r.hr ? [num(r.hr), 'bpm'] : null].filter(Boolean), w = W / L.length;
    L.forEach(([v, u], i) => { riga(w * (i + 0.5), 172, w - 8, 44, v, i === 1 ? '#ffd21a' : '#dfe7ee', 'center'); riga(w * (i + 0.5), 205, w - 8, 22, u, '#8fa6b8', 'center', 600); }); this.tela.needsUpdate = true;
  }
  dispose() { for (const m of [this.fermo, this.led, this.schermi]) { this.w.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } this.tex.dispose(); this.tela.dispose(); this.w.festa.value.set(0, 0, 0.03); }
}
export const arene = (world, route, nome) => { const viste = new Set(); return route.zone.filter(z => STADI[z.key] && !viste.has(z.key) && viste.add(z.key)).map(z => new Arena(world, route, z, nome)); };
