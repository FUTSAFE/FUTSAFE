// Monoposto da gran premio: una vettura inventata, ripetuta dalla scheda grafica con colori diversi. Partono dalla griglia quando parti tu e poi ti doppiano a ogni giro.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { at } from './route.js';
import { nera, Ripeti, SCHIACCIA } from './ripeti.js';

// Tinte: 0 carbonio, 1 e 2 della vettura, 3 gomma, 4 cerchio, 5 luce posteriore, 6 casco, 7 fascia della gomma.
export function vettura(ombra = false) {
  const P = [], N = [], S = [], I = [];
  const quad = (a, b, c, d, t) => { const u = [0, 1, 2].map(i => c[i] - a[i]), v = [0, 1, 2].map(i => d[i] - b[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, o = P.length / 3; for (const p of [a, b, c, d]) { P.push(...p); N.push(n[0] / l, n[1] / l, n[2] / l); S.push(t); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  // Tronco tra due rettangoli [x0, y0, x1, y1] alle quote za (davanti) e zb (dietro). tappi: 1 davanti, 2 dietro.
  const tronco = (za, A, zb, B, t, tappi = 3) => {
    const p = (z, [x0, y0, x1, y1]) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], a = p(za, A), b = p(zb, B); quad(a[1], b[1], b[2], a[2], t); quad(b[0], a[0], a[3], b[3], t); quad(a[3], a[2], b[2], b[3], t); quad(b[0], b[1], a[1], a[0], t); if (tappi & 1) quad(a[0], a[1], a[2], a[3], t); if (tappi & 2) quad(b[1], b[0], b[3], b[2], t);
  };
  const due = f => { f(1); f(-1); }, sp = (e, x0, x1) => (e > 0 ? [x0, x1] : [-x1, -x0]);
  if (ombra) { const l = (z0, z1, x, h, y = 0.05) => tronco(z1, [-x, y, x, h], z0, [-x, y, x, h], 0); l(-2.3, 0.6, 0.55, 0.62); l(0.6, 2.7, 0.16, 0.45); l(-1.3, 0.2, 0.18, 0.95, 0.6); l(2.25, 2.8, 0.97, 0.16); l(-2.85, -2.35, 0.52, 0.98, 0.78); due(e => { for (const [z, x0, x1] of [[1.70, 0.64, 0.96], [-1.92, 0.56, 0.98]]) { const [a, b] = sp(e, x0, x1); tronco(z + 0.33, [a, 0.02, b, 0.55], z - 0.33, [a, 0.02, b, 0.55], 0); tronco(z + 0.16, [a, 0.55, b, 0.71], z - 0.16, [a, 0.55, b, 0.71], 0); } }); }
  else {
  tronco(1.05, [-0.42, 0.05, 0.42, 0.09], -2.25, [-0.74, 0.05, 0.74, 0.09], 0); // fondo
  tronco(2.62, [-0.10, 0.17, 0.10, 0.26], 1.25, [-0.19, 0.15, 0.19, 0.50], 1, 1); tronco(1.25, [-0.19, 0.15, 0.19, 0.50], 0.35, [-0.33, 0.10, 0.33, 0.61], 1, 0); tronco(0.35, [-0.33, 0.10, 0.33, 0.61], -0.55, [-0.37, 0.10, 0.37, 0.67], 1, 0); // muso e scocca
  quad([-0.21, 0.622, 0.34], [0.21, 0.622, 0.34], [0.24, 0.678, -0.42], [-0.24, 0.678, -0.42], 0); // abitacolo
  tronco(2.10, [-0.075, 0.352, 0.075, 0.40], 1.0, [-0.10, 0.53, 0.10, 0.565], 2, 0);
  due(e => { const [a, b] = sp(e, 0.33, 0.72), [c, d] = sp(e, 0.33, 0.76), [g, h] = sp(e, 0.16, 0.40); tronco(0.22, [a, 0.17, b, 0.52], -0.75, [c, 0.10, d, 0.50], 1, 1); tronco(-0.75, [c, 0.10, d, 0.50], -1.95, [g, 0.10, h, 0.30], 2, 2); const [i, j] = sp(e, 0.38, 0.69); quad([i, 0.23, 0.226], [j, 0.23, 0.226], [j, 0.48, 0.226], [i, 0.48, 0.226], 0); }); // fiancate e prese d'aria
  tronco(-0.45, [-0.13, 0.60, 0.13, 0.98], -1.30, [-0.15, 0.40, 0.15, 0.82], 1, 1); tronco(-1.30, [-0.15, 0.40, 0.15, 0.82], -2.35, [-0.06, 0.28, 0.06, 0.46], 1, 2); quad([-0.09, 0.74, -0.444], [0.09, 0.74, -0.444], [0.09, 0.95, -0.444], [-0.09, 0.95, -0.444], 0); // cofano motore
  tronco(0.46, [-0.022, 0.60, 0.022, 0.66], 0.20, [-0.022, 0.83, 0.022, 0.89], 0, 0); due(e => { const [a, b] = sp(e, 0, 0.17), [c, d] = sp(e, 0.20, 0.25), [g, h] = sp(e, 0.27, 0.32); tronco(0.23, [a, 0.835, b, 0.885], 0.02, [c, 0.835, d, 0.885], 0, 0); tronco(0.02, [c, 0.835, d, 0.885], -0.50, [g, 0.74, h, 0.79], 0, 0); }); // arco di protezione
  { const R = 0.135, o = P.length / 3, w = 7, h = 4; for (let j = 0; j <= h; j++) for (let k = 0; k < w; k++) { const a = Math.PI * j / h, b = k / w * 6.2832, n = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)]; P.push(n[0] * R, 0.785 + n[1] * R, -0.17 + n[2] * R * 1.1); N.push(...n); S.push(j === 2 ? 0 : 6); } for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = o + j * w + k, b = o + j * w + (k + 1) % w; I.push(a, b, a + w, b, b + w, a + w); } }
  tronco(2.80, [-0.97, 0.07, 0.97, 0.095], 2.42, [-0.97, 0.10, 0.97, 0.125], 2); due(e => { const [a, b] = sp(e, 0.14, 0.95); tronco(2.52, [a, 0.15, b, 0.17], 2.22, [a, 0.23, b, 0.25], 1); const [c, d] = sp(e, 0.95, 0.975); tronco(2.80, [c, 0.06, d, 0.20], 2.12, [c, 0.06, d, 0.32], 1); }); // ala davanti
  tronco(-2.36, [-0.50, 0.80, 0.50, 0.825], -2.66, [-0.50, 0.84, 0.50, 0.865], 2); tronco(-2.62, [-0.50, 0.90, 0.50, 0.92], -2.84, [-0.50, 0.98, 0.50, 1.0], 1); due(e => { const [a, b] = sp(e, 0.50, 0.525); tronco(-2.26, [a, 0.46, b, 0.98], -2.88, [a, 0.40, b, 1.02], 1); }); tronco(-2.20, [-0.02, 0.35, 0.02, 0.82], -2.50, [-0.02, 0.35, 0.02, 0.84], 0, 0); tronco(-2.30, [-0.10, 0.24, 0.10, 0.36], -2.62, [-0.07, 0.26, 0.07, 0.34], 0); quad([0.045, 0.265, -2.63], [-0.045, 0.265, -2.63], [-0.045, 0.335, -2.63], [0.045, 0.335, -2.63], 5); // ala dietro e luce
  for (const [z, L, l] of [[1.70, 0.80, 0.155], [-1.92, 0.77, 0.205]]) due(e => {
    const n = 9, R = 0.36, x0 = e * (L - l), x1 = e * (L + l), C = (k, r) => [Math.sin(k / n * 6.2832) * r, Math.cos(k / n * 6.2832) * r], V = (x, k, r) => { const [a, b] = C(k, r); return [x, 0.36 + b, z + a]; };
    for (let k = 0; k < n; k++) { const gira = (a, b, c, d, t) => (e < 0 ? quad(a, b, c, d, t) : quad(d, c, b, a, t)); gira(V(x0, k, R), V(x1, k, R), V(x1, k + 1, R), V(x0, k + 1, R), 3); gira(V(x1, k, R), V(x1, k, 0.27), V(x1, k + 1, 0.27), V(x1, k + 1, R), 3); gira(V(x1 + e * 0.002, k, 0.30), V(x1 + e * 0.002, k, 0.275), V(x1 + e * 0.002, k + 1, 0.275), V(x1 + e * 0.002, k + 1, 0.30), 7); gira(V(x1, k, 0.27), V(x1 - e * 0.05, k, 0), V(x1 - e * 0.05, k + 1, 0), V(x1, k + 1, 0.27), 4); if (k % 2 === 0 && k < n - 1) gira([x0, 0.36, z], V(x0, k, R), V(x0, k + 1, R), V(x0, k + 2, R), 0); }
    const s = z > 0 ? 0.24 : 0.22, B = (y0, za, y1) => { const [a, b] = sp(e, s, s + 0.03), [c, d] = sp(e, L - l - 0.02, L - l + 0.02); const f = [[a, y0, za + 0.03], [a, y0, za - 0.03], [c, y1, z - 0.025], [d, y1, z + 0.025]]; quad(...f, 0); quad(f[3], f[2], f[1], f[0], 0); void b; }; B(0.42, z - 0.28, 0.46); B(0.42, z + 0.28, 0.46); B(0.20, z - 0.24, 0.24); B(0.20, z + 0.24, 0.24); // bracci della sospensione
  });
  }
  return { P: Float32Array.from(P), N: Int8Array.from(N.length / 3 * 4 ? Array.from({ length: N.length / 3 * 4 }, (_, i) => (i % 4 === 3 ? 0 : N[(i >> 2) * 3 + i % 4] * 127)) : []), S: Uint8Array.from(S), I: Uint16Array.from(I) };
}
// iA: posizione e direzione. iB: beccheggio, numero della vettura, luce posteriore.
const POSA = `in vec4 aS; in vec4 iA, iB; void posa(inout vec3 p, inout vec3 n){ float s=sin(iB.x), c=cos(iB.x); p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`;
const VERT = `${POSA} ${GLSL.lightDecl} ${GLSL.fogDecl} uniform vec3 uC[15]; out vec3 vN, vV; flat out vec3 vC; flat out float vG;
void main(){ int t=int(aS.x+.5), k=int(iB.y+.5); vec3 p=position, n=normal; posa(p,n); vG=t==1||t==2||t==6?1.:t==4?.6:t==5?-1.:.18; vC=t==1?uC[k*3]:t==2?uC[k*3+1]:t==6?uC[k*3+2]:t==3?vec3(.085,.085,.09):t==4?vec3(.30,.31,.33):t==5?vec3(1.,.10,.06)*(.35+.65*iB.z):t==7?vec3(.93,.80,.18):vec3(.10,.105,.115);
 vec4 mv=modelViewMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
const FRAG = `precision highp float; in vec3 vN, vV; flat in vec3 vC; flat in float vG; in mediump vec4 vFog; ${GLSL.lightDecl} out vec4 o;
void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vG>=0.){ float f=1.-max(dot(n,v),0.); vec3 h=normalize(v+uSun); c=c*light(n)+uSunCol*vG*.9*pow(max(dot(n,h),0.),42.)+uSky*vG*(.10+.55*f*f*f); } o=vec4(c*vFog.a+vFog.rgb,1.); }`;
// Squadre inventate: nome, tinta, seconda tinta, casco.
export const SQUADRE = [['SCUDERIA DELLA MOLE', '#c8171e', '#f4f4f2', '#ffd21a'], ['PO CORSE', '#1d3f8f', '#e8332a', '#f4f4f2'], ['DORA RACING', '#f07f13', '#1c6fb8', '#17181b'], ['MONVISO GP', '#0f7f6e', '#d6e24a', '#f4f4f2'], ['STURA MOTORI', '#c9ced3', '#12a5a0', '#e8332a']];
const hex = h => new THREE.Vector3(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)); let forma = null;

// Velocità massima in ogni punto del giro: la tenuta nelle curve, poi quanto serve per frenare in tempo e quanto si riesce a riprendere.
export function profilo(route) {
  const n = route.n - 1, d = route.ds, V = new Float32Array(n); for (let i = 0; i < n; i++) { let k = 0; for (let j = -3; j <= 3; j++) k += Math.abs(route.K[(i + j + n) % n]) / 7; const r = 1 / Math.max(k, 1e-4); V[i] = Math.min(78, Math.sqrt(r * Math.min(38, 16 + r * 0.16))); }
  for (let giro = 0; giro < 2; giro++) { for (let q = 2 * n; q > 0; q--) { const i = q % n, j = (i + 1) % n; V[i] = Math.min(V[i], Math.sqrt(V[j] * V[j] + 2 * 26 * d)); } for (let q = 0; q < 2 * n; q++) { const i = q % n, j = (i + 1) % n; V[j] = Math.min(V[j], Math.sqrt(V[i] * V[i] + 2 * spinta(V[i]) * d)); } } return V;
}
export const spinta = v => Math.max(1.2, 13.5 - v * 0.155); // m/s², cala con la resistenza dell'aria
const LATO = -1.95; // corsia di sinistra: chi pedala sta a destra

export class Monoposto {
  // corsa: quante girano; ferme: [metri, scostamento, direzione in più, squadra] per quelle nei box
  constructor(world, route, corsa = 5, ferme = []) {
    this.route = route; this.V = profilo(route); this.ferme = ferme; this.auto = Array.from({ length: corsa }, (_, i) => ({ S: -16 * (i + 1) - 2.9, v: 0, lat: -2.35, via: 0.25 + i * 0.28, tinta: SQUADRE[i % SQUADRE.length][1] })); this.via = 0; this.partite = false; this.arrivo = 1e9; this.p = {}; const o = at(route, 0);
    forma ||= [false, true].map(o => { const f = vettura(o), S = new Uint8Array(f.S.length * 4); f.S.forEach((v, i) => { S[i * 4] = v; }); return { attributi: [['position', f.P, 3], ['normal', f.N, 4, true], ['aS', S, 4]], indici: f.I }; });
    this.copie = new Ripeti(world, corsa + ferme.length, { ...forma[0], materiale: new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...world.light, uC: { value: SQUADRE.flatMap(q => q.slice(1).map(hex)) } } }) }, { ...forma[1], materiale: nera(world, POSA + SCHIACCIA, 1.2) }, { x: o.x, y: o.y, z: o.z }, { raggio: 520, vicino: 110 }); this.gruppo = this.copie.gruppo;
  }
  posa(i, s, lat, giro, luce, ombra = true) { const L = this.route.length, p = at(this.route, ((s % L) + L) % L, this.p), o = this.copie.o; this.copie.metti(p.x - p.tz * lat - o.x, p.y - o.y, p.z + p.tx * lat - o.z, Math.atan2(p.tx, p.tz) + giro, Math.atan(p.grade), i % SQUADRE.length, luce, 0, ombra); }
  // S: metri fatti da chi pedala, v: la sua velocità. Restituisce le due vetture più vicine, per il suono.
  aggiorna(dt, corsa, S, v, now) {
    if (corsa) this.partite = true; const L = this.route.length, n = this.V.length, voci = []; if (this.partite) this.via += dt; this.arrivo = 1e9; this.copie.inizia();
    this.auto.forEach((a, i) => {
      if (this.via > a.via) { const j = Math.floor(((a.S % L) + L) % L / this.route.ds) % n; let t = this.V[j]; const d = i ? this.auto[i - 1] : null; if (d) { const vuoto = d.S - a.S - 5.5; if (vuoto < 7 + a.v * 0.3) t = Math.min(t, Math.max(0, d.v - (7 + a.v * 0.3 - vuoto) * 0.9)); } a.v += Math.max(-30 * dt, Math.min(spinta(a.v) * dt, t - a.v)); a.S += a.v * dt; a.lat += (LATO - a.lat) * Math.min(1, dt * 0.8); }
      this.posa(i, a.S, a.lat, 0, a.v < 2 || Math.floor(now / 120) % 2 ? 1 : 0); let g = ((a.S - S) % L + L) % L; if (g > L / 2) g -= L; voci.push({ g, v: a.v }); if (g < 0 && a.v > v + 4) this.arrivo = Math.min(this.arrivo, -g / (a.v - v)); // g: metri davanti (+) o dietro (−)
    });
    for (const [s, lat, giro, q] of this.ferme) this.posa(q, s, lat, giro, 0.2, false); this.copie.fine(); return voci.sort((a, b) => Math.abs(a.g) - Math.abs(b.g)).slice(0, 2);
  }
  dispose() { this.copie.dispose(); }
}
