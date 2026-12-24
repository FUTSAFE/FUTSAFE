/* PalmLab · 1RM, 4RM, 6RM, 8RM e 10RM dalle ripetizioni fatte e dal calo della velocità concentrica, per ogni ROM: grafici in Live, Profilo e Storico.
   I calcoli sono in drop.js. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, D = PL.D, X = A.extra, { whole, before, setsOf, roundLoad, exOf } = X.kit;
  const $ = (s, r = document) => r.querySelector(s), esc = U.esc, KG = A.fmt.kg, TIT = '1RM, 4RM, 6RM, 8RM e 10RM';
  const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '';
  X.RMS = [1, 4, 6, 8, 10];          /* nei grafici */
  const RMT = [1, 3, 4, 6, 8, 10];   /* nelle tabelle */
  const none = el => { el.innerHTML = ''; el.classList.add('hide'); }, mv = () => A.set.metric === 'mpv' ? 'MPV' : 'MV';
  /* carichi veri, al passo dei dischi; nelle trazioni sotto zero: chili di aiuto */
  const kg = l => KG(roundLoad(l)).replace(/^-0$/, '0').replace('-', '−');

  const iv = r => r.lo < 0 ? `da ${kg(r.lo)} a ${kg(r.hi)}` : `${kg(r.lo)}–${kg(r.hi)}`;

  /* ---------- parole ---------- */
  const at = d => Math.max(d.n, Math.round(d.N)), span = d => [Math.max(d.n, Math.round(d.lo)), Math.max(d.n, Math.round(d.hi))];
  const fra = d => { const [a, b] = span(d); return a >= b ? '' : b > 25 ? ` (${a} o più)` : ` (tra ${a} e ${b})`; };
  X.rirText = d => { const [a, b] = span(d), r = at(d) - d.n; return r === 0 && b - d.n <= 1 ? 'al cedimento o quasi' : `ripetizioni residue ≈ ${r}${a < b ? ` (${b > 25 ? a - d.n + ' o più' : a - d.n + '–' + (b - d.n)})` : ''}`; };
  const load = (s, ex) => whole(ex) && !(s.load > 0) ? 'a corpo libero' : 'a ' + KG(s.load) + ' kg';
  const fallText = (s, d, ex) => `Serie ${s.n} ${load(s, ex)}: ${d.n} ripetizioni, velocità concentrica in calo del ${Math.round(d.vl * 100)}%. Cedimento stimato alla ripetizione ${at(d)}${fra(d)}.`;
  const whyText = (d, ex) => ({
    mvt: (PL.EQ[ex.eq] || {}).noRir ? 'Nella trap bar il calo di velocità non dice quante ripetizioni restano (Chen et al., 2026).' : 'Manca la velocità all’1RM (MVT) di questo esercizio: scrivila in Altro › Esercizi.',
    few: 'Il calo si legge da almeno tre ripetizioni.',
    small: `In ${d.n} ripetizioni la velocità è calata del ${Math.max(0, Math.round(d.vl * 100))}%: la stima parte dal 10%.`
  })[d.why] || '';

  /* ---------- la serie: velocità ripetizione per ripetizione, prolungata fino al cedimento ---------- */
  X.fall = (el, d) => {
    const N = Math.max(d.N, d.n), vf = d.vf, b = S.argmax(d.vs), seen = d.pos[d.pos.length - 1], x1 = Math.max(d.n + 1.5, Math.min(d.hi + 0.6, Math.max(N + 2.5, N * 1.6))), seg = (a, z) => Array.from({ length: 25 }, (_, k) => { const i = a + (z - a) * k / 24; return [i, d.at(i)]; });
    C.xy(el, { h: 220, series: [
      { type: 'line', color: 'var(--acc)', w: 11, op: 0.25, pts: [[Math.max(d.n, d.lo), vf], [Math.min(Math.max(d.n, d.hi), x1), vf]] },
      { type: 'line', color: 'var(--acc)', w: 2.5, pts: seg(1, seen) }, { type: 'line', color: 'var(--acc)', w: 2.5, dash: '6 6', pts: seg(seen, N) },
      { type: 'dots', name: mv(), color: 'var(--ink)', r: 5.5, pts: d.vs.map((v, i) => [d.pos[i], v]), lab: p => p[0] === d.pos[b] || p[0] === seen ? U.n(p[1], 2) : '', side: p => p[0] === seen && b < d.vs.length - 1 }],
      refs: [{ y: vf, inside: 'l', label: 'cedimento ' + U.n(vf, 2) }], notes: [{ x: N, y: d.at(N), text: 'rip. ' + at(d), color: 'var(--acc)' }],
      x: { min: 0.5, max: x1, whole: 1, unit: 'ª ripetizione' }, y: { min: Math.max(0, vf - (d.best - vf) * 0.4), max: d.best + (d.best - vf) * 0.2 },
      tipX: x => { const i = d.pos.indexOf(x), v = d.vs[i]; return [{ v: U.n(v, 2) + ' m/s', l: mv() }, { v: 'VL ' + Math.max(0, Math.round((1 - v / Math.max(...d.vs.slice(0, i + 1))) * 100)) + '%' }]; },
      aria: `Velocità concentrica nelle ${d.n} ripetizioni, da ${U.n(d.best, 2)} a ${U.n(d.vs[d.vs.length - 1], 2)} m/s; cedimento stimato alla ripetizione ${at(d)}` });
  };

  /* ---------- i carichi: chili per ogni numero di ripetizioni massime ----------
     una stima è { f: k => ({ kg, lo, hi, v }), name }; sets: serie da cui viene, come punti */
  const PN = { day: ['Profilo', 'dal profilo carico-velocità'], slope: ['Profilo', 'dal profilo carico-velocità'], eq: ['Equazione', 'dall’equazione generale'], reps: ['RPE', 'da ripetizioni e RPE'] };
  const fromOther = (est, ex, body, fl) => {
    const b = est.rank.find(x => x.key !== 'drop'); if (!b) return null; const f = D.bound(k => PL.rmLoad(b, k, ex.eq, whole(ex) ? body || 0 : 0), fl);
    return { f: k => { const r = f(k); return r.up && b.vel ? Object.assign(r, { v: b.vel(r.kg) }) : r; }, name: PN[b.key][1].replace(/^d/, 'D'), col: PN[b.key][0], say: PN[b.key][1], vm: b.vm, vel: true };
  };
  /* la stima principale e quella a confronto. Prima le ripetizioni; nessuna sotto quello che le ripetizioni fatte dimostrano.
     cs: serie con un calo leggibile (D.pick), una per seduta */
  const rmMain = (est, cs, ex, body) => {
    const fl = est.floor, drop = cs.length ? { f: D.bound(k => D.mean(cs, k), fl), name: 'Dal calo nella serie', col: 'Dal calo', say: 'dal calo nella serie' } : null, other = fromOther(est, ex, body, fl);
    const c = est.list.length && fl && fl.c && fl.c.d.n >= 3 ? fl.c : null, min = c && { f: D.bound(k => D.load(c.d, k, c.q), fl), name: 'Dalle ripetizioni fatte', col: 'kg', say: 'dalle ripetizioni fatte', low: true, c };
    const main = drop && (!other || est.rank[0].key === 'drop') ? drop : other || drop || min || null;
    return { main, alt: main === drop ? other : main === other ? drop : null, drop, other, fl };
  };
  const lowText = (c, ex) => `Sono valori minimi: ${c.d.n} ripetizioni ${load(c.set, ex)} contate come se fossero il massimo. Se te ne restavano, i carichi veri sono più alti: segna l’RPE o porta la serie più vicino al cedimento.`;
  /* curva liscia e monotona per i punti dati (cubiche di Fritsch-Carlson): la tabella delle ripetizioni è a tratti e farebbe uno spigolo al 3RM */
  const smooth = (xs, ys, at) => {
    const n = xs.length, h = [], s = [], m = []; for (let i = 0; i < n - 1; i++) { h.push(xs[i + 1] - xs[i]); s.push((ys[i + 1] - ys[i]) / h[i]); }
    for (let i = 0; i < n; i++) m.push(i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / s[i - 1] + (h[i] + 2 * h[i - 1]) / s[i]));
    return at.map(x => { let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const t = (x - xs[i]) / h[i], t2 = t * t, t3 = t2 * t; return ys[i] * (2 * t3 - 3 * t2 + 1) + m[i] * h[i] * (t3 - 2 * t2 + t) + ys[i + 1] * (3 * t2 - 2 * t3) + m[i + 1] * h[i] * (t3 - t2); });
  };
  X.rmCurve = (el, main, alt, sets) => {
    const ks = Array.from({ length: 43 }, (_, i) => 1 + i / 4), kn = X.RMS.concat(11.5), line = (f, q) => smooth(kn, kn.map(k => f(k)[q]), ks), M = main.f, lo = line(M, 'lo'), hi = line(M, 'hi'), md = line(M, 'kg'), al = alt && line(alt.f, 'kg'), name = r => iv(r) + ' kg', pts = X.RMS.map(k => { const r = main.f(k); return [k, r.kg, { k, r }]; });
    const old = (sets || []).filter(q => q.x <= 11.5).map(q => [q.x, q.y, { q }]);
    C.xy(el, { h: 250, mt: 24, hover: 'pt', series: [{ band: ks.map((k, i) => [k, lo[i], hi[i]]), color: 'var(--acc)', op: 0.15 }]
      .concat(alt ? [{ type: 'line', color: 'var(--ink2)', w: 1.75, dash: '5 5', pts: ks.map((k, i) => [k, al[i]]) }] : [], [{ type: 'line', color: 'var(--acc)', w: 2.5, pts: ks.map((k, i) => [k, md[i]]) }],
        old.length ? [{ type: 'dots', name: 'Serie', color: 'var(--ink)', r: 4, pts: old }] : [], [{ type: 'dots', name: 'RM', color: 'var(--acc)', r: 6, pts, lab: p => kg(p[1]) }]),
      legend: (alt ? [{ name: main.name, color: 'var(--acc)', type: 'line' }, { name: alt.name, color: 'var(--ink2)', type: 'dash' }] : []).concat(old.length ? [{ name: 'Le serie usate', color: 'var(--ink)', type: 'dot' }] : []),
      x: { min: 0.35, max: 11.6, ticks: X.RMS, fmt: v => v + 'RM' }, y: {},
      tip: (p, s) => s.name === 'Serie' ? [{ v: `${KG(p[1])} kg`, l: `cedimento alla ${Math.round(p[0])}ª` }, { v: U.date(p[2].q.t), l: p[2].q.l }] : [{ v: kg(p[1]) + ' kg', l: p[2].k + 'RM' }, { v: name(p[2].r), l: '± 1 errore standard' }],
      aria: 'Carico per ripetizioni massime: ' + pts.map(p => `${p[0]}RM ${kg(p[1])} kg`).join(', ') });
  };
  X.rmTab = (m, alt) => {
    const both = !!alt, vel = m.vel ? m : alt && alt.vel ? alt : null, v = r => U.isNum(r.v) && r.v > 0 ? U.n(r.v, 2) : '–';
    const head = both ? [m.col, 'Intervallo', alt.col] : ['kg', 'Intervallo'], vh = vel ? [(vel.vm === 'mpv' ? 'MPV' : 'MV') + ' 1ª rip.'] : [];
    const rows = RMT.map(k => { const r = m.f(k), q = vel && vel.f(k), z = both && alt.f(k); return `<tr><td class="k">${k}RM</td><td class="n k">${kg(r.kg)}</td><td class="n">${iv(r)}</td>${both ? `<td class="n k2">${kg(z.kg)}</td>` : ''}${q ? `<td class="n">${v(q)}</td>` : ''}</tr>`; }).join('');
    return `<div class="scroll" tabindex="0"><table class="dt rmt"><thead><tr><td></td>${head.concat(vh).map(h => `<th class="n">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  const NOTE = (drop, vel, ex) => `${whole(ex) ? 'Zavorra che porta a esaurimento con quelle ripetizioni; sotto zero serve un aiuto di quei chili. Intervallo' : 'Carico che porta a esaurimento con quelle ripetizioni; intervallo'}: ± 1 errore standard${drop ? ', più stretto vicino alle ripetizioni della serie' : ''}.${vel ? ` ${vel.vm === 'mpv' ? 'MPV' : 'MV'}: velocità attesa della prima ripetizione, in m/s.` : ''} Per più serie parti dal valore basso.`;

  /* ---------- un RM per ogni ROM ----------
     Per ogni classe di ROM le stesse stime, fatte solo con le serie di quella corsa */
  X.romRows = (ex, athId, src, prev) => X.roms(setsOf(src, ex.id, athId)).map(q => {
    const rg = X.romClass(q.c), sets = setsOf(src, ex.id, athId, rg), est = X.estimate(ex, athId, src, prev, null, rg), m = rmMain(est, X.drops(ex, athId, src, rg).filter(d => D.good(d.c)).map(d => d.c), ex, sets[sets.length - 1].bodyMass);
    return Object.assign(q, { m: m.main });
  });
  const RT = [1, 4, 6, 8, 10];
  X.romTab = (rows, cur) => `<div class="scroll" tabindex="0"><table class="dt rmt rom"><thead><tr><th>ROM mm</th>${RT.map(k => `<th class="n">${k}RM</th>`).join('')}<th class="n">Serie</th></tr></thead><tbody>${rows.map(q => `<tr><td class="k"${cur === q.c ? ' style="color:var(--acc)"' : ''}>${q.c}</td>${RT.map(k => `<td class="n ${k === 1 ? 'k' : 'k2'}">${q.m ? (q.m.low ? '≥ ' : '') + kg(q.m.f(k).kg) : '–'}</td>`).join('')}<td class="n">${q.n}</td></tr>`).join('')}</tbody></table></div>`;
  X.romChart = (el, rows) => {
    const q = rows.filter(r => r.m).sort((a, b) => a.med - b.med), xs = q.map(r => r.med), pad = Math.max(20, (xs[xs.length - 1] - xs[0]) * 0.08), val = q.map(r => RT.map(k => r.m.f(k)));
    C.xy(el, { h: 270, series: RT.map((k, j) => ({ type: 'line', marks: true, r: 5, w: 2, name: k + 'RM', color: A.ordinal(RT.length - 1 - j, RT.length), end: k + 'RM', pts: q.map((r, i) => [r.med, val[i][j].kg]) })), x: { min: xs[0] - pad, max: xs[xs.length - 1] + pad, ticks: xs.filter((x, i) => !i || x - xs[i - 1] > (xs[xs.length - 1] - xs[0]) * 0.12), fmt: v => U.int(v), unit: 'mm di ROM' }, y: {},
      tipX: x => { const i = xs.indexOf(x); return RT.map((k, j) => ({ v: kg(val[i][j].kg) + ' kg', l: k + 'RM' })).concat([{ v: q[i].n === 1 ? 'una serie' : q[i].n + ' serie' }]); }, aria: 'Carico per 1, 4, 6, 8 e 10 ripetizioni massime a ogni ROM' });
  };

  /* ---------- Live ---------- */
  X.rms = () => {
    const el = $('#lRMs'), s = A.live && A.live.sets[A.live.sets.length - 1]; if (!s || !s.reps.length) { none(el); return; }
    const ex = A.exercise(s.exerciseId), o = X.dropOpt(ex), est = A.liveRM(s), cur = D.set(s, o), c = o.vFail > 0 ? D.pick(setsOf([A.liveSess()], ex.id, s.athleteId, est.rg), o) : null, use = D.good(c) ? c : null;
    const { main, alt, drop } = rmMain(est, use ? [use] : [], ex, s.bodyMass);
    /* senza velocità di cedimento né altre stime non c'è niente da dire */
    if (!main && !(o.vFail > 0)) { none(el); return; }
    el.classList.remove('hide');
    const show = cur.ok ? { set: s, d: cur } : c, mine = use && use.set.n === s.n;
    const tired = use && !use.fresh ? ' (non è la prima a questo carico: con la fatica escono un po’ bassi)' : '';
    const from = !main ? '' : main.low ? 'Carichi minimi, in kg' : main !== drop ? `Carichi stimati ${main.say}, in kg${RMT.some(k => main.f(k).up) && est.floor.c ? `, alzati a quanto dimostrano ${est.floor.c.d.n === 1 ? 'una ripetizione' : est.floor.c.d.n + ' ripetizioni'} ${load(est.floor.c.set, ex)}` : ''}` : mine ? 'Carichi stimati da questa serie, in kg' + tired : use ? `Carichi stimati dalla serie ${use.set.n}, in kg${use.fresh && use.set.load === s.load ? ` (la prima ${load(s, ex)}: le altre risentono della fatica)` : tired}` : '';
    const past = A.memo('rom90|' + ex.id + '|' + s.athleteId, () => A.sessions.filter(q => (q.type || 'vbt') === 'vbt' && q.startedAt >= Date.now() - 90 * 864e5)), rows = X.romRows(ex, s.athleteId, past.concat([A.liveSess()]), null);
    el.innerHTML = `<div class="blk-h"><div><h3>${TIT}${est.rg ? ' a ' + est.rg.r + ' mm di ROM' : ''}</h3><p>${esc(cur.ok ? fallText(s, cur, ex) : whyText(cur, ex) + (show ? ` Qui sotto la serie ${show.set.n}: cedimento stimato alla ripetizione ${at(show.d)}${fra(show.d)}.` : ''))}</p></div></div>
      ${show ? `<p class="cap">${mv()} in m/s, prolungata fino al cedimento</p><div class="chart" id="lFall"></div>` : ''}
      ${main ? `<p class="cap" style="margin-top:${show ? 12 : 0}px">${esc(from)}</p><div class="chart" id="lRMc"></div>${X.rmTab(main, alt)}<p class="small" style="margin:6px 0 0">${main.low ? esc(lowText(main.c, ex)) : NOTE(drop, main.vel ? main : alt, ex)}</p>${rows.length > 1 ? `<p class="cap" style="margin-top:14px">Per ogni ROM, ultimi 90 giorni, in kg</p>${X.romTab(rows)}` : ''}` : show ? '<p class="small" style="margin:8px 0 0">Per i carichi la stima è ancora troppo larga: porta la serie più vicino al cedimento, o aggiungi un carico più alto.</p>' : ''}`;
    if (show) X.fall($('#lFall'), show.d);
    if (main) X.rmCurve($('#lRMc'), main, alt);
  };

  /* ---------- Profilo ---------- */
  X.rmsProfile = (o) => {
    const { ex, at: who, src, all, est, rg, prev } = o, el = $('#pRM'), tr = $('#pRMt'), op = X.dropOpt(ex), has = op.vFail > 0, TR = TIT + (rg ? ` a ${rg.r} mm di ROM` : '');
    const ds = X.drops(ex, who.id, src, rg).filter(d => D.good(d.c)), cs = ds.map(d => d.c), { main, alt, drop, fl } = rmMain(est, cs, ex, who.mass);
    /* tutte le ROM insieme */
    const rom = $('#pROM'), rows = X.romRows(ex, who.id, src, prev), nr = rows.filter(q => q.m).length;
    if (!nr) none(rom);
    else {
      rom.classList.remove('hide');
      rom.innerHTML = `<div class="blk-h"><div><h3>RM per ROM</h3><p>Carico in kg a ogni corsa del bilanciere, solo con le serie fatte a quella ROM${nr < 2 ? '. Il grafico compare con serie ad almeno due ROM diverse' : ''}</p></div></div><div class="seg" id="pStep" style="margin-bottom:12px" role="group" aria-label="Passo della ROM">${[100, 50].map(q => `<button data-k="${q}" aria-pressed="${q === (A.set.romStep || 100)}">ogni ${q} mm</button>`).join('')}</div>${nr > 1 ? '<div class="chart" id="pROMc"></div>' : ''}${X.romTab(rows, rg && rg.r)}<p class="small" style="margin:6px 0 0">${rows[0].c} mm = da ${rows[0].c - (A.set.romStep || 100) / 2} a ${rows[0].c + (A.set.romStep || 100) / 2 - 1}. ROM della serie: mediana delle ripetizioni valide.${rows.some(q => q.m && q.m.low) ? ' ≥: valore minimo, dalle sole ripetizioni fatte.' : ''} A una ROM mai provata non c’è stima.</p>`;
      if (nr > 1) X.romChart($('#pROMc'), rows);
      $('#pStep').onclick = e => { const b = e.target.closest('button'); if (b) { A.set.romStep = +b.dataset.k; A.set.romSel = {}; A.save(); A.touch(); A.views.profile.render(); } };
    }
    if (!main) { if (has && est.top) { el.classList.remove('hide'); el.innerHTML = `<div class="blk-h"><div><h3>${TR}</h3><p>Compaiono con una serie di almeno tre ripetizioni in cui la velocità concentrica cala del 10% o più.</p></div></div>`; } else none(el); }
    else {
      el.classList.remove('hide');
      const top = fl && fl.c, up = !main.low && RMT.some(k => main.f(k).up);
      const p = main.low ? 'Dalle ripetizioni fatte, contate come se fossero il massimo.' : main === drop ? `Dal calo della velocità concentrica: ${cs.length > 1 ? `media di ${cs.length} sedute, la serie più informativa di ognuna` : `serie ${cs[0].set.n} del ${U.date(ds[0].t)}, ${cs[0].d.n} ripetizioni ${load(cs[0].set, ex)}, cedimento stimato alla ${at(cs[0].d)}ª${fra(cs[0].d)}`}.` : est.rank[0].key === 'reps' ? 'Dalle ripetizioni fatte e da quelle di riserva (RPE).' : has ? 'Dalla velocità del primo tentativo a ogni carico: nel periodo nessuna serie ha un calo di almeno il 10%, da cui stimare il cedimento.' : whyText({ why: 'mvt' }, ex) + ' I carichi vengono ' + main.say + '.';
      const p2 = up && top ? ` Alzati a quanto dimostrano ${top.d.n === 1 ? 'una ripetizione' : top.d.n + ' ripetizioni'} ${load(top.set, ex)}.` : '';
      el.innerHTML = `<div class="blk-h"><div><h3>${TR}</h3><p>${esc(p + p2)}</p></div></div><p class="cap">Carico per ripetizioni massime, in kg</p><div class="chart" id="pRMc"></div>${X.rmTab(main, alt)}<p class="small" style="margin:6px 0 0">${main.low ? esc(lowText(main.c, ex)) : NOTE(drop, main.vel ? main : alt, ex)}</p>
        <details${X.howOpen ? ' open' : ''} id="pRMh"><summary class="d" style="font-size:20px;font-weight:600;cursor:pointer">Come si calcola</summary>${how()}</details>`;
      X.rmCurve($('#pRMc'), main, alt, ds.map(d => ({ x: d.c.d.N, y: d.c.set.load, t: d.t, l: `serie ${d.c.set.n}, ${d.c.d.n} rip., VL ${Math.round(d.c.d.vl * 100)}%` })));
      $('#pRMh').ontoggle = e => { X.howOpen = e.target.open; };
    }
    /* andamento: una stima per seduta, su tutto lo storico */
    const T = X.drops(ex, who.id, all, rg).filter(d => D.good(d.c)).map(d => { const fl = X.floorOf(ex, setsOf([d.s], ex.id, who.id, rg)); return Object.assign({}, d, { f: D.bound(k => D.load(d.c.d, k, d.c.q), fl) }); }); if (T.length < 2) { none(tr); return; }
    tr.classList.remove('hide');
    tr.innerHTML = `<div class="blk-h"><div><h3>${TR} nel tempo</h3><p>Una stima per seduta, in kg, dalla serie in cui il calo dice di più</p></div><button class="lnk" id="pRMx">CSV</button></div><div class="chart" id="pRMn"></div>`;
    $('#pRMx').onclick = () => PL.download('palmlab-rm-' + U.dayKey(Date.now()) + '.csv', X.rmCsv(T, ex, who), 'text/csv');
    const row = T.map(d => X.RMS.map(k => d.f(k))), a = T[0].t, b = T[T.length - 1].t, pad = Math.max((b - a) * 0.05, 1.5 * 864e5);
    C.xy($('#pRMn'), { h: 270, series: X.RMS.map((k, j) => ({ type: 'line', marks: true, r: 4, w: 2, name: k + 'RM', color: A.ordinal(X.RMS.length - 1 - j, X.RMS.length), end: `${k}RM ${kg(row[row.length - 1][j].kg)}`, pts: T.map((d, i) => [d.t, row[i][j].kg]) })), x: { time: 1, min: a - pad, max: b + pad }, y: {},
      tipX: x => { const i = T.findIndex(d => d.t === x), c = T[i].c; return X.RMS.map((k, j) => ({ v: kg(row[i][j].kg) + ' kg', l: k + 'RM' })).concat([{ v: `${c.d.n} rip. ${load(c.set, ex)}`, l: 'VL ' + Math.round(c.d.vl * 100) + '%' }]); }, aria: TIT + ' per seduta, in kg' });
  };
  X.rmCsv = (T, ex, who) => PL.csv(['Data', 'Atleta', 'Esercizio', 'Serie', 'ROM mm', 'Carico kg', 'Ripetizioni', 'Velocità migliore m/s', 'VL %', 'Cedimento stimato (rip.)', 'Cedimento, da', 'Cedimento, a'].concat(X.RMS.flatMap(k => [k + 'RM kg', k + 'RM, da', k + 'RM, a'])),
    T.map(({ t, c, f }) => [U.date(t), who.name, ex.name, c.set.n, PL.setRom(c.set), c.set.load, c.d.n, c.d.best, c.d.vl * 100, c.d.N, c.d.lo, c.d.hi].concat(X.RMS.flatMap(k => { const r = f(k); return [r.kg, r.lo, r.hi]; }))));
  const ref = (t, doi) => `<li>${t} <a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi.org/${esc(doi)}</a></li>`;
  const how = () => `<div class="hint" style="max-width:74ch"><p>Comandano le ripetizioni fatte: con 10 ripetizioni a 115 kg il 10RM è almeno 115 kg e l’8RM di più, qualunque cosa dica la velocità. A quelle fatte si aggiungono quelle che ti restavano, dall’RPE se lo segni o dal calo di velocità. La velocità del primo tentativo serve solo quando mancano tutti e due.</p><p>Ogni stima usa solo serie con la stessa ROM. La MVT resta quella dell’esercizio: a corsa molto ridotta la velocità di cedimento può essere diversa, quindi lì l’RPE è più affidabile.</p><p>Nel calo conta solo la fase concentrica (${mv()}). Dalla ripetizione più veloce in poi la velocità scende, piano all’inizio e più in fretta verso la fine, fino alla velocità di cedimento dell’esercizio, la sua MVT, che cambia poco con il carico. La ripetizione in cui ci arriva è il cedimento: se è la 9ª, quel carico è il tuo 9RM. Da lì gli altri carichi si ricavano dalle ripetizioni medie a ogni percentuale dell’1RM.</p>
    <p>La forma del calo viene da studi con serie portate a cedimento in squat e panca; negli altri esercizi è la stessa, con meno garanzie. Forma, velocità di cedimento e numero di ripetizioni si adattano insieme alle tue velocità.</p>
    <p>Servono almeno tre ripetizioni alla massima velocità e un calo del 10%. Più la serie si avvicina al cedimento, più l’intervallo si stringe: con un calo del 10% l’1RM è incerto di circa il 13%, con il 20% del 10%, vicino al cedimento del 5–9%. Meno di così no, perché alla stessa % 1RM ognuno fa un numero diverso di ripetizioni. In ogni seduta conta la prima serie a ciascun carico: le altre risentono della fatica.</p>
    <ul class="src">${ref('Calo di velocità e ripetizioni completate nello squat al 70, 80 e 90% (46 persone). Errore oltre il 10%: gli autori lo sconsigliano per dosare la singola serie. Jukic et al., 2023.', '10.1007/s00421-023-05155-x')}${ref('Lo stesso nella panca al 60% (14 uomini): Rodiles-Guerrero et al., 2026.', '10.5114/jhk/214212')}${ref('Nella panca al 75% (19 uomini): Pérez-Castilla et al., 2021.', '10.3390/ijerph18031057')}${ref('Nella panca dal 50 all’80% (16 donne), con l’ultima ripetizione sempre a 0,15–0,16 m/s: Bachero-Mena et al., 2025.', '10.5114/jhk/190387')}${ref('Nella trap bar il metodo non è affidabile, qui è spento: Chen et al., 2026.', '10.1519/JSC.0000000000005549')}</ul><p>Ripetizioni a ogni % 1RM: Nuzzo et al., 2024 (269 studi, 7289 persone).</p></div>`;

  /* ---------- Storico: la serie scelta ---------- */
  X.rmsSet = (el, set) => {
    const ex = exOf(set.exerciseId), o = ex && X.dropOpt(ex); if (!ex || !(o.vFail > 0)) { none(el); return; }
    const d = D.set(set, o), q = { load: set.load, eq: o.eq, body: o.body(set) }; if (!d.ok || !(set.load + q.body > 0)) { if (d.why === 'mvt' || !d.n) none(el); else { el.classList.remove('hide'); el.innerHTML = `<p class="small" style="margin:12px 0 0">Ripetizioni massime dal calo di velocità: ${esc(whyText(d, ex).replace(/^./, c => c.toLowerCase()))}</p>`; } return; }
    const ok = D.good({ d, w: D.width(d, q) }), rm = PL.setRom(set); el.classList.remove('hide');
    el.innerHTML = `<div class="two" style="margin-top:14px"><div><p class="cap">${mv()} in m/s, prolungata fino al cedimento: ripetizione ${at(d)}${fra(d)}</p><div class="chart" id="dFall"></div></div><div>${ok ? '<p class="cap">1RM, 4RM, 6RM, 8RM e 10RM da questa serie, in kg' + (rm > 0 ? ' (ROM ' + U.int(rm) + ' mm)' : '') + '</p><div class="chart" id="dRMc"></div>' : '<p class="small">Per i carichi la stima è troppo larga: il calo è piccolo o il carico leggero.</p>'}</div></div>`;
    X.fall($('#dFall'), d); if (ok) X.rmCurve($('#dRMc'), { f: D.bound(k => D.load(d, k, q), X.floorOf(ex, [set])) });
  };
})();
