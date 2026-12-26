// metodi statistici dei salti: valori di riferimento da scipy e controlli su storici simulati, dove si sa che cosa è vero
const PL = require('./load.js')(['core.js', 'vbt.js', 'drop.js', 'ble.js', 'jump.js', 'jumpstat.js']), { S, J, D } = PL, DAY = 864e5; let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; }, near = (a, b, e) => Math.abs(a - b) <= e;
let sd = 77; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(R())) * Math.cos(2 * Math.PI * R()), pc = x => (100 * x).toFixed(1) + '%';
/* sedute: giornata sb, singolo salto sw */
const ses = (k, n, sb, sw, m = 26) => Array.from({ length: k }, () => { const d = m + sb * gs(); return Array.from({ length: n }, () => d + sw * gs()); });

// ---- quantili
ok([[0.975, 3, 3.1824], [0.975, 10, 2.2281], [0.9, 5, 1.4759], [0.9875, 3, 4.1765], [0.9875, 2, 6.2053], [0.9, 3.7, 1.5576], [0.99167, 6.5, 3.2001]].every(([p, v, t]) => near(S.tq(p, v), t, 1e-4)), 'quantili della t come scipy, anche con gradi di libertà non interi');
{ const [a, b] = S.chi95(13.6); ok(near(a, 5.379, 0.03) && near(b, 25.567, 0.02), `chi quadrato con 13,6 gradi di libertà: ${a.toFixed(2)} e ${b.toFixed(2)} (scipy 5,38 e 25,57)`); }
ok(S.q([1, 2, 3, 4, 5, 6, 7, 8, 9], 0.1) === 1 && S.q([1, 2, 3, 4, 5, 6, 7, 8, 9], 0.9) === 9 && S.q([3, 1, 2], 0.5) === 2, 'quantili: il decimo percentile di nove valori è il più basso');

// ---- percentuali sul volo
{ const O = { offsetCm: 6, mass: 75 }, mk = (test, h, x = {}) => J.enrich(Object.assign({ src: 'mat', test, tf: Math.sqrt(8 * h / 100 / PL.g) }, x), O), a = J.summary([mk('CMJ', 30), mk('CMJ', 28)]), b = J.summary([mk('SJ', 27), mk('SJ', 26)]);
  ok(near(J.val(a, 'h', 'best'), 36, 1e-9) && near(J.valF(a, 'h', 'best'), 30, 1e-9) && near(J.valF(a, 'h', 'mean'), 29, 1e-9), 'l’altezza mostrata è 36,0 cm, quella delle percentuali è il volo, 30,0');
  ok(near((J.valF(a, 'h', 'best') / J.valF(b, 'h', 'best') - 1) * 100, 11.111, 0.001), 'vantaggio del CMJ sullo SJ: +11,1% sul volo (con i 6 cm sembrerebbe +9,1%)'); ok(near(a.cv, S.cv([30, 28]), 1e-12), 'CV della seduta sul volo');
  const o2 = Object.assign({}, O, { offsetCm: 0 }), c = J.summary([30, 28].map(h => J.enrich({ src: 'mat', test: 'CMJ', tf: Math.sqrt(8 * h / 100 / PL.g) }, o2))); ok(near(c.cv, a.cv, 1e-12) && near(J.valF(c, 'h', 'best'), J.valF(a, 'h', 'best'), 1e-9), 'cambiare la compensazione non cambia le percentuali'); }

// ---- 10/5: solo contatti sotto 250 ms
{ const mk = q => q.map(([c, v], i) => { const j = { src: 'mat', test: 'RJT', run: 1, t: i * 700, tf: v / 1000 }; if (c) j.tc = c / 1000; return J.enrich(j, { offsetCm: 6, mass: 75 }); }), slow = mk([[0, 400], [210, 420], [255, 560], [215, 430], [220, 430], [225, 430], [230, 430], [260, 560]]), r = J.run(slow, 'RJT');
  ok(r.fast === 5 && r.on.size === 5 && [...r.on].every(j => j.tc < 0.25), 'i due rimbalzi alti ma lenti (255 e 260 ms) non entrano nella media, anche con l’RSI più alto'); const k = J.run(mk([[0, 400], [210, 420], [255, 470], [262, 470], [270, 470]]), 'RJT'); ok(k.fast === 1 && k.loose && k.on.size === 4, 'meno di cinque contatti veloci: contano tutti, e la prova lo segnala'); ok(J.run(mk([[0, 400], [280, 500], [290, 510], [300, 520]]), 'RJT').fast === 0, 'nessun contatto veloce: la prova lo segnala'); }

