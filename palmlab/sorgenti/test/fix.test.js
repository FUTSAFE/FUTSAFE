// Correzioni a mano: togliere e aggiungere ripetizioni, dividere, unire, togliere e aggiungere serie; effetto sui calcoli
const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js', 'fix.js']), X = PL.Fix; let bad = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; }, T0 = 1.79e12, near = (a, b, t) => Math.abs(a - b) <= t;
const rep = (i, mv, x = {}) => ({ i, mv, mpv: mv * 1.03, pv: mv * 1.5, rom: 500, dur: .5 / mv, mpk: 9.8 * mv, ppk: 16 * mv, t: T0 + i * 4000, curve: { o: 5, v: [i], p: [i] }, ...x });
const set = (id, load, vs, x = {}) => ({ id, n: 1, athleteId: 'a', exerciseId: 'sq', load, bodyMass: 80, bwPct: 0, startedAt: T0, reps: vs.map((v, k) => rep(k + 1, v)), ...x });
const sess = (...sets) => X.renum({ id: 's', type: 'vbt', startedAt: T0, sets }), V = s => s.reps.map(r => r.mv ?? '·').join(' '), I = s => s.reps.map(r => r.i).join('');
// ripetizioni
let a = X.reps(set('a', 100, [.6, .59, .3, .55, .5]), { off: [3] });
ok(V(a) === '0.6 0.59 0.55 0.5' && I(a) === '1234' && a.reps[2].curve.v[0] === 4, 'tolta la terza: le altre si rinumerano e ognuna tiene la sua curva');
a = X.reps(set('a', 100, [.6, .59, .57]), { add: [0, .5] });
ok(V(a) === '0.6 0.59 0.57 · 0.5' && I(a) === '12345' && a.reps[3].man && a.reps[4].mpv === .5 && !a.reps[0].man, 'due aggiunte in fondo: una senza velocità, una con');
a = X.reps(set('a', 100, [.6, .59, .57]), { add: [0], at: 'start', off: [3] }); ok(V(a) === '· 0.6 0.59' && I(a) === '123', 'una aggiunta all’inizio e una tolta insieme');
a = set('a', 100, [.6, .58, .57]); a.reps.push(rep(4, .4, { rom: 200 })); PL.markPartials(a, .85); const was = a.reps[3].partial; X.reps(a, { off: [1] }); ok(was && a.reps[2].partial, 'le parziali si ricalcolano sulla serie corretta');
a = set('a', 100, [.6, .58, .57]); a.reps = [rep(1, .9, { rom: 200 }), rep(2, .9, { rom: 200 }), rep(3, .6), rep(4, .58)]; PL.markPartials(a, .85); X.reps(a, { off: [1, 2] }); ok(!a.reps.some(r => r.partial), 'tolti due movimenti corti, le ripetizioni piene restano piene');
// chiusura automatica
const cl = () => { const s = set('a', 100, [.6, .5, .4, .29, .28], { closed: { rep: 4, reps: [4], by: 'v', lim: .3, metric: 'mv', val: .29 } }); s.reps[4].after = true; return s; };
a = X.reps(cl(), { off: [1] }); ok(a.closed.rep === 3 && a.closed.reps[0] === 3 && a.reps[3].after, 'la chiusura automatica segue la sua ripetizione');
a = X.reps(cl(), { off: [4] }); ok(!a.closed && !a.reps.some(r => r.after), 'tolta la ripetizione che ha chiuso la serie: la serie risulta aperta');
// dividere
let s = sess(set('a', 100, [.7, .69, .68, .6, .59, .58], { rpe: 8, ftKey: 'k1' }), set('b', 120, [.5, .48])), b = X.split(s, s.sets[0], 4);
ok(s.sets.length === 3 && s.sets.map(x => x.n).join('') === '123' && V(s.sets[0]) === '0.7 0.69 0.68' && V(b) === '0.6 0.59 0.58' && I(b) === '123' && b.id !== 'a' && s.sets[2].id === 'b', 'divisa dalla quarta: tre serie numerate da 1');
ok(b.startedAt > s.sets[0].startedAt && near(b.startedAt, T0 + 16000 - 500 / .6, 2) && b.rpe === 8 && s.sets[0].rpe === undefined && s.sets[0].ftKey === 'k1' && b.ftKey === undefined, 'la seconda ha la sua ora d’inizio e l’RPE');
ok(X.split(s, s.sets[2], 1) === null && s.sets.length === 3, 'non si divide dalla prima ripetizione');
s = sess(cl()); b = X.split(s, s.sets[0], 3); ok(!s.sets[0].closed && b.closed.rep === 2 && b.reps[2].after, 'divisa prima della chiusura: la chiusura va con la seconda');
s = sess(cl()); b = X.split(s, s.sets[0], 5); ok(s.sets[0].closed.rep === 4 && !b.closed && !b.reps[0].after, 'divisa dopo la chiusura: la chiusura resta alla prima');
s = sess(set('a', 100, [.7, .6], { reps: [1, 2].map(i => rep(i, .7 - i * .05, { t: undefined })) })); b = X.split(s, s.sets[0], 2); ok(b.startedAt === T0 && b.n === 2, 'senza l’ora delle ripetizioni (FightTech): stessa ora, dopo la prima');
// unire
s = sess(set('a', 100, [.7, .69, .68]), set('b', 100, [.6, .59], { rpe: 9, ftKey: 'k2' }), set('c', 120, [.5])); a = X.join(s, s.sets[0], s.sets[1]);
ok(s.sets.length === 2 && V(a) === '0.7 0.69 0.68 0.6 0.59' && I(a) === '12345' && a.rpe === 9 && s.sets[1].n === 2 && s.ftGone.join() === 'k2', 'unite: cinque ripetizioni in fila, le serie si rinumerano, la chiave di FightTech si ricorda');
s = sess(set('a', 100, [.7, .69, .68, .6, .59])); PL.markPartials(s.sets[0], .85); const o = JSON.stringify(s.sets[0].reps); X.split(s, s.sets[0], 3); X.join(s, s.sets[0], s.sets[1]); ok(JSON.stringify(s.sets[0].reps) === o, 'dividere e poi riunire riporta alle stesse ripetizioni');
// togliere e aggiungere
s = sess(set('a', 60, [1]), set('b', 80, [.8], { ftKey: 'x' }), set('c', 100, [.6])); X.drop(s, s.sets[1]); ok(s.sets.map(x => x.id + x.n).join() === 'a1,c2' && s.ftGone[0] === 'x', 'tolta la seconda: restano 1 e 2');
s = sess(set('a', 60, [1]), set('c', 100, [.6], { startedAt: T0 + 2e5 })); b = X.add(s, { athleteId: 'a', exerciseId: 'sq', load: 80, bodyMass: 80, bwPct: 0, vs: [.8, 0, 0] }, 1);
ok(s.sets.map(x => x.load + ':' + x.n).join() === '60:1,80:2,100:3' && V(b) === '0.8 · ·' && b.startedAt > T0 && b.startedAt < T0 + 2e5 && b.man, 'aggiunta tra due serie: prende il numero 2 e un’ora in mezzo');
X.add(s, { athleteId: 'a', exerciseId: 'sq', load: 40, vs: [0] }, 0); ok(s.sets[0].load === 40 && s.sets[0].n === 1 && s.sets[3].n === 4, 'aggiunta prima di tutte');
// calcoli con ripetizioni non misurate
a = X.reps(set('a', 100, [.62, .61, .58, .55, .50, .45]), { add: [0, 0] }); const m = PL.setSummary(a, {}), l = PL.liveVL(a, {});
ok(m.nv === 6 && m.n === 8 && m.last === .45 && near(m.vl, 1 - .45 / .62, 1e-9) && l[7] === null && l[8] === null && m.mp > 0 && m.romMed === 500, 'riepilogo: 6 misurate su 8, velocità e potenza dalle misurate');
b = { ...set('b', 100, []), reps: [X.rep(0), X.rep(0)] }; X.renum({ sets: [b] }); const e = PL.setSummary(b, {}); ok(e.nv === 0 && e.n === 2 && PL.validReps(b, true).length === 0, 'serie senza velocità: conta le ripetizioni e basta');
const O = { vFail: .30, eq: 'squat' }, d0 = PL.D.set(set('a', 100, [.62, .61, .58, .55, .50, .45]), O), d1 = PL.D.set(X.reps(set('a', 100, [.62, .61, .58, .55, .50, .45]), { add: [0], at: 'start' }), O), d2 = PL.D.set(X.reps(set('a', 100, [.62, .61, .58, .55, .50, .45]), { add: [0, 0, 0, 0] }), O);
ok(d1.n === 7 && d1.pos.join('') === '234567' && d1.N > d0.N + .5 && d1.N < d0.N + 2.5, `una persa all’inizio: il cedimento passa dalla ${d0.N.toFixed(1)}ª alla ${d1.N.toFixed(1)}ª`); ok(d2.n === 10 && d2.N >= 9.5 && d2.pos.length === 6, `quattro perse in fondo: il cedimento non può venire prima (${d2.N.toFixed(1)}ª)`);
const r = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [{ load: 100, v: .5, mv: .5, mpv: .5 }], sets: [{ ...X.reps(set('a', 100, [.5, .48, .46]), { add: [0, 0] }), rpe: 9 }] }); ok(r.best.reps === 5, 'con l’RPE contano anche le ripetizioni aggiunte');
console.log(bad ? bad + ' FALLITI' : 'TUTTI I TEST SUPERATI'); process.exit(bad ? 1 : 0);
