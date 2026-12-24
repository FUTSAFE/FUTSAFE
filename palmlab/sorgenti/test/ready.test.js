/* readiness: estrazione dei dati, riferimento individuale, scarti, indice. Prima casi fatti a mano, poi atleti simulati di cui si conosce lo stato vero. */
const load = require('./load.js'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js', 'ready.js']); const { R, J, S, U } = PL;
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'KO   ') + m); if (!c) bad++; }, near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const DAY = 864e5, T0 = Date.UTC(2026, 8, 1, 10), EX = [{ id: 'bsq', name: 'Back squat', eq: 'squat' }], O = { ath: 'a', ex: EX, metric: 'mv', N: 6, k: 1 };
let id = 0; const jump = (d, test, hs, o = {}) => ({ id: 's' + id++, type: 'jump', athleteId: 'a', startedAt: T0 + d * DAY, jumps: hs.map((h, i) => Object.assign({ test, src: 'mat', tf: J.tfFromH(h / 100), h: h / 100, t: T0 + d * DAY + i * 3e4 }, o)) });
const rep = (i, mv, rom = 500, o = {}) => Object.assign({ i, mv, mpv: mv * 1.05, rom, partial: false }, o);
const lift = (d, ex, sets, o = {}) => Object.assign({ id: 's' + id++, type: 'vbt', startedAt: T0 + d * DAY, sets: sets.map(([load, ...reps], n) => ({ id: 'x' + id++, n: n + 1, athleteId: 'a', exerciseId: ex, load, reps: reps.map((r, i) => typeof r === 'number' ? rep(i + 1, r) : Object.assign(rep(i + 1, r.mv), r)) })) }, o);

/* ---- esercizi */
const kd = (name, eq) => R.kind({ name, eq });
ok(kd('Back squat', 'squat') === 'squat' && kd('Front squat', null) === 'squat' && kd('Stacco trap bar', 'trap') === 'dead' && kd('Stacco rumeno') === 'dead' && kd('Trap bar') === 'dead', 'squat e stacchi riconosciuti');
ok([['Panca piana', 'bench'], ['Squat jump con bilanciere', null], ['Split squat bulgaro', null], ['Hip thrust', null], ['Trazioni', null]].every(q => kd(...q) === null), 'panca, squat jump, bulgaro e gli altri restano fuori');

/* ---- salti: media della giornata */
{ const d = R.days([jump(0, 'CMJ', [30, 32, 34, 20]), jump(0.01, 'CMJ', [33], { excl: true }), jump(0.01, 'CMJ', [50], { load: 20 }), jump(0.06, 'CMJ', [25, 26, 25]), jump(0.2, 'SJ', [28, 29], { src: 'encoder' }), jump(0.2, 'DJ', [40])], O)[0];
  ok(near(d.CMJ.mat.x, 34, 1e-9) && d.CMJ.mat.n === 4, `CMJ: migliore ${d.CMJ.mat.x.toFixed(2)} di 4 salti; esclusi, con carico e salti rifatti dopo un’ora e mezza non contano`);
  ok(near(d.SJ.enc.x, 29, 1e-9) && !d.SJ.mat && !d.DJ, 'SJ con l’encoder tenuto separato dal tappeto; il drop jump non entra'); }
/* ---- prima ripetizione: la prima serie a ogni carico, in salita */
{ const d = R.days([lift(0, 'bsq', [[60, 0.95, 0.97], [80, 0.80, 0.82], [100, 0.62, 0.6], [100, 0.55, 0.5], [90, 0.66], [110, 0.5]])], O)[0].ex.bsq;
  ok(JSON.stringify(d.map(p => [p.load, p.v])) === '[[60,0.95],[80,0.8],[100,0.62],[110,0.5]]', 'salita: 60, 80, 100, 110; la seconda serie a 100 e lo scarico a 90 non contano'); }
{ const d = R.days([lift(0, 'bsq', [[60, { mv: 0.4, rom: 120 }, 0.95, 0.96], [80, { mv: 0.7, excl: true }, 0.8], [100, { mv: 0.7, partial: true }, 0.62]]), lift(3, 'bsq', [[60, 0.95, 0.96, 0.94]])], O)[0].ex.bsq;
  ok(JSON.stringify(d.map(p => p.v)) === '[0.95,0.8,0.62]', 'stacco dal rack (ROM corta), ripetizioni escluse e parziali: si prende la prima vera'); }

