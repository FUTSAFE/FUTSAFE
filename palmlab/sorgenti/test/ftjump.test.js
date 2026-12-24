// esportazione dei salti di FightTech: riconoscimento, date, test, fuori scala. Valori inventati, colonne vere
const PL = require('./load.js')(['core.js', 'vbt.js', 'jump.js', 'io.js']), { J } = PL; let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const H = [null, 'Name', 'Time', 'Exercise', 'Addtional load', 'Set', 'Reps', 'Total height(cm)', 'Flight height(cm)', 'Mean power(W)', 'Mean force(N)', 'Ground contact time(ms)', 'Flight time(ms)', 'RSI', 'Stiffness(N/m)'];
const jump = (ms, tc = 51) => { const h = Math.round(981 * (ms / 1000) ** 2 / 8 * 10) / 10; return [Math.round((h + 6) * 10) / 10, h, 1500, 1400, tc, ms, 0, 0]; };
const set = (t, who, ex, n, ms, kg = '0KG') => ms.map((m, i) => (i ? [null, null, null, null, null, null, null] : [t, who, '0:20', ex, kg, n, ms.length]).concat(jump(m)));
const rows = [H, ...set('2026-08-03 15:56', 'Anna', 'Squat jump', 1, [440, 459, 267, 443]), ...set('2026-08-03 15:58', 'Anna', 'Counter movement jump', 2, [470, 476, 110]), ...set('2026-08-07 09:00', 'Anna', 'Salto contromovimento', 1, [481, 467, 468]), ...set('2026-08-07 09:05', 'Luca', 'Allenamento libero', 5, [300], '10KG')];
const S = PL.parseFightTechJumps(rows); ok(S.length === 4 && S.map(s => s.jumps.length).join() === '4,3,3,1', 'quattro serie, undici salti');
ok(new Date(S[0].t).getDate() === 3 && new Date(S[0].t).getHours() === 15 && S[2].t > S[1].t && S[3].name === 'Luca' && S[3].load === 10 && S[3].set === 5, 'data, ora, atleta, carico e numero di serie');
ok(Math.abs(S[0].jumps[1].tf - 0.459) < 1e-9 && Math.abs(J.hFromTf(S[0].jumps[1].tf) * 100 - 25.8) < 0.1, 'altezza dal tempo di volo: 25,8 cm, senza i 6 di compensazione');
ok(S.every(s => s.off === 6), 'compensazione di FightTech letta dal file: 6 cm');
ok(PL.parseFightTechJumps([['Titolo', 'x'], ...rows.slice(1)]).length === 4, 'si riconosce anche con altri titoli');
const T = { 'Squat jump': 'SJ', 'Counter movement jump': 'CMJ', 'Countermovement Jump': 'CMJ', 'Salto contromovimento': 'CMJ', 'Salto con contromovimento': 'CMJ', 'Drop jump': 'DJ', 'Depth jump': 'DEP', 'Abalakov': 'ABK', 'Continuous jump': 'RJ', 'RJT 10/5': 'RJT', 'Allenamento libero': null, 'Back squat': null };
ok(Object.entries(T).every(([n, t]) => J.testOf(n) === t), 'nomi dei test, in italiano e in inglese; «Allenamento libero» si chiede');
{ const js = S.slice(0, 3).flatMap(s => s.jumps.map(q => ({ test: J.testOf(s.drill), tf: q.tf, h: J.hFromTf(q.tf) }))), o = J.oddOnes(js); ok(o.length === 2 && o.every(j => j.h < 0.1), 'fuori scala: 8,7 e 1,5 cm, gli altri restano'); }
/* esportazione dell'encoder: data, nome, durata, esercizio, serie, rip., carico, MV, PV, TTPV, MPV, potenza media, di picco, distanza… */
const enc = [['2026-08-03 16:10', 'Anna', '0:20', 'Squat', 1, 2, '80KG', 0.71, 1.2, 400, 0.75, 560, 900, 512, 1500, 110, 400, null, 0.6, 1, 0, 0, 505], [null, null, null, null, null, null, null, 0.68, 1.15, 410, 0.72, 540, 880, 508, 1480, 110, 395, null, 0.6, 1, 0, 0, 500]];
ok(PL.parseFightTechJumps(enc) === null, 'il file dell’encoder non viene scambiato per salti'); { const s = PL.parseFightTech(enc); ok(s.length === 1 && s[0].reps.length === 2 && s[0].drill === 'Squat' && s[0].load === 80, 'e si legge come prima'); }
{ let e = ''; try { PL.parseFightTech(rows); } catch (x) { e = x.message; } ok(/non riconosciuto/.test(e), 'un file di salti non può più entrare come serie di bilanciere'); }
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
