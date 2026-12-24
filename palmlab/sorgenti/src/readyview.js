/* PalmLab · Readiness: vista e richiami in Live e Salti. Si aggiorna da sola a ogni salto e a ogni prima ripetizione; i calcoli sono in ready.js. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, R = PL.R;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = U.esc, DAY = 864e5;
  const V = A.views.ready = { el: null, ex: false };
  const LEV = [['Bassa', 'crit', 'var(--crit)'], ['Ridotta', 'warn', 'var(--warn)'], ['Nella norma', 'ok', 'var(--ink)'], ['Alta', 'info', 'var(--acc)']];
  const sg = (x, d) => (+Math.abs(x).toFixed(d) === 0 ? '' : x < 0 ? '−' : '+') + U.n(Math.abs(x), d);
  const list = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '';
  const isJ = id => id === 'CMJ' || id === 'SJ', name = id => isJ(id) ? id : A.names.ex(id), low = id => isJ(id) ? id : name(id).charAt(0).toLowerCase() + name(id).slice(1);
  const nel = n => (/^(s[^aeiou]|z|gn|ps|x)/i.test(n) ? 'nello ' : /^[aeiou]/i.test(n) ? 'nell’' : 'nel ') + n;
  const dg = m => m.unit === 'cm' ? 1 : 2, val = (m, x) => U.n(x, dg(m)), kgs = l => list(l.map(A.fmt.kg)) + ' kg';
  /* tacche dell'asse dei giorni: una ogni 55 px */
  const tn = el => Math.max(4, Math.floor((C.width(el) - 60) / 60));
  const mv = () => A.set.metric === 'mpv' ? 'MPV' : 'MV';

  /* ---------- dati ---------- */
  const optsOf = ath => ({ ath, ex: A.ex.filter(e => R.kind(e) === 'squat').map(e => ({ id: e.id, eq: e.eq })), metric: A.set.metric, N: A.set.jump.baseN, k: A.set.jump.swcK, off: (A.set.jump.off || 0) / 100 });
  /* le sedute simulate si confrontano solo tra loro */
  const isDemo = A.isDemo;
  const pool = from => {
    const now = []; if (A.live && A.live.sets.some(s => s.reps.length)) now.push(Object.assign({}, A.liveSess(), { source: A.live.source })); if (A.js && A.js.jumps.length) now.push(A.js);
    const demo = now.length ? now.some(isDemo) : false; return A.sessions.filter(s => s.startedAt >= from && isDemo(s) === demo).concat(now);
  };
  /* valutazione di oggi: null se oggi non c'è ancora niente */
  A.rdToday = ath => {
    const o = optsOf(ath), D = R.days(pool(Date.now() - R.WIN - DAY), o), i = D.length - 1;
    return i >= 0 && D[i].k === U.dayKey(Date.now()) ? R.at(D, i, o) : null;
  };
  const tag = q => `<button class="tag ${LEV[q.level][1]}" data-go="ready" aria-label="Readiness ${q.score} su 100, ${LEV[q.level][0].toLowerCase()}. Apri i dettagli"><i></i>Readiness ${q.score}</button>`;
  /* non c'è ancora tutto: dice che cosa manca, senza numero */
  const wait = q => `<button class="tag info" data-go="ready" aria-label="Readiness non disponibile: ${q.miss.length ? (q.miss.length > 1 ? 'mancano ' : 'manca ') + esc(list(q.miss)) : 'poche sedute'}. Apri i dettagli"><i></i>Readiness –</button>`, any = q => !q ? '' : q.n ? tag(q) : wait(q);
  /* Live: lo squat mostra la readiness; gli altri esercizi la migliore della serie contro le sedute allo stesso carico */
  const old = A.readyLab;
  A.readyLab = set => { if (R.kind(A.exercise(set.exerciseId)) !== 'squat') return old(set); return any(A.rdToday(set.athleteId)); };
  /* Salti: { tag, delta: scarto % dal solito nel test in corso } */
  A.readyJump = test => { if (!isJ(test) || !A.js) return null; const q = A.rdToday(A.js.athleteId), m = q && q.ms.find(x => x.id === test); return q ? { tag: any(q), delta: m && U.isNum(m.z) ? (m.x - m.m) / m.m * 100 : NaN } : null; };
  V.touch = () => { V.ex = false; if (A.route === 'ready') A.later('ready', V.render); };

  /* ---------- esempio con dati simulati: niente viene salvato ---------- */
  const sample = o => {
    let sd = 41; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, gs = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
    const sq = A.ex.find(e => R.kind(e) === 'squat'), out = [], n = 16, t0 = Date.now() - 36e5;
    for (let d = 0; d < n; d++) {
      const st = d === n - 1 ? -1.5 : d === 7 ? -2.1 : d === 11 ? 1.6 : gs() * 0.7, t = t0 - (n - 1 - d) * 3.5 * DAY, h = m => Array.from({ length: 4 }, () => ({ src: 'mat', tf: PL.J.tfFromH(m * (1 + d * 0.0015 + st * 0.03 + gs() * 0.02) / 100) }));
      out.push({ id: 'e' + d, type: 'jump', athleteId: o.ath, startedAt: t, jumps: h(36.5).map(j => Object.assign(j, { test: 'CMJ' })).concat(h(33.8).map(j => Object.assign(j, { test: 'SJ' }))) });
      for (const [e, L, a, b] of [[sq, [60, 80, 100], 1.32, -0.0083]]) if (e) out.push({ id: 'v' + e.id + d, type: 'vbt', startedAt: t + 9e5, sets: L.map((l, i) => ({ id: d + '-' + i, athleteId: o.ath, exerciseId: e.id, load: l, reps: [{ i: 1, mv: a + b * l + st * 0.03 + gs() * 0.012, rom: 520 }].map(r => Object.assign(r, { mpv: r.mv * 1.04 })) })) });
    }
    return out;
  };

  /* ---------- vista ---------- */
  V.show = () => { V.ex = false; V.render(); };
  const demo = on => { V.ex = on; V.render(); scrollTo(0, 0); };
  const PER = [['30', '30 g'], ['90', '90 g'], ['365', '1 anno'], ['all', 'Tutto']];
  const FEW = 'Basta uno tra miglior CMJ, miglior SJ (in Salti) e prima ripetizione di squat (in Live), con almeno una seduta precedente. Con tutti e tre nello stesso giorno il numero è più solido.';
  const kindN = m => isJ(m.id) ? m.id : 'squat', used = q => list(q.ms.filter(m => U.isNum(m.z)).map(kindN));
  const partNote = q => q.n >= 3 ? '' : `${q.n === 1 ? 'Un indicatore solo: dato fragile, confermalo prima di cambiare programma.' : 'Due indicatori su tre.'}${q.miss.length ? ` Per completarlo: ${list(q.miss)}.` : ''}`;
  /* perché lo squat di oggi non è nell'indice, o ci pesa poco */
  const sqNote = q => { const m = q.ms.find(x => !isJ(x.id)); return !m ? '' : !U.isNum(m.z) ? `Lo squat di quel giorno${m.rom > 0 ? ` (ROM ${U.int(m.rom)} mm)` : ''} non ha ancora una seduta confrontabile alle spalle, con ROM e carichi simili: non entra nell’indice.` : m.dr > 0 ? `Per lo squat non c’è ancora una seduta con ROM simile: il confronto è con sedute a ${U.int(m.dr)} mm di differenza, quindi pesa meno.` : m.b < R.FEW ? 'Lo squat ha ancora poche sedute alle spalle: il suo scarto è meno preciso e pesa meno.' : ''; };
  /* now: tutto subito, quando si tocca un comando a metà pagina */
  V.render = now => { const el = V.el = $('#v-ready'); if (!A.loaded) { el.innerHTML = '<h2>Readiness</h2><p class="muted">Carico lo storico…</p>'; return; } A.hold(el, () => V.draw(el)); if (now === true) A.flush(); };
  V.draw = el => {
    const at = A.athlete(), o = optsOf(at.id), per = A.set.rdPer || '90', from = per === 'all' ? 0 : Date.now() - per * DAY;
    /* senza una seduta in corso i giorni già valutati non cambiano: si tengono finché non cambiano dati o impostazioni */
    const key = !V.ex && !A.live && !(A.js && A.js.jumps.length) && 'rd|' + JSON.stringify([o.ath, o.ex, o.metric, o.N, o.k, o.off]), mem = (k, fn) => key ? A.memo(key + k, fn) : fn();
    const D = mem('d', () => R.days(V.ex ? sample(o) : pool(0), o)), i0 = D.findIndex(d => d.t >= from), last = D.length - 1, q = last < 0 ? null : R.at(D, last, o), cut = i0 < 0 ? D.length : i0;
    const tail = () => mem('t' + cut, () => R.series(D, o, cut)), whole = () => mem('w', () => R.series(D.slice(0, cut), o).concat(tail()));
    let good = q && q.n ? q : null; for (let i = last - 1; !good && i >= 0; i--) { const r = R.at(D, i, o); if (r.n) good = r; }
    const today = q && q.k === U.dayKey(Date.now());
    /* indicatori già visti negli ultimi 90 giorni: dicono che cosa manca oggi e a che punto è lo storico */
    const near = D.filter(d => D[last].t - d.t <= R.WIN), cnt = id => near.filter(d => isJ(id) ? d[id] : d.ex[id]).length, known = ['CMJ', 'SJ'].concat(o.ex.map(e => e.id)).filter(cnt), kinds = new Set(known.map(id => isJ(id) ? id : R.kind(A.exercise(id))));
    el.innerHTML = `<h2>Readiness</h2>
      <div class="ctx sel"><label class="fld"><span>Atleta</span><select id="rAth">${A.opts(A.ath, at.id)}</select></label></div>
      ${V.ex ? '<div class="note-line"><span class="tag info"><i></i>Esempio con dati simulati</span><button class="lnk" id="rExX">Torna ai tuoi dati</button></div>' : ''}
      <div id="rTop"></div>${V.ex ? '' : `<p style="margin:0 0 12px">${A.dayBtn(at.id)}</p>`}<div class="two"><div class="blk hide" id="rDev"></div><div class="blk hide" id="rNum"></div></div><div class="blk hide" id="rTr"></div><div class="blk hide" id="rInd"></div><div class="blk hide" id="rCor"></div>
      <div class="blk"><details id="rHow"${V.open ? ' open' : ''}><summary class="d" style="font-size:23px;font-weight:600;cursor:pointer">Come si calcola</summary>${how(o)}</details></div>`;
    $('#rAth').onchange = e => { A.set.athleteId = e.target.value; A.savePref(); V.render(); }; $('#rHow').ontoggle = e => { V.open = e.target.open; };
    if ($('#rExX')) $('#rExX').onclick = () => demo(false);
    if (!good) { V.empty(kinds, cnt, known); return; }
    /* c'è lo squat ma nessun salto in archivio: si può completare da qui */
    if (!V.ex && !A.sessions.some(s => s.type === 'jump' && s.athleteId === at.id) && !(A.js && A.js.jumps.length)) el.insertAdjacentHTML('beforeend', `<div class="blk">${A.jumpNone(at)}</div>`);
    V.top(good, good === q && today, today && !q.n ? q : null); V.dev(good, o);
    A.stage('rd-', [['num', () => V.num(good)], ['tr', () => V.trend(tail().filter(x => x.n), o, per, D.some(d => d.t < from))], ['ind', () => V.ind(D, known, from, o)], ['cor', () => V.cor(whole())]], 'ready');
  };
  V.empty = (kinds, cnt, known) => {
    const rows = known.map(id => [name(id), 2, cnt(id)]), miss = ['CMJ', 'SJ', 'squat'].filter(k => !kinds.has(k));
    $('#rTop').innerHTML = `<div class="empty"><p class="t">${known.length ? 'Ancora non basta' : 'Nessun dato'}</p><p>${FEW}</p>
      ${rows.length ? C.table([{ h: 'Indicatore' }, { h: 'Sedute negli ultimi 90 giorni', num: 1 }], rows.map(r => [r[0], r[2] >= r[1] ? r[2] + (r[2] === 1 ? ', basta' : ', bastano') : r[2] + ' su ' + r[1]]), null, 'tw') : ''}
      ${rows.length && miss.length ? `<p class="small" style="margin-top:10px">Ancora da provare: ${esc(list(miss))}.</p>` : ''}
      <div class="row" style="margin-top:16px"><button class="b pri" data-go="jump">Vai ai salti</button>${V.ex ? '' : '<button class="b" id="rEx">Vedi un esempio</button>'}</div><p class="small" style="margin:14px 0 0">Hai già lo storico in FightTech? Importalo da Altro › Dati.</p></div>`; if (!V.ex && !A.sessions.some(s => s.type === 'jump' && s.athleteId === A.athlete().id)) $('#rTop').insertAdjacentHTML('beforeend', A.jumpNone(A.athlete()));
    if ($('#rEx')) $('#rEx').onclick = () => demo(true);
  };
  const ADV = ['Molto sotto il tuo solito. Controlla prima la misura: riscaldamento, spinta massima, stesso strumento. Se è confermata, alleggerisci la seduta.', 'Sotto il tuo solito. Scaldati ancora qualche minuto e ripeti il test: se resta così, valuta meno serie o uno stop di VL più basso.', 'Nella tua variabilità abituale: segui il programma.', 'Sopra il tuo solito: buon giorno per il lavoro pesante o per un test, se sono in programma.'];
  V.top = (q, now, half) => {
    const ok = q.ms.filter(m => U.isNum(m.z)), hi = ok.filter(m => m.level === 3), lo = ok.filter(m => m.level < 2), days = Math.round((new Date(U.dayKey(Date.now())) - new Date(q.k)) / DAY);
    const when = now ? 'Oggi alle ' + U.time(q.t) : days === 1 ? 'Ieri' : 'Ultima valutazione: ' + U.date(q.t);
    const mix = hi.length && lo.length ? `Indicatori discordi: ${list(lo.map(m => low(m.id)))} sotto il solito, ${list(hi.map(m => low(m.id)))} sopra. Ripeti le prove prima di decidere.` : ADV[q.level];
    const why = half && `Oggi hai ${list(half.ms.map(kindN))}, ma non c’è una seduta precedente con cui fare il confronto: per ora resta l’ultima valutazione.`;
    $('#rTop').innerHTML = `${why ? `<div class="note-line"><span>${esc(why)}</span></div>` : ''}<div class="hero rd"><div><div class="lab hl">${esc(when)}</div><div class="big">${q.score}<span class="u">su 100</span></div></div>
      <div class="side"><span class="tag vl ${LEV[q.level][1]}"><i></i>${LEV[q.level][0]}</span><span class="lab">${esc(q.n === 1 ? 'solo ' + used(q) : used(q))}</span></div></div>
      <p class="lead">${esc(mix)}</p>${q.n < 3 ? `<p class="small">${esc(partNote(q))}</p>` : ''}<p class="small">${now ? 'Oggi rendi' : 'Quel giorno rendevi'} meglio di circa ${q.score} tue giornate su 100.${sqNote(q) ? ' ' + esc(now ? sqNote(q).replace('di quel giorno', 'di oggi') : sqNote(q)) : ''}</p>`;
  };
  V.dev = (q, o) => {
    const ok = q.ms.filter(m => U.isNum(m.z)), el = $('#rDev'), lifts = ok.some(m => !isJ(m.id)); el.classList.remove('hide');
    el.innerHTML = `<div class="blk-h"><div><h3>Scarto dal solito</h3><p>In deviazioni standard; fascia azzurra: variabilità abituale${lifts ? '. Salti: il migliore; squat: ' + mv() + ' della prima ripetizione' : ''}</p></div></div><div class="chart" id="rDC"></div>`;
    C.dev($('#rDC'), { k: o.k, aria: 'Scarto dal solito in deviazioni standard', rows: ok.map(m => ({ label: name(m.id), sub: `${val(m, m.x)} ${m.unit}, solito ${val(m, m.m)}`, short: `${val(m, m.x)} (${val(m, m.m)})`, z: m.z, txt: sg(m.z, 1), color: LEV[m.level][2],
      tip: [{ v: sg(m.z, 2) + ' DS', l: name(m.id) }, { v: `${val(m, m.m)} ± ${val(m, m.s)} ${m.unit}`, l: 'solito, ' + (m.b === 1 ? 'una seduta' : m.b + ' sedute') }].concat(isJ(m.id) ? [{ v: sg((m.x - m.m) / m.m * 100, 1) + '%', l: m.k === 1 ? 'un salto' : 'migliore di ' + m.k + ' salti' }] : [{ v: sg(m.x - m.m, 3) + ' m/s', l: 'a ' + kgs(m.loads) }]) })) });
  };
  V.trend = (ser, o, per, more) => {
    const el = $('#rTr'); if (ser.length < 2 && !more) return; el.classList.remove('hide');
    el.innerHTML = `<div class="blk-h"><div><h3>Andamento</h3><p>Un punto per giornata; fascia azzurra: la tua norma${ser.some(q => q.n < 3) && ser.some(q => q.n === 3) ? '. Punti vuoti: giornate senza tutti e tre i test' : ''}</p></div><button class="lnk" id="rCsv">CSV</button></div><div class="seg" id="rPer" style="margin-bottom:12px">${PER.map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === per}">${n}</button>`).join('')}</div><div class="chart" id="rTC"></div>`;
    $('#rPer').onclick = e => { const b = e.target.closest('button'); if (b) { A.set.rdPer = b.dataset.k; A.savePref(); V.render(true); } };
    $('#rCsv').onclick = () => PL.download('palmlab-readiness-' + U.dayKey(Date.now()) + '.csv', V.csv(ser), 'text/csv');
    if (ser.length < 2) { $('#rTC').innerHTML = '<p class="small">In questo periodo c’è meno di due valutazioni.</p>'; return; }
    const mix = ser.some(q => q.n === 3), pt = q => [q.t, q.score, { off: mix && q.n < 3 }], pts = ser.map(pt), pad = Math.max((pts[pts.length - 1][0] - pts[0][0]) * 0.05, 1.5 * DAY), of = l => ser.filter(q => q.level === l).map(pt);
    C.xy($('#rTC'), { h: 230, zones: [{ lo: R.phi(-o.k) * 100, hi: R.phi(o.k) * 100, color: 'var(--acc)', op: 0.12 }], series: [{ type: 'line', marks: true, name: 'Readiness', color: 'var(--ink)', w: 1.5, pts }].concat([[3, 'var(--acc)'], [1, 'var(--warn)'], [0, 'var(--crit)']].map(([l, color]) => ({ type: 'dots', r: 5.5, color, pts: of(l) })).filter(s => s.pts.length)),
      legend: [3, 2, 1, 0].filter(l => of(l).length).map((l, _, a) => a.length > 1 && { name: LEV[l][0], color: LEV[l][2], type: 'dot' }).filter(Boolean), x: { time: 1, n: tn($('#rTC')), min: pts[0][0] - pad, max: pts[pts.length - 1][0] + pad }, y: { min: 0, max: 100 },
      tipX: x => { const q = ser.find(s => s.t === x); return [{ v: String(q.score), l: LEV[q.level][0].toLowerCase() }].concat(q.ms.filter(m => U.isNum(m.z)).map(m => ({ v: sg(m.z, 1), l: name(m.id) }))); }, aria: 'Readiness per giornata, da 0 a 100' });
  };
  V.num = q => {
    const el = $('#rNum'), ok = q.ms.filter(m => U.isNum(m.z)), kg = ok.filter(m => Math.abs(m.kg) >= 1); el.classList.remove('hide');
    const from = m => (isJ(m.id) ? (m.k === 1 ? 'un salto' : 'migliore di ' + m.k) : kgs(m.loads) + (m.rom > 0 ? ', ROM ' + U.int(m.rom) + ' mm' : '')) + ', ' + (m.b === 1 ? 'una seduta' : m.b + ' sedute');
    el.innerHTML = `<div class="blk-h"><div><h3>I numeri</h3><p>Solito: media delle ultime sedute ± deviazione standard tra una seduta e l’altra. Salti in cm, squat in m/s</p></div></div>${C.table([{ h: 'Indicatore' }, { h: 'Oggi', num: 1 }, { h: 'Solito', num: 1 }, { h: 'Scarto', num: 1 }],
      ok.map(m => [{ html: `${esc(name(m.id))}<small>${esc(from(m))}</small>` }, val(m, m.x), `${val(m, m.m)} ± ${val(m, m.s)}`, isJ(m.id) ? sg((m.x - m.m) / m.m * 100, 1) + '%' : sg(m.x - m.m, 2)]), null, 'rdt')}
      ${kg.length ? `<p class="small" style="margin:10px 0 0">Con la tua pendenza carico-velocità è come avere sul bilanciere ${esc(list(kg.map(m => `${U.n(Math.abs(m.kg), 0)} kg in ${m.kg > 0 ? 'più' : 'meno'} ${nel(low(m.id))}`)))}: un ordine di grandezza, non un carico da impostare.</p>` : ''}`;
  };
  V.ind = (D, known, from, o) => {
    const el = $('#rInd'), T = known.map(id => R.track(D, id, o)).filter(Boolean).map(t => Object.assign(t, { pts: t.pts.filter(p => p[0] >= from) })).filter(t => t.pts.length > 1); if (!T.length) return; el.classList.remove('hide');
    el.innerHTML = `<div class="blk-h"><div><h3>Indicatori nel tempo</h3><p>Fascia azzurra: il solito di quel momento ± ${o.k === 1 ? 'una deviazione standard' : U.n(o.k, 1) + ' deviazioni standard'}</p></div></div><div class="rgrid">${T.map((t, i) => `<div><p class="cap">${esc(isJ(t.id) ? t.id + ', migliore della giornata (cm)' : `${name(t.id)}, prima ripetizione a ${A.fmt.kg(t.load)} kg${t.rom ? `, ROM ${U.int(t.rom)} ± ${R.ROM} mm` : ''} (m/s)`)}</p><div class="chart" id="rI${i}"></div></div>`).join('')}</div>`;
    A.stage('ready-i', T.map((t, i) => [i, () => {
      const c = $('#rI' + i); if (!c) return; const d = isJ(t.id) ? 1 : 2, band = t.pts.filter(p => U.isNum(p[2])).map(p => [p[0], p[2] - o.k * p[3], p[2] + o.k * p[3]]), a = t.pts[0][0], b = t.pts[t.pts.length - 1][0], pad = Math.max((b - a) * 0.05, 1.5 * DAY);
      C.xy(c, { h: 160, series: (band.length ? [{ band, color: 'var(--acc)', op: 0.14 }] : []).concat([{ type: 'line', marks: true, name: 'v', color: 'var(--ink)', pts: t.pts.map(p => [p[0], p[1]]) }]), x: { time: 1, n: tn(c), min: a - pad, max: b + pad }, y: { n: 3 }, tipX: x => { const p = t.pts.find(q => q[0] === x); return [{ v: U.n(p[1], d) + (d === 1 ? ' cm' : ' m/s') }].concat(U.isNum(p[2]) ? [{ v: U.n(p[2], d) + ' ± ' + U.n(p[3], d), l: 'solito' }] : []); }, aria: name(t.id) + ' nel tempo' });
    }]), 'ready');
  };
  /* salti e prima ripetizione di squat nella stessa giornata: gli scarti dal solito vanno insieme? Tutto lo storico, non solo il periodo scelto */
  V.cor = all => {
    const el = $('#rCor'), pts = all.map(q => { const j = q.ms.filter(m => isJ(m.id) && U.isNum(m.z)), s = q.ms.find(m => !isJ(m.id) && U.isNum(m.z)); return j.length && s ? [S.mean(j.map(m => m.z)), s.z, { t: q.t }] : null; }).filter(Boolean), c = pts.length >= 8 && PL.D.corr(pts); if (!c) return; el.classList.remove('hide');
    const n = x => U.n(x, 2).replace('-', '−'), say = c.lo > 0 ? 'quando salti più del solito anche la prima ripetizione tende a essere più veloce: i salti anticipano qualcosa dello squat' : c.hi < 0 ? 'vanno in senso opposto: controlla che riscaldamento e ordine delle prove siano sempre gli stessi' : 'un legame non si vede, ma l’intervallo è ancora largo e non lo esclude. Per ora i salti da soli non bastano a prevedere lo squat: guarda tutti e due', lim = Math.max(2, ...pts.flatMap(p => [Math.abs(p[0]), Math.abs(p[1])])) * 1.08, X0 = Math.min(...pts.map(p => p[0])), X1 = Math.max(...pts.map(p => p[0]));
    el.innerHTML = `<div class="blk-h"><div><h3>Salti e squat vanno insieme?</h3><p>Un punto per giornata, scarti dal solito in deviazioni standard</p></div></div><div class="chart" id="rCorC"></div><p class="read">${esc(`r = ${n(c.r)}, IC 95% da ${n(c.lo)} a ${n(c.hi)}, ${c.n} giornate: ${say}.`)}</p>`;
    C.xy($('#rCorC'), { h: 270, hover: 'pt', series: [{ type: 'line', color: 'var(--rule)', w: 1, pts: [[-lim, 0], [lim, 0]] }, { type: 'line', color: 'var(--rule)', w: 1, pts: [[0, -lim], [0, lim]] }].concat(c.lo > 0 || c.hi < 0 ? [{ type: 'line', color: 'var(--acc)', w: 2, pts: [[X0, c.f.at(X0)], [X1, c.f.at(X1)]] }] : [], [{ type: 'dots', name: 'Giornata', color: 'var(--ink)', r: 4.5, pts }]), x: { min: -lim, max: lim, label: 'Salti: media di CMJ e SJ' }, y: { min: -lim, max: lim, unit: 'Squat' }, tip: p => [{ v: U.date(p[2].t) }, { v: sg(p[0], 1) + ' DS', l: 'salti' }, { v: sg(p[1], 1) + ' DS', l: 'squat' }], aria: `Scarti dei salti e dello squat, r ${n(c.r)}` });
  };
  /* una riga per indicatore e per giornata */
  V.csv = ser => PL.csv(['Data', 'Atleta', 'Readiness (1-100)', 'Livello', 'Indice DS', 'Indicatore', 'Valore', 'Unità', 'Solito', 'Deviazione standard', 'Scarto DS', 'Sedute di riferimento', 'Carichi kg', 'Salti'], ser.flatMap(q => q.ms.filter(m => U.isNum(m.z)).map(m => [U.date(q.t), A.athlete().name, q.score, LEV[q.level][0], q.z, name(m.id) + (isJ(m.id) ? '' : ' (prima ripetizione, ' + mv() + ')'), m.x, m.unit, m.m, m.s, m.z, m.b, m.loads ? m.loads.map(A.fmt.kg).join(' / ') : null, m.k])));
  const ref = (t, doi) => `<li>${t} <a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi.org/${esc(doi)}</a></li>`;
  const how = o => `<div class="hint" style="max-width:74ch"><p>L’indice unisce quello che hai misurato tra miglior CMJ, miglior SJ e prima ripetizione di squat: ne basta uno, con una seduta precedente. Con tutti e tre nello stesso giorno è più solido; con uno solo, o con poco storico, è fragile e la pagina lo dice. CMJ e SJ: il salto migliore, senza carico, nella prima mezz’ora di test; i salti rifatti dopo l’allenamento non contano. Fai sempre lo stesso numero di salti: con più tentativi il migliore tende a salire. Squat: ${mv()} della prima ripetizione a ogni carico mentre sali, confrontata con le sedute passate agli stessi carichi e con ROM simile (± ${R.ROM} mm; se non ce ne sono, la più vicina entro ${R.ROMX} mm, con meno peso). Le serie dopo non contano, perché risentono della fatica della seduta.</p>
    <p>Il solito è la media delle ultime ${o.N} sedute entro 90 giorni. La deviazione standard dice quanto cambi di norma da una seduta all’altra: si stima dal tuo storico e, finché è corto, pesano anche gli studi (3,5% per i salti, 0,04 m/s per la prima ripetizione).</p>
    <p>L’indice va da 1 a 100: 50 è una giornata tipica, sotto 16 ne capita circa una su sei. Gli indicatori pesano uguale; quando concordano lo scarto conta di più. Sedute di riferimento e ampiezza della fascia si cambiano in Altro › Salti e readiness.</p>
    <p>Per confronti validi: stesso riscaldamento, stessa ora, stesso strumento, sempre alla massima velocità. L’indice guarda solo la parte neuromuscolare: sonno, dolore e HRV restano fuori.</p>
    <ul class="src">${ref('Qui conta il salto migliore; in questa meta-analisi la media dei salti segue meglio la fatica. Claudino et al., 2017.', '10.1016/j.jsams.2016.08.011')}${ref('Variabilità di SJ e CMJ con le fotocellule, 2,7% a una settimana: Glatthorn et al., 2011.', '10.1519/JSC.0b013e3181ccb18d')}${ref('Errore della velocità in squat e stacco tra sedute, 0,03–0,06 m/s: Grgic et al., 2020.', '10.3389/fphys.2020.561682')}${ref('Meno salto prima della seduta, meno volume nello squat (r = 0,65): Watkins et al., 2017.', '10.1519/JSC.0000000000002231')}${ref('La velocità segue le variazioni di forza ma da sola non basta per i carichi del giorno: Hughes et al., 2019.', '10.1519/JSC.0000000000003007')}</ul></div>`;
})();
