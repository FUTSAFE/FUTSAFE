/* PalmLab · salti: calcoli dal tempo di volo, rilevamento con l'encoder alla cintura, apprendimento del formato delle barre GT01. */
(function (G) {
  'use strict';
  const PL = G.PL, { S, F, U } = PL, DT = PL.DT, g = PL.g;
  const J = PL.J = {};

  J.TESTS = {
    CMJ: { name: 'CMJ', long: 'Countermovement jump' },
    SJ: { name: 'SJ', long: 'Squat jump' },
    ABK: { name: 'Abalakov', long: 'CMJ con le braccia' },
    /* box: si parte da un rialzo; tc: il tempo di contatto fa parte del test.
       Drop jump: rimbalzo, contatto più breve possibile. Depth jump: si cerca l'altezza massima e il contatto può allungarsi */
    DJ: { name: 'Drop jump', long: 'Drop jump: dal rialzo, contatto più breve possibile', box: true, tc: true, main: 'rsi' },
    DEP: { name: 'Depth jump', long: 'Depth jump: dal rialzo, più in alto possibile', box: true, tc: true },
    /* rb: rimbalzi dopo il salto da fermo che li avvia, che non conta; hops: quanti ne contano al massimo; side: una gamba alla volta (j.side: 'L' o 'R')
       main: la misura che si segue nel tempo, 'rsi' o 'p' (potenza); dove manca, l'altezza */
    CRJ: { name: 'CMJ + rimbalzo', long: 'CMJ e subito un rimbalzo, tutti e due al massimo', tc: true, rb: true, hops: 1, main: 'rsi' },
    RJ5: { name: '5 balzi', long: '5 balzi massimi: il primo avvia, contano gli altri 4', tc: true, rb: true, hops: 4, main: 'rsi' },
    RJT: { name: 'RJT 10/5', long: '10 rimbalzi, media dei 5 migliori RSI', tc: true, rb: true, hops: 10, main: 'rsi' },
    POG: { name: 'Pogo', long: 'Rimbalzi di caviglia, ginocchia quasi tese', tc: true, rb: true, main: 'rsi' },
    RJ: { name: 'Salti continui', long: 'Salti continui (Bosco)', tc: true, rb: true, main: 'p' },
    CMJ1: { name: 'CMJ a 1 gamba', short: 'CMJ', long: 'CMJ a una gamba, mani ai fianchi', side: true },
    SJ1: { name: 'SJ a 1 gamba', short: 'SJ', long: 'Squat jump a una gamba, mani ai fianchi', side: true },
    DJ1: { name: 'Drop a 1 gamba', short: 'Drop jump', long: 'Drop jump a una gamba: contatto più breve possibile', box: true, tc: true, side: true },
    POG1: { name: 'Pogo a 1 gamba', short: 'Pogo', long: 'Rimbalzi di caviglia a una gamba', tc: true, rb: true, side: true }
  };
  J.main = t => (J.TESTS[t] || {}).main || 'h'; J.isRun = t => !!(J.TESTS[t] || {}).rb;
  /* come si presentano nella pagina Salti; fv: gli stessi test con carichi crescenti */
  J.GROUPS = [['fermo', 'Da fermo', ['CMJ', 'SJ', 'ABK']], ['reat', 'Reattivi', ['DJ', 'DEP', 'CRJ', 'RJ5', 'RJT', 'POG']], ['uno', 'Una gamba', ['CMJ1', 'SJ1', 'DJ1', 'POG1']], ['res', 'Continui', ['RJ']], ['fv', 'Profilo F-V', ['SJ', 'CMJ']]];
  J.SIDES = { L: 'sinistra', R: 'destra' };
  /* dal nome di un esercizio (FightTech, italiano o inglese) al test; null se non è uno di quelli */
  J.testOf = name => {
    const n = String(name || '').toLowerCase(), one = /(\b(una|1|single|one)[ -]?(gamba|leg)\b)|monopod|unilateral|\b(dx|sx|left|right)\b|destr|sinistr/.test(n);
    if (one) { const b = J.testOf(n.replace(/destr[aoe]?|sinistr[aoe]?|monopod\w*|unilateral\w*|\b(una|1|single|one)[ -]?(gamba|leg)\b|\b(dx|sx|left|right)\b/g, ' ')); return { CMJ: 'CMJ1', SJ: 'SJ1', DJ: 'DJ1', POG: 'POG1' }[b] || b; }
    for (const [t, re] of [['CRJ', /\bcmrj\b|countermovement rebound|cmj ?(\+|e|con|and|with) ?(un )?(rimbalz|rebound)/], ['RJ5', /5 ?-?max|5 balzi|(five|5) (max(imal)? )?hops?/], ['POG', /\bpogo\b|rimbalzi di caviglia|ankle hop/], ['ABK', /abalakov|\babk\b|\bcmja\b|con (le )?braccia|arm swing/], ['DEP', /depth ?jump/], ['DJ', /drop ?jump|\bdj\b|salto in caduta/], ['RJT', /10 ?[/\-] ?5|\brjt\b|rebound/], ['RJ', /continu|ripetut|repeated|bosco/], ['CMJ', /counter ?-?movement|contro ?-?movimento|\bcmj\b/], ['SJ', /squat ?-?jump|jump ?-?squat|salto (da|in|con) squat|\bsj\b/]]) if (re.test(n)) return t;
    return null;
  };
  J.sideOf = name => { const n = String(name || '').toLowerCase(); return /\bsx\b|sinistr|\bleft\b/.test(n) ? 'L' : /\bdx\b|destr|\bright\b/.test(n) ? 'R' : undefined; };
  /* due altezze diverse:
     volo    dal distacco all'apice, h = g·t²/8: la sola che le barre misurano
     salto   dalla posizione in piedi all'apice: volo + salita sulle punte (off, di serie 6 cm come FightTech). È quella mostrata come «altezza».
     Il volo resta alla base di RSI e mRSI; la potenza di Sayers vuole l'altezza di salto (jump-and-reach) */
  J.OFF = 6;
  J.hFromTf = (tf, off = 0) => g * tf * tf / 8 + off;
  J.tfFromH = h => Math.sqrt(8 * h / g);
  J.flight = j => U.isNum(j.tf) ? J.hFromTf(j.tf) : j.h;
  /* un salto già calcolato, riportato alla compensazione di adesso: il tempo di volo non cambia */
  J.rescale = (j, offCm) => {
    if (!U.isNum(j.tf)) return j; const h = J.hFromTf(j.tf, (offCm || 0) / 100);
    if (U.isNum(j.pp) && U.isNum(j.h)) j.pp += 60.7 * (h - j.h) * 100; j.h = h; if (j.tc > 0) j.rsi = J.rsi(J.flight(j), j.tc); return j;
  };
  J.rsi = (h, tc) => (tc > 0 ? h / tc : NaN);                   // m/s (Flanagan e Comyns, 2008)
  /* potenza media nei salti continui, W/kg (Bosco et al., 1983) */
  J.bosco = (tfSum, tTot, n) => (tTot > tfSum && n > 0 ? g * g * tfSum * tTot / (4 * n * (tTot - tfSum)) : NaN);
  /* rigidità verticale, modello massa-molla (Dalleau et al., 2004), N/m */
  J.stiff = (m, tf, tc) => (m > 0 && tc > 0 ? m * Math.PI * (tf + tc) / (tc * tc * ((tf + tc) / Math.PI - tc / 4)) : NaN);
  J.fmax = (m, tf, tc) => (m > 0 && tc > 0 ? m * g * Math.PI / 2 * (tf / tc + 1) : NaN);
  /* potenza di picco stimata dal CMJ (Sayers et al., 1999), W */
  J.sayers = (hCm, bm) => 60.7 * hCm + 45.3 * bm - 2055;

  /* ---------- serie di rimbalzi ----------
     Un salto senza contatto valido parte da fermo: apre la serie e non è un rimbalzo (still). Ne apre una anche chi era uscito dalle barre: tra i due atterraggi passa molto più tempo
     di contatto e volo, e quel contatto è il tempo passato fermi. Nei salti importati da FightTech valgono le sue serie. Un contatto troppo breve per essere vero (short) non la spezza:
     quel rimbalzo conta nel numero, non nelle medie */
  J.TCMIN = 0.08; /* s. Sotto non è un appoggio: è un tallone che esce dai raggi, o il valore fisso di 40 o 51 ms che si trova nelle esportazioni di FightTech */
  const AWAY = 2500, ftSet = j => String(j.ftKey).split('|').slice(0, 3).join('|');
  J.runs = js => {
    const out = []; let cur = null, p = null;
    for (const j of js) {
      const gone = !!p && !j.ftKey && j.src !== 'manual' && j.t - p.t > ((j.tf || 0) + (j.tc || 0)) * 1000 + AWAY, other = !!p && !!j.ftKey && !!p.ftKey && ftSet(j) !== ftSet(p);
      if (!cur || gone || other || !(j.tc > 0 || j.short)) { cur = []; cur.still = gone || !(j.tc > 0); out.push(cur); } cur.push(j); p = j;
    }
    return out;
  };
  /* i rimbalzi di una serie che il test prevede: oltre il numero previsto quelli in più non contano */
  const hopsOf = (q, T) => { const all = (q.still != null ? q.still : !(q[0].tc > 0)) ? q.slice(1) : q; return T.hops ? all.slice(0, T.hops) : all; }, good = j => !j.excl && j.tf > 0 && j.tc >= J.TCMIN;
  J.series = js => { const T = J.TESTS[(js[0] || {}).test] || {}; return J.runs(js).map(q => { const reb = hopsOf(q, T), n = q.length - (q.still ? 1 : 0); return { t: q[0].t, entry: q.still && !q[0].excl ? q[0] : null, hops: reb.filter(good), k: reb.length, extra: n - reb.length, dur: q[0].dur, js: q }; }); };
  /* salti che danno altezza e media: nei test di rimbalzo quello che avvia resta fuori; nel CMJ + rimbalzo l'altezza è proprio la sua */
  J.counted = js => {
    const T = J.TESTS[(js[0] || {}).test] || {}; if (!T.rb) return js.filter(j => !j.excl);
    const se = J.series(js), hop = se.filter(s => s.hops.length); if (!hop.length) return js.filter(j => !j.excl);
    return T.hops === 1 ? se.map(s => s.entry).filter(Boolean) : hop.flatMap(s => s.hops);
  };
  /* contatto oltre il quale il ciclo allungamento-accorciamento non è più «rapido»: soglia convenzionale (Schmidtbleicher, 1992; Flanagan e Comyns, 2008) */
  J.FAST = 0.25;
  /* una serie (vedi J.runs). reb: i rimbalzi che il test prevede; on: quelli che entrano nella media, sempre gli stessi per RSI, contatto, volo e rigidità
     10/5: i cinque RSI più alti con contatto fino a 250 ms; con meno di cinque si usano tutti e lo si dice (loose)
     pogo: i centrali, da otto rimbalzi in su senza i primi due e gli ultimi due, come nel foot-ankle rebound jump test (Tourillon et al., 2024); da cinque a sette senza i primi due
     negli altri tutti. tc, tf: s; fl: altezza di volo, m; f: rimbalzi al secondo; cv: dell'RSI */
  J.run = (js, test) => {
    const reb = hopsOf(js, J.TESTS[test] || {}), ok = reb.filter(good), n = reb.length; if (!ok.length) return null;
    const fast = ok.filter(j => j.tc <= J.FAST), loose = test === 'RJT' && fast.length < 5; let on = ok; if (test === 'RJT') on = [...(loose ? ok : fast)].sort((a, b) => b.rsi - a.rsi).slice(0, 5); else if ((test === 'POG' || test === 'POG1') && n >= 5) on = ok.filter(j => { const i = reb.indexOf(j); return i >= 2 && (n < 8 || i < n - 2); }); if (!on.length) on = ok;
    const m = f => S.mean(on.map(f).filter(U.isNum)), tc = m(j => j.tc), tf = m(j => j.tf);
    return { js, reb, ok, on: new Set(on), n, fast: fast.length, loose, entry: reb[0] !== js[0] && !js[0].excl ? js[0] : null, side: js[0].side, t: js[0].t, rsi: m(j => j.rsi), fl: m(J.flight), tc, tf, rsr: m(j => j.tf / j.tc), k: m(j => j.k), f: 1 / (tc + tf), cv: S.cv(on.map(j => j.rsi)) };
  };
  /* rimbalzo impossibile in mezzo agli altri. Un atterraggio fuori dai raggi somma due voli (tempo più che doppio, altezza oltre quattro volte); un volo troppo basso per liberare i raggi
     somma due contatti (circa il triplo); un tallone che si stacca spezza un appoggio in due (volo e contatto minimi). I limiti stanno larghi: un rimbalzo venuto male è un dato, non un errore.
     Servono almeno tre rimbalzi per dirlo */
  J.runOdd = (j, reb) => { if (reb.length < 3 || !(j.tc > 0)) return false; const v = (j.tf / S.median(reb.map(q => q.tf))) ** 2, c = j.tc / S.median(reb.map(q => q.tc)); return v < 0.25 || v > 2.5 || c < 0.5 || c > 2.8; };
  /* esclude da soli i rimbalzi impossibili di una serie, e li rimette se con quelli dopo tornano credibili. Non tocca le scelte dell'utente (keep, o escluso a mano) */
  J.runCheck = js => { const reb = js.filter(j => j.tc > 0); for (const j of reb) { if (j.keep || (j.excl && !j.odd)) continue; if (J.runOdd(j, reb)) { j.excl = true; j.odd = 1; } else if (j.odd) { j.excl = false; delete j.odd; } } return reb; };
  /* velocità di stacco dal tempo di volo, m/s */
  J.vto = j => g * j.tf / 2;
  /* RSI di ogni serie. 10/5: media dei cinque più alti tra i rimbalzi con contatto fino a 250 ms (Harper et al., 2011; Stratford et al., 2020); con meno di cinque
     si usano tutti e lo si dice (loose). 5 balzi: media dei quattro dopo il primo (Lloyd et al., 2009) */
  J.reactive = js => {
    const test = (js[0] || {}).test, need = { RJT: 10, RJ5: 4 }[test] || 1, S0 = J.series(js);
    const all = S0.map(s => { const r = J.run(s.js, test); return r && Object.assign(r, { hops: s.hops, extra: s.extra, dur: s.dur, done: s.k >= need, h: r.fl, rsi: test === 'RJT' && r.on.size < 5 ? NaN : r.rsi }); }).filter(Boolean);
    const ok = all.filter(q => U.isNum(q.rsi) && q.done); return { series: all, best: ok.length ? ok.reduce((a, b) => b.rsi > a.rsi ? b : a) : null };
  };
  /* salti continui divisi in finestre di w secondi, contando dall'inizio del primo contatto: un rimbalzo sta nella finestra in cui finisce. T: durata prevista */
  J.windows = (hops, w = 15, T = 0) => {
    const W = []; let t = 0; const last = T > 0 ? Math.max(0, Math.ceil(T / w - 1e-9) - 1) : 1e9;
    for (const j of hops) { t += j.tf + j.tc; const i = Math.min(last, Math.max(0, Math.ceil(t / w - 1e-9) - 1)); (W[i] = W[i] || []).push(j); }
    return Array.from(W, q => { if (!q) return null; const tf = S.sum(q.map(j => j.tf)), tt = tf + S.sum(q.map(j => j.tc)); return { n: q.length, dur: tt, p: J.bosco(tf, tt, q.length), h: S.mean(q.map(J.flight)), tc: S.mean(q.map(j => j.tc)) }; }).filter((q, i, a) => q && (i === 0 || T > 0 || q.dur >= 0.5 * w || i < a.length - 1));
  };
  /* resistenza in una serie: potenza di ogni finestra e quanto ne resta alla fine (ultima / prima) */
  J.endure = s => {
    const h = s.hops; if (h.length < 3) return null; const w = J.windows(h, 15, s.dur || 0), tf = S.sum(h.map(j => j.tf)), tt = tf + S.sum(h.map(j => j.tc)), hs = h.map(J.flight), k = Math.min(3, Math.floor(h.length / 2));
    return { n: h.length, dur: tt, p: J.bosco(tf, tt, h.length), w, keep: w.length > 1 ? w[w.length - 1].p / w[0].p : NaN, h: S.mean(hs), tc: S.mean(h.map(j => j.tc)), drop: k ? 1 - S.mean(hs.slice(-k)) / S.mean(hs.slice(0, k)) : NaN };
  };

  /* ---------- destra e sinistra ----------
     Medie sui logaritmi, quindi differenze in %. Quanto oscillano le prove di una gamba si stima da tutte, anche dalle sedute passate (past: elenchi di salti);
     la differenza è reale quando l'intervallo al 95% non comprende lo zero (stessa idea di Exell et al., 2012). In % sulla gamba più forte (Bishop et al., 2018) */
  J.asym = (js, f = J.flight, past = []) => {
    const side = (a, s) => a.filter(j => j.side === s && !j.excl && f(j) > 0).map(j => Math.log(f(j))), L = side(js, 'L'), R = side(js, 'R'); if (!L.length || !R.length) return null;
    let ss = 0, df = 0; for (const q of [L, R].concat(past.flatMap(a => [side(a, 'L'), side(a, 'R')]))) if (q.length > 1) { const m = S.mean(q); for (const x of q) ss += (x - m) ** 2; df += q.length - 1; }
    const d = S.mean(R) - S.mean(L), sd = df > 0 ? Math.sqrt(ss / df) : NaN, e = S.t95(df) * sd * Math.sqrt(1 / L.length + 1 / R.length), a = Math.abs(d), pc = x => 100 * (1 - Math.exp(-x));
    return { nL: L.length, nR: R.length, L: Math.exp(S.mean(L)), R: Math.exp(S.mean(R)), topL: Math.exp(S.max(L)), topR: Math.exp(S.max(R)), strong: d >= 0 ? 'R' : 'L', pct: pc(a), lo: pc(a - e), hi: pc(a + e), cv: 100 * (Math.exp(sd) - 1), df, real: a > e, need: sd > 0 && a > 0 ? Math.max(3, Math.ceil(2 * (2.05 * sd / a) ** 2)) : NaN };
  };

  /* ---------- profilo di caduta ----------
     Drop e depth jump da rialzi diversi: per ogni altezza la media dei salti (o.f: RSI nel drop, altezza nel depth), con la variabilità stimata da tutti i rialzi insieme.
     near: rialzi che non si distinguono dal migliore. Il rialzo davvero migliore è tra questi, o è il primo, almeno 95 volte su 100 (stessa idea dei confronti con il migliore di Hsu) */
  J.drops = (js, f) => {
    const by = new Map(); for (const j of js) if (!j.excl && j.boxH > 0 && f(j) > 0) { if (!by.has(j.boxH)) by.set(j.boxH, []); by.get(j.boxH).push(j); } if (!by.size) return null;
    let ss = 0, df = 0; const rows = [...by].sort((a, b) => a[0] - b[0]).map(([box, l]) => { const v = l.map(f), m = S.mean(v); for (const x of v) ss += (x / m - 1) ** 2; df += v.length - 1; return { box, n: v.length, v: m, top: Math.max(...v), h: S.mean(l.map(J.flight)), tc: S.mean(l.map(j => j.tc).filter(U.isNum)) }; });
    const sd = df > 0 ? Math.sqrt(ss / df) : NaN, best = rows.reduce((a, b) => b.v > a.v ? b : a), near = rows.filter(r => r !== best && !(1 - r.v / best.v > S.t95(df) * sd * Math.sqrt(1 / r.n + 1 / best.n)));
    return { rows, best, near, sd, df, edge: rows.length > 1 && best === rows[rows.length - 1] };
  };

  /* ---------- profilo forza-velocità con carichi (Samozino et al., 2008; per il CMJ Jiménez-Reyes et al., 2017) ----------
     Medie della spinta dal solo volo: F = m·g·(h/hPO + 1), v = √(g·h/2), con m = corpo + carico e hPO = corsa della spinta (o.hpo in m, o quella misurata dall'encoder,
     j.hpo, media dei salti a quel carico). Per ogni carico il salto migliore; retta F–v per kg di peso corporeo, con gli errori standard della retta. */
  J.fv = (js, o) => {
    const by = new Map(), run = l => { const v = js.filter(j => !j.excl && (j.load || 0) === l && j.hpo > 0).map(j => j.hpo); return v.length ? S.mean(v) : o.hpo; };
    for (const j of js) { const l = j.load || 0, h = J.flight(j), q = by.get(l); if (j.excl || !(j.tf > 0)) continue; if (!q) { const hpo = run(l); if (hpo > 0.1) by.set(l, { load: l, h, hpo, n: 1 }); } else { q.n++; if (h > q.h) q.h = h; } }
    const m0 = o.mass, pts = m0 > 0 ? [...by.values()].sort((a, b) => a.load - b.load).map(q => { const F = (m0 + q.load) * g * (q.h / q.hpo + 1) / m0, v = Math.sqrt(g * q.h / 2); return Object.assign(q, { F, v, P: F * v }); }) : [];
    const out = { pts, ok: false }, f = pts.length > 1 ? S.linfit(pts.map(p => [p.v, p.F])) : null; if (!f || !(f.b < 0)) { out.bad = pts.length > 1; return out; }
    const a = f.a, b = f.b; Object.assign(out, { ok: true, n: pts.length, fit: f, F0: a, V0: -a / b, P: -a * a / (4 * b), slope: b, r2: f.r2 });
    if (f.n > 2) {
      const vb = f.see ** 2 / f.sxx, va = f.see ** 2 * (1 / f.n + f.xb ** 2 / f.sxx), c = -f.xb * vb, se = (x, y) => Math.sqrt(Math.max(0, x * x * va + y * y * vb + 2 * x * y * c));
      out.seF = Math.sqrt(va); out.seP = se(-a / (2 * b), a * a / (4 * b * b)); out.seV = se(-1 / b, a / (b * b));
    }
    return out;
  };
  /* sollevamento del tallone allo stacco, in cm, dalle misure del piede (Wade et al., 2020): 0,88 · (malleolo mediale → punta) + suola − altezza della caviglia */
  J.heelLift = (foot, ankle, sole = 0) => 0.88 * foot + sole - ankle;

  /* completa un salto con le grandezze derivate */
  J.enrich = (j, o) => {
    const off = (o.offsetCm || 0) / 100;
    j.h = U.isNum(j.tf) ? J.hFromTf(j.tf, off) : j.h;
    if (U.isNum(j.tc) && j.tc > 0) { j.rsi = J.rsi(J.flight(j), j.tc); }
    /* massa-molla: vale per i rimbalzi, non per il piegamento ampio del depth jump */
    if (U.isNum(j.tc) && j.tc > 0 && j.test !== 'DEP') { j.k = J.stiff(o.mass, j.tf, j.tc); j.fm = J.fmax(o.mass, j.tf, j.tc); }
    if (o.mass > 0) j.bm = o.mass - (j.load || 0);
    if (o.mass > 0 && (j.test === 'CMJ' || j.test === 'ABK' || j.test === 'SJ') && !(j.load > 0)) j.pp = J.sayers(j.h * 100, o.mass);
    return j;
  };
  /* salti fuori scala in un file importato (chi entra o esce dalle barre): meno del 60% o più del 160% della mediana di quel test */
  J.oddOnes = js => { const by = {}; for (const j of js) (by[j.test + '|' + (j.load || 0)] = by[j.test + '|' + (j.load || 0)] || []).push(j); const out = []; for (const k in by) { const m = S.median(by[k].map(J.flight)); if (by[k].length >= 3) out.push(...by[k].filter(j => J.flight(j) < 0.6 * m || J.flight(j) > 1.6 * m)); } return out; };
  /* riepilogo di un gruppo di salti dello stesso test */
  J.summary = (jumps, o = {}) => {
    const js = J.counted(jumps).filter(j => U.isNum(j.h)), T = J.TESTS[(jumps[0] || {}).test] || {};
    if (!js.length) return { n: 0 };
    const hs = js.map(j => j.h), best = Math.max(...hs);
    /* cv, bestF e meanF sull'altezza di volo: vedi J.valF */
    const fs = js.map(J.flight), out = { n: js.length, best, mean: S.mean(hs), sd: S.sd(hs), cv: S.cv(fs), bestJump: js[hs.indexOf(best)] }; out.bestF = J.flight(out.bestJump); out.meanF = S.mean(fs);
    const withTc = (T.hops === 1 ? J.series(jumps).flatMap(s => s.hops) : js).filter(j => U.isNum(j.tc) && j.tc > 0);
    if (withTc.length) {
      const r = withTc.map(j => j.rsi);
      out.rsiBest = Math.max(...r); out.rsiMean = S.mean(r); out.tcMean = S.mean(withTc.map(j => j.tc)); out.flMean = S.mean(withTc.map(J.flight)); out.rsrMean = S.mean(withTc.map(j => j.tf / j.tc));
      out.kMean = S.mean(withTc.map(j => j.k).filter(U.isNum));
      out.fast = withTc.filter(j => j.tc <= J.FAST).length;
      if (T.hops) { const q = J.reactive(jumps), b = q.best; if (b) { out.rsiTest = b.rsi; out.loose = !!b.loose; out.trials = q.series.length; } if (jumps[0].test === 'RJT' && b) out.rsiTop5 = b.rsi; }
      /* rimbalzi: ogni serie completa vale uno. rsiBest: la serie migliore; il resto è la media delle serie, dai rimbalzi che entrano nella loro media */
      if (T.rb) { const rs = J.reactive(jumps).series.filter(q => q.done && U.isNum(q.rsi)), mm = k => S.mean(rs.map(q => q[k]).filter(U.isNum)); out.runs = rs; out.rsiBest = rs.length ? S.max(rs.map(q => q.rsi)) : NaN; for (const [a, b] of [['rsiMean', 'rsi'], ['tcMean', 'tc'], ['flMean', 'fl'], ['kMean', 'k'], ['fMean', 'f'], ['rsrMean', 'rsr']]) out[a] = mm(b); }
      const tfSum = S.sum(withTc.map(j => j.tf)), tTot = S.sum(withTc.map(j => j.tf + j.tc));
      out.bosco = J.bosco(tfSum, tTot, withTc.length);
      /* salti continui: la serie migliore; il calo si legge dentro la serie, non tra una serie e l'altra */
      if (jumps[0].test === 'RJ') { const e = out.runs.map(q => { const z = J.endure(q); q.p = z ? z.p : NaN; return z; }).filter(Boolean); if (e.length) { const b = e.reduce((a, q) => q.p > a.p ? q : a); out.endure = b; out.bosco = b.p; out.pMean = S.mean(e.map(q => q.p)); out.fatigue = b.drop; } }
    }
    const tt = js.filter(j => U.isNum(j.ttt) && j.ttt > 0);
    if (tt.length) out.mrsi = S.mean(tt.map(j => J.flight(j) / j.ttt));
    return out;
  };

  /* ---------- salto misurato con l'encoder alla cintura ----------
     In volo il bacino segue una parabola con accelerazione −g. Si stimano apice (A, t0) con i minimi quadrati
     a g fissa, si trova l'atterraggio dove la velocità si stacca dalla caduta libera; il decollo si ricava per
     simmetria (stessa ipotesi delle barre: stessa postura a decollo e atterraggio). */
  J.analyzeEncoderJump = (posMm, dir) => {
    const n = posMm.length; if (n < 60) return null;
    const y = Float64Array.from(posMm, p => dir * p / 1000);
    const vr = F.hampel(F.diff(y), 2, 3, 0.15);
    let kap = 0; for (let k = 1; k < n; k++) if (y[k] > y[kap]) kap = k;
    if (kap < 20 || kap > n - 8) return null;
    const fit = (a, b) => {
      let st = 0, stt = 0, sz = 0, szt = 0, c = 0;
      for (let k = a; k <= b; k++) { const t = k * DT, z = y[k] + g / 2 * t * t; c++; st += t; stt += t * t; sz += z; szt += z * t; }
      const det = c * stt - st * st; if (!det) return null;
      const c1 = (c * szt - st * sz) / det, c0 = (sz - c1 * st) / c;
      const t0 = c1 / g; return { t0, A: c0 + g / 2 * t0 * t0 };
    };
    const model = (f, k) => f.A - g / 2 * (k * DT - f.t0) ** 2;
    let a = Math.max(0, kap - 6), b = Math.min(n - 1, kap + 6), f = fit(a, b);
    if (!f) return null;
    /* finestra simmetrica attorno all'apice: si allarga finché entrambi i lati restano sulla parabola */
    for (let it = 0; it < 3; it++) {
      const kc = Math.round(f.t0 / DT); let w = 4;
      while (kc - w - 1 >= 0 && kc + w + 1 < n && Math.abs(y[kc - w - 1] - model(f, kc - w - 1)) < 0.002 && Math.abs(y[kc + w + 1] - model(f, kc + w + 1)) < 0.002) w++;
      a = Math.max(0, kc - w); b = Math.min(n - 1, kc + w);
      const f2 = fit(a, b); if (!f2) break; f = f2;
    }
    let rss = 0; for (let k = a; k <= b; k++) rss += (y[k] - model(f, k)) ** 2;
    const rms = Math.sqrt(rss / (b - a + 1));
    const vm = k => -g * (k * DT - f.t0);
    const k0 = Math.round(f.t0 / DT);
    let kl = -1;
    for (let k = Math.max(k0 + 2, 1); k < n - 1; k++) if (vr[k] - vm(k) > 0.3 && vr[k + 1] - vm(k + 1) > 0.3) { kl = k; break; }
    if (kl < 0) return null;
    /* l'atterraggio è dove lo scarto di velocità (lineare nel tempo dopo l'impatto) si annulla */
    const edge = (k1, k2, sgn) => {
      let tE = NaN;
      for (let it = 0; it < 2; it++) {
        const pts = [];
        for (let k = k1; k <= k2; k++) { const r = sgn * (vr[k] - vm(k)); if (r > 0.12 && r < 1.6 && (isNaN(tE) || Math.abs(k * DT - tE) >= DT)) pts.push([k * DT, r]); }
        if (pts.length < 2) break;
        const L = S.linfit(pts); if (!L || !(sgn * L.b > 0 || L.b > 0)) break;
        tE = -L.a / L.b;
      }
      return tE;
    };
    let tLand = edge(Math.max(k0 + 1, kl - 4), Math.min(n - 1, kl + 4), 1);
    if (!U.isNum(tLand) || tLand > kl * DT || tLand < (kl - 4) * DT) tLand = (kl - 1) * DT;
    const half = tLand - f.t0;
    if (!(half > 0.06 && half < 0.6)) return null;
    const tf = 2 * half, tTo = f.t0 - half;
    let ka = -1;
    for (let k = Math.min(k0 - 2, n - 2); k > 0; k--) if (vr[k] - vm(k) < -0.3 && vr[k - 1] - vm(k - 1) < -0.3) { ka = k; break; }
    const tToA = ka > 0 ? (ka + 0.5) * DT : NaN;
    const base = S.median(Array.from(y.slice(0, Math.min(25, Math.floor(n / 4)))));
    const kTo = Math.max(1, Math.min(n - 1, Math.round(tTo / DT)));
    let kmin = 0; for (let k = 0; k < kTo; k++) if (y[k] < y[kmin]) kmin = k;
    let kon = kmin; while (kon > 0 && y[kon] < base - 0.01) kon--;
    const cm = base - y[kmin], hpo = f.A - g / 2 * half * half - y[kmin]; /* corsa della spinta: dal punto più basso allo stacco, letto sulla parabola (in un campione il corpo sale di 2–3 cm) */
    return {
      tf, h: g * tf * tf / 8, vto: U.isNum(tToA) ? g * (f.t0 - tToA) : g * half, hTot: f.A - base,
      hpo: hpo > 0.12 && hpo < 0.8 ? hpo : NaN, cmDepth: cm > 0.03 ? cm : 0, ttt: cm > 0.03 ? tTo - kon * DT : NaN, fitRms: rms, tTo, tLand, t0: f.t0, A: f.A, base
    };
  };

  /* rilevatore in streaming: aspetta la spinta (>1 m/s verso l'alto), l'apice e l'atterraggio */
  class EncoderJumpDetector {
    constructor(cfg, on) { this.cfg = Object.assign({ lag: 5, dir: 1, trig: 1000 }, cfg || {}); this.on = on || {}; this.reset(); }
    reset() { this.P = []; this.V = []; this.base = 0; this.n = 0; this.st = 'idle'; this.trigAt = 0; this.apexAt = 0; this.last = null; }
    push(p, v) {
      this.P.push(p); this.V.push(v); this.n++;
      const c = this.cfg, i = this.n - 1 - c.lag; if (i < 0) return;
      const va = c.dir * this.V[i + c.lag - this.base];
      if (this.st === 'idle') { if (va > c.trig) { this.st = 'up'; this.trigAt = i; } }
      else if (this.st === 'up') { if (va < -200) { this.st = 'down'; this.apexAt = i; } else if (i - this.trigAt > 150) this.st = 'idle'; }
      else if (this.st === 'down') {
        if ((Math.abs(va) < 120 && i - this.apexAt > 25) || i - this.apexAt > 90) {
          const w0 = Math.max(this.base, this.trigAt - 160), w1 = Math.min(this.n - 1, i + 15);
          const seg = this.P.slice(w0 - this.base, w1 - this.base + 1);
          const r = J.analyzeEncoderJump(seg, c.dir);
          this.st = 'idle';
          if (r && r.tf > 0.12 && r.tf < 1.2 && r.fitRms < 0.006) {
            r.tToAbs = w0 * DT + r.tTo; r.tLandAbs = w0 * DT + r.tLand;
            if (this.last && r.tToAbs - this.last.tLandAbs < 1.5 && r.tToAbs > this.last.tLandAbs) r.tc = r.tToAbs - this.last.tLandAbs;
            this.last = r; this.on.jump && this.on.jump(r);
          }
        }
      }
      if (this.P.length > 30000) { const cut = 15000; this.P.splice(0, cut); this.V.splice(0, cut); this.base += cut; }
    }
  }
  J.EncoderJumpDetector = EncoderJumpDetector;

  /* ---------- barre a infrarossi GT01: formato appreso dai primi salti ----------
     Il protocollo non è pubblico. Per ogni pacchetto ricevuto tra un salto e il successivo si provano tutte le
     posizioni e i tipi numerici; si cerca il campo che, a meno di un fattore di scala costante, riproduce i valori
     mostrati dalle barre (tempo di volo in ms o altezza in cm). */
  const DEC = {
    u8: (u, o) => u[o],
    u16le: (u, o) => u[o] | (u[o + 1] << 8),
    u16be: (u, o) => (u[o] << 8) | u[o + 1],
    u24le: (u, o) => u[o] | (u[o + 1] << 8) | (u[o + 2] << 16),
    u32le: (u, o) => (u[o] | (u[o + 1] << 8) | (u[o + 2] << 16)) + u[o + 3] * 16777216,
    u32be: (u, o) => u[o] * 16777216 + ((u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3])
  };
  const SIZE = { u8: 1, u16le: 2, u16be: 2, u24le: 3, u32le: 4, u32be: 4, asc: 9 };
  const PREF = { u16le: 0, u16be: 1, u32le: 2, u24le: 3, u32be: 4, u8: 5, asc: 0 };
  J.DEC = DEC;
  const NICE = [0.001, 0.01, 0.1, 1, 10, 100, 1000];
  /* pacchetti di testo: si usano i numeri scritti in chiaro, nell'ordine in cui compaiono */
  const isText = u8 => {
    if (u8.length < 3) return false;
    let p = 0, dig = 0; for (const b of u8) { if ((b >= 32 && b < 127) || b === 9 || b === 10 || b === 13 || b === 0) p++; if (b >= 48 && b < 58) dig++; }
    return dig > 0 && p === u8.length;
  };
  const textNums = u8 => (String.fromCharCode(...u8).match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.')));
  J.isText = isText;
  /* [posizione, formato, valore, tipo, lunghezza]; tipo −1 = testo, −2 = pacchetto senza byte di tipo fisso */
  function* fields(u8) {
    if (isText(u8)) { const n = textNums(u8); for (let i = 0; i < n.length; i++) yield [i, 'asc', n[i], -1, 0]; return; }
    for (const d in DEC) for (let o = 0; o + SIZE[d] <= u8.length; o++) {
      const v = DEC[d](u8, o);
      if (o >= 1) yield [o, d, v, u8[0], u8.length];
      yield [o, d, v, -2, u8.length];
    }
  }
  /* windows: [{ ref: {tf?: ms, h?: cm, tc?: ms}, pkts: [Uint8Array] }] */
  J.learn = (windows) => {
    const W = windows.filter(w => w.pkts.length && w.ref);
    if (W.length < 2) return { ok: false, why: 'servono almeno 2 salti con pacchetti ricevuti' };
    const target = (w, kind) => {
      if (kind === 'tf') return U.isNum(w.ref.tf) ? w.ref.tf : U.isNum(w.ref.h) ? J.tfFromH(w.ref.h / 100) * 1000 : NaN;
      if (kind === 'h') return U.isNum(w.ref.h) ? w.ref.h : U.isNum(w.ref.tf) ? J.hFromTf(w.ref.tf / 1000) * 100 : NaN;
      if (kind === 'tc') return w.ref.tc;
      return NaN;
    };
    const res = {};
    for (const kind of ['tf', 'h', 'tc']) {
      const tg = W.map(w => target(w, kind));
      if (tg.some(x => !U.isNum(x) || x <= 0)) continue;
      const vals = W.map(w => { const m = new Map(); for (const u of w.pkts) for (const [o, d, v, ty, ln] of fields(u)) { const key = ty + '|' + ln + '|' + o + '|' + d; if (!m.has(key)) m.set(key, []); m.get(key).push(v); } return m; });
      const cands = [];
      for (const [key, v1] of vals[0]) {
        const asc = key.endsWith('|asc');
        for (const v of new Set(v1)) {
          if (!(v >= (asc ? 0.05 : 10))) continue; /* sotto 10 unità la risoluzione è peggiore del 5% */
          const s = v / tg[0];
          let err = 0, ok = true; const got = [v];
          for (let k = 1; k < W.length; k++) {
            const vk = vals[k].get(key); if (!vk) { ok = false; break; }
            let bestE = Infinity, bx = NaN; for (const x of vk) { const e = Math.abs(x / s - tg[k]) / tg[k]; if (e < bestE) { bestE = e; bx = x; } }
            const tol = asc ? 0.04 : 0.03 + 0.5 / Math.max(bx, 15); /* arrotondamento del sensore */
            if (bestE > tol) { ok = false; break; }
            err += bestE; got.push(bx);
          }
          if (!ok) continue;
          /* il campo deve variare quanto i salti: un byte costante non è una misura */
          const spread = s * (Math.max(...tg) - Math.min(...tg)), rng = Math.max(...got) - Math.min(...got);
          if (rng < 0.4 * spread) continue;
          const niceS = NICE.reduce((b, x) => Math.abs(Math.log(s / x)) < Math.abs(Math.log(s / b)) ? x : b, 1);
          const off = Math.abs(Math.log(s / niceS));
          const [type, len, o, d] = key.split('|');
          cands.push({ kind, type: +type, len: +len, o: +o, d, scale: off < 0.05 ? niceS : s, err: err / (W.length - 1), nice: off < 0.05 });
        }
      }
      cands.sort((a, b) => (b.nice - a.nice) || (a.err - b.err > 0.004 ? 1 : b.err - a.err > 0.004 ? -1 : 0) || (a.type === -2) - (b.type === -2) || PREF[a.d] - PREF[b.d] || a.o - b.o);
      const seen = new Set();
      res[kind] = cands.filter(c => { const k = c.type + '|' + c.o + '|' + c.d; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 6);
    }
    const T0 = res.tf && res.tf[0], H0 = res.h && res.h[0];
    const main = T0 && T0.nice ? T0 : H0 && H0.nice ? H0 : T0 || H0;
    if (!main) return { ok: false, why: 'nessun campo dei pacchetti riproduce i valori inseriti', res };
    const map = { type: main.type, len: main.len, main: { o: main.o, d: main.d, scale: main.scale, kind: main.kind } };
    const tc = res.tc && res.tc.find(c => c.type === main.type && c.o !== main.o);
    if (tc) map.tc = { o: tc.o, d: tc.d, scale: tc.scale, kind: 'tc' };
    return { ok: true, map, res };
  };
  /* ---------- GT01: formato noto ----------
     Barre a infrarossi (emettitore corto, ricevitore lungo con display), viste su un VBTJUMP-0299. Due pacchetti per salto, numeri a 16 bit in ms (u16 LE):
       11 CC CC          allo stacco: contatto appena finito
       10 VV VV CC CC    all'atterraggio: volo, e di nuovo lo stesso contatto
     Registrazione vera del 24/12/2026: 11 b7 05, dopo 0,66 s 10 08 02 b7 05 (volo 520, contatto 1463), dopo 1,05 s 11 b4 04, dopo 0,60 s 10 cc 01 b4 04
     (volo 460, contatto 1204). Ogni 10 ripete il contatto dell'11 prima, e arriva 140 ms dopo la fine del volo.
     Conferma indipendente: nelle esportazioni di FightTech l'altezza è sempre 9,8·t²/8 troncata al decimo, quindi il dato di partenza è il volo in ms. */
  J.gt01 = u8 => u8.length === 5 && u8[0] === 0x10 ? [u8[1] | u8[2] << 8, u8[3] | u8[4] << 8] : null;
  J.gtOff = u8 => u8.length === 3 && u8[0] === 0x11 ? u8[1] | u8[2] << 8 : null;
  /* ord: fc è il formato visto; cf se un modello scambiasse i due numeri, cosa che si vede dal contatto dell'11 (c) */
  J.GT = { fc: 'volo e contatto', cf: 'contatto e volo' };
  J.gtSeen = (q, c) => c == null || q[0] === q[1] ? null : q[1] === c ? 'fc' : q[0] === c ? 'cf' : null;
  J.gtRead = (q, ord) => { const i = ord === 'cf' ? 1 : 0, tf = q[i] / 1000; return tf >= 0.08 && tf <= 1.5 ? { tf, tc: q[1 - i] / 1000 } : null; };
  /* volo fuori scala rispetto a quelli dell'atleta (tfs, almeno sei): in altezza meno del 60% o più del 160% della mediana. Di solito è chi entra o esce dalle barre */
  J.gtOdd = (tf, tfs) => { if (tfs.length < 6) return false; const r = (tf / S.median(tfs)) ** 2; return r < 0.6 || r > 1.6; };
  /* il contatto conta solo dove si rimbalza: prima di un CMJ è il tempo passato fermi tra le barre */
  J.gtContact = (test, tc) => ((J.TESTS[test] || {}).tc && tc >= J.TCMIN && tc <= 1.2 ? tc : undefined);
  /* nei rimbalzi un contatto troppo breve si ricorda, così la serie non si spezza */
  J.gtShort = (test, tc) => J.isRun(test) && tc > 0 && tc < J.TCMIN;

  /* decodifica un pacchetto con il formato appreso */
  J.decodeMat = (u8, map) => {
    if (!map) return null;
    let rd;
    if (map.type === -1) {
      if (!isText(u8)) return null;
      const n = textNums(u8); rd = f => f && f.o < n.length ? n[f.o] / f.scale : NaN;
    } else {
      if ((map.type >= 0 && u8[0] !== map.type) || (map.len && u8.length !== map.len)) return null;
      rd = f => { if (!f || f.o + SIZE[f.d] > u8.length) return NaN; return DEC[f.d](u8, f.o) / f.scale; };
    }
    const m = rd(map.main);
    if (!U.isNum(m) || m <= 0) return null;
    const out = {};
    if (map.main.kind === 'tf') out.tf = m / 1000; else out.tf = J.tfFromH(m / 100);
    if (map.tc) { const tc = rd(map.tc); if (U.isNum(tc) && tc > 0) out.tc = tc / 1000; }
    if (!(out.tf > 0.08 && out.tf < 1.5)) return null;
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
