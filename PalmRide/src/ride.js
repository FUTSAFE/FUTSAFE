// La corsa: potenza → velocità, compagni, telecamera, allenamento, registrazione.
import { NOMI } from './roma.js';
import { NOMI_TO } from './torino-giri.js';
import { NOMI_SR } from './sanremo.js';
import * as THREE from 'three';
import { conNome, Rider } from './rider.js';
import { Bike, HrPower, airDensity, cdaFor, cornerLimit, draftAt, TRAINERS } from './physics.js';
import { at, campione, findClimbs } from './route.js';
import { F_STADIO } from './stadi.js';
import { arch, campioni, dispose, kmSign, tag, tempo } from './props.js';
import { Tifo } from './tifo.js';
import { Pubblico } from './pubblico.js';
import { arene } from './arena.js';
import { Gp } from './gp.js';
import { Coriandoli, Fumo } from './festa.js';
import { Gente } from './gente.js';
import { Monoposto } from './monoposto.js';
import { filo, Rete, TUTE } from './paddock.js';
import { CIRCUITI } from './circuiti.js';
import { compile, soloCad, targetAt, TOLL } from './workout.js';
import { Recorder } from './record.js';

const NAMES = ['Alma', 'Bice', 'Dino', 'Ettore', 'Gemma', 'Gino', 'Ivo', 'Lia', 'Nives', 'Olmo', 'Pia', 'Tullio'];
const KITS = [['#f2c200', '#1d1f22', 1], ['#e9573f', '#ffffff', 3], ['#1e9e8a', '#0f3d3a', 0], ['#ffffff', '#c8102e', 5], ['#7a4fb0', '#f3d34a', 4], ['#0b57a4', '#ffffff', 1], ['#ef8fb0', '#3a1c2b', 0], ['#2b2d31', '#e88f2a', 6]];
const SKIN = ['#f1c8a4', '#d9a07a', '#b97c55', '#8a5638', '#5d3a28'];
// Un esemplare di ogni oggetto che può comparire in corsa: il mondo li compila in anticipo, così nessuno scatto al primo cartello.
export function provini(world, route) {
  const g = new THREE.Group(), look = { pelle: '#d9a07a', capelli: '#3a2a1e', maglia: '#ffffff', maglia2: '#111111', motivo: 2, pantaloni: '#15171a', casco: '#f2f2f0', scarpe: '#f4f4f2', calze: '#ffffff', telaio: '#0b57a4', cerchi: '#26282c', numero: '1' };
  const q = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], r = new Rete(), o = { x: 0, y: 0, z: 0 }; r.quad(...q, 0, 1, 0, 1); g.add(new Rider(world.shared, look).group, ...campioni(world.light), new Coriandoli(world).mesh);
  if (route.zone.length || route.circuito) g.add(new Gente(world, 1, TUTE, o).gruppo); if (route.E || route.costa) g.add(new Pubblico(world, '', true).gruppo); if (route.zone.length) g.add(new Fumo(world, o, [[0, 0, 0]], '#ffffff').mesh); if (route.circuito) g.add(new Monoposto(world, route, 1).gruppo, r.mesh(filo(world.light))); return g;
}