// ---- errore tipico e intervallo
{ let inn = 0, K = 3000; for (let k = 0; k < K; k++) { const c = D.change(Array.from({ length: 16 }, (_, i) => [i * 4 * DAY, 32 + gs() * 0.8]), 6); if (c.teLo < 0.8 && c.teHi > 0.8) inn++; } ok(near(inn / K, 0.945, 0.015), `intervallo al 95% dell’errore tipico, 16 sedute: contiene quello vero nel ${pc(inn / K)} dei casi`); }

// ---- ogni seduta contro il solito
{ const pts = Array.from({ length: 24 }, (_, i) => [i * 4 * DAY, 32 + gs() * 0.8]), c = J.control(pts, 6), k = D.change(pts, 6), l = c.rows[c.rows.length - 1]; ok(c.rows.length === 21 && near(l.d, k.last.d, 1e-12) && near(l.d - l.h, k.last.lo, 1e-12) && l.real === k.last.real, 'l’ultima barra dice la stessa cosa della frase sotto il grafico principale'); ok(c.rows[0].k === 3 && c.rows[0].h > l.h, 'con meno sedute prima la fascia è più larga');
  let out = 0, n = 0; for (let k = 0; k < 1500; k++) for (const r of J.control(Array.from({ length: 24 }, (_, i) => [i * 4 * DAY, 32 + gs() * 0.8]), 6).rows) { n++; if (r.real) out++; } ok(out / n < 0.05 && out / n > 0.025, `senza cambiamenti esce dalla fascia il ${pc(out / n)} delle sedute: meno di una su venti, perché ognuna conta anche nell’errore tipico`); }

// ---- quante prove servono
{ let sb = 0, sw = 0, at3 = 0, hit = 0, K = 1200; for (let k = 0; k < K; k++) { const q = ses(32, 3, 0.55, 0.82), T = J.trials(q.slice(0, 30).map((v, i) => [i * 4 * DAY, v]), 6); sb += T.sb ** 2; sw += T.sw ** 2; at3 += T.at(3); if (Math.abs(S.mean(q[30]) - S.mean(q[31])) > T.at(3)) hit++; } sb = Math.sqrt(sb / K); sw = Math.sqrt(sw / K);
  ok(near(sb, 0.55, 0.04) && near(sw, 0.82, 0.02), `giornata e singolo salto separati: ${sb.toFixed(2)} e ${sw.toFixed(2)} cm (veri 0,55 e 0,82)`); ok(near(hit / K, 0.05, 0.02), `due sedute uguali superano la differenza minima reale nel ${pc(hit / K)} dei casi`);
  const T = J.trials(ses(30, 3, 0.55, 0.82).map((v, i) => [i * 4 * DAY, v]), 6); ok(T.now === 3 && T.at(6) < T.at(3) && T.at(3, 2) < T.at(3) && near(T.at(3, 2) * Math.SQRT2, T.at(3), 1e-12) && J.trials([[0, [1, 2]]], 6) === null, 'più prove e due sedute rendono il test più fine; con poche sedute niente'); }

// ---- fascia dei salti di sempre
{ for (const [k, n, sb, sw] of [[6, 3, 0.55, 0.82], [3, 3, 0.55, 0.82], [6, 4, 0.8, 0.6]]) { let a = 0, m = 0; for (let r = 0; r < 4000; r++) { const q = ses(k + 1, n, sb, sw), B = J.band(q.slice(0, k)); for (const x of q[k]) { m++; if (x >= B.lo && x <= B.hi) a++; } } ok(near(a / m, 0.8, 0.03), `${k} sedute da ${n} salti: nella fascia cade il ${pc(a / m)} dei salti di una giornata nuova (promesso 80%)`); } ok(J.band([[1, 2], [2, 3]]) === null, 'con due sedute nessuna fascia'); }