{ const m = { man: true, mv: undefined, mpv: undefined }, d = R.days([lift(0, 'bsq', [[60, 0.95, 0.94], [80, m, 0.81, 0.8], [80, 0.76], [100, 0.6, m]]), lift(3, 'bsq', [[60, m, 0.9]])], O); ok(d[0].ex.bsq.map(p => p.load + ':' + p.v).join() === '60:0.95,100:0.6' && !d[1].ex.bsq, 'prima ripetizione persa e aggiunta a mano: la seconda non prende il suo posto, né la serie dopo allo stesso carico'); }
{ const a = lift(0, 'bsq', [[60, 0.95], [80, 0.8]]), b = lift(0.3, 'bsq', [[100, 0.5]]); for (const [x, d] of [[a, 0], [b, 0.3]]) x.sets.forEach((q, i) => { q.startedAt = T0 + d * DAY + i * 2e5; }); const d = R.days([a, b], O); ok(d.length === 1 && d[0].ex.bsq.map(p => p.load).join() === '60,80', 'una seconda seduta nello stesso giorno, sette ore dopo, non entra'); }

/* ---- velocità a un carico mancante */
ok(near(R.vAt([{ load: 60, v: 0.9 }, { load: 100, v: 0.6 }], 80, -0.008), 0.75) && near(R.vAt([{ load: 60, v: 0.9 }], 68, -0.01), 0.82) && isNaN(R.vAt([{ load: 60, v: 0.9 }], 80, -0.01)) && isNaN(R.vAt([{ load: 60, v: 0.9 }], 65, NaN)), 'interpolata tra due carichi, prolungata entro 20% o 10 kg, altrimenti niente');
ok(near(R.slope([[{ load: 60, v: 0.9 }, { load: 100, v: 0.5 }], [{ load: 60, v: 1.1 }, { load: 100, v: 0.7 }], [{ load: 80, v: 2 }]]), -0.01), 'pendenza dentro le sedute: i progressi non la cambiano');

/* ---- riferimento, a mano */
{ const xs = [34, 35, 36, 35], p1 = 34.5, p2 = 35, e = [(36 - p1) / Math.sqrt(1.5), (35 - p2) / Math.sqrt(1 + 1 / 3)], s0 = 0.035 * 35, s = Math.sqrt((4 * s0 * s0 + e[0] ** 2 + e[1] ** 2) / 6), b = R.base(xs, s0, 6);
  ok(near(b.m, 35) && near(b.s, s) && b.n === 4 && near(b.se, s * Math.sqrt(1.25)), `media 35,0 cm, DS ${b.s.toFixed(3)} (a mano ${s.toFixed(3)})`); }
{ const a = R.base([35, 35.4, 34.7, 35.2, 34.9, 35.1, 27], 0.035 * 35, 6); ok(near(a.m, S.mean([35.4, 34.7, 35.2, 34.9, 35.1])) && a.s < 1.5, `una giornata fuori scala (27 cm) non sposta la media: ${a.m.toFixed(2)}, DS ${a.s.toFixed(2)}`); }
{ const H = [0, 3, 6, 9].map((d, i) => jump(d, 'CMJ', [35, 35.5, 34.5].map(h => h - 0.5 + [0, 0.5, -0.5, 0][i]))), t = jump(12, 'CMJ', [32, 31.4, 31.6]), D = R.days([...H, t], O), q = R.at(D, 4, O), m = q.ms[0], b = R.base([35, 35.5, 34.5, 35], 0.035 * 35, 6);
  ok(near(m.x, 32) && near(m.z, (32 - 35) / b.se) && q.n === 1 && q.z === m.z && q.score < 5 && q.miss.join() === 'SJ,squat', `CMJ 32,0 contro 35,0: ${m.z.toFixed(2)} DS; basta da solo, e dice che mancano SJ e squat`);
  ok(R.at(D, 0, O).n === 0 && R.at(D, 0, O).few[0].id === 'CMJ' && R.at(D, 1, O).n === 1 && R.at(D, 1, O).ms[0].b === 1, 'la prima giornata non ha confronti, dalla seconda l’indice c’è'); }
