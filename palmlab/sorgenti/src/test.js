/* PalmLab · valutazioni con l'encoder: test incrementale, due carichi, ripetizioni con calo, destra e sinistra. Solo calcoli. */
(function (G) {
  'use strict';
  const PL = G.PL, { S, U } = PL, T = PL.T = {};

  /* ogni serie di una valutazione porta vt: { k: tipo, id: valutazione, side: 'L' | 'R' } */
  T.KINDS = {
    inc: { name: 'Test incrementale', short: 'Incrementale', what: 'Carichi crescenti fino a circa il 90% dell’1RM: profilo carico-velocità, 1RM stimato, potenza.' },
    two: { name: 'Due carichi', short: 'Due carichi', what: 'Un carico leggero e uno pesante: lo stesso profilo in cinque minuti, per controllarlo spesso.' },
    rep: { name: 'Ripetizioni con calo', short: 'Con calo', what: 'Una serie a carico fisso, ogni ripetizione alla massima velocità: quante ne reggi prima di perdere il 10, 20 e 30%.' },
    lr: { name: 'Destra e sinistra', short: 'Dx e sx', what: 'Esercizi a un braccio o a una gamba, stesso carico, un lato alla volta: differenza tra i lati e se supera la variabilità delle tue serie.' }
  };

  /* velocità a cui cambia il numero di ripetizioni per carico, in m/s. Squat: 1,15 e 0,70 (Sánchez-Medina et al., 2017). Dove c'è un'equazione generale: quelle del 60 e
     dell'85% dell'1RM, i confini usati di solito tra 3, 2 e 1 ripetizione. Negli altri esercizi valori intermedi */
  T.cuts = (ex, met = 'mpv') => { if (ex && ex.eq && ex.eq !== 'squat') { const c = [60, 85].map(p => PL.eqVel(ex.eq, met, p)); if (c.every(U.isNum)) return c; } return ex && ex.eq === 'squat' ? [1.15, 0.70] : [1.0, 0.60]; };
  T.repsFor = (v, ex, met) => { const [a, b] = T.cuts(ex, met); return v > a ? 3 : v >= b ? 2 : 1; };
  T.restFor = (v, ex, met) => (v < T.cuts(ex, met)[1] ? 300 : 180);

  /* un punto per carico: la ripetizione più veloce, nella misura scelta */
  T.points = (sets, metric) => {
    const by = new Map();
    for (const s of sets) { if (!(s.load >= 0)) continue; for (const r of PL.validReps(s, true)) { const v = r[metric]; if (!(v > 0)) continue; const q = by.get(s.load); if (!q) by.set(s.load, { load: s.load, v, n: 1, set: s, rep: r }); else { q.n++; if (v > q.v) Object.assign(q, { v, set: s, rep: r }); } } }
    return [...by.values()].sort((a, b) => a.load - b.load);
  };

  /* variabili della retta carico-velocità (Pérez-Castilla et al., 2023): L0 carico a velocità zero, v0 velocità a carico zero, Aline = L0 · v0 / 2, l'area sotto la retta.
     mvt: velocità dell'1RM; m: massa del corpo spostata insieme al carico, per la potenza. Errori standard con la stessa dispersione usata per l'1RM (PL.see2): con pochi
     carichi quella osservata è instabile e si media con quella tipica, 0,03 m/s. L'errore dell'1RM comprende anche quanto cambia la velocità all'1RM tra le persone */
  T.vars = (pts, o = {}) => {
    const f = pts.length > 1 ? S.linfit(pts.map(p => [p.load, p.v])) : null; if (!f || !(f.b < 0)) return { ok: false, n: pts.length };
    const a = f.a, b = f.b, out = { ok: true, n: pts.length, fit: f, r2: f.r2, v0: a, L0: -a / b, A: -a * a / (2 * b), lo: pts[0], hi: pts[pts.length - 1], span: pts[0].v - pts[pts.length - 1].v };
    const mv = o.mvt > 0 ? o.mvt : 0, m = o.m || 0; if (mv) out.rm = (mv - a) / b;
    /* potenza media: massa · g · velocità; massima dove si annulla la derivata */
    const Lp = -(a + b * m) / (2 * b), P = L => (L + m) * PL.g * (a + b * L); if (Lp > 0) { out.Lp = Lp; out.P = P(Lp); } else { out.Lp = 0; out.P = P(0); }
    const s2 = PL.see2(f), vb = s2 / f.sxx, va = s2 * (1 / f.n + f.xb ** 2 / f.sxx), c = -f.xb * vb, se = (x, y) => Math.sqrt(Math.max(0, x * x * va + y * y * vb + 2 * x * y * c));
    out.seV = Math.sqrt(va); out.seL = se(-1 / b, a / (b * b)); out.seA = se(-a / b, a * a / (2 * b * b)); if (mv) out.seR = PL.rmSe(f, 1 / f.n + (out.rm - f.xb) ** 2 / f.sxx);
    return out;
  };

  /* ---------- test incrementale: che cosa fare adesso ----------
     o: { ex, metric, mvt, step: scatto dei dischi, rm: 1RM atteso se noto, bar: carico di partenza }. Con meno di due carichi si sale a scatti fissi; poi la retta dice di
     quanto aumentare perché la velocità scenda di circa 0,15 m/s. Si chiude quando la velocità è a 0,15 m/s da quella dell'1RM con almeno cinque carichi (quattro se
     il salto di velocità coperto è già ampio): più in là la stima migliora poco e la fatica cresce. redo: carico lontano dalla retta, da ripetere */
  T.STEP_V = 0.15; T.END = 0.15; T.LAST = 0.12;
  T.next = (pts, o) => {
    const st = o.step > 0 ? o.step : 2.5, rnd = x => Math.max(0, Math.round(x / st) * st), mvt = o.mvt > 0 ? o.mvt : 0.3, last = pts[pts.length - 1];
    if (!last) { const L = o.rm > 0 ? rnd(0.35 * o.rm) : rnd(o.bar > 0 ? o.bar : 20); return { load: L, reps: 3, rest: 0, v: NaN, why: o.rm > 0 ? 'circa il 35% del tuo 1RM' : 'bilanciere scarico' }; }
    const f = pts.length > 1 ? S.linfit(pts.map(p => [p.load, p.v])) : null, line = f && f.b < 0 ? f : null, rest = T.restFor(last.v, o.ex, o.metric);
    if (line && pts.length >= 4) { const w = pts.reduce((a, p) => Math.abs(p.v - f.at(p.load)) > Math.abs(a.v - f.at(a.load)) ? p : a), oth = pts.filter(p => p !== w), g2 = S.linfit(oth.map(p => [p.load, p.v])); if (g2 && w.v - g2.at(w.load) < -0.08 && w.n < 6) return { load: w.load, reps: T.repsFor(g2.at(w.load), o.ex, o.metric), rest, v: g2.at(w.load), redo: true, why: 'più lento di quanto dicono gli altri carichi' }; }
    const end = last.v <= mvt + T.END && (pts.length >= 5 || (pts.length >= 4 && pts[0].v - last.v >= 0.5) || last.v <= mvt + 0.05);
    let d; if (line) d = U.clamp((last.v - Math.max(last.v - T.STEP_V, Math.min(last.v, mvt + T.LAST))) / -line.b, st, Math.max(st, 30)); /* vicino alla fine il passo si accorcia: l'ultimo carico cade intorno al 90% */ else { const [a, b] = T.cuts(o.ex, o.metric); d = last.v > a ? 20 : last.v >= b ? 10 : 5; if (o.ex && o.ex.eq === 'bench') d /= 2; }
    let L = rnd(last.load + d); if (L <= last.load) L = last.load + st; let v = line ? line.at(L) : NaN;
    /* mai oltre il 97% dell'1RM stimato: il test è submassimale */
    if (line) { const cap = (mvt + 0.03 - line.a) / line.b; if (L > cap) { L = Math.max(last.load + st, Math.floor(cap / st) * st); v = line.at(L); } }
    return { load: L, reps: T.repsFor(U.isNum(v) ? v : last.v - 0.15, o.ex, o.metric), rest, v, end, why: '' };
  };
  /* due carichi: circa 40% e 88% dell'1RM */
  T.pair = (rm, st = 2.5) => rm > 0 ? [0.4, 0.88].map(k => Math.round(rm * k / st) * st) : null;

  /* qualità del profilo, in parole: [ok | info | warn, che cosa, perché] */
  T.quality = (v, k) => {
    const d = U.n(v.span, 2); if (!v.ok) return ['info', 'Servono almeno due carichi', 'La velocità deve scendere quando il peso aumenta.'];
    if (v.span < 0.3) return ['warn', 'Carichi troppo vicini', `Tra il più leggero e il più pesante ci sono ${d} m/s: servono almeno 0,30, meglio 0,50.`];
    if (v.n === 2) return v.span >= 0.5 ? ['ok', 'Due carichi ben distanti', 'Con due punti l’errore indicato è quello tipico di un profilo, non misurato sui tuoi dati.'] : ['info', 'Due carichi un po’ vicini', `Tra i due ci sono ${d} m/s: con almeno 0,50 la stima è più solida.`];
    if (v.n < 4) return ['info', 'Tre carichi', 'La retta è ancora fragile: aggiungine almeno uno.'];
    return v.r2 >= 0.97 ? ['ok', `Retta solida: ${v.n} carichi, R² ${U.n(v.r2, 3)}`] : ['warn', `Punti sparsi, R² ${U.n(v.r2, 3)}`, 'Di solito una serie non è stata spinta al massimo: ripetila.'];
  };

  /* ---------- ripetizioni con calo di velocità ----------
     Quante ripetizioni prima di perdere il 10, 20, 30 e 40% dalla più veloce; effort index = velocità della prima × perdita % (Rodríguez-Rosell et al., 2018) */
  T.LIMS = [10, 20, 30, 40];
  T.fade = (set, metric) => {
    const rs = PL.validReps(set, true), vs = rs.map(r => r[metric]).filter(U.isNum); if (vs.length < 2) return null;
    const best = S.max(vs), k0 = vs.indexOf(best), vl = vs.map((v, i) => (i < k0 ? 0 : (1 - v / best) * 100)), at = {};
    for (const L of T.LIMS) { const i = vl.findIndex(x => x >= L); at[L] = i < 0 ? null : i; }
    const pw = rs.map(r => PL.repPower(r, set)), end = vl[vl.length - 1];
    return { n: vs.length, best, first: vs[0], last: vs[vs.length - 1], vl: end, worst: S.max(vl), at, over90: vs.filter(v => v >= 0.9 * best).length, ei: vs[0] * S.max(vl), mean: S.mean(vs), mp: S.mean(pw.map(p => p.mp)), work: S.sum(pw.map(p => p.w).filter(U.isNum)) / 1000, load: set.load };
  };

  /* ---------- destra e sinistra ----------
     Per ogni serie la ripetizione più veloce; si confronta il carico con più serie su tutti e due i lati, gli altri servono a stimare la variabilità */
  T.sides = (sets, metric) => {
    const q = sets.filter(s => s.vt && s.vt.side).map(s => { const v = S.max(PL.validReps(s, true).map(r => r[metric]).filter(U.isNum)); return { side: s.vt.side, load: s.load, v }; }).filter(x => x.v > 0), by = new Map();
    for (const x of q) { if (!by.has(x.load)) by.set(x.load, []); by.get(x.load).push(x); }
    const both = [...by].filter(([, l]) => l.some(x => x.side === 'L') && l.some(x => x.side === 'R')).sort((a, b) => Math.min(...['L', 'R'].map(s => b[1].filter(x => x.side === s).length)) - Math.min(...['L', 'R'].map(s => a[1].filter(x => x.side === s).length)) || b[0] - a[0]);
    if (!both.length) return null; const [load, l] = both[0]; return Object.assign(PL.J.asym(l, x => x.v, [...by].filter(([k]) => k !== load).map(e => e[1])), { load });
  };
})(typeof window !== 'undefined' ? window : globalThis);
