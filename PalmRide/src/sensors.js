// Sensori Bluetooth: fasce cardio, misuratori di potenza, cadenza, velocità, rulli e bici FTMS, BikeErg Concept2 (PM5).
const S16 = u => `0000${u.toString(16)}-0000-1000-8000-00805f9b34fb`;
export const C2 = u => `ce06${u}-43e5-11e4-916c-0800200c9a66`;
const HRS = 0x180d, CPS = 0x1818, CSC = 0x1816, FTMS = 0x1826, BAS = 0x180f;
export const REQUEST = {
  filters: [{ services: [HRS] }, { services: [CPS] }, { services: [CSC] }, { services: [FTMS] }, { namePrefix: 'PM5' }, { namePrefix: 'Concept2' }],
  optionalServices: [HRS, CPS, CSC, FTMS, BAS, 0x180a, C2('0000'), C2('0010'), C2('0020'), C2('0030'), C2('0040')],
};

// ---- Lettura dei pacchetti (funzioni pure, provate con i test) ----
export function readHr(d) {
  if (d.byteLength < 2) return null;
  const f = d.getUint8(0), wide = f & 1; let i = wide ? 3 : 2; const hr = wide ? d.getUint16(1, true) : d.getUint8(1), rr = [];
  const contact = f & 4 ? !!(f & 2) : null; if (f & 8) i += 2;
  if (f & 16) for (; i + 1 < d.byteLength; i += 2) rr.push(d.getUint16(i, true) / 1024 * 1000);
  return { hr, rr, contact };
}
// Contatori cumulativi → giri al minuto. tick: unità di tempo al secondo.
export function rate(st, revs, time, tick, bits, now, hold = 2600) {
  const p = st.last; st.last = [revs, time]; if (!p) { st.at = now; return st.v ?? null; }
  const dr = bits === 32 ? (revs - p[0]) >>> 0 : (revs - p[0]) & 0xffff, dt = (time - p[1]) & 0xffff;
  if (dr > 0 && dt > 0 && dr < 5000) { st.v = dr * 60 * tick / dt; st.at = now; } else if (now - (st.at ?? now) > hold) st.v = 0;
  return st.v ?? 0;
}
export function readPower(d, st, now) {
  if (d.byteLength < 4) return null;
  const f = d.getUint16(0, true), out = { power: d.getInt16(2, true) }; let i = 4;
  if (f & 1) i += 1; if (f & 4) i += 2;
  if (f & 16) { if (d.byteLength >= i + 6) out.wheel = rate(st.w ||= {}, d.getUint32(i, true), d.getUint16(i + 4, true), 2048, 32, now); i += 6; }
  if (f & 32 && d.byteLength >= i + 4) out.cadence = rate(st.c ||= {}, d.getUint16(i, true), d.getUint16(i + 2, true), 1024, 16, now);
  return out;
}
export function readCsc(d, st, now) {
  if (d.byteLength < 1) return null; const f = d.getUint8(0), out = {}; let i = 1;
  if (f & 1 && d.byteLength >= i + 6) { out.wheel = rate(st.w ||= {}, d.getUint32(i, true), d.getUint16(i + 4, true), 1024, 32, now); i += 6; }
  if (f & 2 && d.byteLength >= i + 4) out.cadence = rate(st.c ||= {}, d.getUint16(i, true), d.getUint16(i + 2, true), 1024, 16, now);
  return out;
}
export function readBike(d) { // FTMS Indoor Bike Data
  if (d.byteLength < 2) return null; const f = d.getUint16(0, true), n = d.byteLength, o = {}; let i = 2; const has = k => i + k <= n;
  if (!(f & 1)) { if (has(2)) o.speed = d.getUint16(i, true) / 100 / 3.6; i += 2; } if (f & 2) i += 2;
  if (f & 4) { if (has(2)) o.cadence = d.getUint16(i, true) / 2; i += 2; } if (f & 8) i += 2; if (f & 16) i += 3; if (f & 32) i += 2;
  if (f & 64) { if (has(2)) o.power = d.getInt16(i, true); i += 2; } if (f & 128) i += 2; if (f & 256) i += 5;
  if (f & 512) { if (has(1)) { const h = d.getUint8(i); if (h > 0) o.hr = h; } i += 1; }
  return o;
}
export const readPm5 = { // monitor PM5, protocollo Concept2
  general: d => (d.byteLength >= 10 ? { elapsed: (d.getUint8(0) | d.getUint8(1) << 8 | d.getUint8(2) << 16) / 100, inWorkout: d.getUint8(8) >= 1 && d.getUint8(8) <= 9, active: d.getUint8(9) !== 0 } : null),
  status1: d => { if (d.byteLength < 7) return null; const h = d.getUint8(6); return { speed: d.getUint16(3, true) / 1000, cadence: d.getUint8(5), hr: h > 0 && h < 255 ? h : undefined }; },
  stroke: d => (d.byteLength >= 5 ? { power: d.getUint16(3, true) } : null),
};
export const cmdGrade = (g, crr = 0.0045, cw = 0.51) => { const b = new DataView(new ArrayBuffer(7)); b.setUint8(0, 0x11); b.setInt16(1, 0, true); b.setInt16(3, Math.max(-2000, Math.min(2000, Math.round(g * 10000))), true); b.setUint8(5, Math.round(crr * 10000)); b.setUint8(6, Math.round(cw * 100)); return b.buffer; };
export const cmdWatts = w => { const b = new DataView(new ArrayBuffer(3)); b.setUint8(0, 0x05); b.setInt16(1, Math.max(0, Math.min(2000, Math.round(w))), true); return b.buffer; };

