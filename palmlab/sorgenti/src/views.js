/* PalmLab · viste Profilo, Storico, Altro. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, S = PL.S, J = PL.J, C = PL.C, DB = PL.DB;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = U.esc, opts = A.opts;
  const DAY = 86400000;
  const isVbt = s => (s.type || 'vbt') === 'vbt';
  const since = (p) => p === 'all' ? 0 : Date.now() - (+p) * DAY;
  const segHtml = (id, items, cur) => `<div class="seg" id="${id}">${items.map(([k, n]) => `<button data-k="${k}" aria-pressed="${String(k) === String(cur)}">${esc(n)}</button>`).join('')}</div>`;
  const bindSeg = (id, fn) => { const el = $('#' + id); if (el) el.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#' + id + ' button').forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b.dataset.k); }; };
  const statsHtml = it => `<div class="stats">${it.map(([l, v, u]) => `<div><b>${v}<small>${u || ''}</small></b><span>${esc(l)}</span></div>`).join('')}</div>`;
  /* asse del tempo con un po' di margine ai lati */
  const tdom = pts => { if (!pts.length) return { time: 1 }; const xs = pts.map(p => p[0]), a = S.min(xs), b = S.max(xs), pad = Math.max((b - a) * 0.06, 2 * DAY); return { time: 1, min: a - pad, max: b + pad }; };
  const waiting = (el, t) => { el.innerHTML = `<h2>${t}</h2><p class="muted">Carico lo storico…</p>`; };
  /* modifiche a una seduta archiviata: se il salvataggio non riesce si avvisa */
  const keep = async s => { try { A.addSession(await DB.saveSession(s)); return true; } catch (e) { A.toast('Modifica non salvata: ' + (e && e.name === 'QuotaExceededError' ? 'spazio finito sul dispositivo' : e && e.message || e), 5000); return false; } };
  /* una gamba alla volta: quanto differiscono, in breve */
  const legTxt = js => { const a = J.asym(js); return a ? `${a.strong === 'R' ? 'dx' : 'sx'} +${U.n(a.pct, 0)}%` : js.length ? 'solo ' + (js[0].side === 'R' ? 'dx' : 'sx') : ''; };
  const mainLoadOf = sets => { const c = new Map(); for (const s of sets) c.set(s.load, (c.get(s.load) || 0) + s.reps.length); let best = null, n = -1; for (const [l, k] of c) if (k > n || (k === n && l > best)) { best = l; n = k; } return best; };

  /* ===================================================================== PROFILO */
  const P = A.views.profile = { el: null };
  P.show = () => { P.render(); };
  P.render = () => { const el = P.el = $('#v-profile'); if (!A.loaded) { waiting(el, 'Profilo'); return; } A.hold(el, () => P.draw(el)); };
  P.draw = el => {
    const ex = A.exercise(), at = A.athlete(), met = A.set.metric;
    const open = !!$('#pPts.open');
    const key = at.id + '|' + ex.id;
    A.set.lvOff = A.set.lvOff || {}; A.set.lvMan = A.set.lvMan || {};
    const vbtS = A.vbtOf(at.id);
    let src = vbtS, scope = '';
    if (A.set.pPeriod === 'last') {
      /* l'ultima seduta con almeno due carichi; se non c'è, l'ultima con un carico solo */
      const nl = s => new Set((s.sets || []).filter(x => x.exerciseId === ex.id && x.athleteId === at.id && x.load > 0 && x.reps.length).map(x => x.load)).size;
      const cand = vbtS.filter(s => nl(s) >= 1).sort((a, b) => (nl(b) >= 2) - (nl(a) >= 2) || b.startedAt - a.startedAt);
      src = cand.slice(0, 1); scope = cand.length ? 'sessione del ' + U.date(cand[0].startedAt) : 'nessuna sessione con questo esercizio';
    } else { const t0 = since(A.set.pPeriod); src = vbtS.filter(s => s.startedAt >= t0); scope = A.set.pPeriod === 'all' ? 'tutte le sessioni' : 'ultimi ' + A.set.pPeriod + ' giorni'; }
    const past = A.set.pPeriod === 'last' && src[0]; if (A.live) src = src.concat([A.liveSess()]);
    /* ROM: una alla volta, ± 25 mm. Di partenza quella attorno a cui ci sono più serie; accanto le cinque classi più usate */
    const romS = A.extra.kit.setsOf(src, ex.id, at.id), roms = A.extra.roms(romS), romM = A.extra.mainRom(romS), romC = roms.some(q => q.c === (A.set.romSel || {})[ex.id]) ? A.set.romSel[ex.id] : null, rg = romC != null ? A.extra.romClass(romC) : romM, romB = roms.filter(q => q.c === romC).concat([...roms].sort((a, b) => b.n - a.n)).filter((q, i, a) => a.indexOf(q) === i && (q.c === romC || q.c !== romM.r)).slice(0, 5).sort((a, b) => b.c - a.c);
    const pts = PL.lvPoints(src, { exerciseId: ex.id, athleteId: at.id, metric: met, rom: rg }).concat((A.set.lvMan[key] || []).map(p => Object.assign({ manual: 1 }, p)))
      .map(p => { const k = p.manual ? 'm|' + p.load + '|' + p.v : p.sessionId + '|' + p.load; return Object.assign({}, p, { k, off: !!A.set.lvOff[k] }); });
    const lv = PL.lvProfile(pts, ex.mvt);
    const prev = past ? A.extra.before(past) : null, est = A.extra.estimate(ex, at.id, src, prev, pts, rg), rm = est.best;
    const one = !lv.ok && !!rm && !!ex.eq, eqm = ex.eq && PL.EQ[ex.eq][met] && met === 'mv' ? 'MV' : 'MPV';
    const title = rm ? `1RM ${rm.key === 'min' ? 'almeno' : 'stimato'} ${A.fmt.kg(A.half(rm.kg))} kg` : !U.isNum(ex.mvt) && !ex.eq ? 'Profilo carico-velocità' : !pts.length ? 'Nessun dato' : 'Servono almeno due carichi';
    const sim = vbtS.length && A.isDemo(vbtS[0]);
    el.innerHTML = `<h2>${esc(title)}${rm && rm.key !== 'min' && U.isNum(rm.se) ? ` <small>± ${U.int(rm.se)}</small>` : ''}</h2>
      <p class="muted" style="margin:-6px 0 10px">${esc(ex.name)}, ${esc(at.name)}, ${esc(scope)}${sim ? ', dati simulati' : ''}${rg ? ', ROM ' + rg.r + ' mm' : ''}.${lv.ok && U.isNum(ex.mvt) ? ` MVT ${U.n(ex.mvt, 2)} m/s, ${lv.n} punti.` : ''}</p>
      <div class="ctx sel">
        <label class="fld"><span>Atleta</span><select id="pAth">${opts(A.ath, at.id)}</select></label>
        <label class="fld"><span>Esercizio</span><select id="pEx">${opts(A.ex, ex.id)}</select></label>
        <div class="fld wide"><span>Periodo</span>${segHtml('pPer', [['last', 'Ultima'], ['30', '30 g'], ['90', '90 g'], ['all', 'Tutto']], A.set.pPeriod)}</div>
        ${roms.length > 1 ? `<div class="fld wide"><span>ROM (mm)</span>${segHtml('pRomS', [['', 'Abituale ' + romM.r]].concat(romB.map(q => [q.c, String(q.c)])), romC || '')}</div>` : ''}
        <div class="fld"><span>Velocità</span>${segHtml('pMet', [['mv', 'MV'], ['mpv', 'MPV']], met)}</div>
      </div>
      <div class="blk"><div class="blk-h"><div><h3>Carico e velocità</h3><p>${one ? 'Con un carico solo: l’equazione generale dell’esercizio, riportata sul tuo 1RM stimato. Con un secondo carico compare la tua retta.' : 'Per ogni carico la ripetizione più veloce; retta dei minimi quadrati con banda di previsione al 95%.'} ${U.isNum(ex.mvt) ? '' : 'Imposta la MVT dell’esercizio in Altro per stimare l’1RM.'}</p></div><button class="lnk" data-act="tbl">${open ? 'Nascondi dati' : 'Dati'}</button></div><div class="chart" id="pLV"></div><div class="tbl${open ? ' open' : ''}" id="pPts"></div></div>
      <div class="blk hide" id="pNow"></div>
      <div class="blk hide" id="pROM"></div>
      <div class="two"><div class="blk" id="pRM"></div><div class="blk hide" id="pRMt"></div></div>
      <div class="two"><div class="blk" id="p1RM"></div><div id="pStats"></div></div>
      <div class="blk" id="pPow"></div>
      <div class="two"><div class="blk" id="pTargets"></div><div class="blk" id="pHist"></div></div>
      <div class="blk hide" id="pCap"></div>
      <div class="blk"><div class="blk-h"><div><h3>Aggiungi un punto</h3><p>Per esempio da un test fatto con un altro strumento</p></div></div>
        <div class="form" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));align-items:end"><label class="fld"><span>Carico (kg)</span><input id="pAddL" inputmode="decimal"></label><label class="fld"><span>Velocità (m/s)</span><input id="pAddV" inputmode="decimal"></label><button class="b" id="pAdd">Aggiungi</button></div></div>`;
    $('#pAth').onchange = e => { A.set.athleteId = e.target.value; A.savePref(); P.render(); };
    $('#pEx').onchange = e => { A.set.exerciseId = e.target.value; A.savePref(); P.render(); };
    bindSeg('pPer', k => { A.set.pPeriod = k; A.savePref(); P.render(); });
    bindSeg('pRomS', k => { A.set.romSel = A.set.romSel || {}; if (k) A.set.romSel[ex.id] = +k; else delete A.set.romSel[ex.id]; A.savePref(); P.render(); });
    bindSeg('pMet', k => { A.set.metric = k; A.save(); P.render(); });
    $('#pAdd').onclick = () => { const l = U.parseNum($('#pAddL').value), v = U.parseNum($('#pAddV').value); if (!(l > 0 && v > 0 && v < 3)) { A.toast('Scrivi carico in kg e velocità in m/s'); return; } (A.set.lvMan[key] = A.set.lvMan[key] || []).push({ load: l, v, t: Date.now() }); A.save(); P.render(); };
    /* grafico */
    const series = [], notes = [], refs = [];
    const xs = pts.map(p => p.load), xlo = S.min(xs);
    let xmax = Math.max(S.max(xs) || 1, 1) * 1.08;
    if (lv.ok) {
      const x1 = Math.max(xmax, U.isNum(lv.e1rm) ? lv.e1rm * 1.05 : 0), x0 = Math.max(0, xlo * 0.85);
      xmax = x1;
      const band = []; for (let k = 0; k <= 40; k++) { const x = x0 + (x1 - x0) * k / 40, b = lv.fit.band(x); if (b) band.push([x, b[0], b[1]]); }
      if (band.length) series.push({ band, color: 'var(--acc)', op: 0.12 });
      series.push({ type: 'line', name: 'Retta', color: 'var(--acc)', pts: [[x0, lv.fit.at(x0)], [x1, lv.fit.at(x1)]] });
      if (U.isNum(ex.mvt)) { refs.push({ y: ex.mvt, label: 'MVT ' + U.n(ex.mvt, 2) }); if (lv.e1rm > 0) notes.push({ x: lv.e1rm, y: ex.mvt, text: (rm && rm.key === 'day' && !rm.up ? '1RM ' : 'dalla velocità ') + A.fmt.kg(Math.round(lv.e1rm * 2) / 2) + ' kg', color: 'var(--acc)' }); }
    }
    /* con tanti punti i segni si rimpiccioliscono; l'ultima seduta risalta sulle altre: si vede se sta sopra o sotto la retta */
    const top = pts.reduce((m, p) => !p.manual && !p.off && (!m || p.t > m.t) ? p : m, null), isTop = p => !top || p.manual || p.sessionId === top.sessionId, many = pts.some(p => !isTop(p)), rd = pts.length > 60 ? 3.4 : pts.length > 25 ? 4.4 : 5.5, dots = (f, color, r) => ({ type: 'dots', name: met === 'mpv' ? 'MPV' : 'MV', color, r, pts: pts.filter(f).map(p => [p.load, p.v, p]) });
    if (many) series.push(dots(p => !isTop(p), 'var(--ink3)', rd)); series.push(dots(isTop, 'var(--ink)', many ? Math.max(4.6, rd) : rd));
    /* con un carico solo la retta individuale non c'è: si mostra l'equazione generale riportata sull'1RM stimato */
    let legend = many ? [{ name: 'Ultima seduta', color: 'var(--ink)', type: 'dot' }, { name: 'Sedute prima', color: 'var(--ink3)', type: 'dot' }] : null, xmin = Math.max(0, Math.floor(xlo * 0.8 / 10) * 10);
    if (one) {
      xmin = Math.max(0, Math.floor(Math.min(xlo, rm.kg * 0.4) / 10) * 10); xmax = Math.max(xmax, rm.kg * 1.05);
      const gen = []; for (let p = 100; p >= 30; p -= 2) { const v = PL.eqVel(ex.eq, met, p); if (U.isNum(v) && rm.kg * p / 100 >= xmin) gen.push([rm.kg * p / 100, v]); }
      series.unshift({ type: 'line', name: 'Equazione generale (' + eqm + ')', color: 'var(--acc)', dash: '6 4', pts: gen });
      notes.push({ x: rm.kg, y: gen[0][1], text: '1RM ' + A.fmt.kg(A.half(rm.kg)) + ' kg', color: 'var(--acc)' });
      legend = [{ name: (met === 'mpv' ? 'MPV' : 'MV') + ' misurata', color: 'var(--ink)', type: 'dot' }, { name: 'Equazione generale (' + eqm + ')', color: 'var(--acc)', type: 'line' }];
    }
    const block = () => A.extra.rmBlock($('#p1RM'), est, { ex, rg, live: false, mass: at.mass, note: 'Le stime dalla velocità tendono a superare il massimale vero, in media del 3,7%, con un errore standard del 9,8% (meta-analisi, Greig et al., 2023).' });
    if (pts.length) C.xy($('#pLV'), { h: 300, series, refs, notes, legend, hover: 'pt', x: { min: xmin, max: xmax, label: 'Carico (kg)' }, y: { min: 0 }, aria: 'Profilo carico-velocità', tip: (p) => [{ v: U.n(p[1], 2) + ' m/s', l: (met === 'mpv' ? 'MPV' : 'MV') + ' a ' + A.fmt.kg(p[0]) + ' kg' }, { v: p[2] && p[2].manual ? 'inserito a mano' : p[2] ? U.date(p[2].t) : '', l: p[2] && p[2].off ? 'escluso' : '' }].concat(lv.ok ? [{ v: U.n(p[1] - lv.fit.at(p[0]), 3), l: 'scarto dalla retta' }] : []) });
    else $('#pLV').innerHTML = `<div class="empty"><p class="t" style="font-size:30px">Nessun dato</p><p>Esegui serie a carichi diversi (per esempio 3 rip. a 40, 60, 80% del massimale) oppure scegli un periodo più ampio.</p></div>`;
    const table = () => { $('#pPts').innerHTML = C.table([{ h: 'kg', num: 1 }, { h: 'm/s', num: 1 }, { h: 'Data' }, { act: 1 }], pts.map(p => [A.fmt.kg(p.load), U.n(p.v, 3), p.manual ? 'a mano' : U.date(p.t), { html: `<button class="x" data-pk="${esc(p.k)}">${p.off ? 'includi' : 'escludi'}</button>${p.manual ? ` <button class="x" data-pdel="${esc(p.k)}">elimina</button>` : ''}` }]), pts.map(p => p.off)); };
    /* la tabella si scrive solo quando la si apre: con anni di sedute sono centinaia di righe */
    if (open) table(); else $('#pPts')._fill = table;
    $('#pPts').onclick = e => {
      const b = e.target.closest('[data-pk]'), d = e.target.closest('[data-pdel]');
      if (b) { const k = b.dataset.pk; if (A.set.lvOff[k]) delete A.set.lvOff[k]; else A.set.lvOff[k] = 1; A.save(); P.render(); }
      if (d) { const k = d.dataset.pdel; A.set.lvMan[key] = (A.set.lvMan[key] || []).filter(p => 'm|' + p.load + '|' + p.v !== k); delete A.set.lvOff[k]; A.save(); P.render(); }
    };
    const cells = lv.ok ? [
      ['Velocità a carico zero (v₀)', U.n(lv.v0, 2), 'm/s'], ['Carico a velocità zero (L₀)', U.int(lv.l0), 'kg'],
      ['Pendenza ogni 10 kg', U.n(lv.slope * 10, 3), 'm/s'], ['Errore della retta (SEE)', U.isNum(lv.fit.see) ? U.n(lv.fit.see, 3) : '–', 'm/s']] : [];
    if (rm) { const rel = A.extra.rmRel(rm.kg, ex, at.mass); cells.push(['Errore standard dell’1RM', U.isNum(rm.se) ? '± ' + U.int(rm.se) : '–', 'kg'], ['1RM / peso corporeo', U.isNum(rel) ? U.n(rel, 2) : '–', '']); }
    /* velocità attesa a ogni percentuale: dalla retta individuale, altrimenti dall'equazione generale */
    const mine = rm && PL.lvGood(lv), vel = mine ? l => lv.fit.at(l) : rm && ex.eq ? (l, p) => PL.eqVel(ex.eq, met, p) : lv.ok ? l => lv.fit.at(l) : null;
    const targets = () => { if (!rm || !vel) { $('#pTargets').innerHTML = ''; return; }
      const rows = []; for (let p = 40; p <= 100; p += 5) { const l = rm.kg * p / 100; rows.push([p + '%', A.fmt.kg(A.half(l)), U.n(vel(l, p), 2)]); }
      $('#pTargets').innerHTML = `<div class="blk-h"><div><h3>Velocità bersaglio</h3><p>${mine ? 'Dal tuo profilo' : ex.eq ? 'Dall’equazione generale, finché non hai un profilo tuo' : 'Dalla tua retta'}: carico e velocità attesa per ogni percentuale</p></div></div>${C.table([{ h: '% 1RM' }, { h: 'Carico kg', num: 1 }, { h: (mine || !ex.eq ? (met === 'mpv' ? 'MPV' : 'MV') : eqm) + ' m/s', num: 1 }], rows)}`;
    };
    /* andamento dell'1RM, una stima per seduta */
    /* se c'è già il grafico di 1RM, 4RM, 6RM, 8RM e 10RM nel tempo questo sarebbe un doppione: resta in Storico */
    const history = () => {
    const twin = !$('#pRMt').classList.contains('hide'), hist = twin ? [] : A.extra.rmTrend(ex.id, at.id, vbtS, rg); $('#pHist').classList.toggle('hide', twin);
    if (twin) $('#pHist').innerHTML = ''; else if (hist.length >= 2) {
      $('#pHist').innerHTML = `<div class="blk-h"><div><h3>1RM stimato nel tempo</h3><p>Una stima per ogni seduta, in kg${rg ? ', a ' + rg.r + ' mm di ROM' : ''}</p></div></div><div class="chart" id="pHC"></div>`;
      A.extra.rmChart($('#pHC'), hist, tdom(hist));
    } else $('#pHist').innerHTML = U.isNum(ex.mvt) || ex.eq ? `<div class="blk-h"><div><h3>1RM stimato nel tempo</h3><p>Compare dalla seconda seduta.</p></div></div>` : '';
    };
    const rmO = { ex, at, src, all: vbtS, est, rg };
    A.stage('p-', [['now', () => A.extra.nowThen($('#pNow'), ex, at, A.live ? vbtS.concat([A.liveSess()]) : vbtS, rg, met)], ['rom', () => A.extra.romBox($('#pROM'), ex, at, src, prev, rg && rg.r)], ['rms', () => A.extra.rmsProfile(rmO)], ['time', () => A.extra.rmsTime(rmO)],
      ['est', () => { block(); $('#pStats').innerHTML = cells.length ? statsHtml(cells) : ''; }], ['pow', () => A.extra.profile(lv, pts, ex, at)], ['vel', targets], ['hist', history], ['cap', () => A.evalv.capacity($('#pCap'), ex, at, vbtS, rg)]], 'profile');
  };

  /* ===================================================================== STORICO */
  const H = A.views.history = { el: null, open: null, selSet: 0, n: 0, y: 0 };
  H.show = () => { H.render(); };
  /* chiude il dettaglio e torna all'elenco, dove si era */
  H.shut = () => { H.open = null; H.cv = null; H.el.onclick = null; H.render(); A.flush(); window.scrollTo(0, H.y); };
  H.render = () => { const el = H.el = $('#v-history'); if (!A.loaded) { waiting(el, 'Storico'); return; } if (H.open) { H.detail(); return; } A.hold(el, () => H.draw(el)); };
  H.draw = el => {
    const at = A.athlete(), type = A.set.hType, due = M.due();
    const t0 = since(A.set.period);
    const pool = A.sessions.filter(s => s.startedAt >= t0 && (type === 'vbt' ? isVbt(s) && (s.sets || []).some(x => x.athleteId === at.id) : s.type === 'jump' && s.athleteId === at.id)).sort((a, b) => b.startedAt - a.startedAt);
    const all = A.sessions.filter(s => isVbt(s) ? (s.sets || []).some(x => x.athleteId === at.id) : s.athleteId === at.id), nJ = all.filter(s => !isVbt(s)).length, nT = {}; for (const s of pool) if (!isVbt(s)) for (const k of new Set(s.jumps.filter(j => !j.excl).map(j => j.test))) nT[k] = (nT[k] || 0) + 1;
    /* il test che si guarda qui è separato da quello che si registra in Salti. Se nel periodo non ha salti si mostra quello che ne ha di più, senza cambiare la scelta */
    const top = nT.CMJ ? 'CMJ' : Object.keys(nT).sort((a, b) => nT[b] - nT[a])[0]; H.tk = J.TESTS[A.set.hTest] ? A.set.hTest : A.set.jump.test; if (type !== 'vbt' && top && !nT[H.tk]) H.tk = top;
    el.innerHTML = `<h2>Storico</h2>
      <div class="ctx sel">
        <label class="fld"><span>Atleta</span><select id="hAth">${opts(A.ath, at.id)}</select></label>
        <div class="fld"><span>Tipo</span>${segHtml('hType', [['vbt', 'Ripetizioni ' + (all.length - nJ)], ['jump', 'Salti ' + nJ]], type)}</div>
        <div class="fld wide"><span>Periodo</span>${segHtml('hPer', [['30', '30 g'], ['90', '90 g'], ['365', '1 anno'], ['all', 'Tutto']], A.set.period)}</div>
        ${type === 'vbt' ? `<label class="fld"><span>Esercizio</span><select id="hEx">${opts(A.ex, A.set.exerciseId)}</select></label>` : `<label class="fld"><span>Test</span><select id="hTest">${Object.entries(J.TESTS).map(([k, t]) => `<option value="${k}"${k === H.tk ? ' selected' : ''}>${esc(t.name)}${nT[k] ? ` (${nT[k]})` : ''}</option>`).join('')}</select></label>`}
      </div>
      ${due ? `<div class="note-line"><span>${due === 1 ? 'Una seduta non è' : due + ' sedute non sono'} ancora in un backup: ${due === 1 ? 'esiste' : 'esistono'} solo su questo dispositivo.</span><button class="lnk" data-act="bak">Fai il backup</button><button class="lnk" data-act="bak-later">Più tardi</button></div>` : ''}
      <div id="hTrend"></div>
      <div class="blk"><div class="blk-h"><div><h3>Sessioni</h3><p>${pool.length ? pool.length + ' nel periodo' : 'Nessuna sessione nel periodo'}</p></div></div><div class="list" id="hList"></div><button class="b hide" id="hMore" style="margin-top:14px">Mostra altre</button></div>`;
    const redo = () => { H.n = 0; A.savePref(); H.render(); };
    $('#hAth').onchange = e => { A.set.athleteId = e.target.value; redo(); };
    bindSeg('hType', k => { A.set.hType = k; redo(); });
    bindSeg('hPer', k => { A.set.period = k; redo(); });
    if ($('#hEx')) $('#hEx').onchange = e => { A.set.exerciseId = e.target.value; A.savePref(); H.render(); };
    if ($('#hTest')) $('#hTest').onchange = e => { A.set.hTest = e.target.value; A.savePref(); H.render(); };
    /* i dati simulati restano nell'elenco, dove si possono eliminare, ma non entrano nei grafici insieme a quelli veri */
    const real = pool.filter(s => !A.isDemo(s)), use = real.length ? real : pool;
    const parts = type === 'vbt' ? H.vbtTrend(use, at) : H.jumpTrend(use, at);
    const row = s => {
      const right = (big, small, g = '') => `<div class="r">${g}<div class="rt"><b>${big}</b><small>${esc(small)}</small></div></div>`;
      if (isVbt(s)) {
        const sets = s.sets.filter(x => x.athleteId === at.id), reps = sets.reduce((a, x) => a + x.reps.length, 0);
        const exs = [...new Set(sets.map(x => A.names.ex(x.exerciseId)))].join(', ');
        /* il carico più alto dell'esercizio scelto, con la sua velocità migliore; se quel giorno non c'era, il più alto della seduta con il suo nome */
        const full = sets.filter(x => x.reps.length), own = full.filter(x => x.exerciseId === A.set.exerciseId), w = (own.length ? own : full).reduce((a, x) => !a || x.load > a.load ? x : a, null), v = w && S.max(own.filter(x => x.load === w.load).map(x => PL.setSummary(x, { metric: A.set.metric }).best).filter(U.isNum));
        return `<button class="li" data-open="${esc(s.id)}"><div><div class="t1">${U.date(s.startedAt)}, ${U.time(s.startedAt)}</div><div class="t2">${esc(exs)}: ${sets.length} serie, ${U.many(reps, 'ripetizione', 'ripetizioni')}${s.source === 'fighttech' ? ', da FightTech' : s.source === 'demo' ? ', simulata' : ''}</div></div>${w ? right(A.fmt.kg(w.load) + ' kg', !own.length ? A.names.ex(w.exerciseId) : U.isNum(v) ? U.n(v, 2) + ' m/s' : '') : ''}</button>`;
      }
      /* un test alla volta: mettere insieme SJ e CMJ farebbe sembrare un progresso il passaggio da uno all'altro */
      const ts = [...new Set(s.jumps.map(j => j.test))], tk = ts.includes(H.tk) ? H.tk : ts[0], Q = J.TESTS[tk] || {}, js = s.jumps.filter(j => j.test === tk && (Q.rb || !j.excl)), sm = J.summary(js), m = J.main(tk), mv = sm.n && m !== 'h' ? J.val(sm, m, 'best') : NaN, tests = [...new Set(s.jumps.map(j => J.TESTS[j.test].name))].join(', ');
      return `<button class="li" data-open="${esc(s.id)}"><div><div class="t1">${U.date(s.startedAt)}, ${U.time(s.startedAt)}</div><div class="t2">${esc(tests)}: ${U.many(s.jumps.length, 'salto', 'salti')}${s.source === 'demo' ? ', simulata' : s.source === 'fighttech' ? ', da FightTech' : ''}</div></div>${tk ? right(!sm.n ? '–' : U.isNum(mv) ? (m === 'p' ? U.n(mv, 1) + ' W/kg' : 'RSI ' + U.n(mv, 2)) : U.n(sm.best * 100, 1) + ' cm', tk !== H.tk && ts.length > 1 ? Q.name : Q.side ? legTxt(js) : U.isNum(mv) ? (U.isNum(sm.tcMean) ? U.int(sm.tcMean * 1000) + ' ms' : '') : U.isNum(sm.rsiMean) ? 'RSI ' + U.n(sm.rsiMean, 2) : sm.n > 1 ? 'media ' + U.n(sm.mean * 100, 1) : '', C.spark((U.isNum(mv) && m === 'rsi' ? (Q.rb ? sm.runs.flatMap(r => r.ok) : js).map(j => j.rsi) : J.counted(js).map(j => j.h * 100)).filter(U.isNum), 72)) : ''}</button>`;
    };
    /* l'elenco si allunga da solo mentre lo si scorre */
    const list = $('#hList'), more = $('#hMore'), first = Math.max(30, H.n); H.n = 0;
    const add = k => { list.insertAdjacentHTML('beforeend', pool.slice(H.n, H.n + k).map(row).join('')); H.n = Math.min(pool.length, H.n + k); more.classList.toggle('hide', H.n >= pool.length); };
    more.onclick = () => add(40); if (H.io) H.io.disconnect();
    A.stage('h-', (parts || []).concat([['list', () => { add(first); H.io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && H.n < pool.length) add(40); }, { rootMargin: '500px' }); H.io.observe(more); }]]).map(([k, f]) => [k, () => { if (!H.open) f(); }]), 'history');
    list.onclick = e => { const b = e.target.closest('[data-open]'); if (b) { H.y = window.scrollY; H.open = b.dataset.open; H.selSet = 0; H.render(); window.scrollTo(0, 0); } };
  };
  /* con tante sedute una barra ciascuna non si legge: il volume si somma per settimana o per mese, compresi i periodi vuoti */
  const buckets = rows => {
    if (rows.length <= 30) return { per: 'per seduta', list: rows.map(r => ({ x: U.dateShort(r.s.startedAt), name: U.date(r.s.startedAt), rows: [r] })) };
    const a = rows[0].s.startedAt, b = rows[rows.length - 1].s.startedAt, wk = (b - a) / DAY <= 31 * 7, m = new Map();
    const start = t => { const d = new Date(t); return wk ? new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getDay() + 6) % 7) : new Date(d.getFullYear(), d.getMonth(), 1); };
    for (let d = start(a); d <= b; d = wk ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7) : new Date(d.getFullYear(), d.getMonth() + 1, 1)) m.set(+d, []);
    for (const r of rows) m.get(+start(r.s.startedAt)).push(r);
    const mes = t => C.MES[new Date(t).getMonth()], full = t => mes(t) + ' ' + new Date(t).getFullYear();
    return { per: wk ? 'per settimana' : 'per mese', list: [...m].map(([t, q]) => ({ x: wk ? U.dateShort(t) : new Date(t).getMonth() ? mes(t) : String(new Date(t).getFullYear()), name: wk ? 'settimana del ' + U.date(t) : full(t), rows: q })) };
  };
  H.vbtTrend = (pool, at) => {
    const ex = A.exercise(), met = A.set.metric, el = $('#hTrend');
    const rows = pool.map(s => ({ s, sets: s.sets.filter(x => x.athleteId === at.id && x.exerciseId === ex.id && x.reps.length) })).filter(r => r.sets.length).sort((a, b) => a.s.startedAt - b.s.startedAt);
    if (!rows.length) { el.innerHTML = `<div class="empty"><p class="t" style="font-size:32px">Nessuna serie di ${esc(ex.name)}</p><p>Cambia esercizio o periodo, oppure importa lo storico di FightTech da Altro › Dati.</p></div>`; return; }
    const ml = mainLoadOf(rows.flatMap(r => r.sets));
    const rmG = A.extra.mainRom(rows.flatMap(r => r.sets)), vAt = rows.map(r => { const v = S.max(r.sets.filter(x => x.load === ml && PL.inRom(x, rmG)).map(x => PL.setSummary(x, { metric: met }).best).filter(U.isNum)); return [r.s.startedAt, v]; }).filter(p => U.isNum(p[1]));
    const rom = rows.map(r => [r.s.startedAt, S.median(r.sets.flatMap(x => PL.validReps(x, false)).map(x => x.rom).filter(U.isNum))]).filter(p => U.isNum(p[1]));
    const vb = buckets(rows), inR = p => !rmG || (p[1] >= rmG.a && p[1] < rmG.b), nIn = rom.filter(inR).length;
    el.innerHTML = `<div class="blk"><div class="blk-h"><div><h3>Velocità migliore a ${A.fmt.kg(ml)} kg</h3><p>${met === 'mpv' ? 'MPV' : 'MV'}. Il carico più usato nel periodo${rmG ? `, ROM da ${rmG.a} a ${rmG.b - 1} mm` : ''}: la velocità si confronta solo a parità di carico e di corsa. Linea: andamento; fascia: ± errore tipico</p></div></div><div class="chart" id="hT1"></div><p class="read">${esc(A.jumpViz.say(vAt, { d: 2, unit: 'm/s' }))}</p></div>
      <div class="blk hide" id="hRMb"><div class="blk-h"><div><h3>1RM stimato per seduta</h3><p>In kg${rmG ? ', a ' + rmG.r + ' mm di ROM, la più usata nel periodo' : ''}: dalle ripetizioni fatte e di riserva; dove non bastano, dalla velocità</p></div></div><div class="chart" id="hRM"></div></div>
      <div class="two"><div class="blk"><div class="blk-h"><div><h3>ROM mediana per seduta</h3><p>Corsa del bilanciere: se cambia, cambiano anche velocità e carichi.${rmG && rom.length ? ` Fascia azzurra: quella abituale, ${nIn === rom.length ? (nIn === 1 ? 'dove sta la seduta' : 'dove stanno tutte le ' + nIn + ' sedute') : nIn + (nIn === 1 ? ' seduta su ' : ' sedute su ') + rom.length}` : ''}</p></div></div><div class="chart" id="hT2"></div></div>
      <div class="blk"><div class="blk-h"><div><h3>Volume e perdita di velocità</h3><p>Barre: kg × ripetizioni ${vb.per}. Nel riquadro anche la VL media delle serie</p></div></div><div class="chart" id="hT3"></div></div></div>
      <div class="two"><div class="blk" id="hZones"></div><div class="blk" id="hBoard"></div></div>`;
    if (vAt.length) A.jumpViz.time($('#hT1'), vAt, { name: (met === 'mpv' ? 'MPV' : 'MV') + ' migliore', d: 2, unit: 'm/s', h: 240 });
    else $('#hT1').innerHTML = '<p class="small">Nessuna seduta a questo carico.</p>';
    return [['rm', () => { const T = A.extra.rmTrend(ex.id, at.id, rows.map(r => r.s), rmG); if (T.length < 2) return; $('#hRMb').classList.remove('hide'); A.extra.rmChart($('#hRM'), T, tdom(T)); }],
    /* punti e basta: con due profondità diverse una linea di andamento passerebbe in mezzo, dove non c'è nessuna seduta */
    ['rom', () => { if (rom.length) C.xy($('#hT2'), { h: 200, zones: rmG ? [{ lo: rmG.a, hi: rmG.b, color: 'var(--acc)', op: 0.16 }] : [], series: [[p => !inR(p), 'var(--ink3)'], [inR, 'var(--ink)']].map(([f, color]) => ({ type: 'dots', name: 'ROM mediana', color, r: rom.length > 60 ? 3 : 4, pts: rom.filter(f) })), x: tdom(rom), y: { min: Math.min(...rom.map(p => p[1]), rmG ? rmG.a : 1e9) - 15, max: Math.max(...rom.map(p => p[1]), rmG ? rmG.b : 0) + 15, unit: 'mm' }, tipX: x => { const p = rom.find(q => q[0] === x); return [{ v: U.int(p[1]) + ' mm', l: inR(p) ? 'corsa abituale' : 'altra corsa' }]; }, aria: 'ROM mediana di ogni seduta' }); }],
    ['vol', () => C.bars($('#hT3'), { h: 200, groups: [{ label: '', bars: vb.list.map(q => { const sets = q.rows.flatMap(r => r.sets), v = sets.reduce((a, x) => a + x.load * x.reps.length, 0), vl = S.mean(sets.map(x => PL.setSummary(x, { metric: met }).vl).filter(U.isNum)) * 100; return { v, x: q.x, fill: 'var(--ink)', tip: [{ v: U.int(v) + ' kg', l: q.name }, { v: U.isNum(vl) ? U.n(vl, 0) + '%' : '–', l: 'VL media delle serie' }].concat(q.rows.length > 1 ? [{ v: q.rows.length + ' sedute' }] : []) }; }) }], y: { fmt: v => v >= 10000 ? U.n(v / 1000, 0) + 'k' : U.int(v) }, aria: 'Volume ' + vb.per })], ['zone', () => A.extra.zones(rows)], ['board', () => A.extra.board()]];
  };
  H.jumpTrend = (pool, at) => {
    const test = H.tk, el = $('#hTrend');
    if (!pool.some(s => s.jumps.some(j => j.test === test))) {
      const any = A.sessions.filter(s => s.type === 'jump' && s.athleteId === at.id).length;
      el.innerHTML = !any ? A.jumpNone(at) : `<div class="empty"><p class="t" style="font-size:32px">Nessun salto in questo periodo</p><p>In archivio ce ne sono ${any === 1 ? 'da una seduta' : 'da ' + any + ' sedute'}, più vecchie.</p><button class="b pri" id="hAllJ">Mostra tutto lo storico</button></div>`;
      if ($('#hAllJ')) $('#hAllJ').onclick = () => { A.set.period = 'all'; A.savePref(); H.render(); }; return;
    }
    el.innerHTML = `<div class="blk" id="hJMain"></div><div class="blk hide" id="hJM"></div><div class="blk">${A.jumpViz.how()}</div>`;
    if (!A.jumpViz.main($('#hJMain'), pool, test)) $('#hJMain').remove(); return [['jt', () => A.jumpViz.trend($('#hJM'), pool, test, at.id)]];
  };
  /* ---------- dettaglio della sessione ---------- */
  H.detail = () => {
    const el = H.el, s = A.sessions.find(x => x.id === H.open);
    if (!s || (isVbt(s) && !s.sets.length)) { H.open = null; H.render(); return; }
    const head = `<button class="lnk" data-hback="1">← Storico</button><h2>${U.date(s.startedAt)}, ${U.time(s.startedAt)}</h2>`;
    el.onclick = H.detailClick;
    if (!isVbt(s)) { H.jumpDetail(s, head); return; }
    const met = A.set.metric, sets = s.sets, sel = H.selOf(s), open = !el.querySelector('#dTbl') || !!el.querySelector('#dTbl.open');
    const sum = sets.map(x => PL.setSummary(x, { metric: met, exclPartial: A.set.exclPartial })), rmOf = A.extra.setRMs(s);
    const rmEx = [...new Map(sets.filter(x => x.reps.length).map(x => [x.exerciseId + '|' + x.athleteId, x])).values()].map(x => { const e = A.extra.oneRM(s, x.exerciseId, x.athleteId); return [x, e.best, e.rg]; }).filter(q => q[1] && q[1].good), manyA = new Set(sets.map(x => x.athleteId)).size > 1;
    /* recupero tra le serie: solo dove ci sono gli orari delle ripetizioni (non nelle sedute di FightTech) */
    const rests = sets.some(x => U.isNum(PL.restBefore(sets, x)));
    el.innerHTML = `${head}<p class="muted" style="margin:-6px 0 8px">${esc([...new Set(sets.map(x => A.names.ath(x.athleteId)))].join(', '))}${s.source === 'fighttech' ? ', importata da FightTech (senza curve)' : s.source === 'demo' ? ', dati simulati' : ''}</p>
      ${s.fixed ? `<div class="note-line"><span>Corretta a mano il ${U.date(s.fixed)}</span><button class="lnk" data-unfix="1">Ripristina com’era registrata</button></div>` : ''}
      ${rmEx.length ? statsHtml(rmEx.map(([x, b, g]) => ['1RM stimato, ' + A.names.ex(x.exerciseId) + (g ? ', ROM ' + g.r + ' mm' : '') + (manyA ? ', ' + A.names.ath(x.athleteId) : ''), A.fmt.kg(A.half(b.kg)), 'kg' + (U.isNum(b.se) ? ' ± ' + U.int(b.se) : '')])) : ''}
      <div class="blk hide" id="dTest"></div>
      <div class="blk"><div class="blk-h"><div><h3>Ogni ripetizione, serie per serie</h3><p>Una striscia per ripetizione; colore secondo la perdita di velocità</p></div><button class="lnk" data-act="tbl">${open ? 'Nascondi dati' : 'Dati'}</button></div><div class="seg g3" id="dMet" style="margin-bottom:10px">${A.extra.METRICS.map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === (H.met || 'mv')}">${n}</button>`).join('')}</div><div class="chart" id="dB"></div>
        <div class="tbl${open ? ' open' : ''}" id="dTbl">${C.table([{ h: 'Serie' }, { h: 'Esercizio' }, { h: 'kg', num: 1 }, { h: 'Rip.', num: 1 }].concat(rests ? [{ h: 'Recupero', num: 1 }] : [], [{ h: 'Migliore', num: 1 }, { h: 'VL', num: 1 }, { h: '1RM kg', num: 1 }, { h: '% 1RM', num: 1 }, { h: 'Media', num: 1 }, { h: 'ROM mm', num: 1 }, { h: 'Pot. W', num: 1 }, { act: 1 }]), sets.map((x, i) => { const sm = sum[i], b = rmOf(x); return [x.n, A.names.ex(x.exerciseId), A.fmt.kg(x.load), sm.nv + '/' + sm.n].concat(rests ? [U.dur(PL.restBefore(sets, x))] : [], [U.n(sm.best, 2), sm.vl != null ? Math.round(sm.vl * 100) + '%' : '–', b ? U.int(b.kg) : '–', b ? Math.round(A.extra.relSet(x, b.kg) * 100) + '%' : '–', U.n(sm.mean, 2), U.int(sm.romMed), sm.mp > 0 ? U.int(sm.mp) : '–', { html: `<button class="x" data-es="${i}" aria-label="Modifica la serie ${x.n}">modifica</button>` }]); }))}</div></div>
      <div class="blk"><div class="blk-h"><div><h3 id="dSetT"></h3><p id="dSetP"></p></div></div>
        <div class="seg wrap" id="dSets" style="margin-bottom:12px">${sets.map((x, i) => `<button data-k="${i}" aria-pressed="${x === sel}" aria-label="Serie ${x.n}">${x.n}</button>`).join('')}</div>
        <div class="row" style="margin-bottom:14px"><button class="b sm" data-editset="1" id="dEd"></button><button class="b sm" data-addset="1">Aggiungi serie</button></div>
        <div class="two"><div><div class="chart" id="dCur" style="min-height:210px"></div></div><div><div class="chart" id="dTempo"></div></div></div>
        <div class="hide" id="dDrop"></div><div id="dReps" style="margin-top:12px"></div>
      </div>
      <div class="actions"><button class="b warnb" data-hdel="1">Elimina</button><button class="b" data-hcsv="1">Esporta CSV</button></div>`;
    bindSeg('dMet', k => { H.met = k; H.reps(s); });
    bindSeg('dSets', k => { H.selSet = +k; H.setPart(s); });
    A.evalv.archived($('#dTest'), s); H.reps(s); H.setPart(s);
    /* le curve si leggono dall'archivio adesso, e restano finché la seduta è aperta */
    if (!H.cv || H.cv.id !== s.id) { const cv = H.cv = { id: s.id }; DB.curves(s.id).catch(() => null).then(c => { cv.c = c; if (H.cv === cv && H.open === s.id && A.route === 'history') H.curves(s); }); }
  };
  H.selOf = s => s.sets[Math.min(H.selSet, s.sets.length - 1)];
  H.reps = s => {
    const met = A.set.metric, mk = H.met || 'mv', md = A.extra.METRICS.find(q => q[0] === mk);
    const groups = s.sets.map(x => { const vl = PL.liveVL(x, { metric: met, exclPartial: A.set.exclPartial }); return { label: 'S' + x.n + ' ' + A.fmt.kg(x.load) + ' kg' + (x.rpe ? ' RPE ' + x.rpe : ''), short: 'S' + x.n + ' ' + A.fmt.kg(x.load), tiny: 'S' + x.n, bars: x.reps.map(r => { const st = A.statusOf(vl[r.i]), val = A.extra.repVal(r, x, mk); return { v: val, x: r.i, fill: r.excl ? 'var(--ink3)' : A.statusFill(st), hollow: r.partial || r.excl, tip: PL.unseen(r) ? [{ v: 'non misurata', l: 'serie ' + x.n + ', rip. ' + r.i }, { v: 'aggiunta a mano' }] : [{ v: U.n(val, md[3]) + ' ' + md[2], l: md[1] + ', serie ' + x.n + ', rip. ' + r.i }, { v: vl[r.i] == null ? 'esclusa' : 'VL ' + Math.round(vl[r.i] * 100) + '%' }, { v: U.n(r[met], 2) + ' m/s', l: met === 'mpv' ? 'MPV' : 'MV' }] }; }) }; });
    C.bars($('#dB'), { h: 240, groups, xlab: false, aria: md[1] + ' per ripetizione in tutte le serie' });
  };
  H.setPart = s => {
    const sel = H.selOf(s), rest = PL.restBefore(s.sets, sel), plus = sel.goal ? PL.trueReps(sel, { exclPartial: A.set.exclPartial }).slice(sel.goal) : [];
    $('#dSetT').textContent = `Serie ${sel.n} nel dettaglio`; $('#dEd').textContent = 'Modifica serie ' + sel.n;
    $('#dSetP').textContent = `${A.names.ex(sel.exerciseId)}, ${A.fmt.kg(sel.load)} kg${sel.goal ? `, ${sel.goal} ripetizioni previste` : ''}${U.isNum(rest) ? ', dopo un recupero di ' + U.dur(rest) : ''}${sel.closed ? '. Chiusura automatica: ' + A.stopWhy(sel.closed) : ''}`;
    H.curves(s); A.extra.rmsSet($('#dDrop'), sel);
    if (sel.reps.some(r => U.isNum(r.tEcc))) C.seg($('#dTempo'), { rows: sel.reps.filter(r => !r.man).map(r => ({ label: String(r.i), parts: [{ v: r.tEcc, color: 'var(--s2)', name: 'eccentrica' }, { v: r.pause, color: 'var(--ink3)', name: 'pausa' }, { v: r.dur, color: 'var(--acc)', name: 'concentrica' }] })), legend: [{ name: 'Eccentrica', color: 'var(--s2)' }, { name: 'Pausa', color: 'var(--ink3)' }, { name: 'Concentrica', color: 'var(--acc)' }], aria: 'Tempi di ogni ripetizione' });
    else { $('#dTempo')._plDraw = null; $('#dTempo').innerHTML = '<p class="small">Tempi eccentrici non disponibili.</p>'; }
    $('#dReps').innerHTML = C.table([{ h: 'Rip' }, { h: 'MV', num: 1 }, { h: 'MPV', num: 1 }, { h: 'PV', num: 1 }, { h: 'TTPV s', num: 1 }, { h: 'ROM mm', num: 1 }, { h: 'Ecc. s', num: 1 }, { h: 'Pausa s', num: 1 }, { h: 'Pot. W', num: 1 }, { act: 1 }], sel.reps.map(r => { const p = PL.repPower(r, sel); return [r.i + (r.man ? ' a mano' : r.hole ? ' dati persi' : r.partial ? ' parz.' : r.after || plus.includes(r) ? ' extra' : ''), U.n(r.mv, 2), U.n(r.mpv, 2), U.n(r.pv, 2), U.n(r.ttpv, 2), U.int(r.rom), U.isNum(r.tEcc) ? U.n(r.tEcc, 2) : '–', U.isNum(r.pause) ? U.n(r.pause, 2) : '–', p.mp > 0 ? U.int(p.mp) : '–', PL.unseen(r) ? '' : { html: `<button class="x" data-rx="${r.i}" aria-label="${r.excl ? 'Includi' : 'Escludi'} la ripetizione ${r.i}">${r.excl ? 'includi' : 'escludi'}</button>` }]; }), sel.reps.map(r => r.excl));
  };
  H.curves = s => {
    const el = $('#dCur'), sel = H.selOf(s), c = H.cv && H.cv.id === s.id ? H.cv.c : undefined; if (!el) return;
    const m = new Map((c && c[sel.id] || []).map(q => [q[0], q])), cr = sel.reps.filter(r => m.has(r.i) && !r.excl);
    if (cr.length) C.xy(el, { h: 210, series: cr.map((r, i) => { const q = m.get(r.i); return { type: 'line', name: 'Rip. ' + r.i, color: A.ordinal(i, cr.length), w: 1.8, pts: A.curvePts({ dur: r.dur, curve: { o: q[1], v: q[2] } }) }; }), x: { min: 0, max: 100, fmt: v => v + '%', unit: 'della concentrica' }, y: { min: 0 }, aria: 'Curve di velocità' });
    else { el._plDraw = null; el.innerHTML = c === undefined ? '' : '<p class="small">Curve non disponibili per questa serie.</p>'; }
  };
  H.jumpDetail = (s, head) => {
    const el = H.el, tests = [...new Set(s.jumps.map(j => j.test))], one = tests.includes(H.tk) ? H.tk : tests[0], at = A.ath.find(a => a.id === s.athleteId) || {}, of = t => s.jumps.filter(j => j.test === t);
    /* più test nella stessa seduta: in cima il valore che conta di ognuno; poi i numeri, i risultati e i grafici di quello scelto */
    const main = (js, t, n) => { const sm = J.summary(js), m = J.main(t), v = sm.n && m !== 'h' ? J.val(sm, m, 'best') : NaN; return U.isNum(v) ? [`${J.TESTS[t].name}, ${m === 'p' ? 'potenza' : 'RSI'}`, U.n(v, J.MET[m].d), J.MET[m].unit] : [n, sm.n ? U.n(sm.best * 100, 1) : '–', 'cm']; };
    const top = tests.length < 2 ? '' : statsHtml(tests.flatMap(t => J.TESTS[t].side ? ['L', 'R'].map(d => [d, of(t).filter(j => j.side === d)]).filter(x => x[1].length).map(([d, js]) => main(js, t, `${J.TESTS[t].name}, ${J.SIDES[d]}`)) : [main(of(t), t, J.TESTS[t].name + ' migliore')]));
    el.innerHTML = `${head}<p class="muted" style="margin:-6px 0 8px">${esc(A.names.ath(s.athleteId))}${s.source === 'demo' ? ', dati simulati' : s.source === 'fighttech' ? ', importata da FightTech' : ''}</p>
      ${top}${tests.length > 1 ? `<div class="seg wrap" id="djT" style="margin:4px 0 12px">${tests.map(t => `<button data-k="${t}" aria-pressed="${t === one}">${esc(J.TESTS[t].name)}</button>`).join('')}</div>` : ''}<div class="blk hide" id="djE"></div><div id="djS"></div><div class="blk hide" id="djM"></div>
      <div class="blk">${A.jumpTable(s.jumps, i => `data-jx="${i}"`)}</div>
      <div class="actions"><button class="b warnb" data-hdel="1">Elimina</button><button class="b" data-hcsv="1">Esporta CSV</button></div>`;
    const part = k => { const js = of(k), sm = J.summary(js), it = sm.n ? A.evalv.stats(js, sm, A.jumpViz.usual(s, k), k, at.mass) : []; $('#djS').innerHTML = it.length ? A.statGrid(it) : ''; A.evalv.past($('#djE'), s, k); A.jumpViz.session($('#djM'), s, [k], 'djX'); };
    part(one); bindSeg('djT', k => { A.set.hTest = H.tk = k; A.savePref(); part(k); });
  };
  H.remove = async s => { try { await DB.delSession(s.id); } catch (e) { A.toast('Non riesco a eliminarla: ' + (e && e.message || e), 5000); return; } A.sessions = A.sessions.filter(x => x !== s); A.touch(); H.shut(); A.toast('Sessione eliminata'); };
  H.detailClick = async (e) => {
    const s = A.sessions.find(x => x.id === H.open), on = q => e.target.closest('[data-' + q + ']'); if (!s) return;
    if (on('hback')) { H.shut(); return; }
    if (on('rx')) { const r = H.selOf(s).reps.find(q => q.i === +on('rx').dataset.rx); r.excl = !r.excl; if (!(await keep(s))) { r.excl = !r.excl; A.touch(s); } H.detail(); return; }
    if (on('jx')) { const back = A.flipX(s.jumps[+on('jx').dataset.jx]); if (!(await keep(s))) { back(); A.touch(s); } H.detail(); return; }
    if (on('hcsv')) { const csv = isVbt(s) ? PL.exportVbtCSV([s], A.names) : PL.exportJumpCSV([s], A.names); PL.download('palmlab-' + U.dayKey(s.startedAt) + (isVbt(s) ? '-ripetizioni' : '-salti') + '.csv', csv, 'text/csv'); return; }
    if (on('hdel')) { if (await A.ask('Eliminare la sessione?', 'La sessione del ' + U.date(s.startedAt) + ' verrà cancellata da questo dispositivo. Non si può annullare.', 'Elimina', true)) await H.remove(s); return; }
    if (on('editset')) { H.fixSheet(s, H.selOf(s)); return; }
    if (on('es')) { H.fixSheet(s, s.sets[+on('es').dataset.es]); return; }
    if (on('addset')) { H.addSheet(s); return; }
    if (on('unfix')) H.unfix(s);
  };

  /* ===================================================================== ALTRO */
  const M = A.views.more = { el: null };
  M.show = () => M.render();
  M.render = () => {
    const el = M.el = $('#v-more'), s = A.set;
    const fontState = PL.Font.name ? PL.Font.name + ' (caricato su questo dispositivo)' : M.localJF ? 'Juventus Fans, installato sul dispositivo' : 'Teko, di serie (simile, licenza OFL)';
    el.innerHTML = `<h2>Altro</h2>
      <div class="sect"><h3>Atleti</h3><div class="list">${A.ath.map(a => `<button class="li" data-ath="${esc(a.id)}"><div><div class="t1">${esc(a.name)}</div><div class="t2">${(a.mass ? 'massa corporea ' + A.fmt.kg(a.mass) + ' kg' : 'massa corporea da impostare') + (a.toe > 0 ? ', salita sulle punte ' + A.fmt.kg(a.toe) + ' cm' : '')}</div></div><div class="r">Modifica</div></button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="b" data-ath="new">Aggiungi atleta</button></div></div>
      <div class="sect"><h3>Esercizi</h3><p class="hint" style="margin-top:0">MVT: velocità media all’1RM, usata per stimare il massimale e il cedimento nella serie; se conosci la tua, scrivila qui. Per la trap bar: 0,25 m/s (Janicijevic et al., 2024) ed equazione ottenuta con le maniglie alte. Massa del sistema per forza e potenza: carico + la percentuale indicata del peso corporeo.</p>
        <div class="list cols" style="margin-top:12px">${A.ex.map(e => `<button class="li" data-exed="${esc(e.id)}"><div><div class="t1">${esc(e.name)}</div><div class="t2">${[U.isNum(e.mvt) ? 'MVT ' + U.n(e.mvt, 2) + ' m/s' : 'senza MVT', e.vstop > 0 ? 'chiusura sotto ' + U.n(e.vstop, 2) + ' m/s' : '', e.bw ? e.bw + '% del peso corporeo' : '', e.dir === 'in' ? 'cavo che rientra' : e.dir === 'auto' ? 'verso automatico' : ''].filter(Boolean).join(', ')}</div></div><div class="r">Modifica</div></button>`).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="b" data-exed="new">Aggiungi esercizio</button></div></div>
      <div class="sect"><h3>Suoni di inizio e fine serie</h3>${segHtml('mCall', Object.entries(A.CALLS).map(([k, q]) => [k, q.name]), s.call)}<div id="mCalls"></div></div>
      <div class="sect"><h3>Avvisi e voce</h3><div class="form">
        <label class="fld"><span>Attenzione oltre VL (%)</span><input data-s="vlWarn" inputmode="decimal" value="${num(s.vlWarn)}"></label>
        <label class="fld"><span>Stop oltre VL (%)</span><input data-s="vlStop" inputmode="decimal" value="${num(s.vlStop)}"></label>
        <div class="fld"><span>Velocità di riferimento</span>${segHtml('mMet', [['mv', 'MV'], ['mpv', 'MPV']], s.metric)}</div>
        <label class="fld"><span>Voce dopo ogni ripetizione</span><select data-s="voice">${[['off', 'Spenta'], ['mv', 'Velocità («zero virgola 47»)'], ['cm', 'Velocità breve, in cm/s («47»)'], ['mvvl', 'Velocità e perdita'], ['alert', 'Solo avvisi']].map(([k, n]) => `<option value="${k}"${s.voice === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="fld"><span>Fascia bersaglio: da (m/s)</span><input data-s="target.lo" inputmode="decimal" value="${num(s.target.lo)}"></label>
        <label class="fld"><span>a (m/s)</span><input data-s="target.hi" inputmode="decimal" value="${num(s.target.hi)}"></label>
      </div><div class="row" style="gap:22px"><label class="row"><input type="checkbox" data-s="target.on"${s.target.on ? ' checked' : ''}> Usa la fascia bersaglio</label><label class="row"><input type="checkbox" data-s="vib"${s.vib ? ' checked' : ''}> Vibrazione</label><label class="row"><input type="checkbox" data-s="beep"${s.beep ? ' checked' : ''}> Segnale acustico</label></div></div>
      <div class="sect"><h3>Riconoscimento delle ripetizioni</h3><div class="form">
        <label class="fld"><span>ROM minima (mm)</span><input data-s="minRom" inputmode="decimal" value="${num(s.minRom)}"></label>
        <label class="fld"><span>Velocità di picco minima (m/s)</span><input data-s="minPv" inputmode="decimal" value="${num(s.minPv)}"></label>
        <label class="fld"><span>Pausa che apre una nuova serie (s)</span><input data-s="setGap" inputmode="decimal" value="${num(s.setGap)}"></label>
        <label class="fld"><span>Parziale sotto il (% della ROM mediana)</span><input data-s="partialPct" inputmode="decimal" value="${num(s.partialPct)}"></label>
        <label class="fld"><span>Filtro della velocità (Hz)</span><input data-s="fc" inputmode="decimal" value="${num(s.fc)}"></label>
        <label class="fld"><span>Passo del carico (kg)</span><input data-s="step" inputmode="decimal" value="${num(s.step)}"></label>
      </div><label class="row"><input type="checkbox" data-s="exclPartial"${s.exclPartial ? ' checked' : ''}> Escludi le ripetizioni parziali da VL e profilo</label>
      <p class="hint">La pausa vale per le serie partite da sole: quelle iniziate con «Inizia serie» restano aperte fino all’inizio della prossima. Le ripetizioni parziali non contano tra quelle previste${s.exclPartial ? '' : ' solo se le escludi qui sopra'}.</p>
      <p class="hint">La velocità istantanea si calcola dalla posizione (derivata, filtro di Hampel, Butterworth a fase zero): il canale di velocità del sensore è lisciato e in ritardo di circa 50 ms e sottostima i picchi. MV = ROM / durata della concentrica; MPV fino a quando l’accelerazione scende sotto −g (Sánchez-Medina et al., 2010).</p></div>
      <div class="sect"><h3>Salti e readiness</h3><div class="form">
        <label class="fld"><span>Salita sulle punte, da sommare al volo (cm)</span><input data-s="jump.off" inputmode="decimal" value="${num(s.jump.off)}"></label>
        <label class="fld"><span>Sedute per la fascia di riferimento</span><input data-s="jump.baseN" inputmode="decimal" value="${num(s.jump.baseN)}"></label>
        <label class="fld"><span>Ampiezza fascia (× DS)</span><input data-s="jump.swcK" inputmode="decimal" value="${num(s.jump.swcK)}"></label>
      </div><p class="hint">Altezza di salto = altezza di volo (g·t²/8) + salita sulle punte. Le barre misurano solo il volo; FightTech somma 6 cm fissi, e PalmLab fa lo stesso. Se cambi il valore si ricalcola tutto lo storico; con 0 vedi solo il volo. L’RSI usa sempre il volo.</p><p class="hint">La salita vera dipende dal piede e in media supera i 6 cm: in Altro › Atleti puoi misurare quella di ognuno, e per lui vale al posto di questa.</p></div>
      <div class="sect"><h3>Aspetto</h3><div class="sel"><div class="fld"><span>Tema</span>${segHtml('mTheme', [['auto', 'Automatico'], ['light', 'Chiaro'], ['dark', 'Scuro']], s.theme)}</div>${window.PalmSize && PalmSize.on ? `<div class="fld"><span id="mSizeL">Grandezza sul telefono</span>${segHtml('mSize', [[1, '100%'], [1.2, '120%'], [1.4, '140%']], s.size || PalmSize.def)}</div>` : ''}</div>${window.PalmSize && PalmSize.on ? '<p class="hint" id="mSizeH"></p>' : ''}
        <p class="d" style="font-size:22px;margin:12px 0 2px">Carattere: ${esc(fontState)}</p>
        <p class="hint">Juventus Fans è il carattere proprietario della Juventus: non posso pubblicarlo nel sito. Carica il file .ttf o .otf che hai sul telefono: resta salvato solo su questo dispositivo e sostituisce Teko in tutta l’app, grafici compresi.</p>
        <div class="row" style="margin-top:10px"><label class="b">Carica carattere<input type="file" id="mFont" accept=".ttf,.otf,.woff,.woff2,font/*" hidden></label>${PL.Font.name ? '<button class="b" id="mFontX">Torna a Teko</button>' : ''}</div></div>
      <div class="sect"><h3>Dati</h3><p class="hint" style="margin-top:0">Tutto resta su questo dispositivo, nel browser. Fai un backup ogni tanto: cancellando i dati del sito in Chrome si perde lo storico.</p><p class="d" style="font-size:20px;margin:8px 0 12px" id="mSafe"></p>
        <div class="row"><button class="b" id="mCsv">Ripetizioni in CSV</button><button class="b" id="mCsvJ">Salti in CSV</button><button class="b" id="mBak">Backup completo</button><label class="b">Ripristina backup<input type="file" id="mRes" accept=".json,application/json" hidden></label><label class="b pri">Importa da FightTech<input type="file" id="mFT" accept=".xlsx" hidden></label></div>
        <p class="hint">Importa da FightTech: il file .xlsx esportato dall’app, dell’encoder o dei salti; PalmLab capisce da solo quale. Le ripetizioni arrivano con velocità, ROM, tempi eccentrici e potenze, senza curve; i salti con tempo di volo e altezza.</p>
        <div class="row" style="margin-top:14px"><button class="b warnb" id="mWipe">Elimina tutti i dati</button></div></div>
      <div class="sect"><h3>Bluetooth</h3>
        <p class="d" style="font-size:20px;margin:0">Encoder: ${A.enc.state === 'on' ? esc(A.enc.name) : 'non collegato'}. Barre: ${A.mat.state === 'on' ? esc(A.mat.name) + (A.mat.tx ? ' (UART)' : ' (servizi: ' + A.mat.chars.length + ')') : 'non collegate'}${s.matMap ? ', formato appreso' : ''}.</p>${A.mat.state === 'on' && A.mat.chars.length ? `<p class="small">${A.mat.chars.map(c => esc(c.uuid.slice(4, 8) + ' ' + c.props.join('/'))).join(', ')}</p>` : ''}
        <p class="hint">Encoder VBT01: servizio Nordic UART, comandi 0x20 (batteria), 0x30 (avvio), 0x31 (arresto); pacchetti 0x33 con 20 coppie posizione/velocità a 100 Hz. Il protocollo è stato ricavato da un registro Bluetooth dell’app FightTech dalla comunità (progetto open source danho96/vbt) e verificato su un sensore $ENCODE. Barre GT01 (VBTJUMP): stesso servizio; 0x11 allo stacco con il contatto, 0x10 all’atterraggio con volo e contatto, a 16 bit, in ms.</p>
        <details style="margin-top:10px"><summary class="d" style="font-size:20px;cursor:pointer">Registro dei pacchetti</summary><div class="row" style="margin:10px 0"><button class="b sm" id="mLogX">Esporta registro</button><button class="b sm" data-act="mat-probe">Cerca il comando di avvio delle barre</button><button class="b sm" data-act="mat-rec">Leggi una registrazione di FightTech</button>${s.matMap ? '<button class="b sm" id="mMapX">Dimentica il formato delle barre</button>' : ''}${s.matStart || s.matRec ? '<button class="b sm" id="mStX">Dimentica i comandi di avvio</button>' : ''}</div><div class="log" id="mLog"></div>
          <div class="form" style="align-items:end"><label class="fld"><span>Servizio Bluetooth aggiuntivo (UUID)</span><input id="mUuid" value="${esc(s.btExtra || '')}" placeholder="0000ffe0-0000-1000-8000-00805f9b34fb"></label><button class="b sm" id="mUuidGo">Salva</button></div>
          <div class="form" style="align-items:end;margin-top:10px"><label class="fld"><span>Invia alle barre (esadecimale)</span><input id="mHex" placeholder="20"></label><button class="b sm" id="mHexGo">Invia</button></div></details></div>
      <div class="sect"><h3>Informazioni</h3><p class="hint" style="margin-top:0">PalmLab ${A.VERSION}. Funziona in Chrome su Android e computer; su iPhone Web Bluetooth non è disponibile. 1RM stimato: retta carico-velocità letta alla MVT, oppure pendenza individuale sul carico di oggi, oppure equazione generale: ${Object.values(PL.EQ).map(q => q.lab + ' (' + q.src + ')').join(', ')}; con l’RPE, ripetizioni eseguite e di riserva; dal calo di velocità nella serie, ripetizioni fino al cedimento (spiegato in Profilo). Ripetizioni massime e % 1RM: Nuzzo et al., 2024. Altre fonti: zone di velocità (Mann); RSI (Flanagan e Comyns, 2008); potenza nei salti continui (Bosco et al., 1983); rigidità verticale (Dalleau et al., 2004); potenza di picco dal CMJ (Sayers et al., 1999).</p><details style="margin-top:10px"><summary class="d" style="font-size:20px;cursor:pointer">Fonti delle valutazioni</summary>${A.evalv.refs()}</details>${A.errs.length ? `<details style="margin-top:10px"><summary class="d" style="font-size:20px;cursor:pointer">Errori recenti (${A.errs.length})</summary><p class="hint">Se qualcosa non funziona, lo screenshot di queste righe dice dove. Restano solo su questo dispositivo.</p><div class="log" style="white-space:pre-wrap;margin:8px 0">${A.errs.slice().reverse().map(e => esc(`${U.date(e.t)} ${U.time(e.t)}  v${e.v}${e.n > 1 ? ' ×' + e.n : ''}  ${e.m}`)).join('\n')}</div><button class="b sm" id="mErrX">Cancella</button></details>` : ''}</div>`;
    $$('[data-s]', el).forEach(inp => inp.addEventListener('change', () => M.setVal(inp)));
    bindSeg('mMet', k => { s.metric = k; A.save(); });
    bindSeg('mCall', k => { s.call = k; A.savePref(); A.brew(true); M.calls(); }); M.calls();
    bindSeg('mTheme', k => { s.theme = k; A.savePref(); A.applyTheme(); });
    /* la pagina cambia altezza: il comando resta sotto il dito */
    bindSeg('mSize', k => { s.size = +k; A.savePref(); const b = $('#mSize'), y = b.getBoundingClientRect().top / innerHeight; PalmSize.set(s.size); M.sizeHint(); scrollBy(0, b.getBoundingClientRect().top - y * innerHeight); }); M.sizeHint();
    el.onclick = M.click;
    $('#mFont').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { await PL.Font.set(f); A.toast('Carattere applicato: ' + f.name); A.redraw(); M.render(); } catch (err) { A.toast('Non riesco a leggere questo file di carattere'); } };
    if ($('#mFontX')) $('#mFontX').onclick = async () => { await PL.Font.clear(); A.redraw(); M.render(); };
    $('#mCsv').onclick = () => PL.download('palmlab-ripetizioni-' + U.dayKey(Date.now()) + '.csv', PL.exportVbtCSV(A.sessions.filter(isVbt).sort((a, b) => a.startedAt - b.startedAt), A.names), 'text/csv');
    $('#mCsvJ').onclick = () => PL.download('palmlab-salti-' + U.dayKey(Date.now()) + '.csv', PL.exportJumpCSV(A.sessions.filter(x => x.type === 'jump').sort((a, b) => a.startedAt - b.startedAt), A.names), 'text/csv');
    $('#mBak').onclick = M.backup; M.safe();
    /* azzerato dopo la lettura: così si può riscegliere lo stesso file */
    $('#mRes').onchange = async e => { const f = e.target.files[0]; await M.restore(f); e.target.value = ''; };
    $('#mFT').onchange = async e => { const f = e.target.files[0]; await M.importFT(f); e.target.value = ''; };
    $('#mWipe').onclick = async () => { if (await A.ask('Eliminare tutti i dati?', 'Sessioni, atleti, esercizi e impostazioni verranno cancellati da questo dispositivo. Fai prima un backup se ti servono.', 'Elimina tutto', true)) { await DB.clear('sessions'); await DB.clear('kv'); try { Object.keys(localStorage).filter(k => k.startsWith('palmlab.')).forEach(k => localStorage.removeItem(k)); } catch (er) { } location.reload(); } };
    $('#mLogX').onclick = () => A.act['log-export']();
    if ($('#mErrX')) $('#mErrX').onclick = () => { A.errs = []; PL.LS.set('errs', []); M.render(); };
    if ($('#mMapX')) $('#mMapX').onclick = () => { s.matMap = null; A.save(); M.render(); A.toast('Formato delle barre dimenticato'); };
    if ($('#mStX')) $('#mStX').onclick = () => { s.matStart = null; s.matRec = null; A.save(); A.applyMat(); M.render(); A.toast('Comandi di avvio dimenticati: ricollega le barre'); };
    $('#mUuidGo').onclick = () => { const r = PL.parseUuids($('#mUuid').value); if (r.bad.length) { A.toast('UUID non valido o non ammesso da Chrome: ' + r.bad.join(', ')); return; } s.btExtra = r.ok.join(', '); A.save(); A.applyMat(); A.toast(r.ok.length ? 'Salvato: ricollega le barre' : 'Nessun servizio aggiuntivo'); };
    $('#mHexGo').onclick = async () => { const v = $('#mHex').value.trim(); if (!/^[0-9a-f\s]+$/i.test(v)) { A.toast('Solo cifre esadecimali, per esempio 20 oppure 30'); return; } const ok = await A.mat.sendHex(v); A.toast(ok ? 'Inviato' : 'Barre non collegate o comando rifiutato'); };
    M.onPacket();
    if (M.localJF === undefined && document.fonts) document.fonts.load('20px "Juventus Fans"').then(fs => { M.localJF = fs.some(f => f.family.replace(/"/g, '') === 'Juventus Fans'); if (M.localJF && A.route === 'more') M.render(); }).catch(() => { M.localJF = false; });
  };
  /* come suonano la partenza e la fine della serie, e gli audio dell'utente al loro posto */
  M.calls = () => {
    const el = $('#mCalls'), th = A.set.call, c = A.CALLS[th]; if (!el) return;
    if (!c.start) { el.innerHTML = '<p class="hint">Nessun suono quando tocchi «Inizia serie». Alla fine delle ripetizioni previste, o quando la serie si chiude da sola, ti avvisano il segnale acustico, la vibrazione e la voce, se sono accesi qui sotto.</p>'; return; }
    el.innerHTML = '<p class="hint">L’inizio suona quando in Live tocchi «Inizia serie»; la fine all’ultima ripetizione prevista, o quando la serie si chiude da sola, dopo che la voce ha detto la velocità.</p>' + ['start', 'end'].map(k => { const own = A.mySound(k); return `<p class="d snd">${k === 'start' ? 'Inizio' : 'Fine'}: ${own ? esc(own.name) : c[k]}</p><div class="row"><button class="b" data-act="try-call" data-k="${k}" aria-label="Ascolta il suono ${k === 'start' ? 'd’inizio' : 'di fine'}">Ascolta</button><label class="b">${own ? 'Cambia' : 'Carica audio'}<input type="file" data-snd="${k}" accept="audio/*,video/*" hidden></label>${own ? `<button class="b" data-sndx="${k}">Togli</button>` : ''}</div>`; }).join('') + `<p class="hint">${th === 'boxe' && !A.mySound('start') ? 'La voce è sintetica: se hai una registrazione che preferisci, caricala. ' : (th === 'palestra' || th === 'campioni') && !(A.mySound('start') && A.mySound('end')) ? 'Le voci di serie sono sintetiche: se hai le registrazioni che preferisci, caricale. ' : ''}Il tuo audio può essere un file, una nota vocale o un video: se ne sentono i primi 8 secondi e resta solo su questo dispositivo. Il volume è quello dei contenuti multimediali.</p>`;
    $$('[data-snd]', el).forEach(inp => inp.addEventListener('change', async e => {
      const f = e.target.files[0], k = inp.dataset.snd; e.target.value = ''; if (!f) return;
      try { const r = await PL.MySound.set(th + ':' + k, f, A.audio()); A.freshOwn(); M.calls(); A.call(k); A.toast(r.cut ? 'Audio caricato: ne senti i primi 8 secondi' : `Audio caricato: dura ${U.n(r.secs, 1)} secondi`); }
      catch (err) { A.toast(err.message === 'long' ? 'File troppo lungo: al massimo 4 minuti' : err.message === 'mute' ? 'In questo file non c’è nessun suono' : 'Non riesco a leggere l’audio di questo file', 5000); }
    }));
    $$('[data-sndx]', el).forEach(b => b.addEventListener('click', async () => { await PL.MySound.clear(th + ':' + b.dataset.sndx); A.freshOwn(); M.calls(); A.toast('Tolto: si torna al suono di serie'); }));
  };
  let logT = 0;
  M.onPacket = () => {
    if (A.route !== 'more' || !M.el) return;
    const el = $('#mLog'); if (!el || !el.closest('details').open && el.textContent) return;
    if (Date.now() - logT < 300) return; logT = Date.now();
    el.textContent = A.matLog.slice(-60).map(p => U.time(p.t) + ':' + U.two(new Date(p.t).getSeconds()) + '.' + String(p.t % 1000).padStart(3, '0') + '  ' + (p.who === 'enc' ? 'ENC ' : (p.who === 'out' ? 'INVIO' : 'BARRE') + (p.unit || '') + ' ') + U.hex(p.u8, 28)).join('\n') || 'Nessun pacchetto ricevuto.';
  };
  /* un numero fuori dai limiti si riporta al limite più vicino, un testo non valido lascia il valore di prima; il campo mostra sempre quello che vale */
  const num = x => U.n(x, x % 1 === 0 ? 0 : Math.round(x * 10) === x * 10 ? 1 : 2);
  M.sizeHint = () => {
    const el = $('#mSizeH'), P = window.PalmSize; if (!el) return;
    const far = P.css !== 1 && P.chrome < 0.7 ? 'Chrome sta mostrando questo indirizzo come «Sito desktop», cioè molto più piccolo: PalmLab lo compensa da solo. Per toglierlo: menu ⋮ di Chrome › Sito desktop.' : P.chrome < 0.92 ? `In Chrome lo zoom di questo indirizzo è al ${Math.round(P.chrome * 100)}%: PalmLab lo compensa da solo.` : '';
    el.textContent = `Vale per tutta l’app, dritta e di traverso. ${far} Schermo ${screen.width} × ${screen.height}, pagina larga ${P.page}.`.replace(/\s+/g, ' ');
  };
  M.setVal = (inp) => {
    const s = A.set, key = inp.dataset.s, [obj, k] = A.path(key);
    if (inp.type === 'checkbox') obj[k] = inp.checked;
    else if (inp.tagName === 'SELECT') obj[k] = inp.value;
    else {
      const v = U.parseNum(inp.value), [lo, hi] = A.LIM[key], whole = key === 'jump.baseN' || key === 'minRom';
      if (U.isNum(v)) { obj[k] = U.clamp(whole ? Math.round(v) : v, lo, hi); if (v < lo || v > hi) A.toast('Valori possibili: da ' + num(lo) + ' a ' + num(hi)); }
      else A.toast('Scrivi un numero');
    }
    if (s.vlStop < s.vlWarn) { if (key === 'vlStop') s.vlWarn = s.vlStop; else s.vlStop = s.vlWarn; }
    if (s.target.hi < s.target.lo) { if (key === 'target.hi') s.target.lo = s.target.hi; else s.target.hi = s.target.lo; }
    for (const q of ['vlWarn', 'vlStop', 'target.lo', 'target.hi', key]) { const f = $(`[data-s="${q}"]`, M.el); if (f && A.LIM[q]) { const [o, z] = A.path(q); f.value = num(o[z]); } }
    if (key === 'jump.off') { s.offMine = true; A.levelAll(); if (A.views.jump.el) A.views.jump.render(); A.toast('Altezze ricalcolate in tutto lo storico'); }
    A.save(); A.applyDetCfg();
  };
  /* stato della custodia dei dati: ultimo backup e protezione dalla pulizia automatica di Chrome */
  M.safe = async () => {
    const at = PL.LS.get('backup', 0), n = A.sessions.filter(s => s.startedAt > at && s.source !== 'demo').length;
    let keepT = ''; try { if (navigator.storage && navigator.storage.persisted) keepT = (await navigator.storage.persisted()) ? 'Chrome non cancella questi dati da solo.' : 'Se manca spazio Chrome può cancellarli: installa PalmLab sulla schermata Home e tieni un backup.'; } catch (e) { }
    const el = $('#mSafe'); if (el) el.textContent = `${at ? 'Ultimo backup: ' + U.date(at) + (n ? ', da allora ' + (n === 1 ? '1 sessione nuova' : n + ' sessioni nuove') : ', è aggiornato') : 'Nessun backup fatto finora'}. ${keepT}`;
  };
  /* sedute registrate qui (non simulate né di FightTech, che si possono riscaricare) e mai finite in un backup: si avvisa da otto in su, e «Più tardi» rimanda di una settimana */
  M.due = () => { const at = PL.LS.get('backup', 0); if (Date.now() - PL.LS.get('bakLater', 0) < 7 * DAY) return 0; const n = A.sessions.filter(s => s.startedAt > at && !A.isDemo(s) && s.source !== 'fighttech').length; return n >= 8 ? n : 0; };
  A.act.bak = async () => { await M.backup(); if (A.route === 'history') H.render(); };
  A.act['bak-later'] = () => { PL.LS.set('bakLater', Date.now()); H.render(); };
  M.backup = async () => {
    A.toast('Preparo il backup…', 20000);
    try {
      const b = await PL.backupBlob({ app: 'PalmLab', v: 1, at: Date.now(), settings: A.set, exSeed: PL.LS.get('exSeed', 0), athletes: A.ath, exercises: A.ex }, A.sessions);
      PL.download('palmlab-backup-' + U.dayKey(Date.now()) + '.json', b); PL.LS.set('backup', Date.now()); A.bump(); A.toast('Backup di ' + U.many(A.sessions.length, 'sessione', 'sessioni') + ' scaricato'); M.safe();
    } catch (e) { A.toast('Backup non riuscito: ' + (e && e.message || e), 5000); }
  };
  M.click = (e) => {
    const a = e.target.closest('[data-ath]'), x = e.target.closest('[data-exed]');
    if (a) M.editAth(a.dataset.ath);
    if (x) M.editEx(x.dataset.exed);
  };
  M.firstRun = () => M.editAth(A.ath[0].id, true);
  M.editAth = (id, first) => {
    const at = id === 'new' ? { id: U.uid(), name: '', mass: '' } : A.ath.find(q => q.id === id);
    /* misure per i salti: facoltative, e al primo avvio non si chiedono */
    const nz = v => (v > 0 ? A.fmt.kg(v) : ''), fl = (id, t, v, ph = '') => `<label class="fld"><span>${t}</span><input id="${id}" inputmode="decimal" value="${v}" placeholder="${ph}"></label>`;
    A.sheet(`<h3>${first ? 'Benvenuto in PalmLab' : id === 'new' ? 'Nuovo atleta' : 'Atleta'}</h3>${first ? '<p>Chi si allena? La massa corporea serve per forza, potenza e salti.</p>' : ''}<div class="form" style="grid-template-columns:1fr 1fr"><label class="fld"><span>Nome</span><input id="eaN" value="${esc(at.name)}"></label><label class="fld"><span>Massa corporea (kg)</span><input id="eaM" inputmode="decimal" value="${at.mass ? A.fmt.kg(at.mass) : ''}"></label></div>
      ${first ? '' : `<details class="how"${at.toe > 0 || at.hpo > 0 || at.hpoC > 0 ? ' open' : ''}><summary>Misure per i salti, facoltative</summary>
        <div class="form" style="grid-template-columns:1fr">${fl('eaT', 'Salita sulle punte (cm), da sommare al volo', nz(at.toe), 'come per tutti: ' + A.fmt.kg(A.set.jump.off))}</div>
        <p class="hint">Di quanto si alza il corpo prima dello stacco. Si ricava dal piede, in piedi e con le scarpe: 0,88 × lunghezza + suola − caviglia. Così l’altezza si avvicina a quella vera, con un errore medio di 0,4 cm invece di 9,6 (Wade et al., 2020).</p>
        <div class="form" style="grid-template-columns:1fr 1fr 1fr">${fl('eaF', 'Dal malleolo interno alla punta delle dita (cm)', '')}${fl('eaC', 'Altezza del malleolo da terra (cm)', '')}${fl('eaS', 'Suola sotto le dita (cm)', '')}</div>
        <div class="form" style="grid-template-columns:1fr 1fr">${fl('eaH', 'Corsa della spinta nello SJ (cm)', nz(at.hpo))}${fl('eaG', 'Corsa della spinta nel CMJ (cm)', nz(at.hpoC))}</div>
        <p class="hint">La corsa serve solo al profilo forza-velocità: di quanto sale l’anca dalla partenza alla punta dei piedi.</p></details>`}
      <div class="foot">${id !== 'new' && A.ath.length > 1 ? '<button class="b warnb" data-x="del">Elimina</button>' : ''}<button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
      const foot = () => { const [f, c, s] = ['#eaF', '#eaC', '#eaS'].map(q => U.parseNum($(q).value)), x = J.heelLift(f, c, s >= 0 ? s : 0); if (f > 0 && c > 0 && x > 0 && x < 25) $('#eaT').value = A.fmt.kg(Math.round(x * 10) / 10); };
      if (!first) for (const q of ['#eaF', '#eaC', '#eaS']) $(q).oninput = foot;
      el.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => {
        if (b.dataset.x === '0') return A.closeSheet();
        if (b.dataset.x === 'del') { A.closeSheet(); if (await A.ask('Eliminare ' + at.name + '?', 'Le sessioni già salvate restano nello storico.', 'Elimina', true)) { A.ath = A.ath.filter(q => q.id !== at.id); if (A.set.athleteId === at.id) A.set.athleteId = A.ath[0].id; A.save(); A.views.live.el && A.views.live.render(); if (A.views.jump.el) A.views.jump.render(); M.render(); } return; }
        const n = $('#eaN').value.trim(), mt = $('#eaM').value.trim(), m = U.parseNum(mt), was = { m: at.mass || 0, t: at.toe || 0 };
        if (!n) { A.toast('Scrivi il nome'); return; }
        if (mt && !(m >= 20 && m <= 250)) { A.toast('Massa corporea: da 20 a 250 kg, oppure lascia vuoto'); return; }
        const own = {}; if (!first) for (const [q, k, lo, hi, what] of [['#eaT', 'toe', 1, 20, 'Salita sulle punte'], ['#eaH', 'hpo', 15, 70, 'Corsa della spinta'], ['#eaG', 'hpoC', 15, 70, 'Corsa della spinta']]) { const t = $(q).value.trim(), x = U.parseNum(t); if (t && !(x >= lo && x <= hi)) { A.toast(`${what}: da ${lo} a ${hi} cm, oppure vuoto`); return; } own[k] = t ? Math.round(x * 10) / 10 : undefined; }
        at.name = n; at.mass = mt ? m : 0; for (const k in own) if (own[k]) at[k] = own[k]; else delete at[k];
        if (id === 'new') { A.ath.push(at); A.set.athleteId = at.id; }
        /* salita sulle punte cambiata: si ricalcola il suo storico; massa: solo la seduta aperta, quelle passate restano con il peso di allora */
        if (A.js && A.js.athleteId === at.id && was.m !== (at.mass || 0)) A.reJump(A.js); if (was.t !== (at.toe || 0)) A.levelAll();
        A.save(); A.closeSheet(); A.views.live.el && A.views.live.render(); if (A.views.jump.el) A.views.jump.render(); if (A.route === 'more') M.render();
      });
    });
  };
  M.editEx = (id) => {
    const e = id === 'new' ? { id: U.uid(), name: '', dir: 'out', bw: 0, mvt: null, eq: null } : A.ex.find(q => q.id === id);
    A.sheet(`<h3>${id === 'new' ? 'Nuovo esercizio' : 'Esercizio'}</h3><div class="form" style="grid-template-columns:1fr 1fr">
      <label class="fld" style="grid-column:1/-1"><span>Nome</span><input id="eeN" value="${esc(e.name)}"></label>
      <label class="fld"><span>MVT, velocità all’1RM (m/s)</span><input id="eeV" inputmode="decimal" value="${U.isNum(e.mvt) ? U.n(e.mvt, 2) : ''}" placeholder="vuoto = niente 1RM"></label>
      <label class="fld"><span>Chiudi la serie sotto (m/s)</span><input id="eeC" inputmode="decimal" value="${e.vstop > 0 ? U.n(e.vstop, 2) : ''}" placeholder="vuoto = no"></label>
      <label class="fld"><span>% del peso corporeo nella massa</span><input id="eeB" inputmode="decimal" value="${e.bw || 0}"></label>
      <label class="fld"><span>Fase concentrica</span><select id="eeD">${[['out', 'cavo che esce (encoder a terra)'], ['in', 'cavo che rientra'], ['auto', 'automatica']].map(([k, n]) => `<option value="${k}"${e.dir === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="fld"><span>Equazione generale %1RM</span><select id="eeQ">${[['', 'nessuna']].concat(Object.entries(PL.EQ).map(([k, q]) => [k, q.lab])).map(([k, n]) => `<option value="${k}"${(e.eq || '') === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <div class="foot">${id !== 'new' ? '<button class="b warnb" data-x="del">Elimina</button>' : ''}<button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
      el.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => {
        if (b.dataset.x === '0') return A.closeSheet();
        if (b.dataset.x === 'del') { if (A.ex.length < 2) { A.toast('Serve almeno un esercizio'); return; } if (await A.ask('Eliminare ' + e.name + '?', 'Le serie già salvate restano nello storico, ma senza il nome dell’esercizio.', 'Elimina', true)) { A.ex = A.ex.filter(q => q.id !== e.id); if (A.set.exerciseId === e.id) A.set.exerciseId = A.ex[0].id; A.save(); A.views.live.el && A.views.live.render(); M.render(); } return; }
        const n = $('#eeN').value.trim(); if (!n) { A.toast('Scrivi il nome'); return; }
        /* vuoto = non impostato; un valore impossibile si segnala, non si butta via in silenzio */
        const rd = (id, lo, hi, what) => { const t = $(id).value.trim(); if (!t) return null; const x = U.parseNum(t); if (x >= lo && x <= hi) return x; A.toast(what + ': da ' + num(lo) + ' a ' + num(hi) + ', oppure vuoto'); return NaN; };
        const v = rd('#eeV', 0.05, 1.99, 'MVT'), vs = rd('#eeC', 0.05, 3, 'Chiusura'), bw = rd('#eeB', 0, 100, '% del peso corporeo'); if ([v, vs, bw].some(x => x !== null && isNaN(x))) return;
        Object.assign(e, { name: n, mvt: v, vstop: vs === null ? null : Math.round(vs * 100) / 100, bw: bw || 0, dir: $('#eeD').value, eq: $('#eeQ').value || null });
        if (id === 'new') A.ex.push(e);
        A.save(); A.closeSheet(); A.views.live.el && A.views.live.render(); M.render();
      });
    });
  };
  M.restore = async (file) => {
    if (!file) return;
    try {
      const d = JSON.parse(await file.text());
      if (d.app !== 'PalmLab' || !Array.isArray(d.sessions)) throw new Error('non è un backup di PalmLab');
      if (!(await A.ask('Ripristinare il backup?', `Del ${U.date(d.at)}: ${U.many(d.sessions.length, 'sessione', 'sessioni')}, ${U.many((d.athletes || []).length, 'atleta', 'atleti')}. Vengono aggiunti ai dati attuali (le sessioni con lo stesso identificativo vengono sostituite).`, 'Ripristina'))) return;
      const fresh = !A.sessions.length && !!d.settings, got = await DB.putBackup(d.sessions.filter(s => s && s.id && (Array.isArray(s.sets) || Array.isArray(s.jumps))), d.originals), m0 = new Map(A.sessions.map(s => [s.id, s])); for (const s of got) m0.set(s.id, s); A.sessions = [...m0.values()];
      /* su un telefono nuovo arrivano anche le impostazioni, e l'atleta di partenza lascia il posto a quelli veri */
      if (fresh) { A.adopt(d.settings); PL.LS.set('backup', d.at || 0); if (A.ath.length === 1 && A.ath[0].name === 'Atleta 1' && (d.athletes || []).length) A.ath = []; }
      const byId = (cur, add) => { const m = new Map(cur.map(x => [x.id, x])); for (const x of add || []) m.set(x.id, x); return [...m.values()]; };
      A.ath = byId(A.ath, d.athletes); A.ex = byId(A.ex, d.exercises); if ((d.exSeed || 0) < 2) { PL.LS.set('exSeed', 0); A.migrateEx(); } if (d.settings && !fresh) { for (const k of ['matMap', 'matOrd', 'matStart', 'matRec', 'btExtra']) if (d.settings[k] && !A.set[k]) A.set[k] = d.settings[k]; for (const k of ['lvOff', 'lvMan']) A.set[k] = Object.assign({}, d.settings[k], A.set[k]); }
      if (!A.ath.some(a => a.id === A.set.athleteId)) A.set.athleteId = A.ath[0].id; if (!A.ex.some(e => e.id === A.set.exerciseId)) A.set.exerciseId = A.ex[0].id;
      A.applyMat(); A.applyDetCfg(); A.save(); A.levelAll(); A.keepSafe(); if (A.views.live.el) A.views.live.render(); if (A.views.jump.el) A.views.jump.render(); A.toast('Backup ripristinato: ' + U.many(got.length, 'sessione', 'sessioni')); M.render();
    } catch (e) { A.toast('Ripristino non riuscito: ' + e.message, 4500); }
  };
  /* atleta senza salti: perché, e che cosa fare da qui */
  A.jumpNone = at => {
    const slug = 'ft-' + at.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'), wrong = A.sessions.some(s => s.source === 'fighttech' && (s.sets || []).some(x => x.exerciseId === slug && x.reps.length === 1 && Number.isInteger(x.reps[0].mv)));
    const n = new Map(); for (const s of A.sessions) if (s.type === 'jump' && s.athleteId !== at.id && A.ath.some(a => a.id === s.athleteId)) n.set(s.athleteId, (n.get(s.athleteId) || 0) + 1);
    return `<div class="empty"><p class="t" style="font-size:32px">${esc(at.name)} non ha salti in archivio</p><p>${wrong ? 'Il file dei salti importato prima della 2.6 era stato letto come serie di bilanciere. Sceglilo di nuovo qui sotto: i salti entrano al posto giusto e le serie sbagliate spariscono.' : 'Se li hai in FightTech, esporta i salti (file .xlsx, per esempio SINGLEJUMP…) e sceglilo qui sotto. Oppure saltane uno adesso.'}</p>
      <div class="row"><label class="b pri">Importa i salti da FightTech<input type="file" data-ft accept=".xlsx" hidden></label>${[...n].map(([id, k]) => `<button class="b" data-act="ath-go" data-ath="${esc(id)}">${esc(A.names.ath(id))}: ${k === 1 ? 'una seduta' : k + ' sedute'} di salti</button>`).join('')}</div></div>`;
  };
  document.addEventListener('change', async e => { const f = e.target; if (!f.matches || !f.matches('input[data-ft]') || !f.files[0]) return; await M.importFT(f.files[0]); f.value = ''; });
  M.importFT = async (file) => {
    if (!file) return;
    try {
      const { rows } = await PL.readXlsx(await file.arrayBuffer());
      const jumps = PL.parseFightTechJumps(rows); if (jumps) { M.askJumps(jumps); return; }
      const sets = PL.parseFightTech(rows);
      if (!sets.length) throw new Error('nessuna serie trovata');
      const nR = sets.reduce((a, x) => a + x.reps.length, 0), t0 = S.min(sets.map(x => x.t)), t1 = S.max(sets.map(x => x.t));
      const drills = [...new Set(sets.map(x => x.drill))];
      A.sheet(`<h3>Importa da FightTech</h3><p>${sets.length} serie, ${U.many(nR, 'ripetizione', 'ripetizioni')}, dal ${U.date(t0)} al ${U.date(t1)}. Esercizi: ${esc(drills.join(', '))}.</p><div class="form" style="grid-template-columns:1fr"><label class="fld"><span>Assegna all’atleta</span><select id="ftA">${opts(A.ath, A.set.athleteId)}</select></label></div><p class="hint">Gli esercizi con nomi nuovi vengono aggiunti; controlla poi MVT e percentuale del peso corporeo in Altro › Esercizi. Le serie già importate non si duplicano.</p><div class="foot"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Importa</button></div>`, el => {
        el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
        el.querySelector('[data-x="1"]').onclick = async () => { const athId = $('#ftA').value; A.closeSheet(); const n = await M.doImport(sets, athId); A.toast(n ? 'Importate ' + n + ' serie da FightTech' : 'Nessuna serie nuova: erano già tutte nello storico', 4000); if (A.views.live.el) A.views.live.render(); if (A.route === 'more') M.render(); };
      });
    } catch (e) { A.toast('Importazione non riuscita: ' + e.message, 5000); }
  };
  /* salti di FightTech: a chi vanno, e che test sono gli esercizi con un nome che non dice niente */
  M.askJumps = sets => {
    const names = [...new Set(sets.map(x => x.name))], drills = [...new Set(sets.map(x => x.drill))], cnt = f => sets.filter(f).reduce((a, x) => a + x.jumps.length, 0), slug = x => x.trim().toLowerCase();
    const off = S.median(sets.map(x => x.off).filter(U.isNum)), days = new Set(sets.map(x => U.dayKey(x.t))).size, own = n => A.ath.find(a => slug(a.name) === slug(n)), T = Object.entries(J.TESTS).map(([k, t]) => [k, t.name]);
    A.sheet(`<h3>Importa i salti da FightTech</h3><p>${U.many(cnt(() => true), 'salto', 'salti')} in ${U.many(days, 'giornata', 'giornate')}, dal ${U.date(S.min(sets.map(x => x.t)))} al ${U.date(S.max(sets.map(x => x.t)))}.</p>
      <div class="form" style="grid-template-columns:1fr">${names.map((n, i) => `<label class="fld"><span>${n ? esc(n) + ' in FightTech' : 'Senza nome'}: assegna a</span><select data-n="${i}">${(own(n) || !n ? '' : `<option value="+">Nuovo atleta: ${esc(n)}</option>`) + opts(A.ath, (own(n) || (names.length === 1 ? A.athlete() : {})).id)}</select></label>`).join('')}
      ${drills.map((d, i) => `<label class="fld"><span>${esc(d)} (${U.many(cnt(x => x.drill === d), 'salto', 'salti')})</span><select data-d="${i}"><option value="">Non importare</option>${T.map(([k, t]) => `<option value="${k}"${J.testOf(d) === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`).join('')}</div>
      <p class="hint">L’altezza si ricava dal tempo di volo${(A.set.offMine ? A.set.jump.off : off || A.set.jump.off) > 0 ? ` più ${A.fmt.kg(A.set.offMine ? A.set.jump.off : off || A.set.jump.off)} cm di salita sulle punte${A.set.offMine ? ', come nelle tue impostazioni' : off > 0 ? ', come in FightTech' : ''}` : ''}. I salti già importati non si duplicano.</p><div class="foot"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Importa</button></div>`, el => {
      el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      el.querySelector('[data-x="1"]').onclick = async () => {
        const who = names.map((n, i) => el.querySelector(`[data-n="${i}"]`).value), tests = drills.map((d, i) => el.querySelector(`[data-d="${i}"]`).value); A.closeSheet();
        try {
          if (off > 0) { A.set.ftOff = off; if (!A.set.offMine && A.set.jump.off !== off) { A.set.jump.off = off; A.levelAll(); } } who.forEach((v, i) => { if (v === '+') { const a = { id: U.uid(), name: names[i], mass: 75 }; A.ath.push(a); who[i] = a.id; } }); A.save();
          const r = await M.doJumps(sets, n => who[names.indexOf(n)], d => tests[drills.indexOf(d)]);
          A.toast([r.added ? (r.added === 1 ? 'Importato un salto' : `Importati ${r.added} salti`) : 'Nessun salto nuovo: erano già nello storico', r.odd ? `${r.odd} fuori scala, segnati come esclusi` : '', r.gone ? `tolte ${r.gone} serie lette male` : ''].filter(Boolean).join('; '), 7000);
          if (A.views.live.el) A.views.live.render(); if (A.views.jump.el) A.views.jump.render();
          /* si va dove si vedono */
          const t = tests.filter(Boolean); if (who.length) A.set.athleteId = who[0]; A.set.hType = 'jump'; A.set.period = 'all'; if (t.length && !t.includes(A.set.hTest || A.set.jump.test)) A.set.hTest = t.includes('CMJ') ? 'CMJ' : t[0]; A.save(); H.open = null; if (A.route === 'history') H.render(); else A.go('history');
        } catch (e) { A.toast('Importazione non riuscita: ' + (e && e.message || e), 6000); }
      };
    });
  };
  /* whoOf(nome) → id dell'atleta, testOf(esercizio) → test, vuoto = si salta. Una seduta per atleta e per giorno */
  M.doJumps = async (sets, whoOf, testOf) => {
    const by = new Map(), fresh = []; let added = 0;
    for (const st of [...sets].sort((a, b) => a.t - b.t)) {
      const at = A.athlete(whoOf(st.name)), test = testOf(st.drill); if (!test) continue;
      const id = 'ftj-' + U.dayKey(st.t) + '-' + at.id; let s = by.get(id);
      if (!s) { const old = A.sessions.find(x => x.id === id); s = old ? Object.assign({}, old, { jumps: [...old.jumps] }) : { id, type: 'jump', source: 'fighttech', athleteId: at.id, startedAt: st.t, jumps: [] }; by.set(id, s); }
      const seen = new Set(s.jumps.map(j => j.ftKey).concat(s.ftGone || []));
      st.jumps.forEach((q, i) => {
        const ftKey = [st.t, st.drill, st.set, i].join('|'); if (seen.has(ftKey)) return;
        const j = { src: 'mat', ftKey, test, t: st.t + i * 6000, tf: q.tf }, tc = J.gtContact(test, q.tc), sd = J.TESTS[test].side && J.sideOf(st.drill); if (tc) j.tc = tc; else if (J.gtShort(test, q.tc)) j.short = 1; if (st.load > 0) j.load = st.load; if (sd) j.side = sd;
        J.enrich(j, { offsetCm: A.offOf(at.id), mass: at.mass ? at.mass + (j.load || 0) : 0 }); s.jumps.push(j); fresh.push(j); added++;
      });
      s.jumps.sort((a, b) => a.t - b.t); s.startedAt = Math.min(s.startedAt, st.t);
    }
    const odd = J.oddOnes(fresh); for (const j of odd) j.excl = true;
    if (added) { for (const s of await DB.saveSessions([...by.values()].filter(s => s.jumps.length))) A.addSession(s); A.keepSafe(); }
    return { added, odd: odd.length, gone: await M.unJumps(sets) };
  };
  /* fino alla 2.5 lo stesso file entrava come serie di bilanciere: esercizio con il nome dell'atleta, una ripetizione, velocità = numero della serie e
     ROM = contatto. Si tolgono solo quelle che coincidono in tutto con una riga del file */
  M.unJumps = async sets => {
    const slug = x => 'ft-' + x.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'), ids = new Set(sets.map(x => slug(x.name))), key = (id, n, ms) => id + '|' + n + '|' + Math.round(ms), bad = new Set(sets.map(x => key(slug(x.name), x.set, x.jumps[0].tc * 1000))); let gone = 0;
    for (const s of A.sessions.filter(q => isVbt(q) && q.source === 'fighttech' && (q.sets || []).some(x => ids.has(x.exerciseId)))) {
      const keep = s.sets.filter(x => !(x.reps.length === 1 && bad.has(key(x.exerciseId, x.reps[0].mv, x.reps[0].rom)))); if (keep.length === s.sets.length) continue; gone += s.sets.length - keep.length;
      if (keep.length) { keep.forEach((x, i) => { x.n = i + 1; }); A.addSession(await DB.saveSession(Object.assign({}, s, { sets: keep }))); } else { await DB.delSession(s.id); A.sessions = A.sessions.filter(x => x !== s); A.touch(); }
    }
    if (gone) { const used = new Set(A.sessions.flatMap(s => (s.sets || []).map(x => x.exerciseId))); A.ex = A.ex.filter(e => !ids.has(e.id) || used.has(e.id)); if (!A.ex.some(e => e.id === A.set.exerciseId)) A.set.exerciseId = (A.ex.find(e => e.id === 'bsq') || A.ex[0]).id; A.save(); }
    return gone;
  };
  M.doImport = async (sets, athId) => {
    const at = A.athlete(athId);
    const exFor = (drill) => {
      const d = (drill || 'Esercizio').trim(), low = d.toLowerCase();
      let e = A.ex.find(x => x.name.toLowerCase() === low);
      if (!e && /squat/.test(low) && !/jump|front|split|bulg/.test(low)) e = A.ex.find(x => x.id === 'bsq');
      if (!e && /bench|panca/.test(low)) e = A.ex.find(x => x.id === 'bp');
      if (!e && /trap|hex|esagon/.test(low)) e = A.ex.find(x => x.id === 'tbdl' || /trap|hex|esagon/i.test(x.name));
      if (!e && /dead|stacco/.test(low) && !/trap|hex|esagon/.test(low)) e = A.ex.find(x => x.id === 'dl');
      if (!e) { e = { id: 'ft-' + low.replace(/[^a-z0-9]+/g, '-'), name: d, dir: 'out', bw: 0, mvt: null, eq: null }; A.ex.push(e); A.save(); }
      return e;
    };
    const byDay = new Map();
    for (const st of sets) { const k = U.dayKey(st.t); if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(st); }
    let added = 0; const done = [];
    for (const [day, list] of byDay) {
      const id = 'ft-' + day + '-' + at.id;
      const sess = A.sessions.find(x => x.id === id) || { id, type: 'vbt', source: 'fighttech', athleteId: at.id, startedAt: S.min(list.map(x => x.t)), sets: [] };
      const seen = new Set(sess.sets.map(x => x.ftKey).concat(sess.ftGone || []));
      list.sort((a, b) => a.t - b.t);
      for (const st of list) {
        const ftKey = st.t + '|' + st.load + '|' + st.reps[0].mv;
        if (seen.has(ftKey)) continue;
        const e = exFor(st.drill), set = { id: U.uid(), ftKey, n: sess.sets.length + 1, athleteId: at.id, exerciseId: e.id, load: st.load, bodyMass: at.mass || 0, bwPct: e.bw || 0, startedAt: st.t, reps: [] };
        const m = PL.massOf(set) || 1;
        st.reps.forEach((r, i) => {
          const dur = r.rom > 0 && r.mv > 0 ? r.rom / 1000 / r.mv : NaN;
          set.reps.push({ i: i + 1, mv: r.mv, mpv: U.isNum(r.mpv) ? r.mpv : r.mv, pv: r.pv, ttpv: r.ttpv, rom: r.rom, dur, mvEcc: r.mvEcc, pvEcc: r.pvEcc, romEcc: r.romEcc, tEcc: r.romEcc > 0 && r.mvEcc > 0 ? r.romEcc / 1000 / r.mvEcc : NaN, mpk: U.isNum(r.mp) ? r.mp / m : NaN, mppk: NaN, ppk: U.isNum(r.pp) ? r.pp / m : NaN, mpfk: NaN, pfk: U.isNum(r.pf) ? r.pf / m : NaN, wk: U.isNum(r.w) ? r.w / m : NaN, ft: { e1rm: r.e1rm } });
        });
        PL.markPartials(set, A.set.partialPct / 100);
        sess.sets.push(set); seen.add(ftKey); added++;
      }
      sess.sets.sort((a, b) => a.startedAt - b.startedAt).forEach((x, i) => { x.n = i + 1; });
      done.push(sess);
    }
    for (const s of await DB.saveSessions(done)) A.addSession(s);
    if (added) A.keepSafe(); return added;
  };
})();
