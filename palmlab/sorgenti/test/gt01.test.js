/* GT01: pacchetti visti sul telefono, sei letture possibili, scelta con il display, contatto */
const load = require('./load.js'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js']); const J = PL.J;
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'KO   ') + m); if (!c) bad++; };
const hex = h => Uint8Array.from(h.split(' ').map(x => parseInt(x, 16))), pk = (a, b) => Uint8Array.of(0x10, a & 255, a >> 8, b & 255, b >> 8);
ok(String(J.gt01(hex('10 38 03 94 05'))) === '824,1428', 'foto 1: 10 38 03 94 05 → 824 e 1428');
ok(String(J.gt01(hex('10 5f 03 09 03'))) === '863,777', 'foto 2: 10 5f 03 09 03 → 863 e 777');
ok(!J.gt01(hex('21 00 86 01')) && !J.gt01(hex('10 38 03 94')) && !J.gt01(hex('5a 01 0b 02 00 00 03')) && !J.gt01(hex('10 38 03 94 05 00')), 'batteria, pacchetti corti, lunghi o di altro tipo: scartati');
for (let a = 0; a < 65536; a += 997) for (const b of [0, 1, 255, 256, 65535]) if (String(J.gt01(pk(a, b))) !== a + ',' + b) { ok(false, 'lettura ' + a + ',' + b); a = 1e9; break; }
const near = (x, y, e) => Math.abs(x - y) <= e, cm = (q, o) => { const r = J.gtRead(q, o); return r ? J.hFromTf(r.tf) * 100 : null; };
ok(near(cm([500, 3000], 'fc'), 30.65, 0.01) && near(cm([3000, 500], 'cf'), 30.65, 0.01), 'volo di 500 ms → 30,6 cm');
ok(near(cm([3065, 900], 'hc'), 30.65, 1e-6) && near(cm([900, 3065], 'ch'), 30.65, 1e-6) && near(cm([306, 900], 'mc'), 30.6, 1e-6) && near(cm([900, 306], 'cm'), 30.6, 1e-6), 'altezza scritta in centesimi di cm o in mm: resta quella');
ok(J.gtRead([4230, 512], 'fc') === null && J.gtRead([4230, 512], 'cf').tf === 0.512, 'un volo di 4,2 s non è un salto; nell’altro ordine sì');
ok(J.gtRead([60, 300], 'fc') === null && J.gtRead([1501, 300], 'fc') === null && J.gtRead([1500, 300], 'fc').tf === 1.5, 'limiti del volo: da 80 a 1500 ms');
ok(['CMJ', 'SJ', 'ABK'].every(t => J.gtContact(t, 0.25) === undefined) && ['DJ', 'RJ', 'RJT'].every(t => J.gtContact(t, 0.25) === 0.25) && J.gtContact('RJT', 1.9) === undefined && J.gtContact('DJ', 0) === undefined, 'contatto usato solo nei test con rimbalzo e sotto 1,2 s');
for (const q of [[0, 0], [1, 65535], [65535, 1], [65535, 65535]]) if (!Object.keys(J.GT).every(o => Number.isFinite(J.gtLike(q, o)))) ok(false, 'verosimiglianza non finita per ' + q);
/* il tappeto usa una delle sei letture, il display segna l'altezza con un decimale (o intera), chi salta tocca il valore uguale */
let seed = 11; const rnd = (a, b) => { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; };
const kinds = { CMJ: () => [rnd(330, 680), rnd(900, 9000)], 'salti continui': () => [rnd(300, 560), rnd(140, 280)], 'drop jump': () => [rnd(330, 600), rnd(180, 420)], 'piccoli saltelli': () => [rnd(220, 340), rnd(300, 1500)] };
const send = (tf, tc, o) => { const [i, k] = J.GT[o], v = Math.round(k ? J.hFromTf(tf / 1000) * k : tf), q = [0, 0]; q[i] = v; q[1 - i] = Math.round(tc); return q; };
for (const [dec, cut] of [[1, 0], [0, 0], [0, 1]]) {
  const row = []; let wrong = 0, none = 0, tot = 0;
  for (const o in J.GT) {
    let n1 = 0, n2 = 0, N = 800;
    for (let k = 0; k < N; k++) for (const f of Object.values(kinds)) {
      tot++; let cand = Object.keys(J.GT), asked = 0, res = null;
      while (!res && asked < 6) {
        const [tf, tc] = f(), q = send(tf, tc, o), real = J.hFromTf(tf / 1000) * 100 * 9.8 / 9.80665, show = cut ? Math.floor(real) : +real.toFixed(dec), P = J.gtPicks(q, J.gtRank(null, cand)); asked++;
        if (!J.gtSplit(P)) continue;
        const me = P.map(p => [Math.abs((cut ? Math.floor(p.h) : +p.h.toFixed(dec)) - show), rnd(0, 1), p]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0]; if (me[0] > (dec ? 0.21 : 1)) { none++; break; }
        const like = J.gtLeft(P, me[2]); if (like.length < 2) res = like[0]; else cand = like;
      }
      if (res && res !== o) wrong++; if (asked === 1) n1++; else n2++;
    }
    row.push(`${o} ${(100 * n1 / (n1 + n2)).toFixed(0)}%`);
  }
  console.log(`     display con ${dec ? 'un decimale' : cut ? 'interi troncati' : 'interi arrotondati'}: basta il primo salto in ${row.join(', ')}; lettura sbagliata ${wrong} volte su ${tot}, nessuna altezza uguale ${none}`);
  ok(wrong / tot < 0.005 && none === 0, `con un tocco si trova la lettura giusta (${dec ? 'un decimale' : cut ? 'troncati' : 'arrotondati'})`);
}
/* prima della risposta: quanto spesso la lettura provvisoria è già giusta, se il tappeto manda i due tempi */
for (const o of ['fc', 'cf']) for (const [name, f] of Object.entries(kinds)) {
  let first = 0, five = 0; const N = 1500;
  for (let k = 0; k < N; k++) { let ev = null; for (let i = 0; i < 5; i++) { ev = J.gtLearn(ev, send(...f(), o)); if (!i && J.gtRank(ev)[0] === o) first++; } if (J.gtRank(ev)[0] === o) five++; }
  console.log(`     ${J.GT[o][2]}, ${name}: provvisoria giusta al primo salto ${(first / N * 100).toFixed(0)}%, dopo cinque ${(five / N * 100).toFixed(0)}%`); if (name !== 'piccoli saltelli') ok(five / N > 0.7, `${name} (${o}): lettura provvisoria affidabile`);
}
/* la somma volo + contatto torna con il tempo passato dal pacchetto prima: separa tempi e altezze anche senza display */
for (const o of ['fc', 'cf', 'hc', 'ch']) for (const [name, f] of Object.entries(kinds)) {
  let good = 0, fam = 0; const N = 1000; for (let k = 0; k < N; k++) { let ev = null; for (let i = 0; i < 5; i++) { const [tf, tc] = f(); ev = J.gtLearn(ev, send(tf, tc, o), i ? tf + tc + rnd(-45, 45) : 0); } const r = J.gtRank(ev)[0]; good += r === o; fam += (J.GT[r][1] === 0) === (J.GT[o][1] === 0); }
  console.log(`     con gli intervalli, ${J.GT[o][2]}, ${name}: provvisoria giusta dopo cinque salti ${(good / N * 100).toFixed(0)}%`); ok(fam / N > 0.95, `${name} (${o}): tempi o altezze riconosciuti dagli intervalli ${(fam / N * 100).toFixed(0)}%`);
}
/* formato appreso dai valori scritti: se coincide con una lettura si usa quella */
for (const o in J.GT) for (const refc of [false, true]) {
  const W = [[455, 1900], [520, 2600], [580, 1500]].map(([tf, tc]) => ({ ref: Object.assign({ h: +(J.hFromTf(tf / 1000) * 100).toFixed(1) }, refc ? { tc } : {}), pkts: [pk(...send(tf, tc, o))] })), r = J.learn(W);
  if (!(r.ok && J.gtFromMap(r.map) === o)) ok(false, `appreso ${o}: ${JSON.stringify(r.map)}`); else if (refc) ok(true, `${o}: appreso da tre valori e riconosciuto`);
}
ok(J.gtFromMap(null) === null && J.gtFromMap({ type: 0x5a, len: 7, main: { o: 2, d: 'u16le', scale: 1, kind: 'tf' } }) === null && J.gtFromMap({ type: 0x10, len: 5, main: { o: 1, d: 'u16le', scale: 2, kind: 'tf' } }) === null, 'formati diversi: restano quelli appresi');
{ const m = { type: 0x10, len: 5, main: { o: 1, d: 'u16le', scale: 2, kind: 'tf' } }; ok(near(J.gtRead([1000, 700], m).tf, 0.5, 1e-9), 'i salti grezzi si rileggono anche con un formato appreso'); }
/* con uno storico di salti si decide da soli quale numero è il volo */
{ const hist = Array.from({ length: 30 }, () => rnd(430, 480) / 1000), rg = J.flights(hist); ok(rg[0] > 360 && rg[0] < 385 && rg[1] > 525 && rg[1] < 550 && J.flights(hist.slice(0, 5)) === null, `voli abituali: da ${rg[0].toFixed(0)} a ${rg[1].toFixed(0)} ms; con cinque salti è presto`);
  ok(J.gtVote([450, 1600], rg) === 'fc' && J.gtVote([1600, 450], rg) === 'cf' && J.gtVote([450, 480], rg) === null && J.gtVote([110, 2000], rg) === null, 'un salto vota solo se uno solo dei due numeri somiglia a un volo');
  let wrong = 0, open = 0, tot = 0, N = 3000; for (const o of J.GTT) for (let k = 0; k < N; k++) { let v = { fc: 0, cf: 0 }, w = null, n = 0; while (!w && n < 8) { const f = rnd(0, 1) < 0.08 ? rnd(80, 300) : rnd(420, 490), c = rnd(0, 1) < 0.5 ? rnd(40, 400) : rnd(400, 3000), q = o === 'fc' ? [f, c] : [c, f], x = J.gtVote(q, rg); if (x) v[x]++; w = J.gtWin(v); n++; } tot += n; if (!w) open++; else if (w !== o) wrong++; }
  ok(wrong / (2 * N) < 0.003 && open / (2 * N) < 0.005, `6000 inizi simulati, con l’8% di falsi salti: lettura sbagliata ${wrong} volte, ancora aperta dopo otto salti ${open}, in media ${(tot / 2 / N).toFixed(1)} salti`); }
{ const q = [824, 1428]; console.log('     foto 1, dalla più plausibile: ' + J.gtRank(J.gtLearn(null, q)).map(o => `${J.GT[o][2]} ${cm(q, o).toFixed(1)} cm`).join(' | ')); }
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
