// Scena 3D: materiali, cielo, luce, celle del mondo caricate mentre si pedala, qualità adattiva.
import { RATES, Rhythm, gpuTier } from './rhythm.js';
import * as THREE from 'three';
import * as SH from './shaders.js';
import { hexRgb } from './rider.js';

THREE.ColorManagement.enabled = false; // colori già pronti per lo schermo, senza conversioni
const V3 = h => new THREE.Vector3(...hexRgb(h)), scaled = (h, k) => V3(h).multiplyScalar(k);

export const LIGHTS = {
  mattina: { name: 'Mattina', el: 34, az: 118, sun: ['#ffe6bd', 0.56], sky: ['#e3ebf7', 0.80], gnd: ['#c9c2ad', 0.60], fog: '#bcd3e8', fogSun: '#f6ead3', top: '#3f7fc4', hor: '#c9deec', disc: '#fff3d6', cloud: 0.02, shadow: 0.42, night: 0, haze: [0.80, 1 / 8600] },
  giorno: { name: 'Mezzogiorno', el: 56, az: 188, sun: ['#fff5e3', 0.50], sky: ['#ebf1f9', 0.82], gnd: ['#c8c4b4', 0.64], fog: '#c2d8ea', fogSun: '#eef0ea', top: '#2f74c0', hor: '#bfd8ea', disc: '#fffaf0', cloud: -0.02, shadow: 0.44, night: 0, haze: [0.80, 1 / 9000] },
  sera: { name: 'Tramonto', el: 13, az: 262, sun: ['#ffab60', 0.78], sky: ['#c9c8e2', 0.70], gnd: ['#b09a98', 0.54], fog: '#d9bfae', fogSun: '#ffc78a', top: '#46619e', hor: '#f0bd8f', disc: '#ffd9a0', cloud: 0.07, shadow: 0.34, night: 0.35, haze: [0.86, 1 / 6400] },
};
export function sunVector(name) { const l = LIGHTS[name] || LIGHTS.mattina, e = l.el * Math.PI / 180, a = l.az * Math.PI / 180; return { x: Math.sin(a) * Math.cos(e), y: Math.sin(e), z: -Math.cos(a) * Math.cos(e), cot: Math.min(3.2, 1 / Math.tan(e)) }; }