// Circuiti e giri di campo: contano i giri e il loro tempo.
export const corto = r => !!r.closed && (r.length < 2500 || !!r.circuito);
export class Ride {
  constructor(o) {
    Object.assign(this, o); // world, route, sensors, athlete, look, opts, cfg, workout, primato, onTick, onEvent
    this.look = conNome(this.look, this.athlete); const a = this.athlete; this.bike = new Bike({ kg: a.kg, cda: cdaFor(a.cm, a.kg) }); this.S = 0; this.t = 0; this.giro = 0; this.tGiro = 0; this.tBest = 0; this.corto = corto(this.route); this.state = 'carico'; this.manual = null; this.hrp = new HrPower(); this.lastHr = null; this.watts = 0; this.kind = null; this.cad = 0; this.lat = 1.35; this.flip = 1; this.yaw = null; this.draft = 0; this.acc = 0; this.cam = this.opts.camera || 0; this.orbit = { a: 0, h: 0 }; this.climbs = findClimbs(this.route); this.names = []; this.signs = new Map(); this.done = 0; this.boost = 0;
    this.plan = this.workout ? compile(this.workout, a.ftp) : null; this.wt = 0; this.seg = -1; this.bias = 1; this.giri = 0; this.solo = !!this.plan && soloCad(this.plan); // bias e giri: ritocchi a intensità e cadenza dal menu di pausa
    this.rec = new Recorder({ name: this.route.name, key: this.route.key, km: this.route.length / 1000, workout: this.plan ? { name: this.plan.name, segs: this.plan.segs } : null, weight: a.kg, ftp: a.ftp, hrMax: a.hrMax, giro: this.corto ? this.route.length : null }); this.prima = 0; this.record = this.corto && this.primato || 0; // miglior giro di sempre
    this.measured = 0; this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
  }
  // Posizione lungo il percorso, anche oltre la fine: gli anelli ricominciano, gli altri si rifanno al contrario.
  locate(S, out) { const L = this.route.length; let s, dir = 1; if (this.route.closed) s = ((S % L) + L) % L; else { const u = ((S % (2 * L)) + 2 * L) % (2 * L); if (u <= L) s = u; else { s = 2 * L - u; dir = -1; } } at(this.route, s, out); out.s = s; out.dir = dir; if (dir < 0) { out.tx = -out.tx; out.tz = -out.tz; out.grade = -out.grade; out.curv = -out.curv; } return out; }

  // Punto a d metri dal ciclista lungo la strada, nel suo verso. Oltre gli estremi si prosegue dritti.
  along(d, out) { const p = this.p, L = this.route.length, u = p.s + p.dir * d; if (this.route.closed) { at(this.route, u, out); } else { const c = Math.max(0, Math.min(L, u)); at(this.route, c, out); const e = u - c; out.x += out.tx * e; out.z += out.tz * e; } if (p.dir < 0) { out.tx = -out.tx; out.tz = -out.tz; } return out; }

