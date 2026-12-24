/* PalmLab · funzioni aggiuntive: curve di forza e potenza, prontezza, 1RM stimato, carico consigliato, RPE,
   profilo di potenza, distribuzione per zone, classifica. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, F = PL.F;
  const $ = (s, r = document) => r.querySelector(s), esc = U.esc, DAY = 86400000, L = A.views.live;
  const X = A.extra = {};
  const isVbt = s => (s.type || 'vbt') === 'vbt';

  /* forza, potenza e velocità istante per istante di una ripetizione (dalla curva salvata) */
  A.repFP = (r, set) => {
    if (!r || !r.curve) return null;
    const c = r.curve, m = PL.massOf(set); if (!(m > 0)) return null;
    const v = Float64Array.from(c.v, x => x / 1000), a = F.filtfilt(F.diff(v), A.set.fc || 10);
    const n = Math.round(r.dur / PL.DT), pts = [];
    for (let k = 0; k <= n && c.o + k < v.length; k++) { const i = c.o + k, f = m * (PL.g + a[i]); pts.push([k * PL.DT, f, f * v[i], v[i]]); }
    return { pts, m };
  };

  /* prontezza: migliore velocità della serie rispetto alle sedute precedenti allo stesso carico */
  A.readiness = (set, curId) => {
    const met = A.set.metric, cur = PL.setSummary(set, { metric: met }).best;
    if (!U.isNum(cur)) return null;
    const rg = X.romAt(PL.setRom(set)), base = A.memo('ready|' + [set.athleteId, set.exerciseId, set.load, met, curId, rkey(rg)].join('|'), () => {
      const prev = [];
      for (const s of A.vbtOf(set.athleteId)) {
        if (s.id === curId) continue;
        const b = S.max(s.sets.filter(x => x.athleteId === set.athleteId && x.exerciseId === set.exerciseId && x.load === set.load && x.reps.length && PL.inRom(x, rg)).map(x => PL.setSummary(x, { metric: met }).best).filter(U.isNum));
        if (U.isNum(b)) prev.push([s.startedAt, b]);
      }
      return prev.sort((p, q) => q[0] - p[0]).slice(0, 6).map(p => p[1]);
    });
    if (base.length < 2) return null;
    const mean = S.mean(base), cv = S.cv(base);
    return { d: (cur - mean) / mean, n: base.length, mean, cv, cur };
  };
  A.readyLab = (set) => {
    const r = A.readiness(set, A.live && A.live.id);
    if (!r) return '';
    const band = Math.max(0.02, U.isNum(r.cv) ? r.cv : 0.03);
    const st = r.d < -band ? 'warn' : r.d > band ? 'ok' : 'info';
    return `<span class="tag ${st}" style="font-size:19px" title="Migliore della serie contro la media delle ultime ${r.n} sedute a ${A.fmt.kg(set.load)} kg e con la stessa ROM"><i></i>${r.d >= 0 ? '+' : '−'}${U.n(Math.abs(r.d) * 100, 1)}% sul solito</span>`;
  };

  /* profilo carico-velocità recente (90 giorni + sessione in corso) */
  X.recentProfile = (exId, athId, rg) => {
    const t0 = Date.now() - 90 * DAY, ex = A.exercise(exId);
    let src = A.vbtOf(athId).filter(s => s.startedAt >= t0);
    if (A.live) src = src.concat([A.liveSess()]);
    const pts = lvOf(src, ex, athId, rg);
    return { lv: PL.lvProfile(pts, ex.mvt), pts };
  };
  const roundLoad = l => Math.round(l / (A.set.step || 2.5)) * (A.set.step || 2.5);

  /* ---------- 1RM stimato ----------
     Il calcolo è in vbt.js (PL.oneRM); qui si scelgono i dati: la seduta, i 90 giorni prima, i punti esclusi a mano. */
  const exOf = id => A.ex.find(e => e.id === id);
  const lvOf = (src, ex, athId, rg) => PL.lvPoints(src, { exerciseId: ex.id, athleteId: athId, metric: A.set.metric, off: A.set.lvOff, rom: rg });
  const setsOf = (src, exId, athId, rg) => src.flatMap(s => (s.sets || []).filter(x => x.exerciseId === exId && x.athleteId === athId && x.reps.length && PL.inRom(x, rg)));
  /* ---------- ROM ----------
     Ogni 1RM vale per una corsa del bilanciere. Le classi sono ogni 100 mm (o 50): «500 mm» = da 450 a 549.
     Per una serie o una seduta si prende invece la sua ROM ± mezzo passo, così una serie da 548 e una da 552 mm non finiscono divise */
  const half = () => (A.set.romStep === 50 ? 50 : 100) / 2, rkey = rg => rg ? rg.a + '-' + rg.b : '';
  X.romAt = r => { if (!(r > 0)) return null; const c = Math.round(r / 10) * 10; return { a: c - half(), b: c + half(), r: c }; };
  X.romClass = c => ({ a: c - half(), b: c + half(), r: c });
  /* classi presenti, dalla più lunga: { c, n: serie, med: ROM mediana } */
  X.roms = sets => {
    const m = new Map(), st = half() * 2; for (const x of sets) { const r = PL.setRom(x); if (!(r > 0)) continue; const c = Math.floor(r / st + 0.5) * st; if (!m.has(c)) m.set(c, []); m.get(c).push(r); }
    return [...m].map(([c, v]) => ({ c, n: v.length, med: S.median(v) })).sort((a, b) => b.c - a.c);
  };
  /* ROM principale di un gruppo di serie: dove ce ne sono di più */
  X.mainRom = sets => {
    const rs = sets.map(x => PL.setRom(x)).filter(r => r > 0); if (!rs.length) return null; const h = half(); let best = null;
    for (const r of new Set(rs.map(x => Math.round(x / 10) * 10))) { const q = rs.filter(x => x >= r - h && x < r + h), d = Math.abs(S.median(q) - r); if (!best || q.length > best.n || (q.length === best.n && (d < best.d || (d === best.d && r > best.r)))) best = { n: q.length, r, d }; }
    return X.romAt(best.r);
  };
  X.romTxt = rg => rg ? 'ROM ' + U.int(rg.r) + ' mm' : '';
  const before = s => { const sim = A.isDemo(s); return A.sessions.filter(q => isVbt(q) && q.id !== s.id && q.startedAt < s.startedAt && q.startedAt >= s.startedAt - 90 * DAY && A.isDemo(q) === sim); };
  /* trazioni e simili: si solleva tutto il corpo, il carico è la zavorra */
  const whole = ex => (ex.bw || 0) >= 90;
  const bodyOf = (ex, sets) => whole(ex) && sets.length ? sets[sets.length - 1].bodyMass || 0 : 0;
  /* calo di velocità nella serie: come si legge per un esercizio, e la serie più informativa di ogni seduta (D.pick in drop.js) */
  X.dropOpt = ex => ({ metric: A.set.metric, exclPartial: A.set.exclPartial, vFail: A.vFail(ex.id), eq: ex.eq || null, body: s => whole(ex) ? s.bodyMass || 0 : 0 });
  /* tutto quello da cui dipende la lettura del calo in una seduta */
  X.dropKey = (ex, athId, rg) => { const o = X.dropOpt(ex); return [ex.id, athId, o.metric, o.exclPartial, o.vFail, o.eq, whole(ex), rkey(rg)].join('|'); };
  X.drops = (ex, athId, src, rg) => {
    const o = X.dropOpt(ex); if (!(o.vFail > 0)) return []; const key = 'dp|' + X.dropKey(ex, athId, rg);
    return src.map(s => { const c = PL.cached(s, key, () => PL.D.pick(setsOf([s], ex.id, athId, rg), o)); return c && { s, t: s.startedAt, c }; }).filter(Boolean).sort((p, q) => p.t - q.t);
  };
  X.dropOne = (ex, athId, src, rg) => {
    const all = X.drops(ex, athId, src, rg), ok = all.filter(d => PL.D.good(d.c)), cs = (ok.length ? ok : all.slice(-1)).map(d => d.c); if (!cs.length) return null;
    const r = PL.D.mean(cs, 1), c = cs[cs.length - 1], B = c.q.body;
    return { kg: r.kg, se: (r.hi - r.lo) / 2, load: c.set.load, reps: c.d.n, N: c.d.N, n: cs.length, rel: (c.set.load + B) / (r.kg + B), good: ok.length > 0 };
  };
  X.floorOf = (ex, sets) => PL.D.floor(sets, X.dropOpt(ex));
  X.estimate = (ex, athId, src, prev, pts, rg) => {
    const sets = setsOf(src, ex.id, athId, rg);
    return PL.oneRM({ floor: X.floorOf(ex, sets), mvt: ex.mvt, eq: ex.eq, metric: A.set.metric, pts: pts || lvOf(src, ex, athId, rg), sets, hist: prev && prev.length ? PL.lvProfile(lvOf(prev, ex, athId, rg), ex.mvt) : null, body: bodyOf(ex, sets), drop: X.dropOne(ex, athId, src, rg) });
  };
  /* rg: ROM a cui si riferisce; se manca, quella principale della seduta. Il risultato la porta con sé */
  X.oneRM = (sess, exId, athId, rg) => {
    const ex = exOf(exId); if (!ex) return { list: [], best: null, top: null, rank: [] }; if (!rg) rg = X.mainRom(setsOf([sess], exId, athId));
    const go = () => Object.assign(X.estimate(ex, athId, [sess], before(sess), null, rg), { rg });
    return A.live && sess.id === A.live.id ? go() : A.memo('rm|' + [sess.id, exId, athId, A.set.metric, rkey(rg)].join('|'), go);
  };
  X.before = before;
  /* 1RM serie per serie, per tabelle ed esportazione: dalle ripetizioni (RPE o calo); se non basta, pendenza individuale alla stessa ROM o equazione */
  X.setRMs = (sess) => {
    const memo = new Map();
    return (set) => {
      const ex = exOf(set.exerciseId); if (!ex || !(set.load > 0) || !set.reps.length) return null;
      const rg = X.romAt(PL.setRom(set)), k = set.exerciseId + '|' + set.athleteId + '|' + rkey(rg);
      if (!memo.has(k)) memo.set(k, PL.lvProfile(lvOf(before(sess).concat([sess]), ex, set.athleteId, rg), ex.mvt));
      const one = { id: sess.id, startedAt: sess.startedAt, sets: [set] }, h = memo.get(k), ind = PL.lvGood(h, 0.8);
      const r = PL.oneRM({ mvt: ex.mvt, eq: ind ? null : ex.eq, metric: A.set.metric, pts: PL.lvPoints([one], { exerciseId: ex.id, athleteId: set.athleteId, metric: A.set.metric }), sets: [set], floor: X.floorOf(ex, [set]), hist: ind ? h : null, body: bodyOf(ex, [set]), drop: X.dropOne(ex, set.athleteId, [one]) });
      return r.best && r.best.good ? r.best : null;
    };
  };
  /* stime della stessa famiglia nelle ultime sedute (al massimo 6 in 90 giorni): il metodo cambia il livello, non si mescolano */
  const FAM = { day: 'v', slope: 'v', eq: 'eq', reps: 'r', drop: 'r', min: 'min' };
  X.usual = (sess, exId, athId, key, rg) => A.memo('usual|' + [sess.id, exId, athId, FAM[key], A.set.metric, rkey(rg)].join('|'), () => {
    const v = [];
    for (const s of before(sess).sort((a, b) => b.startedAt - a.startedAt)) {
      if (!setsOf([s], exId, athId, rg).length) continue;
      const x = X.oneRM(s, exId, athId, rg).list.find(q => FAM[q.key] === FAM[key] && q.good);
      if (x && v.push(x.kg) === 6) break;
    }
    return v.length >= 2 ? { kg: S.mean(v), sd: S.sd(v), n: v.length } : null;
  });
  /* carico in frazione di 1RM; nelle trazioni conta anche il corpo */
  X.relSet = (set, kg) => { const ex = exOf(set.exerciseId) || {}, b = whole(ex) ? set.bodyMass || 0 : 0; return Math.min(1, (set.load + b) / (kg + b)); };
  X.RMK = { day: 'profilo carico-velocità', slope: 'pendenza individuale', eq: 'equazione generale', reps: 'ripetizioni e RPE', drop: 'calo nella serie', min: 'ripetizioni fatte' };
  const pc = x => Math.round(Math.min(1, x) * 100) + '%';
  /* «all’84%», «al 94%» */
  const alPc = x => { const n = Math.round(Math.min(1, x) * 100); return (n === 8 || n === 11 || (n >= 80 && n <= 89) ? 'all’' : 'al ') + n + '%'; };
  /* da dove viene il numero, in una frase */
  X.rmHow = (x, live) => ({
    day: () => `Dal profilo ${live ? 'di oggi' : 'carico-velocità'}: ${x.n} carichi, il più alto ${alPc(x.rel)} dell’1RM${x.n > 2 ? ', R² ' + A.fmt.r2(x.r2) : ''}`,
    slope: () => `Dalla tua pendenza degli ultimi 90 giorni e dalla velocità ${live ? 'di oggi ' : ''}a ${A.fmt.kg(x.load)} kg, ${pc(x.rel)} dell’1RM${live ? '. Vale se hai spinto alla massima velocità' : ''}`,
    eq: () => `Dall’equazione generale (${x.src}) a ${A.fmt.kg(x.load)} kg, ${pc(x.rel)} dell’1RM${live ? '. Vale se hai spinto alla massima velocità' : ''}`,
    reps: () => `Da ${x.reps === 1 ? 'una ripetizione' : x.reps + ' ripetizioni'} a ${A.fmt.kg(x.load)} kg con RPE ${x.rpe}, ${pc(x.rel)} dell’1RM (Nuzzo et al., 2024)`,
    drop: () => x.n > 1 ? `Dal calo di velocità nella serie, media di ${x.n} sedute` : `Dal calo di velocità in ${x.reps} ripetizioni ${x.load > 0 ? 'a ' + A.fmt.kg(x.load) + ' kg' : 'a corpo libero'}: cedimento stimato alla ripetizione ${Math.max(x.reps, Math.round(x.N))}`,
    min: () => `Da ${x.reps} ripetizioni fatte a ${A.fmt.kg(x.load)} kg, contate come se fossero il massimo: se te ne restavano, l’1RM è più alto`
  })[x.key]() + (x.up ? '. Alzato a quanto dimostrano le ripetizioni già fatte' : '');
  const rmRow = (x, live, best) => ({ v: x.kg, se: x.se, main: x === best, weak: !x.good, label: { day: live ? 'Profilo di oggi' : 'Profilo', slope: 'Tua pendenza', eq: 'Equazione', reps: 'Rip. e RPE', drop: 'Calo nella serie', min: 'Rip. fatte' }[x.key], tip: x.key === 'min' ? 'valore minimo' : x.good ? '' : 'solo indicativo' });
  X.kit = { whole, before, lvOf, setsOf, roundLoad, alPc, exOf };
  X.rmRel = (kg, ex, mass) => mass > 0 ? (whole(ex) ? kg + mass : kg) / mass : NaN;
  X.rmBlock = (el, est, o) => {
    const b = est.best, ex = o.ex, live = o.live;
    if (!b) {
      if (!est.top || (!U.isNum(ex.mvt) && !ex.eq)) { el.innerHTML = ''; el.classList.add('hide'); return; }
      el.classList.remove('hide');
      el.innerHTML = `<div class="blk-h"><div><h3>1RM stimato</h3><p>${ex.eq ? 'Il carico è troppo leggero: la stima compare da circa il 30% dell’1RM.' : 'Per questo esercizio non c’è un’equazione generale: servono due carichi diversi, una serie con un calo di velocità di almeno il 10%' + (live ? ' o l’RPE della serie.' : '.')}</p></div></div>`;
      return;
    }
    el.classList.remove('hide');
    const us = o.usual, rows = [rmRow(b, live, b)].concat(est.list.filter(x => x !== b).map(x => rmRow(x, live, b)));
    if (us) rows.push({ v: us.kg, se: us.sd, label: 'Ultime ' + us.n + ' sedute', tip: 'media ± deviazione standard' });
    const rel = X.rmRel(b.kg, ex, o.mass), d = us ? (b.kg - us.kg) / us.kg * 100 : NaN;
    const side = [U.isNum(b.se) ? '± ' + U.int(b.se) + ' kg' : '', U.isNum(rel) ? U.n(rel, 2) + ' volte il peso corporeo' : '', us ? (d >= 0 ? '+' : '−') + U.n(Math.abs(d), 1) + '% sulle ultime ' + us.n + ' sedute' : ''].filter(Boolean);
    /* niente carichi da una stima solo indicativa; nelle trazioni la percentuale della zavorra non ha senso */
    const loads = !b.good || whole(ex) ? '' : `<p class="cap" style="margin-top:14px">Carichi per percentuale</p><div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[90, 85, 80, 75, 70, 60].map(p => `<div><b>${A.fmt.kg(roundLoad(b.kg * p / 100))}<small>kg</small></b><span>${p}% 1RM</span></div>`).join('')}</div>`;
    el.innerHTML = `<div class="blk-h"><div><h3>${live ? (b.key === 'min' ? '1RM: almeno' : '1RM stimato oggi') : 'Come nasce la stima'}</h3><p>${esc(ex.name)}${whole(ex) ? ' (zavorra)' : ''}${o.rg ? ', ' + X.romTxt(o.rg) : ''}. ${esc(X.rmHow(b, live))}${b.good || b.key === 'min' ? '' : '. Stima solo indicativa: ' + (b.key === 'day' ? 'servono carichi più distanti tra loro o più alti' : 'serve un carico più alto')}</p></div></div>
      ${live ? `<div class="rm"><b>${A.fmt.kg(A.half(b.kg))}<small>kg</small></b><span>${side.map(esc).join('<br>')}</span></div>` : ''}
      ${rows.length > 1 ? `<div class="chart" id="${el.id}F" data-forest="1"></div><p class="small" style="margin:4px 0 0">Metodi a confronto, in kg. Linea: ± 1 errore standard${us ? ' (per le ultime sedute, ± 1 deviazione standard)' : ''}.</p>` : ''}
      ${o.note ? `<p class="small" style="margin:4px 0 0">${o.note}</p>` : ''}${live ? loads : ''}`;
    const f = el.querySelector('[data-forest]');
    if (f) C.forest(f, { rows, unit: 'kg', fmt: v => U.n(A.half(v), 1), fmtSe: v => U.int(v), aria: '1RM stimato con metodi diversi' });
  };
  /* andamento dell'1RM: una stima per seduta; vuoti i punti che non vengono dalla velocità individuale */
  X.rmTrend = (exId, athId, src, rg) => {
    const ex = exOf(exId), out = []; if (!ex) return out;
    for (const s of src) { if (!setsOf([s], exId, athId, rg).some(x => !rg || PL.setRom(x) > 0)) continue; const b = X.oneRM(s, exId, athId, rg).best; if (b && b.good) out.push([s.startedAt, b.kg, { off: FAM[b.key] !== 'r', key: b.key, se: b.se }]); }
    return out.sort((p, q) => p[0] - q[0]);
  };
  /* linee di un andamento (D.trend): piene dove ci sono sedute, tratteggiate dove mancano per più di sei settimane; band: scarto tipico di una seduta */
  X.trendLines = (T, color, band, w = 2.5) => (band ? T.seg.filter(s => s.length > 1).map(s => ({ band: s.map(([t, v]) => [t, v - T.sd, v + T.sd]), color, op: 0.14 })) : [])
    .concat(T.jump.map(pts => ({ type: 'line', color, w: Math.min(w, 1.5), dash: '3 5', pts })), T.seg.filter(s => s.length > 1).map(pts => ({ type: 'line', color, w, pts })), T.seg.filter(s => s.length < 2).map(pts => ({ type: 'dots', color, r: w + 1, pts })));
  X.rmChart = (el, pts, xo) => {
    const mix = pts.some(p => p[2].off) && pts.some(p => !p[2].off);
    const T = PL.D.trend(pts.map(p => [p[0], p[1], 1 / ((p[2].se / p[1] || 0.08) ** 2 + 0.0009)])), line = T ? X.trendLines(T, 'var(--acc)', true) : [];
    C.xy(el, { h: 220, series: line.concat([{ type: T ? 'dots' : 'line', marks: true, r: T ? 3.5 : 4.5, name: '1RM stimato', color: T ? 'var(--ink2)' : 'var(--ink)', pts }]), legend: T ? [{ name: 'Andamento', color: 'var(--acc)', type: 'line' }].concat(mix ? [{ name: 'Dalle ripetizioni', color: 'var(--ink2)', type: 'dot' }, { name: 'Dalla velocità', color: 'var(--ink2)', type: 'dot', hollow: true }] : [{ name: 'Sedute', color: 'var(--ink2)', type: 'dot' }]) : mix ? [{ name: 'Dalle ripetizioni', color: 'var(--ink)', type: 'dot' }, { name: 'Dalla velocità', color: 'var(--ink)', type: 'dot', hollow: true }] : null, x: Object.assign({ time: 1 }, xo), y: {}, tipX: x => { const p = pts.find(h => h[0] === x); return [{ v: A.fmt.kg(A.half(p[1])) + ' kg', l: U.isNum(p[2].se) ? '± ' + U.int(p[2].se) : '' }, { v: X.RMK[p[2].key] }]; }, aria: '1RM stimato per seduta, in kg' });
  };

  /* ---------- Live: forza/potenza dell'ultima ripetizione, prossimo carico, RPE ---------- */
  const curSet = () => A.live && A.live.sets[A.live.sets.length - 1] || null;
  const none = el => { el.innerHTML = ''; el.classList.add('hide'); };
  X.power = () => {
    const fp = $('#lFP'), s = curSet(), r = s && s.reps[s.reps.length - 1], d = r && A.repFP(r, s);
    if (!d || d.pts.length < 5) { none(fp); return; }
    fp.classList.remove('hide');
    const fMinNeg = d.pts.some(p => p[1] < 0), pk = d.pts.reduce((b, p) => p[2] > b[2] ? p : b, d.pts[0]), fk = d.pts.reduce((b, p) => p[1] > b[1] ? p : b, d.pts[0]);
    fp.innerHTML = `<div class="blk-h"><div><h3>Forza e potenza della ripetizione ${r.i}</h3><p>Massa del sistema ${U.n(d.m, 1)} kg. Potenza di picco ${U.int(pk[2])} W a ${U.n(pk[0], 2)} s; forza di picco ${U.int(fk[1])} N (stima da doppia derivata)${fMinNeg ? '. Sotto zero: fase frenante' : ''}</p></div></div><p class="cap">Potenza (W)</p><div class="chart" id="lPow"></div><p class="cap" style="margin-top:10px">Forza (N)</p><div class="chart" id="lFor"></div>`;
    const wN = d.m * PL.g, Fs = d.pts.map(p => p[1]).concat(wN), fMin = Math.min(...Fs), fLo = fMin < 0 ? Math.floor(fMin / 200) * 200 : Math.max(0, Math.floor((fMin - 60) / 100) * 100), pMin = Math.min(0, ...d.pts.map(p => p[2])), fHi = Math.ceil((Math.max(...Fs) + 60) / 100) * 100;
    const fx = v => U.n(v, 1) + ' s';
    C.xy($('#lPow'), { h: 150, ml: 48, series: [{ type: 'line', name: 'Potenza (W)', color: 'var(--acc)', pts: d.pts.map(p => [p[0], p[2]]) }], notes: [{ x: pk[0], y: pk[2], text: U.int(pk[2]) + ' W', color: 'var(--acc)', below: false }], x: { min: 0, fmt: fx, unit: 'dall’inizio della concentrica' }, y: { min: pMin < 0 ? Math.floor(pMin / 100) * 100 : 0, fmt: v => U.int(v) }, refs: pMin < 0 ? [{ y: 0 }] : [], aria: 'Potenza istantanea' });
    C.xy($('#lFor'), { h: 150, ml: 48, series: [{ type: 'line', name: 'Forza (N)', color: 'var(--ink)', pts: d.pts.map(p => [p[0], p[1]]) }], refs: [{ y: wN, inside: true, label: 'peso ' + U.int(wN) + ' N' }], x: { min: 0, fmt: fx, unit: 'dall’inizio della concentrica' }, y: { min: fLo, max: fHi, n: 3, fmt: v => U.int(v) }, aria: 'Forza istantanea' });
  };
  X.rm = () => {
    const el = $('#l1RM'), s = curSet(); if (!s) { none(el); return; }
    const est = A.liveRM(s);
    X.rmBlock(el, est, { ex: A.exercise(s.exerciseId), live: true, mass: s.bodyMass, rg: est.rg, usual: est.best ? X.usual(A.liveSess(), s.exerciseId, s.athleteId, est.best.key, est.rg) : null });
  };
  X.next = () => {
    const nx = $('#lNext'), s = curSet(); if (!s) { none(nx); return; }
    nx.classList.remove('hide');
    const { lv } = X.recentProfile(s.exerciseId, s.athleteId, X.romAt(PL.setRom(s))), ex = A.exercise(s.exerciseId), b = A.liveRM(s).best, bk = b && b.good ? b.kg : NaN;
    const tg = A.set.target.on ? (A.set.target.lo + A.set.target.hi) / 2 : null;
    /* carico per una velocità: dal profilo individuale, altrimenti dall'equazione generale applicata all'1RM di oggi */
    const loadAt = lv.ok ? v => lv.fit.inv(v) : ex.eq && U.isNum(bk) ? v => { const p = PL.pct1RM(ex.eq, A.set.metric, v); return U.isNum(p) ? bk * p / 100 : NaN; } : null;
    const cells = loadAt ? (tg ? [tg] : []).concat([1.0, 0.75, 0.5]).filter((v, i, a) => a.indexOf(v) === i).map(v => { const l = roundLoad(loadAt(v)); return l > 0 ? `<div><b>${A.fmt.kg(l)}<small>kg</small></b><span>per ${U.n(v, 2)} m/s${v === tg ? ' (bersaglio)' : ''}</span></div>` : ''; }).filter(Boolean) : [];
    const sug = cells.length ? `<div class="stats"${cells.length === 3 ? ' style="grid-template-columns:repeat(3,minmax(0,1fr))"' : ''}>${cells.join('')}</div>` : '<p class="small">Il carico consigliato compare quando ci sono almeno due carichi diversi negli ultimi 90 giorni.</p>';
    const sm = PL.setSummary(s, { metric: A.set.metric, exclPartial: A.set.exclPartial });
    let adv = '';
    if (U.isNum(sm.vl)) adv = sm.vl * 100 >= A.set.vlStop ? 'Perdita oltre la soglia di stop: per la prossima serie riduci le ripetizioni o il carico.' : sm.vl * 100 >= A.set.vlWarn ? 'Perdita oltre la soglia di attenzione: tieni il carico e chiudi prima la prossima serie.' : sm.nv >= 3 ? 'Perdita contenuta: puoi mantenere o aumentare il carico.' : '';
    nx.innerHTML = `<div class="blk-h"><div><h3>Prossima serie</h3><p>${lv.ok ? 'Dal tuo profilo carico-velocità degli ultimi 90 giorni' : loadAt ? 'Dall’equazione generale e dall’1RM di oggi' : 'Carico in base alla velocità'}${adv ? '. ' + adv : ''}</p></div></div>${sug}
      <div class="fld" style="margin-top:12px"><span>RPE della serie ${s.n} (sforzo percepito)</span><div class="seg" id="lRpe">${[6, 7, 8, 9, 10].map(v => `<button data-v="${v}" aria-pressed="${s.rpe === v}">${v}</button>`).join('')}</div></div>`;
    $('#lRpe').onclick = e => { const b = e.target.closest('button'); if (!b) return; s.rpe = s.rpe === +b.dataset.v ? undefined : +b.dataset.v; A.saveDraft(); L.onRep(); };
  };

  /* ---------- Profilo: potenza in funzione del carico, carico ottimale ---------- */
  X.profile = (lv, pts, ex, at) => {
    const el = $('#pPow'); if (!el) return;
    if (!lv.ok) { el.innerHTML = ''; el.classList.add('hide'); return; }
    el.classList.remove('hide');
    const bwm = (ex.bw || 0) / 100 * (at.mass || 0), a = lv.fit.a, b = lv.fit.b;
    const P = L => (L + bwm) * PL.g * (a + b * L);
    let Lopt = -(a + b * bwm) / (2 * b); if (!(Lopt > 0)) Lopt = NaN;
    const x1 = Math.max(...pts.map(p => p.load), U.isNum(lv.e1rm) ? lv.e1rm : 0) * 1.05, curve = [];
    for (let k = 0; k <= 50; k++) { const L = x1 * k / 50, p = P(L); if (p >= 0) curve.push([L, p]); }
    const dots = pts.filter(p => !p.off).map(p => [p.load, (p.load + bwm) * PL.g * p.v]), out = U.isNum(Lopt) && (Lopt < lv.lmin * 0.95 || Lopt > lv.lmax * 1.05);
    el.innerHTML = `<div class="blk-h"><div><h3>Potenza e carico</h3><p>Potenza media stimata (massa × g × velocità)${U.isNum(Lopt) ? `: massima a circa ${A.fmt.kg(roundLoad(Lopt))} kg${U.isNum(lv.e1rm) && lv.e1rm > 0 ? ' (' + Math.round(Lopt / lv.e1rm * 100) + '% dell’1RM)' : ''}${out ? `, fuori dai carichi provati (${A.fmt.kg(lv.lmin)}–${A.fmt.kg(lv.lmax)} kg): da confermare` : ''}` : ''}. Massa del sistema: ${ex.bw ? 'carico + ' + ex.bw + '% del peso corporeo' : 'solo il carico'}</p></div></div><div class="chart" id="pPC"></div>`;
    C.xy($('#pPC'), { h: 230, series: [{ type: 'line', name: 'Dal profilo', color: 'var(--acc)', pts: curve }, { type: 'dots', name: 'Misurata', color: 'var(--ink)', r: dots.length > 60 ? 3 : dots.length > 25 ? 3.8 : 4.5, pts: dots }], notes: U.isNum(Lopt) ? [{ x: Lopt, y: P(Lopt), text: 'ottimale ' + A.fmt.kg(roundLoad(Lopt)) + ' kg', color: 'var(--acc)', below: false }] : [], legend: [{ name: 'Dal profilo', color: 'var(--acc)', type: 'line' }, { name: 'Misurata', color: 'var(--ink)', type: 'dot' }], x: { min: 0, label: 'Carico (kg)' }, y: { min: 0 }, hover: 'pt', tip: (p, s) => [{ v: U.int(p[1]) + ' W', l: s.name + ' a ' + A.fmt.kg(Math.round(p[0])) + ' kg' }], aria: 'Potenza in funzione del carico' });
  };

  /* ---------- Storico: zone di velocità, prontezza con fascia, classifica ---------- */
  X.zones = (rows) => {
    const el = $('#hZones'); if (!el) return;
    const reps = rows.flatMap(r => r.sets.flatMap(x => PL.validReps(x, true)));
    if (!reps.length) { el.innerHTML = ''; return; }
    const cnt = A.ZONES.map(z => reps.filter(r => r.mv >= z.lo && r.mv < z.hi).length);
    el.innerHTML = `<div class="blk-h"><div><h3>Ripetizioni per zona di velocità</h3><p>${U.many(reps.length, 'ripetizione valida', 'ripetizioni valide')} nel periodo, per velocità media (zone di Mann)</p></div></div><div class="chart" id="hZC"></div>`;
    C.bars($('#hZC'), { h: 200, groups: [{ label: '', bars: A.ZONES.map((z, i) => ({ v: cnt[i], x: ['F. max', 'F. acc.', 'F-V', 'V-F', 'Vel.'][i], fill: `var(--o${i + 1})`, label: cnt[i] ? Math.round(cnt[i] / reps.length * 100) + '%' : '', tip: [{ v: cnt[i] + ' rip.', l: z.name }, { v: U.n(z.lo, 2) + '–' + (z.hi > 9 ? '…' : U.n(z.hi, 2)) + ' m/s' }] })) }], y: { whole: 1 }, aria: 'Ripetizioni per zona di velocità' });
  };
  /* ---------- adesso e prima, a parità di carico e di ROM ----------
     ultimi 30 giorni contro i 90 precedenti; la seduta è l'unità (D.shift in drop.js) */
  X.nowThen = (el, ex, at, src, rg, met) => {
    const now = Date.now(), pts = PL.lvPoints(src, { exerciseId: ex.id, athleteId: at.id, metric: met, off: A.set.lvOff, rom: rg }).filter(p => !p.off && p.t >= now - 120 * DAY), by = f => { const m = new Map(); for (const p of pts) if (f(p.t)) { if (!m.has(p.sessionId)) m.set(p.sessionId, []); m.get(p.sessionId).push([p.load, p.v]); } return [...m.values()]; };
    const cut = now - 30 * DAY, A0 = by(t => t < cut), B0 = by(t => t >= cut), q = PL.D.shift(A0, B0); if (!q) { none(el); return; }
    const n2 = x => (Math.abs(x) < 0.005 ? '' : x < 0 ? '−' : '+') + U.n(Math.abs(x), 2), xs = A0.concat(B0).flat().map(p => p[0]), x0 = S.min(xs), x1 = S.max(xs), seg = f => [[x0, f(x0)], [x1, f(x1)]], M = met === 'mpv' ? 'MPV' : 'MV', kg = [q.kgLo, q.kgHi].map(x => Math.abs(x)).sort((a, b) => a - b);
    const dx = (x1 - x0) * 0.012, side = (g, s) => g.flat().map(p => [p[0] + s * dx, p[1], p[0]]), txt = q.real ? `Differenza reale: a parità di carico sei ${q.d > 0 ? 'più veloce' : 'più lento'} di ${U.n(Math.abs(q.d), 2)} m/s (IC 95% da ${n2(q.lo)} a ${n2(q.hi)}), come avere circa ${U.n(Math.abs(q.kg), 0)} kg in ${q.d > 0 ? 'meno' : 'più'} sul bilanciere (da ${U.n(kg[0], 0)} a ${U.n(kg[1], 0)}).` : `Nessuna differenza dimostrabile: ${n2(q.d)} m/s, IC 95% da ${n2(q.lo)} a ${n2(q.hi)}.`;
    el.classList.remove('hide');
    el.innerHTML = `<div class="blk-h"><div><h3>Adesso e prima</h3><p>${M} più veloce a ogni carico${rg ? `, ROM da ${rg.a} a ${rg.b - 1} mm` : ''}. Ultimi 30 giorni (${q.nb} sedute) contro i 90 prima (${q.na})</p></div></div><div class="chart" id="pNowC"></div><p class="read">${esc(txt)}</p>`;
    C.xy($('#pNowC'), { h: 250, hover: 'pt', series: [{ type: 'line', color: 'var(--ink3)', w: 2, dash: '6 5', pts: seg(q.at[0]) }, { type: 'line', color: 'var(--acc)', w: 2.5, pts: seg(q.at[1]) }, { type: 'dots', name: '90 giorni prima', color: 'var(--ink3)', r: 3.5, pts: side(A0, -1) }, { type: 'dots', name: 'Ultimi 30 giorni', color: 'var(--acc)', r: 4, pts: side(B0, 1) }],
      legend: [{ name: 'Ultimi 30 giorni', color: 'var(--acc)', type: 'dot' }, { name: '90 giorni prima', color: 'var(--ink3)', type: 'dot' }], x: { min: Math.max(0, x0 - 5), max: x1 + 5, label: 'Carico (kg)' }, y: { unit: 'm/s' }, tip: (p, s) => [{ v: U.n(p[1], 2) + ' m/s', l: A.fmt.kg(p[2]) + ' kg' }, { v: s.name }], aria: txt });
  };
  /* ---------- a telefono fermo ----------
     I riepiloghi delle sedute dell'atleta e dell'esercizio scelti si preparano poco alla volta, dalle più recenti: alla prima apertura Profilo, Readiness e
     Storico trovano il lavoro già fatto. Con un sensore collegato o una seduta in corso si lascia stare */
  X.warm = () => {
    if (!window.requestIdleCallback) return;
    const at = A.athlete().id, ex = A.exercise(), met = A.set.metric, list = A.vbtOf(at).sort((a, b) => b.startedAt - a.startedAt).slice(0, 300), rg = X.mainRom(setsOf(list.filter(s => s.startedAt >= Date.now() - 90 * DAY), ex.id, at)); let i = 0;
    const one = s => { for (const x of s.sets) PL.setSummary(x, { metric: met }); PL.lvPoints([s], { exerciseId: ex.id, athleteId: at, metric: met, rom: rg }); X.drops(ex, at, [s], rg); };
    const step = d => { if (A.live || A.busy() || A.athlete().id !== at) return; do one(list[i++]); while (i < list.length && d.timeRemaining() > 6); if (i < list.length) requestIdleCallback(step); };
    if (list.length) requestIdleCallback(step);
  };
  X.board = () => {
    const el = $('#hBoard'); if (!el) return;
    if (A.ath.length < 2) { el.innerHTML = ''; el.classList.add('hide'); return; }
    el.classList.remove('hide');
    const ex = A.exercise(), rows = A.ath.map(at => {
      const t0 = Date.now() - 90 * DAY, src = A.vbtOf(at.id).filter(s => s.startedAt >= t0), sets = setsOf(src, ex.id, at.id), rm = sets.length ? X.estimate(ex, at.id, src, null, null, X.mainRom(sets)).best : null; let cmj = NaN;
      for (const s of A.sessions) if (!isVbt(s) && s.athleteId === at.id && s.startedAt >= t0 && !A.isDemo(s)) for (const j of s.jumps) if (j.test === 'CMJ' && !j.excl && !(j.load > 0) && !(j.h <= cmj)) cmj = j.h;
      const rel = rm ? X.rmRel(rm.kg, ex, at.mass) : NaN;
      return [at.name, rm ? (rm.key === 'min' ? '≥ ' : '') + U.int(rm.kg) : '–', U.isNum(rel) ? U.n(rel, 2) : '–', U.isNum(cmj) ? U.n(cmj * 100, 1) : '–', rel];
    }).sort((p, q) => (U.isNum(q[4]) ? q[4] : -1) - (U.isNum(p[4]) ? p[4] : -1)).map(r => r.slice(0, 4));
    el.innerHTML = `<div class="blk-h"><div><h3>Classifica atleti</h3><p>${esc(ex.name)}, ultimi 90 giorni: 1RM stimato alla ROM più usata da ognuno, in ordine di rapporto con il peso corporeo; miglior CMJ</p></div></div>${C.table([{ h: 'Atleta' }, { h: '1RM kg', num: 1 }, { h: '1RM / peso', num: 1 }, { h: 'CMJ cm', num: 1 }], rows)}`;
  };
  /* dettaglio: grandezza mostrata dalle strisce */
  X.METRICS = [['mv', 'MV', 'm/s', 2], ['mpv', 'MPV', 'm/s', 2], ['pv', 'PV', 'm/s', 2], ['mp', 'Potenza', 'W', 0], ['rom', 'ROM', 'mm', 0], ['ttpv', 'Tempo al picco', 's', 2]];
  X.repVal = (r, set, k) => k === 'mp' ? PL.repPower(r, set).mp : r[k];
})();
