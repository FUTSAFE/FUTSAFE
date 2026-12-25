/* PalmLab · correzioni a mano di una seduta salvata: ripetizioni contate per errore o non viste dall'encoder, serie spezzate, unite, mancanti.
   Si lavora su una copia completa della seduta (numeri e curve). La versione registrata resta in archivio (io.js) e si può ripristinare. */
(function (G) {
  'use strict';
  const PL = G.PL, { U } = PL, X = PL.Fix = {};
  /* ripetizione aggiunta a mano: senza velocità conta solo nel numero e nel volume */
  X.rep = v => v > 0 ? { man: true, mv: v, mpv: v } : { man: true };
  /* ripetizioni da 1 in poi; la chiusura automatica segue la ripetizione che l'ha fatta scattare e sparisce con lei; le parziali si ricalcolano */
  const tidy = (set, pct) => {
    const at = new Map(); set.reps.forEach((r, k) => { if (r.i != null) at.set(r.i, k + 1); r.i = k + 1; });
    const c = set.closed;
    if (c) { if (at.has(c.rep)) set.closed = Object.assign({}, c, { rep: at.get(c.rep), reps: (c.reps || []).filter(i => at.has(i)).map(i => at.get(i)) }); else open(set); }
    PL.markPartials(set, pct); return set;
  };
  const open = set => { delete set.closed; for (const r of set.reps) delete r.after; };
  /* serie da 1 in poi, con le ore in ordine: quelle aggiunte o divise a mano possono non averne una vera */
  X.renum = s => { let t = 0; s.sets.forEach((x, i) => { x.n = i + 1; if (x.startedAt < t) x.startedAt = t; else if (x.startedAt > t) t = x.startedAt; }); return s; };
  /* off: numeri delle ripetizioni da togliere; add: velocità di quelle da aggiungere (0 o vuoto se non si sa); at: 'start' o 'end' */
  X.reps = (set, { off = [], add = [], at = 'end' }, pct = 0.85) => {
    const out = new Set(off), keep = set.reps.filter(r => !out.has(r.i)), more = add.map(X.rep);
    set.reps = at === 'start' ? more.concat(keep) : keep.concat(more); return tidy(set, pct);
  };
  /* quando è cominciata una ripetizione: solo se l'ora registrata è credibile */
  const time = r => r && r.t > 1e12 ? Math.round(r.t - (r.dur > 0 ? r.dur * 1000 : 0)) : NaN;
  /* la serie nuova comincia dalla ripetizione from. L'RPE resta all'ultima, quella con cui si è finito */
  X.split = (s, set, from, pct = 0.85) => {
    const k = set.reps.findIndex(r => r.i === from); if (k < 1) return null;
    const b = Object.assign({}, set, { id: U.uid(), reps: set.reps.slice(k) }), t = time(b.reps[0]); delete b.ftKey; delete b.go; delete set.rpe;
    const c = set.closed, inB = c && b.reps.some(r => r.i === c.rep); set.reps = set.reps.slice(0, k);
    if (c) open(inB ? set : b); b.startedAt = t > (set.startedAt || 0) ? t : set.startedAt || s.startedAt;
    tidy(set, pct); tidy(b, pct); s.sets.splice(s.sets.indexOf(set) + 1, 0, b); X.renum(s); return b;
  };
  /* aggiunge b in coda ad a, che tiene esercizio, carico e atleta */
  X.join = (s, a, b, pct = 0.85) => {
    open(a); open(b); a.reps = a.reps.concat(b.reps.map(r => { r.i = null; return r; })); if (b.rpe) a.rpe = b.rpe;
    X.drop(s, b); return tidy(a, pct);
  };
  /* le serie di FightTech tolte si ricordano: reimportando lo stesso file non tornano */
  X.drop = (s, set) => { s.sets = s.sets.filter(x => x !== set); if (set.ftKey) s.ftGone = (s.ftGone || []).concat(set.ftKey); return X.renum(s); };
  /* serie nuova dopo le prime k; x: { athleteId, exerciseId, load, bodyMass, bwPct, vs: una voce per ripetizione } */
  X.add = (s, x, k, pct = 0.85) => {
    const prev = s.sets[k - 1], next = s.sets[k], { vs, ...q } = x, t = prev ? (prev.startedAt || s.startedAt) + 1000 : s.startedAt;
    const set = Object.assign({ id: U.uid(), man: true, startedAt: next && next.startedAt > 0 ? Math.min(t, next.startedAt) : t }, q, { reps: vs.map(X.rep) });
    tidy(set, pct); s.sets.splice(k, 0, set); X.renum(s); return set;
  };
})(typeof window !== 'undefined' ? window : globalThis);
