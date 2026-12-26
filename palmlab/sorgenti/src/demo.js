/* PalmLab · dati simulati per la demo e per i test (flusso encoder realistico, salti con l'encoder, barre). */
(function (G) {
  'use strict';
  const PL = G.PL, DT = PL.DT, g = PL.g;
  const D = PL.Demo = {};
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const rn = (a, b) => a + (b - a) * rnd();
  D.seed = s => { seed = s; };

  /* curva di velocità a campana asimmetrica: w(u) = u^a (1−u)^b, normalizzata sullo spostamento */
  function shape(n, a, b) {
    const w = []; let tot = 0;
    for (let k = 0; k < n; k++) { const u = (k + 0.5) / n; const x = Math.pow(u, a) * Math.pow(1 - u, b); w.push(x); tot += x; }
    const cum = [0]; let c = 0; for (let k = 0; k < n; k++) { c += w[k] / tot; cum.push(c); }
    return cum; // n+1 punti tra 0 e 1
  }

  /* Flusso dell'encoder per una seduta di squat. Restituisce campioni [pos mm, vel mm/s] come il VBT01:
     velocità del sensore lisciata e in ritardo di ~5 campioni, posizione al mm, rari campioni fuori tempo.
     o.gate: campioni di recupero tra una serie e l'altra, se nessuno dà prima il via con go(); finito il copione si va avanti solo con go(). */
  class VbtStream {
    constructor(script, o = {}) {
      this.script = script; this.base = o.base || 620; this.rom = o.rom || 500;
      this.seg = []; this.tTrue = []; this.k = 0; this.si = -1; this.onSet = null; this.done = false;
      this.hist = []; this.pos = this.base + this.rom; this.vBuf = [];
      this.truth = []; this.gate = o.gate || 0; this.armed = this.went = false; this.plan = null;
    }
    _plan() {
      const i = this.si + 1, over = i >= this.script.length;
      if (this.gate && i > 0 && !this.armed) { this.armed = true; if (!this.went) { this.seg.push({ hold: over ? Infinity : this.gate, at: this.pos, wait: true }); return; } }
      this.armed = this.went = false; this.si++;
      if (over && !this.gate) { this.seg.push({ hold: 600, at: this.pos }); this.done = true; return; }
      const s0 = this.script[Math.min(i, this.script.length - 1)], st = this.plan ? this.plan(s0) : s0;
      this.seg.push({ hold: Math.round(rn(140, 200)), at: this.pos, setStart: st });
      for (let r = 0; r < st.reps; r++) {
        const mv = st.mv * (1 - st.drop * Math.pow(r, 1.1)) * rn(0.975, 1.025);
        const rom = (st.partialAt === r + 1 ? 0.76 : 1) * this.rom * rn(0.985, 1.015);
        const top = this.base + this.rom, bot = top - rom;
        const te = Math.round(rn(150, 210));
        this.seg.push({ from: top, to: bot, n: te, a: 1.5, b: 1.3 });
        this.seg.push({ hold: Math.round(rn(18, 40)), at: bot });
        const tc = Math.max(20, Math.round(rom / mv / 1000 / DT));
        this.seg.push({ from: bot, to: top, n: tc, a: mv > 0.6 ? 1.4 : 1.3, b: mv > 0.6 ? 0.75 : 1.5, truth: { set: this.si, rep: r + 1, mv: rom / (tc * DT) / 1000, rom } });
        this.seg.push({ hold: Math.round(r === st.reps - 1 ? 120 : rn(110, 170)), at: top });
      }
      this.seg.push({ hold: 220, at: this.base + this.rom, setEnd: true });
    }
    /* posizione vera campione per campione */
    _truePos() {
      while (true) {
        if (!this.cur) {
          if (!this.seg.length) this._plan();
          this.cur = this.seg.shift(); this.ck = 0;
          /* onSet può chiedere di restare fermi più a lungo: chi si allena aspetta la fine del suono d'inizio */
          if (this.cur.setStart && this.onSet) this.cur.hold = Math.max(this.cur.hold, Math.round(this.onSet(this.cur.setStart, this.si) || 0));
          if (this.cur.setEnd && this.onSetEnd) this.onSetEnd(this.si, this.script[this.si + 1]);
          if (this.cur.n) this.cur.cum = shape(this.cur.n, this.cur.a, this.cur.b);
          if (this.cur.truth) this.truth.push(this.cur.truth);
        }
        const s = this.cur;
        if (s.hold) { if (this.ck++ < s.hold) return s.at; this.cur = null; continue; }
        if (this.ck < s.n) { const p = s.from + (s.to - s.from) * s.cum[this.ck + 1]; this.ck++; return p; }
        this.cur = null;
      }
    }
    sample() {
      const p = this._truePos();
      this.hist.push(p); if (this.hist.length > 20) this.hist.shift();
      const L = this.hist.length;
      const vTrue = L > 1 ? (this.hist[L - 1] - this.hist[L - 2]) / DT : 0;
      this.vBuf.push(vTrue); if (this.vBuf.length > 14) this.vBuf.shift();
      /* media mobile causale di 9 campioni, spostata di 1: ritardo ≈ 5 campioni come nel sensore */
      const w = this.vBuf.slice(-10, -1); const vd = w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0;
      let pm = p;
      if (rnd() < 0.004 && L > 2) pm = this.hist[L - 2] + (p - this.hist[L - 2]) * rn(0.1, 0.4);
      return [Math.round(pm), Math.round(vd * 0.97)];
    }
    /* il via alla serie dopo: vale anche se si sta ancora finendo quella prima */
    go() { const c = this.cur; if (c && c.wait) this.ck = c.hold = 1; else if (this.seg[0] && this.seg[0].wait) this.seg.shift(); else if (this.si >= 0 && !(c && c.n) && !this.seg.some(s => s.n)) this.went = true; }
    /* la serie si è chiusa: niente altre ripetizioni (solo se è in piedi, fermo in alto) */
    endSet() { const c = this.cur, i = this.seg.findIndex(s => s.setEnd); if (i > 0 && c && c.hold && c.at === this.base + this.rom) this.seg.splice(0, i); }
    next20() { const out = []; for (let i = 0; i < 20; i++) out.push(this.sample()); return out; }
  }
  D.VbtStream = VbtStream;
  /* goal: ripetizioni previste. Nell'ultima serie una è parziale e se ne fa una in più per arrivarci */
  D.squatScript = goal => [
    { load: 60, reps: 5, mv: 1.02, drop: 0.012 },
    { load: 80, reps: 4, mv: 0.78, drop: 0.02 },
    { load: 100, reps: 3, mv: 0.525, drop: 0.035 },
    { load: 110, reps: 6, mv: 0.395, drop: 0.045, partialAt: 5 }
  ].map((s, i) => goal > 0 ? Object.assign(s, { goal, reps: goal + (i === 3 && goal > 2 ? 1 : 0), partialAt: i === 3 && goal > 2 ? goal : 0 }) : s);
  /* pacchetto 0x33 del VBT01 */
  D.packet = (samples) => {
    const u8 = new Uint8Array(2 + samples.length * 4), dv = new DataView(u8.buffer);
    u8[0] = 0x33; u8[1] = 0;
    samples.forEach(([p, v], i) => { dv.setInt16(2 + i * 4, p, true); dv.setInt16(4 + i * 4, v, true); });
    return u8;
  };

  /* traccia della cintura in un CMJ (m): stazione eretta, contromovimento, spinta, volo, atterraggio */
  D.cmjTrace = (o = {}) => {
    const vto = o.vto || 2.6, depth = o.depth == null ? 0.3 : o.depth, heel = o.heel || 0.08, ph = o.phase || 0;
    const y = [];
    const add = (n, f) => { for (let k = 0; k < n; k++) y.push(f(k / n)); };
    const tq = (s) => Math.round(s / DT);
    add(tq(0.6 + ph * DT), () => 0);
    if (depth > 0) add(tq(0.45), u => -depth / 2 * (1 - Math.cos(Math.PI * u)));
    /* spinta: velocità che sale fino al picco e cala leggermente al decollo */
    const D0 = depth + heel, N = 300, vs = [];
    for (let k = 0; k <= N; k++) { const u = k / N; vs.push(u < 0.88 ? Math.pow(u / 0.88, 1.6) * 1.05 : 1.05 - (u - 0.88) / 0.12 * 0.05); }
    let area = 0; for (let k = 0; k < N; k++) area += (vs[k] + vs[k + 1]) / 2 / N;
    const Tp = D0 / (vto * area);
    const nP = Math.max(10, tq(Tp));
    const cumAt = u => { const kk = Math.min(N, u * N); let a = 0; for (let k = 0; k < Math.floor(kk); k++) a += (vs[k] + vs[k + 1]) / 2 / N; return a / area; };
    add(nP, u => -depth + D0 * cumAt(u));
    const tf = 2 * vto / g, nF = Math.round(tf / DT);
    const y0 = heel;
    for (let k = 1; k <= nF; k++) { const t = k * DT; y.push(y0 + vto * t - g * t * t / 2); }
    const yL = y[y.length - 1], vL = vto - g * nF * DT;
    add(tq(0.28), u => yL + (vL * 0.28) * (u - u * u / 2) * 1.0 - 0.0 * u);
    const yA = y[y.length - 1];
    add(tq(0.9), u => yA + (0 - yA) * (1 - Math.cos(Math.PI * u)) / 2);
    add(tq(0.5), () => 0);
    return { y, h: vto * vto / (2 * g), tf: 2 * vto / g, vto };
  };
  /* converte una traccia in campioni dell'encoder (mm, velocità lisciata in ritardo) */
  D.toEncoder = (ym, base = 900) => {
    const out = [], buf = [];
    for (let k = 0; k < ym.length; k++) {
      const p = base + ym[k] * 1000;
      const v = k ? (ym[k] - ym[k - 1]) * 1000 / DT : 0;
      buf.push(v); if (buf.length > 10) buf.shift();
      const w = buf.slice(0, -1); const vd = w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0;
      out.push([Math.round(p), Math.round(vd)]);
    }
    return out;
  };
  /* barre: formato SIMULATO, solo per la demo e per provare l'apprendimento del formato */
  D.matPacket = (tfMs, tcMs, seq) => Uint8Array.of(0x5a, 0x01, tfMs & 255, tfMs >> 8, tcMs & 255, tcMs >> 8, seq & 255);
  D.matMap = { type: 0x5a, len: 7, main: { o: 2, d: 'u16le', scale: 1, kind: 'tf' }, tc: { o: 4, d: 'u16le', scale: 1, kind: 'tc' } };
  /* un salto plausibile per il test scelto. k: posto nella serie, 0 = quello che avvia i rimbalzi, senza contatto; o: { load, box, side, mass }.
     Volo e contatto in ms; wait: quanto manca al prossimo; last: la serie finisce qui */
  D.jump = (test, k, o = {}) => {
    const T = PL.J.TESTS[test] || {}, r = (a, d) => Math.round(rn(a - d, a + d)), R = o.side === 'R', m = o.mass || 75, box = o.box || 30, l = o.load || 0;
    /* con un carico: retta forza-velocità di un atleta allenato (F0 34 N/kg, V0 3 m/s, corsa 38 cm) */
    const fv = up => { let v = 0; for (let i = 0; i < 60; i++) { const h = 0.38 * (34 * up * (1 - v / 3) * m / ((m + l) * g) - 1); v = (v + Math.sqrt(g * Math.max(0, h) / 2)) / 2; } return 1000 * Math.sqrt(16 * v * v / (g * g)); };
    if (T.rb) {
      const n = T.hops || (test === 'RJ' ? 40 : 20), pogo = test === 'POG' || test === 'POG1', tf = k ? (pogo ? r(302, 6) : test === 'RJ' ? r(470 - 2.2 * k, 6) : r(462, 9)) : pogo ? 296 : test === 'CRJ' ? r(532, 12) : 480, tc = k ? (pogo ? r(172, 6) : test === 'RJ' ? r(430 + 2 * k, 9) : r(208, 9)) : 0;
      return { tf, tc, last: k >= n, wait: k >= n ? 5000 : tf + (tc || 210) };
    }
    const one = { CMJ1: R ? 405 : 391, SJ1: R ? 379 : 367 }[test];
    const tf = test === 'DJ' ? r(475 - 0.06 * (box - 42) ** 2, 8) : test === 'DEP' ? r(545, 16) : test === 'DJ1' ? r(R ? 341 : 333, 6) : one ? r(one, 7) : l > 0 ? r(fv(test === 'CMJ' ? 1.05 : 1), 5) : r({ SJ: 515, ABK: 585 }[test] || 540, 14);
    return { tf, tc: test === 'DJ' ? r(186 + 0.025 * (box - 10) ** 2, 7) : test === 'DEP' ? r(350, 45) : test === 'DJ1' ? r(293, 10) : 0, last: true, wait: 3200 };
  };
  D.rnd = rn;
})(typeof window !== 'undefined' ? window : globalThis);
