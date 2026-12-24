// Calo di velocità nella serie: ripetizioni al cedimento, carichi per 1–10 ripetizioni massime, scelta della serie, medie, coerenza con gli studi
const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js']), D = PL.D; let bad = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; }, near = (a, b, t) => Math.abs(a - b) <= t;
const mk = (load, vs, x = {}) => ({ load, athleteId: 'a', exerciseId: 'sq', reps: vs.map((v, i) => ({ i: i + 1, mv: v, mpv: v * 1.04, rom: 500, ...(x[i + 1] || {}) })) }), O = { vFail: 0.30, eq: 'squat' };
// 1) valori ricalcolati a parte (integrazione fitta in Python)
for (const [l, vs, N, L] of [
  [100, [.62, .61, .58, .55, .50, .45], [9.03, 7.82, 11.13], [[1, 123.1, 116.0, 133.8], [4, 114.0, 110.1, 120.0], [6, 107.5, 104.6, 113.3], [8, 102.4, 99.6, 107.8], [10, 97.8, 95.0, 102.9]]],
  [110, [.41, .40, .38, .36, .35, .34, .33, .32, .31, .30], [10.66, 9.81, 12.29], [[1, 140.8, 132.6, 154.1], [4, 130.4, 126.3, 136.3], [6, 123.0, 120.3, 128.8], [8, 117.1, 114.5, 122.3], [10, 111.9, 109.4, 116.4]]],
  [130, [.42, .38, .31], [3.82, 3.05, 5.23], [[1, 139.6, 134.6, 150.2], [4, 129.2, 126.3, 134.9], [6, 122.0, 119.2, 128.0], [8, 116.1, 113.5, 121.8], [10, 110.9, 107.9, 116.5]]]]) {
  const d = D.set(mk(l, vs), O), r = L.map(([k]) => D.load(d, k, { load: l, eq: 'squat' }));
  ok(d.ok && near(d.N, N[0], .06) && near(d.lo, N[1], .06) && near(d.hi, N[2], .09) && L.every(([, a, b, c], i) => near(r[i].kg, a, .3) && near(r[i].lo, b, .4) && near(r[i].hi, c, .7)), `${l} kg × ${vs.length}: cedimento alla ${d.N.toFixed(1)}ª (${d.lo.toFixed(1)}–${d.hi.toFixed(1)}), ` + r.map(q => `${q.n}RM ${q.kg.toFixed(1)}`).join(', '));
}
// 2) quando la stima non c'è
ok(D.set(mk(100, [.6, .5]), O).why === 'few' && D.set(mk(100, [.6, .59, .57]), O).why === 'small' && D.set(mk(100, [.6, .5, .4]), { eq: 'trap', vFail: null }).why === 'mvt' && !D.set(mk(100, []), O).ok, 'due ripetizioni, calo del 5%, trap bar, serie vuota: nessuna stima, con il motivo');
ok(D.set(mk(100, [.60, .57, .54]), O).ok, 'calo del 10% esatto: la stima parte');
// 3) contano solo le ripetizioni valide e la velocità scelta, mai l'eccentrica
const base = D.set(mk(100, [.62, .61, .58, .55, .50, .45]), O), ex = D.set(mk(100, [.95, .62, .61, .58, .30, .55, .50, .45], { 1: { excl: true }, 5: { partial: true } }), O);
ok(near(ex.N, base.N, 1e-9) && ex.n === 6, 'escluse a mano e parziali non entrano');
const ecc = mk(100, [.62, .61, .58, .55, .50, .45]); ecc.reps.forEach((r, i) => { r.mvEcc = .3 + i * .2; r.pvEcc = 2; r.tEcc = 1; }); ok(D.set(ecc, O).N === base.N, 'la velocità eccentrica non cambia niente');
ok(!near(D.set(mk(100, [.62, .61, .58, .55, .50, .45]), { ...O, metric: 'mpv' }).best, base.best, .01), 'con la MPV si usa la MPV');
// 4) coerenza: carichi in ordine, intervalli attorno al valore, più stretti vicino a N; al N della serie torna il carico sollevato
const q = { load: 100, eq: 'squat' }, w = k => { const r = D.load(base, k, q); return (r.hi - r.lo) / r.kg; }, ks = [1, 3, 4, 6, 8, 10, 12];
ok(ks.every((k, i) => { const r = D.load(base, k, q); return r.lo < r.kg && r.kg < r.hi && (!i || r.kg < D.load(base, ks[i - 1], q).kg); }), 'carichi decrescenti dal 1RM al 12RM, sempre dentro il loro intervallo');
ok(near(D.load(base, base.N, q).kg, 100, 1e-9) && w(9) < w(4) && w(4) < w(1), `al cedimento stimato torna il carico della serie; intervallo ±${(w(9) * 50).toFixed(1)}% al 9RM, ±${(w(1) * 50).toFixed(1)}% all’1RM`);
ok(near(D.load(base, 1, { load: 20, eq: null, body: 80 }).kg + 80, D.load(base, 1, { load: 100, eq: null }).kg, 1e-9), 'trazioni: conta tutto il corpo, il risultato è la zavorra');
// più vicino al cedimento, più stretto
const v = (N, p = 1.55, v0 = .62) => i => v0 - (v0 - .30) * Math.pow(i / N, p), wid = n => { const f = v(10), s = Array.from({ length: n }, (_, i) => f(i + 1)); return D.width(D.set(mk(100, s), O), q); };
ok(wid(4) > wid(6) && wid(6) > wid(8) && wid(8) >= wid(10) * .98, `intervallo dell’1RM con 4, 6, 8, 10 ripetizioni su 10: ${[4, 6, 8, 10].map(n => '±' + (wid(n) * 100).toFixed(0) + '%').join(', ')}`);
// 5) nAt è l'inverso di rmPct, anche oltre la tabella
ok([99, 95, 87.3, 74, 61, 55, 45].every(p => ['bench', null].every(e => near(PL.rmPct(PL.nAt(p, e), e, 0, true), p, 1e-9))) && Number.isNaN(PL.rmPct(30)), 'ripetizioni ↔ % 1RM: andata e ritorno');
// 6) forma del calo: % di ripetizioni completate a ogni perdita di velocità, come negli studi
const f = (vl, vm, p) => Math.min(1, Math.pow(vl / vm, 1 / p)), rms = a => Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length), P0 = Math.exp(D.MU);
const VL = [.10, .15, .20, .25, .30, .35, .40, .45, .50], J70 = [30.8, 42.5, 49.6, 57.9, 69.5, 76.6, 82.7, 89.6, 88.4], J80 = [40.4, 46.4, 55.9, 65.8, 72.4, 79.4, 84.0, 89.8, 95.9], R60 = [22.7, 30.3, 37.7, 44.7, 51.4, 57.7, 63.7, 69.3, 74.7];
const e70 = rms(VL.map((x, i) => f(x, .617, P0) - J70[i] / 100)), e80 = rms(VL.map((x, i) => f(x, .552, P0) - J80[i] / 100)), eb = rms(VL.map((x, i) => f(x, .813, P0) - R60[i] / 100));
ok(e70 < .06 && e80 < .06 && eb < .04, `ripetizioni completate secondo la curva media contro gli studi: squat 70% ${(e70 * 100).toFixed(1)} punti, squat 80% ${(e80 * 100).toFixed(1)}, panca 60% ${(eb * 100).toFixed(1)}`);
// 7) persone simulate: forma, velocità di cedimento, resistenza e rumore propri; errore e copertura dell'intervallo
let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
for (const [stop, eMax] of [[.10, 9], [.20, 9], [.35, 8.5]]) {
  const e = [], w2 = []; let inn = 0;
  while (e.length < 1200) {
    const rel = .70 + .18 * rnd(), z = gs(), p = Math.exp(D.MU + D.SP * gs()), vf = .30 + .04 * gs(), v0 = Math.max(.30 + (1 - rel) * 1.45 + .06 * gs(), vf + .06); let N = 1; while (N < 40 && PL.rmPct(N + 1, null, z, true) > rel * 100) N += 1; if (PL.rmPct(N + .5, null, z, true) > rel * 100) N++;
    const vs = []; for (let i = 1; i <= N; i++) { vs.push(v0 - (v0 - vf) * Math.pow(i / N, p) + .035 * gs()); if (i >= 3 && 1 - vs[i - 1] / Math.max(...vs) >= stop) break; }
    const d = D.set(mk(100 * rel, vs), { vFail: .30 }); if (!d.ok) continue; const r = D.load(d, 1, { load: 100 * rel }); e.push(Math.log(r.kg / 100)); w2.push((r.hi - r.lo) / 2 / r.kg); if (r.lo <= 100 && 100 <= r.hi) inn++;
  }
  const m = e.reduce((a, b) => a + b, 0) / e.length, s = Math.sqrt(e.reduce((a, b) => a + (b - m) ** 2, 0) / e.length), W = w2.reduce((a, b) => a + b, 0) / w2.length;
  ok(Math.abs(m) < .03 && s * 100 < eMax && inn / e.length > .64 && inn / e.length < .97, `serie fermate al ${stop * 100}% di calo: 1RM con errore medio ${(m * 100).toFixed(1)}%, deviazione ${(s * 100).toFixed(1)}%, intervallo ±${(W * 100).toFixed(1)}%, giusto ${(inn / e.length * 100).toFixed(0)} volte su 100`);
}
// 8) scelta della serie: la prima a ogni carico, tra queste la più informativa; le altre solo se le prime non bastano
const A = mk(100, [.70, .69, .66, .62]), B = mk(120, [.55, .52, .47, .41, .35]), C = mk(120, [.52, .45, .36, .30]), pk = a => D.pick(a, O);
ok(pk([A, B, C]).set === B && pk([A, B, C]).fresh, 'tra due carichi vince la serie più vicina al cedimento');
ok(pk([mk(120, [.55, .54, .53]), C]).set === C && !pk([mk(120, [.55, .54, .53]), C]).fresh, 'la prima serie non basta: si usa la seconda, segnalata come affaticata');
ok(pk([B, C]).set === B && pk([mk(100, [.7, .69])]) === null && pk([]) === null, 'stesso carico: vale la prima serie; niente di utile: nessuna stima');
ok(pk([{ ...mk(120, [.5]), reps: [] }, C]).fresh, 'una serie vuota non toglie il posto di prima');
// 9) più sedute insieme
const c1 = pk([B]), c2 = pk([mk(122.5, [.55, .53, .48, .42, .36])]), m1 = D.mean([c1], 6), m2 = D.mean([c1, c2, c1, c2], 6), a = D.load(c1.d, 6, c1.q).kg, b = D.load(c2.d, 6, c2.q).kg;
ok(near(m1.kg, a, 1e-9) && m2.kg > Math.min(a, b) && m2.kg < Math.max(a, b) && (m2.hi - m2.lo) / m2.kg < (m1.hi - m1.lo) / m1.kg && (m2.hi - m2.lo) / m2.kg > .6 * (m1.hi - m1.lo) / m1.kg, `media di 4 sedute ${m2.kg.toFixed(1)} kg tra ${a.toFixed(1)} e ${b.toFixed(1)}, intervallo più stretto ma non della metà`);
// 10) nella stima dell'1RM: riempie i vuoti, non scavalca la velocità; con l'RPE vince l'errore più piccolo
const pt = (load, v) => ({ load, v, mv: v, mpv: v }), dr = { kg: 130, se: 8, load: 100, reps: 6, N: 9, n: 1, rel: .77, good: true }, S = [{ load: 100, rpe: 9, reps: Array(5).fill({}) }];
let r = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [pt(100, .5)], sets: [], drop: dr }); ok(r.best.key === 'drop' && r.best.kg === 130, 'senza equazione e con un carico solo: 1RM dal calo');
r = PL.oneRM({ mvt: .3, eq: 'squat', metric: 'mv', pts: [pt(100, .6)], sets: [], drop: dr }); ok(r.best.key === 'drop' && r.rank[1].key === 'eq', 'anche con l’equazione comanda il calo nella serie, la velocità si vede a confronto');
r = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [pt(100, .5)], sets: S, drop: { ...dr, se: 25 } }); const r2 = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [pt(100, .5)], sets: S, drop: { ...dr, se: 1 } }); ok(r.best.key === 'reps' && r2.best.key === 'drop', 'tra RPE e calo vince quello con l’errore più piccolo');
r = PL.oneRM({ mvt: .2, eq: null, metric: 'mv', pts: [pt(100, .5)], sets: [], drop: { ...dr, good: false } }); ok(r.best.key === 'drop' && !r.best.good, 'stima larga: solo indicativa');
console.log(bad ? bad + ' FALLITI' : 'TUTTI I TEST SUPERATI'); process.exit(bad ? 1 : 0);
