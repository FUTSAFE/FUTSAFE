// Scena 3D: materiali, cielo, luce, celle del mondo caricate mentre si pedala, qualità adattiva.
import { Regia, Rhythm, gpuTier } from './rhythm.js';
import * as THREE from 'three';
import * as SH from './shaders.js';
import { forme, hexRgb } from './rider.js';
import { at } from './route.js';
import { LIGHTS, sunVector } from './luci.js';
import { zona } from './orizzonte.js';
import { semina } from './tifo.js';
import { tempo } from './props.js';

THREE.ColorManagement.enabled = false; // colori già pronti per lo schermo, senza conversioni
const V3 = h => new THREE.Vector3(...hexRgb(h)), scaled = (h, k) => V3(h).multiplyScalar(k);

const MEMO = 'palmride.nitida.', RITMO = 'palmride.ritmo'; for (const g of [30, 60, 90, 120, 144]) try { localStorage.removeItem('palmride.nitidezza.' + g); } catch { /* niente da togliere */ } // le misure delle versioni fino alla 1.3 non valgono più
const memo = k => { try { return localStorage.getItem(k); } catch { return null; } }, ricorda = (k, v) => { try { localStorage.setItem(k, v); } catch { /* memoria piena */ } };
const trama = (t, aniso = 1) => { t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; return t; };
// Dentro ogni gruppo si disegna dal più vicino: ciò che resta nascosto dietro non costa pixel.
const vicinoPrima = (a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.z - b.z || a.id - b.id;
const pausa = ms => new Promise(r => setTimeout(r, ms));

export class World {
  constructor(canvas, call, { quality = 'auto', rate = 'auto', hz = 60 } = {}) {
    this.call = call; this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: true, powerPreference: 'high-performance' });
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; r.shadowMap.enabled = false; r.setOpaqueSort(vicinoPrima); r.debug.checkShaderErrors = false; // il controllo si fa una volta sola, a compilazione finita
    this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = true; this.camera = new THREE.PerspectiveCamera(56, 1.6, 0.3, 46000);
    this.noise = trama(new THREE.DataTexture(null, 256, 256)); this.fac = trama(new THREE.DataArrayTexture(null, 256, 256, 1), 4);
    this.trame = call('trame').then(t => { if (t.error) throw new Error(t.error); this.noise.image = { data: t.noise, width: 256, height: 256 }; this.fac.image = { data: t.fac, width: 256, height: 256, depth: t.strati }; this.noise.needsUpdate = this.fac.needsUpdate = true; forme(t.corpi); });
    const U = v => ({ value: v }), P = () => new THREE.Vector3();
    this.light = { uSun: U(P()), uSunCol: U(P()), uSky: U(P()), uGnd: U(P()), uFog: U(P()), uFogSun: U(P()), uFogK: U(new THREE.Vector2()) };
    this.shadowK = U(0.4); this.night = U(0); this.shared = { light: this.light, shadowK: this.shadowK };
    const mk = (vs, fs, u, o = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, uniforms: { ...this.light, ...u }, ...o });
    this.matObj = mk(SH.objVert, SH.objFrag, { uFac: U(this.fac), uNight: this.night });
    this.festa = U(new THREE.Vector3(0, 0, 0.03)); this.tempo = tempo; this.gente = trama(new THREE.Texture(), 2); this.gente.flipY = false; this.gente.premultiplyAlpha = true; this.gente.wrapT = THREE.ClampToEdgeWrapping; this.matFolla = mk(SH.follaVert, SH.follaFrag, { uMap: U(this.gente), uTempo: tempo, uFesta: this.festa }); // festa: angolo della ola, altezza della ola, quanto saltella il pubblico
    this.matAcqua = mk(SH.acquaVert, SH.acquaFrag, { uNoise: U(this.noise), uT: tempo, uVicino: U(0), uHor: U(P()), uTop: U(P()), uDisc: U(P()) }); this.matFiume = this.matAcqua.clone(); for (const [k, u] of Object.entries(this.matAcqua.uniforms)) if (k !== 'uVicino') this.matFiume.uniforms[k] = u; this.matFiume.polygonOffset = true; this.matFiume.polygonOffsetFactor = -3; this.matFiume.polygonOffsetUnits = -8; this.lontani = [];
    this.matFar = mk(SH.farVert, SH.farFrag, { uNoise: U(this.noise), uOff: U(new THREE.Vector2()), uCitta: U(new THREE.Vector3(0, 1, 0)) });
    this.sky = new THREE.Mesh(cupola(), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.skyVert, fragmentShader: SH.skyFrag, uniforms: { uSun: this.light.uSun, uFog: this.light.uFog, uFogSun: this.light.uFogSun, uTop: U(P()), uHor: U(P()), uDisc: U(P()), uNoise: U(this.noise), uT: U(0), uCloud: U(0) }, side: THREE.BackSide, depthWrite: false }));
    this.sky.frustumCulled = false; this.sky.renderOrder = 50; this.scene.add(this.sky);
    this.mk = mk; this.U = U; this.cells = new Map(); this.pending = new Map(); this.ready = []; this.fresh = []; this.far = null; this.farAt = null; this.epoch = 0; this.liberi = { suolo: [], strada: [], tele: new Map() };
    this.volo = 0; this.arrivi = 0; this.names = []; this.posti = new Map(); this.piano = { cart: [], scritte: [] }; this.stats = { fps: 60, calls: 0, tris: 0, chunkMs: [] }; this.lavoro = 0; this.turno = 0;
    const gl = r.getContext(), ex = gl.getExtension('WEBGL_debug_renderer_info');
    this.tier = gpuTier(ex ? gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) : ''); this.rhythm = new Rhythm(); this.rhythm.hz = hz; this.regia = new Regia(); this.rate = rate; this.acceso = false;
    this.setLight('mattina'); this.setQuality(quality);
  }
  setLight(name) {
    const l = LIGHTS[name] || LIGHTS.mattina, s = sunVector(name), L = this.light; this.lightName = name; this.sunV = s;
    L.uSun.value.set(s.x, s.y, s.z); L.uSunCol.value.copy(scaled(...l.sun)); L.uSky.value.copy(scaled(...l.sky)); L.uGnd.value.copy(scaled(...l.gnd)); L.uFog.value.copy(V3(l.fog)); L.uFogSun.value.copy(V3(l.fogSun)); L.uFogK.value.set(...l.haze);
    const u = this.sky.material.uniforms; u.uTop.value.copy(V3(l.top)); u.uHor.value.copy(V3(l.hor)); u.uDisc.value.copy(V3(l.disc)); u.uCloud.value = l.cloud; const q = this.matAcqua.uniforms; q.uHor.value.copy(u.uHor.value); q.uTop.value.copy(u.uTop.value); q.uDisc.value.copy(u.uDisc.value); this.shadowK.value = l.shadow; this.night.value = l.night;
  }
  // Qualità: raggio visibile, dettaglio, risoluzione massima e minima. "auto" dipende dalla GPU e si adatta ai tempi misurati.
  setQuality(q) {
    this.quality = q; [this.radius, this.detail, this.maxScale, this.minScale] = q === 'fluida' ? [560, 1, 0.8, 0.55] : q === 'bella' ? [980, 3, 1.5, 0.9] : this.tier === 0 ? [600, 1, 1.1, 0.55] : [760, 2, 1.15, 0.6];
    this.setRate(this.rate);
  }
  // Fotogrammi al secondo: 'auto' parte dalla classe della GPU e poi si regola sui tempi misurati. Lo schermo resta comunque il limite.
  setRate(v) {
    this.rate = v || 'auto'; const hz = this.rhythm.hz, [g, quando] = (memo(RITMO) || '').split('@'), noto = this.rate === 'auto' && Date.now() - quando < (+g > 30 ? 30 : 7) * 864e5 ? +g : 0; // un ritmo basso si ritenta dopo una settimana
    this.regia.avvia({ rate: this.rate, tier: this.tier, hz, min: this.minScale, max: Math.min(this.maxScale, devicePixelRatio || 1), memo: noto, tentativi: noto === 30 ? 0 : 2, fissa: this.quality === 'bella' });
    this.rhythm.set(this.regia.goal); const m = +memo(MEMO + this.regia.goal); if (this.quality === 'bella') this.regia.scale = this.regia.max; else this.regia.scale = Math.max(this.minScale, Math.min(this.regia.max, m || (this.tier === 0 ? 0.85 : 9))); // la nitidezza trovata nell'ultima uscita
    this.scale = this.regia.scale; this.resize();
  }
  // Nel menu la tela resta minuscola: non occupa memoria della scheda grafica finché non si parte.
  accendi(si) { this.acceso = si; this.resize(); }
  resize() {
    if (!this.acceso) { if (this.canvas.width !== 8) this.renderer.setDrawingBufferSize(8, 8, 1); return; }
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; if (!w || !h) return;
    const r = this.renderer, c = this.canvas; if (c.width !== Math.floor(w * this.scale) || c.height !== Math.floor(h * this.scale) || r.getPixelRatio() !== this.scale) r.setDrawingBufferSize(w, h, this.scale); this.camera.aspect = w / h; this.camera.fov = w > h ? 54 : 70; this.camera.updateProjectionMatrix();
  }
  async start(route) {
    const tifosi = route.circuito ? 'misto' : route.zone.some(o => o.key === 'roma') ? 'roma' : route.zone.length ? 'stadi' : null; if (tifosi && this.tifosi !== tifosi) { this.tifosi = tifosi; this.tribune = this.call('folla', { tipo: tifosi }).then(r => { this.gente.image = r.bitmap; this.gente.needsUpdate = true; }); } await this.trame; await this.tribune; const firma = [this.lightName, this.detail, route.zone.map(o => o.y)].join(); if (this.route === route && this.quote === route.H && this.firma === firma) return this.avvio; // già preparato mentre si era nel menu
    this.clear(); this.route = route; this.piano = semina(route); this.quote = route.H; this.firma = firma; const e = ++this.epoch, f = route.frame, s = this.sunV;
    const c = a => Float64Array.from(a), R = { circuito: route.circuito, roma: route.roma, torino: route.torino, costa: route.costa, O: route.O && Float32Array.from(route.O), n: route.n, ds: route.ds, known: route.known, X: c(route.X), Z: c(route.Z), H: c(route.H), D: (route.torino || route.costa) && route.dem?.length === route.n ? Float32Array.from(route.dem) : null, G: Float32Array.from(route.G), W: Float32Array.from(route.W), T: Uint8Array.from(route.T), F: Uint8Array.from(route.F), V: route.V && Uint8Array.from(route.V), E: route.E && Uint8Array.from(route.E), U: route.U && Float32Array.from(route.U) };
    const S = 2 * Math.PI * 6378137 / 2 ** 17; this.C = S * f.k; this.cx0 = (f.mx0 + Math.PI * 6378137) / S; this.cy0 = (Math.PI * 6378137 - f.my0) / S;
    return (this.avvio = this.call('world', { epoch: e, lon0: f.lon0, lat0: f.lat0, route: R, sun: { dx: -s.x / Math.hypot(s.x, s.z), dz: -s.z / Math.hypot(s.x, s.z), cot: s.cot, shadow: this.shadowK.value }, detail: this.detail, quote: Object.fromEntries(route.zone.map(o => [o.key, o.y])), tifo: this.piano.cart }).then(r => { this.panorama(e); return r; }));
  }
  // Le cose riconoscibili da lontano, attorno alle città che l'app conosce: cupole, torri, il fiume; e le Alpi viste da Torino.
  async panorama(e) {
    const f = this.route.frame, z = zona(f.lon0, f.lat0); this.camera.far = z === 'torino' ? 110000 : 46000; this.camera.updateProjectionMatrix(); this.matFar.uniforms.uCitta.value.set(0, 1, z === 'torino' ? 0.92 : 0); const r = await this.call('panorama', { epoch: e }); if (e !== this.epoch || r.error || r.stale) return; this.matFar.uniforms.uCitta.value.set(Math.sin(r.giro), Math.cos(r.giro), z === 'torino' ? 0.92 : 0);
    const geo = o => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); if (o.N) { g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.C, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.U, 2)); } g.setIndex(new THREE.BufferAttribute(o.I, 1)); return g; };
    const metti = (o, mat, dati) => { const m = new THREE.Mesh(geo(o), mat); m.frustumCulled = !!o.N; m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; m.renderOrder = 19; this.scene.add(m); this.lontani.push({ m, ...dati }); };
    for (const o of r.luoghi) metti(o, this.matObj, { x: o.x, z: o.z, y: o.y, vista: o.vista, k: Math.floor(o.x / this.C + this.cx0) + '/' + Math.floor(o.z / this.C + this.cy0) }); if (r.fiume) metti(r.fiume, this.matFiume, { x: 0, z: 0, y: 0, fiume: true });
  }
  // Mentre si sceglie nel menu: programmi grafici compilati e paesaggio della partenza già pronto. libero() dice se si può lavorare.
  async anticipa(route, luce, provini, libero) {
    const n = ++this.turno, fermo = async () => { while (n === this.turno && !libero()) await pausa(400); return n !== this.turno; };
    await this.trame; const tipo = `${+!!route.zone.length}${+!!route.circuito}${+!!route.E}`; if (!(this.provini ||= {})[tipo]) { this.provini[tipo] = provini(this, route); await this.renderer.compileAsync(this.provini[tipo], this.camera); } if (await fermo()) return false;
    this.setLight(luce); await this.start(route); const p = at(route, 0); this.camera.position.set(p.x - p.tx * 5, p.y + 2, p.z - p.tz * 5); this.camera.lookAt(p.x + p.tx * 9, p.y + 1, p.z + p.tz * 9); let compilati = false;
    for (let giri = 0; giri < 2000; giri++) {
      if (await fermo()) return false; this.stream(p.x, p.z, p.tx, p.tz); this.integrate(1); if (this.fresh.length) { if (!compilati && this.cells.size > 2) { compilati = true; await this.renderer.compileAsync(this.scene, this.camera); if (n !== this.turno) return false; } this.carica(); }
      if (this.missing === 0 && this.orizzonte && !this.ready.length) return true; await pausa(this.ready.length ? 24 : 60);
    }
    return false;
  }
  smetti() { this.turno++; }
  // Porta sulla GPU ciò che è appena arrivato disegnando un solo pixel: nessuno scatto quando poi entra in vista.
  carica() {
    const r = this.renderer, v = r.getViewport(new THREE.Vector4()), s = (this.deposito ||= new THREE.Scene()); s.matrixWorldAutoUpdate = false; s.children = this.fresh; r.setViewport(0, 0, 1, 1); r.render(s, this.camera); r.setViewport(v); s.children = []; this.visti();
  }
  visti() { for (const m of this.fresh) m.frustumCulled = true; this.fresh = []; }
  clear() {
    for (const c of this.cells.values()) this.drop(c); for (const [, r] of this.ready) r.bitmap?.close?.(); this.cells.clear(); this.pending.clear(); this.volo = 0; this.ready.length = 0; this.fresh = []; this.names.length = 0; this.posti.clear(); if (this.far) { this.scene.remove(this.far); this.far.geometry.dispose(); this.far = null; } this.farAt = null; this.farBusy = false; for (const o of this.lontani) { this.scene.remove(o.m); o.m.geometry.dispose(); } this.lontani = []; this.route = null; this.epoch++;
  }
  // Materiali e texture delle celle uscite di scena si riusano: crearne di nuovi costa al filo principale.
  drop(c) {
    for (const m of c.meshes) { this.scene.remove(m); m.geometry.dispose(); if (m.material !== this.matObj && m.material !== this.matFolla && m.material !== this.matAcqua) { m.material.uniforms.uMap.value = null; this.liberi[m.renderOrder === 10 ? 'suolo' : 'strada'].push(m.material); } }
    const t = c.tex; if (!t) return; t.image?.close?.(); const k = c.lato, l = this.liberi.tele.get(k) || this.liberi.tele.set(k, []).get(k); if (l.length < 10) l.push(t); else t.dispose();
  }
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
      if (this.volo >= 6) break; this.volo++; this.pending.set(k, 1); const e = this.epoch; // resta in lista d'attesa finché non è in scena: altrimenti la si richiederebbe due volte
      this.call('chunk', { cx, cy, epoch: e }).then(r => { if (e !== this.epoch) { r.bitmap?.close?.(); return; } this.volo--; if (r.error || r.stale) { this.pending.delete(k); if (r.error) this.cells.set(k, { meshes: [], fail: performance.now() }); return; } this.ready.push([k, r]); });
    }
    let resto = 0; for (const w of want) if (!this.pending.has(w[3])) resto++; this.missing = resto + this.pending.size; // celle utili non ancora in scena
    for (const o of this.lontani) { const d = Math.hypot(o.x - x, o.z - z), vede = o.fiume || d < o.vista * 1.15 && !this.cells.has(o.k); o.m.visible = vede; if (vede && !o.fiume) { o.m.position.set(o.x, o.y - d * d / 14900000, o.z); o.m.updateMatrix(); o.m.matrixWorld.copy(o.m.matrix); } } this.matFiume.uniforms.uVicino.value = this.radius - 40;
    const far = this.radius + this.C * 0.95, now = performance.now();
    for (const [k, c] of this.cells) { if (c.fail && now - c.fail > 15000) { this.cells.delete(k); continue; } if (c.bare && now - c.bare > 40000 && navigator.onLine) { this.drop(c); this.cells.delete(k); continue; } const [a, b] = k.split('/'), [px, pz] = this.cellCenter(+a, +b); if (Math.hypot(px - x, pz - z) > far) { this.drop(c); this.cells.delete(k); } }
    if (!this.farBusy && (!this.farAt || Math.hypot(x - this.farAt[0], z - this.farAt[1]) > 240 || (!this.far && now - this.farKo > 20000))) {
      this.farBusy = true; const e = this.epoch, fx = x + tx * 120, fz = z + tz * 120;
      this.call('far', { x: fx, z: fz, epoch: e }).then(r => { if (e !== this.epoch) return; this.farBusy = false; this.farAt = [x, z]; if (!r.error && !r.stale && !r.fail) this.setFar(r); else this.farKo = performance.now(); }); // montagne non arrivate: si parte lo stesso e si riprova più tardi
    }
  }
  setFar(r) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.N, 4, true)); g.setAttribute('aTint', new THREE.BufferAttribute(r.C, 4, true)); g.setIndex(new THREE.BufferAttribute(r.I, 1));
    if (this.far) { this.scene.remove(this.far); this.far.geometry.dispose(); }
    this.far = new THREE.Mesh(g, this.matFar); this.far.position.set(r.x, 0, r.z); this.far.frustumCulled = false; this.far.renderOrder = 20; this.matFar.uniforms.uOff.value.set(((r.x % 7200) + 7200) % 7200, ((r.z % 7200) + 7200) % 7200); this.scene.add(this.far); freeze(this.far);
  }
  // Lo sfondo c'è, oppure si è provato a caricarlo e non è arrivato: in tutti e due i casi non c'è altro da aspettare.
  get orizzonte() { return !!this.far || (!!this.farAt && !this.farBusy); }
  integrate(max = 1) { // al massimo una cella per fotogramma, per non far scattare l'immagine
    for (let i = 0; i < max && this.ready.length; i++) { const [k, r] = this.ready.shift(); this.pending.delete(k); if (this.cells.has(k)) r.bitmap.close?.(); else this.addCell(k, r); }
  }
  tela(r) { // texture del suolo: una già allocata della stessa misura, se c'è
    const S = r.bitmap.width, l = this.liberi.tele.get(S); let t = l?.pop();
    if (t) t.source.data = r.bitmap; else { t = new THREE.Texture(r.bitmap); t.flipY = false; t.premultiplyAlpha = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; }
    t.anisotropy = r.dist < 26 ? 4 : this.tier ? 2 : 1; t.needsUpdate = true; return t;
  }
  addCell(k, r) {
    const cell = { meshes: [], bare: r.bare ? performance.now() : 0, lato: r.bitmap.width }, C = r.C, tex = cell.tex = this.tela(r); this.stats.chunkMs.push(r.ms); if (this.stats.chunkMs.length > 200) this.stats.chunkMs.shift();
    let lo = 1e9, hi = -1e9; for (let i = 1; i < r.ground.P.length; i += 3) { const y = r.ground.P[i]; if (y < lo) lo = y; if (y > hi) hi = y; }
    const sphere = new THREE.Sphere(new THREE.Vector3(C / 2, (lo + hi) / 2 + 8, C / 2), Math.hypot(C * 0.72, (hi - lo) / 2 + 24)), mod = v => ((v % 72) + 72) % 72;
    const add = (geo, mat, order) => { geo.boundingSphere = sphere; const m = new THREE.Mesh(geo, mat); m.position.set(r.ox, 0, r.oz); m.renderOrder = order; m.frustumCulled = false; freeze(m); this.scene.add(m); cell.meshes.push(m); this.fresh.push(m); };
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(r.ground.P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(r.ground.N, 4, true)); G.setAttribute('aTint', new THREE.BufferAttribute(r.ground.C, 4, true)); G.setIndex(new THREE.BufferAttribute(r.ground.I, 1));
    const U = this.U, ms = this.liberi.suolo.pop() || this.mk(SH.groundVert, SH.groundFrag, { uMap: U(null), uNoise: U(this.noise), uC: U(C), uOff: U(new THREE.Vector2()) }, { side: THREE.DoubleSide }); ms.uniforms.uMap.value = tex; ms.uniforms.uC.value = C; ms.uniforms.uOff.value.set(mod(r.ox), mod(r.oz)); add(G, ms, 10);
    if (r.objects) { const o = r.objects, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.C, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.U, 2)); g.setIndex(new THREE.BufferAttribute(o.I, 1)); add(g, this.matObj, 2); }
    if (r.folla) { const o = r.folla, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.C, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.U, 2)); g.setIndex(new THREE.BufferAttribute(o.I, 1)); add(g, this.matFolla, 1); } // prima del resto: i seggiolini coperti dalle persone non costano
    if (r.road) { const o = r.road, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(o.N, 4, true)); g.setAttribute('aRoad', new THREE.BufferAttribute(o.A, 4)); g.setIndex(new THREE.BufferAttribute(o.I, 1)); const mr = this.liberi.strada.pop() || this.mk(SH.roadVert, SH.roadFrag, { uMap: U(null), uNoise: U(this.noise), uC: U(C) }, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mr.uniforms.uMap.value = tex; mr.uniforms.uC.value = C; add(g, mr, 4); }
    if (r.acqua) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.acqua.P, 3)); g.setIndex(new THREE.BufferAttribute(r.acqua.I, 1)); add(g, this.matAcqua, 9); }
    if (r.persone) { cell.persone = r.persone; cell.ox = r.ox; cell.oz = r.oz; this.arrivi++; }
    if (r.names) for (const s of r.names) this.names.push(s); if (r.posti) for (const [v, ...p] of r.posti) this.posti.set(v, p);
    this.cells.set(k, cell);
  }
  render(t) {
    const r = this.renderer; this.sky.material.uniforms.uT.value = t * 0.00035; this.sky.position.copy(this.camera.position);
    r.info.reset(); r.clear(true, true, true); r.render(this.scene, this.camera); this.stats.calls = r.info.render.calls; this.stats.tris = r.info.render.triangles;
    if (this.fresh.length) this.visti(); // le celle nuove vanno subito alla GPU anche se sono alle spalle: in curva non arrivano tutte insieme
  }
  // Un programma grafico che non si compila va detto, non lasciato in uno schermo grigio.
  guasto() { const gl = this.renderer.getContext(); return this.renderer.info.programs.some(p => !gl.getProgramParameter(p.program, gl.LINK_STATUS)) && !gl.isContextLost(); }
  // Misura i fotogrammi e, se serve, cambia nitidezza, ritmo o distanza visibile (le regole stanno in rhythm.js).
  pace(dt) {
    const g = this.regia, cambia = g.passo(dt, this.lavoro, this.pending.size > 2); this.stats.fps = g.fps || this.stats.fps; if (!cambia) return;
    if (g.goal !== this.rhythm.goal) this.rhythm.set(g.goal); if (g.corta) this.radius = Math.min(this.radius, 460); if (g.esito && !g.prova) { ricorda(RITMO, `${g.esito}@${Date.now()}`); g.esito = 0; }
    if (Math.abs(g.scale - this.scale) > 0.004) { this.scale = g.scale; this.resize(); if (!g.prova) ricorda(MEMO + g.goal, g.scale.toFixed(2)); }
  }
}
function freeze(m) { m.updateMatrixWorld(true); m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; }
// Cupola del cielo: fasce strette all'orizzonte, dove la sfumatura cambia in fretta, larghe in alto.
function cupola() {
  const gradi = [-60, -12, -3, 0, 0.8, 1.7, 2.7, 3.9, 5.3, 7, 9, 11.5, 14.5, 18, 23, 29, 37, 47, 60, 75, 90], S = 48, P = [], I = [];
  gradi.forEach((e, j) => { const a = e * Math.PI / 180; for (let i = 0; i <= S; i++) { const b = i / S * 2 * Math.PI; P.push(Math.cos(a) * Math.cos(b) * 10, Math.sin(a) * 10, Math.cos(a) * Math.sin(b) * 10); if (j && i) { const q = j * (S + 1) + i, p = q - S - 1; I.push(p - 1, q - 1, p, p, q - 1, q); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g;
}