// ---- migliore di n prove
{ const e = n => { let s = 0; for (let k = 0; k < 40000; k++) { let m = -9; for (let i = 0; i < n; i++) m = Math.max(m, gs()); s += m; } return s / 40000; }; ok([2, 3, 5, 8].every(n => near(e(n), J.emax(n), 0.02)) && near(e(20), J.emax(20), 0.05), 'il migliore di 2, 3, 5, 8 e 20 prove supera la media di quanto atteso'); }

// ---- la serie tipo
{ const run = () => Array.from({ length: 12 }, (_, i) => (i < 3 ? 1 + i * 0.1 : i > 9 ? 1.1 : 1.3) + gs() * 0.01), T = J.shape(Array.from({ length: 10 }, run)); ok(T.from === 4 && T.to === 10 && T.P.length === 12 && near(T.drop, 15, 1.5) && T.P[5].lo < 1.3 && T.P[5].hi > 1.3, `a regime dal rimbalzo ${T.from} al ${T.to}, alla fine −${T.drop.toFixed(0)}%`); ok(J.shape([[1, 2, 3, 4]]) === null, 'con una serie sola niente'); }

// ---- dopo i pesi
{ let hit = 0, fp = 0, base = 0, K = 1200; for (let k = 0; k < K; k++) { const mk = (n, h, d) => Array.from({ length: n }, () => ({ h, d: d + gs() * 3 })), a = J.after([].concat(mk(14, 20, -4), mk(5, 45, 0), mk(6, 80, 0))), z = J.after([].concat(mk(14, 20, 0), mk(6, 80, 0))); if (a.G[0].real) hit++; if (z.G[0].real) fp++; base = a.rest; }
  ok(hit / K > 0.7 && near(fp / K, 0.05, 0.02) && base === 6, `calo vero del 4% il giorno dopo i pesi: visto nel ${pc(hit / K)} dei casi, anche se quasi tutte le sedute sono il giorno dopo; senza calo ${pc(fp / K)}`); ok(J.after([{ h: 20, d: 1 }, { h: 21, d: 1 }, { h: 22, d: 2 }]) === null, 'senza sedute riposate nessun confronto'); }

// ---- quale rialzo
{ const m = (a, b, c) => new Map([[20, [a]], [30, [b]], [45, [c]]]), q = J.boxes([m(1.42, 1.55, 1.50), m(1.47, 1.60, 1.51), m(1.36, 1.52, 1.49), m(1.44, 1.58, 1.46)]), c20 = q.cmp.find(o => o.box === 20), c45 = q.cmp.find(o => o.box === 45);
  ok(q.top.box === 30 && c20.paired && near(c20.d, 0.14, 1e-9) && near(c20.lo, 0.110467, 1e-4) && c20.real && near(c45.lo, -0.011681, 1e-4) && near(c45.hi, 0.156681, 1e-4) && !c45.real && q.cmp[0].box === 45, 'da 30 cm meglio che da 20, non dimostrato contro 45: intervalli come scipy, con Bonferroni');
  let fp = 0, K = 1500; for (let k = 0; k < K; k++) { const z = J.boxes(Array.from({ length: 6 }, () => { const d = 1.5 + 0.05 * gs(); return new Map([20, 30, 40, 50].map(b => [b, [d + 0.05 * gs(), d + 0.05 * gs()]])); })); if (z.cmp.every(o => o.real)) fp++; } ok(fp / K < 0.05, `quattro rialzi uguali: ne risulta uno migliore degli altri nel ${pc(fp / K)} dei casi`); ok(J.boxes([new Map([[30, [1.5]]]), new Map([[40, [1.6]]])]).cmp[0].few === 1, 'con una seduta per rialzo si dice solo che servono altre sedute'); }

ok(J.fam({ src: 'encoder' }) === 'enc' && J.fam({ src: 'mat' }) === 'mat' && J.fam({ src: 'manual' }) === 'mat', 'encoder da una parte, barre e valori scritti a mano dall’altra');
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
