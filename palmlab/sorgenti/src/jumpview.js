/* PalmLab · grafici dei salti: seduta in corso (Salti), seduta archiviata e andamento (Storico). Ognuno compare solo quando ha i dati che gli servono. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, J = PL.J, D = PL.D, X = A.extra, DAY = 864e5, esc = U.esc;
  const V = A.jumpViz = {}, INK = 'var(--ink)', ACC = 'var(--acc)', GREY = 'var(--ink3)', cm = j => j.h * 100, up = (a, b) => (a / b - 1) * 100;
  const sg = (x, d = 1) => (x < 0 ? '−' : '+') + U.n(Math.abs(x), d), nm = t => J.TESTS[t].name;
  const free = j => !(j.load > 0), isDemo = A.isDemo;
  const tdom = xs => { const a = Math.min(...xs), b = Math.max(...xs), p = Math.max((b - a) * 0.06, 2 * DAY); return { time: 1, min: a - p, max: b + p }; };

  /* un riquadro per grafico. it: [{ t: titolo, p: riga sotto, d: el => disegna }] */
  const grid = (el, it, pre) => {
    it = it.filter(Boolean); el.classList.toggle('hide', !it.length); if (!it.length) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="rgrid jg">${it.map((q, i) => `<div><div class="blk-h"><div><h3>${esc(q.t)}</h3><p>${esc(q.p)}</p></div></div><div class="chart" id="${pre}${i}" style="min-height:200px"></div></div>`).join('')}</div>`;
    A.stage(pre, it.map((q, i) => [i, () => { const c = document.getElementById(pre + i); if (c) q.d(c); }]));
  };
  /* sedute dello stesso atleta; quelle simulate si confrontano solo tra loro */
  const past = (ath, demo, skip) => A.sessions.filter(s => s.type === 'jump' && s.athleteId === ath && s.id !== skip && isDemo(s) === demo);
  const sums = (ss, test) => ss.map(s => ({ t: s.startedAt, id: s.id, sm: J.summary(s.jumps.filter(j => j.test === test && free(j))) })).filter(r => r.sm.n).sort((a, b) => a.t - b.t);
  /* test di una gamba alla volta: { t, L, R } migliori in cm, e la differenza con il segno (positiva: più forte la destra) */
  const isSide = t => !!J.TESTS[t].side, legs = (ss, test, f = cm, top = S.max) => ss.map(s => { const v = d => { const q = J.counted(s.jumps.filter(j => j.test === test && j.side === d)).map(f).filter(U.isNum); return q.length ? top(q) : NaN; }; return { t: s.startedAt || s.t, L: v('L'), R: v('R'), a: J.asym(J.counted(s.jumps.filter(j => j.test === test && j.side === 'L')).concat(J.counted(s.jumps.filter(j => j.test === test && j.side === 'R')))) }; }).filter(r => U.isNum(r.L) || U.isNum(r.R)).sort((a, b) => a.t - b.t);
  /* che cosa si segue nel tempo: di solito il salto migliore; l'RSI nei rimbalzi contati, la potenza nei salti continui, la rigidità nei pogo.
     { pts, name, d, unit, p: che cos'è, all: tutti i salti } */
  const track = (ss, test) => {
    const Q = J.TESTS[test], R = sums(ss, test), of = f => R.map(r => [r.t, f(r.sm)]).filter(p => U.isNum(p[1])); let q;
    if (Q.hops) q = { pts: of(sm => sm.rsiTest), name: RSI(test)[0], d: 2, unit: '', p: RSI(test)[0] + ', prova migliore di ogni seduta' };
    else if (test === 'RJ') { const e = R.filter(r => r.sm.endure), len = e.length ? e[e.length - 1].sm.endure.dur : 0; q = { pts: e.filter(r => Math.abs(r.sm.endure.dur - len) <= 0.2 * len).map(r => [r.t, r.sm.endure.p]), name: 'potenza media', d: 1, unit: 'W/kg', p: `Potenza media, formula di Bosco. Solo prove di circa ${U.int(len)} s, come l’ultima` }; }
    else if (test === 'POG') q = { pts: of(sm => sm.kMean / 1000), name: 'rigidità', d: 1, unit: 'kN/m', p: 'Rigidità media di ogni seduta. Vale tra sedute con la stessa frequenza' };
    return q && q.pts.length ? q : Object.assign(jumpPts(ss, test), { name: 'migliore', d: 1, unit: 'cm', p: KEY, h: true });
  };
  /* RSI della seduta: quello del test (10/5, 5 balzi, CMJ + rimbalzo) o la media dei salti */
  const rsiOf = sm => (J.TESTS[(sm.bestJump || {}).test] || {}).hops ? sm.rsiTest : sm.rsiMean, RSI = t => ({ RJT: ['RSI 10/5', 'Prova migliore di ogni seduta: media dei cinque RSI più alti'], RJ5: ['RSI dei 4 balzi', 'Prova migliore di ogni seduta'], CRJ: ['RSI del rimbalzo', 'Prova migliore di ogni seduta'] }[t] || ['RSI', 'Media della seduta: altezza di volo / tempo di contatto']);
  /* ---------- una misura nel tempo ----------
     Tutti i dati si vedono (punti piccoli: le singole prove; grandi: il valore della seduta); sopra, l'andamento robusto e la fascia dell'errore tipico.
     pts: [[t, valore, { mean, n }]], o: { d: decimali, unit, all: [[t, valore]], h, name, color } */
  const time = V.time = (el, pts, o) => {
    const T = D.trend(pts), ch = D.change(pts, A.set.jump.baseN), f = v => U.n(v, o.d), u = o.unit ? ' ' + o.unit : '', last = pts[pts.length - 1], xs = pts.map(p => p[0]); if (T && ch) T.sd = ch.te;
    C.xy(el, { h: o.h || 220, series: (T ? X.trendLines(T, ACC, true) : []).concat(o.all ? [{ type: 'dots', color: GREY, r: 2.4, pts: o.all }] : [], [{ type: T ? 'dots' : 'line', marks: true, r: 4, name: o.name, color: INK, pts }, { type: 'line', color: 'none', end: f(last[1]), pts: [last] }]),
      x: tdom(xs), y: { unit: o.unit }, tipX: x => { const p = pts.find(q => q[0] === x), m = p[2]; return [{ v: f(p[1]) + u, l: o.name }].concat(m && m.n > 1 ? [{ v: f(m.mean) + u, l: 'media di ' + m.n }] : [], T ? [{ v: f(T.at(x)) + u, l: 'andamento' }] : []); }, aria: `${o.name}: ultimo valore ${f(last[1])}${u}` });
  };
  /* che cosa si può dire: errore tipico, differenza minima reale, ultima seduta con il suo intervallo */
  const sgn = (x, d) => (+Math.abs(x).toFixed(d) === 0 ? '' : x < 0 ? '−' : '+') + U.n(Math.abs(x), d);
  V.say = (pts, o) => {
    const c = D.change(pts, A.set.jump.baseN), u = o.unit ? ' ' + o.unit : ''; if (!c) return pts.length > 1 ? 'Con sei sedute vicine nel tempo compaiono l’errore tipico e la differenza minima reale.' : ''; const l = c.last;
    return `Errore tipico da una seduta all’altra: ${U.n(c.te, o.d)}${u}${o.pct === false ? '' : ` (${U.n(c.cv * 100, 1)}%)`}. Due sedute sono diverse davvero, al 95%, da ${U.n(c.mdc, o.d)}${u} in su. Ultima: ${sgn(l.d, o.d)}${u} sulla media delle ${c.k} prima, IC 95% da ${sgn(l.lo, o.d)} a ${sgn(l.hi, o.d)}: ${l.real ? (l.d > 0 ? 'aumento reale' : 'calo reale') : 'entro la tua variabilità'}.`;
  };
  const line = (el, pts, name, d, unit) => time(el, pts, { name, d, unit, h: 200 });
  /* il migliore di ogni seduta, con tutti i salti */
  const jumpPts = (ss, test) => { const R = sums(ss, test), by = new Map(ss.map(s => [s.id, s])); return { R, pts: R.map(r => [r.t, r.sm.best * 100, { mean: r.sm.mean * 100, n: r.sm.n }]), all: R.flatMap(r => J.counted(by.get(r.id).jumps.filter(j => j.test === test && free(j))).map(j => [r.t, cm(j)])) }; };
  const KEY = 'Punti piccoli: tutti i salti; grandi: il migliore; linea: andamento; fascia: ± errore tipico';
  /* riquadro principale di un test: grafico e lettura */
  V.main = (el, ss, test) => {
    if (isSide(test)) {
      const R = legs(ss, test), L = [['L', 'Sinistra', INK], ['R', 'Destra', ACC]].map(([k, n, c]) => [n, c, R.map(r => [r.t, r[k]]).filter(p => U.isNum(p[1]))]).filter(q => q[2].length); if (!L.length) { el.innerHTML = ''; return false; }
      el.innerHTML = `<div class="blk-h"><div><h3>${esc(nm(test))} nel tempo</h3><p>Salto migliore di ogni seduta, per gamba, e andamento</p></div></div><div class="chart" id="${el.id}C"></div>${L.map(q => { const t = V.say(q[2], { d: 1, unit: 'cm' }); return t ? `<p class="read"><b>${q[0]}.</b> ${esc(t)}</p>` : ''; }).join('')}`;
      pair('', '', L).d(document.getElementById(el.id + 'C')); return true;
    }
    const q = track(ss, test); if (!q.pts.length) { el.innerHTML = ''; return false; }
    el.innerHTML = `<div class="blk-h"><div><h3>${esc(nm(test))} nel tempo</h3><p>${esc(q.p)}</p></div></div><div class="chart" id="${el.id}C"></div><p class="read">${esc(V.say(q.pts, q))}</p>`;
    time(document.getElementById(el.id + 'C'), q.pts, { name: q.name, d: q.d, unit: q.unit, all: q.all, h: 260 }); return true;
  };

  /* ---------- pezzi ---------- */
  const recent = (cur, ss, test) => {
    if (isSide(test)) { const R = legs(ss.filter(s => s.startedAt < cur.t), test).slice(-9); if (!R.length) return null; const q = R.concat(legs([{ startedAt: cur.t, jumps: cur.jumps }], test)); return pair(nm(test) + ', ultime sedute', 'Salto migliore di ogni seduta, per gamba, in cm', [['Sinistra', INK, 'L'], ['Destra', ACC, 'R']].map(([n, c, k]) => [n, c, q.map(r => [r.t, r[k]]).filter(p => U.isNum(p[1]))]).filter(x => x[2].length)); }
    const K = track(ss.filter(s => s.startedAt < cur.t).concat([{ id: 'ora', startedAt: cur.t, jumps: cur.jumps }]), test);
    if (!K.h) { const q = K.pts.slice(-10), was = q.slice(0, -1); return !was.length || q[q.length - 1][0] !== cur.t ? null : { t: nm(test) + ', ultime sedute', p: `${K.name[0].toUpperCase() + K.name.slice(1)}${K.unit ? ', in ' + K.unit : ''}: ${sg(up(q[q.length - 1][1], S.mean(was.map(p => p[1]))))}% sulla media ${was.length === 1 ? 'della volta prima' : 'delle ' + was.length + ' prima'}`, d: el => line(el, q, K.name, K.d, K.unit) }; }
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
    const say = [b.CMJ && b.SJ ? `Il contromovimento aggiunge ${sg(up(b.CMJ, b.SJ))}% allo SJ` : '', b.ABK && b.CMJ ? `le braccia ${sg(up(b.ABK, b.CMJ))}% al CMJ` : ''].filter(Boolean).join('; ');
    return { t: T.map(q => nm(q[0])).join(', '), p: (say || 'Salto migliore') + '. Migliore di ogni test, in cm', d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: T.map(([t, s]) => ({ v: s.best * 100, x: nm(t), fill: t === 'CMJ' ? ACC : INK, label: U.n(s.best * 100, 1), tip: [{ v: U.n(s.best * 100, 1) + ' cm', l: nm(t) }, { v: U.n(s.mean * 100, 1) + ' cm', l: 'media di ' + s.n }] })) }], y: {}, aria: 'Salto migliore per test' }) };
  };
  const rsiMap = (js, test) => {
    const q = js.filter(j => !j.excl && j.tc > 0); if (q.length < 2) return null; const xs = q.map(j => j.tc * 1000), ys = q.map(cm), x0 = Math.max(0, Math.min(...xs) * 0.85), x1 = Math.max(...xs) * 1.1, y0 = Math.max(0, Math.min(...ys) * 0.85), y1 = Math.max(...ys) * 1.12;
    const off = (q[0].h - J.flight(q[0])) * 100, K = A.jumpKey(js), iso = [0.5, 1, 1.5, 2, 2.5, 3, 3.5].map(r => ({ r, a: Math.max(x0, (y0 - off) * 10 / r), z: Math.min(x1, (y1 - off) * 10 / r) })).filter(q => q.z > q.a); /* RSI dal volo, asse con l'altezza di salto */
    return { t: nm(test) + ', altezza e contatto', p: 'Un punto per salto. Linee grigie: stesso RSI; più in alto a sinistra, più reattivo', d: el => C.xy(el, { h: 240, hover: 'pt', series: iso.map(i => ({ type: 'line', color: GREY, w: 1, dash: '3 4', pts: [[i.a, i.a * i.r / 10 + off], [i.z, i.z * i.r / 10 + off]], lab: p => p[0] === i.z ? U.n(i.r, 1) : '' })).concat((isSide(test) ? [['L', 'Sinistra', INK], ['R', 'Destra', ACC]] : [['', 'Salto', INK]]).map(([k, n, c]) => ({ type: 'dots', name: n, color: c, r: 5.5, pts: q.map((j, i) => [j.tc * 1000, cm(j), { j, i }]).filter(p => !k || p[2].j.side === k) }))), legend: K.legend.length && isSide(test) ? K.legend.map(l => Object.assign({ type: 'dot' }, l)) : null, x: { min: x0, max: x1, label: 'Contatto (ms)' }, y: { min: y0, max: y1 }, tip: p => [{ v: 'RSI ' + U.n(p[2].j.rsi, 2), l: 'salto ' + (p[2].i + 1) + K.tip(p[2].j) }, { v: U.n(p[1], 1) + ' cm' }, { v: U.int(p[0]) + ' ms', l: 'contatto' }], aria: 'Altezza e tempo di contatto di ogni salto' }) };
  };
  const perJump = (js, test, k, t, p, d, unit, f = x => x) => {
    const q = js.filter(j => !j.excl && U.isNum(j[k])); if (q.length < 2) return null; const v = q.map(j => f(j[k])), top = Math.max(...v), K = A.jumpKey(js), two = isSide(test);
    return { t: nm(test) + ', ' + t, p, d: el => C.bars(el, { h: 210, groups: [{ label: '', bars: q.map((j, i) => ({ v: v[i], x: i + 1, fill: two ? K.fill(j) : ACC, label: v[i] === top ? U.n(top, d) : '', tip: [{ v: U.n(v[i], d) + (unit ? ' ' + unit : ''), l: 'salto ' + (i + 1) + K.tip(j) }] })) }], legend: two ? K.legend : [], refs: two ? [] : [{ y: S.mean(v), label: 'media ' + U.n(S.mean(v), d) }], y: {}, aria: t + ' per salto' }) };
  };
  /* salti con carico: per ogni seduta e carico il migliore; retta altezza-carico */
  const loads = (ss, test) => {
    const pts = []; for (const s of ss) { const m = new Map(); for (const j of s.jumps) if (j.test === test && !j.excl && U.isNum(j.h)) { const l = j.load || 0; if (!(m.get(l) >= cm(j))) m.set(l, cm(j)); } for (const [l, h] of m) pts.push([l, h, { t: s.startedAt || s.t }]); }
    const ls = new Set(pts.map(p => p[0])); if (ls.size < 2) return null; const f = S.linfit(pts.map(p => [p[0], p[1]])), a = Math.min(...ls), z = Math.max(...ls);
    return { t: nm(test) + ', altezza e carico', p: `Migliore a ogni carico${f && f.b < 0 ? `: ${U.n(-f.b * 10, 1)} cm in meno ogni 10 kg` : ''}`, d: el => C.xy(el, { h: 230, hover: 'pt', series: (f ? [{ type: 'line', color: ACC, w: 2, pts: [[a, f.at(a)], [z, f.at(z)]] }] : []).concat([{ type: 'dots', name: 'Migliore', color: INK, r: 5, pts }]), x: { min: Math.max(0, a - 2), max: z + 3, label: 'Carico (kg)' }, y: {}, tip: p => [{ v: U.n(p[1], 1) + ' cm', l: A.fmt.kg(p[0]) + ' kg' }, { v: U.date(p[2].t) }], aria: 'Altezza del salto in funzione del carico' }) };
  };
  /* salto per salto, per l'ultima seduta */
  const heights = (js, test, when) => { const q = js.filter(j => !j.excl), K = A.jumpKey(js); return !q.length ? null : { t: nm(test) + ', ultima seduta', p: `${U.date(when)}: altezza di ogni salto, in cm${K.note}`, d: el => { const v = q.map(cm), top = Math.max(...v), one = !K.legend.length; C.bars(el, { h: 210, groups: [{ label: '', bars: q.map((j, i) => ({ v: v[i], x: i + 1, fill: one ? (v[i] === top ? ACC : INK) : K.fill(j), hollow: K.hollow(j), label: K.top.has(j) || (one && v[i] === top) ? U.n(v[i], 1) : '', tip: [{ v: U.n(v[i], 1) + ' cm', l: 'salto ' + (i + 1) + K.tip(j) }].concat(j.boxH > 0 ? [{ v: A.fmt.kg(j.boxH) + ' cm', l: 'rialzo' }] : [], j.tc > 0 ? [{ v: U.int(j.tc * 1000) + ' ms', l: 'contatto' }] : []) })) }], legend: K.legend, refs: one && q.length > 1 ? [{ y: S.mean(v), label: 'media ' + U.n(S.mean(v), 1) }] : [], y: {}, aria: 'Altezza di ogni salto dell’ultima seduta' }); } }; };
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
    grid(el, tests.flatMap(t => { const js = s.jumps.filter(j => j.test === t), f = js.filter(free); return js.length ? [recent(cur, ss, t), J.TESTS[t].rb || isSide(t) ? null : loss(f, t)].concat(contact(js, t), [js.some(j => j.load > 0) ? loads(near, t) : null, new Set(js.map(j => j.boxH)).size > 1 ? null : boxes(near, t)]) : []; }).concat([compare(s.jumps)]), pre);
  };

  /* due misure con la stessa unità: punti e andamento di ognuna, nome e ultimo valore a destra */
  const pair = (t, p, L, d = 1, unit = 'cm') => ({ t, p, d: el => C.xy(el, { h: 220, series: L.flatMap(([n, color, pts]) => { const T = D.trend(pts); return (T ? X.trendLines(T, color, false) : []).concat([{ type: T ? 'dots' : 'line', marks: true, r: 3, name: n, color, pts }, { type: 'line', color: 'none', end: `${n} ${U.n(T ? T.at(pts[pts.length - 1][0]) : pts[pts.length - 1][1], d)}`, pts: [[pts[pts.length - 1][0], T ? T.at(pts[pts.length - 1][0]) : pts[pts.length - 1][1]]] }]); }), x: tdom(L.flatMap(q => q[2].map(z => z[0]))), y: { unit }, aria: L.map(q => q[0]).join(' e ') + ' per seduta' }) });
  /* tutte le sedute in fila: dove cade l'ultima */
  const spread = (v, test) => {
    const last = v[v.length - 1], less = v.slice(0, -1).filter(x => x < last).length, w = Math.max(...v) - Math.min(...v) > 12 ? 2 : 1, a = Math.floor(Math.min(...v) / w) * w, z = Math.floor(Math.max(...v) / w) * w, bins = []; for (let x = a; x <= z; x += w) bins.push(x);
    return { t: 'Dove sta l’ultima seduta', p: `${nm(test)}: meglio di ${less === 1 ? 'una seduta' : less + ' sedute'} su ${v.length - 1}. Barre: quante sedute a ogni altezza, in cm; azzurro: l’ultima`, d: el => C.bars(el, { h: 210, wide: true, groups: [{ label: '', bars: bins.map(x => { const n = v.filter(q => q >= x && q < x + w).length, me = last >= x && last < x + w; return { v: n, x: w > 1 ? x + '–' + (x + w) : x, fill: me ? ACC : GREY, tip: [{ v: n === 1 ? 'una seduta' : n + ' sedute', l: `da ${x} a ${U.n(x + w - 0.1, 1)} cm` }] }; }) }], y: { whole: 1 }, aria: 'Distribuzione del salto migliore' }) };
  };

  /* ---------- andamento nel periodo ---------- */
  /* profilo forza-velocità di ogni seduta con almeno tre carichi */
  const fvs = (pool, test) => pool.map(s => { const at = A.ath.find(a => a.id === s.athleteId) || {}, js = s.jumps.filter(j => j.test === test), hp = (test === 'CMJ' ? at.hpoC : at.hpo) / 100, q = J.fv(js, { mass: (js.find(j => j.bm > 0) || {}).bm || at.mass, hpo: hp > 0 ? hp : undefined }); return q.ok && q.n > 2 ? [s.startedAt, q] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0]);
  const trendsSide = (pool, test) => {
    const R = legs(pool, test).filter(r => r.a), it = [], d = R.map(r => [r.t, (r.a.strong === 'R' ? 1 : -1) * r.a.pct]);
    if (d.length > 1) it.push({ t: 'Differenza tra le gambe', p: 'In %, sull’altezza di volo media. Sopra lo zero è più forte la destra, sotto la sinistra', d: el => C.xy(el, { h: 200, series: [{ type: 'line', marks: true, r: 4, name: 'differenza', color: INK, pts: d }, { type: 'line', color: 'none', end: sg(d[d.length - 1][1]) + '%', pts: [d[d.length - 1]] }], refs: [{ y: 0, label: '' }], x: tdom(d.map(p => p[0])), y: { min: Math.min(-5, ...d.map(p => p[1] * 1.15)), max: Math.max(5, ...d.map(p => p[1] * 1.15)), unit: '%' }, tipX: x => { const r = R.find(q => q.t === x); return [{ v: U.n(r.a.pct, 1) + '%', l: 'più forte la ' + J.SIDES[r.a.strong] }].concat(r.a.df ? [{ v: r.a.real ? 'reale' : 'entro la variabilità' }] : []); }, aria: 'Differenza tra le gambe a ogni seduta' }) });
    if (J.TESTS[test].tc) { const q = legs(pool, test, j => j.rsi, S.mean), L = [['Sinistra', INK, 'L'], ['Destra', ACC, 'R']].map(([n, c, k]) => [n, c, q.map(r => [r.t, r[k]]).filter(p => U.isNum(p[1]))]).filter(x => x[2].length > 1); if (L.length) it.push(pair('RSI', 'Media di ogni seduta, per gamba', L, 2, '')); }
    return it;
  };
  const trends = (pool, test) => {
    if (isSide(test)) return trendsSide(pool, test);
    const R = sums(pool, test), sj = new Map(sums(pool, 'SJ').map(r => [r.id, r.sm.best * 100])), cj = new Map(sums(pool, 'CMJ').map(r => [r.id, r.sm.best * 100])), it = [], ts = f => R.map(r => [r.t, f(r.sm)]).filter(p => U.isNum(p[1])), two = p => p.length > 1;
    if (test === 'CMJ' || test === 'SJ') {
      const a = jumpPts(pool, 'CMJ').pts, b = jumpPts(pool, 'SJ').pts, both = pool.filter(s => sj.has(s.id) && cj.has(s.id)).sort((p, q) => p.startedAt - q.startedAt).map(s => [s.startedAt, up(cj.get(s.id), sj.get(s.id))]);
      if (two(a) && two(b)) it.push(pair('CMJ e SJ', 'Migliore di ogni seduta e andamento', [['CMJ', ACC, a], ['SJ', INK, b]]));
      if (two(both)) { const c = D.change(both, A.set.jump.baseN); it.push({ t: 'Vantaggio del CMJ sullo SJ', p: `(CMJ − SJ) / SJ. In media ${U.n(S.mean(both.map(p => p[1])), 1)}%${c ? `, ma in una seduta sola oscilla di ± ${U.n(c.te, 1)} punti: guarda la linea, non il singolo giorno` : ''}`, d: el => line(el, both, 'vantaggio', 1, '%') }); }
    }
    if (test === 'DEP') {
      const a = jumpPts(pool, 'DEP').pts, b = jumpPts(pool, 'CMJ').pts;
      if (two(a) && two(b)) it.push(pair('Depth jump e CMJ', 'Migliore di ogni seduta: la distanza dice quanto sfrutti il rialzo', [['Depth', ACC, a], ['CMJ', INK, b]]));
    }
    if (R.length >= 10) it.push(spread(R.map(r => r.sm.best * 100), test));
    const main = track(pool, test), tc = ts(s => s.tcMean * 1000), k = test === 'POG' && !main.h ? [] : ts(s => s.kMean / 1000), hs = main.h ? [] : ts(s => s.best * 100), fv = test === 'CMJ' || test === 'SJ' ? fvs(pool, test) : [];
    if (two(tc)) it.push({ t: 'Tempo di contatto', p: 'Media della seduta, in ms', d: el => line(el, tc, 'Contatto', 0, 'ms') });
    if (two(k)) it.push({ t: 'Rigidità verticale', p: 'Media della seduta, in kN/m', d: el => line(el, k, 'Rigidità', 1, 'kN/m') });
    if (two(hs)) it.push({ t: test === 'CRJ' ? 'Altezza del CMJ' : 'Altezza', p: 'Salto migliore di ogni seduta, in cm', d: el => line(el, hs, 'migliore', 1, 'cm') });
    if (fv.length > 1) for (const [t, p, f, u] of [['Forza massima, F0', 'Dal profilo forza-velocità di ogni seduta, in N/kg', q => q.F0, 'N/kg'], ['Potenza massima dal profilo', 'Dal profilo forza-velocità di ogni seduta, in W/kg', q => q.P, 'W/kg']]) it.push({ t, p, d: el => line(el, fv.map(q => [q[0], f(q[1])]), t.split(',')[0], 1, u) });
    it.push(pool.some(s => s.jumps.some(j => j.test === test && j.load > 0)) ? loads(pool, test) : null, boxes(pool, test)); return it;
  };
  V.trend = (el, pool, test) => { const it = trends(pool, test).concat([board(pool)]), rs = isSide(test) || J.TESTS[test].hops ? [] : sums(pool, test).map(r => [r.t, rsiOf(r.sm)]).filter(p => U.isNum(p[1])); if (rs.length > 1) it.unshift(rsiT(rs, test)); grid(el, it, 'hJX'); };
  const rsiT = (rs, test) => ({ t: RSI(test)[0], p: RSI(test)[1], d: e => line(e, rs, 'RSI', 2, '') });

  /* ---------- Salti, prima di saltare: le sedute già fatte con il test scelto ---------- */
  V.past = (el, test) => {
    const all = A.loaded ? past(A.athlete().id, false) : [], pool = all.filter(s => s.startedAt >= Date.now() - 365 * DAY), R = sums(pool, test), hide = () => { el.innerHTML = ''; el.classList.add('hide'); };
    if (!all.length && A.loaded && !(A.js && A.js.jumps.length)) { el.classList.remove('hide'); el.innerHTML = A.jumpNone(A.athlete()); return; }
    if (!R.length) { const b = board(pool); if (!b) { hide(); return; } el.innerHTML = '<div id="jPg"></div>'; el.classList.remove('hide'); grid(el.firstChild, [b], 'jP'); return; }
    const l = R[R.length - 1], s = pool.find(q => q.id === l.id), js = s.jumps.filter(j => j.test === test && free(j)), lg = isSide(test) ? legs([s], test, j => J.flight(j) * 100, S.mean)[0] : null, K = track(pool, test), P = K.pts, z = P[P.length - 1], top = P.reduce((a, b) => b[1] >= a[1] ? b : a), bef = P.slice(0, -1).slice(-A.set.jump.baseN), m = bef.length ? S.mean(bef.map(p => p[1])) : NaN;
    const st = lg ? [['Volo medio, sinistra', U.n(lg.L, 1), 'cm'], ['Volo medio, destra', U.n(lg.R, 1), 'cm']].concat(lg.a ? [['Differenza', U.n(lg.a.pct, 1), '%']] : []) : [['Ultima, ' + U.date(z[0]), U.n(z[1], K.d), K.unit]].concat(bef.length ? [['Sul tuo solito', sg(up(z[1], m)), '%'], ['Record, ' + U.date(top[0]), U.n(top[1], K.d), K.unit]] : [], U.isNum(l.sm.rsiMean) && !J.TESTS[test].hops ? [['RSI medio, ultima', U.n(l.sm.rsiMean, 2), '']] : [], U.isNum(l.sm.tcMean) ? [['Contatto medio, ultima', U.int(l.sm.tcMean * 1000), 'ms']] : []);
    st.push(['Sedute in un anno', String(R.length), '']); const ch = lg ? null : D.change(P, A.set.jump.baseN); if (ch) st.push(['Errore tipico', U.n(ch.te, K.d), K.unit], ['Differenza reale, da', U.n(ch.mdc, K.d), K.unit]);
    el.classList.remove('hide'); el.innerHTML = `<div class="blk-h"><div><h3>${esc(nm(test))}: le tue sedute</h3><p>${lg ? 'Ultima: ' + U.date(l.t) : K.h ? 'Salto migliore' : esc(K.name[0].toUpperCase() + K.name.slice(1))}${bef.length && !lg ? `. Solito: media ${bef.length === 1 ? 'della seduta prima' : 'delle ' + bef.length + ' sedute prima'}` : ''}</p></div></div>${A.dayBtn(A.athlete().id) ? `<p style="margin:0 0 10px">${A.dayBtn(A.athlete().id)}</p>` : ''}<div class="stats">${st.map(([a, v, u]) => `<div><b>${v}<small>${u}</small></b><span>${esc(a)}</span></div>`).join('')}</div><div id="jPm" style="margin-top:18px"></div><div id="jPg" style="margin-top:18px"></div>${V.how()}`; V.main(document.getElementById('jPm'), pool, test);
    const rs = lg || J.TESTS[test].hops ? [] : R.map(r => [r.t, rsiOf(r.sm)]).filter(p => U.isNum(p[1])), T = trends(pool, test);
    grid(document.getElementById('jPg'), [heights(js, test, l.t)].concat(js.some(j => j.tc > 0) ? [rsiMap(js, test), rs.length > 1 ? rsiT(rs, test) : null] : [], T, [board(pool)]), 'jP');
  };

  const ref = (x, doi) => `<li>${x} <a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi.org/${esc(doi)}</a></li>`;
  V.how = () => `<details style="margin-top:14px"><summary class="d" style="font-size:20px;font-weight:600;cursor:pointer">Come leggere questi grafici</summary><div class="hint" style="max-width:74ch">
    <p>L’errore tipico è quanto il tuo salto migliore cambia da una seduta all’altra senza che sia cambiato niente: deviazione standard delle differenze tra sedute vicine, divisa per √2. Comprende la misura, la tecnica e la giornata. Sotto la differenza minima reale due sedute non si distinguono.</p>
    <p>L’ultima seduta si confronta con la media delle ${A.set.jump.baseN} prima. Se l’intervallo al 95% comprende lo zero il cambiamento può essere un caso; con tante sedute controllate, una su venti risulta «reale» anche quando non lo è: conta di più se si ripete.</p>
    <p>Il vantaggio del CMJ sullo SJ non misura l’energia elastica: secondo Van Hooren e Zolotarjova dipende soprattutto da quanto il contromovimento mette in tensione i muscoli prima della spinta. Uno SJ poco allenato lo gonfia. È il rapporto di due misure, quindi oscilla più di ognuna.</p>
    <p>La potenza stimata dal salto non ha un grafico suo: a peso costante è la stessa curva dell’altezza, in watt.</p>
    <ul class="src">${ref('Errore tipico: Hopkins, 2000.', '10.2165/00007256-200030010-00001')}${ref('Differenza minima reale: Weir, 2005.', '10.1519/15184.1')}${ref('Perché il CMJ è più alto dello SJ: Van Hooren e Zolotarjova, 2017.', '10.1519/JSC.0000000000001913')}${ref('Rapporto CMJ/SJ poco utile per prevedere la prestazione (45 pallavolisti): Kozinc et al., 2021.', '10.3390/ijerph182211754')}</ul></div></details>`;
})();