// ---- Trama di rumore ripetibile: R fine, G media, B nuvole ----
function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4), rnd = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const val = (x, y, p, s) => { const f = N / p, u = x / f, v = y / f, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const q = (m, n) => rnd(((m % p) + p) % p, ((n % p) + p) % p, s); return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4;
    d[k] = 255 * (0.45 * val(x, y, 128, 1) + 0.35 * val(x, y, 64, 2) + 0.2 * val(x, y, 22, 3));
    d[k + 1] = 255 * (0.40 * val(x, y, 7, 4) + 0.32 * val(x, y, 17, 5) + 0.28 * val(x, y, 41, 6));
    d[k + 2] = 255 * (0.5 * val(x, y, 5, 7) + 0.27 * val(x, y, 11, 8) + 0.15 * val(x, y, 23, 9) + 0.08 * val(x, y, 47, 10)); d[k + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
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
function facadeTexture() {
  const S = 128, L = 7, Q = 2, D = S * Q, all = new Uint8Array(D * D * 4 * L), c = document.createElement('canvas'); c.width = c.height = D; const g = c.getContext('2d', { willReadFrequently: true }); g.scale(Q, Q); // disegno a 128, pixel doppi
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
  const t = new THREE.DataArrayTexture(all, D, D, L); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

const MEMO = 'palmride.nitidezza.';
export class World {
  constructor(canvas, call, { quality = 'auto' } = {}) {
    this.call = call; this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' });
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; r.shadowMap.enabled = false;
    this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = true; this.camera = new THREE.PerspectiveCamera(56, 1.6, 0.3, 46000);
    this.noise = noiseTexture(); this.fac = facadeTexture();
    const U = v => ({ value: v }), P = () => new THREE.Vector3();
    this.light = { uSun: U(P()), uSunCol: U(P()), uSky: U(P()), uGnd: U(P()), uFog: U(P()), uFogSun: U(P()), uFogK: U(new THREE.Vector2()) };
    this.shadowK = U(0.4); this.night = U(0); this.shared = { light: this.light, shadowK: this.shadowK };
    const mk = (vs, fs, u, o = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...this.light, ...u }, ...o });
    this.matObj = mk(SH.objVert, SH.objFrag, { uFac: U(this.fac), uNight: this.night });
    this.matFar = mk(SH.farVert, SH.farFrag, { uNoise: U(this.noise), uOff: U(new THREE.Vector2()) });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 14), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.skyVert, fragmentShader: SH.skyFrag, uniforms: { uSun: this.light.uSun, uFog: this.light.uFog, uFogSun: this.light.uFogSun, uTop: U(P()), uHor: U(P()), uDisc: U(P()), uNoise: U(this.noise), uT: U(0), uCloud: U(0) }, side: THREE.BackSide, depthWrite: false }));
    this.sky.frustumCulled = false; this.sky.renderOrder = 50; this.scene.add(this.sky);
    this.mk = mk; this.U = U; this.cells = new Map(); this.pending = new Map(); this.ready = []; this.far = null; this.farAt = null; this.epoch = 0;
    this.names = []; this.onNames = null; this.stats = { fps: 60, ms: 0, calls: 0, tris: 0, chunkMs: [] };
    const gl = r.getContext(), ex = gl.getExtension('WEBGL_debug_renderer_info');
    this.tier = gpuTier(ex ? gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) : ''); this.rhythm = new Rhythm(); this.rate = 'auto';
    this.setLight('mattina'); this.setQuality(quality); this.resize();
  }
  setLight(name) {
    const l = LIGHTS[name] || LIGHTS.mattina, s = sunVector(name), L = this.light; this.lightName = name; this.sunV = s;
    L.uSun.value.set(s.x, s.y, s.z); L.uSunCol.value.copy(scaled(...l.sun)); L.uSky.value.copy(scaled(...l.sky)); L.uGnd.value.copy(scaled(...l.gnd)); L.uFog.value.copy(V3(l.fog)); L.uFogSun.value.copy(V3(l.fogSun)); L.uFogK.value.set(...l.haze);
    const u = this.sky.material.uniforms; u.uTop.value.copy(V3(l.top)); u.uHor.value.copy(V3(l.hor)); u.uDisc.value.copy(V3(l.disc)); u.uCloud.value = l.cloud; this.shadowK.value = l.shadow; this.night.value = l.night;
  }
  // Qualità: raggio visibile, dettaglio, risoluzione massima e minima. "auto" dipende dalla GPU e si adatta ai tempi misurati.
  setQuality(q) {
    this.quality = q; [this.radius, this.detail, this.maxScale, this.minScale] = q === 'fluida' ? [560, 1, 0.8, 0.55] : q === 'bella' ? [980, 3, 1.5, 0.9] : this.tier === 0 ? [600, 1, 1, 0.55] : [760, 2, 1.15, 0.6];
    this.setRate(this.rate);
  }
  // Fotogrammi al secondo: 'auto' li sceglie dalla GPU. Lo schermo resta comunque il limite.
  setRate(v) {
    this.rate = v || 'auto'; this.rhythm.set(this.rate === 'auto' ? RATES[this.tier] : +this.rate); this.ceil = this.maxScale; this.stats.good = 0;
    this.scale = Math.min(this.maxScale, devicePixelRatio || 1); if (this.quality !== 'bella') { const m = +localStorage.getItem(MEMO + this.rhythm.goal); this.scale = Math.max(this.minScale, Math.min(this.scale, m || (this.tier === 0 ? 0.85 : 9))); } // la nitidezza trovata nell'ultima uscita
    this.resize();
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; if (!w || !h) return;
    this.renderer.setPixelRatio(this.scale); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.fov = w > h ? 54 : 70; this.camera.updateProjectionMatrix();
  }
  async start(route) {
    this.clear(); this.route = route; const e = ++this.epoch, f = route.frame, s = this.sunV;
    const c = a => Float64Array.from(a), R = { n: route.n, ds: route.ds, known: route.known, X: c(route.X), Z: c(route.Z), H: c(route.H), G: Float32Array.from(route.G), W: Float32Array.from(route.W), T: Uint8Array.from(route.T), F: Uint8Array.from(route.F) };
    await this.call('world', { epoch: e, lon0: f.lon0, lat0: f.lat0, route: R, sun: { dx: -s.x / Math.hypot(s.x, s.z), dz: -s.z / Math.hypot(s.x, s.z), cot: s.cot, shadow: this.shadowK.value }, detail: this.detail, quote: Object.fromEntries(route.zone.map(o => [o.key, o.y])) });
    const S = 2 * Math.PI * 6378137 / 2 ** 17; this.C = S * f.k; this.cx0 = (f.mx0 + Math.PI * 6378137) / S; this.cy0 = (Math.PI * 6378137 - f.my0) / S;
  }
  clear() { for (const c of this.cells.values()) this.drop(c); this.cells.clear(); this.pending.clear(); this.ready.length = 0; this.names.length = 0; if (this.far) { this.scene.remove(this.far); this.far.geometry.dispose(); this.far = null; } this.farAt = null; this.farBusy = false; }
  drop(c) { for (const m of c.meshes) { this.scene.remove(m); m.geometry.dispose(); if (m.material !== this.matObj) m.material.dispose(); } c.tex?.dispose(); c.tex?.image?.close?.(); }
  cellCenter(cx, cy) { return [(cx + 0.5 - this.cx0) * this.C, (cy + 0.5 - this.cy0) * this.C]; }

  // Decide quali celle servono attorno a (x,z), con precedenza a quelle davanti.
  stream(x, z, tx, tz) {
    if (!this.route || !this.C) return;
    const n = Math.ceil(this.radius / this.C) + 1, c0 = Math.floor(x / this.C + this.cx0), c1 = Math.floor(z / this.C + this.cy0), want = [];
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
      const cx = c0 + i, cy = c1 + j, [px, pz] = this.cellCenter(cx, cy), dx = px - x, dz = pz - z, d = Math.hypot(dx, dz); if (d > this.radius + this.C * 0.4) continue;
      const k = cx + '/' + cy; if (this.cells.has(k) || this.pending.has(k)) continue; want.push([d < this.C ? d - 1e4 : d * (1.25 - 0.55 * (dx * tx + dz * tz) / (d || 1)), cx, cy, k]);
    }
    want.sort((a, b) => a[0] - b[0]);
    for (const [, cx, cy, k] of want) {
      if (this.pending.size >= 6) break; this.pending.set(k, 1); const e = this.epoch;
      this.call('chunk', { cx, cy, epoch: e }).then(r => { if (e !== this.epoch) return; this.pending.delete(k); if (r.error) { this.cells.set(k, { meshes: [], fail: performance.now() }); return; } if (!r.stale) this.ready.push([k, r]); });
    }
    this.missing = want.length + this.pending.size + this.ready.length;
    const far = this.radius + this.C * 1.7, now = performance.now();
    for (const [k, c] of this.cells) { if (c.fail && now - c.fail > 15000) { this.cells.delete(k); continue; } if (c.bare && now - c.bare > 40000 && navigator.onLine) { this.drop(c); this.cells.delete(k); continue; } const [a, b] = k.split('/'), [px, pz] = this.cellCenter(+a, +b); if (Math.hypot(px - x, pz - z) > far) { this.drop(c); this.cells.delete(k); } }
    if (!this.farBusy && (!this.farAt || Math.hypot(x - this.farAt[0], z - this.farAt[1]) > 240)) {
      this.farBusy = true; const e = this.epoch, fx = x + tx * 120, fz = z + tz * 120;
      this.call('far', { x: fx, z: fz, epoch: e }).then(r => { if (e !== this.epoch) return; this.farBusy = false; this.farAt = [x, z]; if (!r.error && !r.stale && !r.fail) this.setFar(r); });
    }
  }
  setFar(r) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.N, 4, true)); g.setAttribute('aTint', new THREE.BufferAttribute(r.C, 4, true)); g.setIndex(new THREE.BufferAttribute(r.I, 1));
    if (this.far) { this.scene.remove(this.far); this.far.geometry.dispose(); }
    this.far = new THREE.Mesh(g, this.matFar); this.far.position.set(r.x, 0, r.z); this.far.frustumCulled = false; this.far.renderOrder = 20; this.matFar.uniforms.uOff.value.set(((r.x % 7200) + 7200) % 7200, ((r.z % 7200) + 7200) % 7200); this.scene.add(this.far); freeze(this.far);
  }
  integrate(max = 1) { // al massimo una cella per fotogramma, per non far scattare l'immagine
    for (let i = 0; i < max && this.ready.length; i++) { const [k, r] = this.ready.shift(); this.addCell(k, r); }
  }
  addCell(k, r) {
    const cell = { meshes: [], bare: r.bare ? performance.now() : 0 }, C = r.C, tex = new THREE.Texture(r.bitmap); this.stats.chunkMs.push(r.ms); if (this.stats.chunkMs.length > 200) this.stats.chunkMs.shift();
    tex.flipY = false; tex.premultiplyAlpha = true; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.anisotropy = r.dist < 26 ? 4 : 2; tex.needsUpdate = true; cell.tex = tex;
    let lo = 1e9, hi = -1e9; for (let i = 1; i < r.ground.P.length; i += 3) { const y = r.ground.P[i]; if (y < lo) lo = y; if (y > hi) hi = y; }
    const sphere = new THREE.Sphere(new THREE.Vector3(C / 2, (lo + hi) / 2 + 8, C / 2), Math.hypot(C * 0.72, (hi - lo) / 2 + 24)), mod = v => ((v % 72) + 72) % 72;
    const add = (geo, mat, order) => { geo.boundingSphere = sphere; const m = new THREE.Mesh(geo, mat); m.position.set(r.ox, 0, r.oz); m.renderOrder = order; freeze(m); this.scene.add(m); cell.meshes.push(m); };
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(r.ground.P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(r.ground.N, 4, true)); G.setAttribute('aTint', new THREE.BufferAttribute(r.ground.C, 4, true)); G.setIndex(new THREE.BufferAttribute(r.ground.I, 1));
    add(G, this.mk(SH.groundVert, SH.groundFrag, { uMap: this.U(tex), uNoise: this.U(this.noise), uC: this.U(C), uOff: this.U(new THREE.Vector2(mod(r.ox), mod(r.oz))) }, { side: THREE.DoubleSide }), 10);
    if (r.objects) { const o = r.objects, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.C, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.U, 2)); g.setIndex(new THREE.BufferAttribute(o.I, 1)); add(g, this.matObj, 2); }
    if (r.road) { const o = r.road, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aRoad', new THREE.BufferAttribute(o.A, 4)); g.setIndex(new THREE.BufferAttribute(o.I, 1)); add(g, this.mk(SH.roadVert, SH.roadFrag, { uMap: this.U(tex), uNoise: this.U(this.noise), uC: this.U(C) }, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 4); }
    if (r.names) for (const s of r.names) this.names.push(s);
    this.cells.set(k, cell);
  }
  render(t) {
    const r = this.renderer; this.sky.material.uniforms.uT.value = t * 0.00035; this.sky.position.copy(this.camera.position);
    r.info.reset(); r.clear(true, true, true); r.render(this.scene, this.camera); this.stats.calls = r.info.render.calls; this.stats.tris = r.info.render.triangles;
  }
  // Misura i fotogrammi e regola la risoluzione: prima si scende di nitidezza, poi (se il ritmo è automatico) a un ritmo più basso ma regolare, infine si accorcia la vista.
  pace(dt) {
    const s = this.stats; s.acc = (s.acc || 0) + dt; s.n = (s.n || 0) + 1; if (dt > 0.045) s.slow = (s.slow || 0) + 1;
    if (s.acc < 1.5) return; const fps = s.n / s.acc; s.fps = fps; s.acc = 0; s.n = 0; s.slow = 0; if (this.ready.length || this.quality === 'bella') return;
    const goal = this.rhythm.goal; let k = this.scale;
    if (fps < goal * 0.86) {
      s.good = 0; this.ceil = Math.min(this.ceil, k);
      if (k > this.minScale + 0.01) k = Math.max(this.minScale, k * (fps < goal * 0.65 ? 0.8 : 0.9));
      else if (this.rate === 'auto' && goal > 30 && fps < goal * 0.77) { this.rhythm.set(goal > 60 ? 60 : 30); this.ceil = this.maxScale; k = Math.min(this.maxScale, k * 1.35); }
      else if (this.radius > 460) this.radius = 460;
    } else if (fps > goal * 0.965) {
      s.good = (s.good || 0) + 1; if (s.good > 7 && k * 1.07 <= this.ceil) { k *= 1.07; s.good = 0; } else if (s.good > 40) { this.ceil = Math.min(this.maxScale, this.ceil * 1.08); s.good = 8; }
    } else s.good = 0;
    if (Math.abs(k - this.scale) > 0.01) { this.scale = k; this.resize(); try { localStorage.setItem(MEMO + this.rhythm.goal, k.toFixed(2)); } catch { /* memoria piena */ } }
  }
}
function freeze(m) { m.updateMatrixWorld(true); m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; }