/* ---- l'indice unisce quello che c'è tra miglior CMJ, miglior SJ e prima ripetizione di squat */
{ const full = d => [jump(d, 'CMJ', [35, 34]), jump(d + 0.01, 'SJ', [32, 31]), lift(d + 0.05, 'bsq', [[80, 0.7]])], H = [0, 3, 6].flatMap(full), at = x => { const D = R.days([...H, ...x], O); return R.at(D, D.length - 1, O); }, [c, s, q] = full(9);
  ok([[c], [s], [q], [c, s], [c, q], [s, q]].every(x => { const r = at(x); return r.n === x.length && r.score === 50 && r.miss.length === 3 - x.length; }), 'solo squat, solo salti o due su tre: l’indice c’è, e dice che cosa manca');
  const r = at([c, s, q]); ok(r.n === 3 && r.score === 50 && !r.miss.length, `tutti e tre, uguali al solito: readiness ${r.score}`); ok(at([c, s, lift(9.05, 'dl', [[120, 0.5]])]).miss.join() === 'squat', 'lo stacco non sostituisce lo squat');
  const n = at([c, s, lift(9.05, 'bsq', [[200, 0.3]])]); ok(n.n === 2 && n.score === 50 && !n.miss.length && n.few[0].id === 'bsq' && n.ms.length === 3, 'squat a un carico mai visto: indice da CMJ e SJ, squat segnalato come senza confronto');
  const j = [0, 3, 6].flatMap(d => full(d).slice(0, 2)), D = R.days([...j, c, s, q], O), z = R.at(D, D.length - 1, O); ok(z.n === 2 && z.score === 50 && z.few[0].b === 0, 'primo squat in assoluto: la readiness c’è già, dai due salti');
const o = R.days([lift(0, 'dl', [[120, 0.5]]), lift(9, 'dl', [[120, 0.5]])], O); ok(!o.length, 'solo stacco: niente indice'); }
{ const S1 = [0, 3, 6, 9, 12].flatMap((d, i) => [jump(d, 'CMJ', [27 + i % 3, 26]), jump(d + 0.01, 'SJ', [24 + i % 2, 23, 24])]).concat([jump(15, 'CMJ', [25]), jump(15.01, 'SJ', [22.5, 22])]), at = off => { const o = { ...O, off }, D = R.days(S1, o); return R.at(D, D.length - 1, o); }, a = at(0), b = at(0.06);
  ok(near(a.z, b.z, 1e-9) && near(b.ms[0].x - a.ms[0].x, 6, 1e-9) && near(b.ms[0].m - a.ms[0].m, 6, 1e-9) && near(a.ms[0].s, b.ms[0].s, 1e-9), `con 6 cm di compensazione le altezze salgono, la readiness resta ${a.score}`); }
ok(near(R.phi(0), 0.5, 1e-7) && near(R.phi(1), 0.8413447, 1e-6) && near(R.phi(-1.96), 0.0249979, 1e-6) && R.score(-9) === 1 && R.score(9) === 99, 'curva normale');
ok(near(R.join([-1]), -1) && near(R.join([-1, -1]), -2 / Math.sqrt(3)) && near(R.join([1, -1]), 0), 'più indicatori concordi pesano di più, discordi si annullano');
ok([-2.1, -1.5, 0, 0.99, 1.2].map(z => R.level(z)).join() === '0,1,2,2,3', 'livelli: bassa, ridotta, nella norma, alta');

