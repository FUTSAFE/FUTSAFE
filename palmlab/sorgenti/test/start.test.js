/* Serie iniziata con il fischio: ripetizioni previste, ripetizioni in più, recupero. Fasi sintetiche date direttamente a LiveSession. */
const load = require('./load'); const PL = load(['core.js', 'vbt.js', 'fix.js', 'calls.js']);
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FALLITO', m); } };
const T0 = 1.7e12;
function mk(o = {}) {
  const ctx = Object.assign({ athleteId: 'a', exerciseId: 'bsq', load: 100, dir: 'out', setGap: 30, bodyMass: 80, bwPct: 70, partialPct: 0.85, stop: null, goal: 5, exclPartial: true, minRom: 60, romRef: 0 }, o);
  const q = { L: new PL.LiveSession({ ctx: () => ctx }), ctx, t: T0, s: 0 };
  const ph = (dir, mv, rom) => { const dur = rom / 1000 / mv; q.t += dur * 1000; const p = { dir, s: q.s, e: q.s + Math.round(dur * 100), pk: q.s, rom, dur, mv, pv: mv * 1.5, mpv: mv * 1.05, t: q.t }; q.s = p.e + 10; return q.L.addPhase(p); };
  q.wait = x => { q.t += x * 1000; q.s += x * 100; };
  q.rep = (mv = 0.6, rom = 500, rest = 1.2, ecc = true) => { q.wait(rest); if (ecc) ph(-1, 0.4, rom); return ph(1, mv, rom).pop(); };
  q.reps = k => { const out = []; for (let i = 0; i < k; i++) out.push(q.rep()); return out; };
  q.sets = () => q.L.sets.map(x => x.reps.length).join();
  return q;
}
const V = v => ({ v, vl: null, n: 1, metric: 'mv', exclPartial: true, minRom: 60 });
let q, r;
/* 1. il fischio non crea serie vuote; la prima ripetizione apre la serie e la segna */
q = mk(); ok(!q.L.waiting, 'prima del fischio non si aspetta'); q.L.start(); ok(q.L.waiting && !q.L.sets.length, 'fischio: si aspetta, nessuna serie vuota');
q.L.start(); q.rep(); ok(!q.L.waiting && q.sets() === '1' && q.L.sets[0].hand && q.L.sets[0].go > 0 && q.L.sets[0].goal === 5, 'prima ripetizione: serie aperta, con ora del fischio e previste');
/* 2. triplice fischio una volta sola, alla quinta; quelle in più restano nella serie */
q = mk(); q.L.start(); r = q.reps(8); ok(r.map(x => +x.goal).join('') === '00001000' && q.sets() === '8', 'finita alla quinta, una volta sola');
ok(r.every(x => !x.closed && !x.rep.after && !x.late), 'le ripetizioni in più sono ripetizioni normali');
/* 3. nessuna pausa chiude una serie iniziata con il fischio; dopo una pausa lunga a serie finita si avvisa */
q = mk(); q.L.start(); q.reps(3); q.wait(70); r = q.rep(); ok(q.sets() === '4' && !r.late, 'pausa a metà serie: stessa serie, nessun avviso');
q.rep(); q.wait(12); r = q.rep(); ok(q.sets() === '6' && !r.late, 'pausa breve a serie finita'); q.wait(95); r = q.rep(); ok(q.sets() === '7' && r.late, 'pausa lunga a serie finita: stessa serie, si avvisa');
/* 4. un nuovo fischio apre la serie dopo, e il conto riparte */
q.L.start(); r = q.reps(5); ok(q.sets() === '7,5' && r[4].goal && !r[3].goal && q.L.sets[1].hand, 'serie dopo');
/* 5. carico cambiato senza fischio: serie nuova, che resta aperta come le altre */
q = mk(); q.L.start(); q.reps(5); q.ctx.load = 110; q.reps(2); q.wait(50); q.rep(); ok(q.sets() === '5,3' && q.L.sets[1].load === 110 && q.L.sets[1].hand && !q.L.sets[1].go, 'carico nuovo: serie nuova, senza ora del fischio');
/* 6. chi non fischia mai: come prima, la pausa di 30 s apre la serie; le previste si contano lo stesso */
q = mk(); r = q.reps(5); q.wait(40); q.rep(); ok(q.sets() === '5,1' && r[4].goal && !q.L.sets[0].hand, 'serie automatiche');
/* 7. stacco dal rack: non è una ripetizione */
q = mk({ goal: 3 }); q.L.start(); r = [q.rep(0.2, 80, 1, false), q.rep(), q.rep(), q.rep()]; ok(r.map(x => +x.goal).join('') === '0001', 'stacco dal rack, tre previste');
q = mk({ goal: 1 }); q.L.start(); r = [q.rep(0.2, 90, 1, false), q.rep()]; ok(r.map(x => +x.goal).join('') === '01', 'stacco dal rack, singola senza storico');
q = mk({ goal: 1, romRef: 520 }); q.L.start(); r = [q.rep(0.25, 150, 1, false), q.rep()]; ok(r.map(x => +x.goal).join('') === '01', 'stacco ampio, singola con ROM nota');
q = mk({ goal: 2, romRef: () => 0 }); q.L.start(); r = [q.rep(0.25, 150, 1, false), q.rep(), q.rep()]; ok(r.map(x => +x.goal).join('') === '001', 'stacco ampio, due previste senza storico');
q = mk({ goal: 2, romRef: 110 }); q.L.start(); r = [q.rep(0.3, 105), q.rep(0.3, 108)]; ok(r[1].goal, 'esercizio a corsa breve, ROM nota');
/* 8. il bilanciere rimesso sul rack a serie finita non conta e non fa ripartire il recupero */
q = mk(); q.L.start(); q.reps(5); const end = q.L.lastEnd; r = q.rep(0.2, 90, 3, false); ok(r === undefined && q.sets() === '5' && q.L.lastEnd === end, 'rack a serie finita');
/* 9. parziali: non contano, salvo averle incluse per scelta */
q = mk(); q.L.start(); q.reps(4); r = q.rep(0.3, 260); ok(!r.goal && r.rep.partial, 'la quinta è parziale'); r = q.rep(); ok(r.goal, 'vale la sesta');
q = mk({ exclPartial: false }); q.L.start(); q.reps(4); r = q.rep(0.3, 260); ok(r.goal, 'parziali incluse: vale la quinta');
/* 10. dati persi: la ripetizione è stata fatta */
q = mk({ goal: 4 }); q.L.start(); q.reps(3); q.L.sets[0].reps[1].excl = true; r = q.rep(); ok(r.goal, 'una esclusa conta');
/* 11. insieme alla chiusura per velocità: un solo finale */
q = mk({ stop: V(0.5) }); q.L.start(); q.reps(3); r = [q.rep(0.45), q.rep(0.44)]; ok(r[0].closed && !r[0].goal && r[1].rep.after && !r[1].goal && !r[1].closed, 'chiusa alla quarta: la quinta non rifischia');
q = mk({ stop: V(0.5) }); q.L.start(); q.reps(4); r = q.rep(0.45); ok(r.closed && r.goal, 'chiusura e previste insieme');
q.wait(60); r = q.rep(0.44); ok(q.sets() === '6' && r.late && r.rep.after, 'chiusa per velocità: aperta fino al fischio');
/* 12. numero cambiato a serie in corso */
q = mk(); q.L.start(); q.reps(4); q.ctx.goal = 6; r = q.reps(2); ok(!r[0].goal && r[1].goal && q.L.sets[0].goal === 6, 'da cinque a sei');
q = mk(); q.L.start(); q.reps(3); q.ctx.goal = 3; r = q.rep(); ok(r.goal && q.L.sets[0].goal === 3, 'da cinque a tre: finisce alla prossima');
q.ctx.goal = 8; q.rep(); ok(q.L.sets[0].goal === 3, 'a serie finita il numero nuovo vale per la prossima');
q = mk({ goal: 0 }); q.L.start(); r = q.reps(7); ok(r.every(x => !x.goal) && !('goal' in q.L.sets[0]), 'senza numero: nessun finale');
/* 13. recupero: dall'ultima ripetizione all'inizio della discesa della prima, per atleta */
q = mk(); q.L.start(); q.reps(5); q.wait(178.8); q.L.start(); q.rep(); ok(Math.abs(PL.restBefore(q.L.sets, q.L.sets[1]) - 180) < 0.15, 'recupero di 3 minuti: ' + PL.restBefore(q.L.sets, q.L.sets[1])); ok(isNaN(PL.restBefore(q.L.sets, q.L.sets[0])), 'prima serie: nessun recupero');
q = mk(); q.reps(5); q.wait(60); q.ctx.athleteId = 'b'; q.reps(5); q.wait(58.8); q.ctx.athleteId = 'a'; q.rep(); { const S = q.L.sets, x = PL.restBefore(S, S[2]), y = (S[2].reps[0].t - S[0].reps[4].t) / 1000; ok(isNaN(PL.restBefore(S, S[1])) && x > 130 && x < y && y - x < 3, 'due atleti alternati: ognuno il suo recupero'); }
{ const S = [{ athleteId: 'a', reps: [{ mv: 1 }] }, { athleteId: 'a', reps: [{ mv: 1 }] }, { athleteId: 'a', reps: [{ mv: 1, man: true }, { mv: 1, t: T0, dur: 1 }] }]; ok(isNaN(PL.restBefore(S, S[1])) && isNaN(PL.restBefore(S, S[2])), 'senza orari non si calcola'); }
{ const S = [{ athleteId: 'a', reps: [{ t: T0 }] }, { athleteId: 'a', reps: [{ t: T0 + 4 * 36e5, dur: 1 }] }]; ok(isNaN(PL.restBefore(S, S[1])), 'oltre tre ore non è un recupero'); }
/* 14. seduta interrotta e ripresa, salvata, serie eliminata */
q = mk(); q.L.start(); q.reps(5); { const j = JSON.parse(JSON.stringify(q.L.toJSON())); ok(j.sets[0].hand && j.sets[0].goal === 5 && j.sets[0].go > 0, 'si salva tutto'); const L = PL.LiveSession.from(j, { ctx: () => q.ctx }); q.L = L; q.wait(5); q.rep(); ok(L.sets.length === 2 && L.sets[1].hand && L.hand, 'ripresa: serie nuova, sempre a mano'); L.drop(L.sets[1]); q.wait(60); q.rep(); ok(q.sets() === '5,1', 'eliminata la serie aperta: la prossima ne apre un’altra'); }
/* 15. verso automatico */
q = mk({ dir: 'auto', goal: 3 }); q.L.start(); r = [q.rep(0.7), q.rep(0.7), q.rep(0.7)]; ok(q.sets() === '3' && q.L.fin === q.L.sets[0], 'verso automatico');
q = mk({ dir: 'auto', goal: 3 }); q.rep(0.2, 90, 1, false); q.L.start(); r = [q.rep(0.7), q.rep(0.7), q.rep(0.7)]; ok(q.sets() === '3' && !q.L.waiting && q.L.sets[0].go > 0, 'verso automatico: il movimento prima del fischio non è una serie');
q = mk({ dir: 'auto', goal: 2 }); q.L.start(); q.rep(0.7); q.L.start(); q.rep(0.7); q.rep(0.7); ok(q.sets() === '1,2' && !q.L.waiting, 'verso automatico: una ripetizione sola, poi un altro fischio: ' + q.sets());
q = mk({ dir: 'auto', goal: 0 }); q.rep(0.7); q.wait(45); q.rep(0.7); q.rep(0.7); ok(q.sets() === '1,2', 'verso automatico senza fischio: la pausa separa le serie: ' + q.sets()); ok(q.L.sets.every(s => s.reps.every(x => x.dir === 1)), 'e la discesa non è mai una ripetizione');
q = mk({ dir: 'auto', goal: 0 }); q.rep(0.7); q.ctx.load = 90; q.rep(0.8); q.rep(0.8); ok(q.sets() === '1,2' && q.L.sets[1].load === 90 && q.L.sets[1].reps.every(x => x.dir === 1), 'verso automatico, carico cambiato: ' + q.sets());
/* 16. serie divisa a mano nello storico: ognuna tiene le previste, il fischio resta alla prima */
q = mk(); q.L.start(); q.reps(10); { const s = q.L.toJSON(), b = PL.Fix.split(s, s.sets[0], 6); ok(s.sets.length === 2 && b.goal === 5 && !b.go && s.sets[0].go > 0 && PL.countReps(b, {}) === 5, 'divisa in due da cinque'); }
/* 17. segnali: durata, livello, silenzio all'inizio e alla fine; uno e tre fischi, tre rintocchi */
for (const [k, want] of [['one', 1], ['three', 3], ['bell', 3]]) {
  const sr = PL.Calls.RATE, x = PL.Calls.render(k), w = Math.round(sr * 0.01), e = [];
  for (let i = 0; i + w <= x.length; i += w) { let s = 0; for (let j = i; j < i + w; j++) s += x[j] * x[j]; e.push(Math.sqrt(s / w)); }
  const top = x.reduce((a, v) => Math.max(a, Math.abs(v)), 0); ok(top > 0.8 && top < 0.9 && x.every(isFinite), k + ': livello ' + top); ok(Math.abs(x[0]) < 0.02 && e[e.length - 1] < 0.002, k + ': comincia e finisce nel silenzio'); ok(Math.abs(x.length / sr - PL.Calls.LEN[k]) < 0.01 && PL.Calls.FREE[k] < PL.Calls.LEN[k], k + ': durata');
  if (k === 'bell') { const hits = e.map((v, i) => v > 1.35 * (e[i - 2] || 0) && v > 0.2 ? i : -1).filter(i => i >= 0).filter((i, n, a) => !n || i - a[n - 1] > 5); ok(hits.length === want && Math.abs(hits[1] - hits[0] - 30) < 4 && Math.abs(hits[2] - hits[1] - 30) < 4, 'campana: rintocchi a ' + hits); ok(e[95] > e[150] && e[150] > e[220], 'campana: si spegne'); continue; }
  let on = false, blasts = []; e.forEach((v, i) => { if (!on && v > 0.12) { on = true; blasts.push([i, i]); } else if (on && v < 0.05) on = false; if (on) blasts[blasts.length - 1][1] = i; });
  const dur = blasts.map(b => (b[1] - b[0] + 1) / 100); ok(blasts.length === want, k + ': ' + blasts.length + ' fischi'); ok(k === 'one' ? dur[0] > 0.6 && dur[0] < 0.95 : dur[0] < 0.45 && dur[1] < 0.45 && dur[2] > 1, k + ': durate ' + dur.join(' '));
}
for (const [n, q] of Object.entries(PL.Calls.THEMES)) ok(PL.Calls.LEN[q.start] > 0 && PL.Calls.LEN[q.end] > 0, n + ': due segnali');
{ const fs = require('fs'), dir = require('path').join(__dirname, '..', 'src', 'suoni'), names = fs.readdirSync(dir).sort(); ok(names.join() === 'its-time.mp3,lightweight-baby.mp3,pastasciutta.mp3,siuuu.mp3,yeah-buddy.mp3', 'voci: ' + names); for (const n of names) { const f = fs.readFileSync(dir + '/' + n); ok(f.length > 5000 && f.length < 20000 && f[0] === 0xff, n + ': ' + f.length + ' byte'); } ok(['time', 'light', 'yeah', 'pasta', 'siu'].every(PL.Calls.isVoice) && !PL.Calls.isVoice('bell'), 'quali sono voci'); }
console.log(bad ? bad + ' ERRORI su ' + n : 'TUTTI I ' + n + ' TEST SUPERATI');
process.exit(bad ? 1 : 0);
