/* Pacchetti persi: la ripetizione che li contiene si riconosce e resta fuori dai calcoli; le altre non cambiano. */
const load = require('./load'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js']); let bad = 0; const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
const stream = seed => { PL.Demo.seed(seed); const st = new PL.Demo.VbtStream([{ load: 80, reps: 6, mv: .6, drop: .02 }, { load: 100, reps: 5, mv: .35, drop: .02 }]), pk = []; while (!st.done || st.seg.length) pk.push(st.next20()); for (let k = 0; k < 10; k++) pk.push(st.next20()); return pk; };
const run = pk => { const ctx = { athleteId: 'a', exerciseId: 'x', load: 80, dir: 'out', setGap: 30, bodyMass: 80, bwPct: 70, partialPct: .85 }, L = new PL.LiveSession({ ctx: () => ctx }), e = new PL.RepEngine({}, { phase: ph => L.addPhase(ph) }); for (const s of pk) e.packet(s); e.flush(); return L.sets.flatMap(s => s.reps); };
let flagged = 0, tot = 0, wrong = 0, silent = 0, worst = 0;
for (let seed = 1; seed <= 12; seed++) {
  const pk = stream(seed), ref = run(pk); ok(ref.length === 11 && !ref.some(r => r.hole), `senza perdite: ${ref.length} ripetizioni, nessuna segnalata`);
  for (const r of ref) { /* si toglie il pacchetto a metà della spinta */
    const mid = Math.floor((r.idx + r.dur * 50) / 20), q = run(pk.filter((_, k) => k !== mid)), hit = q.filter(x => x.hole); tot++;
    if (hit.length === 1 && hit[0].excl) flagged++; else silent++;
    const o = q.filter(x => !x.hole), base = ref.filter(x => x !== r); if (o.length !== base.length || o.some((x, k) => Math.abs(x.mv - base[k].mv) > 1e-9)) wrong++;
    if (hit[0]) worst = Math.max(worst, Math.abs(hit[0].mv / r.mv - 1));
  }
}
ok(flagged === tot, `pacchetto perso a metà spinta: riconosciute ${flagged} su ${tot} (la velocità sarebbe stata sbagliata fino al ${(worst * 100).toFixed(0)}%)`); ok(!wrong, 'le altre ripetizioni non cambiano'); console.log(bad ? bad + ' FALLITI' : 'TUTTI I TEST SUPERATI');
