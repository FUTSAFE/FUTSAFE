/* Chiusura automatica della serie: fasi sintetiche date direttamente a LiveSession. */
const load = require('./load'); const PL = load(['core.js', 'vbt.js']);
let bad = 0, n = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FALLITO', m); } };
const T0 = 1.7e12;
/* sessione con orologio proprio: rep(mv, rom, pausa) aggiunge eccentrica e concentrica */
function mk(stop, o = {}) {
  const ctx = Object.assign({ athleteId: 'a', exerciseId: 'bsq', load: 100, dir: 'out', setGap: 30, bodyMass: 80, bwPct: 70, partialPct: 0.85, stop }, o);
  const L = new PL.LiveSession({ ctx: () => ctx }); let t = T0, s = 0; const out = [];
  const ph = (dir, mv, rom) => { const dur = rom / 1000 / mv; t += dur * 1000; const p = { dir, s, e: s + Math.round(dur * 100), pk: s, rom, dur, mv, pv: mv * 1.5, mpv: mv * 1.05, t }; s = p.e + 10; return L.addPhase(p); };
  const rep = (mv, rom = 500, rest = 1.2, ecc = true) => { t += rest * 1000; s += Math.round(rest * 100); if (ecc) out.push(...ph(-1, 0.4, rom)); const r = ph(1, mv, rom); out.push(...r); return r; };
  return { L, ctx, rep, out, sets: () => L.sets.map(x => x.reps.length), wait: x => { t += x * 1000; s += x * 100; } };
}
const V = (v, x = {}) => Object.assign({ v, vl: null, n: 1, metric: 'mv', exclPartial: true, minRom: 60 }, x);
let q;
/* 1. si chiude alla ripetizione giusta, con i valori giusti */
q = mk(V(0.5)); [0.62, 0.6, 0.55, 0.51].forEach(v => q.rep(v)); ok(!q.L.sets[0].closed, 'non prima del limite');
let r = q.rep(0.47); ok(r[0].closed && q.L.sets[0].closed.rep === 5 && q.L.sets[0].closed.val === 0.47 && q.L.sets[0].closed.lim === 0.5 && q.L.sets[0].closed.by === 'v', 'chiusura alla quinta');
/* 2. ripetizione vera subito dopo: stessa serie, segnata; il bilanciere sul rack si ignora; poi pausa → serie nuova */
r = q.rep(0.44); ok(r.length === 1 && r[0].rep.after && !r[0].closed && q.sets().join() === '6', 'ripetizione extra nella stessa serie');
r = q.rep(0.2, 90, 2, false); ok(!r.length && q.sets().join() === '6', 'movimento sul rack ignorato');
q.wait(9); r = q.rep(0.6); ok(q.sets().join() === '6,1' && !q.L.sets[1].closed && !r[0].rep.after, 'dopo 10 s nuova serie');
/* 3. pausa breve senza chiusura: la serie continua */
q = mk(V(0.5)); q.rep(0.6); q.rep(0.58); q.wait(15); q.rep(0.57); ok(q.sets().join() === '3', 'senza chiusura vale la pausa di 30 s');
/* 4. carico cambiato dopo la chiusura: serie nuova anche subito */
q = mk(V(0.5)); [0.6, 0.55, 0.45].forEach(v => q.rep(v)); q.ctx.load = 90; q.rep(0.62); ok(q.sets().join() === '3,1', 'carico nuovo, serie nuova');
/* 5. «Nuova serie» a mano dopo la chiusura */
q = mk(V(0.5)); [0.6, 0.55, 0.45].forEach(v => q.rep(v)); q.L.newSet(); q.rep(0.6); ok(q.sets().join() === '3,1', 'nuova serie a mano');
/* 6. due di fila: una sola ripetizione lenta non basta */
q = mk(V(0.5, { n: 2 })); [0.6, 0.48, 0.56, 0.49].forEach(v => q.rep(v)); ok(!q.L.sets[0].closed, 'due di fila: isolate non chiudono');
q.rep(0.46); ok(q.L.sets[0].closed && q.L.sets[0].closed.reps.join() === '4,5', 'due di fila: chiude');
/* 7. stacco dal rack: con e senza ROM abituale */
for (const ref of [0, 520]) { q = mk(V(0.5, { romRef: ref })); q.rep(0.22, 80, 1, false); ok(!q.L.sets[0].closed, 'rack 1, ref ' + ref); q.rep(0.62); q.rep(0.6); q.rep(0.58); ok(!q.L.sets[0].closed, 'rack 2, ref ' + ref); q.rep(0.45); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 5, 'rack 3, ref ' + ref); }
q = mk(V(0.5)); q.rep(0.22, 80, 1, false); q.rep(0.2, 95, 1, false); ok(!q.L.sets[0].closed, 'due aggiustamenti iniziali');
/* 8. prima ripetizione già sotto il limite */
q = mk(V(0.5, { romRef: 510 })); q.rep(0.4); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 1, 'prima lenta, ROM nota: subito');
q = mk(V(0.5)); q.rep(0.4); ok(!q.L.sets[0].closed, 'prima lenta, ROM ignota: si aspetta'); q.rep(0.38); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 2, 'prima lenta, ROM ignota: alla seconda');
q = mk(V(0.5, { romRef: 610 })); q.rep(0.4, 350); ok(!q.L.sets[0].closed, 'ROM diversa dal solito: si aspetta'); q.rep(0.38, 352); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 2, 'ROM diversa dal solito: alla seconda');
q = mk(V(0.5, { romRef: 610 })); q.rep(0.4, 250); q.rep(0.38, 255); ok(!q.L.sets[0].closed, 'ROM meno di metà: alla terza'); q.rep(0.37, 252); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 3, 'ROM meno di metà: chiude alla terza');
/* 9. parziale lenta in mezzo alla serie */
q = mk(V(0.5)); [0.62, 0.6, 0.58].forEach(v => q.rep(v)); q.rep(0.3, 260); ok(!q.L.sets[0].closed, 'la parziale non chiude'); q.rep(0.56); ok(!q.L.sets[0].closed, 'e la serie va avanti');
q = mk(V(0.5, { exclPartial: false })); [0.62, 0.6, 0.58].forEach(v => q.rep(v)); q.rep(0.3, 260); ok(q.L.sets[0].closed, 'parziali incluse per scelta: chiude');
/* 10. si confronta il valore mostrato, a due decimali */
q = mk(V(0.5)); q.rep(0.6); q.rep(0.55); q.rep(0.4960); ok(!q.L.sets[0].closed, '0,496 si legge 0,50'); q.rep(0.4940); ok(q.L.sets[0].closed && q.L.sets[0].closed.val === 0.49, '0,494 si legge 0,49');
/* 11. perdita di velocità, da sola e insieme al limite */
q = mk(V(null, { vl: 0.2 })); [0.8, 0.82, 0.75, 0.7].forEach(v => q.rep(v)); ok(!q.L.sets[0].closed, 'VL 15%: no'); q.rep(0.64); ok(q.L.sets[0].closed && q.L.sets[0].closed.by === 'vl' && Math.abs(q.L.sets[0].closed.val - 0.2195) < 0.001, 'VL 22%: chiude');
q = mk(V(0.7, { vl: 0.3 })); [0.8, 0.75].forEach(v => q.rep(v)); q.rep(0.69); ok(q.L.sets[0].closed && q.L.sets[0].closed.by === 'v', 'vince il primo limite raggiunto');
/* 12. MPV al posto di MV */
q = mk(V(0.5, { metric: 'mpv' })); q.rep(0.6); q.rep(0.55); q.rep(0.48); ok(!q.L.sets[0].closed, 'MPV 0,504'); q.rep(0.47); ok(q.L.sets[0].closed && q.L.sets[0].closed.val === 0.49, 'MPV 0,49');
/* 13. spenta */
for (const rule of [null, undefined, V(null)]) { q = mk(rule); [0.6, 0.3, 0.2, 0.15].forEach(v => q.rep(v)); ok(!q.L.sets[0].closed && q.sets().join() === '4', 'spenta'); }
/* 14. ROM abituale come funzione, chiamata solo nelle prime due ripetizioni */
let calls = 0; q = mk(V(0.5, { romRef: s => { calls++; return 510; } })); [0.6, 0.59, 0.58, 0.57, 0.56].forEach(v => q.rep(v)); ok(calls === 2, 'romRef chiamata ' + calls + ' volte');
/* 15. direzione automatica: la regola vale anche sulle fasi in attesa */
q = mk(V(0.5), { dir: 'auto' }); [0.7, 0.65, 0.6].forEach(v => q.rep(v)); q.rep(0.45); ok(q.L.sets[0].closed && q.L.sets[0].closed.rep === 4, 'direzione automatica');
/* 16. la perdita finale tiene conto delle ripetizioni extra; si salva tutto */
q = mk(V(0.5)); [0.6, 0.55, 0.48, 0.42].forEach(v => q.rep(v)); const j = JSON.parse(JSON.stringify(q.L.toJSON())); ok(j.sets[0].closed.rep === 3 && j.sets[0].reps[3].after === true && Math.abs(PL.setSummary(j.sets[0]).vl - 0.3) < 1e-9, 'riepilogo e salvataggio');
console.log(bad ? bad + ' ERRORI su ' + n : 'TUTTI I ' + n + ' TEST SUPERATI');
process.exit(bad ? 1 : 0);
