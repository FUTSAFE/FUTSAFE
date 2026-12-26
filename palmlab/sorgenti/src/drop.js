/* PalmLab · ripetizioni a esaurimento dal calo di velocità nella serie, e carichi per 1, 4, 6, 8, 10 ripetizioni massime.

   Conta solo la velocità della fase concentrica. Nella serie scende piano all'inizio e più in fretta verso la fine, fino alla velocità
   di cedimento dell'esercizio (la sua MVT), che cambia poco con il carico:
     v(i) = v_max − (v_max − v_ced) · (i / N)^p        i: ripetizione, N: ripetizione del cedimento
   N dice di quante ripetizioni massime è quel carico; da lì si passa agli altri carichi con la tabella ripetizioni–%1RM (Nuzzo et al., 2024).

   p, la forma del calo, viene dalle ripetizioni completate a ogni perdita di velocità negli studi con serie portate a cedimento:
     squat al 70–90% 1RM, 46 persone (Jukic et al., 2023)                            p ≈ 1,6
     panca al 60% e al 75% 1RM, 14 e 19 uomini (Rodiles-Guerrero et al., 2026; Pérez-Castilla et al., 2021)   p ≈ 1,5 e 1,7–2,0
     panca al 50–80% 1RM, 16 donne (Bachero-Mena et al., 2025)                       p ≈ 1,0–1,2
   Una persona non è la media: p, velocità di cedimento e N si stimano insieme, provando tutte le combinazioni e pesandole per quanto
   spiegano le velocità misurate e per quanto sono comuni negli studi. Ne escono N e il suo intervallo, stretto solo se la serie
   è arrivata vicino al cedimento. Il punto di partenza per N è largo (± 50%) e viene dalla velocità della ripetizione migliore:
   0,1 m/s sopra la velocità di cedimento valgono circa 7 punti di %1RM (pendenza media delle equazioni in vbt.js). */
