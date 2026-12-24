// andamento nel tempo (D.trend) e depth jump
const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js', 'ble.js', 'jump.js']), { D, S, J, U } = PL; let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; }, DAY = 864e5, near = (a, b, t) => Math.abs(a - b) <= t;
let sd = 9; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R());
const days = (n, g = 6) => { let t = 0; return Array.from({ length: n }, () => (t += (g - 2 + 4 * R()) * DAY)); };
{ const ts = days(12), a = D.trend(ts.map((x, i) => [x, 30 + i % 3])), b = D.trend(ts.map((x, i) => [x, 30 + i % 3, { n: 4 }])); ok(ts.every(x => Number.isFinite(b.at(x)) && a.at(x) === b.at(x)), 'note attaccate ai punti: non sono pesi'); }
ok(D.trend(days(3).map(t => [t, 100])) === null, 'meno di quattro sedute: nessun andamento');
{ const T = D.trend(days(20).map(t => [t, 120])); ok(near(T.at(50 * DAY), 120, 1e-6) && T.sd < 1e-6 && T.seg.length === 1, 'valori costanti: linea piatta'); }
{ let raw = 0, tr = 0, sds = 0, K = 300; for (let k = 0; k < K; k++) { const ts = days(40), f = t => 120 + 15 * t / ts[39] + 5 * Math.sin(t / ts[39] * 5), p = ts.map(t => [t, f(t) + gs() * 6]), T = D.trend(p); raw += S.mean(p.map(q => (q[1] - f(q[0])) ** 2)); tr += S.mean(ts.map(t => (T.at(t) - f(t)) ** 2)); sds += T.sd; }
  const a = Math.sqrt(raw / K), b = Math.sqrt(tr / K); ok(b < a * 0.5 && near(sds / K, 6, 1.2), `300 storici simulati, rumore ± 6 kg: errore della singola seduta ${a.toFixed(1)} kg, della linea ${b.toFixed(1)} kg; scarto tipico stimato ${(sds / K).toFixed(1)}`); }
{ const ts = days(20), p = ts.map(t => [t, 120 + gs()]), a = D.trend(p).at(ts[10]); p[10][1] = 200; const b = D.trend(p).at(ts[10]); ok(near(a, b, 1.5), `una seduta sballata (200 kg) sposta la linea di ${Math.abs(a - b).toFixed(1)} kg`); }
{ const ts = days(10).concat(days(10).map(t => t + 130 * DAY)), T = D.trend(ts.map(t => [t, 120 + gs()])); ok(T.seg.length === 2 && T.jump.length === 1 && T.jump[0][0][0] === ts[9] && T.jump[0][1][0] === ts[10], 'pausa lunga: due tratti, uniti da un tratteggio'); }
{ const ts = days(8), T = D.trend(ts.map((t, i) => [t, i < 7 ? 120 : 140])); ok(T.at(ts[7]) < 140, 'l’ultima seduta da sola non trascina la linea'); }
// errore tipico, differenza reale, confronto tra periodi
{ const e = [5, -2, 6, 0, -3], xs = [100]; for (const d of e) xs.push(xs[xs.length - 1] + d); const c = D.change(xs.map((x, i) => [i * 5 * DAY, x])); ok(near(c.te, 2.9, 0.05) && c.n === 5, `esempio di Hopkins (differenze 5, −2, 6, 0, −3): errore tipico ${c.te.toFixed(1)}`);
  ok(D.change([1, 2, 3, 4, 5].map((x, i) => [i * DAY, x])) === null && D.change([1, 2, 3, 9, 8, 7, 9].map((x, i) => [i * DAY + (i > 2 ? 90 * DAY : 0), x])).n === 5, 'con cinque sedute niente; le differenze a cavallo di una pausa non contano'); }
{ let te = 0, fp = 0, tp = 0, K = 3000; for (let k = 0; k < K; k++) { const mk = d => Array.from({ length: 16 }, (_, i) => [i * 5 * DAY, 32 + i * 0.05 + gs() * 0.8 + (i === 15 ? d : 0)]), a = D.change(mk(0)), b = D.change(mk(-3)); te += a.te; if (a.last.real) fp++; if (b.last.real) tp++; }
  ok(near(te / K, 0.8, 0.03) && fp / K < 0.07 && tp / K > 0.8, `3000 atleti simulati, errore vero 0,8 cm: stimato ${(te / K).toFixed(2)}; falsi cambiamenti ${(100 * fp / K).toFixed(1)}%, calo di 3 cm riconosciuto ${(100 * tp / K).toFixed(0)}%`); }
{ let fp = 0, tp = 0, inn = 0, K = 2000; for (let k = 0; k < K; k++) { const mk = (n, d) => Array.from({ length: n }, () => { const day = gs() * 0.035; return [60, 80, 100].map(L => [L, 1.35 - 0.0085 * L + d + day + gs() * 0.015]); }), z = D.shift(mk(10, 0), mk(5, 0)), q = D.shift(mk(10, 0), mk(5, 0.08)); if (z.real) fp++; if (q.real && q.d > 0) tp++; if (q.lo < 0.08 && q.hi > 0.08) inn++; }
  ok(fp / K < 0.075 && tp / K > 0.9 && inn / K > 0.925, `adesso e prima, 2000 prove: falsi ${(100 * fp / K).toFixed(1)}% (atteso 5), differenza di 0,08 m/s trovata ${(100 * tp / K).toFixed(0)}%, intervallo giusto ${(100 * inn / K).toFixed(1)}%`); }
{ const c = D.corr(Array.from({ length: 30 }, (_, i) => [i, i + gs() * 8])); ok(c.r > 0.5 && c.lo > 0 && c.hi < 1 && c.lo < c.r && c.r < c.hi && D.corr([[1, 1], [2, 2]]) === null, `correlazione ${c.r.toFixed(2)}, da ${c.lo.toFixed(2)} a ${c.hi.toFixed(2)}`); }
// depth jump
const j = J.enrich({ test: 'DEP', tf: J.tfFromH(0.4), tc: 0.35, boxH: 45 }, { mass: 75 }), d = J.enrich({ test: 'DJ', tf: J.tfFromH(0.32), tc: 0.19, boxH: 30 }, { mass: 75 });
ok(J.TESTS.DEP.box && J.TESTS.DEP.tc && near(j.rsi, 0.4 / 0.35, 1e-9) && near(j.h, 0.4, 1e-9), `depth jump: 40 cm con 350 ms di contatto, RSI ${j.rsi.toFixed(2)}`);
ok(j.k === undefined && d.k > 0 && !U.isNum(J.summary([j]).kMean), 'la rigidità massa-molla si calcola nel drop jump, non nel depth jump');
ok(J.gtContact('DEP', 0.35) === 0.35 && J.gtContact('DJ', 0.2) === 0.2 && J.gtContact('CMJ', 0.35) === undefined && J.gtContact('RJT', 0.2) === 0.2, 'dal tappeto il contatto entra nel depth jump come nel drop jump, non nel CMJ');
// altezza di salto = volo + salita sulle punte
{ const o = { offsetCm: 6, mass: 75 }, c = J.enrich({ test: 'CMJ', tf: 0.481, ttt: 0.7 }, o), z = J.enrich({ test: 'CMJ', tf: 0.481 }, { offsetCm: 0, mass: 75 }), k = J.enrich({ test: 'DJ', tf: 0.48, tc: 0.2 }, o), k0 = J.enrich({ test: 'DJ', tf: 0.48, tc: 0.2 }, { mass: 75 });
  ok(near(c.h * 100, 34.37, 0.02) && near(J.flight(c) * 100, 28.37, 0.02), `volo di 481 ms: salto ${(c.h * 100).toFixed(1)} cm, di cui volo ${(J.flight(c) * 100).toFixed(1)}`);
  ok(near(k.rsi, k0.rsi, 1e-12) && near(J.summary([c]).mrsi, J.flight(c) / 0.7, 1e-12), 'RSI e mRSI dal volo: non cambiano con la compensazione');
  ok(near(c.pp - z.pp, 60.7 * 6, 1e-6), 'la potenza di Sayers usa l’altezza di salto');
  const m = J.rescale({ ...z }, 6); ok(near(m.h, c.h, 1e-12) && near(m.pp, c.pp, 1e-6) && near(J.rescale(m, 6).pp, c.pp, 1e-6) && near(J.rescale(m, 0).h, z.h, 1e-12), 'un salto già salvato si riporta alla compensazione nuova, quante volte si vuole'); }
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
