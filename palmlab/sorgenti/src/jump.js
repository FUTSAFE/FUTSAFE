/* PalmLab · salti: calcoli dal tempo di volo, rilevamento con l'encoder alla cintura, apprendimento del formato del tappeto GT01. */
(function (G) {
  'use strict';
  const PL = G.PL, { S, F, U } = PL, DT = PL.DT, g = PL.g;
  const J = PL.J = {};

  J.TESTS = {
    CMJ: { name: 'CMJ', long: 'Countermovement jump' },
    SJ: { name: 'SJ', long: 'Squat jump' },
    ABK: { name: 'Abalakov', long: 'CMJ con le braccia' },
    /* box: si parte da un rialzo; tc: il tempo di contatto fa parte del test.
       Drop jump: rimbalzo, contatto più breve possibile. Depth jump: si cerca l'altezza massima e il contatto può allungarsi */
    DJ: { name: 'Drop jump', long: 'Drop jump: dal rialzo, contatto più breve possibile', box: true, tc: true },
    DEP: { name: 'Depth jump', long: 'Depth jump: dal rialzo, più in alto possibile', box: true, tc: true },
    RJ: { name: 'Salti continui', long: 'Salti continui (Bosco)', tc: true },
    RJT: { name: 'RJT 10/5', long: '10 salti, media dei 5 migliori RSI', tc: true }
  };
  /* dal nome di un esercizio (FightTech, italiano o inglese) al test; null se non è uno di quelli */
  J.testOf = name => {
    const n = String(name || '').toLowerCase();
    for (const [t, re] of [['ABK', /abalakov|\babk\b|\bcmja\b|con (le )?braccia|arm swing/], ['DEP', /depth ?jump/], ['DJ', /drop ?jump|\bdj\b|salto in caduta/], ['RJT', /10 ?[/\-] ?5|\brjt\b|rebound/], ['RJ', /continu|ripetut|repeated|bosco/], ['CMJ', /counter ?-?movement|contro ?-?movimento|\bcmj\b/], ['SJ', /squat ?-?jump|jump ?-?squat|salto (da|in|con) squat|\bsj\b/]]) if (re.test(n)) return t;
    return null;
  };
  /* due altezze diverse:
     volo    dal distacco all'apice, h = g·t²/8: la sola che un tappeto misura
     salto   dalla posizione in piedi all'apice: volo + salita sulle punte (off, di serie 6 cm come FightTech). È quella mostrata come «altezza».
     Il volo resta alla base di RSI e mRSI; la potenza di Sayers vuole l'altezza di salto (jump-and-reach) */
  J.OFF = 6;
  J.hFromTf = (tf, off = 0) => g * tf * tf / 8 + off;
  J.tfFromH = h => Math.sqrt(8 * h / g);
  J.flight = j => U.isNum(j.tf) ? J.hFromTf(j.tf) : j.h;
  /* un salto già calcolato, riportato alla compensazione di adesso: il tempo di volo non cambia */
  J.rescale = (j, offCm) => {
    if (!U.isNum(j.tf)) return j; const h = J.hFromTf(j.tf, (offCm || 0) / 100);
    if (U.isNum(j.pp) && U.isNum(j.h)) j.pp += 60.7 * (h - j.h) * 100; j.h = h; if (j.tc > 0) j.rsi = J.rsi(J.flight(j), j.tc); return j;
  };
  J.rsi = (h, tc) => (tc > 0 ? h / tc : NaN);                   // m/s (Flanagan e Comyns, 2008)
  /* potenza media nei salti continui, W/kg (Bosco et al., 1983) */
  J.bosco = (tfSum, tTot, n) => (tTot > tfSum && n > 0 ? g * g * tfSum * tTot / (4 * n * (tTot - tfSum)) : NaN);
  /* rigidità verticale, modello massa-molla (Dalleau et al., 2004), N/m */
  J.stiff = (m, tf, tc) => (m > 0 && tc > 0 ? m * Math.PI * (tf + tc) / (tc * tc * ((tf + tc) / Math.PI - tc / 4)) : NaN);
  J.fmax = (m, tf, tc) => (m > 0 && tc > 0 ? m * g * Math.PI / 2 * (tf / tc + 1) : NaN);
  /* potenza di picco stimata dal CMJ (Sayers et al., 1999), W */
  J.sayers = (hCm, bm) => 60.7 * hCm + 45.3 * bm - 2055;

  /* completa un salto con le grandezze derivate */
  J.enrich = (j, o) => {
    const off = (o.offsetCm || 0) / 100;
    j.h = U.isNum(j.tf) ? J.hFromTf(j.tf, off) : j.h;
    if (U.isNum(j.tc) && j.tc > 0) { j.rsi = J.rsi(J.flight(j), j.tc); j.rsiR = j.tf / j.tc; }
    /* massa-molla: vale per i rimbalzi, non per il piegamento ampio del depth jump */
    if (U.isNum(j.tc) && j.tc > 0 && j.test !== 'DEP') { j.k = J.stiff(o.mass, j.tf, j.tc); j.fm = J.fmax(o.mass, j.tf, j.tc); }
    if (o.mass > 0 && (j.test === 'CMJ' || j.test === 'ABK' || j.test === 'SJ') && !(j.load > 0)) j.pp = J.sayers(j.h * 100, o.mass);
    return j;
  };
  /* salti fuori scala in un file importato (chi sale o scende dal tappeto): meno del 60% o più del 160% della mediana di quel test */
  J.oddOnes = js => { const by = {}; for (const j of js) (by[j.test + '|' + (j.load || 0)] = by[j.test + '|' + (j.load || 0)] || []).push(j); const out = []; for (const k in by) { const m = S.median(by[k].map(J.flight)); if (by[k].length >= 3) out.push(...by[k].filter(j => J.flight(j) < 0.6 * m || J.flight(j) > 1.6 * m)); } return out; };
  /* riepilogo di un gruppo di salti dello stesso test */
  J.summary = (jumps, o = {}) => {
    const js = jumps.filter(j => !j.excl && U.isNum(j.h));
    if (!js.length) return { n: 0 };
    const hs = js.map(j => j.h), best = Math.max(...hs);
    const out = { n: js.length, best, mean: S.mean(hs), sd: S.sd(hs), cv: S.cv(hs), bestJump: js[hs.indexOf(best)] };
    const withTc = js.filter(j => U.isNum(j.tc) && j.tc > 0);
    if (withTc.length) {
      const r = withTc.map(j => j.rsi);
      out.rsiBest = Math.max(...r); out.rsiMean = S.mean(r); out.tcMean = S.mean(withTc.map(j => j.tc));
      out.kMean = S.mean(withTc.map(j => j.k).filter(U.isNum));
      const sorted = [...r].sort((a, b) => b - a); out.rsiTop5 = S.mean(sorted.slice(0, 5));
      const tfSum = S.sum(withTc.map(j => j.tf)), tTot = S.sum(withTc.map(j => j.tf + j.tc));
      out.bosco = J.bosco(tfSum, tTot, withTc.length);
      if (withTc.length >= 6) { const k = Math.floor(withTc.length / 3); const a = S.mean(withTc.slice(0, k).map(j => j.h)), b = S.mean(withTc.slice(-k).map(j => j.h)); out.fatigue = (a - b) / a; }
    }
    const tt = js.filter(j => U.isNum(j.ttt) && j.ttt > 0);
    if (tt.length) out.mrsi = S.mean(tt.map(j => J.flight(j) / j.ttt));
    return out;
  };

  /* ---------- salto misurato con l'encoder alla cintura ----------
     In volo il bacino segue una parabola con accelerazione −g. Si stimano apice (A, t0) con i minimi quadrati
     a g fissa, si trova l'atterraggio dove la velocità si stacca dalla caduta libera; il decollo si ricava per
     simmetria (stessa ipotesi del tappeto: stessa postura a decollo e atterraggio). */
  J.analyzeEncoderJump = (posMm, dir) => {
    const n = posMm.length; if (n < 60) return null;
    const y = Float64Array.from(posMm, p => dir * p / 1000);
    const vr = F.hampel(F.diff(y), 2, 3, 0.15);
    let kap = 0; for (let k = 1; k < n; k++) if (y[k] > y[kap]) kap = k;
    if (kap < 20 || kap > n - 8) return null;
    const fit = (a, b) => {
      let st = 0, stt = 0, sz = 0, szt = 0, c = 0;
      for (let k = a; k <= b; k++) { const t = k * DT, z = y[k] + g / 2 * t * t; c++; st += t; stt += t * t; sz += z; szt += z * t; }
      const det = c * stt - st * st; if (!det) return null;
      const c1 = (c * szt - st * sz) / det, c0 = (sz - c1 * st) / c;
      const t0 = c1 / g; return { t0, A: c0 + g / 2 * t0 * t0 };
    };
    const model = (f, k) => f.A - g / 2 * (k * DT - f.t0) ** 2;
    let a = Math.max(0, kap - 6), b = Math.min(n - 1, kap + 6), f = fit(a, b);
    if (!f) return null;
    /* finestra simmetrica attorno all'apice: si allarga finché entrambi i lati restano sulla parabola */
    for (let it = 0; it < 3; it++) {
      const kc = Math.round(f.t0 / DT); let w = 4;
      while (kc - w - 1 >= 0 && kc + w + 1 < n && Math.abs(y[kc - w - 1] - model(f, kc - w - 1)) < 0.002 && Math.abs(y[kc + w + 1] - model(f, kc + w + 1)) < 0.002) w++;
      a = Math.max(0, kc - w); b = Math.min(n - 1, kc + w);
      const f2 = fit(a, b); if (!f2) break; f = f2;
    }
    let rss = 0; for (let k = a; k <= b; k++) rss += (y[k] - model(f, k)) ** 2;
    const rms = Math.sqrt(rss / (b - a + 1));
    const vm = k => -g * (k * DT - f.t0);
    const k0 = Math.round(f.t0 / DT);
    let kl = -1;
    for (let k = Math.max(k0 + 2, 1); k < n - 1; k++) if (vr[k] - vm(k) > 0.3 && vr[k + 1] - vm(k + 1) > 0.3) { kl = k; break; }
    if (kl < 0) return null;
    /* l'atterraggio è dove lo scarto di velocità (lineare nel tempo dopo l'impatto) si annulla */
    const edge = (k1, k2, sgn) => {
      let tE = NaN;
      for (let it = 0; it < 2; it++) {
        const pts = [];
        for (let k = k1; k <= k2; k++) { const r = sgn * (vr[k] - vm(k)); if (r > 0.12 && r < 1.6 && (isNaN(tE) || Math.abs(k * DT - tE) >= DT)) pts.push([k * DT, r]); }
        if (pts.length < 2) break;
        const L = S.linfit(pts); if (!L || !(sgn * L.b > 0 || L.b > 0)) break;
        tE = -L.a / L.b;
      }
      return tE;
    };
    let tLand = edge(Math.max(k0 + 1, kl - 4), Math.min(n - 1, kl + 4), 1);
    if (!U.isNum(tLand) || tLand > kl * DT || tLand < (kl - 4) * DT) tLand = (kl - 1) * DT;
    const half = tLand - f.t0;
    if (!(half > 0.06 && half < 0.6)) return null;
    const tf = 2 * half, tTo = f.t0 - half;
    let ka = -1;
    for (let k = Math.min(k0 - 2, n - 2); k > 0; k--) if (vr[k] - vm(k) < -0.3 && vr[k - 1] - vm(k - 1) < -0.3) { ka = k; break; }
    const tToA = ka > 0 ? (ka + 0.5) * DT : NaN;
    const base = S.median(Array.from(y.slice(0, Math.min(25, Math.floor(n / 4)))));
    const kTo = Math.max(1, Math.min(n - 1, Math.round(tTo / DT)));
    let kmin = 0; for (let k = 0; k < kTo; k++) if (y[k] < y[kmin]) kmin = k;
    let kon = kmin; while (kon > 0 && y[kon] < base - 0.01) kon--;
    const cm = base - y[kmin];
    return {
      tf, h: g * tf * tf / 8, vto: U.isNum(tToA) ? g * (f.t0 - tToA) : g * half, hTot: f.A - base,
      cmDepth: cm > 0.03 ? cm : 0, ttt: cm > 0.03 ? tTo - kon * DT : NaN, fitRms: rms, tTo, tLand, t0: f.t0, A: f.A, base
    };
  };

  /* rilevatore in streaming: aspetta la spinta (>1 m/s verso l'alto), l'apice e l'atterraggio */
  class EncoderJumpDetector {
    constructor(cfg, on) { this.cfg = Object.assign({ lag: 5, dir: 1, trig: 1000 }, cfg || {}); this.on = on || {}; this.reset(); }
    reset() { this.P = []; this.V = []; this.base = 0; this.n = 0; this.st = 'idle'; this.trigAt = 0; this.apexAt = 0; this.last = null; }
    push(p, v) {
      this.P.push(p); this.V.push(v); this.n++;
      const c = this.cfg, i = this.n - 1 - c.lag; if (i < 0) return;
      const va = c.dir * this.V[i + c.lag - this.base];
      if (this.st === 'idle') { if (va > c.trig) { this.st = 'up'; this.trigAt = i; } }
      else if (this.st === 'up') { if (va < -200) { this.st = 'down'; this.apexAt = i; } else if (i - this.trigAt > 150) this.st = 'idle'; }
      else if (this.st === 'down') {
        if ((Math.abs(va) < 120 && i - this.apexAt > 25) || i - this.apexAt > 90) {
          const w0 = Math.max(this.base, this.trigAt - 160), w1 = Math.min(this.n - 1, i + 15);
          const seg = this.P.slice(w0 - this.base, w1 - this.base + 1);
          const r = J.analyzeEncoderJump(seg, c.dir);
          this.st = 'idle';
          if (r && r.tf > 0.12 && r.tf < 1.2 && r.fitRms < 0.006) {
            r.tToAbs = w0 * DT + r.tTo; r.tLandAbs = w0 * DT + r.tLand;
            if (this.last && r.tToAbs - this.last.tLandAbs < 1.5 && r.tToAbs > this.last.tLandAbs) r.tc = r.tToAbs - this.last.tLandAbs;
            this.last = r; this.on.jump && this.on.jump(r);
          }
        }
      }
      if (this.P.length > 30000) { const cut = 15000; this.P.splice(0, cut); this.V.splice(0, cut); this.base += cut; }
    }
  }
  J.EncoderJumpDetector = EncoderJumpDetector;

  /* ---------- tappeto a infrarossi GT01: formato appreso dai primi salti ----------
     Il protocollo non è pubblico. Per ogni pacchetto ricevuto tra un salto e il successivo si provano tutte le
     posizioni e i tipi numerici; si cerca il campo che, a meno di un fattore di scala costante, riproduce i valori
     mostrati dal tappeto (tempo di volo in ms o altezza in cm). */
  const DEC = {
    u8: (u, o) => u[o],
    u16le: (u, o) => u[o] | (u[o + 1] << 8),
    u16be: (u, o) => (u[o] << 8) | u[o + 1],
    u24le: (u, o) => u[o] | (u[o + 1] << 8) | (u[o + 2] << 16),
    u32le: (u, o) => (u[o] | (u[o + 1] << 8) | (u[o + 2] << 16)) + u[o + 3] * 16777216,
    u32be: (u, o) => u[o] * 16777216 + ((u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3])
  };
  const SIZE = { u8: 1, u16le: 2, u16be: 2, u24le: 3, u32le: 4, u32be: 4, asc: 9 };
  const PREF = { u16le: 0, u16be: 1, u32le: 2, u24le: 3, u32be: 4, u8: 5, asc: 0 };
  J.DEC = DEC;
  const NICE = [0.001, 0.01, 0.1, 1, 10, 100, 1000];
  /* pacchetti di testo: si usano i numeri scritti in chiaro, nell'ordine in cui compaiono */
  const isText = u8 => {
    if (u8.length < 3) return false;
    let p = 0, dig = 0; for (const b of u8) { if ((b >= 32 && b < 127) || b === 9 || b === 10 || b === 13 || b === 0) p++; if (b >= 48 && b < 58) dig++; }
    return dig > 0 && p === u8.length;
  };
  const textNums = u8 => (String.fromCharCode(...u8).match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.')));
  J.isText = isText;
  /* [posizione, formato, valore, tipo, lunghezza]; tipo −1 = testo, −2 = pacchetto senza byte di tipo fisso */
  function* fields(u8) {
    if (isText(u8)) { const n = textNums(u8); for (let i = 0; i < n.length; i++) yield [i, 'asc', n[i], -1, 0]; return; }
    for (const d in DEC) for (let o = 0; o + SIZE[d] <= u8.length; o++) {
      const v = DEC[d](u8, o);
      if (o >= 1) yield [o, d, v, u8[0], u8.length];
      yield [o, d, v, -2, u8.length];
    }
  }
  /* windows: [{ ref: {tf?: ms, h?: cm, tc?: ms}, pkts: [Uint8Array] }] */
  J.learn = (windows) => {
    const W = windows.filter(w => w.pkts.length && w.ref);
    if (W.length < 2) return { ok: false, why: 'servono almeno 2 salti con pacchetti ricevuti' };
    const target = (w, kind) => {
      if (kind === 'tf') return U.isNum(w.ref.tf) ? w.ref.tf : U.isNum(w.ref.h) ? J.tfFromH(w.ref.h / 100) * 1000 : NaN;
      if (kind === 'h') return U.isNum(w.ref.h) ? w.ref.h : U.isNum(w.ref.tf) ? J.hFromTf(w.ref.tf / 1000) * 100 : NaN;
      if (kind === 'tc') return w.ref.tc;
      return NaN;
    };
    const res = {};
    for (const kind of ['tf', 'h', 'tc']) {
      const tg = W.map(w => target(w, kind));
      if (tg.some(x => !U.isNum(x) || x <= 0)) continue;
      const vals = W.map(w => { const m = new Map(); for (const u of w.pkts) for (const [o, d, v, ty, ln] of fields(u)) { const key = ty + '|' + ln + '|' + o + '|' + d; if (!m.has(key)) m.set(key, []); m.get(key).push(v); } return m; });
      const cands = [];
      for (const [key, v1] of vals[0]) {
        const asc = key.endsWith('|asc');
        for (const v of new Set(v1)) {
          if (!(v >= (asc ? 0.05 : 10))) continue; /* sotto 10 unità la risoluzione è peggiore del 5% */
          const s = v / tg[0];
          let err = 0, ok = true; const got = [v];
          for (let k = 1; k < W.length; k++) {
            const vk = vals[k].get(key); if (!vk) { ok = false; break; }
            let bestE = Infinity, bx = NaN; for (const x of vk) { const e = Math.abs(x / s - tg[k]) / tg[k]; if (e < bestE) { bestE = e; bx = x; } }
            const tol = asc ? 0.04 : 0.03 + 0.5 / Math.max(bx, 15); /* arrotondamento del sensore */
            if (bestE > tol) { ok = false; break; }
            err += bestE; got.push(bx);
          }
          if (!ok) continue;
          /* il campo deve variare quanto i salti: un byte costante non è una misura */
          const spread = s * (Math.max(...tg) - Math.min(...tg)), rng = Math.max(...got) - Math.min(...got);
          if (rng < 0.4 * spread) continue;
          const niceS = NICE.reduce((b, x) => Math.abs(Math.log(s / x)) < Math.abs(Math.log(s / b)) ? x : b, 1);
          const off = Math.abs(Math.log(s / niceS));
          const [type, len, o, d] = key.split('|');
          cands.push({ kind, type: +type, len: +len, o: +o, d, scale: off < 0.05 ? niceS : s, err: err / (W.length - 1), nice: off < 0.05 });
        }
      }
      cands.sort((a, b) => (b.nice - a.nice) || (a.err - b.err > 0.004 ? 1 : b.err - a.err > 0.004 ? -1 : 0) || (a.type === -2) - (b.type === -2) || PREF[a.d] - PREF[b.d] || a.o - b.o);
      const seen = new Set();
      res[kind] = cands.filter(c => { const k = c.type + '|' + c.o + '|' + c.d; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 6);
    }
    const T0 = res.tf && res.tf[0], H0 = res.h && res.h[0];
    const main = T0 && T0.nice ? T0 : H0 && H0.nice ? H0 : T0 || H0;
    if (!main) return { ok: false, why: 'nessun campo dei pacchetti riproduce i valori inseriti', res };
    const map = { type: main.type, len: main.len, main: { o: main.o, d: main.d, scale: main.scale, kind: main.kind } };
    const tc = res.tc && res.tc.find(c => c.type === main.type && c.o !== main.o);
    if (tc) map.tc = { o: tc.o, d: tc.d, scale: tc.scale, kind: 'tc' };
    return { ok: true, map, res };
  };
  /* ricerca senza valori di riferimento: campi che variano tra un evento e l'altro con valori da tempo di volo plausibili */
  J.autoCandidates = (events) => {
    if (events.length < 3) return [];
    const byKey = new Map();
    events.forEach((ev, ei) => { for (const u of ev) for (const [o, d, v, ty, ln] of fields(u)) { const key = ty + '|' + ln + '|' + o + '|' + d; if (!byKey.has(key)) byKey.set(key, events.map(() => [])); byKey.get(key)[ei].push(v); } });
    const out = [];
    for (const [key, per] of byKey) {
      if (per.some(a => !a.length)) continue;
      const vs = per.map(a => a[a.length - 1]);
      for (const [scale, kind, lo, hi] of [[1, 'tf', 180, 950], [10, 'tf', 180, 950], [1000, 'tf', 180, 950], [1, 'h', 4, 90], [10, 'h', 4, 90]]) {
        const x = vs.map(v => v / scale);
        if (x.every(t => t >= lo && t <= hi) && S.sd(x) > (kind === 'tf' ? 4 : 0.4) && S.cv(x) < 0.35) {
          const [type, len, o, d] = key.split('|');
          out.push({ type: +type, len: +len, o: +o, d, scale, kind, vals: x });
        }
      }
    }
    return out.sort((a, b) => SIZE[b.d] - SIZE[a.d]).slice(0, 8);
  };
  /* ---------- GT01: formato noto ----------
     Visto su un VBTJUMP-0299: a ogni salto un pacchetto da 5 byte, 10 AA AA BB BB, con due numeri a 16 bit (u16 LE). Uno descrive il salto,
     l'altro è il contatto in ms; dai soli pacchetti non si capisce quale dei due sia, né se il salto è scritto come tempo di volo o come altezza.
     Lo dice il confronto con il display, chiesto una volta. Fino ad allora vale la lettura più plausibile. */
  J.gt01 = u8 => u8.length === 5 && u8[0] === 0x10 ? [u8[1] | u8[2] << 8, u8[3] | u8[4] << 8] : null;
  const gtBytes = q => Uint8Array.of(0x10, q[0] & 255, q[0] >> 8, q[1] & 255, q[1] >> 8);
  /* letture possibili: posizione del salto, unità per metro (0 = volo in ms), nome, peso di partenza (ln) */
  J.GT = { fc: [0, 0, 'volo e contatto', 0], cf: [1, 0, 'contatto e volo', -1], hc: [0, 1e4, 'altezza e contatto', -1.7], ch: [1, 1e4, 'contatto e altezza', -2.6], mc: [0, 1e3, 'altezza in mm e contatto', -2], cm: [1, 1e3, 'contatto e altezza in mm', -2.6] };
  /* ord: una delle letture, oppure un formato appreso */
  J.gtRead = (q, ord) => { if (ord.main) return J.decodeMat(gtBytes(q), ord); const [i, k] = J.GT[ord], tf = k ? J.tfFromH(q[i] / k) : q[i] / 1000; return tf >= 0.08 && tf <= 1.5 ? { tf, tc: q[1 - i] / 1000 } : null; };
  /* Il tappeto manda i due tempi, non l'altezza: in un'esportazione vera di FightTech (211 salti) l'altezza è sempre 9,8·t²/8 troncata al decimo,
     più 6 cm nella colonna totale, quindi il dato di partenza è il volo in ms. Resta da capire solo quale dei due numeri è il volo */
  J.GTT = ['fc', 'cf'];
  /* voli abituali dell'atleta, in ms: mediana ± 18% (in altezza da −33% a +39%); null con meno di sei salti */
  J.flights = tfs => { if (tfs.length < 6) return null; const m = S.median(tfs) * 1000; return [0.82 * m, 1.18 * m]; };
  /* quale dei due numeri sembra un volo dell'atleta? null se nessuno o tutti e due */
  J.gtVote = (q, rg) => { const a = q[0] >= rg[0] && q[0] <= rg[1], b = q[1] >= rg[0] && q[1] <= rg[1]; return a === b ? null : a ? 'fc' : 'cf'; };
  /* deciso quando una lettura è avanti di due salti */
  J.gtWin = v => { const d = v ? (v.fc || 0) - (v.cf || 0) : 0; return d >= 2 ? 'fc' : d <= -2 ? 'cf' : null; };
  /* ln della verosimiglianza di una lettura: volo umano intorno a 480 ± 130 ms, oppure (15%) qualcuno sceso e risalito dopo almeno mezzo secondo; contatto da 50 ms in su, ogni ordine di grandezza uguale */
  J.gtLike = (q, ord) => {
    const [i, k] = J.GT[ord], v = Math.max(1, q[i]), c = Math.max(1, q[1 - i]), t = k ? J.tfFromH(v / k) * 1000 : v;
    return Math.log((0.85 * Math.exp(-((t - 480) ** 2) / 33800) / 326 + (t > 500 ? 0.15 / (4.8 * t) : 1e-5)) * (k ? t / (2 * v) : 1)) - Math.log(7.2 * c) - (c < 50 ? 4 : 0);
  };
  /* ev.p: plausibilità, media sugli ultimi salti e non somma, perché quelli della stessa persona si somigliano e tanti saltelli bassi non provano più di uno.
     ev.s: intervalli. dt = ms dal pacchetto precedente; chi resta sul tappeto fa contatto + volo proprio in quel tempo, quindi con la lettura giusta la somma torna */
  J.gtLearn = (ev, q, dt) => {
    const e = ev || { n: 0, p: {}, s: {} }, n = Math.min(8, e.n + 1), K = Object.keys(J.GT), L = K.map(o => J.gtLike(q, o)), top = Math.max(...L), out = { n, p: {}, s: {} };
    K.forEach((o, i) => {
      const was = e.p[o] || 0, r = dt > 0 && J.gtRead(q, o);
      out.p[o] = +(was + (Math.max(L[i] - top, -14) - was) / n).toFixed(2); out.s[o] = Math.min(15, (e.s[o] || 0) + (r && Math.abs((r.tf + r.tc) * 1000 - dt) < 80 ? 3 : 0));
    });
    return out;
  };
  /* letture ancora possibili, la più plausibile per prima */
  J.gtRank = (ev, cand) => { const w = o => J.GT[o][3] + (ev ? (ev.p[o] || 0) + (ev.s[o] || 0) : 0); return (cand || Object.keys(J.GT)).slice().sort((a, b) => w(b) - w(a)); };
  /* altezze possibili di un pacchetto, in cm, nell'ordine dato; quelle che sul display si leggerebbero uguali stanno insieme */
  J.gtPicks = (q, rank) => {
    const out = [];
    for (const o of rank) { const r = J.gtRead(q, o); if (!r) continue; const h = J.hFromTf(r.tf) * 100, tw = out.find(p => Math.abs(p.h - h) < 0.15); if (tw) tw.o.push(o); else out.push({ o: [o], h, tf: r.tf * 1000 }); }
    return out;
  };
  /* letture rimaste dopo aver toccato l'altezza p: se il display segna solo i centimetri interi, 32,8 e 33,4 si leggono uguali e restano in dubbio */
  const twins = (a, b) => Math.round(a) === Math.round(b) || Math.floor(a) === Math.floor(b);
  J.gtLeft = (P, p) => p.o.concat(...P.filter(x => x !== p && twins(x.h, p.h)).map(x => x.o));
  /* un formato appreso dai valori scritti che coincide con una delle letture: si usa quella, che conosce anche il contatto */
  J.gtFromMap = m => {
    if (!m || m.type !== 0x10 || m.len !== 5 || m.main.d !== 'u16le') return null;
    const k = m.main.kind === 'tf' ? (m.main.scale === 1 ? 0 : -1) : m.main.scale * 100;
    return Object.keys(J.GT).find(o => J.GT[o][0] * 2 + 1 === m.main.o && J.GT[o][1] === k) || null;
  };
  /* vale la pena chiedere? solo se ci sono almeno due altezze che si distinguono */
  J.gtSplit = P => P.some(p => !twins(p.h, P[0].h));
  /* il contatto conta solo dove si rimbalza: prima di un CMJ è il tempo passato fermi sul tappeto */
  J.gtContact = (test, tc) => ((J.TESTS[test] || {}).tc && tc > 0.05 && tc <= 1.2 ? tc : undefined);

  /* decodifica un pacchetto con il formato appreso */
  J.decodeMat = (u8, map) => {
    if (!map) return null;
    let rd;
    if (map.type === -1) {
      if (!isText(u8)) return null;
      const n = textNums(u8); rd = f => f && f.o < n.length ? n[f.o] / f.scale : NaN;
    } else {
      if ((map.type >= 0 && u8[0] !== map.type) || (map.len && u8.length !== map.len)) return null;
      rd = f => { if (!f || f.o + SIZE[f.d] > u8.length) return NaN; return DEC[f.d](u8, f.o) / f.scale; };
    }
    const m = rd(map.main);
    if (!U.isNum(m) || m <= 0) return null;
    const out = {};
    if (map.main.kind === 'tf') out.tf = m / 1000; else out.tf = J.tfFromH(m / 100);
    if (map.tc) { const tc = rd(map.tc); if (U.isNum(tc) && tc > 0) out.tc = tc / 1000; }
    if (!(out.tf > 0.08 && out.tf < 1.5)) return null;
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
