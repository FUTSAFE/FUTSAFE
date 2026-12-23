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

// Box a destra del rettilineo, a moduli di otto metri. Dalla pista: guard-rail, muretto con i tettucci, corsia, garage aperti, balconata con gli ospiti.
// P(s, scostamento, quota) e D(s, lato) sono quelli del tratto; persone e ferme si riempiono per tutto il circuito una volta sola.
export function box(m, g, k, d, C, a, b, P, D, W, uv, Z, L) {
  const [b0, b1, e] = C.box, n = Math.round((b1 - b0) / 8), st = (b1 - b0) / n, FRONTE = 9.6, FONDO = 16, RETRO = 17, H1 = 3.45, H2 = 4.5, H3 = 7.5;
  for (let i = 0; i < n; i++) {
    const s0 = b0 + i * st, s1 = s0 + st; if (s0 < a || s0 >= b) continue; const q = Math.floor(i / 4) % SQUADRE.length, [, c1, c2] = SQUADRE[q].map((v, j) => (j ? hex(v) : v)), v = D(s0, -e), r = meno(v), X = (f, x, h) => { const s = s0 + f * st; return P(s, e * (W(s) + x), h); }, p0 = X(0, 0, 0), p1 = X(1, 0, 0), l0 = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]) || 1, lungo = [(p1[0] - p0[0]) / l0, 0, (p1[2] - p0[2]) / l0]; // lungo: direzione di marcia
    const muro = (K, x, f0, f1, h0, h1, dir, col, tex, z) => lato(K, X(f0, x, h0), X(f1, x, h0), X(f1, x, h1), X(f0, x, h1), dir, col, tex, z), piano = (K, x0, x1, f0, f1, h, dir, col, tex, z) => lato(K, X(f0, x0, h), X(f1, x0, h), X(f1, x1, h), X(f0, x1, h), dir, col, tex, z), spalla = (K, f, x0, x1, h0, h1, dir, col) => lato(K, X(f, x0, h0), X(f, x1, h0), X(f, x1, h1), X(f, x0, h1), dir, col);
    const cassa = (K, f0, f1, x0, x1, h0, h1, col, sopra = col) => { muro(K, x0, f0, f1, h0, h1, v, col); muro(K, x1, f0, f1, h0, h1, r, col); spalla(K, f0, x0, x1, h0, h1, meno(lungo), col); spalla(K, f1, x0, x1, h0, h1, lungo, col); piano(K, x0, x1, f0, f1, h1, SU, sopra); };
    // Muretto e corsia
    piano(m, 0.72, 2.6, 0, 1, 0.13, SU, [206, 208, 210], 13, [0, 0, 2, 0, 2, 0.5, 0, 0.5]); muro(m, 2.6, 0, 1, -0.3, 0.13, r, [168, 170, 173]); piano(m, 2.6, FRONTE - 1.4, 0, 1, 0.03, SU, [128, 131, 137], 13, [0, 0, 1, 0, 1, 0.7, 0, 0.7]); piano(m, FRONTE - 1.4, FRONTE + 0.4, 0, 1, 0.04, SU, [198, 200, 202], 13, [0, 0, 2, 0, 2, 0.5, 0, 0.5]);
    piano(d, 5.55, 5.67, 0, 1, 0.045, SU, [0.95, 0.95, 0.94]); if (i % 2 === 0) { for (const f of [0.12, 1.86]) piano(d, 5.9, FRONTE - 1.45, f, f + 0.02, 0.045, SU, uno(c1)); piano(d, FRONTE - 1.55, FRONTE - 1.45, 0.12, 1.88, 0.055, SU, uno(c1)); }
    if (i % 4 === 1) { cassa(m, 0.04, 0.80, 1.15, 1.55, 0.13, 1.06, scuro(c1, 0.9), [70, 74, 80]); for (let j = 0; j < 5; j++) muro(k, 1.40, 0.08 + j * 0.14, 0.19 + j * 0.14, 1.10, 1.50, r, [[0.32, 0.62, 0.86], [0.20, 0.72, 0.52], [0.86, 0.70, 0.24]][j % 3]); muro(m, 1.38, 0.06, 0.78, 1.08, 1.52, v, [44, 47, 52]); piano(m, 0.95, 2.45, 0.02, 0.82, 2.55, SU, c1); piano(m, 0.95, 2.45, 0.02, 0.82, 2.43, GIU, [206, 209, 212]); muro(m, 0.95, 0.02, 0.82, 2.43, 2.60, v, c2); muro(m, 2.45, 0.02, 0.82, 2.43, 2.60, r, c2); spalla(m, 0.02, 0.95, 2.45, 2.43, 2.60, meno(lungo), c1); spalla(m, 0.82, 0.95, 2.45, 2.43, 2.60, lungo, c1); for (const f of [0.04, 0.42, 0.79]) { muro(m, 1.6, f, f + 0.012, 0.13, 2.45, v, [176, 181, 186]); muro(m, 1.6, f, f + 0.012, 0.13, 2.45, r, [176, 181, 186]); spalla(m, f, 1.55, 1.65, 0.13, 2.45, meno(lungo), [176, 181, 186]); } }
    // Garage: pilastri, interno illuminato, insegna della squadra ogni due porte
    for (const [f0, f1] of [[0, 0.075], [0.925, 1]]) muro(m, FRONTE, f0, f1, 0, H1, v, [236, 238, 240]); const in1 = scuro(uno(c1), 0.75).map(x => x + 0.12), chiaro = [0.84, 0.85, 0.87]; piano(k, FRONTE, FONDO, 0.075, 0.925, 0.05, SU, [0.60, 0.62, 0.65]); muro(k, FONDO, 0.075, 0.925, 0, 2.05, v, in1); muro(k, FONDO, 0.075, 0.925, 2.05, 2.35, v, uno(c2)); muro(k, FONDO, 0.075, 0.925, 2.35, H1, v, chiaro); spalla(k, 0.075, FRONTE, FONDO, 0, H1, lungo, chiaro); spalla(k, 0.925, FRONTE, FONDO, 0, H1, meno(lungo), chiaro); piano(k, FRONTE, FONDO, 0.075, 0.925, H1, GIU, [0.62, 0.64, 0.67]); for (const x of [10.6, 13.4]) piano(k, x, x + 0.35, 0.18, 0.82, H1 - 0.02, GIU, [1.6, 1.6, 1.55]);
    if (i % 2 === 0) muro(k, FRONTE - 0.04, 0.02, 1.98, H1, H2, v, T1, 1, uv(Z.squadra(q)));
    if (i % 4 !== 1) for (const [f, x] of [[0.16, 10.5], [0.25, 10.5], ...(i % 4 === 3 ? [[0.20, 11.25], [0.82, 10.6]] : [])]) { const o = X(f, x, 0), y = 1.34; k.tubo([{ p: [o[0], o[1] + 0.05, o[2]], a: 0.35 }, { p: [o[0], o[1] + y, o[2]], a: 0.35 }], [0.085, 0.085, 0.09], 8); k.tubo([{ p: [o[0], o[1] + y, o[2]], a: 0.35 }, { p: [o[0], o[1] + y + 0.005, o[2]], a: 0.05 }], [0.16, 0.16, 0.17], 8); k.tubo([{ p: [o[0], o[1] + 0.63, o[2]], a: 0.355 }, { p: [o[0], o[1] + 0.70, o[2]], a: 0.355 }], uno(c2), 8); }
    if (i % 4 === 2) cassa(m, 0.45, 0.80, 11.2, 11.9, 0.05, 1.05, c1, [58, 62, 68]); // carrello degli attrezzi
    // Balconata degli ospiti, vetrata, tetto a sbalzo
    muro(m, FRONTE - 0.05, 0, 1, H2, H2 + 0.56, v, [176, 203, 217]); muro(m, FRONTE - 0.07, 0, 1, H2 + 0.56, H2 + 0.63, v, [248, 249, 250]); piano(m, FRONTE - 0.05, 11.6, 0, 1, H2, SU, [206, 208, 210]);
    for (const [x, seme, alza] of [[FRONTE + 0.12, i * 7 + 3, 0.02], [FRONTE + 0.95, i * 11 + 5, 0.34]]) { const c = Math.abs(Math.sin(seme * 12.9898) * 43758.5453) % 1, u0 = Math.floor(c * 20) / 20, f = Math.floor(c * 8), v1 = f / 8 + 0.002, v0 = (f + 1) / 8 - 0.002, Q = [X(0, x, H2 + alza), X(1, x, H2 + alza), X(1, x, H2 + alza + 1.25), X(0, x, H2 + alza + 1.25)], nn = [v[0] * 0.88, 0.47, v[2] * 0.88], cg = Math.round(254 * (s0 / L)), no = normale(...Q), ok = no[0] * v[0] + no[2] * v[2] >= 0, U = [u0, v0, u0 + st / 10, v0, u0 + st / 10, v1, u0, v1]; if (ok) g.quad(...Q, nn, [236, 236, 236], cg, U); else g.quad(Q[1], Q[0], Q[3], Q[2], nn, [236, 236, 236], cg, U); }
    { const Q = [X(0, 11.6, H2), X(1, 11.6, H2), X(1, 11.6, H3), X(0, 11.6, H3)], no = normale(...Q), ok = no[0] * v[0] + no[2] * v[2] >= 0; m.quad(...(ok ? Q : [Q[1], Q[0], Q[3], Q[2]]), v, [226, 234, 240], 4, [0, 0, 2, 0, 2, 1, 0, 1]); }
    piano(m, FRONTE - 0.9, 11.6, 0, 1, H3, GIU, [220, 224, 228]); muro(m, FRONTE - 0.9, 0, 1, H3, H3 + 0.45, v, [246, 247, 248]); muro(m, FRONTE - 0.92, 0, 1, H3 + 0.10, H3 + 0.20, v, c1); piano(m, FRONTE - 0.9, RETRO, 0, 1, H3 + 0.45, SU, [222, 226, 229]);
    muro(m, RETRO, 0, 1, -3, H3 + 0.45, r, [204, 209, 214]); muro(m, RETRO + 0.02, 0, 1, 3.2, 3.5, r, c1); if (i % 2 === 0) muro(k, RETRO + 0.06, 0.08, 0.92, 0.2, 2.35, r, T1, 1, uv(Z.pannello((i >> 1) % 4)));
    for (const [ce, f, o, f2] of [[i === 0, 0, meno(lungo), -0.008], [i === n - 1, 1, lungo, 1.008]]) if (ce) { spalla(m, f, FRONTE - 0.05, RETRO, -3, H3 + 0.45, o, [224, 228, 232]); spalla(m, f2, FRONTE - 0.05, RETRO, H3 + 0.10, H3 + 0.20, o, c1); lato(k, X(f2, FRONTE + 0.4, 2.6), X(f2, RETRO - 0.4, 2.6), X(f2, RETRO - 0.4, 4.75), X(f2, FRONTE + 0.4, 4.75), o, T1, 1, uv(Z.pannello(0))); }
  }
}
// Chi lavora ai box: [metri, distanza dal bordo pista, verso (0 pista, 1 garage, 2 avanti), squadra]. Vetture ferme: [metri, distanza, squadra].
export function squadra(C) {
  const [b0, b1] = C.box, n = Math.round((b1 - b0) / 8), st = (b1 - b0) / n, G = [], F = []; for (let i = 0; i < n; i += 4) { const q = (i / 4) % SQUADRE.length, S = f => b0 + (i + f) * st; F.push([S(1.5), 12.9, q]); G.push([S(1.22), 1.98, 0, q], [S(1.48), 2.05, 0, q], [S(1.66), 1.95, 0, q], [S(0.55), 8.9, 0, q], [S(1.24), 10.6, 2, q], [S(1.78), 10.9, 1, q], [S(2.40), 8.7, 2, q], [S(2.62), 9.0, 1, q]); } return { G, F };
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
