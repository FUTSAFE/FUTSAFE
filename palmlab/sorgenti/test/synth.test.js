const load = require('./load'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js']);
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
// 1) flusso VBT simulato attraverso pacchetti 0x33
PL.Demo.seed(11);
const st = new PL.Demo.VbtStream(PL.Demo.squatScript());
let ctx = { athleteId: 'a', exerciseId: 'sq', load: 60, dir: 'out', setGap: 30, bodyMass: 94, bwPct: 70, partialPct: 0.85 };
st.onSet = (s) => { ctx = Object.assign({}, ctx, { load: s.load }); if (sess) sess.newSet(); };
let sess = null; const reps = [];
const eng = new PL.RepEngine({}, { phase: ph => { reps.push(...sess.addPhase(ph)); } });
sess = new PL.LiveSession({ ctx: () => ctx });
while (!st.done || st.seg.length) { const u8 = PL.Demo.packet(st.next20()); const r = PL.parseEncoder(u8); for (const [p, v] of r.s) eng.push(p, v); if (st.done && !st.seg.length) break; }
for (let k = 0; k < 40; k++) for (const [p, v] of st.next20()) eng.push(p, v);
eng.flush();
const truth = st.truth;
ok(reps.length === truth.length, `ripetizioni rilevate ${reps.length} / vere ${truth.length}`);
ok(sess.sets.length === 4, `serie ${sess.sets.length}`);
let maxE = 0, maxR = 0, sumE = 0;
reps.forEach((x, i) => { const t = truth[i]; if (!t) return; const e = Math.abs(x.rep.mv - t.mv) / t.mv, er = Math.abs(x.rep.rom - t.rom); maxE = Math.max(maxE, e); sumE += e; maxR = Math.max(maxR, er); });
ok(sumE / reps.length < 0.035 && maxE < 0.075, `errore MV medio ${(sumE / reps.length * 100).toFixed(2)}%, max ${(maxE * 100).toFixed(2)}%`);
ok(maxR < 6, `errore ROM max ${maxR.toFixed(1)} mm`);
for (const s of sess.sets) { const sm = PL.setSummary(s, {}); console.log('  serie', s.n, s.load + ' kg', 'rep', s.reps.length, 'best', sm.best.toFixed(3), 'last', sm.last.toFixed(3), 'VL', (sm.vl * 100).toFixed(1) + '%', 'ROMmed', sm.romMed.toFixed(0), 'parziali', s.reps.filter(r => r.partial).map(r => r.i).join(',') || '-', 'ecc', s.reps.map(r => r.tEcc ? r.tEcc.toFixed(2) : '-').join(' '), 'pausa', s.reps.map(r => r.pause != null ? r.pause.toFixed(2) : '-').join(' ')); }
ok(sess.sets[3].reps.some(r => r.partial && r.i === 5), 'ripetizione parziale riconosciuta (serie 4, rep 5)');
const r0 = sess.sets[0].reps[0]; console.log('  rep1: MV', r0.mv.toFixed(3), 'MPV', r0.mpv.toFixed(3), 'PV', r0.pv.toFixed(3), 'PVsens', r0.pvDev.toFixed(3), 'TTPV', r0.ttpv.toFixed(2), 'prop%', (r0.propFrac * 100).toFixed(0), 'P media', PL.repPower(r0, sess.sets[0]).mp.toFixed(0), 'W');
ok(r0.mpv > r0.mv, 'MPV > MV a carico leggero (fase frenante presente)');
const rH = sess.sets[3].reps[0]; ok(Math.abs(rH.mpv - rH.mv) / rH.mv < 0.05, 'MPV ≈ MV a carico alto');
// profilo carico-velocità
const pts = PL.lvPoints([{ id: 's1', startedAt: Date.now(), sets: sess.sets }], { exerciseId: 'sq', athleteId: 'a', metric: 'mv' });
const lv = PL.lvProfile(pts, 0.30);
console.log('  LV punti', pts.map(p => p.load + ':' + p.v.toFixed(3)).join(' '), 'R2', lv.fit.r2.toFixed(3), 'e1RM', lv.e1rm.toFixed(1), 'IC', lv.e1rmLo.toFixed(1) + '–' + lv.e1rmHi.toFixed(1));
ok(lv.e1rm > 112 && lv.e1rm < 124, 'e1RM plausibile: ' + lv.e1rm.toFixed(1) + ' kg');
// 2) salto con encoder
for (const [vto, ph] of [[2.6, 0], [2.3, 0.37], [2.9, 0.71], [1.9, 0.5]]) {
  const tr = PL.Demo.cmjTrace({ vto, phase: ph });
  const smp = PL.Demo.toEncoder(tr.y);
  const r = PL.J.analyzeEncoderJump(smp.map(s => s[0]), 1);
  ok(r && Math.abs(r.h - tr.h) < 0.012, `CMJ v0=${vto}: h vera ${(tr.h * 100).toFixed(1)} cm, stimata ${r ? (r.h * 100).toFixed(1) : '–'} cm, tf ${r ? (r.tf * 1000).toFixed(0) : '–'}/${(tr.tf * 1000).toFixed(0)} ms, prof. ${r ? (r.cmDepth * 100).toFixed(0) : '-'} cm, TTT ${r ? r.ttt.toFixed(2) : '-'} s`);
}
const det = []; const jd = new PL.J.EncoderJumpDetector({}, { jump: j => det.push(j) });
for (const vto of [2.5, 2.55, 2.45]) for (const s of PL.Demo.toEncoder(PL.Demo.cmjTrace({ vto }).y)) jd.push(s[0], s[1]);
ok(det.length === 3, `rilevatore streaming: ${det.length} salti (${det.map(j => (j.h * 100).toFixed(1)).join(', ')} cm)`);
// 3) apprendimento del formato del tappeto (formato simulato)
const W = [[540, 0], [512, 0], [566, 0]].map(([tf, tc], i) => ({ ref: { h: Math.round(PL.J.hFromTf(tf / 1000) * 1000) / 10 }, pkts: [Uint8Array.of(0x21, 0, 0x7b, 1), PL.Demo.matPacket(tf, tc, i)] }));
const L = PL.J.learn(W);
ok(L.ok && L.map.type === 0x5a && L.map.main.o === 2 && L.map.main.d === 'u16le' && L.map.main.scale === 1, 'formato tappeto appreso da 3 altezze: ' + JSON.stringify(L.map));
const d = PL.J.decodeMat(PL.Demo.matPacket(530, 180, 9), L.map); ok(d && Math.abs(d.tf - 0.53) < 1e-9, 'decodifica tf');
const W2 = [[300, 210], [320, 190], [290, 230]].map(([tf, tc], i) => ({ ref: { tf, tc }, pkts: [PL.Demo.matPacket(tf, tc, i + 3)] }));
const L2 = PL.J.learn(W2); ok(L2.ok && L2.map.tc && L2.map.tc.o === 4, 'tempo di contatto appreso: ' + JSON.stringify(L2.map));
console.log(fails ? `\n${fails} TEST FALLITI` : '\nTUTTI I TEST SUPERATI');
