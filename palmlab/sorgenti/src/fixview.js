/* PalmLab · Storico: correggere serie e ripetizioni di una seduta salvata. Le operazioni sono in fix.js, l'archivio in io.js.
   Alla prima correzione la seduta com'era registrata si mette da parte: si può sempre ripristinare. */
(function () {
  'use strict';
  const PL = window.PL, A = PL.App, U = PL.U, DB = PL.DB, X = PL.Fix, H = A.views.history, KG = A.fmt.kg, MAX = 60;
  const $ = (s, r = document) => r.querySelector(s), esc = U.esc, pct = () => A.set.partialPct / 100, reps = n => n === 1 ? '1 ripetizione' : n + ' ripetizioni';
  let busy = false;

  /* fn riceve la copia completa della seduta, la cambia e restituisce la serie da mostrare dopo; msg: che cosa è successo */
  H.fix = async (s, fn, msg) => {
    if (busy) return; busy = true;
    try {
      const full = await DB.full(s), before = await DB.original(s.id) ? null : structuredClone(full), show = fn(full); full.fixed = Date.now();
      const kept = await DB.saveFixed(full, before); A.addSession(kept); H.cv = null; H.selSet = Math.max(0, kept.sets.findIndex(x => show && x.id === show.id));
      if (A.route === 'history' && H.open === s.id) H.detail(); A.toast(msg(kept.sets[H.selSet], kept), 3500);
    } catch (e) { A.toast('Correzione non salvata: ' + (e && e.name === 'QuotaExceededError' ? 'spazio finito sul dispositivo' : e && e.message || e), 5000); } finally { busy = false; }
  };
  H.unfix = async s => {
    if (!(await A.ask('Ripristinare la seduta registrata?', 'Tornano serie, ripetizioni, carichi ed esercizi com’erano prima delle correzioni a mano.', 'Ripristina'))) return;
    try { A.addSession(await DB.restore(s.id)); H.cv = null; H.selSet = 0; H.detail(); A.toast('Seduta com’era registrata'); } catch (e) { A.toast('Non riesco a ripristinarla: ' + (e && e.message || e), 5000); }
  };

  /* ---------- caselle delle ripetizioni ----------
     st: { reps: quelle registrate, off: numeri tolti, undo: tolti con «−», add: velocità scritte per quelle nuove, at: dove vanno }.
     «−» toglie l'ultima, «+» rimette quelle tolte con «−» e poi ne aggiunge di nuove */
  const count = st => st.reps.length - st.off.size + st.add.length;
  const less = st => { if (count(st) <= 1) return; if (st.add.length) { st.add.pop(); return; } const r = st.reps.filter(q => !st.off.has(q.i)).pop(); st.off.add(r.i); st.undo.push(r.i); };
  const more = st => { if (count(st) >= MAX) return; if (st.undo.length) st.off.delete(st.undo.pop()); else st.add.push(''); };
  const boxes = st => {
    const first = st.at === 'start' ? st.add.length : 0; let c = first;
    const old = st.reps.map(r => { const off = st.off.has(r.i), v = r[A.set.metric] > 0 ? U.n(r[A.set.metric], 2) : '–', t = off ? 'tolta' : ++c + (r.excl ? ' esclusa' : r.partial ? ' parz.' : ''); return `<button type="button" class="rp${off ? ' off' : ''}" data-i="${r.i}" aria-label="Ripetizione ${t}, ${v === '–' ? '– non misurata' : v + ' m/s'}: ${off ? `era la ${r.i}, tocca per rimetterla` : 'tocca per toglierla'}"><small>${t}</small> <b>${v}</b></button>`; }).join('');
    const add = st.add.map((v, j) => { const n = (first ? 0 : c) + j + 1; return `<label class="rp new"><small>${n}${st.reps.length ? ' nuova' : ''}</small><input inputmode="decimal" data-a="${j}" value="${esc(v)}" placeholder="m/s" aria-label="Velocità della ripetizione ${n}, se la sai"></label>`; }).join('');
    return st.at === 'start' ? add + old : old + add;
  };
  const words = st => {
    const a = st.off.size, b = st.add.length; if (!a && !b) return st.reps.length ? 'Tocca una ripetizione contata per errore per toglierla. Con + ne aggiungi una che l’encoder non ha visto.' : '';
    return [a ? (a === 1 ? 'Una ripetizione tolta.' : a + ' ripetizioni tolte.') : '', b ? `${st.reps.length ? (b === 1 ? 'Una ripetizione aggiunta. ' : b + ' ripetizioni aggiunte. ') : ''}Scrivi la velocità media in m/s se la sai; altrimenti conta${b === 1 ? '' : 'no'} nel numero e nel volume, non nelle velocità.` : ''].filter(Boolean).join(' ');
  };
  const STEP = n => `<div class="fld"><span>Ripetizioni</span><div class="step"><button type="button" data-r="-1" aria-label="Una ripetizione in meno">−</button><input id="esN" inputmode="numeric" aria-label="Numero di ripetizioni" value="${n}"><button type="button" data-r="1" aria-label="Una ripetizione in più">+</button></div></div>`;
  const WHERE = `<div class="fld hide" id="esW"><span>Dove vanno le nuove</span><div class="seg"><button type="button" data-p="end">In fondo</button><button type="button" data-p="start">All’inizio</button></div></div>`;
  /* collega caselle e contatore; after(): dopo ogni cambiamento */
  const wire = (el, st, after) => {
    const N = $('#esN'), draw = typing => {
      $('#esC').innerHTML = boxes(st); if (!typing) N.value = count(st); $('#esT').textContent = words(st); const w = $('#esW'); if (w) { w.classList.toggle('hide', !st.add.length); w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === st.at)); }
      if (after) after();
    };
    el.querySelectorAll('[data-r]').forEach(b => { b.onclick = () => { (b.dataset.r === '1' ? more : less)(st); draw(); }; });
    /* numero scritto: le caselle seguono ogni cifra, partendo da com'erano quando si è toccato il campo. Così «Salva» non si sposta sotto il dito all'uscita dal campo */
    const copy = () => ({ off: new Set(st.off), undo: [...st.undo], add: [...st.add] }); let from = null;
    N.onfocus = () => { from = copy(); N.select(); }; N.onchange = () => { N.value = count(st); };
    N.oninput = () => { if (from) Object.assign(st, { off: new Set(from.off), undo: [...from.undo], add: [...from.add] }); const n = Math.min(MAX, Math.round(U.parseNum(N.value))); if (n >= 1) for (let k = 0; k < 2 * MAX && count(st) !== n; k++) (count(st) < n ? more : less)(st); draw(true); };
    $('#esC').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (st.off.has(i)) { st.off.delete(i); st.undo = st.undo.filter(q => q !== i); } else if (count(st) > 1) st.off.add(i); else { A.toast('Per togliere tutta la serie usa Elimina'); return; } draw(); const f = $(`#esC [data-i="${i}"]`); if (f) f.focus(); };
    $('#esC').oninput = e => { const a = e.target.dataset.a; if (a != null) st.add[+a] = e.target.value; };
    if ($('#esW')) $('#esW').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { st.at = b.dataset.p; draw(); } };
    draw(false);
  };
  /* velocità scritte: vuoto = non si sa; null se una non è leggibile */
  const speeds = st => { const v = st.add.map(x => String(x).trim() ? U.parseNum(x) : 0); if (v.every(x => x === 0 || (x >= 0.05 && x <= 4))) return v; A.toast('Scrivi la velocità in m/s, per esempio 0,52, o lascia vuoto'); return null; };
  const kgOf = () => { const l = U.parseNum($('#esL').value); if (l >= 0 && l < 1000) return Math.round(l * 100) / 100; A.toast('Scrivi il carico in kg'); return null; };
  /* l'atleta si sceglie solo se ce n'è più di uno */
  const who = (a, e) => `<label class="fld"><span>Esercizio</span><select id="esE">${A.opts(A.ex, e)}</select></label>${A.ath.length > 1 || !A.ath.some(x => x.id === a) ? `<label class="fld"><span>Atleta</span><select id="esA">${A.opts(A.ath, a)}</select></label>` : ''}`;
  const picked = () => ({ at: $('#esA') && A.ath.find(a => a.id === $('#esA').value), ex: A.ex.find(e => e.id === $('#esE').value) }), HEAD = t => `<h3 tabindex="-1" autofocus style="outline:none">${t}</h3>`;
  const load = l => `<label class="fld"><span>Carico (kg)</span><input id="esL" inputmode="decimal" value="${KG(l)}"></label>`;

  /* ---------- correggere una serie ---------- */
  H.fixSheet = (s, set) => {
    const k = s.sets.indexOf(set), prev = s.sets[k - 1], st = { reps: set.reps, off: new Set(), undo: [], add: [], at: 'end' }, only = s.sets.length === 1;
    const cut = () => { const n = count(st), d = $('#esD'), sel = $('#esS'), was = +sel.value; $('#esCut').classList.toggle('hide', n < 2); d.classList.toggle('hide', n < 2 && !prev); sel.innerHTML = Array.from({ length: Math.max(0, n - 1) }, (_, i) => `<option value="${i + 2}">${i + 2}ª</option>`).join(''); sel.value = was >= 2 && was <= n ? was : Math.floor(n / 2) + 1; };
    A.sheet(`${HEAD('Serie ' + set.n)}<div class="pr2">${STEP(set.reps.length)}${load(set.load)}</div>
      <div class="rps" id="esC"></div><p class="hint" id="esT" aria-live="polite"></p>${WHERE}<div class="form" style="grid-template-columns:1fr">${who(set.athleteId, set.exerciseId)}</div>
      <details id="esD" style="margin-top:10px"><summary class="d" style="font-size:20px;font-weight:600;cursor:pointer">Dividi o unisci</summary>
        <div id="esCut"><p class="hint">Due serie contate come una: scegli da quale ripetizione comincia la seconda.</p><div class="row" style="margin-top:8px"><select id="esS" aria-label="Ripetizione con cui comincia la seconda serie" style="width:92px"></select><button class="b sm" type="button" data-x="cut">Dividi</button></div></div>
        ${prev ? `<p class="hint" style="margin-top:14px">Una serie contata come due: le ripetizioni si aggiungono in fondo alla serie ${prev.n}, ${esc(A.names.ex(prev.exerciseId))} a ${KG(prev.load)} kg.</p><button class="b sm" type="button" data-x="join" style="margin-top:8px">Unisci alla serie ${prev.n}</button>` : ''}</details>
      <div class="foot stk"><button class="b warnb" data-x="del">Elimina</button><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
      wire(el, st, cut); const x = q => el.querySelector(`[data-x="${q}"]`);
      /* quello che si è cambiato nel foglio si applica sempre, anche prima di dividere o unire */
      const go = (then, msg) => {
        const l = kgOf(), v = speeds(st); if (l == null || !v) return; const { at, ex } = picked();
        const same = !st.off.size && !v.length && l === set.load && (!at || at.id === set.athleteId) && (!ex || ex.id === set.exerciseId); A.closeSheet(); if (same && !then) return;
        H.fix(s, full => {
          const q = full.sets.find(y => y.id === set.id); q.load = l;
          if (at && at.id !== q.athleteId) { q.athleteId = at.id; q.bodyMass = at.mass || 0; }
          if (ex && ex.id !== q.exerciseId) { q.exerciseId = ex.id; q.bwPct = ex.bw || 0; }
          if (st.off.size || v.length) X.reps(q, { off: [...st.off], add: v, at: st.at }, pct());
          return then ? then(full, q) || q : q;
        }, msg || (q => `Serie ${q.n} corretta: ${reps(q.reps.length)} a ${KG(q.load)} kg`));
      };
      x(0).onclick = () => A.closeSheet(); x(1).onclick = () => go();
      x('cut').onclick = () => { const from = +$('#esS').value; go((full, q) => X.split(full, q, from, pct()), q => `Serie ${q.n - 1} e ${q.n}: divise, la seconda ha ${reps(q.reps.length)}`); };
      if (prev) x('join').onclick = () => go((full, q) => X.join(full, full.sets[full.sets.indexOf(q) - 1], q, pct()), q => `Unite nella serie ${q.n}: ${reps(q.reps.length)}`);
      x('del').onclick = async () => {
        if (!(await A.ask(`Eliminare la serie ${set.n}?`, only ? 'È l’unica della seduta: si cancella tutta la seduta, e non si può annullare.' : 'Le altre si rinumerano. Puoi tornare indietro con «Ripristina com’era registrata».', 'Elimina', true))) return;
        if (only) { await H.remove(s); return; } H.fix(s, full => { X.drop(full, full.sets.find(y => y.id === set.id)); return full.sets[Math.min(k, full.sets.length - 1)]; }, (q, f) => `Serie eliminata: ne ${f.sets.length === 1 ? 'resta 1' : 'restano ' + f.sets.length}`);
      };
    });
  };

  /* ---------- aggiungere una serie che manca ---------- */
  H.addSheet = s => {
    /* esercizio, carico e posto partono dalla serie che si sta guardando */
    const ref = H.selOf(s), n = s.sets.length, here = s.sets.indexOf(ref) + 1, st = { reps: [], off: new Set(), undo: [], add: ref.reps.map(() => ''), at: 'end' };
    A.sheet(`${HEAD('Serie nuova')}<div class="pr2">${STEP(st.add.length)}${load(ref.load)}</div><div class="rps" id="esC"></div><p class="hint" id="esT" aria-live="polite"></p>
      <div class="form" style="grid-template-columns:1fr">${who(ref.athleteId, ref.exerciseId)}<label class="fld"><span>Posizione</span><select id="esK">${Array.from({ length: n + 1 }, (_, i) => `<option value="${i}"${i === here ? ' selected' : ''}>${i ? 'dopo la serie ' + i : 'prima di tutte'}</option>`).join('')}</select></label></div>
      <div class="foot stk"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Aggiungi</button></div>`, el => {
      wire(el, st); el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      el.querySelector('[data-x="1"]').onclick = () => {
        const l = kgOf(), v = speeds(st); if (l == null || !v) return; const p = picked(), at = p.at || A.athlete(ref.athleteId), ex = p.ex || A.exercise(ref.exerciseId), k = +$('#esK').value; A.closeSheet();
        H.fix(s, full => X.add(full, { athleteId: at.id, exerciseId: ex.id, load: l, bodyMass: at.mass || 0, bwPct: ex.bw || 0, vs: v }, k, pct()), q => `Serie ${q.n} aggiunta: ${reps(q.reps.length)} a ${KG(q.load)} kg`);
      };
    });
  };
})();