const FRESH = { hr: 7000, power: 3500, cadence: 3500, speed: 3500 };
export const CHANNELS = { hr: 'Frequenza cardiaca', power: 'Potenza', cadence: 'Cadenza', speed: 'Velocità della ruota' };

export class Sensors extends EventTarget {
  constructor(cfg) { super(); this.cfg = cfg; this.list = []; this.log = []; }
  get supported() { return !!navigator.bluetooth; }
  emit(t, detail) { this.dispatchEvent(new CustomEvent(t, { detail })); }

  async add() {
    if (!this.supported) throw new Error('Questo browser non ha il Bluetooth per le pagine web. Apri PalmRide con Chrome.');
    let dev;
    try { dev = await navigator.bluetooth.requestDevice(REQUEST); } catch (e) {
      if (e.name === 'NotFoundError') return null; // finestra chiusa senza scegliere
      if (e.name === 'SecurityError') throw new Error('Il Bluetooth funziona solo dalla pagina https di PalmRide.');
      throw new Error(/globally disabled|adapter/i.test(e.message) ? 'Il Bluetooth del tablet è spento. Accendilo e riprova.' : e.message);
    }
    return this.attach(dev);
  }
  // Se Chrome lo permette, ritrova da solo i sensori già autorizzati.
  async restore() {
    try { for (const d of await navigator.bluetooth?.getDevices?.() || []) if (!this.list.some(x => x.dev.id === d.id)) this.attach(d, true).catch(() => {}); } catch { /* funzione non attiva in questo Chrome */ }
  }
  async attach(dev, quiet = false) {
    let s = this.list.find(x => x.dev.id === dev.id);
    if (!s) {
      s = { dev, id: dev.id, name: dev.name || 'Sensore', state: 'collego', has: new Set(), val: {}, st: {}, ctl: null, tries: 0, battery: null, quiet }; this.list.push(s);
      dev.addEventListener('gattserverdisconnected', () => { s.state = s.gone ? 'spento' : 'perso'; s.ctl = null; this.emit('change'); if (!s.gone) this.retry(s); });
    }
    s.gone = false; this.emit('change');
    try { await this.open(s); } catch (e) { if (s.quiet && !s.ready) { this.list = this.list.filter(x => x !== s); this.emit('change'); return null; } s.state = 'errore'; s.error = e.message; this.emit('change'); this.retry(s); throw new Error(`${s.name}: collegamento non riuscito. Avvicinalo al tablet e controlla che non sia già collegato a un'altra app.`); }
    return s;
  }
  retry(s) {
    if (s.gone || s.timer) return; const wait = Math.min(20000, 1200 * 1.6 ** s.tries++); if (s.tries > 30) return;
    s.timer = setTimeout(async () => { s.timer = null; if (s.gone) return; try { await this.open(s); } catch { this.retry(s); } }, wait);
  }
  remove(s) { s.gone = true; clearTimeout(s.timer); s.timer = null; this.list = this.list.filter(x => x !== s); try { s.dev.gatt.disconnect(); } catch { /* già scollegato */ } this.emit('change'); }

