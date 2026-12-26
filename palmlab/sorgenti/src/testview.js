/* PalmLab · valutazioni: come si esegue ogni salto, prove a tempo, destra e sinistra, profilo di caduta, forza-velocità; test con l'encoder in Live e nello Storico. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, C = PL.C, J = PL.J, T = PL.T, D = PL.D, esc = U.esc, DAY = 864e5;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], E = A.evalv = {};
  const INK = 'var(--ink)', ACC = 'var(--acc)', cm = j => J.flight(j) * 100, cap = s => s[0].toUpperCase() + s.slice(1), stats = it => `<div class="stats">${it.map(([l, v, u]) => `<div><b>${v}<small>${u || ''}</small></b><span>${esc(l)}</span></div>`).join('')}</div>`;
  const pm = (se, d, u) => (U.isNum(se) ? '± ' + U.n(se, d) + ' ' : '') + u, sg = (x, d) => (+Math.abs(x).toFixed(d) === 0 ? '' : x < 0 ? '−' : '+') + U.n(Math.abs(x), d);
  /* stato in evidenza (ok, warn, info) e, se serve, la frase che lo spiega */
  const say = (k, txt, more) => `<p class="read"><span class="tag st ${k}"><i></i>${esc(txt)}</span></p>${more ? `<p class="read">${esc(more)}</p>` : ''}`;
  const head = (t, p, k = '') => `<div class="blk-h"><div><h3>${esc(t)}</h3><p>${p}</p></div>${k}</div>`, src = l => `<ul class="src">${l.map(([x, d]) => `<li>${esc(x)}${d ? ` <a href="https://doi.org/${d}" target="_blank" rel="noopener">doi.org/${esc(d)}</a>` : ''}</li>`).join('')}</ul>`;
  const LAND = 'Atterra sulle punte a gambe distese e poi ammortizza: con le caviglie piegate il volo dura di più e l’altezza risulta più alta del vero, anche del 18% su un salto di 30 cm (Gonçalves et al., 2024).';

  /* ===================================================================== SALTI: come si esegue */
  E.HOW = {
    CMJ: ['3–5 salti, un minuto tra uno e l’altro', 'Mani ai fianchi, piegamento veloce e spinta al massimo. ' + LAND],
    SJ: ['3–5 salti, un minuto tra uno e l’altro', 'Mani ai fianchi, ginocchia a circa 90°, fermo 2 secondi, poi spinta senza riabbassarsi. ' + LAND],
    ABK: ['3–5 salti, un minuto tra uno e l’altro', 'Come il CMJ, con lo slancio delle braccia. ' + LAND],
    CMJ1: ['3–5 salti per gamba, un minuto tra uno e l’altro', 'Mani ai fianchi, l’altra gamba piegata e ferma, si atterra sulla gamba che ha spinto. Con 3 salti per gamba si riconosce solo una differenza oltre il 10% circa. Con «Alterna» la gamba cambia da sola dopo ogni salto.'],
    SJ1: ['3–5 salti per gamba, un minuto tra uno e l’altro', 'Come lo squat jump, su una gamba: ginocchio a circa 90°, fermo 2 secondi, poi spinta. Con «Alterna» la gamba cambia da sola dopo ogni salto.'],
    DJ: ['3 salti da ogni rialzo, un minuto tra uno e l’altro', 'Mani ai fianchi. Lasciati cadere senza saltare e senza abbassarti, poi rimbalza subito, più in alto possibile e con il contatto più breve: sotto 250 ms. Per trovare il rialzo giusto parti dal più basso e sali finché l’RSI aumenta.'],
    DEP: ['3 salti da ogni rialzo, un minuto tra uno e l’altro', 'Lasciati cadere e salta il più in alto possibile, anche con un contatto più lungo. Il rialzo giusto è quello da cui salti più in alto.'],
    DJ1: ['3 salti per gamba, un minuto tra uno e l’altro', 'Rialzo basso, 15–20 cm. Cadi e rimbalza sulla stessa gamba. A una gamba il contatto supera spesso 250 ms. Con «Alterna» la gamba cambia da sola dopo ogni salto.'],
    CRJ: ['3 prove, un minuto tra una e l’altra', 'Un CMJ al massimo e, appena tocchi terra, un rimbalzo altrettanto alto con il contatto più breve possibile. In una prova sola hai l’altezza del CMJ e l’RSI (Xu et al., 2024).'],
    RJ5: ['2–3 prove, 90 secondi tra una e l’altra', 'Cinque balzi di fila, altezza massima e contatto breve. Il primo serve a partire: l’RSI è la media degli altri quattro (Lloyd et al., 2009, provato sui giovani). Il segnale di fine suona allo stacco dell’ultimo: atterra e fermati.'],
    RJT: ['1–3 prove, 90 secondi tra una e l’altra', 'Un salto per partire e 10 rimbalzi, altezza massima e contatto sotto 250 ms. L’RSI è la media dei cinque migliori; una prova sola basta (Stratford et al., 2020). Il segnale di fine suona allo stacco del decimo: atterra e fermati.'],
    POG: ['20 rimbalzi, una o due prove', 'Mani ai fianchi, un salto per partire, poi rimbalzi di caviglia a ginocchia quasi tese, a terra il meno possibile. Scegli quanti: il segnale di fine suona allo stacco dell’ultimo. Da otto in su la media salta i primi due e gli ultimi due. Con il metronomo la frequenza è la stessa a ogni seduta e la rigidità si può confrontare: cambia molto con il ritmo.'],
    POG1: ['15 rimbalzi per gamba', 'Rimbalzi di caviglia su una gamba, ginocchio quasi teso. Usa lo stesso ritmo per tutte e due.'],
    RJ: ['Una prova', 'Mani ai fianchi, ginocchia a circa 90° a ogni contatto, sempre al massimo fino al segnale. Il tempo parte dal primo atterraggio.']
  };
  const FVHOW = ['5 carichi, 2 salti per carico, 2–3 minuti di recupero', 'Dal corpo libero fino a un carico con cui salti circa 10 cm. Parti sempre dalla stessa posizione: se la corsa della spinta cambia di oltre il 5% il profilo non è affidabile.'];

  /* ---------- scelta del test ---------- */
  const jp = () => A.set.jump, TS = J.TESTS, JV = A.views.jump, cur = () => (A.js ? A.js.jumps.filter(j => j.test === jp().test) : []);
  const fix = () => { const q = jp(), G = J.GROUPS.find(g => g[0] === q.grp); if (!TS[q.test]) q.test = 'CMJ'; if (!G || !G[2].includes(q.test)) q.grp = J.GROUPS.find(g => g[2].includes(q.test))[0]; if (!q.last) q.last = {}; };
  /* il carico vale solo dentro il gruppo in cui lo si è scelto: passando dal profilo F-V a un CMJ normale torna a zero */
  E.pick = (t, g) => { const q = jp(), was = q.grp; q.test = t; if (g) q.grp = g; q.last = Object.assign({}, q.last, { [q.grp]: t }); if (was !== q.grp && (was === 'fv' || q.grp === 'fv')) q.load = 0; E.clear(); A.savePref(); JV.refresh(); };
  /* scelte del test in corso, sotto il suo nome: gamba, rialzo, carico, durata, metronomo */
  const opts = () => {
    const q = jp(), Q = TS[q.test], js = cur(), out = [], many = f => js.filter(j => !j.excl && f(j)).length, b = (k, v, on, t, n) => `<button data-o="${k}" data-v="${v}" aria-pressed="${!!on}">${t}${n ? `<small>×${n}</small>` : ''}</button>`;
    const row = (lab, h) => out.push(`<div class="opt"><span>${lab}</span><div class="seg" role="group" aria-label="${lab}">${h}</div></div>`), list = (a, more) => [...new Set(a.concat(more))].filter(x => x >= 0).sort((x, y) => x - y);
    if (Q.side) row('Gamba', ['L', 'R'].map(s => b('side', s, q.side === s, s === 'L' ? 'Sinistra' : 'Destra', many(j => j.side === s))).join('') + (Q.rb ? '' : b('alt', 1, q.alt, 'Alterna')));
    if (Q.box) row('Rialzo (cm)', list(Q.side ? [10, 15, 20, 30] : [20, 30, 40, 50, 60], js.map(j => j.boxH || 0).concat(q.boxH)).filter(h => h > 0).map(h => b('box', h, q.boxH === h, A.fmt.kg(h), Q.side ? 0 : many(j => j.boxH === h))).join(''));
    if (q.grp === 'fv') { const at = A.athlete(A.js ? A.js.athleteId : A.set.athleteId), top = at.mass > 0 ? Math.round(at.mass * 0.8 / 10) * 10 : 80, st = Math.max(10, Math.round(top / 20) * 5); row('Carico (kg)', list([0, 1, 2, 3, 4].map(k => k * st), js.map(j => j.load || 0).concat(q.load || 0)).map(l => b('load', l, (q.load || 0) === l, A.fmt.kg(l), many(j => (j.load || 0) === l))).join('')); }
    if (q.test === 'RJ') row('Durata', [[0, 'Libera'], [15, '15 s'], [30, '30 s'], [60, '60 s']].map(([v, t]) => b('dur', v, q.dur === v, t)).join(''));
    if (q.test === 'POG' || q.test === 'POG1') row('Rimbalzi previsti', list(q.test === 'POG' ? [0, 10, 20, 30] : [0, 10, 15, 20], [A.hops(q.test)]).map(n => b('hops', n, A.hops(q.test) === n, n || 'Liberi')).join(''));
    if (q.test === 'POG' || q.test === 'POG1') row('Metronomo (Hz)', [[0, 'No'], [2, '2,0'], [2.2, '2,2'], [2.5, '2,5']].map(([v, t]) => b('hz', v, q.hz === v, t)).join(''));
    return out.join('');
  };
  const put = (el, h) => { if (el && el._h !== h) { el.innerHTML = h; el._h = h; } };
  E.sync = () => {
    fix(); const q = jp(), G = J.GROUPS.find(g => g[0] === q.grp), b = $('#jTest'), l = $('#jLoad'); if (!b) return;
    $$('#jGrp button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.g === q.grp))); put(b, G[2].map(t => `<button data-t="${t}" aria-pressed="${t === q.test}">${esc(TS[t].short || TS[t].name)}</button>`).join('')); b.classList.toggle('hide', G[2].length < 2); b.classList.toggle('g3', G[2].length > 4);
    put($('#jOpt'), opts()); if (l && document.activeElement !== l) l.value = A.fmt.kg(q.load || 0); const h = q.grp === 'fv' ? FVHOW : E.HOW[q.test];
    if ($('#jHow')._k !== q.grp + q.test) { $('#jHow')._k = q.grp + q.test; $('#jHow').innerHTML = h ? `<details class="how"><summary>${esc(h[0])}</summary><p>${esc(h[1])}</p></details>` : ''; }
  };
  E.bind = () => {
    $('#jOpt').onclick = e => {
      const b = e.target.closest('button'), q = jp(); if (!b) return; const v = b.dataset.v;
      ({ side: () => { q.side = v; }, alt: () => { q.alt = !q.alt; }, box: () => { q.boxH = +v; }, load: () => { q.load = +v; }, dur: () => { q.dur = +v; E.clear(); }, hops: () => { q.hops[q.test] = +v; }, hz: () => { q.hz = +v; if (E.beating) E.beat(q.hz > 0); } })[b.dataset.o](); A.savePref(); JV.sync(); JV.refresh();
    };
  };
  /* dopo ogni salto: con «Alterna» tocca all'altra gamba. Annullando si torna alla gamba del salto tolto */
  E.after = j => { const q = jp(), Q = TS[j.test]; if (Q.side && !Q.rb && q.alt && !j.excl) { q.side = j.side === 'L' ? 'R' : 'L'; A.savePref(); } };
  E.undo = j => { if (j && j.side && jp().alt && jp().test === j.test) { jp().side = j.side; A.savePref(); } };
  /* ---------- fine di una prova di rimbalzi ----------
     Niente suoni a ogni rimbalzo: darebbero il ritmo. Il segnale di fine suona allo stacco dell'ultimo previsto, così lo si sente in volo, si atterra e ci si ferma; se le barre non annunciano
     lo stacco, all'atterraggio. La voce dice il risultato dopo il segnale; nei pogo fermati prima, o liberi, due secondi e mezzo dopo l'ultimo rimbalzo */
  E.goal = t => TS[t].hops || A.hops(t);
  let rung = 0, told = 0, free = 0; /* prove già segnalate e già dette (il loro inizio); quando la voce può parlare */
  const lastRun = () => { const s = J.series(cur()); return s[s.length - 1]; };
  const ring = s => { rung = s.t; const id = A.call('end'); if (!id) A.beep('end'); free = Date.now() + A.callFree(id); if (A.set.vib && navigator.vibrate) navigator.vibrate([180, 120, 180, 120, 600]); };
  const tell = s => { told = s.t; const r = J.run(s.js, jp().test); if (!r || (jp().test === 'RJT' && r.on.size < 5)) return []; return [`RSI ${U.n(r.rsi, 2)}, contatto ${U.int(r.tc * 1000)}`, Math.max(0, free - Date.now())]; };
  /* stacco annunciato dalle barre: c, contatto appena finito, in ms */
  E.off = c => { const t = jp().test, n = TS[t].rb ? E.goal(t) : 0; if (!(n > 1) || !A.hopping || !J.gtContact(t, c / 1000)) return; const s = lastRun(); if (s && s.k === n - 1 && rung !== s.t) ring(s); };
  /* suono e parole per un salto appena arrivato: [testo, attesa in ms] */
  E.voice = j => {
    const Q = TS[j.test], n = Q.rb ? E.goal(j.test) : 0; if (!Q.rb) { A.beep('ok'); return [U.n(j.h * 100, 1) + ' centimetri' + (Q.side && jp().alt ? ', ora ' + J.SIDES[jp().side] : '')]; }
    const s = n ? lastRun() : null; if (!s || s.k !== n || s.extra || !(j.tc > 0 || j.short)) return []; if (n > 1) { if (rung !== s.t) ring(s); } else { A.beep('ok'); free = 0; } return tell(s);
  };
  E.ended = () => { const t = jp().test; if (t !== 'POG' && t !== 'POG1') return; const s = lastRun(); if (!s || told === s.t || s.hops.length < 3) return; const [w] = tell(s); if (w && A.set.voice !== 'off') A.say(w); };

  /* ---------- salti continui a tempo ----------
     Il segnale d'inizio arma la prova; il tempo parte dal primo atterraggio, perché da lì comincia il primo contatto. Allo scadere arriva il segnale di fine e i salti
     dopo non entrano. Il dato delle barre arriva LAG ms dopo l'atterraggio */
  const LAG = 140, R = E.r = { st: '', dur: 0, t0: 0, tick: 0, end: 0 }, left = () => Math.max(0, Math.ceil(R.dur - (Date.now() - R.t0) / 1000 - 0.02));
  E.clear = () => { clearInterval(R.tick); clearTimeout(R.end); R.st = ''; R.t0 = 0; E.beat(false); };
  E.arm = () => { E.clear(); R.st = 'arm'; R.dur = jp().dur; A.call('start'); if (A.set.vib && navigator.vibrate) navigator.vibrate(300); E.run(); };
  const stop = () => { if (R.st !== 'tail') return; R.st = 'done'; if (A.route === 'jump') { JV.hero(); E.run(); A.later('j-eval', () => E.live()); } };
  const over = () => { if (R.st !== 'run') return; R.st = 'tail'; clearInterval(R.tick); if (!A.call('end')) A.beep('end'); if (A.set.vib && navigator.vibrate) navigator.vibrate([180, 120, 180, 120, 600]); R.end = setTimeout(stop, LAG + 80); };
  const tick = () => { const s = String(left()); for (const e of $$('[data-jl]')) if (e.textContent !== s) e.textContent = s; };
  /* vero se il salto non va registrato */
  E.gate = j => {
    if (j.test !== 'RJ' || !R.st) return false; if (R.st === 'done') return true; j.dur = R.dur;
    if (R.st === 'arm') { R.st = 'run'; const late = j.src === 'mat' ? LAG : 0; R.t0 = Date.now() - late; delete j.tc; R.end = setTimeout(over, R.dur * 1000 - late); R.tick = setInterval(tick, 100); }
    return false;
  };
  /* nel numero grande, mentre si salta: quanto manca */
  E.clock = () => (R.st === 'run' && jp().test === 'RJ' ? `<span class="tag vl info"><i></i><span><span data-jl="1" aria-live="off">${left()}</span> s</span></span>` : '');
  const lastP = () => { const s = J.series(cur()), e = s.length ? J.endure(s[s.length - 1]) : null; return e ? `${U.n(e.p, 1)} W/kg in ${R.dur} s` : `Prova di ${R.dur} s finita`; };
  E.run = () => {
    const el = $('#jRun'); if (!el || A.route !== 'jump') return; const q = jp(), line = h => `<div class="note-line">${h}</div>`;
    if ((q.test === 'POG' || q.test === 'POG1') && q.hz > 0 && q.src !== 'manual') { put(el, line(`<button class="b${E.beating ? '' : ' pri'}" data-act="jbeat">${E.beating ? 'Ferma il metronomo' : `Avvia il metronomo a ${U.n(q.hz, 1)} Hz`}</button>`) + E.good()); return; }
    if (q.test !== 'RJ' || !(q.dur > 0) || q.src === 'manual') { put(el, E.good()); return; }
    put(el, line(R.st === 'run' || R.st === 'tail' ? `<span class="tag info"><i></i><span>Ancora <span data-jl="1" aria-live="off">${left()}</span> s, sempre al massimo</span></span>` : R.st === 'arm' ? '<span class="tag info"><i></i>Salta: il tempo parte dal primo atterraggio</span><button class="lnk" data-act="jstop">Annulla</button>' : `${R.st === 'done' ? `<span class="tag ok"><i></i>${lastP()}</span>` : ''}<button class="b pri" data-act="jrun">${R.st === 'done' ? 'Un’altra prova' : `Avvia la prova di ${q.dur} s`}</button>`));
  };
  /* metronomo: i colpi si programmano in anticipo sull'orologio dell'audio, così il ritmo non risente della pagina. Si ferma da solo dopo 40 secondi */
  let beatT = 0; E.beating = false;
  E.beat = on => {
    clearInterval(beatT); if (!on) { if (E.beating) { E.beating = false; E.run(); } return; }
    let ac; try { ac = A.audio(); } catch (e) { } if (!ac) { A.toast('L’audio non è disponibile'); return; }
    E.beating = true; const hz = jp().hz; let next = ac.currentTime + 0.3, n = 0;
    const more = () => { while (next < ac.currentTime + 0.4) { if (++n > 40 * hz) { clearInterval(beatT); setTimeout(() => E.beat(false), 400); return; } const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = n % 4 === 1 ? 1240 : 880; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(0.0001, next); g.gain.exponentialRampToValueAtTime(0.3, next + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, next + 0.05); o.start(next); o.stop(next + 0.06); next += 1 / hz; } };
    more(); beatT = setInterval(more, 100); E.run();
  };

  /* ---------- la prova è completa? ----------
     Regola pratica: almeno tre salti, i due migliori entro il 5% e l'ultimo che non sia ancora il più alto */
  const RSN = { RJT: 'RSI 10/5', RJ5: 'RSI dei 4 balzi', CRJ: 'RSI del rimbalzo' };
  const enough = (js, side) => {
    const v = js.filter(j => !j.excl).map(cm), n = v.length; if (!n) return null; if (n < 3) return [false, `Ancora ${n === 2 ? 'un salto' : 'due salti'}`];
    const s = [...v].sort((a, b) => b - a), gap = (1 - s[1] / s[0]) * 100, two = side ? 'Scarto' : 'Scarto tra i due migliori'; if (gap > 5) return [false, `${two} ${U.n(gap, 0)}%: fanne un altro`];
    return n < 8 && v[n - 1] === s[0] ? [false, 'L’ultimo è il più alto: fanne un altro'] : [true, side ? `Completa, scarto ${U.n(gap, 1)}%` : `Prova completa, scarto tra i due migliori ${U.n(gap, 1)}%`];
  };
  E.good = () => {
    const q = jp(), Q = TS[q.test], js = cur(); if (!js.length || Q.box || q.grp === 'fv') return '';
    /* rimbalzi: a che punto è la prova, poi il risultato */
    const going = A.hopping || q.src === 'manual';
    if (q.test === 'POG' || q.test === 'POG1') { const n = E.goal(q.test), s = lastRun(), r = J.run(s.js, q.test), leg = s.js[0].side ? cap(J.SIDES[s.js[0].side]) + ': ' : ''; return !r ? (going ? say('info', n ? `Partito: ora ${n} rimbalzi` : 'Partito: ora rimbalza') : '') : going && !(n && s.k >= n) ? say('info', `${leg ? leg + 'rimbalzo' : 'Rimbalzo'} ${s.k}${n ? ' di ' + n : ''}`) : say('ok', `${leg}RSI ${U.n(r.rsi, 2)}, contatto ${U.int(r.tc * 1000)} ms`); }
    if (Q.hops > 1) { const r = J.reactive(js), all = J.series(js), l = all[all.length - 1], s = r.series[r.series.length - 1]; return !l.hops.length ? say('info', `Partito: ora ${Q.hops} rimbalzi`) : l.k < Q.hops ? say('info', going ? `Rimbalzo ${l.k} di ${Q.hops}` : `Prova incompleta: ${U.many(l.k, 'rimbalzo', 'rimbalzi')} su ${Q.hops}`) : U.isNum(s.rsi) ? say(s.loose ? 'warn' : 'ok', `${RSN[q.test]} ${U.n(s.rsi, 2)}`, s.loose ? `${s.fast ? `Solo ${s.fast} contatti su ${s.hops.length}` : 'Nessun contatto'} entro 250 ms: per confrontarlo servono contatti più brevi.` : '') : ''; }
    if (Q.rb) return ''; const g = Q.side ? ['L', 'R'].map(s => [s, enough(js.filter(j => j.side === s), true)]) : [['', enough(js)]];
    return g.filter(x => x[1]).map(([s, [ok, t]]) => say(ok ? 'ok' : 'info', s ? cap(J.SIDES[s]) + ': ' + t[0].toLowerCase() + t.slice(1) : t)).join('');
  };

  /* ===================================================================== SALTI: risultati */
  const uses = { h: ['Volo, cm', J.flight, x => U.n(x * 100, 1)], rsi: ['RSI', j => j.rsi, x => U.n(x, 2)], tc: ['Contatto, ms', j => (j.tc > 0 ? j.tc : NaN), x => U.int(x * 1000)], k: ['Rigidità, kN/m', j => j.k, x => U.n(x / 1000, 1)] };
  const asymCard = (js, test, past) => {
    const Q = TS[test], ct = a => (Q.rb ? J.runs(a).flatMap(q => { const r = J.run(q, test); return r ? [...r.on] : []; }) : a), legs = a => ct(a.filter(j => j.side === 'L')).concat(ct(a.filter(j => j.side === 'R'))), P = past.map(legs), list = (Q.tc ? (Q.rb ? ['rsi', 'k', 'tc'] : ['rsi', 'h', 'tc']) : ['h']).map(k => [k, J.asym(legs(js), uses[k][1], P)]).filter(q => q[1]); if (!list.length) return null;
    const m = list[0][1], weak = J.SIDES[m.strong === 'L' ? 'R' : 'L'], dif = `Con la ${weak} ${list[0][0] === 'rsi' ? 'l’RSI è più basso' : 'salti più basso'} ${U.del(m.pct, 1)}%`, need = m.need > Math.max(m.nL, m.nR) && m.need <= 15 ? ` Per confermarla servono circa ${m.need} ${Q.rb ? 'rimbalzi' : 'salti'} per gamba.` : '';
    const read = m.pct < 0.05 ? say('ok', 'Le due gambe sono uguali') : !m.df ? say('info', 'Serve più di un salto per gamba', dif + '. Con un salto solo non si sa quanto cambiano da soli.') : m.real ? say('info', 'La differenza è reale', `${dif}, IC 95% da ${U.n(m.lo, 1)} a ${U.n(m.hi, 1)}%: più di quanto cambia da sola la stessa gamba (${U.n(m.cv, 1)}%).`) : say('ok', 'Nessuna differenza certa', `${dif}, ma la stessa gamba da un salto all’altro cambia già ${U.del(m.cv, 1)}%.${need}`);
    return { html: `${head('Destra e sinistra', `Media di ${Q.rb ? U.many(m.nL, 'rimbalzo', 'rimbalzi') : U.many(m.nL, 'salto', 'salti')} a sinistra e ${m.nR} a destra. Differenza in % sulla gamba più forte`)}${C.table([{ h: '' }, { h: 'Sinistra', num: 1 }, { h: 'Destra', num: 1 }, { h: 'Diff.', num: 1 }, { h: 'IC 95%', num: 1 }], list.map(([k, a]) => [uses[k][0], uses[k][2](a.L), uses[k][2](a.R), U.n(a.pct, 1) + '%', a.df ? `${U.n(Math.max(0, a.lo), 0)}–${U.n(a.hi, 0)}%` : '–']), null, 'tw')}${read}<p class="hint">Conta una differenza più grande della variabilità della gamba stessa (Exell et al., 2012). In 28 calciatori e rugbisti amatoriali la media era 7–8%, sia nel CMJ a una gamba sia nell’RSI del drop jump, e la gamba più forte poteva cambiare da una seduta all’altra: da sola non indica un problema (Bishop et al., 2019).</p>` };
  };
  /* serie di rimbalzi: una riga per prova */
  const seriesCard = (js, test) => {
    const r = J.reactive(js), q = r.series; if (!q.length || (!r.best && q.length < 2)) return null; const last = q[q.length - 1], cr = test === 'CRJ', T1 = [RSN[test], { RJT: 'Media dei cinque RSI più alti con contatto fino a 250 ms', RJ5: 'Media dei quattro balzi dopo il primo', CRJ: 'Altezza di volo del rimbalzo / contatto' }[test]];
    const read = r.best && r.best.loose ? say('warn', r.best.fast ? `Solo ${r.best.fast} contatti su ${r.best.hops.length} entro 250 ms` : 'Nessun contatto entro 250 ms', 'L’RSI qui è la media dei cinque migliori comunque: per confrontarlo servono contatti più brevi.') : '';
    const col = cr ? [{ h: 'Prova' }, { h: 'Volo CMJ cm', num: 1 }, { h: 'Volo rimbalzo cm', num: 1 }, { h: 'Contatto ms', num: 1 }, { h: 'RSI', num: 1 }] : [{ h: 'Prova' }, { h: 'Rimbalzi', num: 1 }, { h: 'Entro 250 ms', num: 1 }, { h: 'Contatto ms', num: 1 }, { h: 'Volo cm', num: 1 }, { h: 'RSI', num: 1 }];
    const rows = q.map((s, i) => cr ? [i + 1, s.entry ? U.n(cm(s.entry), 1) : '–', U.n(s.h * 100, 1), U.int(s.tc * 1000), U.n(s.rsi, 2)] : [i + 1, s.n, s.fast, U.int(s.tc * 1000), U.n(s.h * 100, 1), s.done && U.isNum(s.rsi) ? U.n(s.rsi, 2) : '…']), b = r.best;
    const top = b ? stats([[T1[0], U.n(b.rsi, 2)], ['Contatto medio', U.int(b.tc * 1000), 'ms']].concat(cr ? (b.entry ? [['Rimbalzo / CMJ, volo', U.int(b.h / J.flight(b.entry) * 100), '%']] : []) : [['Contatti entro 250 ms', `${b.fast} su ${b.hops.length}`]])) : '';
    return { html: head(q.length > 1 ? 'Prova migliore' : 'Risultato', T1[1]) + top + read + (q.length > 1 || cr ? `<div style="margin-top:8px">${C.table(col, rows, null, 'tw')}</div>` : '') };
  };
  const pogoCard = (js, test) => {
    const R = J.runs(js).map(q => J.run(q, test)).filter(Boolean), h = R.flatMap(r => [...r.on]), tot = S.sum(R.map(r => r.ok.length)), k = h.map(j => j.k).filter(U.isNum); if (h.length < 3) return null; const f = 1 / S.mean(h.map(j => j.tf + j.tc)), bm = h[0].bm, sd = js[0].side;
    const m = f => S.mean(h.map(f)), base = [['RSI', U.n(m(j => j.rsi), 2)], ['Contatto', U.int(m(j => j.tc) * 1000), 'ms'], ['Altezza di volo', U.n(m(J.flight) * 100, 1), 'cm'], ['Frequenza', U.n(f, 2), 'Hz']];
    return { html: head('Risultato' + (sd ? ', ' + J.SIDES[sd] : ''), `Media ${tot > h.length ? `dei ${h.length} rimbalzi centrali su ${tot}` : `di ${h.length} rimbalzi`}. Rigidità dal modello massa-molla, con volo e contatto`) + stats(base.concat(k.length ? [['Rigidità', U.n(S.mean(k) / 1000, 1), 'kN/m'], ['Per kg di peso', bm > 0 ? U.int(S.mean(k) / bm) : '–', 'N/m'], ['CV della rigidità', U.n(S.cv(k) * 100, 0), '%']] : [])) + (k.length ? '' : '<p class="small">Per la rigidità serve la massa corporea dell’atleta.</p>') + '<p class="hint">Con barre ottiche la rigidità concorda con quella della pedana di forza (r 0,98–0,99; Ruggiero et al., 2016). Confronta solo prove alla stessa frequenza: cambiando ritmo cambia la rigidità.</p>' };
  };
  const endureCard = (js, id) => {
    const q = J.series(js).map(J.endure).filter(Boolean); if (!q.length) return null; const e = q.reduce((a, b) => b.p > a.p ? b : a), w = e.w, z = i => (i < w.length - 1 ? (i + 1) * 15 : Math.max(i * 15 + 1, Math.round(e.dur)));
    return { html: head('Potenza nel tempo', `${U.n(e.dur, 0)} s di salti${q.length > 1 ? `, la migliore di ${q.length} prove` : ''}. Formula di Bosco (1983), in W per kg di peso`) + stats([['Potenza media', U.n(e.p, 1), 'W/kg'], ['Salti', e.n], ['Altezza media di volo', U.n(e.h * 100, 1), 'cm'], ['Contatto medio', U.int(e.tc * 1000), 'ms']].concat(U.isNum(e.keep) ? [['Potenza che resta', U.int(e.keep * 100), '%']] : [], U.isNum(e.drop) ? [['Calo di altezza', U.int(e.drop * 100), '%']] : [])) + (w.length > 1 ? `<div class="chart" id="${id}W"></div>` : '') + `<p class="hint">${U.isNum(e.keep) ? 'Potenza che resta: ultima parte rispetto ai primi 15 s. ' : ''}La formula assume ginocchia a circa 90°: con rimbalzi più rigidi i watt salgono senza che cambi il lavoro.</p>`,
      draw: () => { if (w.length > 1) C.bars($('#' + id + 'W'), { h: 200, groups: [{ label: '', bars: w.map((x, i) => ({ v: x.p, x: `${i * 15}–${z(i)} s`, fill: i ? INK : ACC, label: U.n(x.p, 1), tip: [{ v: U.n(x.p, 1) + ' W/kg' }, { v: x.n + ' salti' }, { v: U.n(x.h * 100, 1) + ' cm', l: 'volo medio' }] })) }], y: {}, aria: 'Potenza ogni 15 secondi' }); } };
  };
  /* profilo di caduta: drop jump, conta l'RSI; depth jump, conta l'altezza */
  const dropCard = (js, test, id) => {
    const dj = test === 'DJ', d = J.drops(js, dj ? j => j.rsi : J.flight); if (!d || d.rows.length < 2) return null; const f = x => (dj ? U.n(x, 2) : U.n(x * 100, 1)), h = x => A.fmt.kg(x) + ' cm', b = d.best, near = d.near.map(r => A.fmt.kg(r.box)), slow = dj && b.tc > J.FAST;
    const more = [d.edge ? 'È il più alto che hai provato: sali ancora, finché il valore smette di aumentare.' : '', !d.df ? 'Con un salto per rialzo è solo un’indicazione: fanne tre.' : near.length ? `${d.edge ? 'Per ora non' : 'Non'} si distingue da ${near.length > 1 ? near.slice(0, -1).join(', ') + ' e ' + near[near.length - 1] : near[0]} cm${d.edge ? '.' : ': scegli il più basso, che carica meno.'}` : d.edge ? '' : 'Supera gli altri più della variabilità dei salti.', slow ? `Il contatto medio è ${U.int(b.tc * 1000)} ms: sopra 250 non è più un rimbalzo rapido.` : ''].filter(Boolean).join(' ');
    return { html: head('Profilo di caduta', dj ? 'RSI medio da ogni rialzo' : 'Altezza media di volo da ogni rialzo, in cm') + `<div class="chart" id="${id}D"></div>` + say(d.edge || slow ? 'info' : 'ok', `${dj ? 'RSI più alto' : 'Salti più in alto'} da ${h(b.box)}`, more),
      draw: () => C.bars($('#' + id + 'D'), { h: 210, groups: [{ label: '', bars: d.rows.map(r => ({ v: dj ? r.v : r.v * 100, x: h(r.box), fill: r === b ? ACC : INK, label: f(r.v), tip: [{ v: f(r.v) + (dj ? '' : ' cm'), l: 'da ' + h(r.box) }, { v: U.many(r.n, 'salto', 'salti') }].concat(U.isNum(r.tc) ? [{ v: U.int(r.tc * 1000) + ' ms', l: 'contatto' }] : []) })) }], y: {}, aria: 'Risultato da ogni rialzo' }) };
  };
  /* profilo forza-velocità */
  const hpoOf = (at, test) => (test === 'CMJ' ? at.hpoC : at.hpo) / 100;
  const fvCard = (js, test, at, id, live) => {
    const own = js.some(j => j.hpo > 0), hp = hpoOf(at, test), loads = new Set(js.filter(j => !j.excl).map(j => j.load || 0)); if (!live && loads.size < 2) return null; const T0 = 'Profilo forza-velocità';
    if (!(at.mass > 0)) return { html: head(T0, esc(TS[test].name)) + `<p class="small">Serve la massa corporea di ${esc(at.name)}.</p><p><button class="b" data-act="eath" data-ath="${esc(at.id)}">Scrivila</button></p>` };
    if (!(hp > 0) && !own) return { html: head(T0, 'Forza, velocità e potenza massime delle gambe, dai salti con carichi diversi') + `<p class="small">Manca la corsa della spinta: di quanti centimetri sale l’anca, dalla posizione di partenza alla punta dei piedi. Basta misurarla una volta.</p><p><button class="b${live ? ' pri' : ''}" data-act="hpo" data-t="${test}" data-ath="${esc(at.id)}">Misura la corsa</button></p>` };
    const ask = own ? '' : `<button class="lnk" data-act="hpo" data-t="${test}" data-ath="${esc(at.id)}">Corsa ${A.fmt.kg(Math.round(hp * 1000) / 10)} cm</button>`, m0 = (js.find(j => j.bm > 0) || {}).bm || at.mass, q = J.fv(js, { mass: m0, hpo: hp > 0 ? hp : undefined }), n = q.pts.length, low = n ? Math.min(...q.pts.map(p => p.h)) * 100 : NaN;
    const r = !n ? ['info', 'Comincia a corpo libero, poi aumenta il carico'] : n < 2 ? ['info', 'Ora un carico più alto'] : !q.ok ? ['warn', 'La forza non scende con la velocità', 'Controlla i carichi scritti e ripeti i salti.'] : n < 4 ? ['info', `${n} carichi su 5`, 'Con così pochi punti il profilo è fragile.'] : q.r2 < 0.95 ? ['warn', `Punti sparsi, R² ${U.n(q.r2, 2)}`, 'Di solito cambia la profondità di partenza da un salto all’altro.'] : low > 18 ? ['info', 'Aggiungi un carico', `Con il più pesante salti ancora ${U.n(low, 0)} cm: il profilo è più solido se arrivi vicino a 10.`] : ['ok', `Profilo solido: ${n} carichi, R² ${U.n(q.r2, 3)}`];
    return { html: head(T0, `${esc(TS[test].name)}, metodo di Samozino, per kg di peso corporeo; ±: errore della retta`, ask) + (q.ok ? stats([['Forza massima, F0', U.n(q.F0, 1), pm(n > 2 ? q.seF : NaN, 1, 'N/kg')], ['Potenza massima', U.n(q.P, 1), pm(n > 2 ? q.seP : NaN, 1, 'W/kg')], ['Velocità V0, indicativa', U.n(q.V0, 2), 'm/s'], ['Pendenza, indicativa', U.n(q.slope, 1)]]) : '') + `<div class="chart" id="${id}F"></div>` + say(...r) + (n ? `<div style="margin-top:8px">${C.table([{ h: 'Carico kg', num: 1 }, { h: 'Salti', num: 1 }, { h: 'Volo cm', num: 1 }, { h: 'Forza N/kg', num: 1 }, { h: 'Velocità m/s', num: 1 }, { h: 'Potenza W/kg', num: 1 }], q.pts.map(p => [A.fmt.kg(p.load), p.n, U.n(p.h * 100, 1), U.n(p.F, 1), U.n(p.v, 2), U.n(p.P, 1)]), null, 'tw')}</div>` : '') + '<p class="hint">Dal salto migliore a ogni carico: F = m·g·(h/corsa + 1), v = √(g·h/2). Tra due sedute F0 e potenza variano del 4–6%, V0 e pendenza del 9–19% (Lindberg et al., 2021): per questo PalmLab non calcola lo «squilibrio» forza-velocità e non ne ricava l’allenamento.</p>',
      draw: () => { const el = $('#' + id + 'F'); if (!el) return; if (!q.ok) { el.remove(); return; } C.xy(el, { h: 250, hover: 'pt', series: [{ type: 'line', color: ACC, w: 2, pts: [[0, q.F0], [q.V0, 0]] }, { type: 'dots', name: 'Migliore a ogni carico', color: INK, r: 5, pts: q.pts.map(p => [p.v, p.F, p]) }], x: { min: 0, max: q.V0 * 1.05, label: 'Velocità media (m/s)' }, y: { min: 0, unit: 'N/kg' }, tip: p => [{ v: A.fmt.kg(p[2].load) + ' kg' }, { v: U.n(p[1], 1) + ' N/kg' }, { v: U.n(p[0], 2) + ' m/s' }, { v: U.n(p[2].h * 100, 1) + ' cm', l: 'volo' }], aria: 'Retta forza-velocità' }); } };
  };
  /* tutti i risultati di un test, in corso o archiviato */
  const show = (el, L) => { L = L.filter(Boolean); el.classList.toggle('hide', !L.length); el.innerHTML = L.map(c => `<div class="card">${c.html}</div>`).join(''); L.forEach(c => c.draw && c.draw()); };
  E.jumps = (el, js, o) => {
    const test = o.test, Q = TS[test], id = o.id, L = [];
    if (Q.side) L.push(asymCard(js, test, o.past || [])); if (Q.hops) L.push(seriesCard(js, test)); if (test === 'DJ' || test === 'DEP') L.push(dropCard(js, test, id)); if (test === 'POG') L.push(pogoCard(js, test)); if (test === 'POG1') for (const s of ['L', 'R']) { const a = js.filter(j => j.side === s); if (a.length) L.push(pogoCard(a, test)); } if (test === 'RJ') L.push(endureCard(js, id));
    if (test === 'SJ' || test === 'CMJ') if (o.fv || new Set(js.filter(j => !j.excl).map(j => j.load || 0)).size > 1) L.push(fvCard(js, test, o.ath, id, o.fv));
    show(el, L);
  };
  const pastOf = (ath, test, skip, demo) => A.sessions.filter(s => s.type === 'jump' && s.athleteId === ath && s.id !== skip && A.isDemo(s) === demo && s.startedAt > Date.now() - 180 * DAY).slice(0, 40).map(s => s.jumps.filter(j => j.test === test)).filter(a => a.length);
  E.live = () => { const el = $('#jEval'); if (!el || A.route !== 'jump') return; const q = jp(), js = cur(), at = A.athlete(A.js ? A.js.athleteId : A.set.athleteId), fv = q.grp === 'fv'; if (!js.length && !fv) { el.innerHTML = ''; el.classList.add('hide'); return; } E.jumps(el, js, { test: q.test, id: 'jE', ath: at, fv, past: TS[q.test].side ? pastOf(at.id, q.test, A.js && A.js.id, !!A.demo.mat) : [] }); };
  E.past = (el, s, test) => { const js = s.jumps.filter(j => j.test === test); E.jumps(el, js, { test, id: 'dE', ath: A.ath.find(a => a.id === s.athleteId) || { id: s.athleteId, name: 'questo atleta', mass: 0 }, past: TS[test].side ? pastOf(s.athleteId, test, s.id, A.isDemo(s)) : [] }); };
  /* numeri di riepilogo di un test, uguali in Salti e in Storico: solo quelli che hanno senso per quel test e che non sono già nei risultati. d: scarto % dal solito; bm: massa corporea */
  E.stats = (js, sm, d, test = jp().test, bm = 0) => {
    const Q = TS[test], it = [], m = J.main(test), c1 = x => U.n(x * 100, 1), add = (l, v, f, u) => { if (U.isNum(v)) it.push([l, f(v), u]); }, n2 = x => U.n(x, 2), ms = x => U.int(x * 1000), usual = l => { if (U.isNum(d)) it.push([l + ', sul solito', sg(d, 1), '%']); };
    if (Q.side) { for (const s of ['L', 'R']) { const m = J.summary(js.filter(j => j.side === s)); if (m.n) it.push([`Migliore, ${J.SIDES[s]}`, c1(m.best), 'cm'], ...(U.isNum(m.cv) ? [[`CV, ${J.SIDES[s]}`, c1(m.cv), '%']] : [])); } return it; }
    if (new Set(js.filter(j => !j.excl).map(j => (j.load || 0) + '|' + (j.boxH || 0))).size > 1) return it; /* carichi o rialzi diversi: una media non direbbe niente */
    const h = () => { it.push([test === 'CRJ' ? 'CMJ migliore' : 'Migliore', c1(sm.best), 'cm'], [test === 'CRJ' ? 'CMJ, media' : 'Media', c1(sm.mean), 'cm']); if (m === 'h' || !U.isNum(sm.rsiMean)) usual('Migliore'); add('CV', sm.cv, c1, '%'); };
    if (test === 'POG' && U.isNum(sm.rsiMean)) { if (sm.runs.length > 1) add('RSI, prova migliore', sm.rsiBest, n2); usual('RSI migliore'); add('Volo / contatto', sm.rsrMean, n2); return it; } /* il resto è nel risultato */
    if (test === 'DJ' && U.isNum(sm.rsiMean)) { add('RSI migliore', sm.rsiBest, n2); add('RSI medio', sm.rsiMean, n2); usual('RSI migliore'); add('Contatto medio', sm.tcMean, ms, 'ms'); h(); add('Rigidità', sm.kMean, x => U.n(x / 1000, 1), 'kN/m'); return it; }
    h(); if (m === 'rsi') usual('RSI migliore'); if (m === 'p') { usual('Potenza migliore'); add('RSI medio', sm.rsiMean, n2); } if (test === 'DEP') { add('RSI medio', sm.rsiMean, n2); add('Contatto medio', sm.tcMean, ms, 'ms'); }
    if (Q.rb && test !== 'CRJ') add('Rigidità', sm.kMean, x => U.n(x / 1000, 1), 'kN/m'); add('mRSI', sm.mrsi, n2); if (!Q.tc) add('Velocità di stacco', J.vto(sm.bestJump), n2, 'm/s');
    const pp = (sm.bestJump || {}).pp; add('Potenza di picco stimata', pp, U.int, 'W'); if (bm > 0) add('Potenza di picco stimata', pp / bm, x => U.n(x, 1), 'W/kg'); return it;
  };

  /* ===================================================================== ENCODER: valutazioni in Live */
  const cfg = () => { const v = A.set.vt; return v && v.at > Date.now() - 12 * 36e5 && T.KINDS[v.k] ? v : null; }, metN = () => (A.set.metric === 'mpv' ? 'MPV' : 'MV');
  E.active = () => { const v = cfg(); return v && v.ath === A.set.athleteId && v.ex === A.set.exerciseId ? v : null; };
  E.tag = (ath, ex) => { const v = cfg(); return v && v.ath === ath && v.ex === ex ? (v.k === 'lr' ? { k: v.k, id: v.id, side: v.side } : { k: v.k, id: v.id }) : undefined; };
  E.label = () => { const b = $('#lVt'), v = E.active(); if (b) { b.textContent = v ? T.KINDS[v.k].short : 'Nessuna'; b.classList.toggle('lg2', b.textContent.length > 11); b.parentElement.classList.toggle('vt-on', !!v); } };
  const mine = v => (A.live ? A.live.sets.filter(s => s.vt && s.vt.id === v.id && s.reps.length) : []), kg = x => A.fmt.kg(x);
  /* a ogni «Inizia serie» si passa all'altro lato */
  E.flip = () => { const v = E.active(); if (!v || v.k !== 'lr') return; const s = mine(v), l = s[s.length - 1]; if (l && l.vt.side === v.side) { v.side = v.side === 'L' ? 'R' : 'L'; A.savePref(); A.toast('Ora: ' + J.SIDES[v.side]); } };
  const vars = (sets, ex) => T.vars(T.points(sets, A.set.metric), { mvt: U.isNum(ex.mvt) ? ex.mvt : 0, m: (ex.bw || 0) / 100 * ((sets.find(s => s.bodyMass > 0) || {}).bodyMass || 0) });
  const known = ex => { const r = A.extra.recentProfile(ex.id, A.set.athleteId, null).lv; return r && r.ok && r.e1rm > 0 ? r.e1rm : NaN; };
  /* a che punto è una valutazione guidata. doing: serie in corso; next: la prossima; pts: carichi già fatti */
  const guide = v => {
    const ex = A.exercise(), sets = mine(v), c = A.live && A.live.cur, set = c && c.vt && c.vt.id === v.id && c.reps.length && !A.live.forceNew ? c : null, pts = T.points(sets, A.set.metric), last = sets[sets.length - 1];
    const doing = !!set && !set.closed && !set.reps.some(r => r.after) && PL.countReps(set, A.ctx()) < (set.goal || 1); let next = null, p = null;
    if (v.k === 'inc') { next = T.next(pts, { ex, metric: A.set.metric, mvt: ex.mvt, step: A.set.step, rm: known(ex), bar: 20 }); if (next.end) next = null; }
    else if (v.k === 'two') { p = T.pair(known(ex), A.set.step); const l = p && pts.length < 2 ? p.find(x => !pts.some(q => Math.abs(q.load - x) < 0.01)) : null; if (l != null) next = { load: l, reps: l === p[0] ? 3 : 2, rest: pts.length ? 180 : 0 }; }
    return { ex, sets, set, pts, last, doing, next, pair: p };
  };
  /* la prossima serie proposta, finché non si sceglie un carico a mano o si tocca «Resta a…»: la imposta il pulsante che dà il via */
  E.next = () => { const v = E.active(); if (!v || (v.k !== 'inc' && v.k !== 'two')) return null; const g = guide(v); return g.doing || !g.next || v.same === g.sets.length || A.set.load !== (g.last ? g.last.load : v.l0) ? null : g.next; };
  E.apply = () => { const n = E.next(); if (!n) return; A.set.load = n.load; A.set.goals[A.set.exerciseId] = n.reps; A.savePref(); A.views.live.syncCtx(); };
  E.panel = () => {
    const el = $('#lTest'), v = E.active(); E.label(); if (!el) return; if (!v) { put(el, ''); return; }
    const K = T.KINDS[v.k]; let txt = '', act = '', stay = '';
    if (v.k === 'inc' || v.k === 'two') {
      const g = guide(v), n = g.next, rest = n && n.rest ? `, dopo ${n.rest / 60} minuti` : '', go = E.next();
      if (g.doing) txt = `${kg(g.set.load)} kg: ripetizione ${g.set.reps.length} di ${g.set.goal}`;
      else if (v.k === 'inc') txt = !n ? `Finito: ${g.pts.length} carichi, l’ultimo a ${U.n(g.pts[g.pts.length - 1].v, 2)} m/s. Il risultato è qui sotto. Se vuoi il massimale misurato, continua a salire.` : n.redo ? `Ripeti ${kg(n.load)} kg${rest}: ${n.why}.` : g.pts.length ? `Carico ${g.pts.length + 1}: ${kg(n.load)} kg × ${n.reps}${rest}${U.isNum(n.v) ? `. Attesi ${U.n(n.v, 2)} m/s` : ''}.` : `Parti da ${kg(n.load)} kg × ${n.reps}, ${n.why}.`;
      else txt = g.pts.length >= 2 ? 'Finito: il risultato è qui sotto.' : n ? (g.pts.length ? `Ora ${kg(n.load)} kg × 2${rest}.` : `Prima ${kg(n.load)} kg × 3, poi ${kg(g.pair[1])} kg × 2: circa 40 e 88% del tuo 1RM.`) : g.pts.length ? 'Ora un carico pesante, che si muova tra 0,40 e 0,55 m/s.' : 'Prima un carico leggero, che si muova oltre 1 m/s, poi uno pesante.';
      if (go && g.last && !n.redo) stay = `<button class="lnk" data-act="vt-same">Resta a ${kg(g.last.load)} kg</button>`;
    } else if (v.k === 'rep') txt = mine(v).length ? 'Per confrontarla rifai la prova con lo stesso carico, la stessa ROM e lo stesso recupero.' : `Scegli il carico, di solito tra il 60 e il 75% dell’1RM, e ripeti alla massima velocità finché ce la fai${A.stopRule() ? `. Attenzione, la serie si chiude da sola: ${A.stopLab()}` : ''}.`;
    else { const sets = mine(v); txt = sets.length ? '' : 'Stesso carico per i due lati, almeno due serie da 3 ripetizioni ciascuno, cominciando dal più debole.'; act = `<div class="seg" role="group" aria-label="Lato">${['L', 'R'].map(s => { const n = sets.filter(x => x.vt.side === s).length; return `<button data-act="vt-side" data-s="${s}" aria-pressed="${v.side === s}">${s === 'L' ? 'Sinistra' : 'Destra'}${n ? `<small>×${n}</small>` : ''}</button>`; }).join('')}</div>`; }
    put(el, `<div class="vt"><div class="vt-h"><span class="tag st info"><i></i>${esc(K.name)}</span>${stay}<button class="lnk" data-act="vt-end">Chiudi</button></div>${txt ? `<p>${esc(txt)}</p>` : ''}${act}</div>`);
  };
  /* risultato di una valutazione: in Live, nel dettaglio di una seduta. prev: la volta prima con lo stesso esercizio */
  const lvCard = (sets, k, ex, id, prev) => {
    const met = metN(), pts = T.points(sets, A.set.metric), v = vars(sets, ex), q = T.quality(v, k), o = prev && prev.v && prev.v.ok ? prev.v : null, dif = (a, b, d) => (o && U.isNum(b) ? `, ${sg(a - b, d)} dal ${U.dateShort(prev.t)}` : '');
    const it = v.ok ? [].concat(v.rm > 0 ? [['1RM stimato' + dif(v.rm, o && o.rm, 1), kg(A.half(v.rm)), pm(v.seR, 0, 'kg')]] : [], [['Aline, le due insieme' + dif(v.A, o && o.A, 0), U.n(v.A, 0), pm(v.seA, 0, 'kg·m/s')], ['L0, la forza' + dif(v.L0, o && o.L0, 1), U.n(v.L0, 1), pm(v.seL, 1, 'kg')], ['v0, la rapidità' + dif(v.v0, o && o.v0, 2), U.n(v.v0, 2), pm(v.seV, 2, 'm/s')]], v.Lp > 0 ? [[`Potenza max a ${A.fmt.kg(Math.round(v.Lp))} kg`, U.int(v.P), 'W']] : []) : [];
    return { html: head(T.KINDS[k].name, `${esc(ex.name)}. ${met} più alta a ogni carico; ±: errore della retta`) + (it.length ? stats(it) : '') + `<div class="chart" id="${id}L"></div>` + say(...q) + `<div style="margin-top:8px">${C.table([{ h: 'Carico kg', num: 1 }, { h: 'Ripetizioni', num: 1 }, { h: met + ' m/s', num: 1 }].concat(v.rm > 0 ? [{ h: '% 1RM', num: 1 }] : []), pts.map(p => [A.fmt.kg(p.load), p.n, U.n(p.v, 2)].concat(v.rm > 0 ? [U.int(p.load / v.rm * 100)] : [])), null, 'tw')}</div><p class="hint">L0: carico a velocità zero. v0: velocità a carico zero. Aline: area sotto la retta, L0 × v0 / 2. Nello squat, tra due sedute, Aline cambia da sola del 3–4%, L0 e v0 del 5–9% (Pérez-Castilla et al., 2022): per seguire i progressi guarda prima Aline.</p>`,
      draw: () => { const el = $('#' + id + 'L'); if (!el) return; if (!v.ok) { el.remove(); return; } const x1 = Math.max(pts[pts.length - 1].load, v.rm > 0 ? v.rm : 0) * 1.05; C.xy(el, { h: 240, hover: 'pt', series: [{ type: 'line', color: ACC, w: 2, pts: [[0, v.v0], [x1, v.fit.at(x1)]] }, { type: 'dots', name: 'Più veloce', color: INK, r: 5, pts: pts.map(p => [p.load, p.v, p]) }], refs: ex.mvt > 0 ? [{ y: ex.mvt, label: '1RM ' + U.n(ex.mvt, 2) }] : [], x: { min: 0, max: x1, label: 'Carico (kg)' }, y: { min: 0, unit: 'm/s' }, tip: p => [{ v: U.n(p[1], 2) + ' m/s' }, { v: A.fmt.kg(p[0]) + ' kg' }], aria: 'Velocità in funzione del carico' }); } };
  };
  const fadeCard = (sets, ex, prev) => {
    const s = sets[sets.length - 1], f = s && T.fade(s, A.set.metric); if (!f) return null; const o = prev && prev.f, d = (a, b) => (o && b != null && a != null ? `, ${sg(a - b, 0) || 0} dal ${U.dateShort(prev.t)}` : ''), lim = L => (f.at[L] == null ? 'oltre ' + f.n : f.at[L]);
    return { html: head('Ripetizioni con calo', `${esc(ex.name)}, ${A.fmt.kg(f.load)} kg. Ripetizioni fatte prima di perdere il 10, il 20 e il 30% di velocità`) + stats([['Prima del 10%', lim(10)], ['Prima del 20%' + d(f.at[20], o && o.at[20]), lim(20)], ['Prima del 30%', lim(30)], ['In tutto' + d(f.n, o && o.n), f.n], ['La più veloce, ' + metN(), U.n(f.best, 2), 'm/s'], ['Perdita finale', U.int(f.worst), '%'], ['Effort index', U.n(f.ei, 1)]].concat(f.mp > 0 ? [['Potenza media', U.int(f.mp), 'W'], ['Lavoro', U.n(f.work, 1), 'kJ']] : [])) + `<p class="hint">Effort index: velocità della prima ripetizione × perdita in %. A parità di esercizio segue la fatica della serie (Rodríguez-Rosell et al., 2018). Il confronto vale solo con lo stesso carico e la stessa ROM.</p>` };
  };
  const sideCard = (sets, ex) => {
    const a = T.sides(sets, A.set.metric); if (!a) return { html: head('Destra e sinistra', esc(ex.name)) + '<p class="small">Serve almeno una serie per lato con lo stesso carico.</p>' }; const weak = J.SIDES[a.strong === 'L' ? 'R' : 'L'], dif = `A ${weak} la velocità è più bassa ${U.del(a.pct, 1)}%`, ser = n => U.many(n, 'serie', 'serie');
    return { html: head('Destra e sinistra', `${esc(ex.name)}, ${A.fmt.kg(a.load)} kg. Ripetizione più veloce di ogni serie, ${metN()}`) + stats([['Sinistra, ' + ser(a.nL), U.n(a.L, 2), 'm/s'], ['Destra, ' + ser(a.nR), U.n(a.R, 2), 'm/s'], ['Differenza', U.n(a.pct, 1), '%']]) + (!a.df ? say('info', 'Serve un’altra serie per lato', dif + '. Con una serie sola non si sa quanto cambia la velocità da una all’altra.') : a.real ? say('info', 'La differenza è reale', `${dif}, IC 95% da ${U.n(a.lo, 1)} a ${U.n(a.hi, 1)}%: più di quanto cambia da sola la velocità dello stesso lato (${U.n(a.cv, 1)}%).`) : say('ok', 'Nessuna differenza certa', `${dif}, ma lo stesso lato da una serie all’altra cambia già ${U.del(a.cv, 1)}%.`)) };
  };
  /* la volta prima: stessa valutazione, stesso atleta ed esercizio (per le ripetizioni anche stesso carico) */
  const before = (v, t, sets, demo) => {
    const ex = A.exercise(v.ex), l = sets.length ? sets[sets.length - 1].load : 0;
    for (const s of A.sessions.filter(s => (s.type || 'vbt') === 'vbt' && s.startedAt < t && A.isDemo(s) === demo).sort((a, b) => b.startedAt - a.startedAt)) {
      const q = (s.sets || []).filter(x => x.vt && x.vt.k === v.k && x.vt.id !== v.id && x.athleteId === v.ath && x.exerciseId === v.ex && x.reps.length); if (!q.length) continue;
      if (v.k === 'rep') { const w = q.filter(x => x.load === l), f = w.length && T.fade(w[w.length - 1], A.set.metric); if (f) return { t: s.startedAt, f }; } else return { t: s.startedAt, v: vars(q, ex) };
    }
    return null;
  };
  const card = (sets, v, id, t, demo) => { const ex = A.exercise(v.ex); return v.k === 'rep' ? fadeCard(sets, ex, before(v, t, sets, demo)) : v.k === 'lr' ? sideCard(sets, ex) : lvCard(sets, v.k, ex, id, before(v, t, sets, demo)); };
  E.result = () => { const el = $('#lTestR'), v = E.active(), sets = v ? mine(v) : []; if (el) show(el, sets.length ? [card(sets, v, 'lT', A.live.startedAt, A.live.source === 'demo')] : []); };
  /* valutazioni in una seduta archiviata */
  E.archived = (el, s) => {
    const by = new Map(); for (const x of s.sets || []) if (x.vt && T.KINDS[x.vt.k] && x.reps.length) { if (!by.has(x.vt.id)) by.set(x.vt.id, []); by.get(x.vt.id).push(x); }
    show(el, [...by].map(([id, sets], i) => card(sets, { id, k: sets[0].vt.k, ath: sets[0].athleteId, ex: sets[0].exerciseId }, 'dT' + i, s.startedAt, A.isDemo(s))));
  };
  /* Profilo: Aline, L0 e v0 di ogni seduta con almeno due carichi distanti, anche fuori dalle valutazioni */
  E.capacity = (el, ex, at, ss, rg) => {
    const Q = []; for (const s of ss) { const p = PL.lvPoints([s], { exerciseId: ex.id, athleteId: at.id, metric: A.set.metric, rom: rg }).filter(q => !(A.set.lvOff || {})[q.sessionId + '|' + q.load]); if (p.length < 2) continue; const v = T.vars(p, { mvt: ex.mvt || 0 }); if (v.ok && v.span >= 0.3) Q.push([s.startedAt, v]); }
    Q.sort((a, b) => a[0] - b[0]); el.classList.toggle('hide', Q.length < 2); if (Q.length < 2) { el.innerHTML = ''; return; }
    const M = [['Aline', 'Area sotto la retta: forza e rapidità insieme', v => v.A, 0, 'kg·m/s'], ['L0', 'Carico a velocità zero: la forza', v => v.L0, 1, 'kg'], ['v0', 'Velocità a carico zero: la rapidità', v => v.v0, 2, 'm/s']];
    el.innerHTML = head('Capacità massime nel tempo', `Dalla retta carico-velocità delle ${Q.length} sedute con carichi abbastanza distanti`) + `<div class="rgrid jg">${M.map(([n, p, f, d, u], i) => `<div>${head(n, p)}<div class="chart" id="pCap${i}" style="min-height:200px"></div><p class="read">${esc(A.jumpViz.say(Q.map(r => [r[0], f(r[1])]), { d, unit: u }))}</p></div>`).join('')}</div>`;
    M.forEach(([n, , f, d, u], i) => A.jumpViz.time($('#pCap' + i), Q.map(r => [r[0], f(r[1])]), { name: n, d, unit: u, h: 200 }));
  };

  /* ---------- scelta della valutazione ---------- */
  E.choose = () => {
    if (A.encMode === 'jump') { A.toast('L’encoder sta misurando i salti'); return; } const v = E.active();
    A.sheet(`<h3>Valutazione</h3><p>${esc(A.athlete().name)}, ${esc(A.exercise().name)}. Le serie fatte da qui in poi entrano nella valutazione, e il risultato resta nello storico.</p><div class="list">${Object.entries(T.KINDS).map(([k, q]) => `<button class="li" data-k="${k}"><div><div class="t1">${esc(q.name)}</div><div class="t2">${esc(q.what)}</div></div><div class="r">${v && v.k === k ? 'In corso' : 'Inizia'}</div></button>`).join('')}</div>
      <p class="hint">Vale per tutte: riscaldati, spingi ogni ripetizione alla massima velocità, stessa ROM e stessa attrezzatura ogni volta.</p><div class="foot">${v ? '<button class="b warnb" data-k="">Chiudi la valutazione</button>' : ''}<button class="b" data-x="0">Annulla</button></div>`, el => {
      el.onclick = e => { const b = e.target.closest('[data-k],[data-x]'); if (!b) return; el.onclick = null; A.closeSheet(); if (!b.dataset.x) E.begin(b.dataset.k); };
    });
  };
  /* le ripetizioni previste cambiano durante la valutazione; alla fine tornano quelle di prima. Nelle ripetizioni con calo sono libere */
  E.close = () => { const v = A.set.vt; if (!v) return; if (v.goal != null) A.set.goals[v.ex] = v.goal; A.set.vt = null; A.savePref(); };
  E.begin = k => {
    const o = E.active(); if (k && o && o.k === k) return; E.close();
    if (k) { const ex = A.set.exerciseId; A.set.vt = { k, id: U.uid(), ath: A.set.athleteId, ex, at: Date.now(), side: 'L', goal: k === 'lr' ? null : A.goal(ex), l0: A.set.load }; if (k === 'rep') A.set.goals[ex] = 0; }
    A.savePref(); A.views.live.syncCtx(); A.views.live.refresh(); if (k) scrollTo(0, 0);
  };

  /* corsa della spinta: due misure con il metro, oppure il valore */
  E.askHpo = (test, id) => {
    const at = A.ath.find(a => a.id === id) || A.athlete(), k = test === 'CMJ' ? 'hpoC' : 'hpo', v = at[k];
    A.sheet(`<h3>Corsa della spinta, ${esc(TS[test].name)}</h3><p>${esc(at.name)}: di quanto sale l’anca dalla partenza alla punta dei piedi. Misura da terra due altezze dello stesso punto, il grande trocantere (l’osso che sporge a lato dell’anca).</p>
      <div class="form" style="grid-template-columns:1fr 1fr"><label class="fld"><span>In punta di piedi, gambe distese (cm)</span><input id="hpA" inputmode="decimal"></label><label class="fld"><span>${test === 'CMJ' ? 'Nel punto più basso del piegamento (cm)' : 'Alla partenza, ginocchia a 90° (cm)'}</span><input id="hpB" inputmode="decimal"></label></div>
      <div class="form" style="grid-template-columns:1fr"><label class="fld"><span>Corsa della spinta (cm)</span><input id="hpC" inputmode="decimal" value="${v > 0 ? A.fmt.kg(v) : ''}" placeholder="di solito tra 25 e 50"></label></div>
      <p class="hint">Parti sempre dalla stessa altezza, per esempio sfiorando un elastico o una panca. Con l’encoder alla cintura la corsa si misura da sola a ogni salto.</p>
      <div class="foot"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
      const a = $('#hpA'), b = $('#hpB'), c = $('#hpC'), up = () => { const x = U.parseNum(a.value) - U.parseNum(b.value); if (x > 0) c.value = A.fmt.kg(Math.round(x * 10) / 10); }; a.oninput = b.oninput = up;
      el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      el.querySelector('[data-x="1"]').onclick = () => { const x = U.parseNum(c.value); if (!(x >= 15 && x <= 70)) { A.toast('Corsa della spinta: da 15 a 70 cm'); return; } at[k] = x; A.save(); A.touch(); A.closeSheet(); if (A.route === 'jump') E.live(); else A.views[A.route].show(); };
    });
  };

  if (A.set.vt && !cfg()) E.close(); /* rimasta aperta da ieri */
  Object.assign(A.act, {
    vt: () => E.choose(), 'vt-end': () => E.begin(''), 'vt-side': b => { const v = E.active(); if (v) { v.side = b.dataset.s; A.savePref(); E.panel(); } },
    'vt-same': () => { const v = E.active(); if (v) { v.same = mine(v).length; A.savePref(); E.panel(); A.views.live.actions(); } },
    jrun: () => E.arm(), jstop: () => { E.clear(); E.run(); }, jbeat: () => E.beat(!E.beating), hpo: b => E.askHpo(b.dataset.t, b.dataset.ath), eath: b => A.views.more.editAth(b.dataset.ath)
  });
  E.SRC = [
    ['Altezza dal volo e posizione all’atterraggio: Gonçalves et al., 2024.', '10.7717/peerj.17704'], ['Salita sulle punte dalle misure del piede: Wade et al., 2020.', '10.1111/sms.13556'],
    ['RSI nel drop jump da più altezze: Markwick et al., 2015.', '10.1123/ijspp.2014-0265'], ['Test 10/5: Stratford et al., 2020.', '10.3390/biomechanics1010001'], ['RSI dai rimbalzi, affidabilità: Comyns et al., 2019.', '10.1123/ijspp.2018-0829'], ['CMJ con rimbalzo: Xu et al., 2024, J Strength Cond Res 38:e150.', ''],
    ['Cinque balzi nei giovani: Lloyd et al., 2009.', '10.1080/02640410903311572'], ['Rigidità da volo e contatto: Dalleau et al., 2004.', '10.1055/s-2003-45252'],
    ['Asimmetria e variabilità della gamba: Exell et al., 2012.', '10.1080/02640414.2011.647047'], ['Asimmetria tra test e sedute: Bishop et al., 2019.', '10.3390/sports7030058'],
    ['Forza-velocità dai salti: Samozino et al., 2008.', '10.1016/j.jbiomech.2008.07.028'], ['Affidabilità del profilo forza-velocità: Lindberg et al., 2021.', '10.1371/journal.pone.0245791'],
    ['Test incrementale nello squat: Sánchez-Medina et al., 2017.', '10.1055/s-0043-102933'], ['L0, v0 e Aline nello squat: Pérez-Castilla et al., 2022.', '10.1177/19417381211064603'], ['Due carichi nello squat: Chen et al., 2024.', '10.5114/jhk/193975'], ['Effort index: Rodríguez-Rosell et al., 2018.', '10.1519/JSC.0000000000002629'],
    ['Nello squat la potenza dal bilanciere è circa il 19% più alta di quella del centro di massa: Lake et al., 2011, atti ISBS 29:895–898.', '']
  ];
  E.refs = () => src(E.SRC);
})();
