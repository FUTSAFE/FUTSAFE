/* stima dell'1RM: esattezza su atleti noti, scelta del metodo, taratura dell'errore standard */
const load = require('./load.js'); const PL = load(['core.js', 'vbt.js']);
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'KO   ') + m); if (!c) bad++; };
const near = (a, b, t) => Math.abs(a - b) <= t, get = (r, k) => r.list.find(x => x.key === k);
const pt = (L, v) => ({ load: L, v, mv: v, mpv: v });
// equazioni contro le tabelle degli articoli (MPV alla percentuale indicata)
const TR = { 30: 1.29, 40: 1.14, 50: 1.00, 60: 0.86, 70: 0.71, 80: 0.57, 90: 0.43 };
ok(Object.entries(TR).every(([p, v]) => near(PL.pct1RM('trap', 'mpv', v), +p, 1)), 'trap bar: equazione entro 1 punto dalla tabella (30–90% 1RM): ' + Object.entries(TR).map(([p, v]) => p + '→' + PL.pct1RM('trap', 'mpv', v).toFixed(1)).join(' '));
const DL = { 50: 0.91, 60: 0.80, 70: 0.68, 80: 0.57, 90: 0.45 };
ok(Object.entries(DL).every(([p, v]) => near(PL.pct1RM('dead', 'mv', v), +p, 2.1)), 'stacco: equazione entro 2 punti dalla tabella: ' + Object.entries(DL).map(([p, v]) => p + '→' + PL.pct1RM('dead', 'mv', v).toFixed(1)).join(' '));
ok(near(PL.pct1RM('squat', 'mpv', 0.68), 80, 1) && near(PL.pct1RM('squat', 'mv', 0.67), 80, 1), 'squat: 80% a MPV 0,68 e MV 0,67');
for (const [k, m] of [['trap', 'mpv'], ['dead', 'mv'], ['squat', 'mv'], ['bench', 'mpv']]) for (const p of [50, 70, 90]) ok(near(PL.pct1RM(k, m, PL.eqVel(k, m, p)), p, 0.05), `inversa ${k} ${p}% → ${PL.eqVel(k, m, p).toFixed(3)} m/s`);
ok(PL.pct1RM('trap', 'mpv', 0.2) === 100 && Number.isNaN(PL.pct1RM('trap', 'mpv', 1.5)), 'sotto la velocità dell’1RM 100%, oltre il campo nessuna stima');
// atleta noto: v = 1,40 − 0,0085·kg, MVT 0,25 → 1RM 135,29 kg
const V = L => 1.40 - 0.0085 * L, RM = (1.40 - 0.25) / 0.0085, base = { mvt: 0.25, eq: 'trap', metric: 'mv' };
let r = PL.oneRM({ ...base, pts: [60, 80, 100, 120].map(L => pt(L, V(L))) });
ok(r.best.key === 'day' && near(r.best.kg, RM, 0.01), `profilo della seduta: ${r.best.kg.toFixed(2)} kg (vero ${RM.toFixed(2)})`);
const hist = PL.lvProfile([60, 80, 100, 120].map(L => ({ load: L, v: V(L) - 0.03 })), 0.25);
r = PL.oneRM({ ...base, pts: [pt(100, V(100))], hist });
ok(r.best.key === 'slope' && near(r.best.kg, RM, 0.01), `un solo carico con la pendenza abituale: ${r.best.kg.toFixed(2)} kg`);
r = PL.oneRM({ ...base, pts: [pt(100, 0.5)] });
ok(r.best.key === 'eq' && near(r.best.kg, 100 / 0.84466, 0.01), `primo carico, equazione trap bar: ${r.best.kg.toFixed(1)} kg ± ${r.best.se.toFixed(1)} (${r.best.pct.toFixed(1)}%)`);
r = PL.oneRM({ ...base, metric: 'mv', pts: [{ load: 100, v: 0.62, mv: 0.62, mpv: 0.66 }] });
ok(near(get(r, 'eq').pct, 118.79 - 68.648 * 0.66, 1e-6), 'con MV selezionata l’equazione della trap bar usa comunque la MPV');
r = PL.oneRM({ mvt: 0.2, eq: null, metric: 'mv', pts: [pt(50, 0.6)] });
ok(r.best === null, 'senza equazione e con un solo carico: nessuna stima, non un numero inventato');
r = PL.oneRM({ mvt: null, eq: null, metric: 'mv', pts: [pt(50, 0.6), pt(70, 0.4)], sets: [{ load: 50, rpe: 9, reps: [{}, {}] }] });
ok(r.list.length === 0, 'esercizio senza MVT ed equazione: 1RM disattivato');
const reps = n => Array.from({ length: n }, () => ({}));
r = PL.oneRM({ mvt: 0.2, eq: null, metric: 'mv', pts: [pt(100, 0.5)], sets: [{ load: 100, rpe: 9, reps: reps(5) }, { load: 60, rpe: 6, reps: reps(10) }] });
ok(r.best.key === 'reps' && near(r.best.kg, 100 / 0.87371, 0.01), `5 rip. a 100 kg con RPE 9 (6 possibili, 87,4%) → ${r.best.kg.toFixed(1)} ± ${r.best.se.toFixed(1)} kg`);
r = PL.oneRM({ mvt: 0.25, eq: null, metric: 'mv', body: 80, pts: [pt(20, 0.5)], sets: [{ load: 20, rpe: 9, reps: reps(4) }] });
ok(near(r.best.kg, 100 / (PL.rmPct(5) / 100) - 80, 1e-9), `trazioni, zavorra 20 kg e 80 kg di peso, 4 rip. RPE 9: ${r.best.kg.toFixed(1)} kg di zavorra`);
r = PL.oneRM({ ...base, pts: [pt(100, 0.6), pt(140, 0.2)] });
ok(PL.lvGood(PL.lvProfile([40, 90].map(L => pt(L, V(L))), 0.55)) && !PL.lvGood(PL.lvProfile([60, 80].map(L => pt(L, V(L))), 0.55)), 'due punti: 40–90% accettati, 60–80% no (Çetin et al., 2022)');
r = PL.oneRM({ mvt: 0.25, eq: null, metric: 'mv', body: 80, pts: [pt(10, 0.55), pt(30, 0.36)] });
ok(r.best.good && near(r.best.kg, 41.58, 0.01) && near(r.best.rel, 110 / 121.58, 1e-3), `trazioni: ${r.best.kg.toFixed(1)} kg di zavorra, carico più alto al ${(r.best.rel * 100).toFixed(0)}% contando il corpo`);
r = PL.oneRM({ ...base, pts: [pt(100, 0.6), pt(140, 0.2)] });
ok(r.list.every(x => x.kg >= 140), 'mai sotto un carico già sollevato: ' + r.list.map(x => x.key + ' ' + x.kg.toFixed(1)).join(', '));
r = PL.oneRM({ ...base, pts: [pt(80, V(80)), pt(100, V(100) + 0.02)] });
ok(r.best.key === 'eq' && get(r, 'day') && !get(r, 'day').good, `due carichi troppo vicini: si usa l’equazione (${r.best.kg.toFixed(0)} kg), la retta resta solo indicativa (${get(r, 'day').kg.toFixed(0)} kg)`);
r = PL.oneRM({ ...base, pts: [pt(60, 0.88), pt(65, 0.86)] });
ok(r.best.key === 'eq' && !get(r, 'day'), 'estrapolazione oltre tre volte il tratto misurato: retta scartata');
r = PL.oneRM({ ...base, pts: [pt(60, 0.5), pt(80, 0.6)] });
ok(!get(r, 'day'), 'pendenza positiva: retta scartata');
r = PL.oneRM({ ...base, pts: [pt(60, V(60)), pt(100, V(100)), { ...pt(120, 0.9), off: true }] });
ok(near(get(r, 'day').kg, RM, 0.01), 'i punti esclusi non contano');
// ripetizioni massime: nodi della tabella, verso, intervallo, coerenza tra andata e ritorno
ok([[3.28, 95], [4.94, 90], [7.15, 85], [9.75, 80], [12.37, 75], [14.8, 70]].every(([n, p]) => near(PL.rmPct(n), p, 1e-9)) && [[2.59, 95], [6.23, 85], [8.82, 80], [14.08, 70]].every(([n, p]) => near(PL.rmPct(n, 'bench'), p, 1e-9)), 'ripetizioni–%1RM: passa per i valori pubblicati, generali e panca');
ok([1, 2, 3, 4, 5, 6, 8, 10, 12, 15].every((n, i, a) => !i || PL.rmPct(n) < PL.rmPct(a[i - 1])) && PL.rmPct(1) === 100 && [2, 3, 6, 8, 10, 12].every(n => PL.rmPct(n, null, -1) < PL.rmPct(n) && PL.rmPct(n) < PL.rmPct(n, null, 1)), 'più ripetizioni = meno carico; l’intervallo contiene il valore atteso');
r = PL.oneRM({ ...base, pts: [60, 80, 100, 120].map(L => pt(L, V(L))) }).best;
const RL = [10, 8, 6, 3].map(n => PL.rmLoad(r, n, 'trap'));
ok(RL.every(q => near(q.v, V(q.kg), 1e-9) && q.lo < q.kg && q.kg < q.hi && near(q.kg, RM * PL.rmPct(q.n) / 100, 1e-6)), 'carichi e velocità dal profilo: ' + RL.map(q => `${q.n}RM ${q.kg.toFixed(1)} kg [${q.lo.toFixed(0)}–${q.hi.toFixed(0)}] a ${q.v.toFixed(2)} m/s`).join('; '));
for (const q of RL) { const back = PL.oneRM({ ...base, pts: [], sets: [{ load: q.kg, rpe: 10, reps: reps(q.n) }] }).best; if (!near(back.kg, RM, 0.01)) ok(false, q.n + 'RM non torna all’1RM di partenza'); }
ok(true, 'andata e ritorno: fare davvero quel nRM a esaurimento restituisce lo stesso 1RM');
r = PL.oneRM({ ...base, pts: [pt(100, 0.5)] }).best; ok(near(r.vel(100), 0.5, 1e-6) && r.vm === 'mpv', 'velocità attesa dall’equazione: al carico misurato torna la velocità misurata');
r = PL.oneRM({ ...base, pts: [pt(100, V(100))], hist }).best; ok(near(r.vel(100), V(100), 1e-9) && near(r.vel(RM), 0.25, 1e-6), 'velocità attesa dalla pendenza: passa per il carico di oggi e arriva alla MVT all’1RM');
// taratura dell'errore standard: rumore 0,03 m/s sulla velocità e velocità all'1RM diversa da persona a persona (DS 0,03)
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return (seed + 0.5) / 4294967296; }, nrm = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const N = 20000, C = {}, add = (k, x, t) => { if (!x) return; const c = C[k] = C[k] || { n: 0, in: 0, b: 0, se: 0 }; c.n++; c.b += x.kg - t; c.se += x.se; if (Math.abs(x.kg - t) <= x.se) c.in++; };
for (let i = 0; i < N; i++) {
  const nz = L => pt(L, V(L) + 0.03 * nrm()), t = (1.40 - (0.25 + 0.03 * nrm())) / 0.0085, h = PL.lvProfile([50, 70, 90, 110, 60, 80, 100, 120].map(nz), 0.25), o = { ...base, eq: null };
  add('2 carichi', get(PL.oneRM({ ...o, pts: [70, 110].map(nz) }), 'day'), t);
  add('4 carichi', get(PL.oneRM({ ...o, pts: [50, 70, 90, 110].map(nz) }), 'day'), t);
  add('6 carichi', get(PL.oneRM({ ...o, pts: [40, 60, 80, 100, 110, 120].map(nz) }), 'day'), t);
  add('pendenza', get(PL.oneRM({ ...o, pts: [nz(105)], hist: h }), 'slope'), t);
}
for (const [k, c] of Object.entries(C)) ok(near(c.in / c.n, 0.66, 0.06), `errore standard, ${k}: ±${(c.se / c.n).toFixed(1)} kg in media, contiene il vero nel ${(c.in / c.n * 100).toFixed(0)}% dei casi (atteso ~66%), distorsione ${(c.b / c.n).toFixed(2)} kg`);
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