  async start(progress) {
    const w = this.world, sc = w.scene; await w.start(this.route); this.names = w.names;
    this.me = new Rider(w.shared, this.look); sc.add(this.me.group); this.others = []; const L = this.route.length;
    for (let i = 0; i < (this.opts.compagni | 0); i++) this.others.push(this.mate(i, Math.min(L * 0.4, 14 + i * 30 + Math.random() * 18) * (this.route.closed && i % 3 === 2 ? -0.5 : 1)));
    this.props = []; const add = m => { sc.add(m); this.props.push(m); return m; };
    if (!this.route.circuito) add(arch(w.light, this.route, Math.min(14, L * 0.1), this.route.closed ? 'PARTENZA E ARRIVO' : 'PARTENZA', this.route.name)); if (!this.route.closed) { const a = add(arch(w.light, this.route, L - (this.route.torino ? 24 : this.route.roma === 'olimpico' ? 30 : this.route.costa ? 40 : 3), 'ARRIVO', this.route.name)); if (this.route.roma || this.route.costa) this.traguardo = a; } // dentro l'Olimpico l'arco compare solo nell'ultimo mezzo giro
    // a Torino un po' prima: davanti alla basilica e al faro la vista resta libera
    this.festa = new Coriandoli(w); if (this.opts.tifo !== false) this.tifa(true); this.arene = arene(w, this.route, this.athlete.nome); if (this.route.circuito) this.arene.push(this.gp = new Gp(w, this.route, this.athlete.nome, this.opts.monoposto !== false));
    this.locate(0, this.p = {}); const p = this.p, t0 = performance.now(); let need = 0;
    for (;;) { // si parte quando ciò che si vede da vicino è pronto
      w.stream(p.x, p.z, p.tx, p.tz); w.integrate(4); const near = [...w.cells.keys()].length; need = Math.max(need, near + (w.missing || 0)); const enough = need > 0 && near >= Math.min(need, 26) && (w.orizzonte || performance.now() - t0 > 8000); progress?.(Math.min(1, near / Math.min(need || 1, 26) * 0.92 + (w.orizzonte ? 0.08 : 0)));
      if (enough || (performance.now() - t0 > 45000 && near > 6)) break; if (performance.now() - t0 > 90000) throw new Error('Le mappe di questa zona non arrivano. Controlla la rete e riprova.'); if (this.dead) return; await new Promise(r => setTimeout(r, 30));
    }
    const luoghi = this.route.roma ? NOMI : this.route.torino ? NOMI_TO[this.route.torino] : this.route.costa ? NOMI_SR : []; for (const [a, b, name] of luoghi) { const O = this.route.O, lo = Math.min(O[0], O[O.length - 1]), hi = Math.max(O[0], O[O.length - 1]), p = campione(this.route, a), q = campione(this.route, b); if (b < lo || a > hi || (O[Math.min(p, q)] > b + 60 && O[Math.max(p, q)] > b + 60)) continue; w.names.push({ name, from: Math.min(p, q), to: Math.max(p, q), luogo: !!this.route.costa }); }
    for (const o of this.route.zone) w.names.push({ name: o.name, from: o.a + 4, to: o.b - 4 }); if (this.route.circuito) { const d = this.route.ds; for (const [s, name] of CIRCUITI[this.route.circuito].curve) { const l = name === 'Tunnel' ? 190 : 42; w.names.push({ name, from: Math.round((s - l) / d), to: Math.round((s + l * 0.7) / d), curva: true }); } } w.names.sort((a, b) => a.from - b.from); this.state = 'fermo'; this.last = performance.now(); this.place(0); this.camera(1, true);
  }
  mate(i, ahead) {
    const kg = 58 + Math.random() * 24, kit = KITS[i % KITS.length], name = NAMES[(i * 5 + Math.floor(Math.random() * 3)) % NAMES.length], my = this.athlete.ftp / this.athlete.kg, wkg = Math.max(1.3, my * (0.55 + 0.38 * Math.random())), h = () => Math.random();
    const look = { pelle: SKIN[Math.floor(h() * SKIN.length)], capelli: ['#1d1713', '#3a2a1e', '#8a5a2b', '#c9a066'][Math.floor(h() * 4)], maglia: kit[0], maglia2: kit[1], motivo: kit[2], pantaloni: '#15171a', casco: h() < 0.5 ? '#f2f2f0' : kit[0], scarpe: '#f4f4f2', calze: h() < 0.5 ? '#ffffff' : '#1c1e21', telaio: ['#1d1f22', '#c8102e', '#e8e9ea', '#1e9e8a', '#f2c200'][Math.floor(h() * 5)], cerchi: '#26282c', corporatura: h() * 0.7, altezza: h(), numero: String(11 + i * 7), nome: name.toUpperCase() };
    const r = new Rider(this.world.shared, look), label = tag(name, `${wkg.toFixed(1).replace('.', ',')} W/kg`); r.group.add(label); this.world.scene.add(r.group);
    const b = new Bike({ kg, cda: cdaFor(168, kg) }); b.v = 0; return { r, b, S: ahead, name, wkg, base: wkg, lane: 1.0 + (i % 3) * 0.45, lat: 1.2, cad: 82 + h() * 12, label, k: h() * 9 };
  }

