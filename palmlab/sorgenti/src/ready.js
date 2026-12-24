/* PalmLab · readiness: miglior CMJ, miglior SJ e prima ripetizione di squat di oggi contro lo storico dello stesso atleta.
   Basta uno dei tre, con almeno una seduta precedente confrontabile: l'indice unisce quelli che ci sono e la vista dice quali.
   Con poco storico lo scarto è più incerto e pesa meno (vedi R.base).

   Un valore per indicatore e per giorno:
     salti   il migliore della giornata, senza carico, stesso strumento. Vale la prima mezz'ora di test:
             i salti rifatti dopo l'allenamento ne misurano la fatica, non lo stato di partenza
     squat   velocità della prima ripetizione a ogni carico della salita (la prima serie a ciascun carico, finché il carico cresce):
             le serie dopo risentono della fatica della seduta, non dello stato con cui si arriva.
             Si confronta con le sedute precedenti agli stessi carichi; se un carico manca, si ricava dai carichi vicini
             della stessa seduta e, all'esterno, dalla pendenza carico-velocità dell'atleta.
             Solo sedute con ROM simile (± 25 mm): a parità di carico, 50 mm di corsa in meno valgono circa 0,12 m/s in più. Se non ce ne sono
             si usa la ROM più vicina, fino a 100 mm, con un errore che cresce con la differenza.
   Confronto: scarto dalla media delle ultime N sedute, in deviazioni standard della variabilità da una seduta all'altra.
   Quella dell'atleta si stima dallo storico; finché è corto pesa anche quella degli studi (vale come 4 sedute):
     3,5% per i salti (tra una settimana e l'altra 2,7% con le fotocellule: Glatthorn et al., 2011)
     0,04 m/s per la prima ripetizione (errore tra sedute 0,03–0,06 m/s in squat e stacco: Grgic et al., 2020)
   Indice: scarti sommati tenendo conto che gli indicatori si somigliano (correlazione 0,5), letti sulla curva normale:
   50 = giornata tipica, 16 = una deviazione standard sotto. */