(function (G) {
  'use strict';
  const PL = G.PL, { U, S } = PL;
  const D = PL.D = { MU: Math.log(1.55), SP: 0.38, SF: 0.04, SG: 0.035, NU: 6, SN: 0.5, K: 70, MIN: 3, VL: 0.1, NMAX: 40, NGOOD: 20, WGOOD: 0.2 };
  /* n valori tra a e b (in deviazioni standard) con il loro peso nella curva normale, regola dei trapezi */
  const gauss = (n, a, b) => Array.from({ length: n }, (_, k) => { const z = a + (b - a) * k / (n - 1); return [z, Math.exp(-z * z / 2) * (k && k < n - 1 ? 1 : 0.5)]; });
  /* tratto in cui sta quasi tutto il peso, con un passo di margine per parte */
  const mass = w => { const t = S.max(w) * 2e-3, on = w.map(x => x > t); return [Math.max(0, on.indexOf(true) - 1), Math.min(w.length - 1, on.lastIndexOf(true) + 1)]; };

  /* vs: velocità delle ripetizioni valide, in ordine; vf: velocità di cedimento; pos: che ripetizione è ognuna (1, 2, 3… se non dice altro)
     e done: quante ne sono state fatte. Servono quando a mano se ne aggiunge una che l'encoder non ha visto */
  D.fit = (vs, vf, eq, pos = vs.map((_, i) => i + 1), done = vs.length) => {
    const n = vs.length, b = S.argmax(vs), vb = vs[b], m = n - b, g = -(D.NU + m) / 2, s2 = D.NU * D.SG * D.SG;
    const n0 = Math.log(U.clamp(PL.nAt(100 - D.K * (vb - vf), eq), 2, 25));
    let s0 = 0; for (let i = b; i < n; i++) s0 += (vs[i] - vb) ** 2;
    /* (i/N)^p = i^p · N^−p: le somme sulle ripetizioni si fanno una volta per ogni p */
    const pOf = zs => zs.map(([z, w]) => { const p = Math.exp(D.MU + D.SP * z); let a1 = 0, a2 = 0; for (let i = b; i < n; i++) { const x = Math.pow(pos[i], p); a1 += (vs[i] - vb) * x; a2 += x * x; } return { p, w, a1, a2, m: 0 }; });
    const fOf = zs => zs.map(([z, w]) => ({ d: vb - Math.min(vf + D.SF * z, vb - 0.02), w, m: 0 }));
    let P, F;
    const row = ln => {
      let w = 0, mp = 0, md = 0; const pr = Math.exp(-0.5 * ((ln - n0) / D.SN) ** 2);
      for (const q of P) {
        const e = Math.exp(-q.p * ln), x1 = q.a1 * e, x2 = q.a2 * e * e;
        for (const f of F) { const L = q.w * f.w * Math.pow(1 + (s0 + 2 * f.d * x1 + f.d * f.d * x2) / s2, g); w += L; mp += L * q.p; md += L * f.d; q.m += L * pr; f.m += L * pr; }
      }
      return { ln, w: w * pr, p: mp / w, d: md / w };
    };
    /* due passate: la prima, larga, trova dove sta il peso di N, p e velocità di cedimento; la seconda ci va fitta */
    const scan = (a, z, k) => Array.from({ length: k }, (_, i) => row(a + (z - a) * i / (k - 1))), ZP = gauss(7, -2, 2), ZF = gauss(5, -2, 2);
    P = pOf(ZP); F = fOf(ZF); let R = scan(Math.log(Math.max(1, done - 0.5)), Math.log(Math.max(D.NMAX, done * 1.5)), 14);
    const [i0, i1] = mass(R.map(q => q.w)), [p0, p1] = mass(P.map(q => q.m)), [f0, f1] = mass(F.map(q => q.m));
    P = pOf(gauss(8, ZP[p0][0], ZP[p1][0])); F = fOf(gauss(6, ZF[f0][0], ZF[f1][0])); R = scan(R[i0].ln, R[i1].ln, 26);
    const K = R.length, c = [0]; for (let k = 1; k < K; k++) c.push(c[k - 1] + R[k].w + R[k - 1].w);
    const at = q => { const t = q * c[K - 1]; let k = 1; while (k < K - 1 && c[k] < t) k++; const u = R[k - 1].w, v = R[k].w, f = (t - c[k - 1]) / (c[k] - c[k - 1]); return k - 1 + (Math.abs(v - u) < 1e-9 * (u + v) ? f : (Math.sqrt(u * u + f * (v * v - u * u)) - u) / (v - u)); };
    const N = q => Math.exp(R[0].ln + at(q) * (R[1].ln - R[0].ln)), r = R[Math.round(at(0.5))];
    const res = { N: N(0.5), lo: N(0.16), hi: N(0.84), p: r.p, vf: vb - r.d, best: vb };
    res.at = i => vb - r.d * Math.pow(i / res.N, r.p);
    return res;
  };

  /* una serie. o: { metric, vFail, eq, exclPartial }.
     Senza stima, why dice perché: mvt (manca la velocità di cedimento, o in quell'esercizio non è affidabile), few (meno di 3 ripetizioni), small (calo sotto il 10%) */
  D.set = (set, o) => PL.cached(set, ['d', o.metric || 'mv', o.vFail || '', o.eq || '', o.exclPartial !== false].join('|'), () => {
    const key = o.metric || 'mv', vs = [], pos = []; let n = 0;
    for (const r of set.reps) { if (r.excl || (o.exclPartial !== false && r.partial)) continue; n++; if (r[key] > 0) { vs.push(r[key]); pos.push(n); } }
    const k = vs.length, best = S.max(vs), res = { n, vs, pos, best, vl: k ? (best - vs[k - 1]) / best : NaN, ok: false };
    const why = !(o.vFail > 0) ? 'mvt' : k < D.MIN ? 'few' : res.vl < D.VL - 1e-9 ? 'small' : null;
    return why ? Object.assign(res, { why }) : Object.assign(res, D.fit(vs, o.vFail, o.eq, pos, n), { ok: true });
  });

  /* carico per k ripetizioni massime, da una serie di cui si conosce N; o: { load, eq, body }. Vicino a N l'intervallo è più stretto:
     lontano pesa anche quanto le persone differiscono nella tabella ripetizioni–%1RM (± 1 deviazione standard) */
  D.load = (d, k, o) => {
    const B = o.body || 0, L = o.load + B, P = (n, z) => PL.rmPct(n, o.eq, z, true), kg = L * P(k, 0) / P(d.N, 0);
    const lo = L * P(k, 0) / P(d.lo, 0), hi = L * P(k, 0) / P(d.hi, 0), z = [-1, 1].map(q => L * P(k, q) / P(d.N, q));
    return { n: k, kg: kg - B, lo: kg - Math.hypot(kg - lo, Math.max(0, kg - Math.min(...z))) - B, hi: kg + Math.hypot(hi - kg, Math.max(0, Math.max(...z) - kg)) - B };
  };
  /* ampiezza relativa dell'intervallo dell'1RM: serve a scegliere la serie più informativa e a dire se la stima è buona */
  D.width = (d, o) => { const r = D.load(d, 1, o); return (r.hi - r.lo) / 2 / (r.kg + (o.body || 0)); };

  /* tra le serie di una seduta (stesso atleta, stesso esercizio): la più precisa tra le prime a ogni carico, perché quelle dopo risentono
     della fatica accumulata. Se nessuna di quelle basta, la più precisa tra tutte. o: come D.set, più body(set) */
  D.pick = (sets, o) => {
    const seen = new Set(), first = [], next = [], body = o.body || (() => 0);
    for (const s of sets) if (s.load + body(s) > 0 && s.reps.some(r => !r.excl)) { (seen.has(s.load) ? next : first).push(s); seen.add(s.load); }
    const of = (a, fresh) => {
      let m = null;
      for (const set of a) { const d = D.set(set, o); if (!d.ok) continue; const q = { load: set.load, eq: o.eq, body: body(set) }, w = D.width(d, q); if (!m || w < m.w) m = { set, d, fresh, q, w }; }
      return m;
    };
    return of(first, true) || of(next, false);
  };
  /* ---------- quello che le ripetizioni fatte dimostrano ----------
     Chi chiude n ripetizioni con un carico ha un nRM almeno pari a quel carico: vale per ogni serie, anche con la fatica addosso.
     hard(k): il carico più alto fatto per almeno k ripetizioni. c: la serie che, contata come se fosse finita a esaurimento, dà l'1RM più alto
     (fino a 15 ripetizioni: oltre, la tabella ripetizioni–%1RM dice poco). o: { eq, exclPartial, body(set) } */
  D.count = (set, o) => set.reps.filter(r => !r.excl && !(o.exclPartial !== false && r.partial)).length;
  D.floor = (sets, o) => {
    const body = o.body || (() => 0), all = []; let c = null, top = -Infinity;
    for (const set of sets) {
      const n = D.count(set, o), B = body(set); if (!n || !(set.load + B > 0)) continue; all.push([n, set.load]);
      if (n > 15) continue; const q = { load: set.load, eq: o.eq, body: B }, d = { n, N: n, lo: n, hi: n + 1 }, kg = D.load(d, 1, q).kg; if (kg > top) { top = kg; c = { set, d, q }; }
    }
    if (!all.length) return null;
    const hard = k => all.reduce((m, [n, l]) => n >= k - 1e-9 && l > m ? l : m, -Infinity);
    return { c, hard, kg: Math.max(top, hard(1)) };
  };
  /* una stima { kg, lo, hi } non può contraddire le ripetizioni fatte */
  D.bound = (f, fl) => !fl ? f : k => {
    const r = f(k), F = fl.c ? D.load(fl.c.d, k, fl.c.q) : null, h = fl.hard(k), kg = Math.max(r.kg, F ? F.kg : -Infinity, h);
    if (kg <= r.kg + 1e-9) return Object.assign({}, r, { lo: Math.min(kg, Math.max(r.lo, h)) });
    return Object.assign({}, r, { kg, lo: Math.min(kg, Math.max(r.lo, h, F ? F.lo : -Infinity)), hi: Math.max(r.hi, F ? F.hi : -Infinity, kg), up: true });
  };
  /* ---------- da una ROM all'altra ----------
     Quando a una corsa non ci sono serie, il carico si ricava dalla corsa più vicina con il rapporto medio degli studi: [mm, 1RM in kg]
       squat   profondo, parallelo, mezzo: corsa misurata, stesse persone (Martínez-Cava et al., 2019)
       panca   intera, 2/3, 1/3: corsa misurata, 42 uomini (Martínez-Cava et al., 2019)
       stacco  da terra e da 2,5 cm sopra la rotula, 18 lottatori (Gillingham et al., 2023); le corse non sono riportate: circa 300 mm di differenza
     min: corsa più corta accettata. Tra i punti il logaritmo del carico è lineare; fuori prosegue con l'ultima pendenza */
  D.ROMS = { squat: { min: 250, p: [[639, 87.3], [540, 94.3], [364, 131.4]] }, bench: { min: 100, p: [[433, 77.8], [296, 90.9], [148, 111.8]] }, dead: { min: 200, p: [[550, 191.7], [250, 226.0]] } };
  const lnAt = (p, x) => { let i = 1; while (i < p.length - 1 && x < p[i][0]) i++; const [a, u] = p[i - 1], [b, v] = p[i]; return Math.log(u) + (Math.log(v) - Math.log(u)) * (a - x) / (a - b); };
  D.romRatio = (kind, from, to) => { const c = D.ROMS[kind]; return c && from >= c.min && to >= c.min ? Math.exp(lnAt(c.p, to) - lnAt(c.p, from)) : NaN; };
  /* rows: ROM misurate { x: mm, f: k => { kg, lo, hi }, low }. Restituisce { f, from: [mm], low } per la corsa c, o null.
     Tra due ROM misurate si interpola sui valori dell'atleta. Errore del rapporto: un terzo della sua ampiezza (scelta prudente, gli studi non lo riportano) */
  D.romEst = (rows, c, kind) => {
    const good = rows.filter(r => !r.low), src = (good.length ? good : rows).slice().sort((a, b) => a.x - b.x), up = src.find(r => r.x >= c), dn = [...src].reverse().find(r => r.x <= c);
    if (up && dn && up !== dn) { const t = (c - dn.x) / (up.x - dn.x), mix = (a, b) => a > 0 && b > 0 ? Math.exp(Math.log(a) * (1 - t) + Math.log(b) * t) : a * (1 - t) + b * t; return { from: [dn.x, up.x], low: dn.low || up.low, f: k => { const a = dn.f(k), b = up.f(k); return { n: k, kg: mix(a.kg, b.kg), lo: mix(a.lo, b.lo), hi: mix(a.hi, b.hi), v: NaN }; } }; }
    const b = up || dn, r = b ? D.romRatio(kind, b.x, c) : NaN; if (!(r > 0)) return null; const e = Math.abs(Math.log(r)) / 3;
    return { from: [b.x], low: b.low, f: k => { const q = b.f(k), kg = q.kg * r; return { n: k, kg, lo: kg - Math.hypot((q.kg - q.lo) * r, kg * e), hi: kg + Math.hypot((q.hi - q.kg) * r, kg * e), v: NaN }; } };
  };
  /* ---------- andamento nel tempo ----------
     pts: [[t, valore, peso]] in ordine di tempo. Retta locale pesata e robusta (Cleveland, 1979): ogni seduta conta secondo la vicinanza nel tempo e la
     precisione della stima; quelle fuori scala quasi niente. Ampiezza: tre volte l'intervallo tipico tra le sedute, tra 14 e 45 giorni.
     Restituisce { at(t), sd: scarto tipico di una seduta dalla linea, seg: tratti [[t, v]…], jump: collegamenti tra tratti separati da una pausa lunga } */
  D.trend = pts => {
    const n = pts.length, DAY = 864e5; if (n < 4) return null;
    const gap = pts.slice(1).map((p, i) => p[0] - pts[i][0]), h = U.clamp(3 * S.median(gap), 14 * DAY, 45 * DAY); let rob = pts.map(() => 1);
    const ts = Float64Array.from(pts, p => p[0]), vs = Float64Array.from(pts, p => p[1]), ws = Float64Array.from(pts, p => U.isNum(p[2]) ? p[2] : 1);
    const at = x => {
      let w = 0, a = 0, b = 0, aa = 0, ab = 0;
      for (let i = 0; i < n; i++) { const u = (ts[i] - x) / h, q = u * u, g = (q < 64 ? Math.exp(-q / 2) * rob[i] * ws[i] : 0) + 1e-12 / (1 + q), v = vs[i]; w += g; a += g * u; b += g * v; aa += g * q; ab += g * u * v; }
      /* pendenza frenata: ai bordi, con poche sedute, la retta non scappa */
      const mx = a / w, my = b / w; return my - (ab / w - mx * my) / (aa / w - mx * mx + 0.25) * mx;
    };
    const res = () => pts.map(p => p[1] - at(p[0])), mad = r => S.median(r.map(Math.abs));
    for (let k = 0; k < 3; k++) { const r = res(), m = 6 * mad(r); if (!(m > 0)) break; rob = r.map(q => Math.abs(q) < m ? (1 - (q / m) ** 2) ** 2 : 0); }
    const seg = [[pts[0][0]]], jump = []; gap.forEach((g, i) => { const t = pts[i + 1][0]; if (g > 42 * DAY) { jump.push([pts[i][0], t]); seg.push([t]); } else seg[seg.length - 1].push(t); });
    const fine = ts => { const a = ts[0], z = ts[ts.length - 1], m = Math.max(1, Math.ceil((z - a) / (h / 6))); return Array.from({ length: m + 1 }, (_, i) => a + (z - a) * i / m); };
    return { at, h, sd: 1.4826 * mad(res()), seg: seg.map(s => (s.length > 1 ? fine(s) : s).map(t => [t, at(t)])), jump: jump.map(j => j.map(t => [t, at(t)])) };
  };
  /* ---------- quanto cambia di norma, e quanto serve per dire che è cambiato ----------
     pts: [[t, valore]] in ordine di tempo, una misura per seduta.
     te    errore tipico: deviazione standard delle differenze tra sedute vicine / √2 (Hopkins, 2000). Con le differenze un miglioramento lento non lo gonfia;
           quelle a cavallo di una pausa oltre sei settimane non contano
     mdc   minima differenza reale tra due sedute, al 95%: t · √2 · te (Weir, 2005), con t al posto di 1,96 perché le sedute sono poche
     teLo, teHi  intervallo al 95% dell'errore tipico: con poche sedute è largo. Le differenze vicine hanno una seduta in comune, quindi m differenze valgono 2m²/(3m − 1) gradi di libertà
     last  ultima seduta contro la media delle N prima: { d, lo, hi } al 95%; real: l'intervallo non comprende lo zero */
  D.change = (pts, N = 6) => {
    const gap = 42 * 864e5, df = []; for (let i = 1; i < pts.length; i++) if (pts[i][0] - pts[i - 1][0] <= gap) df.push(pts[i][1] - pts[i - 1][1]);
    if (df.length < 5) return null;
    /* l'ultima seduta non entra nell'errore con cui la si giudica, appena ce ne sono abbastanza senza */
    if (df.length > 5 && pts[pts.length - 1][0] - pts[pts.length - 2][0] <= gap) df.pop();
    const te = S.sd(df) / Math.SQRT2, t = S.t95(df.length - 1), v = pts.map(p => p[1]), prev = v.slice(-N - 1, -1), m = S.mean(prev), d = v[v.length - 1] - m, h = t * te * Math.sqrt(1 + 1 / prev.length);
    const nu = 2 * df.length ** 2 / (3 * df.length - 1), [x0, x1] = S.chi95(nu);
    return { te, teLo: te * Math.sqrt(nu / x1), teHi: te * Math.sqrt(nu / x0), cv: te / S.mean(v), mdc: t * Math.SQRT2 * te, n: df.length, k: prev.length, m, last: { d, lo: d - h, hi: d + h, real: Math.abs(d) > h } };
  };
  /* correlazione con intervallo al 95% (Fisher) */
  D.corr = pts => { const n = pts.length; if (n < 6) return null; const f = S.linfit(pts); if (!f) return null; const z = Math.atanh(U.clamp(f.r, -0.9999, 0.9999)), e = 1.96 / Math.sqrt(n - 3); return { r: f.r, lo: Math.tanh(z - e), hi: Math.tanh(z + e), n, f }; };
  /* due periodi a confronto a parità di carico. a, b: sedute, ognuna [[carico, velocità]…]. L'unità è la seduta, non il punto: i carichi della stessa
     seduta si muovono insieme e contarli uno per uno restringerebbe troppo l'intervallo. Pendenza comune, dentro le sedute; di ogni seduta la velocità
     al carico di riferimento x0; poi confronto tra medie (t di Student). d: velocità in più nel secondo periodo; kg: a quanti chili in meno equivale */
  D.shift = (a, b) => {
    const all = a.concat(b); if (a.length < 2 || b.length < 2 || all.length < 5) return null; let sxx = 0, sxy = 0;
    for (const g of all) { const x = S.mean(g.map(p => p[0])), y = S.mean(g.map(p => p[1])); for (const p of g) { sxx += (p[0] - x) ** 2; sxy += (p[0] - x) * (p[1] - y); } }
    const s = sxx > 0 ? sxy / sxx : NaN; if (!(s < 0)) return null;
    const x0 = S.mean(all.flat().map(p => p[0])), u = g => S.mean(g.map(p => p[1] - s * (p[0] - x0))), ua = a.map(u), ub = b.map(u), n = all.length, ma = S.mean(ua), mb = S.mean(ub), ss = q => (q.length - 1) * S.sd(q) ** 2;
    const d = mb - ma, h = S.t95(n - 2) * Math.sqrt((ss(ua) + ss(ub)) / (n - 2) * (1 / a.length + 1 / b.length));
    return { d, lo: d - h, hi: d + h, real: Math.abs(d) > h, slope: s, kg: -d / s, kgLo: Math.min((h - d) / s, (-h - d) / s), kgHi: Math.max((h - d) / s, (-h - d) / s), x0, at: [x => ma + s * (x - x0), x => mb + s * (x - x0)], na: a.length, nb: b.length };
  };
  D.good = c => !!c && c.w <= D.WGOOD && c.d.N <= D.NGOOD;

  /* carico per k ripetizioni massime da più sedute: media pesata dei logaritmi. Peso: 1 / (errore² + 3%²), dove il 3% è quanto la forza cambia
     da un giorno all'altro; metà dell'errore di ogni serie è comune a tutte (è la stessa persona) e non si riduce con il numero */
  D.mean = (cs, k) => {
    const r = cs.map(c => ({ c, x: D.load(c.d, k, c.q) })); if (r.length === 1) return r[0].x;
    let w = 0, wm = 0, we = 0, w2 = 0; const B = cs[cs.length - 1].q.body || 0;
    for (const { c, x } of r) { const b = c.q.body || 0, e = (x.hi - x.lo) / 2 / (x.kg + b), g = 1 / (e * e + 0.0009); w += g; wm += g * Math.log(x.kg + b); we += g * e; w2 += g * g * e * e; }
    const kg = Math.exp(wm / w), se = Math.sqrt(0.5 * (we / w) ** 2 + 0.5 * w2 / (w * w));
    return { n: k, kg: kg - B, lo: kg * Math.exp(-se) - B, hi: kg * Math.exp(se) - B };
  };
})(typeof window !== 'undefined' ? window : globalThis);