  // ---- Da dove viene la spinta: misuratore, ruota, cuore, oppure watt a mano ----
  effort(dt) {
    const s = this.sensors, now = performance.now(), hr = s.read('hr'), pw = s.read('power'), sp = s.read('speed'), cd = s.read('cadence'); this.hr = hr ? hr.v : null; let w = 0;
    if (hr && now - (this.hrAt || 0) > 900) { this.hrAt = now; this.hrp.push(now / 1000, hr.v); }
    if (this.manual !== null) { w = this.manual; this.kind = 'manuale'; }
    else if (pw) { w = pw.v; this.kind = 'misurata'; } else if (sp) { w = sp.v > 0.4 ? (TRAINERS[this.cfg().rullo] || TRAINERS.kurt).f(sp.v) : 0; this.kind = 'dalla velocità'; }
    else if (hr) { w = this.hrp.value(this.athlete, dt, cd ? cd.v > 15 : true); this.kind = 'dalla FC'; } else { this.kind = null; }
    this.target = w; this.watts += (w - this.watts) * Math.min(1, dt * (this.kind === 'misurata' ? 5 : 3)); if (w === 0 && this.watts < 3) this.watts = 0;
    if (this.kind === 'manuale' && !hr) { const a = this.athlete, want = a.hrRest + (a.hrThr - a.hrRest) * (10.8 * w / a.kg + 3.5) / (10.8 * a.ftp / a.kg + 3.5); this.demoHr = (this.demoHr ?? a.hrRest + 18) + (Math.min(a.hrMax, Math.max(a.hrRest + 14, want)) - (this.demoHr ?? a.hrRest + 18)) * Math.min(1, dt / 32); }
    this.cadReal = cd ? cd.v : null; const guess = this.watts < 8 ? 0 : Math.max(52, 91 - Math.max(0, (this.p?.grade || 0)) * 230 + Math.min(8, this.watts / 60)); const c = cd ? cd.v : guess && this.tc ? this.tc : guess; this.cad += (c - this.cad) * Math.min(1, dt * 4);
  }
  frame(now) { const t0 = performance.now(); this.passo(now); if (this.world) this.world.lavoro = performance.now() - t0; }
  passo(now) {
    if (this.dead || this.state === 'carico') return; let dt = Math.min(0.25, (now - this.last) / 1000); this.last = now; if (dt <= 0) return; tempo.value = now / 1000 % 3600; const run = this.state !== 'pausa'; if (run) this.world.pace(dt); if (!run) { this.camera(dt); this.world.integrate(1); this.world.render(now / 1000); return; }
    this.effort(dt); const r = this.route, p = this.locate(this.S, this.p), b = this.bike;
    if (this.state === 'fermo' && this.watts > 12) { this.state = 'corsa'; this.onEvent('via'); }
    // scia
    let dr = 0; for (const o of this.others) dr = Math.max(dr, draftAt(o.S - this.S - 1.6, o.lat - this.lat)); this.draft += (dr - this.draft) * Math.min(1, dt * 2);
    let vmax = cornerLimit(r, p.s, b.v, p.dir); if (!r.closed) { const left = p.dir > 0 ? r.length - p.s : p.s; vmax = Math.min(vmax, Math.sqrt(6 + 2 * 2.2 * Math.max(0, left - 4))); }
    const v0 = b.v; b.step(dt, this.watts, { grade: p.grade, rho: airDensity(p.y), type: p.type, draft: this.draft, vmax }); this.S += (v0 + b.v) / 2 * dt; this.gradeNow = p.grade; this.braking = b.v > vmax + 0.3;
    for (const o of this.others) this.moveMate(o, dt);
    this.place(dt); this.camera(dt); this.scenery(); if (this.traguardo) this.traguardo.visible = this.p.s > this.route.length - 300; for (const a of this.arene) a.aggiorna(this, now); this.festa.aggiorna(now);
    // un campione al secondo, solo mentre si pedala o si scorre
    const moving = b.v > 0.35; if (this.state === 'corsa' && !moving && this.watts < 5) this.state = 'fermo'; if (this.state === 'corsa') { this.acc += dt; while (this.acc >= 1) { this.acc -= 1; this.second(); } }
    if (now - (this.sent || 0) > 1000) { this.sent = now; const ah = this.along(Math.max(4, b.v * 1.5), {}), g = p.dir * ah.grade, tg = this.goal(); if (this.cfg().erg && tg && tg.watts !== null) { const lento = this.cadReal !== null && this.cadReal < Math.min(50, (tg.cad || 90) - 12); this.molla = Math.max(0, Math.min(1, (this.molla || 0) + (lento ? 0.34 : -0.25))); this.sensors.drive({ watts: tg.watts * this.bias * (1 - 0.45 * this.molla) }); } // cadenza crollata: il rullo si alleggerisce finché non riprendi a girare
      else this.sensors.drive({ grade: (g > 0 ? g : g * 0.5) * this.cfg().pendenza / 100 }); }
    const w = this.world; if (now - (this.str || 0) > 260) { this.str = now; w.stream(this.p.x, this.p.z, this.p.tx, this.p.tz); if (w.names.length !== this.nn) { this.nn = w.names.length; w.names.sort((a, c) => a.from - c.from); } }
    w.integrate(1); w.render(now / 1000);
    if (now - (this.ui || 0) > 230) { this.ui = now; this.onTick(this); }
  }
  goal() { const g = this.plan && targetAt(this.plan, this.wt); if (g?.cad) g.cad = Math.max(30, g.cad + this.giri); return g; }
  second() {
    this.t++; const wall = Date.now() / 1000; this.ts = this.ts && Math.abs(wall - this.ts - 1) < 3 ? this.ts + 1 : Math.round(wall); const p = this.p, f = this.route.frame, g = this.goal(), real = this.kind === 'misurata'; if (real) this.measured++; if (this.hr !== null || (this.kind && this.kind !== 'manuale')) this.vere = (this.vere || 0) + 1;
    const gi = g ? g.i : -1; if (this.plan) { if (gi !== this.seg) { this.seg = gi; this.onEvent('blocco', g); if (!g) this.festeggia(); } else if (g && g.left <= 4 && g.left >= 2 && g.next) this.onEvent('conto', g.left - 1); this.wt++; }
    this.tc = g?.cad || 0; this.richiamo(g);
    this.rec.push({ ts: this.ts, d: this.S, lat: f.lat(p.z), lon: f.lon(p.x), alt: p.y, v: this.bike.v, hr: this.hr, w: this.kind ? this.watts : NaN, cad: this.cadReal ?? NaN, g: p.grade, tw: g && g.watts !== null ? g.watts * this.bias : NaN, tc: g?.cad ?? NaN, seg: g ? g.i : NaN });
    if (this.S >= this.route.length && !this.done) { this.done = this.t; this.rec.meta.finish = this.t; if (!this.corto) { this.onEvent('arrivo', this.t); this.festeggia(); } }
    const L = this.route.length; if (this.corto && this.S >= (this.giro + 1) * L) { // il passaggio sulla linea cade tra due secondi: il tempo si ricava al decimo
      const ora = this.t - 1 + ((this.giro + 1) * L - this.prima) / Math.max(1e-6, this.S - this.prima), t = ora - this.tGiro, meglio = !this.tBest || t < this.tBest, record = !!this.record && t < this.record, dal = this.record || this.tBest; this.giro++; this.tGiro = ora; for (const a of this.arene) a.parti();
      if (meglio) this.tBest = t; if (!this.record || record) this.record = t; if (record || (meglio && this.giro > 1)) this.festeggia(); this.onEvent('giro', { n: this.giro, t, meglio: meglio && this.giro > 1, record, dal: dal ? t - dal : null });
    }
    this.prima = this.S;
    if (this.t % 20 === 0) this.onEvent('salva');
  }
  festeggia() { const p = this.along(20, {}), l = this.look; this.festa.lancia(p.x, p.y, p.z, [l.maglia, l.maglia2, '#ffd21a'], this.last); } // coriandoli con i colori della maglia
  // Nei tratti di sola cadenza una voce avvisa dopo 10 secondi fuori dai giri chiesti, al massimo ogni 25.
  richiamo(g) {
    const d = g && g.watts === null && g.cad && this.cadReal !== null && this.wt - g.seg.from > 8 ? this.cadReal - g.cad : 0; this.fuori = Math.abs(d) > TOLL ? (this.fuori || 0) + 1 : 0;
    if (this.fuori >= 10 && this.t - (this.detto ?? -99) >= 25 && g.left > 6) { this.detto = this.t; this.onEvent('giri', { su: d < 0, cad: g.cad }); }
  }
  moveMate(o, dt) {
    const p = this.locate(o.S, o.p ||= {}), gap = o.S - this.S; o.k += dt * 0.12; const tone = 1 + 0.13 * Math.sin(o.k) + Math.max(0, p.grade) * 2.2 - Math.max(0, -p.grade) * 5;
    let w = o.base * o.b.kg * Math.max(0.05, tone), dr = draftAt(-gap - 1.6, 0); let vm = cornerLimit(this.route, p.s, o.b.v, p.dir);
    if (this.state === 'fermo' && this.t === 0) { w = 0; o.b.v = 0; }
    o.b.step(dt, w, { grade: p.grade, rho: 1.18, type: p.type, draft: dr, vmax: vm }); o.S += o.b.v * dt;
    if (Math.abs(gap) > 420) { const side = gap > 0 ? -1 : 1; o.S = this.S + side * (240 + Math.random() * 120); if (o.S < 0) o.S = this.S + 300; o.base = Math.max(1.2, Math.min(5.5, this.watts / this.athlete.kg * (side > 0 ? 0.80 : 1.16) || o.wkg)); o.b.v = this.bike.v; } // chi è troppo lontano rientra più avanti o da dietro
    let lane = o.lane; for (const q of [...this.others, { S: this.S, lat: this.lat }]) if (q !== o) { const g = q.S - o.S; if (g > 0 && g < 5 && Math.abs(q.lat - o.lat) < 0.8) lane = q.lat - 1.05; } o.lat += (Math.max(-0.4, lane) - o.lat) * Math.min(1, dt * 0.9);
    const w2 = (p.width || 6) / 2, off = Math.min(o.lat, w2 - 0.45), far = Math.abs(gap) > 260; o.r.group.visible = !far; if (far) return;
    const lean = Math.max(-0.5, Math.min(0.5, -Math.atan(o.b.v ** 2 * p.curv / 9.81))); o.r.pose(dt, o.b.v, w < 30 ? 0 : o.cad - Math.max(0, p.grade) * 160, p.grade > 0.085 ? 0.7 + 0.3 * Math.sin(o.k * 2) : 0); o.r.place(p.x - p.tz * off, p.y, p.z + p.tx * off, p.tx, p.tz, p.grade, lean); o.label.visible = Math.abs(gap) < 45 && gap > -3; o.r.shadow.visible = Math.abs(gap) < 60; o.r.lontano(Math.abs(gap) > 16);
  }
  place(dt) {
    const p = this.locate(this.S, this.p), b = this.bike, w = (p.width || 6) / 2; if (p.dir !== this.flip) { this.flip = p.dir; this.lat = -this.lat; this.turn = 1; }
    let lane = Math.min(1.35, w - 0.5); for (const o of this.others) { const g = o.S - this.S; if (g > 0.2 && g < 6 && Math.abs(o.lat - this.lat) < 0.75 && b.v > o.b.v + 0.35) lane = o.lat - 1.0; } this.lat += (lane - this.lat) * Math.min(1, dt * (this.turn ? 1.5 : 1.0));
    const x = p.x - p.tz * this.lat, z = p.z + p.tx * this.lat; let tx = p.tx, tz = p.tz; if (this.turn) { this.turn = Math.max(0, this.turn - dt / 1.9); const a = Math.PI * this.turn * this.turn, c = Math.cos(a), s = Math.sin(a); [tx, tz] = [p.tx * c - p.tz * s, p.tz * c + p.tx * s]; if (!this.turn) this.turn = 0; }
    const lean = Math.max(-0.55, Math.min(0.55, -Math.atan(b.v * b.v * p.curv / 9.81))); this.lean = (this.lean || 0) + (lean - (this.lean || 0)) * Math.min(1, dt * 4 + (dt ? 0 : 1)); const stand = (p.grade > 0.09 && this.watts > this.athlete.ftp * 0.7) || this.watts > this.athlete.ftp * 1.55 ? 1 : 0;
    this.me.pose(dt, b.v, this.cad, stand); this.me.place(x, p.y, z, tx, tz, p.grade, this.lean); this.pos = { x, y: p.y, z, tx, tz };
  }

