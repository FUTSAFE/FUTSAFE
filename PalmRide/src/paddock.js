// Attorno al circuito: box con garage e corsia, reti di protezione, commissari, meccanici, elicottero delle riprese. Le squadre sono inventate.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { canvasTex, Kit } from './props.js';
import { SQUADRE } from './monoposto.js';

const T1 = [1, 1, 1], hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), uno = c => c.map(v => v / 255), scuro = (c, k) => c.map(v => v * k), meno = v => v.map(x => -x), SU = [0, 1, 0], GIU = [0, -1, 0];
const normale = (a, b, c, d) => { const u = [0, 1, 2].map(i => c[i] - a[i]), w = [0, 1, 2].map(i => d[i] - b[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; return n.map(v => v / l); };
// Quadrilatero rivolto verso una direzione. m: maglia del mondo (tinte 0–255), k: Kit (tinte 0–1, con immagine). a e b in basso, c e d in alto: il testo non esce mai allo specchio.
export function lato(K, a, b, c, d, verso, col, tex = 0, z = undefined) { const n = normale(a, b, c, d), ok = n[0] * verso[0] + n[1] * verso[1] + n[2] * verso[2] >= 0, N = ok ? n : meno(n); if (K instanceof Kit) K.quad(...(ok ? [a, b, c, d] : [b, a, d, c]), N, col, tex, z); else K.quad(...(ok ? [a, b, c, d] : [b, a, d, c]), N, col, tex, z || null); }
// Tute: squadre, poi commissari in arancione con la fascia riflettente. Motivo 4: maniche e gambe lunghe.
export const TUTE = [...SQUADRE.map(([, a, b]) => { const s = '#' + hex(a).map(v => Math.round(v * 0.82).toString(16).padStart(2, '0')).join(''); return [a, b, s, s, 4]; }), ['#ff6a13', '#eef3f3', '#ff6a13', '#ff6a13', 6]];

// Box a destra del rettilineo. A Monte Carlo sono al contrario: sul rettilineo danno le spalle, con i portoni del retro aperti, il muretto al primo piano e gli ospiti sopra; la corsia sta dall'altra parte, verso il porto.
// P(s, scostamento, quota) e D(s, lato) sono quelli del tratto; persone e ferme si riempiono per tutto il circuito una volta sola.
const PER = 5; // moduli per squadra
export function box(m, g, k, d, C, a, b, P, D, W, uv, Z, L) {
  const [b0, b1, e] = C.box, n = Math.round((b1 - b0) / 8.6), st = (b1 - b0) / n, FRONTE = 8.8, FONDO = 15.2, RETRO = 16.2, H1 = 3.45, H2 = 4.5, H3 = 7.5;
  for (let i = 0; i < n; i++) {
    const s0 = b0 + i * st, s1 = s0 + st; if (s0 < a || s0 >= b) continue; const q = Math.floor(i / PER) % SQUADRE.length, I = i % PER, [, c1, c2] = SQUADRE[q].map((v, j) => (j ? hex(v) : v)), v = D(s0, -e), r = meno(v), X = (f, x, h) => { const s = s0 + f * st; return P(s, e * (W(s) + x), h); }, p0 = X(0, 0, 0), p1 = X(1, 0, 0), l0 = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) || 1, lungo = [(p1[0] - p0[0]) / l0, 0, (p1[2] - p0[2]) / l0]; // lungo: direzione di marcia
    const muro = (K, x, f0, f1, h0, h1, dir, col, tex, z) => lato(K, X(f0, x, h0), X(f1, x, h0), X(f1, x, h1), X(f0, x, h1), dir, col, tex, z), piano = (K, x0, x1, f0, f1, h, dir, col, tex, z) => lato(K, X(f0, x0, h), X(f1, x0, h), X(f1, x1, h), X(f0, x1, h), dir, col, tex, z), spalla = (K, f, x0, x1, h0, h1, dir, col) => lato(K, X(f, x0, h0), X(f, x1, h0), X(f, x1, h1), X(f, x0, h1), dir, col);
    const cassa = (K, f0, f1, x0, x1, h0, h1, col, sopra = col) => { muro(K, x0, f0, f1, h0, h1, v, col); muro(K, x1, f0, f1, h0, h1, r, col); spalla(K, f0, x0, x1, h0, h1, meno(lungo), col); spalla(K, f1, x0, x1, h0, h1, lungo, col); piano(K, x0, x1, f0, f1, h1, SU, sopra); };
    // Dietro la barriera: marciapiede, colonne di gomme e, sul retro, la corsia dei box
    piano(m, 0.75, FRONTE + 0.4, 0, 1, 0.03, SU, [176, 176, 174], 13, [0, 0, 1.4, 0, 1.4, 1.4, 0, 1.4]); piano(m, RETRO, RETRO + 11, 0, 1, 0.04, SU, [128, 131, 137], 13, [0, 0, 1, 0, 1, 1, 0, 1]); piano(d, RETRO + 6, RETRO + 6.14, 0, 1, 0.055, SU, [0.95, 0.95, 0.94]);
    // Garage: pilastri, interno illuminato, insegna della squadra ogni due porte
    for (const [f0, f1] of [[0, 0.075], [0.925, 1]]) muro(m, FRONTE, f0, f1, 0, H1, v, [236, 238, 240]); const in1 = scuro(uno(c1), 0.75).map(x => x + 0.12), chiaro = [0.84, 0.85, 0.87]; piano(k, FRONTE, FONDO, 0.075, 0.925, 0.05, SU, [0.60, 0.62, 0.65]); muro(k, FONDO, 0.075, 0.925, 0, 2.05, v, in1); muro(k, FONDO, 0.075, 0.925, 2.05, 2.35, v, uno(c2)); muro(k, FONDO, 0.075, 0.925, 2.35, H1, v, chiaro); spalla(k, 0.075, FRONTE, FONDO, 0, H1, lungo, chiaro); spalla(k, 0.925, FRONTE, FONDO, 0, H1, meno(lungo), chiaro); piano(k, FRONTE, FONDO, 0.075, 0.925, H1, GIU, [0.62, 0.64, 0.67]); for (const x of [10.6, 13.4]) piano(k, x, x + 0.35, 0.18, 0.82, H1 - 0.02, GIU, [1.6, 1.6, 1.55]);
    if (I === 1 || I === 3) muro(k, FRONTE - 0.04, I === 3 ? 0.02 : -0.48, I === 3 ? 1.48 : 0.98, H1, H2, v, T1, 1, uv(Z.squadra(q)));
    for (const [f, x] of I === 2 ? [[0.90, 7.7]] : [[0.05, 7.9], [0.13, 7.9], [0.09, 7.2], ...(I % 2 ? [[0.94, 7.8], [0.86, 7.8]] : [])]) { const o = X(f, x, 0), y = I % 2 ? 1.34 : 1.72; k.tubo([{ p: [o[0], o[1] + 0.05, o[2]], a: 0.35 }, { p: [o[0], o[1] + y, o[2]], a: 0.35 }], [0.085, 0.085, 0.09], 8); k.tubo([{ p: [o[0], o[1] + y, o[2]], a: 0.35 }, { p: [o[0], o[1] + y + 0.005, o[2]], a: 0.05 }], [0.16, 0.16, 0.17], 8); k.tubo([{ p: [o[0], o[1] + 0.63, o[2]], a: 0.355 }, { p: [o[0], o[1] + 0.70, o[2]], a: 0.355 }], uno(c2), 8); }
    if (I === 3) cassa(m, 0.45, 0.80, 10.4, 11.1, 0.05, 1.05, c1, [58, 62, 68]); // carrello degli attrezzi
    // Primo piano: il muretto con chi segue la corsa agli schermi, vetrata, tetto a sbalzo con la terrazza
    if (I === 2 || I === 1) for (let j = 0; j < 4; j++) muro(k, FRONTE + 0.02, 0.10 + j * 0.21, 0.27 + j * 0.21, H2 + 0.62, H2 + 1.02, v, [[0.32, 0.62, 0.86], [0.20, 0.72, 0.52], [0.86, 0.70, 0.24]][(j + i) % 3]);
    muro(m, FRONTE - 0.05, 0, 1, H2, H2 + 0.56, v, [176, 203, 217]); muro(m, FRONTE - 0.07, 0, 1, H2 + 0.56, H2 + 0.63, v, [248, 249, 250]); piano(m, FRONTE - 0.05, 11.2, 0, 1, H2, SU, [206, 208, 210]);
    for (const [x, seme, alza] of [[FRONTE + 0.12, i * 7 + 3, 0.02], [FRONTE + 0.95, i * 11 + 5, 0.34]]) { const c = Math.abs(Math.sin(seme * 12.9898) * 43758.5453) % 1, u0 = Math.floor(c * 20) / 20, f = Math.floor(c * 8), v1 = f / 8 + 0.002, v0 = (f + 1) / 8 - 0.002, Q = [X(0, x, H2 + alza), X(1, x, H2 + alza), X(1, x, H2 + alza + 1.25), X(0, x, H2 + alza + 1.25)], nn = [v[0] * 0.88, 0.47, v[2] * 0.88], cg = Math.round(254 * (s0 / L)), no = normale(...Q), ok = no[0] * v[0] + no[2] * v[2] >= 0, U = [u0, v0, u0 + st / 10, v0, u0 + st / 10, v1, u0, v1]; if (ok) g.quad(...Q, nn, [236, 236, 236], cg, U); else g.quad(Q[1], Q[0], Q[3], Q[2], nn, [236, 236, 236], cg, U); }
    { const Q = [X(0, 11.2, H2), X(1, 11.2, H2), X(1, 11.2, H3), X(0, 11.2, H3)], no = normale(...Q), ok = no[0] * v[0] + no[2] * v[2] >= 0; m.quad(...(ok ? Q : [Q[1], Q[0], Q[3], Q[2]]), v, [226, 234, 240], 4, [0, 0, 2, 0, 2, 1, 0, 1]); }
    piano(m, FRONTE - 0.9, 11.2, 0, 1, H3, GIU, [220, 224, 228]); muro(m, FRONTE - 0.9, 0, 1, H3, H3 + 0.45, v, [246, 247, 248]); muro(m, FRONTE - 0.92, 0, 1, H3 + 0.10, H3 + 0.20, v, c1); piano(m, FRONTE - 0.9, RETRO, 0, 1, H3 + 0.45, SU, [222, 226, 229]);
    muro(m, RETRO, 0, 1, H1, H3 + 0.45, r, [204, 209, 214]); for (const [f0, f1] of [[0, 0.075], [0.925, 1]]) muro(m, RETRO, f0, f1, -3, H1, r, [236, 238, 240]); muro(k, RETRO - 0.4, 0.075, 0.925, 0, H1, r, [0.92, 0.93, 0.95]); muro(k, RETRO - 0.38, 0.075, 0.925, 0, 1.3, r, in1); muro(m, RETRO + 0.05, 0, 1, H2 + 0.3, H3 - 0.5, r, [150, 176, 192], 4, [0, 0, 2, 0, 2, 1, 0, 1]); muro(m, RETRO + 0.06, 0, 1, H3 + 0.10, H3 + 0.20, r, c1); if (I === 1 || I === 3) muro(k, RETRO + 0.06, I === 3 ? 0.02 : -0.48, I === 3 ? 1.48 : 0.98, H1, H2, r, T1, 1, uv(Z.squadra(q)));
    // Terrazza in cima: parapetto, ospiti, tendoni bianchi
    muro(m, RETRO - 0.1, 0, 1, H3 + 0.45, H3 + 1.45, r, [226, 230, 234]); muro(m, FRONTE - 0.6, 0, 1, H3 + 0.45, H3 + 1.35, v, [214, 222, 228]); if (i % 2 === 0) { const h = H3 + 3.3; piano(m, 11.2, RETRO - 0.6, 0.1, 1.6, h, SU, [250, 250, 249]); piano(m, 11.2, RETRO - 0.6, 0.1, 1.6, h - 0.25, GIU, [198, 201, 206]); for (const [x, w] of [[11.2, v], [RETRO - 0.6, r]]) muro(m, x, 0.1, 1.6, h - 0.25, h, w, [250, 250, 249]); for (const f of [0.14, 1.52]) for (const x of [11.3, RETRO - 0.8]) { muro(m, x, f, f + 0.02, H3 + 0.45, h - 0.2, v, [160, 165, 172]); muro(m, x, f, f + 0.02, H3 + 0.45, h - 0.2, r, [160, 165, 172]); } }
    for (const [x, w, seme] of [[RETRO - 0.45, r, i * 5 + 1], [FRONTE - 0.25, v, i * 9 + 4]]) { const c = Math.abs(Math.sin(seme * 12.9898) * 43758.5453) % 1, u0 = Math.floor(c * 20) / 20, f = Math.floor(c * 8), v1 = f / 8 + 0.002, v0 = (f + 1) / 8 - 0.002, Q = [X(0.08, x, H3 + 0.45), X(0.92, x, H3 + 0.45), X(0.92, x, H3 + 1.75), X(0.08, x, H3 + 1.75)], no = normale(...Q), ok = no[0] * w[0] + no[2] * w[2] >= 0, U = [u0, v0, u0 + st / 10, v0, u0 + st / 10, v1, u0, v1]; g.quad(...(ok ? Q : [Q[1], Q[0], Q[3], Q[2]]), [w[0] * 0.88, 0.47, w[2] * 0.88], [240, 240, 240], Math.round(254 * (s0 / L)), U); }
    for (const [ce, f, o, f2] of [[i === 0, 0, meno(lungo), -0.008], [i === n - 1, 1, lungo, 1.008]]) if (ce) { spalla(m, f, FRONTE - 0.05, RETRO, -3, H3 + 0.45, o, [224, 228, 232]); spalla(m, f2, FRONTE - 0.05, RETRO, H3 + 0.10, H3 + 0.20, o, c1); lato(k, X(f2, FRONTE + 0.4, 2.6), X(f2, RETRO - 0.4, 2.6), X(f2, RETRO - 0.4, 4.75), X(f2, FRONTE + 0.4, 4.75), o, T1, 1, uv(Z.pannello(0))); }
  }
}
// Chi lavora ai box: [metri, distanza dal bordo pista, verso (0 pista, 1 garage, 2 avanti), squadra, quota]. Vetture ferme: [metri, distanza, squadra].
export function squadra(C) {
  const [b0, b1] = C.box, n = Math.round((b1 - b0) / 8.6), st = (b1 - b0) / n, G = [], F = []; for (let i = 0; i < n; i += PER) { const q = (i / PER) % SQUADRE.length, S = f => b0 + (i + f) * st; F.push([S(2.45), 12.2, q]); G.push([S(1.40), 7.3, 0, q, 0.04], [S(2.12), 7.6, 0, q, 0.04], [S(2.80), 7.5, 0, q, 0.04], [S(3.55), 8.0, 2, q, 0.04], [S(2.10), 10.2, 2, q, 0.05], [S(2.80), 10.6, 1, q, 0.05], [S(1.30), 9.5, 0, q, 4.5], [S(2.30), 9.55, 0, q, 4.5], [S(2.72), 9.5, 0, q, 4.5]); } return { G, F };
}

// ---- Reti sopra le barriere ----
export class Rete {
  constructor() { this.p = []; this.u = []; this.i = []; }
  quad(a, b, c, d, u0, u1, v0, v1) { const o = this.p.length / 3; this.p.push(...a, ...b, ...c, ...d); this.u.push(u0, v0, u1, v0, u1, v1, u0, v1); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); const m = new THREE.Mesh(g, mat); m.renderOrder = 7; return m; }
}
// Maglia di fili ogni 20 cm con un cavo teso ogni 80: da lontano diventa un velo.
export function filo(light) {
  const t = canvasTex(64, 64, g => { g.clearRect(0, 0, 64, 64); g.fillStyle = 'rgba(255,255,255,.62)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 16 + 7, 0, 1.6, 64); g.fillRect(0, i * 16 + 7, 64, 1.6); } g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(0, 38, 64, 3); }, 4); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { ...light, uMap: { value: t } }, vertexShader: `${GLSL.lightDecl} ${GLSL.fogDecl} out highp vec2 vU; out vec3 vC; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=vec3(.46,.49,.52)*light(vec3(0.,1.,0.))*vFog.a+vFog.rgb; gl_Position=projectionMatrix*mv; }`, fragmentShader: 'precision mediump float; in highp vec2 vU; in vec3 vC; uniform sampler2D uMap; out vec4 o; void main(){ o=vec4(vC,texture(uMap,vU).a); }' });
}

// ---- Elicottero delle riprese ----
export function elicottero(light, tex) {
  const k = new Kit(), B = [0.95, 0.96, 0.97], R = [0.80, 0.12, 0.16], V = [0.10, 0.14, 0.19], G = [0.35, 0.37, 0.40];
  k.palla([0, 0, 0.1], [1.0, 1.05, 2.2], B, 0, 10, 6); k.palla([0, 0.24, 1.0], [0.97, 0.84, 1.6], V, 0, 10, 6); k.tubo([{ p: [0, 0.35, -1.2], a: 0.62 }, { p: [0, 0.62, -3.2], a: 0.30 }, { p: [0, 0.95, -6.2], a: 0.16 }], B, 7); k.box(-0.05, 0.9, -6.8, 0.05, 2.35, -5.9, R); k.box(-1.0, 0.84, -5.2, 1.0, 0.92, -4.75, R); k.box(-0.14, 0.9, -0.2, 0.14, 1.5, 0.2, G); k.palla([0, -0.95, 1.7], [0.26, 0.26, 0.26], V, 0, 6, 4);
  for (const e of [-1, 1]) { k.box(e * 0.95 - 0.05, -1.55, -1.5, e * 0.95 + 0.05, -1.45, 2.1, G); for (const z of [-0.7, 1.1]) k.box(e * 0.82 - 0.04, -1.5, z - 0.04, e * 0.82 + 0.04, -0.6, z + 0.04, G); }
  const p = new Kit(); for (let i = 0; i < 3; i++) { const a = i * 2.0944, c = Math.cos(a), s = Math.sin(a), Q = (l, w) => [c * l - s * w, 0, s * l + c * w]; p.quad(Q(0.2, 0.15), Q(5.3, 0.15), Q(5.3, -0.15), Q(0.2, -0.15), SU, [0.20, 0.21, 0.23]); }
  const corpo = k.mesh(light, tex), pale = p.mesh(light, tex, { side: THREE.DoubleSide }); pale.position.y = 1.52; corpo.add(pale); return { corpo, pale };
}
