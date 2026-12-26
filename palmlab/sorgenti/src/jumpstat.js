/* PalmLab · statistica dei salti: funzioni pure, senza pagina. L'unità è la seduta, non il salto: salti della stessa seduta si somigliano
   e contarli uno per uno farebbe sembrare certo quello che non lo è. */
(function (G) {
  'use strict';
  const PL = G.PL, { U, S, J } = PL, DAY = 864e5;

  /* le misure che si seguono. h: altezza di salto; rsi; p: potenza nei salti continui; k: rigidità */
  J.MET = { h: { name: 'altezza', d: 1, unit: 'cm' }, rsi: { name: 'RSI', d: 2, unit: '' }, p: { name: 'potenza', d: 1, unit: 'W/kg' }, k: { name: 'rigidità', d: 1, unit: 'kN/m' } };
  /* valore di una seduta (sm: J.summary) in una misura: il migliore o la media. Nei rimbalzi l'unità è la serie: la migliore, o la media di tutte. La rigidità ha solo la media:
     una rigidità più alta non è una prova migliore */
  J.val = (sm, m, stat) => { const mean = stat === 'mean'; return m === 'rsi' ? (mean ? sm.rsiMean : sm.rsiBest) : m === 'p' ? (!sm.endure ? NaN : mean ? sm.pMean : sm.endure.p) : m === 'k' ? sm.kMean / 1000 : (mean ? sm.mean : sm.best) * 100; };

  /* lo stesso valore sull'altezza di volo, in cm. Le percentuali partono da qui: i centimetri della salita sulle punte sono uguali per tutti i salti, e contarli
     fa sembrare più piccoli i cambiamenti, il CV e il vantaggio del CMJ sullo SJ rispetto agli studi, che usano il volo */
  J.valF = (sm, m, stat) => m === 'h' ? (stat === 'mean' ? sm.meanF : sm.bestF) * 100 : J.val(sm, m, stat);
  /* barre ed encoder non danno lo stesso valore: si confronta ognuno con se stesso, come nella Readiness */
  J.fam = j => j.src === 'encoder' ? 'enc' : 'mat';

  /* ---------- variazione al mese ----------
     pts: [[t, valore]] in ordine di tempo. Retta dei minimi quadrati; sedute vicine si somigliano, quindi l'intervallo si allarga secondo la correlazione r
     tra residui consecutivi (stimata su poche sedute è troppo bassa: + 2/n) e conta come se le sedute fossero n(1 − r)/(1 + r).
     b, lo, hi: unità ogni 30 giorni. Servono almeno cinque sedute in tre settimane */
  J.slope = pts => {
    const n = pts.length; if (n < 5 || pts[n - 1][0] - pts[0][0] < 21 * DAY) return null;
    const q = pts.map(p => [(p[0] - pts[0][0]) / (30 * DAY), p[1]]), f = S.linfit(q); if (!f) return null;
    const e = q.map(p => p[1] - f.at(p[0])), ss = S.sum(e.map(x => x * x)), r = ss > 0 ? U.clamp(S.sum(e.slice(1).map((x, i) => x * e[i])) / ss + 2 / n, 0, 0.9) : 0;
    const h = S.t95(Math.max(2, n * (1 - r) / (1 + r) - 2)) * f.see / Math.sqrt(f.sxx) * Math.sqrt((1 + r) / (1 - r)); return { b: f.b, lo: f.b - h, hi: f.b + h, real: Math.abs(f.b) > h, n };
  };

  /* ---------- effetto dell'ordine ----------
     ss: per ogni seduta i valori nell'ordine in cui sono stati saltati. Quanto ogni prova si scosta dalla media della sua seduta, in %, con intervallo al 95%.
     last, first: quota di sedute in cui la migliore è l'ultima o la prima prova; chance: quella che uscirebbe a caso */
  J.order = ss => {
    const use = ss.filter(v => v.length >= 3); if (use.length < 5) return null; const K = [];
    for (let k = 0; k < 8; k++) { const d = use.filter(v => v.length > k).map(v => (v[k] / S.mean(v) - 1) * 100); if (d.length < 5) break; const m = S.mean(d), h = S.t95(d.length - 1) * S.sd(d) / Math.sqrt(d.length); K.push({ k: k + 1, m, lo: m - h, hi: m + h, n: d.length }); }
    const at = f => use.filter(v => v.indexOf(Math.max(...v)) === f(v)).length / use.length;
    return { K, n: use.length, last: at(v => v.length - 1), first: at(() => 0), chance: S.mean(use.map(v => 1 / v.length)) };
  };

  /* ---------- due periodi a confronto ----------
     a: valori delle sedute di prima, b: di adesso, in ordine di tempo. Confronto tra medie sui logaritmi, quindi la differenza è in %; abs: differenza semplice, per misure già in %.
     La variabilità è una sola per i due periodi: è la stessa persona con lo stesso test, e stimarla su tre sedute darebbe intervalli senza senso.
     Le sedute vicine si somigliano: contarle come indipendenti farebbe passare per cambiamento una fluttuazione (una volta su sette, con correlazione 0,3). r è la correlazione tra sedute
     consecutive dentro i periodi, corretta perché su pochi dati esce bassa; la varianza di ogni media cresce di conseguenza e i gradi di libertà calano. rho: valore imposto */
  const infl = (n, r) => { let s = 1; for (let j = 1; j < n; j++) s += 2 * (1 - j / n) * r ** j; return s; };
  J.versus = (a, b, abs, rho) => {
    if (a.length < 3 || b.length < 3) return null; const f = abs ? x => x : Math.log, A = a.map(f), B = b.map(f), ma = S.mean(A), mb = S.mean(B), ea = A.map(x => x - ma), eb = B.map(x => x - mb), N = a.length + b.length, lag = e => S.sum(e.slice(1).map((x, i) => x * e[i])), ss = S.sum(ea.concat(eb).map(x => x * x));
    const r = rho != null ? rho : U.clamp((ss > 0 ? (lag(ea) + lag(eb)) / ss : 0) + 3 / N, 0, 0.8), fa = infl(a.length, r), fb = infl(b.length, r), se = Math.sqrt(ss / Math.max(1, N - fa - fb) * (fa / a.length + fb / b.length)), d = mb - ma, h = S.t95(Math.max(2, (N - 2) * (1 - r * r) / (1 + r * r))) * se, out = abs ? x => x : x => (Math.exp(x) - 1) * 100;
    return { d: out(d), lo: out(d - h), hi: out(d + h), real: Math.abs(d) > h, na: a.length, nb: b.length, r };
  };

  /* ---------- da dove viene un cambio di RSI ----------
     RSI = altezza di volo / contatto: i due effetti si moltiplicano senza resto. Medie geometriche dei rimbalzi; h, c, tot in %: (1 + h)(1 + c) = 1 + tot */
  J.geo = js => { const q = js.filter(j => !j.excl && j.tc > 0 && j.tf > 0), m = f => Math.exp(S.mean(q.map(j => Math.log(f(j))))); return q.length ? { h: m(J.flight), tc: m(j => j.tc) } : null; };
  J.split = (a, b) => { const h = b.h / a.h, c = a.tc / b.tc, p = x => (x - 1) * 100; return { h: p(h), c: p(c), tot: p(h * c), main: Math.abs(Math.log(h)) > Math.abs(Math.log(c)) ? 'h' : 'c' }; };

  /* ---------- ogni seduta contro il solito ----------
     pts: [[t, valore]]. Dalla quarta seduta in poi: d, lo scarto dalla media delle N prima; h, quanto può essere per caso al 95%, cioè t · errore tipico · √(1 + 1/k).
     L'errore tipico è uno solo, quello di tutto il periodo (D.change): così l'ultima torna con la frase sotto il grafico principale */
  J.control = (pts, N) => {
    const c = PL.D.change(pts, N); if (!c) return null; const q = S.t95(c.n - 1) * c.te, rows = [];
    pts.forEach((p, i) => { const b = pts.slice(Math.max(0, i - N), i).map(z => z[1]); if (b.length < 3) return; const m = S.mean(b), d = p[1] - m, h = q * Math.sqrt(1 + 1 / b.length); rows.push({ t: p[0], v: p[1], m, d, h, k: b.length, real: Math.abs(d) > h }); });
    return { rows, te: c.te };
  };

  /* ---------- la fascia dei salti di sempre ----------
     ss: per ogni seduta recente i suoi salti. Dove cadranno otto salti su dieci di una giornata nuova: conta sia quanto cambiano le giornate sia quanto cambiano i salti dello stesso giorno.
     I percentili dei salti già fatti, con cinque o sei sedute, ne conterrebbero solo sei o sette */
  J.band = ss => {
    const q = ss.filter(v => v.length), all = q.flat(), k = q.length, w = q.filter(v => v.length > 1); if (k < 3 || all.length < 6 || !w.length) return null; const m = q.map(S.mean), mm = S.mean(m), nh = k / S.sum(q.map(v => 1 / v.length));
    const sw2 = S.sum(w.map(v => S.sd(v) ** 2 * (v.length - 1))) / S.sum(w.map(v => v.length - 1)), sm2 = S.sd(m) ** 2, h = S.tq(0.9, k - 1 + (all.length - k) / 2) * Math.sqrt(Math.max(0, sm2 - sw2 / nh) + sw2 + sm2 / k); return { m: mm, lo: mm - h, hi: mm + h, k, n: all.length };
  };
  /* di quanto il migliore di n salti supera in media il loro valore medio, in deviazioni standard dentro la seduta: con più prove il migliore sale anche se non è cambiato niente */
  J.emax = n => [0, 0, 0.564, 0.846, 1.029, 1.163, 1.267, 1.352, 1.423, 1.485, 1.539][Math.min(10, Math.round(n))] + (n > 10 ? 0.41 * Math.log(n / 10) : 0);

  /* ---------- quante prove servono ----------
     ss: [[t, [valori della seduta]]]. L'errore tra due sedute ha due pezzi: la giornata (sb), che resta, e la singola prova (sw), che si riduce facendo la media di n prove.
     L'errore tipico delle medie contiene sb² + sw²/n; sw si misura dentro le sedute. at(n, s): da quanto in su due medie, di s sedute con n prove, sono diverse al 95% */
  J.trials = (ss, N) => {
    const q = ss.filter(r => r[1].length), w = q.filter(r => r[1].length > 1), c = PL.D.change(q.map(r => [r[0], S.mean(r[1])]), N); if (!c || w.length < 5) return null;
    const sw2 = S.sum(w.map(r => S.sd(r[1]) ** 2 * (r[1].length - 1))) / S.sum(w.map(r => r[1].length - 1)), nh = q.length / S.sum(q.map(r => 1 / r[1].length)), sb2 = Math.max(0, c.te ** 2 - sw2 / nh), t = S.t95(c.n - 1);
    return { sw: Math.sqrt(sw2), sb: Math.sqrt(sb2), now: Math.round(S.median(q.map(r => r[1].length))), n: q.length, at: (n, s = 1) => t * Math.SQRT2 * Math.sqrt((sb2 + sw2 / n) / s) };
  };

  /* ---------- la serie tipo ----------
     runs: per ogni serie i valori rimbalzo per rimbalzo, NaN dove manca. Per ogni posizione la media e la fascia in cui cadono otto serie su dieci.
     from, to: il tratto intorno al massimo in cui si resta entro il 5%, cioè quando si è a regime */
  J.shape = runs => {
    const P = []; for (let i = 0; ; i++) { const v = runs.map(r => r[i]).filter(U.isNum); if (v.length < Math.max(5, runs.length / 2)) break; P.push({ i: i + 1, m: S.mean(v), lo: S.q(v, 0.1), hi: S.q(v, 0.9), n: v.length }); }
    if (P.length < 4) return null; const top = Math.max(...P.map(p => p.m)); let a = P.findIndex(p => p.m === top), z = a; while (a > 0 && P[a - 1].m >= 0.95 * top) a--; while (z < P.length - 1 && P[z + 1].m >= 0.95 * top) z++;
    return { P, n: runs.length, from: P[a].i, to: P[z].i, drop: (1 - P[P.length - 1].m / top) * 100 };
  };

  /* ---------- il salto dopo i pesi ----------
     rows: [{ h: ore dall'ultima seduta di pesi per le gambe, d: scarto dal solito in % }]. Uno e due giorni dopo contro le sedute riposate (da tre a sei giorni): il confronto è tra
     gruppi, perché se salti quasi sempre il giorno dopo i pesi anche il tuo solito è un valore stanco. Almeno tre sedute per gruppo */
  J.after = rows => {
    const g = (a, z) => rows.filter(r => r.h >= a && r.h < z).map(r => r.d), rest = g(60, 156); if (rest.length < 3) return null;
    const G = [['Il giorno dopo', g(8, 36)], ['Due giorni dopo', g(36, 60)]].map(([name, v]) => { const c = J.versus(rest, v, true, 0); return c && Object.assign(c, { name }); }).filter(Boolean); return G.length ? { G, rest: rest.length } : null;
  };

  /* ---------- quale rialzo ----------
     ss: per ogni seduta una Map rialzo → valori. B: per rialzo la media delle medie di seduta con il suo intervallo al 95% e le sedute. Il migliore si confronta con ogni altro:
     dentro le stesse sedute se ce ne sono almeno tre con tutti e due, altrimenti tra sedute, con una variabilità sola; con più di un confronto il limite si alza (Bonferroni), perché il più alto è scelto dopo aver visto i dati */
  J.boxes = ss => {
    const by = new Map(); ss.forEach((m, i) => { for (const [b, v] of m) if (v.length) { if (!by.has(b)) by.set(b, []); by.get(b).push({ i, v: S.mean(v), n: v.length }); } });
    const B = [...by].sort((a, b) => a[0] - b[0]).map(([box, q]) => { const v = q.map(z => z.v), m = S.mean(v), h = v.length > 2 ? S.t95(v.length - 1) * S.sd(v) / Math.sqrt(v.length) : NaN; return { box, q, m, lo: m - h, hi: m + h, n: v.length, jumps: S.sum(q.map(z => z.n)) }; }); if (!B.length) return null;
    const top = B.reduce((a, b) => b.m > a.m ? b : a), rest = B.filter(b => b !== top), p = 1 - 0.025 / Math.max(1, rest.length);
    const cmp = rest.map(o => {
      const pr = top.q.map(z => { const w = o.q.find(y => y.i === z.i); return w ? z.v - w.v : NaN; }).filter(U.isNum); let d, h; if (pr.length > 2) { d = S.mean(pr); h = S.tq(p, pr.length - 1) * S.sd(pr) / Math.sqrt(pr.length); }
      else if (top.n > 2 && o.n > 2) { const a = o.q.map(z => z.v), b = top.q.map(z => z.v), df = a.length + b.length - 2; d = S.mean(b) - S.mean(a); h = S.tq(p, df) * Math.sqrt(((a.length - 1) * S.sd(a) ** 2 + (b.length - 1) * S.sd(b) ** 2) / df * (1 / a.length + 1 / b.length)); } else return { box: o.box, d: top.m - o.m, few: 1 };
      return { box: o.box, d, lo: d - h, hi: d + h, real: d > h, paired: pr.length > 2, n: pr.length };
    }).sort((a, b) => a.d - b.d); return { B, top, cmp };
  };
})(typeof window !== 'undefined' ? window : globalThis);