/* ---- squat: stessi carichi, poi carichi diversi, poi un carico solo */
const V = L => 1.35 - 0.0085 * L, day = (d, Ls, dv, ex = 'bsq', o) => lift(d, ex, Ls.map(L => [L, V(L) + dv, V(L) + dv]), o);
{ const H = [0, 3, 6, 9, 12].map(d => day(d, [60, 80, 100], 0)), m = f => { const D = R.days([...H, f], O); return R.at(D, D.length - 1, O).ms[0]; };
  const a = m(day(15, [60, 80, 100], -0.06)); ok(near(a.x - a.m, -0.06, 1e-9) && near(a.kg, 0.06 / 0.0085, 1e-6) && a.loads.join() === '60,80,100', `stessi carichi, 0,06 m/s in meno: ${a.z.toFixed(2)} DS, come con ${a.kg.toFixed(1)} kg in più`);
  const b = m(day(15, [70, 90], -0.06)); ok(near(b.x - b.m, -0.06, 1e-9), 'carichi mai usati, in mezzo ai soliti: stesso scarto');
  const c = m(day(15, [110], -0.06)); ok(near(c.x - c.m, -0.06, 1e-9), '10 kg oltre il solito: con la pendenza dell’atleta');
  const d = m(day(15, [150], -0.06)); ok(U.isNum(d.z) && Math.abs(d.z) < Math.abs(c.z) * 0.8 && near(d.x - d.m, -0.06, 1e-9), `carico lontano dallo storico: confronto con errore più largo (${d.z.toFixed(2)} DS invece di ${c.z.toFixed(2)})`);
  const g = m(day(15, [230], 0.7)); ok(!U.isNum(g.z) && g.b === 0, 'oltre il doppio dei carichi in storico: nessun confronto');
  const w = [1, 2, 3, 5].map(n => { const D = R.days([...H.slice(5 - n), day(15, [60, 80, 100], -0.06)], O); return R.at(D, D.length - 1, O).ms[0]; }); ok(w.every(q => U.isNum(q.z)) && w.every((q, i) => !i || Math.abs(q.z) >= Math.abs(w[i - 1].z)), 'squat con 1, 2, 3, 5 sedute alle spalle: ' + w.map(q => q.z.toFixed(2)).join(', ') + ' DS, più storico più peso');
  const e = m(day(15, [60, 80, 100, 150], -0.06)); ok(e.loads.join() === '60,80,100' && near(e.x - e.m, -0.06, 1e-9), 'il carico senza storico si lascia fuori, gli altri restano'); }
{ const H = [0, 3, 6, 9].map(d => day(d, [80], 0)), D = R.days([...H, day(12, [85], 0)], O), m = R.at(D, 4, O).ms[0]; ok(U.isNum(m.z) && m.slope < -0.004 && m.slope > -0.02, `un carico solo nello storico, oggi 5 kg in più: pendenza dall’equazione generale (${m.slope.toFixed(4)} m/s per kg), scarto ${(m.x - m.m).toFixed(3)}`); }
{ const F = [0, 3, 6].map(d => day(d, [60, 80], 0.1, 'bsq', { source: 'fighttech' })), P = [9, 12, 15].map(d => day(d, [60, 80], 0)), D = R.days([...F, ...P, day(18, [60, 80], 0)], O), m = R.at(D, 6, O).ms[0]; ok(m.b === 3 && near(m.x, m.m), 'con tre sedute di PalmLab quelle importate da FightTech non entrano nel confronto'); }

/* ---- squat con ROM diverse: a parità di carico, 100 mm in meno valgono circa 0,25 m/s in più */
{ const at = (d, rom, dv = 0) => lift(d, 'bsq', [60, 80, 100].map(L => [L, ...[0, 0, 0].map(() => ({ mv: V(L) + (500 - rom) * 0.0025 + dv, rom }))])), m = (h, f) => { const D = R.days([...h, f], O); return R.at(D, D.length - 1, O).ms[0]; };
  const mix = [at(0, 500), at(3, 400), at(6, 510), at(9, 400), at(12, 490)], a = m(mix, at(15, 500)), b = m(mix, at(15, 400));
  ok(a.b === 3 && Math.abs(a.z) < 0.35 && b.b === 2 && Math.abs(b.z) < 0.01 && a.dr === 0, `sedute a 500 e a 400 mm: ognuna si confronta solo con le sue (${a.z.toFixed(2)} e ${b.z.toFixed(2)} DS)`);
  const c = m([at(0, 400), at(3, 400)], at(15, 450)); ok(c.b === 2 && near(c.dr, 50) && Math.abs(c.z) < 1, `solo sedute a 50 mm di differenza: confronto con errore più largo (${c.z.toFixed(2)} DS, senza correzione sarebbe ${((c.x - c.m) / (c.s * Math.sqrt(1.5))).toFixed(1)})`);
  const e = m([at(0, 350), at(3, 350)], at(15, 500)); ok(e.b === 0 && !U.isNum(e.z), 'oltre 100 mm di differenza: nessun confronto');
  const f = R.days([...[0, 3, 6, 9].map(d => at(d, 600)), at(12, 420)], O); ok(f[4].ex.bsq.length === 3, 'mezzo squat dopo tante sedute profonde: le ripetizioni sono vere, non lo stacco dal rack');
  const k = R.track(R.days([...mix, at(15, 505)], O), 'bsq', O); ok(k.pts.length === 4 && Math.abs(k.rom - 500) <= 10, `andamento della prima ripetizione: solo le 4 sedute intorno a ${k.rom} mm`); }