  camera(dt, snap = false) {
    const p = this.p, c = this.world.camera, o = this.lat, P = this.cp ||= new THREE.Vector3(), Q = this.cq ||= new THREE.Vector3(), a = this.cA ||= {}, me = this.pos || { x: p.x, y: p.y, z: p.z, tx: p.tx, tz: p.tz }; let fov = 54, k = 6;
    if (!this.dragging) { const d = Math.exp(-dt * 0.55); this.orbit.a *= d; this.orbit.h *= d; }
    const turning = !!this.turn, side = (d, off, up, v) => { this.along(d, a); v.set(a.x - a.tz * off, a.y + up, a.z + a.tx * off); };
    if (Math.abs(this.orbit.a) > 0.02 || this.orbit.h > 0.05 || turning) { const A = this.orbit.a, h = 2.0 + this.orbit.h * 5, d = 5.4 + this.orbit.h * 5, ca = Math.cos(A), sa = Math.sin(A), dx = me.tx * ca - me.tz * sa, dz = me.tz * ca + me.tx * sa; P.set(me.x - dx * d, me.y + h, me.z - dz * d); Q.set(me.x + dx * 2, me.y + 1.1, me.z + dz * 2); k = 8; }
    else if (this.cam === 0) { side(-5.3, o, 2.15, P); side(11, o, 1.15, Q); }
    else if (this.cam === 1) { side(-12, o * 0.4, 6.2, P); side(15, o * 0.6, 0.2, Q); }
    else if (this.cam === 2) { P.set(me.x - me.tx * 0.30, me.y + 1.43, me.z - me.tz * 0.30); side(12, o, 0.55, Q); fov = 68; k = 14; }
    else if (this.cam === 3) { P.set(me.x - me.tz * 3.6 + me.tx * 0.7, me.y + 1.5, me.z + me.tx * 3.6 + me.tz * 0.7); Q.set(me.x + me.tx * 0.5, me.y + 0.92, me.z + me.tz * 0.5); k = 12; if ((p.width || 6) < 5.4) P.lerp(Q, 0.18); }
    else { side(4.6, o - 0.5, 1.55, P); Q.set(me.x, me.y + 1.0, me.z); k = 9; }
        const f = snap ? 1 : 1 - Math.exp(-dt * k), jump = this.camPos.distanceToSquared(P) > 900; if (jump) { this.camPos.copy(P); this.camLook.copy(Q); } else { this.camPos.lerp(P, f); this.camLook.lerp(Q, f); }
    // avanza insieme al ciclista, così a velocità alta non resta indietro
    if (!snap && dt && !jump) { const v = this.bike.v * dt * (1 - f); this.camPos.x += me.tx * v; this.camPos.z += me.tz * v; this.camLook.x += me.tx * v; this.camLook.z += me.tz * v; }
    c.position.copy(this.camPos); c.lookAt(this.camLook); const want = fov + Math.min(9, this.bike.v * 0.45) + (c.aspect < 1 ? 14 : 0); if (Math.abs(c.fov - want) > 0.05) { c.fov += (want - c.fov) * Math.min(1, dt * 2 + (snap ? 1 : 0)); c.updateProjectionMatrix(); }
    if (this.me) this.me.firstPerson = this.cam === 2 && Math.abs(this.orbit.a) <= 0.02 && this.orbit.h <= 0.05 && !turning;
  }
  tifa(si) { this.tifo?.dispose(); this.gente?.dispose(); this.tifo = si ? new Tifo(this.world, this.route, this.athlete.nome) : null; this.gente = si && (this.route.E || this.route.costa) ? new Pubblico(this.world, this.athlete.nome, false, !!this.route.costa) : null; if (si && this.p) { this.tifo.aggiorna(this.p.s, this.p.dir); this.gente?.aggiorna(this.p); } }
  scenery() { // cartelloni, scritte e cartelli dei chilometri: si creano quando servono
    this.tifo?.aggiorna(this.p.s, this.p.dir); this.gente?.aggiorna(this.p, Math.abs(this.orbit.a) > 0.6 || this.cam === 4 ? 70 : 14); const L = this.route.length, sc = this.world.scene, s = this.p.s, now = Math.floor(this.S / 40) * this.p.dir; if (now === this.sceneAt) return; this.sceneAt = now;
    for (let k = 1; k * 1000 < L - 80; k++) { const d = Math.abs(k * 1000 - s), has = this.signs.get(k); if (d < 330 && !has && !(this.route.F[Math.round(k * 1000 / this.route.ds)] & F_STADIO)) { // niente cartelli dentro gli stadi
      const h0 = at(this.route, k * 1000).y, e = Math.max(0, Math.min(L, k * 1000 + this.p.dir * 1000)), g = (at(this.route, e).y - h0) / Math.max(1, Math.abs(e - k * 1000)), m = kmSign(this.world.light, this.route, k * 1000, this.p.dir > 0 ? k : Math.round(L / 1000 - k), g, this.p.dir); m.dir = this.p.dir; sc.add(m); this.signs.set(k, m); } else if (has && (d > 420 || has.dir !== this.p.dir)) { sc.remove(has); dispose(has); this.signs.delete(k); } }
  }
  street() { const i = this.p.i, k = Math.max(1, Math.round(4 / this.route.ds)); for (const n of this.names) { if (n.from > i + 4 * k) break; if (i >= n.from - 6 * k && i <= n.to + 10 * k) { this.lastStreet = n; if (n.luogo) break; } } const n = this.lastStreet; return n && i <= n.to + 40 * k && i >= n.from - 40 * k ? n : null; }
  pause() { if (this.state !== 'pausa') { this.back = this.state; this.state = 'pausa'; this.molla = 1; this.sensors.libera(); } }
  resume() { if (this.state === 'pausa') { this.state = this.back; this.last = performance.now(); } }
  skip() { const g = this.goal(); if (g) this.wt = g.seg.to; }
  finish() { // chiude la registrazione
    const n = this.rec.n, m = this.rec.meta; m.power = n && this.measured > n * 0.9 ? 'misurata' : this.rec.c.w.some(Number.isFinite) ? 'stimata' : null; m.how = this.kind; m.vera = (this.vere || 0) > n / 2; m.laps = this.S / this.route.length; return this.rec.pack();
  }
  dispose() { this.dead = true; this.sensors.libera(); const sc = this.world.scene; for (const r of [this.me, ...(this.others || []).map(o => o.r)]) if (r) { sc.remove(r.group); r.dispose(); } for (const m of [...(this.props || []), ...this.signs.values()]) if (m) { sc.remove(m); dispose(m); } this.tifo?.dispose(); this.gente?.dispose(); this.festa?.dispose(); for (const a of this.arene || []) a.dispose(); this.world.clear(); }
}