  async open(s) {
    s.state = 'collego'; const g = await limit(s.dev.gatt.connect(), 15000); s.has.clear(); s.st = {}; let any = false;
    const svc = async u => { try { return await limit(g.getPrimaryService(u), 6000); } catch { return null; } };
    const sub = async (sv, u, fn) => { try { const c = await sv.getCharacteristic(u); c.addEventListener('characteristicvaluechanged', e => { try { fn(e.target.value, performance.now()); } catch { /* pacchetto incompleto */ } }); await limit(c.startNotifications(), 6000); any = true; return c; } catch { return null; } };
    const set = (k, v, now) => { if (v === undefined || v === null || Number.isNaN(v)) return; s.val[k] = { v, t: now }; if (!s.has.has(k)) { s.has.add(k); this.emit('change'); } };
    const wheel = rpm => rpm / 60 * this.cfg().ruota / 1000;

    const h = await svc(HRS); if (h && await sub(h, 0x2a37, (d, t) => { const r = readHr(d); if (r && r.hr > 0) { set('hr', r.hr, t); s.rr = r.rr; } })) s.has.add('hr');
    const pm = await svc(C2('0030')), p = await svc(CPS); let power = false;
    if (p && await sub(p, 0x2a63, (d, t) => { const r = readPower(d, s.st.p ||= {}, t); if (!r) return; set('power', s.stopped ? 0 : Math.max(0, r.power), t); if (!pm) set('cadence', r.cadence, t); if (r.wheel !== undefined && !pm) set('speed', wheel(r.wheel), t); })) { power = true; s.has.add('power'); }
    const c = await svc(CSC); if (c && !pm) await sub(c, 0x2a5b, (d, t) => { const r = readCsc(d, s.st.c ||= {}, t); if (!r) return; set('cadence', r.cadence, t); if (r.wheel !== undefined) set('speed', wheel(r.wheel), t); }); // cadenza o velocità: lo si scopre dal primo pacchetto
    const f = await svc(FTMS);
    if (f) {
      const bike = await sub(f, 0x2ad2, (d, t) => { const r = readBike(d); if (!r) return; if (!power) set('power', r.power === undefined ? undefined : s.stopped ? 0 : Math.max(0, r.power), t); if (!pm) { set('cadence', r.cadence, t); if (!s.has.has('wheelSensor')) set('speed', r.speed, t); } if (r.hr) set('hr', r.hr, t); });
      if (bike && !power) { power = true; s.has.add('power'); }
      if (!pm) await this.control(s, f);
    }
    if (pm) { // BikeErg: il monitor dice da solo se si sta pedalando, quale cadenza e, se serve, i watt
      s.pm5 = true; await sub(pm, C2('0031'), (d, t) => { const r = readPm5.general(d); if (!r) return; s.stopped = !r.active; if (s.stopped) { set('power', 0, t); set('cadence', 0, t); } });
      await sub(pm, C2('0032'), (d, t) => { const r = readPm5.status1(d); if (!r) return; set('cadence', s.stopped ? 0 : r.cadence, t); if (r.hr) set('hr', r.hr, t); });
      if (!power && await sub(pm, C2('0036'), (d, t) => { const r = readPm5.stroke(d); if (r) set('power', s.stopped ? 0 : r.power, t); })) s.has.add('power');
    }
    const b = await svc(BAS); if (b) try { const v = await (await b.getCharacteristic(0x2a19)).readValue(); s.battery = v.getUint8(0); } catch { /* batteria non leggibile */ }
    if (!any) throw new Error('nessun dato utile');
    s.state = 'collegato'; s.ready = true; s.tries = 0; this.emit('change');
  }
  async control(s, f) { // rulli smart: comandi FTMS
    try {
      let bits = 0; try { bits = (await (await f.getCharacteristic(0x2acc)).readValue()).getUint32(4, true); } catch { bits = 0; }
      const c = await f.getCharacteristic(0x2ad9); try { await limit(c.startNotifications(), 5000); } catch { /* alcuni rulli non confermano */ }
      await c.writeValueWithResponse(Uint8Array.of(0x00)); try { await c.writeValueWithResponse(Uint8Array.of(0x07)); } catch { /* avvio non richiesto */ }
      s.ctl = { c, sim: bits === 0 || !!(bits & (1 << 13)), erg: bits === 0 || !!(bits & (1 << 3)), last: 0, busy: false, was: '' };
    } catch { s.ctl = null; }
  }
  get trainer() { return this.list.find(s => s.state === 'collegato' && s.ctl) || null; }
  // Pendenza simulata oppure watt imposti (ERG). Un comando al secondo, solo se cambia.
  drive({ grade = null, watts = null }) {
    const s = this.trainer; if (!s) return; const k = s.ctl, now = performance.now(); if (k.busy || now - k.last < 1000) return;
    let key, buf; if (watts !== null && k.erg) { key = 'w' + Math.round(watts); buf = cmdWatts(watts); } else if (grade !== null && k.sim) { key = 'g' + Math.round(grade * 500); buf = cmdGrade(grade); } else return;
    if (key === k.was) return; k.busy = true; k.last = now; k.was = key;
    k.c.writeValueWithResponse(buf).catch(() => { k.was = ''; }).finally(() => { k.busy = false; });
  }
  // Freno libero: in pausa e a fine uscita, altrimenti il rullo resta sull'ultimo comando.
  libera() { const k = this.trainer?.ctl; if (!k || !k.was) return; k.busy = false; k.last = 0; this.drive(k.sim ? { grade: 0 } : { watts: 30 }); }
  // Valore attuale di un canale: la sorgente scelta dall'atleta, altrimenti la migliore disponibile.
  read(ch) {
    const now = performance.now(), want = this.cfg().fonte?.[ch]; let best = null;
    for (const s of this.list) { const v = s.val[ch]; if (!v || now - v.t > FRESH[ch] || s.state !== 'collegato') continue; const score = (s.name === want ? 100 : 0) + (ch === 'hr' && !s.pm5 && !s.ctl ? 5 : 0) + (ch === 'power' && !s.ctl ? 4 : 0) + (ch === 'cadence' && !s.ctl ? 3 : 0); if (!best || score > best.score) best = { v: v.v, s, score }; }
    return best;
  }
  offers(ch) { return this.list.filter(s => s.has.has(ch) || s.val[ch]); }
}
const limit = (p, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('tempo scaduto')), ms); p.then(v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); no(e); }); });
