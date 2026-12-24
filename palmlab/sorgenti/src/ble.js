/* PalmLab · Bluetooth: protocollo Queling e collegamento con Web Bluetooth.
   Encoder VBT01 ($ENCODE-xxxx): Nordic UART Service, comandi da 1 byte su RX, notifiche su TX.
   0x20 stato → 21 00 LL HH (tensione batteria, u16 LE in centesimi di volt)
   0x30 avvio flusso → pacchetti 0x33: 33 00 + 20 × (posizione int16 LE mm, velocità int16 LE mm/s), 100 Hz
   0x31 arresto flusso */
(function (G) {
  'use strict';
  const PL = G.PL, U = PL.U;
  const NUS = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
  const RX = '6e400002-b5a3-f393-e0a9-e50e24dcca9e';
  const TX = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';
  PL.NUS = NUS;
  const CMD = { STATUS: 0x20, START: 0x30, STOP: 0x31 };
  PL.CMD = CMD;
  /* servizi opzionali per «Mostra tutti i dispositivi» (esclusi quelli bloccati da Chrome) */
  const s16 = h => '0000' + h + '-0000-1000-8000-00805f9b34fb';
  const h16 = [];
  for (let k = 0xff00; k <= 0xff1f; k++) h16.push(k);
  for (let k = 0xffe0; k <= 0xffe9; k++) h16.push(k);
  for (let k = 0xfff0; k <= 0xfff8; k++) h16.push(k);
  for (let k = 0xfee0; k <= 0xfee9; k++) h16.push(k);
  h16.push(0xffa0, 0xffb0, 0xffc0, 0xffd0, 0xae00, 0xae30, 0x1910, 0x181c);
  /* moduli seriali BLE diffusi: Microchip/ISSC, Dialog, Nordic LBS, u-blox, Telink, Dialog SPS */
  const VENDOR = ['49535343-fe7d-4ae5-8fa9-9fafd205e455', '0000fef5-0000-1000-8000-00805f9b34fb', '00001523-1212-efde-1523-785feabcd123', '2456e1b9-26e2-8f83-e744-f34f01e9d701', '00010203-0405-0607-0809-0a0b0c0d1910', '0783b03e-8535-b5a0-7140-a304d2495cb7'];
  const EXTRA = [NUS, 'battery_service', 'device_information'].concat(VENDOR, h16.map(k => s16(k.toString(16))));
  PL.EXTRA_SERVICES = EXTRA;
  /* servizi aggiunti dall'utente (Altro › Bluetooth); quelli bloccati da Chrome si scartano */
  const BLOCKED = /^(00001812|0000fffd|0000fff9|0000fde2|00060000)-0000-1000-8000-00805f9b34fb$|^00001530-1212-efde-1523-785feabcd123$|^f000ffc0-0451-4000-b000-000000000000$/;
  PL.parseUuids = txt => {
    const ok = [], bad = [];
    for (const w of String(txt || '').toLowerCase().split(/[\s,;]+/).filter(Boolean)) {
      const x = w.replace(/^0x/, ''), u = /^[0-9a-f]{4}$/.test(x) ? s16(x) : /^[0-9a-f]{8}$/.test(x) ? x + '-0000-1000-8000-00805f9b34fb' : /^[0-9a-f]{32}$/.test(x) ? [x.slice(0, 8), x.slice(8, 12), x.slice(12, 16), x.slice(16, 20), x.slice(20)].join('-') : x;
      if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(u) && !BLOCKED.test(u)) ok.push(u); else bad.push(w);
    }
    return { ok, bad };
  };
  PL.extraServices = [];
  const optSvcs = () => EXTRA.concat(PL.extraServices || []);
  /* servizi standard che non portano misure: Generic Access, Generic Attribute, informazioni, batteria */
  const STD = /^0000(1800|1801|180a|180f)-0000-1000-8000-00805f9b34fb$/i;

  PL.parseEncoder = (u8) => {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const k = u8[0];
    if (k === 0x21 && u8.length === 4) return { type: 'battery', volts: dv.getUint16(2, true) / 100 };
    if (k === 0x33 && u8.length >= 6 && (u8.length - 2) % 4 === 0) {
      const s = [];
      for (let o = 2; o < u8.length; o += 4) s.push([dv.getInt16(o, true), dv.getInt16(o + 2, true)]);
      return { type: 'samples', s };
    }
    return { type: 'unknown' };
  };
  /* carica Li-ion approssimativa dalla tensione a riposo */
  PL.battPct = v => {
    const T = [[3.3, 0], [3.5, 5], [3.6, 12], [3.7, 30], [3.75, 42], [3.8, 55], [3.85, 64], [3.9, 72], [4.0, 84], [4.1, 94], [4.2, 100]];
    if (!U.isNum(v)) return NaN; if (v <= T[0][0]) return 0; if (v >= 4.2) return 100;
    for (let i = 1; i < T.length; i++) if (v <= T[i][0]) { const [a, pa] = T[i - 1], [b, pb] = T[i]; return pa + (pb - pa) * (v - a) / (b - a); }
    return 100;
  };

  /* apre la lista di Chrome. picker: errore nato lì (di solito l'ha chiusa la persona), da non confondere con quelli del sensore, che possono avere lo stesso nome */
  const ask = o => navigator.bluetooth.requestDevice(o).catch(e => { try { e.picker = true; } catch (x) { } throw e; });
  /* che cosa dire quando un collegamento non riesce */
  PL.btWhy = e => {
    const n = e && e.name, m = String(e && e.message || e);
    if (n === 'NotFoundError' || /no services|no characteristics|caratteristica/i.test(m)) return 'questo dispositivo non risponde come un sensore Queling. Se è quello giusto, spegnilo, riaccendilo e riprova';
    if (n === 'NetworkError' || /gatt|disconnect|connection|non risponde/i.test(m)) return 'il sensore non risponde. Chiudi FightTech, spegnilo e riaccendilo, poi riprova';
    if (n === 'SecurityError' || n === 'NotAllowedError') return 'Chrome non ha il permesso di usare il Bluetooth. Controlla «Dispositivi nelle vicinanze» nelle impostazioni del telefono';
    return m;
  };

  class QDevice extends EventTarget {
    constructor(role) {
      super(); this.role = role; this.state = 'off'; this.name = ''; this.volts = null;
      this.dev = null; this.rx = null; this.tx = null; this.want = false; this.lastRx = 0; this.lastNotify = 0; this.chars = []; this.readables = []; this.gen = 0;
    }
    /* identificativo del dispositivo: Chrome ne assegna uno per sito, può cambiare dopo un riavvio */
    get key() { return this.dev && this.dev.id || this.name; }
    static ok() { return typeof navigator !== 'undefined' && !!navigator.bluetooth; }
    emit(type, detail) { if (type === 'state') this.state = detail; this.dispatchEvent(new CustomEvent(type, { detail })); }
    /* cosa mostrare nel selettore di Chrome; per le barre si toglie l'encoder, che ha lo stesso prefisso */
    static opts(role, all) {
      if (all) return { acceptAllDevices: true, optionalServices: optSvcs() };
      if (role === 'encoder') return { filters: [{ namePrefix: '$ENCODE' }, { namePrefix: '$ENC' }, { services: [NUS] }], optionalServices: optSvcs() };
      return { filters: [{ namePrefix: 'VBTJUMP' }, { namePrefix: '$' }, { services: [NUS] }], exclusionFilters: [{ namePrefix: '$ENC' }], optionalServices: optSvcs() };
    }
    async connect(all) { await this.use(await ask(QDevice.opts(this.role, all))); }
    async use(dev) {
      if (this.dev && this.dev !== dev) await this.disconnect();
      this.dev = dev; this.name = dev.name || 'Senza nome';
      if (!dev._plBound) { dev.addEventListener('gattserverdisconnected', () => this._lost()); dev._plBound = true; }
      this.want = true; this.emit('state', 'connecting');
      /* se si interrompe a metà il collegamento va chiuso: un sensore rimasto agganciato non compare più nella lista finché non lo si spegne */
      try { await this._open(); } catch (e) { this.want = false; this.gen++; try { dev.gatt.disconnect(); } catch (x) { } throw e; }
    }
    /* ricollega il sensore già scelto senza passare dalla lista di Chrome; se non risponde entro `ms` si rinuncia */
    async again(ms = 12000) {
      const d = this.dev; if (!d) return false;
      let t; const late = new Promise((_, no) => { t = setTimeout(() => no(new Error('non risponde')), ms); });
      try { await Promise.race([this.use(d), late]); return true; }
      catch (e) { this.want = false; this.gen++; try { d.gatt.disconnect(); } catch (e2) { } this.emit('state', 'off'); throw e; }
      finally { clearTimeout(t); }
    }
    async _open() {
      const gen = ++this.gen;
      const server = await this.dev.gatt.connect();
      if (gen !== this.gen) return;
      this.rx = null; this.tx = null; this.alt = null; this.cmd = null; this.chars = []; this.readables = [];
      let svc = null;
      try { svc = await server.getPrimaryService(NUS); } catch (e) { svc = null; }
      if (svc) {
        this.rx = await svc.getCharacteristic(RX).catch(() => null);
        this.tx = await svc.getCharacteristic(TX);
        this._listen(this.tx, 'nus');
        await this.tx.startNotifications();
      }
      if (!svc || this.role === 'mat') {
        /* dispositivo senza NUS: ascolta tutte le caratteristiche con notifiche (modalità esplorazione) */
        let svcs = [];
        try { svcs = await server.getPrimaryServices(); } catch (e) { if (!svc) throw e; /* con il canale UART si continua comunque */ }
        if (svc && !svcs.length) this.chars.push({ svc: NUS, uuid: TX, props: ['notify', 'UART'] });
        for (const s of svcs) {
          const cs = await s.getCharacteristics().catch(() => []), std = STD.test(s.uuid);
          for (const ch of cs) {
            const rec = { svc: s.uuid, uuid: ch.uuid, props: ['read', 'write', 'writeWithoutResponse', 'notify', 'indicate'].filter(k => ch.properties[k]) };
            this.chars.push(rec);
            if (PL.matTx && ch.uuid === PL.matTx) this.cmd = ch;
            if (this.tx && ch.uuid === this.tx.uuid) { rec.props.push('UART'); continue; }
            if (std) continue;
            if (!this.rx && !this.alt && (ch.properties.write || ch.properties.writeWithoutResponse)) this.alt = ch;
            if (ch.properties.notify || ch.properties.indicate) {
              this._listen(ch, U.shortUuid(ch.uuid));
              await ch.startNotifications().catch(() => { rec.props.push('notifica rifiutata'); });
            }
            if (ch.properties.read && !ch.properties.notify && !ch.properties.indicate) this.readables.push(ch);
          }
        }
        if (!svc && !this.chars.length) throw new Error('Nessuna caratteristica leggibile: usa «Mostra tutti i dispositivi» solo per i sensori Queling.');
      }
      if (gen !== this.gen) return;
      this.emit('state', 'on');
      this.lastRx = Date.now();
      /* con i comandi letti da una registrazione di FightTech si mandano solo quelli (li manda l'app) */
      if (this.rx && !(this.role === 'mat' && PL.matOwn)) { await this.send(CMD.STATUS); await U.sleep(120); await this.send(CMD.START); }
      this._watch();
      this._poll();
    }
    /* alcuni sensori aggiornano un valore leggibile invece di inviarlo: se non arrivano notifiche lo si rilegge e si segnalano le variazioni */
    _poll() {
      clearInterval(this._pt);
      if (this.role !== 'mat' || !this.readables.length) return;
      const last = new Map(), chs = this.readables.filter(c => typeof c.readValue === 'function').slice(0, 5); let busy = false;
      if (!chs.length) return;
      this._pt = setInterval(async () => {
        if (busy || this.state !== 'on' || Date.now() - this.lastNotify < 2500) return;
        busy = true;
        for (const ch of chs) {
          try {
            const dv = await ch.readValue(), u8 = new Uint8Array(dv.buffer.slice(dv.byteOffset, dv.byteOffset + dv.byteLength)), h = U.hex(u8, 999), was = last.get(ch);
            last.set(ch, h);
            if (was !== undefined && was !== h && u8.length) this.emit('packet', { t: Date.now(), u8, ch: U.shortUuid(ch.uuid) + ' letto' });
          } catch (e) { /* non leggibile ora */ }
        }
        busy = false;
      }, 700);
    }
    _listen(ch, tag) {
      ch.addEventListener('characteristicvaluechanged', e => {
        const dv = e.target.value, u8 = new Uint8Array(dv.buffer.slice(dv.byteOffset, dv.byteOffset + dv.byteLength));
        this.lastRx = this.lastNotify = Date.now();
        this.emit('packet', { t: this.lastRx, u8, ch: tag });
        if (this.role === 'encoder' || u8[0] === 0x33 || u8[0] === 0x21) {
          const p = PL.parseEncoder(u8);
          if (p.type === 'battery') { this.volts = p.volts; this.emit('battery', p.volts); }
          else if (p.type === 'samples' && this.role === 'encoder') this.emit('samples', p.s);
        }
      });
    }
    /* scrive sul canale letto dalla registrazione, su RX del Nordic UART o, se manca, sulla prima caratteristica scrivibile del produttore */
    canWrite() { return !!(this.cmd || this.rx || this.alt); }
    async write(data) {
      const w = this.cmd || this.rx || this.alt; if (!w) return false;
      this.emit('sent', { t: Date.now(), u8: data });
      try {
        if (w.properties.writeWithoutResponse && w.writeValueWithoutResponse) await w.writeValueWithoutResponse(data);
        else if (w.writeValueWithResponse) await w.writeValueWithResponse(data);
        else await w.writeValue(data);
        return true;
      } catch (e) { return false; }
    }
    send(b) { return this.write(Uint8Array.of(b)); }
    sendHex(hex) { return this.write(U.hexToU8(hex)); }
    /* se il flusso dell'encoder si ferma senza motivo, lo riavvia */
    _watch() {
      clearInterval(this._wt);
      if (this.role !== 'encoder') return;
      this._wt = setInterval(() => {
        if (this.state === 'on' && this.rx && Date.now() - this.lastRx > 3000) { this.send(CMD.START); this.lastRx = Date.now(); }
      }, 1500);
    }
    async battery() { if (!this.rx) return; await this.send(CMD.STATUS); if (this.role === 'encoder') { await U.sleep(150); await this.send(CMD.START); } }
    async _lost() {
      clearInterval(this._wt); clearInterval(this._pt);
      if (!this.want) { this.emit('state', 'off'); return; }
      this.emit('state', 'retry');
      const waits = [500, 1000, 2000, 4000, 8000];
      for (let k = 0; this.want; k++) {
        await U.sleep(waits[Math.min(k, waits.length - 1)]);
        if (!this.want) return;
        try { await this._open(); return; } catch (e) { /* riprova */ }
      }
    }
    async disconnect() {
      this.want = false; clearInterval(this._wt); clearInterval(this._pt); this.gen++;
      try { if (this.dev && this.dev.gatt.connected) { if (!(this.role === 'mat' && PL.matOwn)) await this.send(CMD.STOP); this.dev.gatt.disconnect(); } } catch (e) { }
      this.emit('state', 'off');
    }
  }
  PL.QDevice = QDevice;

  /* Le barre GT01 è fatto di un trasmettitore, un ricevitore principale e uno o più secondari (scheda del produttore). Sul sensore
     provato si vede in Bluetooth solo il principale (VBTJUMP-0299), che manda i risultati. Se un altro modello ne mostrasse di più, MatSet tiene collegati più ricevitori e per il resto dell'app si comportano come un sensore solo; ogni pacchetto dice da chi arriva. */
  class MatSet extends EventTarget {
    constructor() { super(); this.units = []; this.state = 'off'; }
    get on() { return this.units.filter(u => u.state === 'on'); }
    get live() { return this.units.filter(u => u.state !== 'off'); }
    get volts() { const v = this.on.map(u => u.volts).filter(U.isNum); return v.length ? Math.min(...v) : null; }
    get tx() { return this.on.some(u => u.tx); }
    get chars() { return this.on.flatMap(u => u.chars); }
    get name() { return this.live.map(u => this.label(u)).join(' e '); }
    /* nome mostrato; se due ricevitori si chiamano allo stesso modo si numerano */
    label(u) { const same = this.units.filter(x => x.name === u.name); return same.length > 1 ? u.name + ' (' + (same.indexOf(u) + 1) + ')' : u.name; }
    fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
    sync() {
      const s = this.units.map(u => u.state), st = ['on', 'connecting', 'retry'].find(k => s.includes(k)) || 'off';
      if (st !== this.state) { this.state = st; this.fire('state', st); } else this.fire('units');
    }
    _unit(dev) {
      let u = this.units.find(x => x.dev === dev || (x.dev && x.dev.id && x.dev.id === dev.id));
      if (u) return u;
      u = new QDevice('mat'); this.units.push(u);
      u.addEventListener('state', e => { this.sync(); if (e.detail === 'on') this.fire('unit-on', u); });
      for (const t of ['packet', 'sent']) u.addEventListener(t, e => this.fire(t, Object.assign({ dev: u.key, unit: this.units.indexOf(u) + 1 }, e.detail)));
      u.addEventListener('battery', () => this.fire('battery'));
      return u;
    }
    /* nome con cui riconoscerlo la prossima volta: vuoto se i ricevitori si chiamano allo stesso modo */
    own(u) { return this.units.filter(x => x.name === u.name).length > 1 ? '' : u.name; }
    /* apre il selettore di Chrome; torna false se il ricevitore scelto è già collegato */
    async connect(all) {
      const dev = await ask(QDevice.opts('mat', all)), u = this._unit(dev);
      if (u.state === 'on') return false;
      try { await u.use(dev); } catch (e) { u.want = false; u.emit('state', 'off'); throw e; }
      return true;
    }
    /* ricevitori già scelti e ora scollegati; se si sa da quale arrivano i dati (map), solo quello */
    known(map) { const us = this.units.filter(u => u.state === 'off' && u.dev), m = map && us.filter(u => u.key === map.dev || (map.name && u.name === map.name)); return m && m.length ? m : us; }
    async again(map) { const us = this.known(map); let ok = 0, err; for (const u of us) try { if (await u.again()) ok++; } catch (e) { err = e; } if (!ok && err) throw err; return ok > 0; }
    canWrite() { return this.on.some(u => u.canWrite()); }
    async send(b) { return (await Promise.all(this.on.map(u => u.send(b)))).some(Boolean); }
    async sendHex(h) { return (await Promise.all(this.on.map(u => u.sendHex(h)))).some(Boolean); }
    async disconnect(u) { for (const x of u ? [u] : this.live) await x.disconnect(); }
  }
  PL.MatSet = MatSet;
})(typeof window !== 'undefined' ? window : globalThis);
