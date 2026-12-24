// RM coerenti con le ripetizioni fatte, e separati per ROM
const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js']), D = PL.D; let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; }, near = (a, b, t) => Math.abs(a - b) <= t;
const mk = (load, vs, rom = 500, x = {}) => ({ load, athleteId: 'a', exerciseId: 'sq', reps: vs.map((v, i) => ({ i: i + 1, mv: v, mpv: v * 1.03, rom })), ...x }), O = { vFail: .30, eq: 'squat' }, pt = (load, v) => ({ load, v, mv: v, mpv: v }), est = (sets, x = {}) => PL.oneRM({ mvt: .3, eq: 'squat', metric: 'mv', pts: [], sets, floor: D.floor(sets, O), ...x });
// il caso segnalato: 10 ripetizioni chiuse a 115 kg, mentre la velocità direbbe 8RM = 115
const ten = mk(115, [.52, .51, .50, .50, .49, .48, .48, .48, .47, .47]), one = 115 / PL.rmPct(8, 'squat') * 100; let r = est([ten], { pts: [pt(115, PL.eqVel('squat', 'mv', PL.rmPct(8, 'squat')))] }), fl = D.floor([ten], O);
const eq = r.list.find(q => q.key === 'eq'); ok(eq.up && eq.kg > one + 3, `velocità: 1RM ${one.toFixed(1)} kg, cioè 115 = 8RM; dopo il vincolo ${eq.kg.toFixed(1)} kg`);
const f = D.bound(k => PL.rmLoad(r.best, k, 'squat', 0), fl), L = [1, 3, 4, 6, 8, 10].map(k => [k, f(k).kg]); ok(near(f(10).kg, 115, 1e-6) && f(8).kg > 118 && L.every((q, i) => !i || q[1] < L[i - 1][1]), '10 ripetizioni a 115 kg: ' + L.map(q => `${q[0]}RM ${q[1].toFixed(1)}`).join(', '));
// a caso: nessun kRM sotto un carico fatto per k ripetizioni, valori in ordine, dentro l'intervallo
let sd = 5; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647; let e = 0, up = 0;
for (let t = 0; t < 4000; t++) {
  const sets = Array.from({ length: 1 + Math.floor(R() * 5) }, () => { const n = 1 + Math.floor(R() * 18), a = .4 + R() * .6, d = R() * .4; return mk(40 + Math.floor(R() * 40) * 2.5, Array.from({ length: n }, (_, i) => a * (1 - d * i / n)), 500, R() < .3 ? { rpe: 6 + Math.floor(R() * 5) } : {}); }), fl = D.floor(sets, O), c = D.pick(sets, O), top = sets.reduce((a, s) => s.load > a.load ? s : a), x = est(sets, { pts: [pt(top.load, top.reps[0].mv)], drop: c && D.good(c) ? { ...(q => ({ kg: q.kg, se: (q.hi - q.lo) / 2 }))(D.load(c.d, 1, c.q)), load: c.set.load, reps: c.d.n, N: c.d.N, n: 1, good: true } : null });
  for (const g of [c && (k => D.load(c.d, k, c.q)), x.best && (k => PL.rmLoad(x.best, k, 'squat', 0))].filter(Boolean)) { const b = D.bound(g, fl); let prev = Infinity; for (let k = 1; k <= 12; k++) { const q = b(k); if (q.up) up++; if (sets.some(s => s.reps.length >= k && q.kg < s.load - 1e-6) || q.kg > prev + 1e-6 || q.lo > q.kg + 1e-6 || q.hi < q.kg - 1e-6) e++; prev = q.kg; } }
  if (x.list.some(q => q.kg < fl.kg - 1e-6)) e++;
}
ok(e === 0 && up > 1000, `4000 sedute a caso: ${e} contraddizioni con le ripetizioni fatte (${up} valori alzati)`);
// ordine dei metodi: ripetizioni, poi velocità, poi minimo
r = est([mk(115, ten.reps.map(q => q.mv), 500, { rpe: 8 })], { pts: [pt(115, .52)] }); ok(r.best.key === 'reps' && near(r.best.kg, 115 / PL.rmPct(12, 'squat') * 100, 1e-6), `10 ripetizioni con RPE 8: 115 kg è il 12RM, 1RM ${r.best.kg.toFixed(1)}`);
r = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [pt(60, .5)], sets: [mk(60, [.5, .5, .49, .49])], floor: D.floor([mk(60, [.5, .5, .49, .49])], O) }); ok(r.best.key === 'min' && !r.best.good && r.best.reps === 4, 'niente velocità, RPE o calo: resta il minimo delle ripetizioni fatte, segnato come tale');
ok(D.floor([mk(40, Array(30).fill(.6))], O).c === null && D.floor([mk(40, Array(30).fill(.6))], O).hard(10) === 40, '30 ripetizioni: valgono come minimo per ogni RM, senza estrapolare l’1RM');
const ex = mk(115, ten.reps.map(q => q.mv)); ex.reps[9].excl = true; ex.reps[8].partial = true; ok(D.count(ex, O) === 8 && near(D.load(D.floor([ex], O).c.d, 8, { load: 115, eq: 'squat' }).kg, 115, 1e-9), 'escluse e parziali non sono ripetizioni fatte');
// ROM
const s6 = mk(100, [.6, .59], 600), s5 = mk(120, [.6, .59], 498), s0 = mk(90, [.6], null); ok(PL.setRom(s6) === 600 && PL.inRom(s6, { a: 550, b: 650 }) && !PL.inRom(s5, { a: 550, b: 650 }) && PL.inRom(s0, { a: 550, b: 650 }) && PL.inRom(mk(1, [.5], 550), { a: 550, b: 650 }) && !PL.inRom(mk(1, [.5], 650), { a: 550, b: 650 }), 'serie divise per ROM; senza ROM valgono per tutte');
const P = PL.lvPoints([{ id: 's', startedAt: 1, sets: [s6, s5] }], { exerciseId: 'sq', athleteId: 'a', metric: 'mv', rom: { a: 450, b: 550 } }); ok(P.length === 1 && P[0].load === 120, 'anche il profilo carico-velocità usa solo quella ROM');
console.log(bad ? bad + ' FALLITI' : 'TUTTI I TEST SUPERATI'); process.exit(bad ? 1 : 0);
