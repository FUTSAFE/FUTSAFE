// Oggetti lungo la strada: arco di partenza e arrivo, cartelli dei chilometri, scritte sull'asfalto, nomi dei compagni.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { at } from './route.js';

// Il quarto valore del colore dice come si comporta il vertice: 0 tinta unita, 1 con immagine, 2–3 persona che saltella (i decimali sono la fase),
// 4–5 cartello in mano a chi saltella, 6–7 stoffa con immagine che ondeggia (i decimali: quanto).
export const tempo = { value: 0 };
const VS = `in vec4 aC; ${GLSL.lightDecl} uniform float uLit; uniform highp float uTempo; ${GLSL.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
const FS = `precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }`;

const PIENO = [0, 0, 1, 1]; // zona dell'immagine: sinistra, basso, destra, alto
export class Kit { // scatole colorate, pannelli con immagine e forme tonde in una sola geometria
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  quad(a, b, c, d, n, col, tex = 0, z = PIENO) { const o = this.p.length / 3; this.p.push(...a, ...b, ...c, ...d); for (let k = 0; k < 4; k++) { this.n.push(...n); this.c.push(col[0], col[1], col[2], tex); } this.u.push(z[0], z[1], z[2], z[1], z[2], z[3], z[0], z[3]); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  box(x0, y0, z0, x1, y1, z1, col) { this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], col); this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], col); this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], col); this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], col); this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], col); }
  // Tubo a sezioni ellittiche lungo una spezzata: punti { p: [x,y,z], a, b }. Le normali si raccordano.
  tubo(sez, col, lati = 7, modo = 0) {
    const o = this.p.length / 3, i0 = this.i.length; let s = null;
    sez.forEach(({ p, a, b = a }, j) => { const d = unit(sub(sez[Math.min(sez.length - 1, j + 1)].p, sez[Math.max(0, j - 1)].p)); s = unit(s ? sub(s, mul(d, dot(s, d))) : cross(d, Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])); const w = cross(d, s); for (let k = 0; k < lati; k++) { const g = k / lati * 2 * Math.PI, x = Math.cos(g) * a, y = Math.sin(g) * b; this.p.push(p[0] + s[0] * x + w[0] * y, p[1] + s[1] * x + w[1] * y, p[2] + s[2] * x + w[2] * y); this.n.push(0, 0, 0); this.c.push(...col, modo); this.u.push(0, 0); } });
    for (let j = 0; j < sez.length - 1; j++) for (let k = 0; k < lati; k++) { const a = o + j * lati + k, b = o + j * lati + (k + 1) % lati; this.i.push(a, b, a + lati, b, b + lati, a + lati); }
    this.liscia(o, i0);
  }
  palla(c, r, col, modo = 0, w = 8, h = 5, fino = Math.PI) { const o = this.p.length / 3, i0 = this.i.length; for (let j = 0; j <= h; j++) for (let k = 0; k < w; k++) { const a = fino * j / h, b = k / w * 2 * Math.PI; this.p.push(c[0] + Math.sin(a) * Math.cos(b) * r[0], c[1] + Math.cos(a) * r[1], c[2] + Math.sin(a) * Math.sin(b) * r[2]); this.n.push(0, 0, 0); this.c.push(...col, modo); this.u.push(0, 0); } for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = o + j * w + k, b = o + j * w + (k + 1) % w; this.i.push(a, b, a + w, b, b + w, a + w); } this.liscia(o, i0); }
  liscia(o, i0) { // normali medie delle facce appena aggiunte
    const P = this.p, N = this.n; for (let q = i0; q < this.i.length; q += 3) { const [a, b, c] = [this.i[q] * 3, this.i[q + 1] * 3, this.i[q + 2] * 3], x = cross([P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]]); for (const k of [a, b, c]) for (let e = 0; e < 3; e++) N[k + e] += x[e]; }
    for (let k = o * 3; k < N.length; k += 3) { const l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1; for (let e = 0; e < 3; e++) N[k + e] /= l; }
  }
  mesh(light, tex, o = {}) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 4)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i);
    const m = new THREE.Mesh(g, o.mat || new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: { ...light, uMap: { value: tex }, uA: { value: o.alpha ? 1 : 0 }, uLit: { value: o.lit ?? 1 }, uTempo: tempo }, transparent: !!o.alpha, depthWrite: !o.alpha, side: o.side ?? THREE.FrontSide, polygonOffset: !!o.decal, polygonOffsetFactor: -5, polygonOffsetUnits: -5 })); if (o.decal) m.renderOrder = 6; return m;
  }
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
export function canvasTex(w, h, draw, aniso = 4) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = aniso; return t; }
export const F = (w, s, cond = true) => `${w} ${s}px ${cond ? '"Barlow Condensed"' : '"Barlow"'}, sans-serif`;
export const dispose = m => { m.traverse?.(o => { if (o.geometry) { o.geometry.dispose(); o.material.uniforms?.uMap?.value?.dispose?.(); o.material.dispose(); } }); };
export const face = (m, p, off = 0, dy = 0) => { m.position.set(p.x - p.tz * off, p.y + dy, p.z + p.tx * off); m.rotation.y = Math.atan2(-p.tx, -p.tz); return m; };

export function arch(light, route, s, text, sub) {
  const p = at(route, s), w = (p.width || 6) / 2 + 0.9, k = new Kit(), BL = [0.043, 0.341, 0.643], WH = [0.97, 0.97, 0.96];
  for (const x of [-1, 1]) { const a = x < 0 ? -w - 0.55 : w, b = a + 0.55; k.box(a, -0.8, -0.28, b, 5.1, 0.28, WH); for (let y = 0; y < 5; y++) k.box(a - 0.012, y, -0.292, b + 0.012, y + 0.5, 0.292, BL); }
  k.box(-w - 0.55, 5.1, -0.3, w + 0.55, 6.45, 0.3, BL); k.quad([-w - 0.4, 5.2, 0.312], [w + 0.4, 5.2, 0.312], [w + 0.4, 6.35, 0.312], [-w - 0.4, 6.35, 0.312], [0, 0, 1], [1, 1, 1], 1); k.quad([w + 0.4, 5.2, -0.312], [-w - 0.4, 5.2, -0.312], [-w - 0.4, 6.35, -0.312], [w + 0.4, 6.35, -0.312], [0, 0, -1], [1, 1, 1], 1);
  const t = canvasTex(1024, 144, (g, W, H) => { g.fillStyle = '#0b57a4'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.roundRect(8, 8, W - 16, H - 16, 14); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = F(700, 92); g.fillText(text, W / 2, sub ? H * 0.42 : H * 0.53, W - 60); if (sub) { g.font = F(600, 34); g.fillText(sub, W / 2, H * 0.80, W - 80); } });
  return face(k.mesh(light, t), p);
}
// Cartello dei chilometri, con la pendenza del chilometro che segue.
export function kmSign(light, route, s, km, grade, dir = 1) {
  const p = at(route, s); if (dir < 0) { p.tx = -p.tx; p.tz = -p.tz; } const k = new Kit(), G = [0.55, 0.57, 0.59];
  k.box(-0.035, -0.6, -0.03, 0.035, 1.55, 0.03, G); k.box(-0.36, 1.2, 0.0, 0.36, 1.98, 0.04, G); k.quad([-0.35, 1.21, 0.045], [0.35, 1.21, 0.045], [0.35, 1.97, 0.045], [-0.35, 1.97, 0.045], [0, 0, 1], [1, 1, 1], 1);
  const steep = grade >= 0.03, t = canvasTex(192, 208, (g, W, H) => { g.fillStyle = steep ? '#6f4426' : '#0b57a4'; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.roundRect(7, 7, W - 14, H - 14, 12); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = F(600, 44); g.fillText('km', W / 2, 40); g.font = F(700, 92); g.fillText(String(km), W / 2, 100, W - 30); g.font = F(600, 44); g.fillText(`${(grade * 100).toFixed(1).replace('.', ',')}%`, W / 2, 170, W - 30); });
  return face(k.mesh(light, t), p, (p.width || 6) / 2 + 1.35, 0);
}
export function tag(name, sub) { // nome sopra un compagno di strada
  const t = canvasTex(256, 72, (g, W, H) => { g.font = F(600, 40); const w = Math.min(W - 8, g.measureText(name).width + (sub ? g.measureText(' ' + sub).width * 0.8 : 0) + 36); g.fillStyle = 'rgba(38,40,43,.78)'; g.beginPath(); g.roundRect((W - w) / 2, 8, w, 52, 6); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; const x = (W - w) / 2 + 18; g.fillText(name, x, 36); if (sub) { const o = g.measureText(name + ' ').width; g.font = F(500, 32); g.fillStyle = '#c4c9ce'; g.fillText(sub, x + o, 37); } });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(1.5, 0.42, 1); s.position.y = 2.15; s.renderOrder = 60; return s;
}
// Un cartello, una scritta e un'etichetta qualunque: servono solo a preparare i programmi grafici prima della partenza.
export function campioni(light) {
  const k = () => { const q = new Kit(); q.quad([0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 1, 1], 1); return q; }, t = () => canvasTex(4, 4, () => {});
  return [k().mesh(light, t()), k().mesh(light, t(), { alpha: true, decal: true, side: THREE.DoubleSide }), tag('', '')];
}