/* ---- atleti simulati */
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const sim = (o) => {
  const out = [], LS = [[60, 80, 100], [60, 80, 100, 110], [70, 90, 105], [80, 100]];
  for (let d = 0; d < o.n; d++) {
    const st = gs() * o.sd, drop = d === o.n - 1 ? o.drop || 0 : 0, up = o.gain * d, own = () => gs() * o.sd * o.own;
    const c = own(), sj = own(), q = own(), w = own(); /* stato comune del giorno + variabilità propria di ogni prova */
    const h = (m, e) => Array.from({ length: o.jumps || 4 }, () => m * (1 + up + drop + (st + e) * 0.035 + gs() * 0.02));
    out.push(jump(d * 3, 'CMJ', h(36, c)), jump(d * 3 + 0.01, 'SJ', h(33, sj)));
    for (const [ex, e, k] of [['bsq', q, 1], ['dl', w, 0.9]]) out.push(lift(d * 3 + 0.05, ex, LS[Math.floor(rnd() * LS.length)].map(L => [L, k * V(L) + up * 0.5 + drop * 1.0 + (st + e) * 0.035 + gs() * 0.015])));
  }
  const D = R.days(out, O); return R.at(D, D.length - 1, O);
};
const run = (o, K = 700) => { const r = Array.from({ length: K }, () => sim(Object.assign({ sd: Math.SQRT1_2, own: 1, gain: 0 }, o))); return { z: r.map(x => x.z), ms: r.flatMap(x => x.ms.map(m => m.z)), lv: r.map(x => x.level) }; };
const pc = (a, f) => 100 * a.filter(f).length / a.length;
for (const [n, lab] of [[2, 'una seduta alle spalle'], [4, '3 sedute alle spalle'], [7, '6 sedute'], [16, '15 sedute']]) {
  const r = run({ n }), m = S.mean(r.z), s = S.sd(r.z), sm = S.sd(r.ms), a = pc(r.z, z => z < -1), b = pc(r.z, z => z < -2);
  console.log(`     giornate normali, ${lab}: indice medio ${m.toFixed(2)} ± ${s.toFixed(2)} DS (singoli ± ${sm.toFixed(2)}); «ridotta» o «bassa» ${a.toFixed(1)}%, «bassa» ${b.toFixed(1)}%`);
  ok(Math.abs(m) < 0.15 && s > 0.75 && s < 1.25 && a < 24 && b < 7, `${lab}: scala tarata (atteso 16% e 2%)`);
}
for (const drop of [0.04, 0.07, 0.1]) { const r = run({ n: 10, drop: -drop }); console.log(`     calo vero del ${Math.round(drop * 100)}% nei salti e ${drop.toFixed(2)} m/s sul bilanciere: riconosciuto (almeno «ridotta») ${pc(r.lv, l => l < 2).toFixed(0)}%, «bassa» ${pc(r.lv, l => l === 0).toFixed(0)}%`); if (drop > 0.05) ok(pc(r.lv, l => l < 2) > 85, 'calo netto riconosciuto quasi sempre'); }
{ const one = run({ n: 10, jumps: 1 }); ok(S.sd(one.ms) < 1.3, `un salto solo a prova: scarti ± ${S.sd(one.ms).toFixed(2)} DS`); const g = run({ n: 14, gain: 0.004 }); console.log(`     atleta che migliora dello 0,4% a seduta: indice medio ${S.mean(g.z).toFixed(2)} DS`); ok(S.mean(g.z) > 0 && S.mean(g.z) < 1, 'un miglioramento lento porta poco sopra la norma, senza falsi allarmi'); }
{ const t0 = Date.now(), out = []; for (let d = 0; d < 600; d++) out.push(jump(d * 2, 'CMJ', [35, 36, 34, 35]), jump(d * 2 + 0.01, 'SJ', [32, 33]), day(d * 2 + 0.05, [60, 80, 100, 110], 0), day(d * 2 + 0.06, [60, 100, 140], 0, 'dl')); out.forEach(PL.archive); const D = R.days(out, O), t1 = Date.now(), q = R.series(D, O), t2 = Date.now(); R.days(out, O); const t3 = Date.now(); console.log(`     600 giornate: dati ${t1 - t0} ms, serie intera ${t2 - t1} ms, seconda lettura ${t3 - t2} ms`); ok(q.length === 600 && t2 - t0 < 1500, 'veloce anche con anni di storico'); }
ok(R.days([], O).length === 0 && R.track([], 'CMJ', O) === null && R.track([], 'bsq', O) === null, 'senza dati non succede niente');
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