(function (G) {
  'use strict';
  const PL = G.PL, { U, S, J } = PL, DAY = 864e5;
  const R = PL.R = { MIN: 1, MINL: 1, FEW: 3, WIN: 90 * DAY, KEEP: 20, NU: 4, RHO: 0.5, SJ: 0.035, SV: 0.04, TJ: 18e5, TL: 54e5,
    /* mm di ROM: simile, massima differenza; m/s di errore per ogni mm. Il carico massimo cambia dello 0,19% al mm (Martínez-Cava et al., 2019) e
       nell'equazione dello squat un punto di %1RM vale circa 0,017 m/s: intorno all'80% fanno 0,0025 m/s al mm */
    ROM: 25, ROMX: 100, SR: 0.0025 };

  R.kind = ex => {
    const n = (ex && ex.name || '').toLowerCase();
    if (!ex || /jump|salt|split|bulgar|affond|lunge|pistol/.test(n)) return null;
    if (ex.eq === 'squat' || /squat|accosciat/.test(n)) return 'squat';
    if (ex.eq === 'dead' || ex.eq === 'trap' || /stacc|deadlift|trap ?bar|hex|esagonal/.test(n)) return 'dead';
    return null;
  };

  /* ---------- dalle sedute ai giorni ---------- */
  const jumps = s => {
    const out = {};
    for (const j of s.jumps || []) {
      if (j.excl || j.load > 0 || (j.test !== 'CMJ' && j.test !== 'SJ')) continue;
      const h = U.isNum(j.tf) ? J.hFromTf(j.tf) : j.h; if (!(h > 0)) continue;
      const g = j.src === 'encoder' ? 'enc' : 'mat', t = out[j.test] = out[j.test] || {}; (t[g] = t[g] || []).push([h, j.t || s.startedAt]);
    }
    return out;
  };
  /* di ogni serie le prime tre ripetizioni valide: la prima può essere il bilanciere tolto dal rack, e si riconosce dalla ROM.
     Se la prima manca (aggiunta a mano, senza velocità) la serie non dà una prima ripetizione, ma il suo carico conta come già fatto */
  const firsts = (s, metric) => (s.sets || []).filter(x => x.load > 0).map(x => {
    const v = PL.validReps(x, true).filter(r => U.isNum(r[metric]) && r[metric] > 0), lost = !!x.reps[0] && PL.unseen(x.reps[0]);
    return { lost, nv: v.length, ex: x.exerciseId, ath: x.athleteId, load: x.load, t: x.startedAt || s.startedAt, rom: S.median(v.map(r => r.rom).filter(U.isNum)), c: lost ? [] : v.slice(0, 3).map(r => [r[metric], r.rom]) };
  }).filter(x => x.lost || x.c.length);

  /* o: { ath, ex: [{ id, eq }], metric, off: compensazione in m }. Giorni in ordine di tempo:
     { k, t, CMJ: { mat: { x, n }, enc }, SJ, ex: { id: [{ load, v }] }, imp } */
  R.days = (sessions, o) => {
    const by = new Map(), roms = {}, ids = new Set(o.ex.map(e => e.id));
    for (const s of [...sessions].sort((a, b) => a.startedAt - b.startedAt)) {
      const jump = s.type === 'jump'; if (jump && s.athleteId !== o.ath) continue;
      const got = jump ? PL.cached(s, 'rd', () => jumps(s)) : PL.cached(s, 'rd|' + o.metric, () => firsts(s, o.metric)).filter(x => x.ath === o.ath && ids.has(x.ex));
      if (jump ? !Object.keys(got).length : !got.length) continue;
      const k = U.dayKey(s.startedAt); let d = by.get(k); if (!d) by.set(k, d = { k, t: s.startedAt, h: {}, sets: {}, imp: true });
      d.t = Math.max(d.t, s.startedAt);
      if (jump) for (const t in got) for (const g in got[t]) { const q = d.h[t] = d.h[t] || {}; q[g] = (q[g] || []).concat(got[t][g]); }
      else { if (s.source !== 'fighttech') d.imp = false; for (const x of got) { (d.sets[x.ex] = d.sets[x.ex] || []).push(x); if (x.rom > 0) (roms[x.ex] = roms[x.ex] || []).push(x.rom); } }
    }
    const rom = {}; for (const id in roms) rom[id] = S.median(roms[id]);
    return [...by.values()].sort((a, b) => a.t - b.t).map(d => {
      const out = { k: d.k, t: d.t, imp: d.imp, ex: {} };
      for (const t in d.h) {
        out[t] = {}; const t0 = S.min(Object.values(d.h[t]).flat().map(p => p[1]));
        for (const g in d.h[t]) { const hs = d.h[t][g].filter(p => p[1] - t0 <= R.TJ).map(p => p[0]), top = S.max(hs); if (hs.length) out[t][g] = { x: (top + (o.off || 0)) * 100, n: hs.length }; }
      }
      for (const id in d.sets) { const r = R.ramp(d.sets[id], rom[id]); if (r.length) out.ex[id] = r; }
      return out;
    });
  };
  /* salita di una giornata: la prima serie a ogni carico, finché il carico cresce, entro un'ora e mezza dalla prima */
  R.ramp = (sets, rom) => {
    let top = 0; const out = [];
    for (const s of sets) {
      if (!(s.load > top) || s.t - sets[0].t > R.TL) continue; top = s.load;
      /* vera ripetizione: ROM vicina a quella abituale o, se oggi si scende diversamente, a quella della sua serie */
      const like = (r, m) => r >= 0.8 * m && r <= 1.25 * m, c = s.c.find(([, r]) => !(rom > 0 && r > 0) || like(r, rom) || (s.nv >= 3 && like(r, s.rom))); if (c) out.push({ load: s.load, v: c[0], rom: c[1] });
    }
    return out;
  };

  /* ---------- riferimento individuale ---------- */
  /* xs: valori delle sedute precedenti, dal più vecchio; s0: variabilità degli studi; N: sedute nella media */
  R.base = (xs, s0, N = 6) => {
    if (!xs.length) return null;
    /* variabilità = quanto ogni seduta si è scostata dalla media di quelle prima: un miglioramento lento non la gonfia */
    const e = []; for (let i = 2; i < xs.length; i++) { const p = xs.slice(Math.max(0, i - N), i); e.push((xs[i] - S.mean(p)) / Math.sqrt(1 + 1 / p.length)); }
    const sd = a => Math.sqrt((R.NU * s0 * s0 + S.sum(a.map(q => q * q))) / (R.NU + a.length)), s1 = sd(e), s = sd(e.filter(q => Math.abs(q) <= 2.5 * s1));
    /* le giornate fuori scala (oltre 2,5 deviazioni standard) non spostano la media */
    let last = xs.slice(-N); if (last.length >= 4) { const md = S.median(last); last = last.filter(x => Math.abs(x - md) <= 2.5 * s); }
    return { m: S.mean(last), s, n: last.length, se: s * Math.sqrt(1 + 1 / last.length) };
  };

  const prev = (days, i, has) => { const out = []; for (let k = i - 1; k >= 0 && out.length < R.KEEP && days[i].t - days[k].t <= R.WIN; k--) if (has(days[k])) out.unshift(days[k]); return out; };
  /* altezza di oggi per un test: { id, x, n (salti), m, s, z, b (sedute di riferimento) } */
  R.jump = (days, i, test, N, off = 0) => {
    const d = days[i][test]; if (!d) return null;
    const g = Object.keys(d).sort((a, b) => d[b].n - d[a].n)[0], H = prev(days, i, q => q[test] && q[test][g]), xs = H.map(q => q[test][g].x), t = d[g];
    const out = { id: test, x: t.x, k: t.n, src: g, b: xs.length, unit: 'cm' }; if (xs.length < R.MIN) return out;
    const fl = x => x - off * 100, b = R.base(xs, R.SJ * fl(S.median(xs)), N); /* variabilità in % del volo: la compensazione è fissa e non varia */
    /* pochi salti oggi rispetto al solito: il migliore è più incerto (3% da un salto all'altro) */
    const few = Math.max(0, 1 / t.n - 1 / S.median(H.map(q => q[test][g].n))) * (0.03 * fl(b.m)) ** 2;
    return Object.assign(out, { m: b.m, s: b.s, z: (t.x - b.m) / Math.sqrt(b.se * b.se + few) });
  };

  /* pendenza carico-velocità dentro le singole sedute (m/s per kg): i progressi tra una seduta e l'altra non la falsano */
  R.slope = rs => {
    let sxx = 0, sxy = 0;
    for (const r of rs) if (r.length > 1) { const xb = S.mean(r.map(p => p.load)), yb = S.mean(r.map(p => p.v)); for (const p of r) { sxx += (p.load - xb) ** 2; sxy += (p.load - xb) * (p.v - yb); } }
    const b = sxx > 0 ? sxy / sxx : NaN; return b < 0 ? b : NaN;
  };
  /* con un carico solo in tutto lo storico: pendenza dell'equazione generale in quel punto */
  const eqSlope = (eq, metric, p) => { const pc = PL.pct1RM(eq, metric, p.v); if (!(pc > 20 && pc < 98)) return NaN; const b = (PL.eqVel(eq, metric, pc + 2) - PL.eqVel(eq, metric, pc - 2)) / (0.04 * p.load / (pc / 100)); return b < 0 ? b : NaN; };
  /* velocità di una giornata a un carico: misurata, interpolata tra due carichi o prolungata di poco (20%, almeno 10 kg) */
  R.vAt = (r, L, b, lim = 0.2) => {
    let lo = null, hi = null; for (const p of r) { if (p.load <= L + 1e-6) lo = p; if (!hi && p.load >= L - 1e-6) hi = p; }
    if (lo && hi) return hi.load - lo.load < 1e-6 ? lo.v : lo.v + (hi.v - lo.v) * (L - lo.load) / (hi.load - lo.load);
    const q = lo || hi; if (!q) return NaN; const d = L - q.load;
    return Math.abs(d) <= Math.max(10, lim * L) + 1e-6 ? q.v + b * d : NaN;
  };
  R.romOf = r => S.median(r.map(p => p.rom).filter(x => x > 0));
  /* prima ripetizione di oggi per un esercizio: x e m sono velocità medie sugli stessi carichi */
  R.lift = (days, i, ex, o) => {
    const T = days[i].ex[ex.id]; if (!T) return null;
    const rom = R.romOf(T), off = q => { const r = R.romOf(q.ex[ex.id]); return rom > 0 && r > 0 ? Math.abs(r - rom) : 0; };
    let H = prev(days, i, q => q.ex[ex.id] && off(q) <= R.ROM), dr = 0;
    if (!H.length) { const all = prev(days, i, q => q.ex[ex.id] && off(q) <= R.ROMX), m = Math.min(...all.map(off)); H = all.filter(q => off(q) <= m + R.ROM); dr = H.length ? S.mean(H.map(off)) : 0; }
    /* il calcolo della velocità di FightTech non è identico: appena ci sono abbastanza sedute di PalmLab si usano solo quelle */
    if (!days[i].imp) { const own = H.filter(q => !q.imp); if (own.length >= R.FEW) H = own; }
    const rs = H.map(q => q.ex[ex.id]), top = T[T.length - 1];
    let b = R.slope(rs); if (!U.isNum(b)) b = R.slope([T]); if (!U.isNum(b)) b = eqSlope(ex.eq, o.metric, top);
    /* se nessuna seduta ha carichi vicini si va più lontano, fino al 50%, e l'errore cresce con la distanza (15% della pendenza) */
    const look = lim => T.map(p => { const v = rs.map(r => R.vAt(r, p.load, b, lim)); return { p, v, n: v.filter(U.isNum).length, w: p.v > 1 ? 0.5 : 1 }; }).filter(c => c.n).sort((a, q) => q.n - a.n || q.p.load - a.p.load);
    let cand = look(0.2), far = 0; if (!cand.length && (cand = look(0.5)).length) far = 0.15 * Math.abs(b) * S.mean(cand.map(c => Math.min(...rs.flat().map(p => Math.abs(p.load - c.p.load)))));
    const out = { id: ex.id, x: top.v, b: cand.length ? cand[0].n : 0, unit: 'm/s', loads: [top.load], slope: b, rom, dr };
    if (out.b < R.MINL) return out;
    /* solo carichi che hanno quasi le stesse sedute alle spalle: così ogni seduta si confronta sullo stesso gruppo di carichi */
    const use = []; let on = null;
    for (const c of cand) { const k = rs.map((_, h) => (!on || on[h]) && U.isNum(c.v[h])), n = k.filter(Boolean).length; if (!on || n >= Math.max(R.MINL, 0.6 * on.filter(Boolean).length)) { on = k; use.push(c); } }
    const W = S.sum(use.map(c => c.w)), at = f => S.sum(use.map(c => c.w * f(c))) / W, xs = rs.map((_, h) => h).filter(h => on[h]).map(h => at(c => c.v[h]));
    const q = R.base(xs, R.SV, o.N), se = Math.hypot(q.se, far, R.SR * dr), x = at(c => c.p.v);
    return Object.assign(out, { x, b: xs.length, m: q.m, s: q.s, z: (x - q.m) / se, loads: use.map(c => c.p.load).sort((a, c) => a - c), kg: U.isNum(b) ? (x - q.m) / b : NaN });
  };

  /* ---------- indice ---------- */
  R.phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; };
  R.join = zs => S.sum(zs) / Math.sqrt(zs.length + zs.length * (zs.length - 1) * R.RHO);
  R.score = z => U.clamp(Math.round(R.phi(z) * 100), 1, 99);
  /* 0 bassa, 1 ridotta, 2 nella norma, 3 alta; k: ampiezza della fascia in deviazioni standard */
  R.level = (z, k = 1) => z < -2 * k ? 0 : z < -k ? 1 : z <= k ? 2 : 3;
  /* o: { ex: esercizi di squat, metric, N, k }. n: indicatori nell'indice, da 1 a 3; 0 se oggi non c'è niente di confrontabile;
     miss: che cosa non è stato misurato; few: misurati oggi ma senza una seduta precedente confrontabile */
  R.at = (days, i, o) => {
    /* più tipi di squat nello stesso giorno: quello con più sedute alle spalle */
    const sq = o.ex.map(e => R.lift(days, i, e, o)).filter(Boolean).sort((a, b) => U.isNum(b.z) - U.isNum(a.z) || b.b - a.b)[0], all = [R.jump(days, i, 'CMJ', o.N, o.off), R.jump(days, i, 'SJ', o.N, o.off), sq || null];
    const ms = all.filter(Boolean), ok = ms.filter(m => U.isNum(m.z)), full = ok.length > 0, out = { k: days[i].k, t: days[i].t, ms, n: full ? ok.length : 0, miss: ['CMJ', 'SJ', 'squat'].filter((_, j) => !all[j]), few: ms.filter(m => !U.isNum(m.z)) }; if (!full) { for (const m of ok) m.level = R.level(m.z, o.k); return out; }
    out.z = R.join(ok.map(m => m.z)); out.score = R.score(out.z); out.level = R.level(out.z, o.k); for (const m of ok) m.level = R.level(m.z, o.k);
    return out;
  };
  R.series = (days, o, from = 0) => { const out = []; for (let i = from; i < days.length; i++) out.push(R.at(days, i, o)); return out; };

  /* andamento di un indicatore con la sua fascia: [t, valore, media, deviazione standard]. Per la forza, al carico più usato */
  R.track = (days, id, o) => {
    const ex = o.ex.find(e => e.id === id); let pts, L = null, rom = null;
    if (!ex) {
      const c = {}; for (const d of days) for (const g in d[id] || {}) c[g] = (c[g] || 0) + 1; const g = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; if (!g) return null;
      pts = days.filter(d => d[id] && d[id][g]).map(d => [d.t, d[id][g].x]);
    } else {
      /* solo giornate con ROM simile: quella attorno a cui ce ne sono di più */
      let q = days.filter(d => d.ex[id]); const c = new Map(); if (!q.length) return null;
      const rs = q.map(d => R.romOf(d.ex[id])), near = m => rs.filter(r => Math.abs(r - m) <= R.ROM).length; rom = rs.filter(r => r > 0).reduce((b, r) => b == null || near(r) > near(b) ? r : b, null);
      if (rom) q = q.filter((_, i) => !(rs[i] > 0) || Math.abs(rs[i] - rom) <= R.ROM);
      for (const d of q) for (const p of d.ex[id]) c.set(p.load, (c.get(p.load) || 0) + 1);
      L = [...c].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0]; const b = R.slope(q.map(d => d.ex[id])); pts = q.map(d => [d.t, R.vAt(d.ex[id], L, b)]).filter(p => U.isNum(p[1]));
    }
    return { id, load: L, rom, pts: pts.map((p, i) => { const h = pts.slice(Math.max(0, i - R.KEEP), i).filter(q => p[0] - q[0] <= R.WIN).map(q => q[1]), b = h.length >= R.FEW ? R.base(h, ex ? R.SV : R.SJ * (S.median(h) - (o.off || 0) * 100), o.N) : null; return [p[0], p[1], b ? b.m : NaN, b ? b.s : NaN]; }) };
  };
})(typeof window !== 'undefined' ? window : globalThis);
