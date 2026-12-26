/* PalmLab · motore VBT: rilevamento delle fasi, metriche della ripetizione, serie, profilo carico-velocità. */
(function (G) {
  'use strict';
  const PL = G.PL, { S, F, U } = PL, DT = PL.DT, g = PL.g;

  /* Analisi di una fase di movimento sui dati grezzi.
     P: posizione (mm), V: canale velocità del sensore (mm/s, in ritardo di `lag` campioni).
     La velocità istantanea si ricava dalla posizione: derivata centrale, filtro di Hampel contro i campioni
     fuori tempo, Butterworth a fase zero. Restituisce null se la fase non è una ripetizione valida. */
  function analyzePhase(src, run, cfg) {
    const lag = cfg.lag, m = cfg.margin, n = src.n, b = src.base;
    const w0 = Math.max(b, run.start - m), w1 = Math.min(n - 1, run.end + m);
    const len = w1 - w0 + 1; if (len < 8) return null;
    const pos = new Float64Array(len), vdev = new Float64Array(len);
    for (let k = 0; k < len; k++) { pos[k] = src.P[w0 + k - b]; vdev[k] = src.V[Math.min(n - 1, w0 + k + lag) - b]; }
    const dir = run.sign;
    let vp = F.diff(pos);
    vp = F.hampel(vp, 3, 3, 150);
    const vf = F.filtfilt(vp, cfg.fc);
    const acc = F.filtfilt(F.diff(vf), cfg.fc);
    const ps = F.median3(pos);
    const k0 = Math.max(0, run.start - w0), k1 = Math.min(len - 1, run.end - w0);
    let kpk = k0; for (let k = k0; k <= k1; k++) if (dir * vf[k] > dir * vf[kpk]) kpk = k;
    /* inizio: inversione di segno della velocità (filtro a 20 Hz, meno smussato); fine: la prima tra
       l'inversione di segno e il raggiungimento della posizione massima (le frenate brusche non si allungano) */
    const v20 = F.filtfilt(vp, 20);
    let ks = kpk; while (ks > 0 && dir * v20[ks] > 0) ks--;
    let ke = kpk; while (ke < len - 1 && dir * v20[ke] > 0) ke++;
    let mx = -Infinity; for (let k = kpk; k <= Math.min(len - 1, ke + 5); k++) mx = Math.max(mx, dir * pos[k]);
    let ke2 = kpk; while (ke2 < len - 1 && dir * pos[ke2] < mx) ke2++;
    ke = Math.min(ke, ke2);
    if (ke - ks < 6) return null;
    const rom = dir * (ps[ke] - ps[ks]);
    const dur = (ke - ks) * DT;
    if (!(rom > 0)) return null;
    const mv = rom / dur / 1000;
    const pv = dir * vf[kpk] / 1000;
    let pvDev = 0; for (let k = ks; k <= ke; k++) pvDev = Math.max(pvDev, dir * vdev[k]); pvDev /= 1000;
    /* fase propulsiva: fino al primo istante, dopo il picco, in cui l'accelerazione scende sotto −g */
    let kp = ke;
    for (let k = kpk + 1; k <= ke; k++) if (dir * acc[k] < -g * 1000) { kp = k; break; }
    const mpv = kp - ks >= 3 ? dir * (ps[kp] - ps[ks]) / ((kp - ks) * DT) / 1000 : mv;
    /* potenze e forze per kg di massa del sistema (si moltiplicano per la massa quando è nota) */
    let sumP = 0, sumPp = 0, ppk = 0, pfk = 0;
    for (let k = ks; k <= ke; k++) {
      const v = dir * vf[k] / 1000, a = dir * acc[k] / 1000, f = g + a, p = f * v;
      sumP += p; if (k <= kp) sumPp += p;
      if (p > ppk) ppk = p; if (f > pfk) pfk = f;
    }
    const nC = ke - ks + 1, nP = kp - ks + 1;
    const dvProp = (dir * vf[kp] - dir * vf[ks]) / 1000;
    const o = Math.min(5, ks), e2 = Math.min(len - 1, ke + 5);
    const nc = e2 - ks + o + 1, curve = { o, v: new Int16Array(nc), p: new Int16Array(nc) };
    for (let k = 0; k < nc; k++) { curve.v[k] = Math.round(dir * vf[ks - o + k]); curve.p[k] = Math.round(dir * (ps[ks - o + k] - ps[ks])); }
    return {
      dir, s: w0 + ks, e: w0 + ke, pk: w0 + kpk,
      rom, dur, mv, pv, pvDev, ttpv: (kpk - ks) * DT, mpv, tProp: (kp - ks) * DT, propFrac: (kp - ks) / (ke - ks),
      mpk: sumP / nC, mppk: sumPp / nP, ppk, mpfk: g + dvProp / Math.max(DT, (kp - ks) * DT), pfk, wk: g * rom / 1000,
      curve
    };
  }

  /* Rilevatore in streaming. Segmenta il flusso a 100 Hz in fasi a segno di velocità costante
     (con banda morta e fusione delle brevi soste), poi analizza ciascuna fase.
     Ritardo: dopo la fine della fase servono `margin` campioni per i filtri (con 10 velocità, tempi e ROM sono identici a quelli con 30). Se il bilanciere
     si ferma, la fase si chiude dopo `quick` campioni quando la corsa è già quella delle ripetizioni precedenti (≥ 95%); altrimenti
     si aspetta `mergeGap`, perché potrebbe essere un punto critico e il movimento ripartire. */
  class RepEngine {
    constructor(cfg, on) {
      this.cfg = Object.assign({ lag: 5, eps: 10, startV: 80, minRom: 60, minPv: 150, mergeGap: 20, quick: 8, margin: 10, fc: 10 }, cfg || {});
      this.on = on || {};
      this.reset();
    }
    reset() {
      this.P = []; this.V = []; this.base = 0; this.n = 0; this.i = 0;
      this.cur = null; this.held = null; this.queue = [];
      this.refs = { 1: [], '-1': [] }; this.refEnd = -1e9; this.shut = null; this.holes = [];
    }
    /* un pacchetto del sensore. Tra un campione e l'altro la posizione cambia di un passo; se tra due pacchetti salta di oltre 15 mm in più
       (sulla registrazione vera lo scarto non supera 1,5 mm) ne manca uno in mezzo: la fase che lo contiene avrebbe un tempo sbagliato */
    packet(s) {
      const P = this.P, L = P.length;
      if (L > 2 && s.length > 2) {
        const v0 = (P[L - 1] - P[L - 3]) / 2, v1 = (s[2][0] - s[0][0]) / 2, d = s[0][0] - P[L - 1];
        if (d > Math.max(v0, v1) + 15 || d < Math.min(v0, v1) - 15) { this.holes.push(this.n); if (this.holes.length > 40) this.holes.shift(); }
      }
      for (const [p, v] of s) this.push(p, v);
    }
    pAt(i) { return this.P[i - this.base]; }
    _rom(r) { return Math.abs(this.pAt(r.end) - this.pAt(r.start)); }
    /* campioni fermi prima di chiudere la fase r; dopo 8 s di pausa la corsa di riferimento non vale più */
    _wait(r) { const c = this.cfg, ref = this.refs[r.sign]; return c.quick && ref.length && r.start - this.refEnd <= 800 && this._rom(r) >= 0.95 * S.median(ref) ? c.quick : c.mergeGap; }
    setCfg(c) { Object.assign(this.cfg, c); }
    push(p, v) {
      this.P.push(p); this.V.push(v); this.n++;
      const lag = this.cfg.lag;
      while (this.i + lag < this.n) { this._step(this.i); this.i++; }
      this._drain(false);
      if (this.P.length > 72000) { const cut = 36000; this.P.splice(0, cut); this.V.splice(0, cut); this.base += cut; }
    }
    /* vel. allineata alla posizione i */
    va(i) { return this.V[i + this.cfg.lag - this.base]; }
    _sign(v) { const e = this.cfg.eps; return v > e ? 1 : v < -e ? -1 : 0; }
    _open(i, s, v) {
      const q = this.shut;
      return { sign: s, start: i, end: i, peak: Math.abs(v), ok: Math.abs(v) >= this.cfg.startV, tail: q && q.sign === s && i - q.end <= this.cfg.mergeGap ? q.rom : 0 };
    }
    _grow(r, i, v) { r.end = i; const a = Math.abs(v); if (a > r.peak) r.peak = a; if (a >= this.cfg.startV) r.ok = true; }
    _step(i) {
      const v = this.va(i), s = this._sign(v), c = this.cfg;
      if (this.cur) {
        if (s === this.cur.sign) { this._grow(this.cur, i, v); return; }
        if (s === 0) { this.held = this.cur; this.wait = this._wait(this.cur); this.cur = null; return; }
        this._close(this.cur); this.cur = this._open(i, s, v); return;
      }
      if (s === 0) { if (this.held && i - this.held.end > this.wait) { const r = this.held; this.held = null; if (this.wait < c.mergeGap) this.shut = { sign: r.sign, end: r.end, rom: this._rom(r) }; this._close(r); } return; }
      if (this.held) {
        if (this.held.sign === s && i - this.held.end <= c.mergeGap) { this.cur = this.held; this.held = null; this._grow(this.cur, i, v); return; }
        this._close(this.held); this.held = null;
      }
      this.cur = this._open(i, s, v);
    }
    _close(r) {
      if (!r.ok || r.peak < this.cfg.minPv) return;
      const rom = this._rom(r);
      if (rom < this.cfg.minRom * 0.6) return;
      /* assestamento dopo una fase già chiusa in anticipo: non è una ripetizione */
      if (r.tail && rom < 0.3 * r.tail) return;
      this.queue.push(r);
    }
    _drain(force) {
      const c = this.cfg;
      while (this.queue.length) {
        const r = this.queue[0];
        if (!force && this.n - 1 < r.end + c.margin + c.lag) return;
        this.queue.shift();
        const ph = analyzePhase(this, r, c);
        if (!ph || ph.rom < c.minRom || ph.pv * 1000 < c.minPv) continue;
        if (this.holes.some(h => h > ph.s && h <= ph.e + 1)) ph.hole = true;
        if (ph.s - this.refEnd > 800) this.refs = { 1: [], '-1': [] };
        const ref = this.refs[ph.dir]; ref.push(ph.rom); if (ref.length > 5) ref.shift(); this.refEnd = ph.e;
        ph.t = Date.now() - Math.max(0, (this.n - 1 - ph.e)) * DT * 1000;
        this.on.phase && this.on.phase(ph);
      }
    }
    /* chiude le fasi in corso (fine serie o disconnessione) */
    flush() {
      if (this.cur) { this._close(this.cur); this.cur = null; }
      if (this.held) { this._close(this.held); this.held = null; }
      this._drain(true);
    }
    /* ultimi `k` campioni allineati per la traccia live */
    tail(k) {
      const i1 = this.i, i0 = Math.max(this.base, i1 - k), pos = [], vel = [];
      for (let i = i0; i < i1; i++) { pos.push(this.pAt(i)); vel.push(this.va(i)); }
      return { i0, pos, vel };
    }
  }
  PL.RepEngine = RepEngine;
  PL.analyzePhase = analyzePhase;

  /* cambiare valutazione, o lato, apre una serie nuova */
  const vkey = v => (v ? v.id + (v.side || '') : '');
  /* ---------- sessione dal vivo: fasi → ripetizioni → serie ---------- */
  class LiveSession {
    constructor(opts) {
      this.opts = opts;           // { ctx(): {athleteId, exerciseId, load, dir, setGap, bodyMass, bwPct, partialPct, stop} }
      this.id = U.uid(); this.startedAt = Date.now(); this.sets = [];
      this.cur = null; this.lastEnd = 0; this.pending = []; this.lastOpp = null; this.setDir = null; this.forceNew = true;
      /* hand: serie iniziate a mano; go: ora del fischio, finché non arriva la prima ripetizione; fin: serie con le ripetizioni previste già fatte */
      this.hand = false; this.go = 0; this.fin = null;
    }
    /* inizio della serie, al fischio. Da qui in poi una serie nuova comincia solo così, o cambiando carico, esercizio o atleta: nessuna pausa la chiude,
       e le ripetizioni in più restano al loro posto */
    start() {
      /* verso automatico: un movimento solo prima del fischio, in su o in giù, è la preparazione e non una ripetizione */
      if (new Set(this.pending.map(p => p.dir)).size < 2) this.pending = [];
      const acc = this.newSet(); this.hand = true; this.go = Date.now(); return acc;
    }
    get waiting() { return this.go > 0; }
    newSet() { this.forceNew = true; this.setDir = null; const acc = this._resolve(true); this.pending = []; this.forceNew = true; return acc; }
    _openSet(c) {
      const s = { id: U.uid(), n: this.sets.length + 1, athleteId: c.athleteId, exerciseId: c.exerciseId, load: c.load, bodyMass: c.bodyMass, bwPct: c.bwPct, startedAt: Date.now(), reps: [] };
      if (c.vt) s.vt = c.vt; /* serie di una valutazione (test.js) */
      if (this.hand) { s.hand = true; if (this.go) s.go = this.go; } this.go = 0;
      this.sets.push(s); this.cur = s; this.forceNew = false; return s;
    }
    _sameCtx(s, c) { return s && s.athleteId === c.athleteId && s.exerciseId === c.exerciseId && s.load === c.load && vkey(s.vt) === vkey(c.vt); }
    addPhase(ph) {
      const c = this.opts.ctx(), out = [];
      /* a serie già chiusa basta una pausa breve per aprirne un'altra */
      const gap = this.cur && this.cur.closed ? Math.min(c.setGap, PL.CLOSE_GAP) : c.setGap;
      /* se la serie nuova è già decisa non si decide due volte: col verso automatico la prima discesa diventerebbe una ripetizione. Restano solo i movimenti recenti */
      if (this.forceNew) this.pending = this.pending.filter(p => ph.t - p.t <= gap * 1000);
      else if ((!this.hand && this._idle(ph) > gap) || (this.cur && !this._sameCtx(this.cur, c))) out.push(...this.newSet());
      const fixed = c.dir === 'out' ? 1 : c.dir === 'in' ? -1 : 0;
      if (fixed) this.setDir = fixed;
      if (this.setDir) { out.push(...this._route(ph, c)); return out; }
      /* direzione automatica: vince la fase più veloce in media */
      this.pending.push(ph);
      const up = this.pending.filter(p => p.dir === 1), dn = this.pending.filter(p => p.dir === -1);
      if (up.length && dn.length) {
        const mu = S.mean(up.map(p => p.mv)), md = S.mean(dn.map(p => p.mv));
        if (Math.max(mu, md) / Math.min(mu, md) >= 1.2 || Math.min(up.length, dn.length) >= 3) out.push(...this._resolve(false));
      }
      return out;
    }
    _resolve(closing) {
      if (!this.pending.length) return [];
      const c = this.opts.ctx();
      const up = this.pending.filter(p => p.dir === 1), dn = this.pending.filter(p => p.dir === -1);
      const mu = up.length ? S.mean(up.map(p => p.mv)) : 0, md = dn.length ? S.mean(dn.map(p => p.mv)) : 0;
      this.setDir = mu >= md ? 1 : -1;
      const out = []; const ps = this.pending; this.pending = [];
      for (const ph of ps) out.push(...this._route(ph, c));
      if (closing) this.setDir = null;
      return out;
    }
    /* secondi fermi prima di questa fase */
    _idle(ph) { return this.lastEnd ? (ph.t - ph.dur * 1000 - this.lastEnd) / 1000 : 0; }
    _route(ph, c) {
      if (ph.dir !== this.setDir) { this.lastOpp = ph; return []; }
      if (this.forceNew || !this.cur) this._openSet(c);
      const set = this.cur, after = !!set.closed, over = after || this.fin === set, late = this.hand && over && this._idle(ph) > c.setGap;
      /* a serie finita: il bilanciere che torna sul rack si ignora, una ripetizione vera resta nella stessa serie */
      if (over && ph.rom < c.partialPct * S.median(set.reps.map(r => r.rom))) { this.lastOpp = null; return []; }
      const rep = Object.assign({}, ph);
      delete rep.s; delete rep.e; delete rep.pk;
      rep.idx = ph.s; rep.i = set.reps.length + 1;
      const ec = this.lastOpp;
      if (ec && ec.e <= ph.s && (ph.s - ec.e) * DT < 6) {
        rep.tEcc = ec.dur; rep.romEcc = ec.rom; rep.mvEcc = ec.mv; rep.pvEcc = ec.pv; rep.pause = Math.max(0, (ph.s - ec.e) * DT);
      }
      this.lastOpp = null;
      if (after) rep.after = true;
      if (rep.hole) rep.excl = true; /* dati persi nel mezzo: velocità non attendibile, fuori dai calcoli finché non la si include a mano */
      set.reps.push(rep);
      this.lastEnd = ph.t;
      markPartials(set, c.partialPct);
      const hit = after ? null : PL.stopCheck(set, c.stop, c.partialPct);
      if (hit) set.closed = hit;
      /* ripetizioni previste: vale il numero scritto adesso, finché la serie non è finita. goal: questa è l'ultima prevista; late: arriva dopo una lunga pausa, a serie finita */
      let goal = false;
      if (!over) { if (c.goal > 0) set.goal = c.goal; else delete set.goal; goal = set.goal > 0 && PL.countReps(set, c) >= set.goal; if (goal) this.fin = set; }
      return [{ set, rep, closed: !!hit, goal, late }];
    }
    toJSON() { return { id: this.id, type: 'vbt', startedAt: this.startedAt, endedAt: Date.now(), sets: this.sets.filter(s => s.reps.length) }; }
    /* toglie una serie e rinumera le altre */
    drop(set) { this.sets = this.sets.filter(s => s !== set); this.sets.forEach((s, i) => { s.n = i + 1; }); if (this.cur === set) { this.cur = null; this.forceNew = true; } }
    /* riapre una sessione interrotta: la prossima ripetizione comincia una serie nuova */
    static from(j, opts) {
      const L = new LiveSession(opts), last = j.sets[j.sets.length - 1], r = last && last.reps[last.reps.length - 1];
      L.id = j.id; L.startedAt = j.startedAt; L.sets = j.sets; L.source = j.source || 'live'; L.cur = last || null; L.hand = !!(last && last.hand); L.lastEnd = r && r.t || j.endedAt || 0;
      return L;
    }
  }
  PL.LiveSession = LiveSession;

  function markPartials(set, pct) {
    const roms = set.reps.map(r => r.rom).filter(U.isNum), med = S.median(roms);
    for (const r of set.reps) r.partial = roms.length >= 3 && r.rom < pct * med;
  }
  PL.markPartials = markPartials;

  /* ripetizioni vere di una serie, per contare quelle previste. Staccare il bilanciere dal rack non è una ripetizione: dalla terza in poi lo dice la mediana
     della serie (partial); nelle prime due deve valere almeno metà della più ampia e della ROM abituale o, se questa non è nota, due volte la ROM minima.
     Quelle tolte dai calcoli contano: sono state fatte. o: { exclPartial, romRef, minRom } */
  PL.trueReps = (set, o = {}) => {
    const rs = set.reps;
    if (rs.length > 2) return o.exclPartial === false ? rs : rs.filter(r => !r.partial);
    const ref = rs.length && (typeof o.romRef === 'function' ? o.romRef(set) : o.romRef) || 0, lo = Math.max(0.5 * Math.max(ref, ...rs.map(r => r.rom || 0)), ref ? 0 : 2 * (o.minRom || 60));
    return rs.filter(r => !(r.rom > 0) || r.rom >= lo);
  };
  PL.countReps = (set, o) => PL.trueReps(set, o).length;
  /* recupero prima di una serie, in secondi: dall'ultima ripetizione dello stesso atleta all'inizio della prima di questa, eccentrica compresa.
     Serve l'ora vera delle ripetizioni: quelle aggiunte a mano e le sedute di FightTech non ce l'hanno */
  PL.restBefore = (sets, set) => {
    const at = r => r.t > 1e12, r = set.reps.find(at); if (!r) return NaN;
    for (let i = sets.indexOf(set) - 1; i >= 0; i--) {
      if (sets[i].athleteId !== set.athleteId) continue;
      const q = sets[i].reps.filter(at).pop(), s = q ? (r.t - ((r.dur || 0) + (r.pause || 0) + (r.tEcc || 0)) * 1000 - q.t) / 1000 : NaN;
      return s > 0 && s < 10800 ? s : NaN;
    }
    return NaN;
  };

  /* ---------- chiusura automatica della serie ----------
     rule: { v: velocità limite in m/s o null, vl: perdita limite (0–1) o null, n: ripetizioni di fila oltre il limite,
             metric, exclPartial, romRef: ROM abituale in mm se nota, minRom }.
     Decidono solo le ripetizioni piene: staccare il bilanciere dal rack o riposizionarlo è lento ma non è una ripetizione.
     Nelle prime due la mediana della serie non c'è ancora: si guarda la ROM abituale; se non è nota si aspetta la seconda. */
  PL.CLOSE_GAP = 10;
  const r2 = x => Math.round(x * 100) / 100;
  PL.stopCheck = (set, rule, pct = 0.85) => {
    const rs = set.reps, k = rs.length, cur = rs[k - 1];
    if (!rule || !k || !(rule.v > 0 || rule.vl > 0)) return null;
    const excl = rule.exclPartial !== false, n = rule.n || 1;
    const ref = k > 2 ? 0 : (typeof rule.romRef === 'function' ? rule.romRef(set) : rule.romRef) || 0;
    const full = q => {
      if (q.excl) return false;
      if (k > 2) return !(excl && q.partial);
      if (ref && q.rom >= pct * ref) return true;
      if (k < 2) return false;
      return q.rom >= pct * Math.max(rs[0].rom, rs[1].rom) && q.rom >= (ref ? 0.5 * ref : 2 * (rule.minRom || 60));
    };
    const ok = rs.filter(full), last = ok.slice(-n);
    if (ok[ok.length - 1] !== cur || last.length < n) return null;
    const key = rule.metric || 'mv', info = { rep: cur.i, reps: last.map(q => q.i), metric: key };
    /* si confronta il valore a due decimali, quello che si legge sullo schermo */
    if (rule.v > 0 && last.every(q => r2(q[key]) < rule.v)) return Object.assign(info, { by: 'v', lim: rule.v, val: r2(cur[key]) });
    if (rule.vl > 0) {
      const m = PL.liveVL(set, { metric: key, exclPartial: excl });
      if (last.every(q => m[q.i] != null && m[q.i] >= rule.vl)) return Object.assign(info, { by: 'vl', lim: rule.vl, val: m[cur.i] });
    }
    return null;
  };

  /* ---------- memoria dei calcoli ----------
     Le sedute archiviate non cambiano da sole: i loro riepiloghi si calcolano una volta. Chi le modifica chiama PL.forget. */
  const arch = new WeakSet(), memo = new WeakMap();
  PL.archive = s => { arch.add(s); for (const x of s.sets || []) arch.add(x); return s; };
  PL.forget = s => { memo.delete(s); for (const x of s.sets || []) { memo.delete(x); arch.add(x); } };
  PL.cached = (o, key, fn) => {
    if (!arch.has(o)) return fn();
    let m = memo.get(o); if (!m) memo.set(o, m = new Map());
    if (!m.has(key)) m.set(key, fn());
    return m.get(key);
  };

  /* ---------- riepiloghi ---------- */
  const massOf = (set) => (set.load || 0) + (set.bwPct || 0) / 100 * (set.bodyMass || 0);
  PL.massOf = massOf;
  PL.repPower = (rep, set) => { const m = massOf(set); return { mp: rep.mpk * m, mpp: rep.mppk * m, pp: rep.ppk * m, mpf: rep.mpfk * m, pf: rep.pfk * m, w: rep.wk * m }; };
  /* man: ripetizione aggiunta a mano. Se non ha una velocità conta nel numero e nel volume, non nei calcoli */
  PL.unseen = r => !!r.man && !(r.mv > 0);
  PL.validReps = (set, exclPartial) => set.reps.filter(r => !r.excl && !PL.unseen(r) && !(exclPartial && r.partial));

  /* ROM di una serie: mediana delle ripetizioni valide, in mm. rg: { a, b, r } = da a (compreso) a b (escluso), centro r.
     Una serie senza ROM (scritta a mano) vale per tutte. Le stime si fanno solo tra serie con la stessa ROM: a corsa più corta si solleva di più */
  PL.setRom = set => PL.cached(set, 'rom', () => S.median(PL.validReps(set, true).map(r => r.rom).filter(x => x > 0)));
  PL.inRom = (set, rg) => { if (!rg) return true; const r = PL.setRom(set); return !(r > 0) || (r >= rg.a && r < rg.b); };

  /* VL dal più veloce (standard) o dalla prima ripetizione */
  PL.setSummary = (set, o = {}) => PL.cached(set, 's|' + (o.metric || 'mv') + '|' + (o.exclPartial !== false), () => summary(set, o));
  const summary = (set, o) => {
    const key = o.metric || 'mv';
    const reps = PL.validReps(set, o.exclPartial !== false);
    const vs = reps.map(r => r[key]).filter(U.isNum);
    if (!vs.length) return { n: set.reps.length, nv: 0 };
    const best = Math.max(...vs), last = vs[vs.length - 1], first = vs[0];
    const fit = vs.length >= 3 ? S.linfit(vs.map((v, i) => [i + 1, v])) : null;
    const nums = f => reps.map(f).filter(U.isNum), roms = nums(r => r.rom);
    return {
      n: set.reps.length, nv: vs.length, best, first, last, mean: S.mean(vs),
      bestRep: reps[vs.indexOf(best)].i,
      vl: (best - last) / best, vlFirst: (first - last) / first,
      slope: fit ? fit.b : NaN,
      romMed: S.median(roms), romCv: S.cv(roms),
      tut: S.sum(nums(r => r.dur)),
      mp: S.mean(nums(r => PL.repPower(r, set).mp)),
      pp: S.max(nums(r => PL.repPower(r, set).pp))
    };
  };
  /* perdita di velocità ripetizione per ripetizione, rispetto alla più veloce fin lì */
  PL.liveVL = (set, o = {}) => {
    const key = o.metric || 'mv'; let best = 0; const out = {};
    for (const r of set.reps) {
      if (r.excl || PL.unseen(r) || (o.exclPartial !== false && r.partial)) { out[r.i] = null; continue; }
      best = Math.max(best, r[key]); out[r.i] = best > 0 ? (best - r[key]) / best : 0;
    }
    return out;
  };

  /* ---------- equazioni generali %1RM (velocità della ripetizione più veloce, intenzione massima) ----------
     range: velocità osservate dal 100% al 30–40% 1RM; see: errore standard della stima, in punti di %1RM (stessi articoli) */
  PL.EQ = {
    squat: { lab: 'squat completo', src: 'Sánchez-Medina et al., 2017', mv: v => -12.87 * v * v - 46.31 * v + 116.3, mpv: v => -5.961 * v * v - 50.71 * v + 117.0, range: [0.3, 1.3], see: { mv: 4.31, mpv: 4.02 } },
    bench: { lab: 'panca piana', src: 'González-Badillo e Sánchez-Medina, 2010', mpv: v => 8.4326 * v * v - 73.501 * v + 112.33, range: [0.15, 1.6] },
    dead: { lab: 'stacco da terra', src: 'Benavides-Ubric et al., 2020', mv: v => -80.188 * v + 124.929, mpv: v => -71.681 * v + 121.118, range: [0.29, 1.2], see: { mv: 5.55, mpv: 5.57 } },
    /* maniglie alte. noRir: le ripetizioni di riserva dalla velocità non sono affidabili nella trap bar (Chen et al., 2026) */
    trap: { lab: 'stacco trap bar', src: 'Gantois et al., 2023', mpv: v => -68.648 * v + 118.79, range: [0.27, 1.3], see: { mpv: 4.42 }, noRir: true }
  };
  /* sotto la velocità dell'1RM il carico è massimale (100%); oltre il campo osservato nessuna stima */
  PL.pct1RM = (eqKey, metric, v) => {
    const e = PL.EQ[eqKey]; if (!e || !U.isNum(v) || !(v > 0)) return NaN;
    const f = e[metric] || e.mpv; if (!f || v > e.range[1]) return NaN;
    return v <= e.range[0] ? 100 : Math.min(100, f(v));
  };
  /* velocità attesa a una percentuale di 1RM (inversa numerica: le funzioni sono decrescenti nel campo usato) */
  PL.eqVel = (eqKey, metric, pct) => {
    const e = PL.EQ[eqKey], f = e && (e[metric] || e.mpv); if (!f) return NaN;
    let lo = 0, hi = e.range[1]; if (pct < f(hi)) return NaN;
    for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (f(m) > pct) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };

  /* ---------- profilo carico-velocità ---------- */
  PL.lvProfile = (pts, mvt) => {
    const use = pts.filter(p => !p.off);
    const fit = S.linfit(use.map(p => [p.load, p.v]));
    if (!fit || !(fit.b < 0)) return { fit, ok: false, n: use.length };
    const ls = use.map(p => p.load);
    const res = { fit, ok: true, n: use.length, v0: fit.a, l0: -fit.a / fit.b, slope: fit.b, loads: new Set(ls).size, lmin: Math.min(...ls), lmax: Math.max(...ls) };
    if (U.isNum(mvt) && mvt > 0) {
      res.e1rm = fit.inv(mvt);
      /* intervallo di previsione al 95%: si calcola solo se serve */
      const solve = side => { if (!(fit.n > 2)) return undefined; let lo = 0, hi = Math.max(res.l0 * 1.5, res.e1rm * 2); for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2, b = fit.band(mid); if (b[side] > mvt) lo = mid; else hi = mid; } return (lo + hi) / 2; };
      Object.defineProperties(res, { e1rmLo: { get: () => solve(0) }, e1rmHi: { get: () => solve(1) } });
    }
    return res;
  };
  /* punti del profilo: per sessione e carico, la ripetizione più veloce. f.off: punti esclusi a mano ({ 'sessione|carico': 1 }).
     I punti sono condivisi con la memoria dei calcoli: non si modificano, si copiano. */
  const sessPts = (ss, f) => {
    const best = new Map();
    for (const set of ss.sets || []) {
      if (set.exerciseId !== f.exerciseId || (f.athleteId && set.athleteId !== f.athleteId) || !(set.load > 0) || !PL.inRom(set, f.rom)) continue;
      const reps = PL.validReps(set, true); if (!reps.length) continue;
      const top = m => { let x = 0; for (const r of reps) if (r[m] > x) x = r[m]; return x; }, v = top(f.metric); if (!(v > 0)) continue;
      const cur = best.get(set.load);
      if (!cur || v > cur.v) best.set(set.load, { load: set.load, v, mv: top('mv'), mpv: top('mpv'), t: set.startedAt || ss.startedAt, sessionId: ss.id, setId: set.id, off: false });
    }
    return [...best.values()];
  };
  PL.lvPoints = (sessions, f) => {
    const out = [], key = 'p|' + f.exerciseId + '|' + (f.athleteId || '') + '|' + f.metric + (f.rom ? '|' + f.rom.a + '-' + f.rom.b : '');
    for (const ss of sessions) for (const p of PL.cached(ss, key, () => sessPts(ss, f))) out.push(f.off && f.off[p.sessionId + '|' + p.load] ? Object.assign({}, p, { off: true }) : p);
    return out.sort((a, b) => a.load - b.load || a.t - b.t);
  };

  /* ---------- ripetizioni a esaurimento e %1RM ----------
     Media e deviazione standard tra persone delle ripetizioni possibili a ogni carico (Nuzzo et al., 2024: 269 studi, 7289 persone).
     Una tabella per la panca, una per gli altri esercizi (la pressa ne avrebbe una sua). Una ripetizione = 100% per definizione. */
  const REPS = {
    all: [[100, 1, 0], [95, 3.28, 1.66], [90, 4.94, 1.90], [85, 7.15, 2.19], [80, 9.75, 2.51], [75, 12.37, 2.88], [70, 14.80, 3.31], [65, 17.11, 3.80], [60, 19.53, 4.37]],
    bench: [[100, 1, 0], [95, 2.59, 1.25], [90, 4.11, 1.46], [85, 6.23, 1.71], [80, 8.82, 1.99], [75, 11.51, 2.33], [70, 14.08, 2.72], [65, 16.59, 3.17], [60, 19.34, 3.70]]
  };
  /* %1RM con cui si arriva a esaurimento dopo n ripetizioni; k: persona a k deviazioni standard dalla media. Interpolazione sul logaritmo, come nel modello originale.
     ext: oltre la tabella (più ripetizioni di quelle al 60% 1RM) prosegue con l'ultima pendenza */
  PL.rmPct = (n, eqKey, k = 0, ext) => {
    const T = REPS[eqKey] || REPS.all; if (!(n >= 1)) return NaN;
    for (let i = 1; i < T.length; i++) { const r0 = T[i - 1][1] + k * T[i - 1][2], r1 = T[i][1] + k * T[i][2]; if (n <= r1 || (ext && i === T.length - 1)) return T[i - 1][0] + (T[i][0] - T[i - 1][0]) * Math.log(n / r0) / Math.log(r1 / r0); }
    return NaN;
  };
  /* al contrario: ripetizioni medie a esaurimento a una percentuale di 1RM */
  PL.nAt = (pct, eqKey) => {
    const T = REPS[eqKey] || REPS.all; if (!(pct < 100)) return 1;
    let i = 1; while (i < T.length - 1 && pct < T[i][0]) i++;
    return T[i - 1][1] * Math.pow(T[i][1] / T[i - 1][1], (T[i - 1][0] - pct) / (T[i - 1][0] - T[i][0]));
  };
  /* carico per n ripetizioni massime da un 1RM: valore atteso e intervallo di ± 1 DS (differenze tra persone ed errore dell'1RM insieme) */
  PL.rmLoad = (est, n, eqKey, body) => {
    const B = body || 0, R = est.kg + B, p = PL.rmPct(n, eqKey) / 100, se = p * (est.se > 0 ? est.se : 0);
    const kg = R * p - B, dn = R * (p - PL.rmPct(n, eqKey, -1) / 100), up = R * (PL.rmPct(n, eqKey, 1) / 100 - p);
    return { n, pct: p * 100, kg, lo: kg - Math.hypot(dn, se), hi: kg + Math.hypot(up, se), v: est.vel ? est.vel(kg) : NaN };
  };

  /* ---------- stima dell'1RM ----------
     Prima le ripetizioni (reps, drop), poi la velocità del primo tentativo (day, slope, eq). Nessuna può stare sotto quello che le
     ripetizioni fatte dimostrano (o.floor, da D.floor in drop.js); se non c'è altro, quel minimo è la stima (min):
     day    retta carico-velocità dei carichi dati (almeno due), letta alla MVT
     slope  pendenza abituale dell'atleta, fatta passare per il carico più alto di oggi
     eq     equazione generale dell'esercizio, sul carico più alto di oggi
     reps   ripetizioni eseguite + riserva ricavata dall'RPE, con la tabella qui sopra
     drop   ripetizioni fino al cedimento stimate dal calo di velocità nella serie, con la stessa tabella (drop.js)
     Ogni stima porta con sé vel(kg), la velocità attesa a un carico, e vm, la grandezza a cui si riferisce (MV o MPV).
     o: { floor: D.floor(serie), mvt, eq, metric, pts: [{ load, v, mv, mpv, off }], sets, hist: lvProfile delle sedute precedenti, body: kg, drop: { kg, se, load, reps, N, n, rel, good } }
     body è la massa corporea sollevata per intero (trazioni): lì il carico è la zavorra. */
  /* Errore standard delle due stime individuali, in kg: dispersione della retta nel punto dell'1RM più la variabilità
     della velocità all'1RM tra una persona e l'altra (DS 0,02–0,04 m/s negli studi citati sopra: 0,03).
     Con pochi carichi il SEE osservato è instabile: lo si media con quello tipico di un profilo individuale (0,03 m/s, peso 2 gdl). */
  const SDV = 0.03, SEE0 = 0.03;
  const see2 = PL.see2 = fit => { const df = Math.max(0, fit.n - 2); return (df * (df ? fit.see ** 2 : 0) + 2 * SEE0 ** 2) / (df + 2); };
  const rmSe = PL.rmSe = (fit, lev) => Math.sqrt(see2(fit) * lev + SDV ** 2) / Math.abs(fit.b);
  /* Una retta serve per l'1RM se non la si prolunga troppo: con tre o più carichi al massimo quanto è lungo il tratto misurato,
     con due al massimo il 70% (con carichi vicini, tipo 60–80%, il metodo a due punti è poco affidabile: Çetin et al., 2022). */
  PL.lvGood = (lv, r2 = 0.9) => !!lv && lv.ok && lv.loads >= 2 && lv.e1rm > 0 && lv.e1rm - lv.lmax <= (lv.loads > 2 ? 1 : 0.7) * (lv.lmax - lv.lmin) && (lv.loads < 3 || lv.fit.r2 >= r2);
  PL.oneRM = (o) => {
    const pts = (o.pts || []).filter(p => !p.off && p.load > 0 && p.v > 0), list = [];
    const top = pts.reduce((a, p) => !a || p.load > a.load || (p.load === a.load && p.v > a.v) ? p : a, null);
    const vm = U.isNum(o.mvt) && o.mvt > 0 ? o.mvt : NaN, q = PL.EQ[o.eq], B = o.body || 0;
    const fl = o.floor || null; if (!q && !U.isNum(vm)) return { list, best: null, top, rank: [], floor: fl };
    const relOf = (L, kg) => (L + B) / (kg + B);
    const gm = q && q[o.metric] ? o.metric : 'mpv', genVel = kg => q ? l => PL.eqVel(o.eq, gm, l / kg * 100) : null;
    /* chi ha sollevato un carico ha un 1RM almeno pari a quel carico */
    const add = (key, kg, x) => { if (!(kg > 0) || !isFinite(kg)) return; const min = Math.max(top ? top.load : 0, fl ? fl.kg : 0), up = kg < min - 1e-9; kg = Math.max(kg, min); list.push(Object.assign({ key, up, rel: top ? relOf(top.load, kg) : NaN, load: top ? top.load : NaN }, x, { kg, se: x.se > 0 ? x.se : NaN })); };
    if (top && U.isNum(vm)) {
      const lv = PL.lvProfile(pts, vm);
      /* oltre tre volte il tratto misurato non è più una stima */
      if (lv.ok && lv.loads >= 2 && lv.e1rm > 0 && lv.e1rm - lv.lmax <= 3 * (lv.lmax - lv.lmin)) {
        const f = lv.fit, kg = Math.max(lv.e1rm, top.load);
        add('day', kg, { n: lv.loads, r2: f.r2, se: rmSe(f, 1 / f.n + (kg - f.xb) ** 2 / f.sxx), good: PL.lvGood(lv), vel: l => f.at(l), vm: o.metric });
      }
      const h = o.hist;
      if (h && h.ok && h.loads >= 2 && h.e1rm > 0) {
        const f = h.fit, d = Math.max(0, top.v - vm) / -f.b, kg = top.load + d, rel = relOf(top.load, kg);
        if (rel >= 0.3) add('slope', kg, { n: h.n, se: rmSe(f, 1 + d * d / f.sxx), good: rel >= 0.6 && PL.lvGood(h, 0.8), vel: l => top.v + f.b * (l - top.load), vm: o.metric });
      }
    }
    if (top && q) {
      const m = q[o.metric] ? o.metric : 'mpv', p = PL.pct1RM(o.eq, m, m === o.metric ? top.v : top[m]);
      if (p >= 30) add('eq', top.load / (p / 100), { pct: p, src: q.src, se: q.see && q.see[m] ? top.load / (p / 100) * q.see[m] / p : NaN, good: p >= 50, vel: genVel(top.load / (p / 100)), vm: m });
    }
    /* RPE 6–10 = 4–0 ripetizioni di riserva; si usa la serie più vicina all'1RM, al massimo 12 ripetizioni possibili */
    const rs = (o.sets || []).filter(s => s.load > 0 && s.rpe >= 6 && s.rpe <= 10).map(s => ({ s, n: s.reps.filter(r => !r.excl).length, rir: 10 - s.rpe })).filter(x => x.n >= 1 && x.n + x.rir <= 12).sort((a, b) => (a.n + a.rir) - (b.n + b.rir) || b.s.load - a.s.load)[0];
    if (rs) {
      const N = rs.n + rs.rir, p = PL.rmPct(N, o.eq), kg = (rs.s.load + B) / (p / 100) - B;
      /* errore: differenze tra persone, più circa una ripetizione se la riserva è stimata */
      const sp = (PL.rmPct(N, o.eq, 1) - PL.rmPct(N, o.eq, -1)) / 2, sr = rs.rir ? (PL.rmPct(Math.max(1, N - 1), o.eq) - PL.rmPct(N + 1, o.eq)) / 2 : 0;
      add('reps', kg, { load: rs.s.load, reps: rs.n, rpe: rs.s.rpe, rel: p / 100, se: (kg + B) * Math.hypot(sp, sr) / p, good: N <= 12, vel: genVel(kg), vm: gm });
    }
    if (o.drop) add('drop', o.drop.kg, Object.assign({ vel: genVel(o.drop.kg), vm: gm }, o.drop));
    if (fl && fl.c && fl.c.d.n > 1) { const r = PL.D.load(fl.c.d, 1, fl.c.q); add('min', fl.kg, { load: fl.c.set.load, reps: fl.c.d.n, rel: relOf(fl.c.set.load, fl.kg), se: (r.hi - r.lo) / 2, good: false, vel: genVel(fl.kg), vm: gm }); }
    const by = k2 => list.find(x => x.key === k2), good = x => x && x.good;
    /* prima le ripetizioni: tra RPE e calo nella serie, la stima con l'errore più piccolo; poi la velocità */
    const rank = ['reps', 'drop'].map(by).filter(good).sort((a, b) => a.se / a.kg - b.se / b.kg).concat(['day', 'slope', 'eq'].map(by).filter(good));
    return { list, best: rank[0] || ['reps', 'drop', 'min', 'slope', 'eq', 'day'].map(by).find(Boolean) || null, top, rank, floor: fl };
  };
})(typeof window !== 'undefined' ? window : globalThis);
