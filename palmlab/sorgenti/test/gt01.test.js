/* GT01, barre a infrarossi: formato visto su un sensore vero, contatto, voli fuori scala */
const load = require('./load.js'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js']); const J = PL.J;
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'KO   ') + m); if (!c) bad++; }, near = (a, b, e) => Math.abs(a - b) <= e;
const hex = h => Uint8Array.from(h.split(' ').map(x => parseInt(x, 16))), pk = (a, b) => Uint8Array.of(0x10, a & 255, a >> 8, b & 255, b >> 8);
/* registrazione del 24/12/2026, VBTJUMP-0299: [pacchetto, secondi dal precedente] */
const LOG = [['11 b7 05', 3.82], ['10 08 02 b7 05', 0.66], ['11 b4 04', 1.05], ['10 cc 01 b4 04', 0.60], ['11 91 08', 2.04]];
{ const js = []; let c = null; for (const [h] of LOG) { const u = hex(h), o = J.gtOff(u), q = J.gt01(u); if (o != null) c = o; else if (q) { js.push({ q, c, r: J.gtRead(q, J.gtSeen(q, c)) }); } }
  ok(js.length === 2 && String(js[0].q) === '520,1463' && String(js[1].q) === '460,1204', 'due salti: volo 520 e 460 ms, contatto 1463 e 1204');
  ok(js.every(j => j.q[1] === j.c && J.gtSeen(j.q, j.c) === 'fc'), 'il secondo numero è il contatto già annunciato allo stacco');
  ok(near(J.hFromTf(js[0].r.tf, 0.06) * 100, 39.1, 0.1) && near(J.hFromTf(js[1].r.tf, 0.06) * 100, 31.9, 0.1), `altezza di salto: ${js.map(j => (J.hFromTf(j.r.tf, 0.06) * 100).toFixed(1)).join(' e ')} cm`);
  ok(near(LOG[1][1] * 1000 - 520, LOG[3][1] * 1000 - 460, 11) && near(1204 - LOG[2][1] * 1000, 2193 - LOG[4][1] * 1000, 11), 'gli intervalli tornano: ogni atterraggio arriva 140 ms dopo la fine del volo'); }
ok(!J.gt01(hex('21 00 86 01')) && !J.gt01(hex('10 38 03 94')) && !J.gt01(hex('5a 01 0b 02 00 00 03')) && !J.gt01(hex('10 38 03 94 05 00')) && J.gtOff(hex('11 b7')) === null && J.gtOff(hex('10 b7 05')) === null, 'batteria, pacchetti corti, lunghi o di altro tipo: scartati');
for (let a = 0; a < 65536; a += 997) for (const b of [0, 1, 255, 256, 65535]) if (String(J.gt01(pk(a, b))) !== a + ',' + b) { ok(false, 'lettura ' + a + ',' + b); a = 1e9; break; }
ok(J.gtSeen([500, 1200], 1200) === 'fc' && J.gtSeen([1200, 500], 1200) === 'cf' && J.gtSeen([500, 1200], null) === null && J.gtSeen([500, 1200], 900) === null && J.gtSeen([600, 600], 600) === null, 'un modello che scambiasse i due numeri si riconosce dal pacchetto dello stacco; senza, non si cambia niente');
ok(J.gtRead([60, 300], 'fc') === null && J.gtRead([1501, 300], 'fc') === null && J.gtRead([1500, 300], 'fc').tf === 1.5 && J.gtRead([1500, 300], 'cf').tf === 0.3, 'limiti del volo: da 80 a 1500 ms');
ok(['CMJ', 'SJ', 'ABK'].every(t => J.gtContact(t, 0.25) === undefined) && ['DJ', 'DEP', 'RJ', 'RJT'].every(t => J.gtContact(t, 0.25) === 0.25) && J.gtContact('RJT', 1.9) === undefined && J.gtContact('DJ', 0) === undefined, 'contatto usato solo nei test con rimbalzo e sotto 1,2 s');
{ const T = [0.45, 0.46, 0.44, 0.455, 0.47, 0.448, 0.46]; ok([0.40, 0.46, 0.52, 0.56].every(t => !J.gtOdd(t, T)) && [0.11, 0.30, 0.824, 0.863].every(t => J.gtOdd(t, T)) && !J.gtOdd(0.9, T.slice(0, 5)), 'fuori scala: 824 e 863 ms (chi esce e rientra) sì, 400–560 ms no; con meno di sei salti non si giudica'); }
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
