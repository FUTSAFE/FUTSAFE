/* PalmLab · grafici dei salti: seduta in corso (Salti), seduta archiviata e andamento (Storico). Ognuno compare solo quando ha i dati che gli servono. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, J = PL.J, DAY = 864e5, esc = U.esc;
  const V = A.jumpViz = {}, INK = 'var(--ink)', ACC = 'var(--acc)', GREY = 'var(--ink3)', cm = j => j.h * 100, up = (a, b) => (a / b - 1) * 100;
  const sg = (x, d = 1) => (x < 0 ? '−' : '+') + U.n(Math.abs(x), d), nm = t => J.TESTS[t].name;
  const free = j => !(j.load > 0), isDemo = s => s.source === 'demo' || (s.jumps || []).some(j => j.src === 'demo');
  const tdom = xs => { const a = Math.min(...xs), b = Math.max(...xs), p = Math.max((b - a) * 0.06, 2 * DAY); return { time: 1, min: a - p, max: b + p }; };

  /* un riquadro per grafico. it: [{ t: titolo, p: riga sotto, d: el => disegna }] */
  const grid = (el, it, pre) => {
    it = it.filter(Boolean); el.classList.toggle('hide', !it.length); if (!it.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="rgrid jg">${it.map((q, i) => `<div><div class="blk-h"><div><h3>${esc(q.t)}</h3><p>${esc(q.p)}</p></div></div><div class="chart" id="${pre}${i}"></div></div>`).join('')}</div>`;
    it.forEach((q, i) => q.d(document.getElementById(pre + i)));
  };
  /* sedute dello stesso atleta; quelle simulate si confrontano solo tra loro */
  const past = (ath, demo, skip) => A.sessions.filter(s => s.type === 'jump' && s.athleteId === ath && s.id !== skip && isDemo(s) === demo);
  const sums = (ss, test) => ss.map(s => ({ t: s.startedAt, id: s.id, sm: J.summary(s.jumps.filter(j => j.test === test && free(j))) })).filter(r => r.sm.n).sort((a, b) => a.t - b.t);
  const line = (el, pts, name, d, unit, o = {}) => C.xy(el, Object.assign({ h: 190, series: [{ type: 'line', marks: true, name, color: INK, pts }], x: tdom(pts.map(p => p[0])), y: {}, tipX: x => { const p = pts.find(q => q[0] === x); return [{ v: U.n(p[1], d) + (unit ? ' ' + unit : ''), l: name }]; }, aria: name + ' per seduta' }, o));

  /* ---------- pezzi ---------- */
  const recent = (cur, ss, test) => {
    const R = sums(ss, test).filter(r => r.t < cur.t).slice(-9), sm = J.summary(cur.jumps.filter(j => j.test === test && free(j))); if (!R.length || !sm.n) return null;
    const q = R.concat([{ t: cur.t, sm }]), m = S.mean(R.map(r => r.sm.best)), best = q.map(r => [r.t, r.sm.best * 100]), mean = q.map(r => [r.t, r.sm.mean * 100]);
    return { t: nm(test) + ', ultime sedute', p: `Migliore di questa seduta ${sg(up(sm.best, m))}% sulla media dei migliori delle ${R.length === 1 ? 'volte prima' : R.length + ' prima'}, in cm`, d: el => C.xy(el, { h: 210, series: [{ type: 'line', marks: true, name: 'Media', color: ACC, w: 1.75, dash: '5 5', pts: mean }, { type: 'line', marks: true, name: 'Migliore', color: INK, pts: best }], legend: [{ name: 'Migliore', color: INK, type: 'line' }, { name: 'Media', color: ACC, type: 'dash' }], x: tdom(q.map(r => r.t)), y: {}, tipX: x => { const i = best.findIndex(p => p[0] === x); return [{ v: U.n(best[i][1], 1) + ' cm', l: 'migliore' }, { v: U.n(mean[i][1], 1) + ' cm', l: 'media di ' + q[i].sm.n }]; }, aria: 'Altezza migliore e media nelle ultime sedute' }) };
  };
  const loss = (js, test) => {
    const q = js.filter(j => !j.excl); if (q.length < 3) return null; const top = Math.max(...q.map(cm)), v = q.map(j => (1 - cm(j) / top) * 100);
    return { t: nm(test) + ', distanza dal migliore', p: `Quanto manca a ogni salto per il migliore (${U.n(top, 1)} cm), in %`, d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: q.map((j, i) => ({ v: v[i], x: i + 1, fill: v[i] > 10 ? 'var(--warn)' : INK, label: v[i] < 0.05 ? '0' : '', tip: [{ v: '−' + U.n(v[i], 1) + '%', l: 'salto ' + (i + 1) }, { v: U.n(cm(j), 1) + ' cm' }] })) }], y: { max: 5, fmt: x => U.n(x, 0) + '%' }, aria: 'Scarto di ogni salto dal migliore' }) };
  };
  const compare = js => {
    const T = ['SJ', 'CMJ', 'ABK'].map(t => [t, J.summary(js.filter(j => j.test === t && free(j)))]).filter(q => q[1].n); if (T.length < 2) return null; const b = Object.fromEntries(T.map(([t, s]) => [t, s.best]));
    const say = [b.CMJ && b.SJ ? `Il contromovimento aggiunge ${sg(up(b.CMJ, b.SJ))}% allo SJ (indice elastico)` : '', b.ABK && b.CMJ ? `le braccia ${sg(up(b.ABK, b.CMJ))}% al CMJ` : ''].filter(Boolean).join('; ');
    return { t: T.map(q => nm(q[0])).join(', '), p: (say || 'Salto migliore') + '. Migliore di ogni test, in cm', d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: T.map(([t, s]) => ({ v: s.best * 100, x: nm(t), fill: t === 'CMJ' ? ACC : INK, label: U.n(s.best * 100, 1), tip: [{ v: U.n(s.best * 100, 1) + ' cm', l: nm(t) }, { v: U.n(s.mean * 100, 1) + ' cm', l: 'media di ' + s.n }] })) }], y: {}, aria: 'Salto migliore per test' }) };
  };
  const rsiMap = (js, test) => {
    const q = js.filter(j => !j.excl && j.tc > 0); if (q.length < 2) return null; const xs = q.map(j => j.tc * 1000), ys = q.map(cm), x0 = Math.max(0, Math.min(...xs) * 0.85), x1 = Math.max(...xs) * 1.1, y0 = Math.max(0, Math.min(...ys) * 0.85), y1 = Math.max(...ys) * 1.12;
    const off = A.set.jump.off, iso = [0.5, 1, 1.5, 2, 2.5, 3, 3.5].map(r => ({ r, a: Math.max(x0, (y0 - off) * 10 / r), z: Math.min(x1, (y1 - off) * 10 / r) })).filter(q => q.z > q.a); /* RSI dal volo, asse con l'altezza di salto */
    return { t: nm(test) + ', altezza e contatto', p: 'Un punto per salto. Linee grigie: stesso RSI; più in alto a sinistra, più reattivo', d: el => C.xy(el, { h: 240, hover: 'pt', series: iso.map(i => ({ type: 'line', color: GREY, w: 1, dash: '3 4', pts: [[i.a, i.a * i.r / 10 + off], [i.z, i.z * i.r / 10 + off]], lab: p => p[0] === i.z ? U.n(i.r, 1) : '' })).concat([{ type: 'dots', name: 'Salto', color: INK, r: 5.5, pts: q.map((j, i) => [j.tc * 1000, cm(j), { j, i }]) }]), x: { min: x0, max: x1, label: 'Contatto (ms)' }, y: { min: y0, max: y1 }, tip: p => [{ v: 'RSI ' + U.n(p[2].j.rsi, 2), l: 'salto ' + (p[2].i + 1) }, { v: U.n(p[1], 1) + ' cm' }, { v: U.int(p[0]) + ' ms', l: 'contatto' }], aria: 'Altezza e tempo di contatto di ogni salto' }) };
  };
  const perJump = (js, test, k, t, p, d, unit, f = x => x) => {
    const q = js.filter(j => !j.excl && U.isNum(j[k])); if (q.length < 2) return null; const v = q.map(j => f(j[k])), top = Math.max(...v);
    return { t: nm(test) + ', ' + t, p, d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: q.map((j, i) => ({ v: v[i], x: i + 1, fill: ACC, label: v[i] === top ? U.n(top, d) : '', tip: [{ v: U.n(v[i], d) + (unit ? ' ' + unit : ''), l: 'salto ' + (i + 1) }] })) }], refs: [{ y: S.mean(v), label: 'media ' + U.n(S.mean(v), d) }], y: {}, aria: t + ' per salto' }) };
  };
  /* salti con carico: per ogni seduta e carico il migliore; retta altezza-carico */
  const loads = (ss, test) => {
    const pts = []; for (const s of ss) { const m = new Map(); for (const j of s.jumps) if (j.test === test && !j.excl && U.isNum(j.h)) { const l = j.load || 0; if (!(m.get(l) >= cm(j))) m.set(l, cm(j)); } for (const [l, h] of m) pts.push([l, h, { t: s.startedAt || s.t }]); }
    const ls = new Set(pts.map(p => p[0])); if (ls.size < 2) return null; const f = S.linfit(pts.map(p => [p[0], p[1]])), a = Math.min(...ls), z = Math.max(...ls);
    return { t: nm(test) + ', altezza e carico', p: `Migliore a ogni carico${f && f.b < 0 ? `: ${U.n(-f.b * 10, 1)} cm in meno ogni 10 kg` : ''}`, d: el => C.xy(el, { h: 230, hover: 'pt', series: (f ? [{ type: 'line', color: ACC, w: 2, pts: [[a, f.at(a)], [z, f.at(z)]] }] : []).concat([{ type: 'dots', name: 'Migliore', color: INK, r: 5, pts }]), x: { min: Math.max(0, a - 2), max: z + 3, label: 'Carico (kg)' }, y: {}, tip: p => [{ v: U.n(p[1], 1) + ' cm', l: A.fmt.kg(p[0]) + ' kg' }, { v: U.date(p[2].t) }], aria: 'Altezza del salto in funzione del carico' }) };
  };
  /* salto per salto, per l'ultima seduta */
  const heights = (js, test, when) => { const q = js.filter(j => !j.excl); return !q.length ? null : { t: nm(test) + ', ultima seduta', p: `${U.date(when)}: altezza di ogni salto, in cm`, d: el => { const v = q.map(cm), top = Math.max(...v); C.bars(el, { h: 210, groups: [{ label: '', bars: q.map((j, i) => ({ v: v[i], x: i + 1, fill: v[i] === top ? ACC : INK, label: v[i] === top ? U.n(top, 1) : '', tip: [{ v: U.n(v[i], 1) + ' cm', l: 'salto ' + (i + 1) }].concat(j.boxH > 0 ? [{ v: A.fmt.kg(j.boxH) + ' cm', l: 'rialzo' }] : [], j.tc > 0 ? [{ v: U.int(j.tc * 1000) + ' ms', l: 'contatto' }] : []) })) }], refs: q.length > 1 ? [{ y: S.mean(v), label: 'media ' + U.n(S.mean(v), 1) }] : [], y: {}, aria: 'Altezza di ogni salto dell’ultima seduta' }); } }; };
  /* tutti i test a confronto: il migliore di ognuno nel periodo */
  const board = ss => {
    const T = ['SJ', 'CMJ', 'ABK', 'DJ', 'DEP'].map(t => { let b = null; for (const s of ss) for (const j of s.jumps) if (j.test === t && !j.excl && free(j) && U.isNum(j.h) && (!b || j.h > b.j.h)) b = { j, t: s.startedAt }; return b && Object.assign(b, { k: t }); }).filter(Boolean); if (T.length < 2) return null;
    const S1 = { ABK: 'ABK', DJ: 'Drop', DEP: 'Depth' };
    return { t: 'I tuoi test a confronto', p: 'Salto migliore di ognuno nel periodo, in cm', d: el => C.bars(el, { h: 220, groups: [{ label: '', bars: T.map(b => ({ v: cm(b.j), x: S1[b.k] || nm(b.k), fill: b.k === 'CMJ' ? ACC : INK, label: U.n(cm(b.j), 1), tip: [{ v: U.n(cm(b.j), 1) + ' cm', l: nm(b.k) }, { v: U.date(b.t) }].concat(b.j.boxH > 0 ? [{ v: A.fmt.kg(b.j.boxH) + ' cm', l: 'rialzo' }] : []) })) }], y: {}, aria: 'Salto migliore per test' }) };
  };
  /* depth jump: conta l'altezza, quindi il rialzo giusto è quello da cui si salta più in alto. Medie con medie, CMJ dello stesso periodo */
  const depthBoxes = ss => {
    const m = new Map(), c = []; for (const s of ss) for (const j of s.jumps) if (!j.excl && free(j) && U.isNum(j.h)) { if (j.test === 'CMJ') c.push(cm(j)); else if (j.test === 'DEP' && j.boxH > 0) { const q = m.get(j.boxH) || []; q.push(j); m.set(j.boxH, q); } }
    if (!m.size || (m.size < 2 && !c.length)) return null; const q = [...m].sort((a, b) => a[0] - b[0]).map(([h, js]) => ({ h, n: js.length, v: S.mean(js.map(cm)), tc: S.mean(js.map(j => j.tc).filter(U.isNum)) })), top = q.reduce((a, b) => b.v > a.v ? b : a), ref = c.length ? S.mean(c) : NaN;
    return { t: 'Depth jump, altezza e rialzo', p: `${q.length > 1 ? `Più in alto da ${A.fmt.kg(top.h)} cm` : `Da ${A.fmt.kg(top.h)} cm`}${c.length ? `: ${sg(up(top.v, ref))}% sul CMJ` : ''}. Media dei salti, in cm`, d: el => C.bars(el, { h: 220, groups: [{ label: '', bars: q.map(b => ({ v: b.v, x: A.fmt.kg(b.h) + ' cm', fill: b === top ? ACC : INK, label: U.n(b.v, 1), tip: [{ v: U.n(b.v, 1) + ' cm', l: 'da ' + A.fmt.kg(b.h) + ' cm' }, { v: b.n === 1 ? 'un salto' : b.n + ' salti' }].concat(U.isNum(b.tc) ? [{ v: U.int(b.tc * 1000) + ' ms', l: 'contatto' }] : []) })) }], refs: c.length ? [{ y: ref, label: 'CMJ ' + U.n(ref, 1) }] : [], y: {}, aria: 'Altezza del depth jump per rialzo' }) };
  };
  const boxes = (ss, test) => {
    if (test === 'DEP') return depthBoxes(ss); if (test !== 'DJ') return null;
    const m = new Map(); for (const s of ss) for (const j of s.jumps) if (j.test === 'DJ' && !j.excl && j.rsi > 0 && j.boxH > 0) { const q = m.get(j.boxH) || []; q.push(j.rsi); m.set(j.boxH, q); } if (m.size < 2) return null; const q = [...m].sort((a, b) => a[0] - b[0]), top = q.reduce((a, b) => S.mean(b[1]) > S.mean(a[1]) ? b : a);
    return { t: 'Drop jump, RSI e altezza del rialzo', p: `RSI medio più alto da ${A.fmt.kg(top[0])} cm`, d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: q.map(([h, r]) => ({ v: S.mean(r), x: A.fmt.kg(h) + ' cm', fill: h === top[0] ? ACC : INK, label: U.n(S.mean(r), 2), tip: [{ v: U.n(S.mean(r), 2), l: 'RSI medio da ' + A.fmt.kg(h) + ' cm' }, { v: r.length === 1 ? 'un salto' : r.length + ' salti' }] })) }], y: {}, aria: 'RSI per altezza del rialzo' }) };
  };
  const contact = (js, test) => js.some(j => j.tc > 0) ? [rsiMap(js, test), perJump(js, test, 'rsi', 'RSI', 'Altezza di volo / tempo di contatto, salto per salto', 2, ''), perJump(js, test, 'k', 'rigidità verticale', 'Modello massa-molla (Dalleau et al., 2004), in kN/m', 1, 'kN/m', x => x / 1000)] : [];

  /* ---------- seduta: in corso (test scelto) o archiviata (tutti i test) ---------- */
  V.session = (el, s, tests, pre) => {
    if (!s || !s.jumps.length) { grid(el, [], pre); return; }
    const cur = { t: s.startedAt, jumps: s.jumps }, ss = past(s.athleteId, isDemo(s), s.id), near = ss.filter(q => Math.abs(q.startedAt - s.startedAt) <= 90 * DAY && q.startedAt < s.startedAt).concat([s]);
    grid(el, tests.flatMap(t => { const js = s.jumps.filter(j => j.test === t), f = js.filter(free); return js.length ? [recent(cur, ss, t), loss(f, t)].concat(contact(js, t), [js.some(j => j.load > 0) ? loads(near, t) : null, boxes(near, t)]) : []; }).concat([compare(s.jumps)]), pre);
  };

  /* ---------- andamento nel periodo ---------- */
  const trends = (pool, test) => {
    const R = sums(pool, test), sj = new Map(sums(pool, 'SJ').map(r => [r.id, r.sm.best * 100])), cj = new Map(sums(pool, 'CMJ').map(r => [r.id, r.sm.best * 100])), it = [], ts = f => R.map(r => [r.t, f(r.sm)]).filter(p => U.isNum(p[1])), two = p => p.length > 1;
    if (two(R)) it.push({ t: 'Migliore e media', p: 'Se si allontanano, i salti della seduta sono meno costanti. In cm', d: el => { const a = ts(s => s.best * 100), b = ts(s => s.mean * 100); C.xy(el, { h: 210, series: [{ type: 'line', marks: true, name: 'Media', color: ACC, w: 1.75, dash: '5 5', pts: b }, { type: 'line', marks: true, name: 'Migliore', color: INK, pts: a }], legend: [{ name: 'Migliore', color: INK, type: 'line' }, { name: 'Media', color: ACC, type: 'dash' }], x: tdom(a.map(p => p[0])), y: {}, aria: 'Salto migliore e medio per seduta' }); } });
    const cv = ts(s => s.n > 2 ? s.cv * 100 : NaN); if (two(cv)) it.push({ t: 'Costanza dei salti', p: 'Coefficiente di variazione nella seduta, in %: più basso, più ripetibile', d: el => line(el, cv, 'CV', 1, '%') });
    if (test === 'CMJ' || test === 'SJ') {
      const both = pool.filter(s => sj.has(s.id) && cj.has(s.id)).sort((a, b) => a.startedAt - b.startedAt), a = [...cj.keys()].length, t = m => pool.filter(s => m.has(s.id)).sort((p, q) => p.startedAt - q.startedAt).map(s => [s.startedAt, m.get(s.id)]);
      if (a > 1 && sj.size > 1) it.push({ t: 'CMJ e SJ', p: 'Migliore di ogni seduta, in cm', d: el => { const p = t(cj), q = t(sj); C.xy(el, { h: 210, series: [{ type: 'line', marks: true, name: 'CMJ', color: ACC, pts: p }, { type: 'line', marks: true, name: 'SJ', color: INK, pts: q }], legend: [{ name: 'CMJ', color: ACC, type: 'line' }, { name: 'SJ', color: INK, type: 'line' }], x: tdom(p.concat(q).map(z => z[0])), y: {}, aria: 'CMJ e SJ per seduta' }); } });
      if (two(both)) it.push({ t: 'Indice elastico', p: '(CMJ − SJ) / SJ, in %: quanto aggiunge il contromovimento', d: el => line(el, both.map(s => [s.startedAt, up(cj.get(s.id), sj.get(s.id))]), 'Indice elastico', 1, '%') });
    }
    if (test === 'DEP') {
      const dp = ts(s => s.best * 100), c = [...cj].map(([id, h]) => [pool.find(s => s.id === id).startedAt, h]).sort((a, b) => a[0] - b[0]);
      if (two(dp) && two(c)) it.push({ t: 'Depth jump e CMJ', p: 'Migliore di ogni seduta, in cm: la distanza dice quanto sfrutti il rialzo', d: el => C.xy(el, { h: 210, series: [{ type: 'line', marks: true, name: 'Depth jump', color: ACC, pts: dp }, { type: 'line', marks: true, name: 'CMJ', color: INK, pts: c }], legend: [{ name: 'Depth jump', color: ACC, type: 'line' }, { name: 'CMJ', color: INK, type: 'line' }], x: tdom(dp.concat(c).map(z => z[0])), y: {}, aria: 'Depth jump e CMJ per seduta' }) });
    }
    const pp = ts(s => s.bestJump.pp); if (two(pp)) it.push({ t: 'Potenza di picco', p: 'Stimata dal salto migliore e dal peso (Sayers et al., 1999), in W', d: el => line(el, pp, 'Potenza di picco', 0, 'W') });
    const tc = ts(s => s.tcMean * 1000), k = ts(s => s.kMean / 1000), bo = test === 'RJ' ? ts(s => s.bosco) : [];
    if (two(tc)) it.push({ t: 'Tempo di contatto', p: 'Media della seduta, in ms', d: el => line(el, tc, 'Contatto', 0, 'ms') });
    if (two(k)) it.push({ t: 'Rigidità verticale', p: 'Media della seduta, in kN/m', d: el => line(el, k, 'Rigidità', 1, 'kN/m') });
    if (two(bo)) it.push({ t: 'Potenza nei salti continui', p: 'Formula di Bosco, in W/kg', d: el => line(el, bo, 'Potenza', 1, 'W/kg') });
    it.push(pool.some(s => s.jumps.some(j => j.test === test && j.load > 0)) ? loads(pool, test) : null, boxes(pool, test)); return it;
  };
  V.trend = (el, pool, test) => grid(el, trends(pool, test).concat([board(pool)]), 'hJX');

  /* ---------- Salti, prima di saltare: le sedute già fatte con il test scelto ---------- */
  V.past = (el, test) => {
    const all = A.loaded ? past(A.athlete().id, false) : [], pool = all.filter(s => s.startedAt >= Date.now() - 365 * DAY), R = sums(pool, test), hide = () => { el.innerHTML = ''; el.classList.add('hide'); };
    if (!R.length) { const b = board(pool); if (!b) { hide(); return; } el.innerHTML = '<div id="jPg"></div>'; el.classList.remove('hide'); grid(el.firstChild, [b], 'jP'); return; }
    const l = R[R.length - 1], s = pool.find(q => q.id === l.id), js = s.jumps.filter(j => j.test === test && free(j)), top = R.reduce((a, b) => b.sm.best >= a.sm.best ? b : a), bef = R.slice(0, -1).slice(-A.set.jump.baseN), m = bef.length ? S.mean(bef.map(r => r.sm.best)) : NaN;
    const st = [['Ultima, ' + U.date(l.t), U.n(l.sm.best * 100, 1), 'cm']].concat(bef.length ? [['Sul tuo solito', sg(up(l.sm.best, m)), '%'], ['Record, ' + U.date(top.t), U.n(top.sm.best * 100, 1), 'cm']] : [], U.isNum(l.sm.rsiMean) ? [['RSI medio, ultima', U.n(l.sm.rsiMean, 2), ''], ['Contatto medio, ultima', U.int(l.sm.tcMean * 1000), 'ms']] : [], [['Sedute in un anno', String(R.length), '']]);
    el.classList.remove('hide'); el.innerHTML = `<div class="blk-h"><div><h3>${esc(nm(test))}: le tue sedute</h3><p>Salto migliore${bef.length ? `. Solito: media ${bef.length === 1 ? 'della seduta prima' : 'delle ' + bef.length + ' sedute prima'}` : ''}</p></div></div>${A.dayBtn(A.athlete().id) ? `<p style="margin:0 0 10px">${A.dayBtn(A.athlete().id)}</p>` : ''}<div class="stats">${st.map(([a, v, u]) => `<div><b>${v}<small>${u}</small></b><span>${esc(a)}</span></div>`).join('')}</div><div id="jPg" style="margin-top:18px"></div>`;
    const rs = R.map(r => [r.t, r.sm.rsiMean]).filter(p => U.isNum(p[1])), T = trends(pool, test);
    grid(document.getElementById('jPg'), [T.shift(), heights(js, test, l.t)].concat(js.some(j => j.tc > 0) ? [rsiMap(js, test), rs.length > 1 ? { t: 'RSI', p: 'Media della seduta: altezza di volo / tempo di contatto', d: e => line(e, rs, 'RSI', 2, '') } : null] : [], T, [board(pool)]), 'jP');
  };
})();
