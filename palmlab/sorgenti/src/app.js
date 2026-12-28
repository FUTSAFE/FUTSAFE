/* PalmLab · applicazione: stato, dispositivi, flusso dati, viste Live e Salti. */
(function () {
  'use strict';
  const PL = window.PL, U = PL.U, S = PL.S, J = PL.J, C = PL.C, LS = PL.LS, DB = PL.DB;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = U.esc;
  const A = PL.App = { VERSION: '3.4', BUILD: '@BUILD@' };

  /* ---------- impostazioni predefinite ---------- */
  A.DEF_EX = [
    { id: 'bsq', name: 'Back squat', dir: 'out', bw: 70, mvt: 0.30, eq: 'squat' },
    { id: 'fsq', name: 'Front squat', dir: 'out', bw: 70, mvt: 0.30, eq: null },
    { id: 'bp', name: 'Panca piana', dir: 'out', bw: 0, mvt: 0.17, eq: 'bench' },
    { id: 'dl', name: 'Stacco da terra', dir: 'out', bw: 0, mvt: 0.33, eq: 'dead' },
    { id: 'tbdl', name: 'Stacco trap bar', dir: 'out', bw: 0, mvt: 0.25, eq: 'trap' },
    { id: 'ohp', name: 'Military press', dir: 'out', bw: 0, mvt: 0.20, eq: null },
    { id: 'ht', name: 'Hip thrust', dir: 'out', bw: 0, mvt: 0.25, eq: null },
    { id: 'pbp', name: 'Rematore su panca', dir: 'out', bw: 0, mvt: 0.50, eq: null },
    { id: 'pu', name: 'Trazioni', dir: 'out', bw: 100, mvt: 0.25, eq: null },
    { id: 'jsq', name: 'Squat jump con bilanciere', dir: 'out', bw: 100, mvt: null, eq: null },
    { id: 'bss', name: 'Split squat bulgaro', dir: 'out', bw: 70, mvt: null, eq: null }
  ];
  A.ZONES = [
    { name: 'Forza massima', lo: 0, hi: 0.5 }, { name: 'Forza accelerativa', lo: 0.5, hi: 0.75 },
    { name: 'Forza-velocità', lo: 0.75, hi: 1.0 }, { name: 'Velocità-forza', lo: 1.0, hi: 1.3 }, { name: 'Velocità', lo: 1.3, hi: 99 }
  ];
  const DEF = {
    theme: 'auto', size: 0, athleteId: null, exerciseId: 'bsq', load: 60, step: 2.5,
    vlWarn: 20, vlStop: 30, metric: 'mv', stop: { n: 1, vl: false }, target: { on: false, lo: 0.5, hi: 0.75 },
    voice: 'mv', vib: true, beep: true, call: 'calcio', goals: {},
    minRom: 60, minPv: 0.15, setGap: 30, partialPct: 85, exclPartial: true, fc: 10,
    jump: { src: 'mat', test: 'CMJ', grp: 'fermo', last: {}, side: 'L', dur: 30, hz: 0, hops: { POG: 20, POG1: 15 }, off: 6, boxH: 30, load: 0, baseN: 6, swcK: 1, stat: 'best', pogo: 'rsi' }, vt: null,
    matMap: null, matOrd: 'fc', ftOff: null, matStart: null, matRec: null, btExtra: '', romStep: 50, rmT: 'all', romSel: {}, rmv: { v: 'rom', ks: [1, 4, 6, 8, 10], roms: {}, mine: {} }, period: '90', hType: 'vbt', pPeriod: 'last', rdPer: '90'
  };
  const deep = (a, b) => { const o = Array.isArray(a) ? [...a] : Object.assign({}, a); for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' ? deep(a[k], b[k]) : b[k]; return o; };
  /* limiti sensati di ogni numero nelle impostazioni: fuori da qui il riconoscimento delle ripetizioni non funziona */
  A.LIM = { vlWarn: [1, 90], vlStop: [1, 90], 'target.lo': [0.05, 3], 'target.hi': [0.05, 3], minRom: [20, 1000], minPv: [0.05, 1], setGap: [5, 600], partialPct: [50, 99], fc: [4, 20], step: [0.25, 50], 'jump.off': [0, 15], 'jump.baseN': [3, 20], 'jump.swcK': [0.2, 3] };
  /* segnali di inizio e fine serie: nome nella scelta, come si chiamano, cosa si ripete */
  A.CALLS = {
    calcio: { name: 'Calcio', start: 'fischio d’inizio', end: 'triplice fischio', again: 'il fischio' },
    boxe: { name: 'Boxe', start: '«It’s time!»', end: 'tre rintocchi di campana', again: 'l’annuncio' },
    palestra: { name: 'Palestra', start: '«Lightweight, baby!»', end: '«Yeah, buddy!»', again: 'il grido' },
    campioni: { name: 'Campioni', start: '«Ne dovete mangiare ancora di pastasciutta!»', end: '«Siuuu!» di tutta la curva', again: 'la frase' },
    off: { name: 'Spenti' }
  };
  A.mySound = kind => PL.MySound.of[A.set.call + ':' + kind];
  A.callWords = () => { const c = A.CALLS[A.set.call], q = A.mySound; return c.start ? { start: q('start') ? 'il tuo audio' : c.start, end: q('end') ? 'il tuo audio' : c.end, again: q('start') ? 'l’audio' : c.again } : null; };
  /* ripetizioni previste per serie: ogni esercizio ricorda le sue. 0: nessuna */
  A.MAXG = 50; A.goal = id => { const g = A.set.goals[id || A.set.exerciseId]; return U.isNum(g) ? g : 5; };
  /* pogo: rimbalzi previsti in una prova. 0: liberi */
  A.MAXH = 100; A.hops = t => (A.set.jump.hops || {})[t] || 0;
  const inside = (s, k) => { const p = k.split('.'), last = p.pop(); return [p.reduce((o, q) => o[q], s), last]; };
  A.path = k => inside(A.set, k);
  /* impostazioni lette dal telefono o da un backup: completate con quelle di partenza, portate alla versione di adesso e dentro i limiti */
  const tune = raw => {
    const s = deep(DEF, raw || {});
    /* dalla 2.7 «altezza» è quella di salto, volo + salita sulle punte: chi non aveva mai messo una compensazione passa a quella di FightTech */
    if (!(s.offV >= 1)) { s.offV = 1; if (!(s.jump.off > 0)) s.jump.off = s.ftOff || J.OFF; }
    /* dalla 2.5 ogni stima usa solo serie con ROM simile (± 25 mm, prima ± 50) */
    if (!(s.romV >= 2)) { s.romV = 2; s.romStep = 50; s.romSel = {}; if (s.rmv) s.rmv.roms = {}; }
    /* dalla 2.8 il formato del GT01 è noto: si butta quello scelto o imparato prima dal display */
    if (!(s.gtV >= 1)) { s.gtV = 1; s.matOrd = 'fc'; for (const k of ['matCand', 'matEv', 'matOwn']) delete s[k]; }
    if (s.matMap && s.matMap.type === 0x10) s.matMap = null;
    if (s.call !== 'off' && !PL.Calls.THEMES[s.call]) s.call = DEF.call;
    if (!s.goals || typeof s.goals !== 'object') s.goals = {};
    for (const k in s.goals) if (!(s.goals[k] >= 0 && s.goals[k] <= A.MAXG)) delete s.goals[k];
    const jp = s.jump, dj = DEF.jump; if (!J.TESTS[jp.test]) jp.test = dj.test; if (jp.stat !== 'mean') jp.stat = 'best'; if (jp.pogo !== 'k') jp.pogo = 'rsi';
    jp.hops = Object.fromEntries(Object.keys(dj.hops).map(k => { const n = (jp.hops || {})[k]; return [k, Number.isInteger(n) && n >= 0 && n <= A.MAXH ? n : dj.hops[k]]; }));
    for (const k in A.LIM) { const [o, q] = inside(s, k), [d] = inside(DEF, k); o[q] = U.isNum(o[q]) ? U.clamp(o[q], ...A.LIM[k]) : d[q]; }
    return s;
  };
  A.set = tune(LS.get('settings', {}));
  /* telefono nuovo: il backup riporta anche le impostazioni. Tema e grandezza restano quelli di questo schermo */
  A.adopt = raw => { const here = { size: A.set.size, theme: A.set.theme }, s = tune(raw); for (const k of Object.keys(A.set)) delete A.set[k]; Object.assign(A.set, s, here); };
  /* barre: servizi in più, canale e comandi ricavati da una registrazione di FightTech */
  A.applyMat = () => { const r = A.set.matRec; PL.extraServices = PL.parseUuids(A.set.btExtra).ok; PL.matTx = r && r.tx || null; PL.matOwn = !!r; };
  A.applyMat();
  A.matCmds = () => A.set.matRec ? A.set.matRec.cmds : A.set.matStart || [];
  A.ath = LS.get('athletes', []);
  A.ex = LS.get('exercises', A.DEF_EX);
  /* Novità dell'elenco esercizi per chi lo aveva già salvato: si applicano una volta sola, senza toccare i valori cambiati a mano.
     Trap bar: MVT 0,25 m/s (Janicijevic et al., 2024). Stacco: MVT da 0,15 (powerlifter) a 0,33 m/s, la velocità all'1RM
     dello studio da cui viene l'equazione generale (Benavides-Ubric et al., 2020). */
  A.migrateEx = () => {
    if (LS.get('exSeed', 0) >= 2) return;
    const dl = A.ex.find(e => e.id === 'dl'), mine = A.ex.find(e => e.id === 'tbdl' || /trap|hex|esagon/i.test(e.name));
    if (dl && !dl.eq) { dl.eq = 'dead'; if (Math.abs(dl.mvt - 0.15) < 1e-9) dl.mvt = 0.33; }
    if (mine) { if (!U.isNum(mine.mvt)) mine.mvt = 0.25; if (!mine.eq) mine.eq = 'trap'; }
    else A.ex.splice(dl ? A.ex.indexOf(dl) + 1 : A.ex.length, 0, Object.assign({}, A.DEF_EX.find(e => e.id === 'tbdl')));
    LS.set('exSeed', 2); LS.set('exercises', A.ex);
  };
  A.migrateEx();
  /* scelte che non cambiano i calcoli (pagina, periodo, atleta, esercizio, test, carico): si salvano senza buttare i risultati già pronti */
  let full = false;
  const wrote = ok => { if (!ok && !full) { full = true; A.toast('La memoria del browser è piena: le impostazioni non si salvano', 5000); } };
  A.savePref = () => { rev++; wrote(LS.set('settings', A.set)); };
  A.save = () => { rev++; memo.clear(); now.clear(); wrote(LS.set('settings', A.set) && LS.set('athletes', A.ath) && LS.set('exercises', A.ex)); };
  /* risultati che dipendono da tutto lo storico (1RM di ogni seduta, prontezza…): valgono finché non cambiano dati o impostazioni */
  const memo = new Map(), now = new Map();
  /* cambia a ogni modifica di dati, scelte o seduta in corso. Una pagina disegnata con lo stesso timbro è ancora giusta: tornandoci si mostra com'era, senza rifarla */
  let rev = 0; const stamp = () => rev + '|' + U.dayKey(Date.now()) + '|' + A.loaded; A.bump = () => { rev++; };
  A.memo = (key, fn) => { if (!memo.has(key)) memo.set(key, fn()); return memo.get(key); };
  A.touch = s => { rev++; if (s) PL.forget(s); memo.clear(); now.clear(); };
  /* errori imprevisti: restano sul telefono e si leggono in Altro › Informazioni, così basta uno screenshot per capire */
  A.errs = LS.get('errs', []);
  const oops = m => { m = String(m).slice(0, 400); if (/ResizeObserver loop/.test(m)) return; const k = A.errs.findIndex(x => x.m === m && x.v === A.VERSION), l = k < 0 ? { v: A.VERSION, m, n: 0 } : A.errs.splice(k, 1)[0]; l.n++; l.t = Date.now(); A.errs = A.errs.concat(l).slice(-8); LS.set('errs', A.errs); };
  addEventListener('error', e => { if (e.message) oops(e.message + ' (' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno + ')'); });
  addEventListener('unhandledrejection', e => { const r = e.reason; oops(r && r.stack ? r.stack.split('\n').slice(0, 2).join(' ').replace(/https?:\/\/\S+\//g, '') : r && r.message || r); });
  /* ---------- sedute con il bilanciere di un atleta, per grafici e stime ----------
     Quelle simulate non si mescolano mai con quelle vere: contano solo durante una demo, o se non c'è altro */
  const isVbt = s => (s.type || 'vbt') === 'vbt';
  A.isDemo = s => s.source === 'demo' || (s.jumps || []).some(j => j.src === 'demo');
  A.vbtOf = ath => { const of = demo => A.sessions.filter(s => isVbt(s) && A.isDemo(s) === demo && s.sets.some(x => x.athleteId === ath)); if (A.live && A.live.source === 'demo') return of(true); const r = of(false); return r.length || A.live ? r : of(true); };
  A.athlete = id => A.ath.find(a => a.id === (id || A.set.athleteId)) || A.ath[0] || { id: null, name: 'Atleta', mass: 0 };
  A.exercise = id => A.ex.find(e => e.id === (id || A.set.exerciseId)) || A.ex[0];
  A.names = { ath: id => (A.ath.find(a => a.id === id) || {}).name || '–', ex: id => (A.ex.find(e => e.id === id) || {}).name || '–', rm: sess => A.extra.setRMs(sess), get rmKey() { return A.extra.RMK; } };
  /* velocità di arresto per stimare le ripetizioni di riserva: non dove la letteratura le dà per inaffidabili */
  A.vFail = id => { const ex = A.ex.find(e => e.id === id) || {}; return (PL.EQ[ex.eq] || {}).noRir ? null : ex.mvt; };
  A.sessions = []; A.loaded = false;
  /* tutti i salti con la stessa compensazione, qualunque fosse quando sono stati salvati */
  /* centimetri da sommare al volo: quelli dell’atleta (salita sulle punte misurata), altrimenti quelli uguali per tutti */
  A.offOf = id => { const a = A.ath.find(x => x.id === id); return a && a.toe > 0 ? a.toe : A.set.jump.off; };
  A.level = s => { if (s && s.type === 'jump') { const off = A.offOf(s.athleteId); for (const j of (s.jumps || []).concat(s.odd || [])) J.rescale(j, off); } return s; };
  A.levelAll = () => { A.sessions.forEach(s => { if (s.type === 'jump') { A.level(s); PL.forget(s); } }); A.level(A.js); A.touch(); };
  A.addSession = s => { A.level(s); const i = A.sessions.findIndex(x => x.id === s.id); if (i < 0) A.sessions.push(s); else A.sessions[i] = s; A.touch(s); return s; };

  /* ---------- utilità dell'interfaccia ---------- */
  /* L'avviso si deve vedere e non deve coprire i comandi. Con un foglio aperto va dentro il foglio, sopra i suoi pulsanti: fuori resterebbe dietro il velo.
     Sulla pagina sta sopra i pulsanti in fondo («Annulla ultimo», «Salva sessione») e sopra la tastiera, se è aperta. Un tocco lo chiude. */
  let toastT, seatT;
  const hush = () => { clearTimeout(toastT); clearInterval(seatT); $('#toast').hidden = true; const s = $('#sheet .say'); if (s) s.remove(); };
  A.toast = (msg, ms = 2600) => {
    hush(); const foot = $('#sheet').open && $('#sheet .foot'), t = $('#toast');
    if (foot) { const p = document.createElement('p'); p.className = 'say'; p.setAttribute('role', 'alert'); p.textContent = msg; foot.prepend(p); foot.scrollIntoView({ block: 'nearest' }); toastT = setTimeout(hush, Math.max(ms, 6000)); return; }
    t.textContent = msg; t.hidden = false; seat(); seatT = setInterval(seat, 250); toastT = setTimeout(hush, ms);
  };
  /* finché si vede: i pulsanti possono comparire dopo, o si cambia sezione. k: la pagina può essere ingrandita con lo zoom dei CSS (size.js) */
  const seat = () => {
    const t = $('#toast'); t.style.bottom = '';
    const a = t.getBoundingClientRect(), k = a.height / t.offsetHeight || 1, v = window.visualViewport, keys = v ? innerHeight - v.height - v.offsetTop : 0;
    if (keys > 100) { t.style.bottom = keys / k + 12 + 'px'; return; }
    for (const row of document.querySelectorAll('.view:not(.hide) .actions')) {
      const R = [...row.children].map(b => b.getBoundingClientRect()).filter(r => r.width);
      if (R.some(r => r.left < a.right + 6 && r.right > a.left - 6 && r.top < a.bottom + 6 && r.bottom > a.top - 6)) t.style.bottom = parseFloat(getComputedStyle(t).bottom) + (a.bottom - Math.min(...R.map(r => r.top))) / k + 10 + 'px';
    }
  };
  $('#toast').onclick = hush;
  /* un foglio solo: se se ne apre un altro sopra, il primo è finito. onEnd arriva sempre una volta, comunque si chiuda (pulsante, Esc, Indietro) */
  let sheetEnd = null;
  const endSheet = () => { const f = sheetEnd, s = $('#sheet .say'); sheetEnd = null; if (s) s.remove(); if (f) f(); };
  A.sheet = (html, onOpen, onEnd) => { const d = $('#sheet'), el = $('#sheetIn'); endSheet(); el.innerHTML = html; if (!d.open) d.showModal(); el.scrollTop = d.scrollTop = 0; sheetEnd = onEnd || null; onOpen && onOpen(el); };
  A.closeSheet = () => { const d = $('#sheet'); if (d.open) d.close(); endSheet(); };
  /* «close» arriva in ritardo: se nel frattempo è aperto un altro foglio riguarda quello vecchio */
  $('#sheet').addEventListener('close', () => { if (!$('#sheet').open) endSheet(); });
  /* domanda con più risposte: [[chiave, testo, classe]]; null se si chiude senza scegliere */
  A.choose = (title, text, items) => new Promise(res => {
    A.sheet(`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="foot">${items.map(([k, t, c]) => `<button class="b ${c || ''}" data-x="${k}">${esc(t)}</button>`).join('')}</div>`, el => {
      el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { res(b.dataset.x); A.closeSheet(); });
      /* Invio non deve mai cancellare: il fuoco parte dalla risposta principale o da «Annulla» */
      (el.querySelector('.pri') || el.querySelector('[data-x="0"]') || el.querySelector('button')).focus();
    }, () => res(null));
  });
  A.ask = async (title, text, ok = 'Conferma', danger = false) => (await A.choose(title, text, [['0', 'Annulla'], ['1', ok, danger ? 'warnb' : 'pri']])) === '1';
  A.half = x => Math.round(x * 2) / 2;
  A.fmt = { v: x => U.n(x, 2), v3: x => U.n(x, 3), kg: x => { const r = Math.round(x * 100) / 100; return U.n(r, r % 1 === 0 ? 0 : Math.round(r * 10) === r * 10 ? 1 : 2); }, r2: x => U.n(Math.floor(x * 1000) / 1000, 3) };
  /* lavori che possono aspettare: prima si vede il numero, poi si aggiornano i riquadri sotto, uno alla volta, lasciando spazio ai tocchi e al Bluetooth */
  const jobs = new Map(); let jobOn = false;
  const one = (k, f) => { jobs.delete(k); try { f(); } catch (e) { setTimeout(() => { throw e; }); } };
  let began = 0; /* quando è cominciato il lavoro in corso: il tempo a disposizione si conta da lì */
  const work = () => { const t0 = began = performance.now(); for (const [k, f] of jobs) { one(k, f); if (jobs.size && performance.now() - t0 > 6) { began = 0; setTimeout(work, 0); return; } } began = 0; jobOn = false; };
  /* tutto adesso: serve quando subito dopo si torna a un punto preciso della pagina */
  A.flush = () => { for (const [k, f] of jobs) one(k, f); };
  /* pagina a pezzi, dall'alto in basso: quello che si fa in tempo esce subito, il resto appena il telefono respira. Su un computer esce tutto insieme.
     list: [[nome, funzione]]. Se un riquadro ha un errore gli altri compaiono lo stesso; se intanto si è cambiata sezione (view) si smette, e tornando si rifà */
  A.stage = (name, list, view) => {
    const t0 = began || performance.now(); let wait = false;
    for (const [k, f] of list) {
      const go = () => { if (!view || A.route === view) f(); else $('#v-' + view)._stamp = ''; }; jobs.delete(name + k);
      if (!wait && performance.now() - t0 < 30) one(name + k, go); else { wait = true; A.later(name + k, go); }
    }
  };
  /* mentre si ridisegna, la pagina tiene la sua altezza: niente salti sotto il dito. Arrivando da un'altra sezione si parte dall'alto e non serve */
  let going = false;
  A.hold = (el, draw) => {
    const h = going ? 0 : el.offsetHeight, free = () => { el.style.minHeight = ''; }, was = began; if (h) el.style.minHeight = h + 'px';
    began = was || performance.now(); try { draw(); } finally { began = was; } el._stamp = stamp(); if (jobs.size) A.later('hold-' + el.id, free); else free();
  };
  A.later = (key, fn) => { jobs.delete(key); jobs.set(key, fn); if (jobOn) return; jobOn = true; if (document.hidden) setTimeout(work, 0); else requestAnimationFrame(() => setTimeout(work, 0)); };
  A.idle = fn => { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 4000 }); else setTimeout(fn, 200); };
  A.zoneOf = v => A.ZONES.find(z => v >= z.lo && v < z.hi);
  A.statusOf = vl => vl == null ? 'ok' : vl * 100 >= A.set.vlStop ? 'crit' : vl * 100 >= A.set.vlWarn ? 'warn' : 'ok';
  /* ---------- chiusura automatica della serie ----------
     La velocità limite è dell'esercizio (ex.vstop, m/s); la perdita di stop e le ripetizioni di fila valgono per tutti. */
  A.stopRule = (ex = A.exercise()) => { const v = ex.vstop, vl = A.set.stop.vl; return v > 0 || vl ? { v: v > 0 ? v : null, vl: vl ? A.set.vlStop / 100 : null, n: A.set.stop.n, metric: A.set.metric, exclPartial: A.set.exclPartial, minRom: A.set.minRom, romRef: A.romRef } : null; };
  /* ROM abituale: l'ultima serie di oggi con lo stesso esercizio, altrimenti l'ultima seduta */
  A.romRef = set => {
    const med = sets => { const r = sets.flatMap(s => s.reps.filter(q => !q.partial && !q.excl).map(q => q.rom)).filter(U.isNum); return r.length ? S.median(r) : 0; };
    const same = s => s !== set && s.athleteId === set.athleteId && s.exerciseId === set.exerciseId && s.reps.length > 1;
    const today = A.live ? A.live.sets.filter(same) : []; if (today.length) return med(today.slice(-1));
    const demo = !!A.live && A.live.source === 'demo'; let last = null;
    for (const s of A.sessions) if ((s.type || 'vbt') === 'vbt' && (s.source === 'demo') === demo && (!last || s.startedAt > last.startedAt) && s.sets.some(same)) last = s;
    return last ? med(last.sets.filter(same)) : 0;
  };
  A.stopLab = () => { const v = A.exercise().vstop, vl = A.set.stop.vl, p = []; if (v > 0) p.push('< ' + U.n(v, 2) + (vl ? '' : ' m/s')); if (vl) p.push('VL ' + A.set.vlStop + '%'); return p.join(' o ') || 'No'; };
  /* perché la serie si è chiusa */
  A.stopWhy = c => {
    const r = 'rip. ' + c.reps.join(' e '), two = c.reps.length > 1, pc = x => Math.round(x * 100) + '%';
    if (c.by === 'v') return two ? `${r} sotto ${U.n(c.lim, 2)} m/s` : `${r} a ${U.n(c.val, 2)} m/s, sotto ${U.n(c.lim, 2)}`;
    return two ? `${r} oltre VL ${pc(c.lim)}` : `${r} con VL ${pc(c.val)}, limite ${pc(c.lim)}`;
  };
  A.statusFill = s => s === 'crit' ? 'var(--crit)' : s === 'warn' ? 'var(--warn)' : 'var(--ink)';
  A.ordinal = (i, n) => { const k = n <= 1 ? 4 : Math.round(i / (n - 1) * 4); return `var(--o${k + 1})`; };

  /* ---------- tema ---------- */
  /* larghezza di un numero come «0,77» nel carattere in uso, in em: così il numero grande riempie lo schermo con qualsiasi carattere */
  A.fitBig = () => { const w = Math.max(...[...'0123456789'].map(c => C.tw(c, 100, 600))), r = (w * 3 + C.tw(',', 100, 600)) / 100; if (!(r > 0.6 && r < 4)) return; document.documentElement.style.setProperty('--r', r.toFixed(3)); document.documentElement.classList.toggle('wf', r > 1.85); };
  A.redraw = () => { C.redrawAll(); A.fitBig(); A.trace && A.trace.kick(); };
  A.applyTheme = () => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const t = A.set.theme === 'auto' ? (mq.matches ? 'dark' : 'light') : A.set.theme;
    document.documentElement.dataset.theme = t;
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#000000' : '#ffffff';
    A.redraw();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => A.set.theme === 'auto' && A.applyTheme());

  /* ---------- schermo acceso (Chrome chiude il Bluetooth a schermo spento) ---------- */
  let wl = null;
  A.wake = async (on) => {
    try {
      if (on && !wl && 'wakeLock' in navigator && document.visibilityState === 'visible') { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
      if (!on && wl) { await wl.release(); wl = null; }
    } catch (e) { wl = null; }
  };
  A.busy = () => A.enc.state !== 'off' || A.mat.state !== 'off' || !!A.demo.vbt || !!A.demo.mat;
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (A.busy()) A.wake(true); } else { A.saveDraft(true); if (ac && ac.state === 'running') ac.suspend(); } });
  addEventListener('pagehide', () => A.saveDraft(true));

  /* ---------- avvisi: suono, vibrazione, voce ---------- */
  let ac = null, voice = null, warm = false;
  const audio = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); if (ac.state === 'suspended') ac.resume(); return ac; };
  /* voce italiana, meglio se installata sul telefono: quelle in rete rispondono dopo e senza connessione tacciono */
  const pickVoice = () => { const v = (speechSynthesis.getVoices ? speechSynthesis.getVoices() : []).filter(x => /^it/i.test(x.lang)); voice = v.find(x => x.localService && x.default) || v.find(x => x.localService) || v[0] || null; };
  if ('speechSynthesis' in window) try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) { }
  /* suono e voce si preparano al primo tocco: così il primo avviso non arriva in ritardo */
  A.warmUp = () => { if (warm) return; warm = true; try { if (A.set.beep || A.set.call !== 'off') audio(); A.brew(); if (A.set.voice !== 'off' && 'speechSynthesis' in window) { pickVoice(); const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'it-IT'; if (voice) u.voice = voice; speechSynthesis.speak(u); } } catch (e) { } };
  A.beep = (kind) => {
    if (!A.set.beep) return;
    try {
      audio();
      const seq = kind === 'end' ? [[660, 0, 0.16], [520, 0.2, 0.16], [390, 0.4, 0.36]] : kind === 'crit' ? [[330, 0, 0.22], [330, 0.3, 0.22]] : kind === 'warn' ? [[620, 0, 0.14]] : [[880, 0, 0.07]];
      for (const [f, t0, d] of seq) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.connect(g); g.connect(ac.destination); const t = ac.currentTime + t0; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.start(t); o.stop(t + d + 0.02); }
    } catch (e) { }
  };
  /* segnali di inizio e fine serie (calls.js). Si preparano la prima volta e poi restano pronti */
  const ready = {}, half = {}; let sound = null, vol = null, turn = 0, brief = false, last = false;
  /* quale suono: quello che l'utente ha messo in questo tema, se c'è, al posto di quello di serie */
  const mine = id => id.startsWith('own:') ? PL.MySound.of[id.slice(4)] : null;
  const sig = kind => A.mySound(kind) ? 'own:' + A.set.call + ':' + kind : (PL.Calls.THEMES[A.set.call] || PL.Calls.THEMES.calcio)[kind];
  /* AudioBuffer pronto, oppure null: fischi e campana si calcolano (per non più di ms millisecondi), le voci si decodificano */
  const cook = (id, ms = 1 / 0) => {
    if (ready[id]) return ready[id];
    if (mine(id)) { const s = mine(id), n = s.pcm.length, b = ac.createBuffer(1, n, s.rate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = s.pcm[i] / 32768; return ready[id] = b; }
    if (PL.Calls.isVoice(id)) { half[id] = half[id] || ac.decodeAudioData(PL.Calls.voice(id)).then(b => ready[id] = b, () => ready[id] = cook(id === PL.Calls.THEMES.palestra.end || id === PL.Calls.THEMES.campioni.end ? 'three' : 'one')); return null; }
    const it = half[id] = half[id] || PL.Calls.steps(id), t0 = performance.now();
    for (;;) { const r = it.next(); if (r.done) { const b = ac.createBuffer(1, r.value.length, PL.Calls.RATE); b.copyToChannel(r.value, 0); return ready[id] = b; } if (performance.now() - t0 > ms) return null; }
  };
  /* si preparano al primo tocco, pochi millisecondi alla volta, quando il telefono è libero */
  const stir = (id, then) => A.idle(() => { let b = null; try { b = cook(id, 6); } catch (e) { return; } if (!b && !PL.Calls.isVoice(id)) stir(id, then); else if (then) then(); });
  A.brew = tap => { if (A.set.call === 'off' || !(ac || tap)) return; try { audio(); } catch (e) { return; } stir(sig('start'), () => stir(sig('end'))); };
  A.freshOwn = () => { for (const k of Object.keys(ready)) if (k.startsWith('own:')) delete ready[k]; A.brew(); };
  A.audio = audio;
  /* suona il segnale e restituisce il suo nome; se la voce non è ancora decodificata parte appena lo è */
  A.call = (kind, force) => {
    last = false; if (A.set.call === 'off' && !force) return '';
    const id = sig(kind), my = ++turn;
    const go = b => { if (my !== turn) return; sound = ac.createBufferSource(); vol = ac.createGain(); sound.buffer = b; sound.connect(vol); vol.connect(ac.destination); sound.start(); brief = true; };
    try { audio(); if (sound) sound.stop(); } catch (e) { }
    try { const b = cook(id); if (b) go(b); else half[id].then(go, () => { }); return id; } catch (e) { return ''; }
  };
  /* il suono di fine della serie viene dopo la velocità dell'ultima ripetizione (last: deve ancora suonare). Non suona più se intanto parte un altro segnale */
  const finale = () => { if (last) A.call('end'); };
  /* nessun segnale copre la ripetizione dopo: si spegne in un paio di decimi */
  const fadeOut = () => { if (!brief) return; brief = false; turn++; try { vol.gain.setTargetAtTime(0, ac.currentTime, 0.05); sound.stop(ac.currentTime + 0.3); } catch (e) { } };
  /* quanto dura il segnale, e dopo quanto può parlare la voce, in millisecondi */
  const lasts = (id, T) => { const s = mine(id); return (s ? s.pcm.length / s.rate : T[id]) * 1000; };
  A.callFree = id => id ? lasts(id, PL.Calls.FREE) : 800; /* ms dopo i quali la voce non copre il segnale */
  A.callMs = kind => A.set.call === 'off' ? 0 : lasts(sig(kind), PL.Calls.LEN);
  /* la voce. wait: millisecondi prima di parlare; then: che cosa fare quando ha finito. Una frase nuova prende il posto di quella in corso, e allora conta solo la fine della nuova */
  let sayT = 0, sayN = 0, utter = null; /* utter: Chrome a volte dimentica la frase prima di avvisare che è finita, se nessuno la tiene */
  A.say = (txt, wait, then) => { clearTimeout(sayT); const n = ++sayN; if (wait) sayT = setTimeout(() => talk(txt, n, then), wait); else talk(txt, n, then); };
  /* quanto può durare una frase al massimo, per i telefoni che non avvisano quando la voce ha finito: le cifre si leggono lunghe */
  const sayMax = t => 1200 + 75 * t.replace(/\d/g, 'cinque').replace(/,/g, ' virgola').length;
  const talk = (txt, n, then) => {
    let cap = 0; const done = () => { clearTimeout(cap); if (then && n === sayN) { const f = then; then = null; f(); } };
    try {
      if (!('speechSynthesis' in window)) { done(); return; } if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      const u = utter = new SpeechSynthesisUtterance(txt); u.lang = 'it-IT'; if (voice) u.voice = voice; u.rate = 1.1; if (then) { u.onend = u.onerror = done; cap = setTimeout(done, sayMax(txt)); } speechSynthesis.speak(u);
    } catch (e) { done(); }
  };
  /* o: closed, chiusa per velocità; goal, ultima delle previste; late, dopo una lunga pausa a serie finita; n, numero della serie; all: prova fino in fondo, il calo di velocità non fa dire stop */
  A.alertRep = (rep, vl, o = {}) => {
    fadeOut();
    const closed = o.closed, fin = closed || o.goal, call = A.set.call !== 'off', mode = A.set.voice, met = rep[A.set.metric], st = closed ? 'end' : rep.after ? 'crit' : o.all ? 'ok' : A.statusOf(vl); if (fin) last = call;
    if (A.set.vib && navigator.vibrate) { if (fin) navigator.vibrate(call && sig('end') === 'bell' ? [140, 160, 140, 160, 450] : [180, 120, 180, 120, 600]); else if (!rep.hole) navigator.vibrate(st === 'crit' ? [220, 90, 220] : st === 'warn' ? [130] : [40]); }
    if (o.late) A.toast(`Ripetizione aggiunta alla serie ${o.n}: per cominciarne un’altra tocca «Inizia serie ${o.n + 1}»`, 6000);
    if (rep.hole) A.toast('Ripetizione ' + rep.i + ': il sensore ha perso il segnale, non entra nei calcoli', 4500);
    const v = U.n(met, 2), open = 'serie ' + o.n + ' ancora aperta', end = (closed ? ', serie chiusa' : st === 'crit' ? ', stop' : '') + (o.late ? ', ' + open : '');
    const txt = mode === 'off' ? '' : rep.hole ? 'dati persi' : mode === 'mv' ? v + end : mode === 'cm' ? Math.round(met * 100) + end : mode === 'mvvl' ? v + (vl > 0.005 ? ', perdita ' + Math.round(vl * 100) + ' per cento' : '') + end
      : mode === 'alert' && (st !== 'ok' || o.late) ? (closed ? 'serie chiusa' : st === 'crit' ? 'stop' : st === 'warn' ? 'attenzione' : open) : '';
    /* a fine serie prima la velocità, che serve subito, poi il suono di fine. Se la voce non ha niente da dire il suono parte subito, al posto del segnale acustico */
    if (txt || !(fin && call)) A.beep(rep.hole ? 'warn' : !fin ? st : call ? 'ok' : 'end');
    if (txt) A.say(txt, 0, last ? finale : null); else if (fin) finale();
  };

  /* ---------- dispositivi ---------- */
  A.enc = new PL.QDevice('encoder');
  A.mat = new PL.MatSet();
  A.demo = { vbt: null, mat: null, stream: null }; A.demoSpeed = 1;
  A.encMode = 'vbt';
  A.matLog = [];
  A.updDev = () => {
    const put = (el, dev, demoOn, b) => {
      el.className = 'dv ' + (demoOn ? 'demo' : dev.state === 'on' ? 'on' : dev.state);
      const t = el.querySelector('small');
      t.textContent = demoOn ? ' demo' : dev.on && dev.on.length > 1 ? ' ×' + dev.on.length : dev.state === 'on' ? (U.isNum(dev.volts) ? ' ' + Math.round(PL.battPct(dev.volts)) + '%' : '') : dev.state === 'retry' ? ' …' : '';
      el.title = demoOn ? 'Dati simulati' : dev.state === 'on' ? dev.name + (U.isNum(dev.volts) ? ', batteria ' + U.n(dev.volts, 2) + ' V' : '') : dev.state === 'retry' ? 'Riconnessione in corso' : 'Non collegato';
    };
    put($('#dvEnc'), A.enc, !!A.demo.vbt, $('#dvEncB'));
    put($('#dvMat'), A.mat, !!A.demo.mat, $('#dvMatB'));
  };
  A.encLive = () => A.enc.state === 'on' || A.enc.state === 'retry' || !!A.demo.vbt;
  A.enc.addEventListener('state', e => {
    A.updDev();
    if (e.detail === 'on') { A.wake(true); A.toast('Encoder collegato: ' + A.enc.name); }
    if (e.detail === 'retry') { A.toast('Encoder scollegato: provo a riconnettermi'); A.resetStream(); }
    if (e.detail === 'off') { A.resetStream(); if (!A.busy()) A.wake(false); }
    A.views.live.refresh(); A.views.jump.refresh();
  });
  let lowB = false;
  A.enc.addEventListener('battery', () => { A.updDev(); const p = PL.battPct(A.enc.volts); if (p < 15 && !lowB) A.toast('Batteria dell’encoder quasi scarica: circa ' + Math.round(p) + '%', 5000); lowB = p < 15; });
  A.enc.addEventListener('samples', e => A.feed(e.detail));
  A.enc.addEventListener('packet', e => A.logPkt('enc', e.detail));
  let lowM = false;
  A.mat.addEventListener('battery', () => { A.updDev(); const p = PL.battPct(A.mat.volts); if (p < 15 && !lowM) A.toast('Batteria delle barre quasi scarica: circa ' + Math.round(p) + '%', 5000); lowM = p < 15; });
  /* barre: dati = pacchetti spontanei; quelli entro 400 ms da un comando sono risposte. I conti si tengono per ricevitore */
  const newStats = () => ({ n: 0, ack: 0, bat: 0, t0: Date.now(), tw: 0, last: null, lastAck: null, gt: 0, odd: null, oddN: 0, oddT: 0, seq: [], by: {} });
  A.matStats = newStats();
  A.matBy = u => { const k = u.key; return A.matStats.by[k] || (A.matStats.by[k] = { n: 0, ack: 0, last: null }); };
  A.probe = { on: false, acks: [] };
  A.mat.addEventListener('sent', e => { A.matStats.tw = e.detail.t; A.logPkt('out', { t: e.detail.t, u8: e.detail.u8, ch: 'inviato', unit: e.detail.unit }); });
  A.mat.addEventListener('state', e => {
    A.updDev();
    clearInterval(A.matTick);
    if (e.detail === 'on') {
      A.wake(true);
      A.matStats = newStats();
      A.matTick = setInterval(() => A.views.jump.diag(), 1000); A.gtLast = A.gtOut = null;
    } else if (e.detail === 'off') A.probe.on = false;
    A.views.jump.refresh();
  });
  A.mat.addEventListener('units', () => { A.updDev(); A.views.jump.refresh(); });
  A.mat.addEventListener('unit-on', async e => {
    const u = e.detail;
    A.toast('Ricevitore collegato: ' + A.mat.label(u));
    A.matStats.t0 = Date.now(); A.matStats.by[u.key] = { n: 0, ack: 0, last: null };
    /* comandi di avvio trovati in precedenza o letti da una registrazione */
    const seq = A.matCmds();
    if (!A.probe.on && seq.length && u.canWrite()) { await U.sleep(400); for (const c of seq) { await u.write(Uint8Array.from([].concat(c))); await U.sleep(150); } }
  });
  A.mat.addEventListener('packet', e => {
    const p = e.detail, st = A.matStats, by = st.by[p.dev] || (st.by[p.dev] = { n: 0, ack: 0, last: null });
    if (p.u8[0] === 0x21 && p.u8.length === 4) { st.bat++; by.ack++; }
    else if (p.t - st.tw < 400) { st.ack++; by.ack++; st.lastAck = p; }
    else {
      st.seq.push([p.u8, st.last ? p.t - st.last.t : 0]); if (st.seq.length > 5) st.seq.shift();
      st.n++; by.n++; st.last = by.last = p; const again = () => setTimeout(() => A.views.jump.refresh());
      /* i pacchetti del GT01 si riconoscono e non c'è niente da imparare; se arriva solo altro, dal terzo in poi si passa a imparare il formato dai valori del display */
      if (J.gt01(p.u8) || J.gtOff(p.u8) != null) { st.gt++; if (A.learn.on) { A.learn.stop(); again(); } }
      else { st.odd = p; st.oddT = st.oddT || p.t; if (!st.gt && !A.set.matMap && !A.learn.on && ++st.oddN >= 3 && p.t - st.oddT > 2000) { A.learn.start(true); again(); } }
    }
    A.logPkt('mat', p); A.onMatPacket(p.u8, p.t, p.dev); A.views.jump.diag();
  });
  A.logPkt = (who, p) => {
    if (who === 'enc' && p.u8[0] === 0x33 && A.matLog.length && A.matLog[A.matLog.length - 1].who === 'enc' && A.matLog[A.matLog.length - 1].u8[0] === 0x33) return;
    A.matLog.push({ who, t: p.t, u8: p.u8, ch: p.ch, unit: p.unit }); if (A.matLog.length > 3000) A.matLog.splice(0, 1000);
    A.views.more.onPacket && A.views.more.onPacket();
    A.learn.onPacket(who, p);
  };
  A.mapDesc = m => {
    const q = m.main.kind === 'tf' ? 'tempo di volo' : 'altezza';
    if (m.type === -1) return `testo, ${q} nel ${m.main.o + 1}° numero` + (m.tc ? `, contatto nel ${m.tc.o + 1}°` : '');
    return (m.type === -2 ? `pacchetti da ${m.len} byte` : 'pacchetti di tipo 0x' + m.type.toString(16).toUpperCase().padStart(2, '0')) + `, ${q} dal byte ${m.main.o} (${m.main.d})` + (m.tc ? `, contatto dal byte ${m.tc.o}` : '');
  };
  A.connect = async (role, all) => {
    if (!PL.QDevice.ok()) { A.sheet(noBtHtml()); return; }
    const dev = role === 'encoder' ? A.enc : A.mat;
    if (role === 'encoder') A.stopDemo('vbt'); else A.stopDemo('mat');
    try { if ((await dev.connect(all)) === false) A.toast('Questo ricevitore è già collegato: scegli l’altro nome', 4000); }
    catch (e) {
      if (e && e.picker && e.name === 'NotFoundError') { A.toast(all ? 'Nessun dispositivo scelto' : 'Nessun sensore scelto. Se non compare, usa «Mostra tutti i dispositivi».', 4200); }
      else { A.toast('Collegamento non riuscito: ' + PL.btWhy(e), 6000); }
      if (role === 'encoder') { dev.want = false; dev.emit('state', 'off'); } else dev.sync();
    }
  };
  /* sensore già scelto in questa pagina, o ricordato da Chrome dove lo permette (getDevices, ancora disattivato di serie) */
  A.knownDev = role => role === 'encoder' ? (A.enc.dev && A.enc.state === 'off' ? A.enc.dev : null) : A.mat.state === 'off' ? (A.mat.known(A.set.matMap)[0] || {}).dev || null : null;
  A.again = async role => {
    const dev = role === 'encoder' ? A.enc : A.mat, nm = (A.knownDev(role) || {}).name || 'il sensore';
    A.stopDemo(role === 'encoder' ? 'vbt' : 'mat');
    try { await (role === 'encoder' ? dev.again() : dev.again(A.set.matMap)); }
    catch (e) { A.toast(role === 'encoder' ? `Non trovo ${nm}: accendilo, tienilo fuori carica e chiudi FightTech, poi riprova` : `Non trovo ${nm}: accendi le barre e chiudi FightTech, poi riprova`, 5000); }
  };
  A.recall = async () => {
    try {
      if (!PL.QDevice.ok() || !navigator.bluetooth.getDevices) return;
      for (const d of await navigator.bluetooth.getDevices()) { if (/^\$ENC/.test(d.name || '')) { if (!A.enc.dev) { A.enc.dev = d; A.enc.name = d.name; } } else if (/^(\$|VBTJUMP)/i.test(d.name || '')) { const u = A.mat._unit(d); u.dev = d; u.name = d.name; } }
      if (!A.live) L.refresh(); JV.refresh();
    } catch (e) { }
  };
  function noBtHtml() {
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
    return `<h3>Bluetooth non disponibile</h3><p>${ios ? 'Su iPhone e iPad Safari e Chrome non supportano Web Bluetooth. Puoi usare i dati simulati o aprire PalmLab da un telefono Android o da un computer con Chrome.' : location.protocol === 'file:' ? 'Apri PalmLab dall’indirizzo https (GitHub Pages): da file locale Chrome può bloccare il Bluetooth.' : 'Serve Chrome (o Edge) su Android, Windows, macOS o ChromeOS, con il Bluetooth acceso.'}</p><div class="foot"><button class="b pri" onclick="document.getElementById('sheet').close()">Ho capito</button></div>`;
  }

  /* ---------- flusso dell'encoder ---------- */
  A.engine = new PL.RepEngine({}, { phase: ph => A.onPhase(ph) });
  A.jdet = new J.EncoderJumpDetector({}, { jump: r => A.onEncJump(r) });
  /* il flusso ricomincia da zero: la ripetizione in corso si chiude e le fasi evidenziate nella traccia non valgono più */
  A.resetStream = () => { A.engine.flush(); A.engine.reset(); A.jdet.reset(); A.shades = []; };
  A.applyDetCfg = () => {
    A.engine.setCfg({ minRom: A.set.minRom, minPv: A.set.minPv * 1000, fc: A.set.fc });
  };
  let still = 0, lastP = 0;
  A.feed = (samples) => {
    if (A.encMode === 'jump') { for (const [p, v] of samples) A.jdet.push(p, v); return; }
    for (const [p, v] of samples) { if (v || p !== lastP) still = 0; else still++; lastP = p; }
    A.engine.packet(samples);
    /* a bilanciere fermo la traccia è già una linea piatta: ridisegnarla consumerebbe batteria per tutto il recupero */
    if (still < 840) A.views.live.trace();
  };
  /* ---------- quello che si registra non cambia guardando altro ----------
     Con un sensore collegato o una seduta aperta, uscendo da Live o da Salti si ricorda chi si sta misurando e con quale esercizio: nelle altre sezioni si può
     scegliere un altro atleta o un altro esercizio, le ripetizioni e i salti che arrivano intanto restano al loro posto, e rientrando la scelta torna com'era */
  A.rec = null; A.recJ = null;
  const known = id => A.ath.some(a => a.id === id);
  A.park = r => {
    if (A.route === 'live' && r !== 'live') A.rec = A.live || A.encLive() ? { a: A.set.athleteId, e: A.set.exerciseId } : null;
    if (A.route === 'jump' && r !== 'jump') A.recJ = A.js && A.js.jumps.length ? A.js.athleteId : A.mat.state !== 'off' || A.demo.mat || A.encMode === 'jump' ? A.set.athleteId : null;
    const a0 = A.set.athleteId, e0 = A.set.exerciseId;
    if (r === 'live' && A.rec) { if (A.live || A.encLive()) { if (known(A.rec.a)) A.set.athleteId = A.rec.a; if (A.ex.some(e => e.id === A.rec.e)) A.set.exerciseId = A.rec.e; } A.rec = null; }
    if (r === 'jump') { const id = A.js && A.js.jumps.length ? A.js.athleteId : A.recJ; if (known(id)) A.set.athleteId = id; A.recJ = null; }
    if (a0 !== A.set.athleteId || e0 !== A.set.exerciseId) A.savePref();
  };
  A.ctx = () => {
    const ex = A.exercise(A.rec && A.rec.e), at = A.athlete(A.rec && A.rec.a);
    return { athleteId: at.id, exerciseId: ex.id, load: A.set.load, dir: ex.dir, setGap: A.set.setGap, bodyMass: at.mass || 0, bwPct: ex.bw || 0, partialPct: A.set.partialPct / 100, stop: A.stopRule(ex), goal: A.goal(ex.id), exclPartial: A.set.exclPartial, romRef: A.romRef, minRom: A.set.minRom, vt: A.evalv.tag(at.id, ex.id) };
  };
  const newLive = () => { A.live = new PL.LiveSession({ ctx: A.ctx }); A.live.source = A.demo.vbt ? 'demo' : 'live'; };
  /* inizio della serie: il segnale, e da qui le ripetizioni sono sue finché non si tocca l'inizio della prossima */
  A.startSet = auto => {
    if (!A.encLive()) { A.toast('Collega prima l’encoder'); return; }
    if (A.live && A.live.waiting && Date.now() - A.live.go < 700) return; /* doppio tocco */
    A.engine.flush(); if (!A.live) newLive(); A.evalv.apply(); A.evalv.flip();
    A.live.start(); A.call('start'); if (A.set.vib && navigator.vibrate) navigator.vibrate(350);
    if (!auto) { if (A.demo.stream) A.demo.stream.go(); if (scrollY > 0) scrollTo(0, 0); }
    L.onRep();
  };
  A.live = null; A.shades = [];
  A.onPhase = (ph) => {
    if (!A.live) newLive();
    const acc = A.live.addPhase(ph);
    for (const { set, rep, closed, goal, late } of acc) {
      A.shades.push([rep.idx, rep.idx + Math.round(rep.dur / PL.DT)]); if (A.shades.length > 30) A.shades.shift();
      const vl = PL.liveVL(set, { metric: A.set.metric, exclPartial: A.set.exclPartial })[rep.i];
      A.alertRep(rep, vl, { closed, goal, late, n: set.n, all: !!set.vt && set.vt.k === 'rep' });
      if (closed && A.demo.vbt && A.demo.stream) A.demo.stream.endSet();
    }
    if (acc.length) { L.onRep(); A.saveDraft(); }
  };
  /* bozza della seduta in corso: si riscrive dopo ogni ripetizione, così una chiusura improvvisa non fa perdere niente.
     Se c'è ancora la bozza di prima (domanda chiusa senza scegliere), prima di sostituirla la si mette nello storico. */
  let draftT = 0; A.oldDraft = null;
  A.keepOldDraft = async () => { const d = A.oldDraft; if (!d) return; await A.saveDraftAs(d); A.oldDraft = null; A.toast('La sessione rimasta in sospeso è nello storico', 4000); };
  A.saveDraftAs = async d => { for (const s of [d.vbt, d.jump]) if (s && (s.sets || s.jumps).length) { if (!s.athleteId) s.athleteId = ((s.sets || [])[0] || {}).athleteId || A.set.athleteId; A.addSession(await DB.saveSession(s)); } };
  A.saveDraft = (now) => {
    clearTimeout(draftT);
    if (!A.live && !A.js) return;
    const doIt = async () => {
      if (!A.live && !A.js) return;
      await A.keepOldDraft();
      await DB.put('kv', { k: 'draft', at: Date.now(), vbt: A.live ? Object.assign(A.live.toJSON(), { source: A.live.source }) : null, jump: A.js && A.js.jumps.length ? A.js : null });
    };
    if (now) doIt().catch(() => {}); else draftT = setTimeout(() => doIt().catch(() => {}), 1200);
  };
  A.dropDraft = async () => { clearTimeout(draftT); if (A.live || (A.js && A.js.jumps.length)) A.saveDraft(true); else await DB.del('kv', 'draft').catch(() => {}); };
  /* salvataggio non riuscito (spazio finito, archivio bloccato): la seduta resta aperta e si può scaricare */
  A.saveFailed = (s, e, again) => A.sheet(`<h3>Sessione non salvata</h3><p>${e && e.name === 'QuotaExceededError' ? 'Lo spazio sul dispositivo è finito.' : 'L’archivio del browser non risponde (' + esc(e && e.message || e) + ').'} La sessione è ancora aperta: libera spazio e riprova, oppure scaricala e ripristinala più tardi da Altro › Dati.</p><div class="foot"><button class="b" data-x="dl">Scarica la sessione</button><button class="b pri" data-x="re">Riprova</button></div>`, el => {
    el.querySelector('[data-x=dl]').onclick = () => PL.download('palmlab-sessione-' + U.dayKey(s.startedAt) + '.json', JSON.stringify({ app: 'PalmLab', v: 1, at: Date.now(), athletes: A.ath, exercises: A.ex, exSeed: LS.get('exSeed', 0), sessions: [DB.plain(s)] }), 'application/json');
    el.querySelector('[data-x=re]').onclick = () => { A.closeSheet(); again(); };
  });
  A.finishLive = async () => {
    A.engine.flush();
    if (!A.live) return;
    const L0 = A.live, count = x => x.sets.reduce((n, q) => n + q.reps.length, 0); let s = L0.toJSON();
    if (s.sets.length) {
      let a, n;
      /* se arriva una ripetizione mentre si scrive, si riscrive */
      do { s = Object.assign(L0.toJSON(), { source: L0.source, athleteId: L0.toJSON().sets[0].athleteId }); n = count(s); try { a = await DB.saveSession(s); } catch (e) { A.saveFailed(s, e, A.finishLive); return; } } while (count(L0) > n);
      A.addSession(a); A.toast('Sessione salvata: ' + s.sets.length + ' serie, ' + U.many(s.sets.reduce((n, x) => n + x.reps.length, 0), 'ripetizione', 'ripetizioni')); A.keepSafe();
    }
    if (A.live === L0) { A.live = null; A.shades = []; A.evalv.close(); }
    await A.dropDraft();
    L.render();
  };
  /* chiede a Chrome di non cancellare l'archivio quando manca spazio */
  A.keepSafe = async () => { try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) { } };

  /* ---------- salti ---------- */
  A.js = null;
  A.ensureJS = () => { if (!A.js) A.js = { id: U.uid(), type: 'jump', athleteId: A.recJ || A.set.athleteId, startedAt: Date.now(), jumps: [] }; return A.js; };
  A.addJump = (j) => {
    const jp = A.set.jump; j.t = j.t || Date.now(); j.test = j.test || jp.test; if (A.evalv.gate(j)) return;
    const s = A.ensureJS(), at = A.athlete(s.athleteId), TT = J.TESTS[j.test];
    if (TT.box) j.boxH = jp.boxH;
    if (TT.side) j.side = j.side || jp.side;
    if (jp.load > 0) j.load = jp.load;
    J.enrich(j, { offsetCm: A.offOf(at.id), mass: at.mass ? at.mass + (j.load || 0) : 0 });
    s.jumps.push(j); A.evalv.after(j); if (TT.rb) { const R = J.runs(s.jumps.filter(q => q.test === j.test)); J.runCheck(R[R.length - 1]); if (j.src !== 'manual') hop(); }
    if (A.set.vib && navigator.vibrate && !TT.rb) navigator.vibrate(60);
    const [word, wait] = A.evalv.voice(j); if (word && A.set.voice !== 'off' && !(j.excl && !TT.rb)) A.say(word, wait);
    A.views.jump.onJump(); A.views.jump.reveal(s.jumps.length === 1); A.saveDraft();
  };
  /* mentre si rimbalza si aggiornano solo i numeri: i grafici arrivano a prova finita, due secondi e mezzo dopo l'ultimo rimbalzo */
  A.hopping = false; let hopT = 0; const hop = () => { A.hopping = true; clearTimeout(hopT); hopT = setTimeout(() => { A.still(); A.evalv.ended(); A.views.jump.onJump(); }, 2500 / (A.demo.mat ? A.demoSpeed : 1)); };
  A.still = () => { clearTimeout(hopT); A.hopping = false; };
  /* seduta passata a un altro atleta, o massa corporea appena scritta: si rifanno i valori che dipendono da chi salta */
  A.reJump = s => { const at = A.ath.find(a => a.id === s.athleteId) || {}; for (const j of s.jumps) { for (const k of ['k', 'fm', 'pp', 'bm']) delete j[k]; J.enrich(j, { offsetCm: A.offOf(s.athleteId), mass: at.mass ? at.mass + (j.load || 0) : 0 }); } };
  A.onEncJump = (r) => A.addJump({ src: 'encoder', tf: r.tf, tc: J.gtContact(A.set.jump.test, r.tc), short: J.gtShort(A.set.jump.test, r.tc) ? 1 : undefined, cmDepth: r.cmDepth, ttt: r.ttt, vto: r.vto, hTot: r.hTot, hpo: U.isNum(r.hpo) ? r.hpo : undefined });
  /* ---------- GT01: volo e contatto (vedi J.gt01) ---------- */
  A.gtLast = null; let gtCt = null; /* contatto annunciato allo stacco */
  /* ultimo stacco senza atterraggio: { t, c: contatto in ms }. Prima del primo salto si spiega; dopo è solo chi esce dalle barre */
  A.gtOut = null; let outT = 0;
  const PLACE = 'Metti la barra corta di fronte alla metà di quella lunga, stai vicino a quella lunga con tutti e due i piedi in mezzo, e salta sul posto.';
  /* riempie il salto dai due numeri grezzi; false se il volo non può essere un salto */
  A.gtFill = (j, ord) => {
    const r = J.gtRead(j.raw, ord); j.ord = ord; if (!r) return false;
    for (const k of ['h', 'tc', 'rsi', 'rsiR', 'k', 'fm', 'pp', 'short']) delete j[k];
    j.tf = r.tf; const tc = J.gtContact(j.test, r.tc); if (tc) j.tc = tc; else if (J.gtShort(j.test, r.tc)) j.short = 1;
    return true;
  };
  /* salti da fermo: voli già fatti dall'atleta con lo stesso test o, se sono pochi, con CMJ, SJ e Abalakov insieme */
  const STILL = ['CMJ', 'SJ', 'ABK'];
  A.gtOdd = j => {
    if (!STILL.includes(j.test) || A.set.jump.load > 0) return false; const id = A.js && A.js.athleteId || A.recJ || A.set.athleteId;
    const js = A.sessions.filter(s => s.type === 'jump' && s.athleteId === id && s.source !== 'demo').sort((a, b) => b.startedAt - a.startedAt).slice(0, 40).flatMap(s => s.jumps.filter(q => !q.excl && !(q.load > 0) && q.tf > 0)), tf = f => js.filter(f).map(q => q.tf), own = tf(q => q.test === j.test);
    return J.gtOdd(j.tf, own.length < 6 ? tf(q => STILL.includes(q.test)) : own);
  };
  /* rilegge i salti già registrati quando cambia la lettura; con `all` anche quelli in archivio */
  A.gtRedo = async (ord, all) => {
    const id = ord;
    const fix = s => {
      const at = A.ath.find(a => a.id === s.athleteId) || {}, was = s.jumps.concat(s.odd || []).sort((a, b) => a.t - b.t); s.jumps = []; s.odd = [];
      for (const j of was) {
        if (j.raw && j.ord !== id) { if (!A.gtFill(j, ord)) { s.odd.push(j); continue; } J.enrich(j, { offsetCm: A.offOf(s.athleteId), mass: at.mass ? at.mass + (j.load || 0) : 0 }); }
        else if (j.raw && !J.gtRead(j.raw, ord)) { s.odd.push(j); continue; }
        s.jumps.push(j);
      }
    };
    const need = s => s.jumps.concat(s.odd || []).some(j => j.raw && j.ord !== id);
    if (A.js && need(A.js)) { fix(A.js); A.saveDraft(); A.views.jump.refresh(); }
    if (all) for (const s of A.sessions.filter(s => s.type === 'jump' && need(s))) { fix(s); try { A.addSession(await DB.saveSession(s)); } catch (e) { A.toast('Una seduta in archivio non è stata aggiornata: ' + (e && e.message || e), 5000); } }
  };
  A.gtJump = q => {
    /* il pacchetto dello stacco dice quale dei due numeri è il contatto */
    clearTimeout(outT); A.gtOut = null; const seen = J.gtSeen(q, gtCt); gtCt = null; if (seen && seen !== A.set.matOrd) { A.set.matOrd = seen; A.save(); A.gtRedo(seen, true); }
    const j = { src: 'mat', raw: q, t: Date.now(), test: A.set.jump.test }, good = A.gtFill(j, A.set.matOrd);
    A.gtLast = { q, t: j.t, ok: good }; if (!good) { A.views.jump.refresh(); return; }
    if (A.gtOdd(j)) j.excl = true; A.addJump(j);
    if (j.excl) A.toast(U.n(j.h * 100, 1) + ' cm è fuori scala per te: non lo conto. Se era un salto vero tocca «includi» nell’elenco', 6000);
  };
  /* tutti i salti di oggi di un atleta, in ogni seduta: si tolgono dai calcoli con un tocco e si rimettono con un altro.
     dx segna quelli tolti così, per non rimettere anche gli esclusi uno per uno */
  A.dayJumps = ath => { const k = U.dayKey(Date.now()), on = s => s && s.type === 'jump' && s.athleteId === ath && U.dayKey(s.startedAt) === k, ss = A.sessions.filter(on); if (on(A.js)) ss.push(A.js); return { ss, js: ss.flatMap(s => s.jumps) }; };
  A.dayBtn = ath => { const { js } = A.dayJumps(ath), n = js.filter(j => !j.excl).length, x = js.filter(j => j.dx).length; return n || x ? `<button class="lnk" data-act="jday" data-ath="${esc(ath)}">${n ? `Escludi i salti di oggi (${n})` : `Rimetti i salti di oggi (${x})`}</button>` : ''; };
  A.dayExcl = async ath => {
    const { ss, js } = A.dayJumps(ath), off = js.some(j => !j.excl); let n = 0; for (const j of js) if (off ? !j.excl : j.dx) { j.excl = off; if (off) j.dx = 1; else delete j.dx; n++; }
    try { for (const s of ss) if (s === A.js) A.saveDraft(true); else A.addSession(await DB.saveSession(s)); } catch (e) { A.toast('Modifica non salvata: ' + (e && e.message || e), 5000); }
    A.touch(); A.toast(off ? `${n === 1 ? 'Un salto escluso' : n + ' salti esclusi'} dai calcoli` : `${n === 1 ? 'Un salto rimesso' : n + ' salti rimessi'} nei calcoli`); if (A.route === 'jump') A.views.jump.refresh(); else A.views[A.route].show();
  };
  /* il volo viene dalle barre; se il display segna un'altezza diversa cambia solo quanto si somma */
  A.gtAsk = () => {
    const js = (A.js ? A.js.jumps : []).filter(j => j.src === 'mat' && j.tf > 0), j = js[js.length - 1]; if (!j) { A.toast('Fai un salto e riprova'); return; }
    const f = J.flight(j) * 100, me = A.athlete(A.js.athleteId), own = me.toe > 0, off = A.offOf(me.id);
    A.sheet(`<h3>Altezza diversa dal display?</h3><p>Ultimo salto: volo di ${U.int(j.tf * 1000)} ms, cioè ${U.n(f, 1)} cm${off > 0 ? `, più ${A.fmt.kg(off)} cm di salita sulle punte: ${U.n(j.h * 100, 1)} cm` : ''}.</p>
      <div class="form" style="grid-template-columns:1fr"><label class="fld"><span>Il display segna (cm)</span><input id="gtD" inputmode="decimal"></label></div>
      <p class="hint">Il tempo di volo non cambia. PalmLab adatta i centimetri da sommare e ricalcola tutto lo storico.</p>
      <div class="foot"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Usa il display</button></div>`, el => {
      el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      el.querySelector('[data-x="1"]').onclick = () => {
        const v = U.parseNum($('#gtD').value); if (!(v > 0)) { A.toast('Scrivi l’altezza in cm'); return; }
        /* il display tronca o arrotonda: vicino a un numero intero si prende quello */
        let d = v - f; if (Math.abs(d - Math.round(d)) <= 0.25) d = Math.round(d); d = Math.round(d * 10) / 10 || 0;
        if (d < 0 || d > 15) { A.toast(`Tra ${U.n(v, 1)} e il volo ci sono ${U.n(d, 1)} cm: controlla che sia l’ultimo salto`, 5000); return; }
        if (own) me.toe = d || undefined; else { A.set.jump.off = d; A.set.offMine = true; } A.save(); A.levelAll(); A.closeSheet(); A.views.jump.refresh(); A.toast(d ? `Ora sommo ${A.fmt.kg(d)} cm al volo` : 'Ora mostro solo il volo');
      };
    });
  };
  let lastMat = { key: '', t: 0, dev: null };
  A.onMatPacket = (u8, t, dev) => {
    const map = A.demo.mat ? PL.Demo.matMap : A.set.matMap;
    /* con due ricevitori collegati conta solo quello del formato: per identificativo o, dopo un riavvio di Chrome, per nome */
    if (map && dev && A.mat.on.length > 1) { const m = A.mat.on.find(u => u.key === map.dev) || (map.name && A.mat.on.find(u => u.name === map.name)); if (m && m.key !== dev) return; }
    const c = A.demo.mat ? null : J.gtOff(u8); if (c != null) {
      A.evalv.off(c); gtCt = c; A.gtOut = { t, c }; clearTimeout(outT); outT = setTimeout(() => { if (!A.gtLast && A.gtOut && A.route === 'jump') { A.toast('Stacco visto, atterraggio no: resta tra le barre quando atterri', 4000); A.views.jump.diag(); } }, 1800); return;
    }
    const q = A.demo.mat ? null : J.gt01(u8), d = q ? null : J.decodeMat(u8, map); if (!d && !q) return;
    /* lo stesso salto può arrivare due volte (due ricevitori, o la stessa notifica ripetuta), ma mai prima che siano passati contatto e volo:
       nei rimbalzi veloci la finestra si accorcia, altrimenti due rimbalzi uguali di fila diventerebbero uno */
    const key = Array.from(u8).join(','), dt = t - lastMat.t, cyc = 0.6 * (q ? q[0] + q[1] : (d.tf + (d.tc || 0)) * 1000);
    if ((key === lastMat.key && dt < U.clamp(cyc, 60, 600)) || (dev !== lastMat.dev && dt < U.clamp(cyc, 60, 350))) return;
    lastMat = { key, t, dev };
    if (q) A.gtJump(q); else { const id = A.set.jump.test; A.addJump({ src: A.demo.mat ? 'demo' : 'mat', tf: d.tf, tc: J.gtContact(id, d.tc), short: J.gtShort(id, d.tc) ? 1 : undefined }); }
  };
  A.finishJump = async () => {
    if (!A.js || !A.js.jumps.length) return; A.still();
    const s = A.js; s.endedAt = Date.now(); s.source = s.jumps.some(j => j.src === 'demo') ? 'demo' : 'live';
    let a; try { a = await DB.saveSession(s); } catch (e) { A.saveFailed(s, e, A.finishJump); return; }
    A.addSession(a); if (A.js === s) A.js = null; A.toast('Sessione di salti salvata: ' + U.many(s.jumps.length, 'salto', 'salti')); A.keepSafe();
    await A.dropDraft();
    JV.render();
  };

  /* ---------- apprendimento del formato delle barre ---------- */
  A.learn = {
    on: false, auto: false, wins: [], cur: [],
    /* auto: avviato perché i dati non sono quelli del GT01; se poi arrivano quelli giusti si ferma da solo. L'ultimo dato, se recente, è il primo salto */
    start(auto) { const l = A.matStats.last; this.on = true; this.auto = !!auto; this.wins = []; this.cur = []; if (!auto && l && Date.now() - l.t < 60000) for (const p of A.matLog) if (l.t - p.t < 1500) this.onPacket(p.who, p); },
    stop() { this.on = false; },
    onPacket(who, p) { if (!this.on || who !== 'mat') return; if (p.u8[0] === 0x21 && p.u8.length === 4) return; this.cur.push({ u8: p.u8, dev: p.dev, unit: p.unit }); },
    mark(ref) { this.wins.push({ ref, pkts: this.cur }); this.cur = []; },
    /* un ricevitore alla volta: vince quello che riproduce i valori del display con l'errore minore */
    run() {
      const devs = [...new Set(this.wins.flatMap(w => w.pkts.map(p => p.dev)))];
      const rs = devs.map(dev => { const r = J.learn(this.wins.map(w => ({ ref: w.ref, pkts: w.pkts.filter(p => p.dev === dev).map(p => p.u8) }))); if (r.ok) { r.map.dev = dev; r.err = r.res[r.map.main.kind][0].err; } return r; });
      return rs.filter(r => r.ok).sort((a, b) => a.err - b.err)[0] || rs[0] || { ok: false, why: 'nessun pacchetto ricevuto' };
    }
  };

  /* ---------- demo ---------- */
  A.startDemo = (kind) => {
    if (kind === 'vbt') {
      if (A.enc.state === 'on') { A.toast('Scollega prima l’encoder per usare i dati simulati'); return; }
      A.stopDemo('vbt');
      PL.Demo.seed(Date.now() % 100000 + 1);
      /* chi si allena per finta fa come dal vero: parte al segnale, fa le ripetizioni previste, poi recupera. Se nessuno tocca «Inizia serie» riparte da solo dopo venti secondi */
      const st = new PL.Demo.VbtStream(PL.Demo.squatScript(A.goal('bsq')), { gate: 2000 });
      const prep = load => { if (A.rec) A.rec.e = 'bsq'; else A.set.exerciseId = 'bsq'; if (load && !A.evalv.active()) A.set.load = load; A.views.live.syncCtx(); };
      st.plan = s => { A.evalv.apply(); const l = A.set.load, g = A.goal('bsq'); return Object.assign({}, s, l !== s.load ? { load: l, mv: U.clamp(1.77 - 0.0125 * l, 0.2, 1.5) } : {}, g > 0 && g !== s.goal ? { reps: g, partialAt: 0 } : {}); };
      st.onSet = (s, i) => { prep(i ? 0 : s.load); if (!(A.live && A.live.waiting)) A.startSet(true); return A.callMs('start') / 10 * A.demoSpeed; };
      st.onSetEnd = (i, next) => { if (next) prep(next.load); };
      prep(st.script[0].load);
      A.demo.stream = st;
      A.demo.vbt = setInterval(() => {
        if (st.done && !st.seg.length && !st.cur) { A.feed(st.next20()); return; }
        const u8 = PL.Demo.packet(st.next20());
        A.logPkt('enc', { t: Date.now(), u8, ch: 'demo' });
        const r = PL.parseEncoder(u8); A.feed(r.s);
      }, 200 / A.demoSpeed);
      A.wake(true); A.updDev(); A.views.live.render();
      A.toast('Dati simulati: squat a 60, 80, 100 e 110 kg');
    } else {
      A.stopDemo('mat');
      let seq = 0, k = 0, was = '';
      const tick = () => {
        /* nella prova a tempo la serie comincia dal via, e a prova finita ci si ferma */
        const jp = A.set.jump, st = A.evalv.r.st; if (jp.test !== was || st === 'arm') k = 0; was = jp.test; if (jp.test === 'RJ' && st === 'done') { A.demo.mat = setTimeout(tick, 500); return; }
        const q = PL.Demo.jump(jp.test, k, { load: jp.load, box: jp.boxH, side: jp.side, mass: A.athlete(A.js ? A.js.athleteId : null).mass }), u8 = PL.Demo.matPacket(q.tf, q.tc, seq++);
        const t = Date.now(); A.logPkt('mat', { t, u8, ch: 'demo' }); A.onMatPacket(u8, t); k = q.last ? 0 : k + 1;
        A.demo.mat = setTimeout(tick, q.wait / A.demoSpeed);
      };
      A.demo.mat = setTimeout(tick, 1200);
      A.wake(true); A.updDev(); A.views.jump.refresh();
      A.toast('Barre simulate: i salti arrivano da soli');
    }
  };
  A.stopDemo = (kind) => {
    if (kind === 'vbt' && A.demo.vbt) { clearInterval(A.demo.vbt); A.demo.vbt = null; A.resetStream(); if (!A.busy()) A.wake(false); A.updDev(); A.views.live && A.views.live.refresh(); }
    if (kind === 'mat' && A.demo.mat) { clearTimeout(A.demo.mat); A.demo.mat = null; if (!A.busy()) A.wake(false); A.updDev(); A.views.jump && A.views.jump.refresh(); }
  };

  /* ---------- foglio del dispositivo ---------- */
  /* registrazione Bluetooth di Android fatta mentre si usa FightTech: dice a quale ricevitore collegarsi e con quali comandi */
  A.recSheet = () => {
    if (typeof DecompressionStream === 'undefined') { A.toast('Aggiorna Chrome: questa versione non sa aprire il file'); return; }
    A.sheet(`<h3>Registrazione di FightTech</h3><p>Android sa registrare il traffico Bluetooth. Dal file PalmLab ricava a quale ricevitore si collega FightTech e quali comandi gli manda, e poi fa lo stesso.</p>
      <ol class="steps"><li>Impostazioni › Informazioni sul telefono: tocca 7 volte <b>Numero build</b>.</li><li>In <b>Opzioni sviluppatore</b> attiva il log <b>HCI Bluetooth</b> (completo, non filtrato). Poi spegni e riaccendi il Bluetooth.</li><li>Apri FightTech, collega le barre, fai tre salti e chiudi FightTech.</li><li>Di nuovo in <b>Opzioni sviluppatore</b>, crea una <b>segnalazione di bug</b> e salva il file .zip sul telefono. Ci mette qualche minuto.</li><li>Scegli qui il file: PalmLab ne legge solo il traffico Bluetooth, sul telefono. Lo .zip contiene dati privati, non mandarlo a nessuno.</li></ol>
      <div id="recOut"></div><div class="foot"><button class="b" data-x="0">Chiudi</button><label class="b pri" id="recL"><span>Scegli il file</span><input type="file" id="recF" hidden></label></div>`, el => {
      el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      const out = el.querySelector('#recOut'), hx = c => c.map((b, i) => (i ? ' ' : '0x') + b.toString(16).toUpperCase().padStart(2, '0')).join('');
      const bad = t => { out.innerHTML = `<p class="tag crit" style="font-size:20px;margin-top:14px;white-space:normal"><i></i>Niente da usare</p><p class="hint">${t}</p>`; };
      el.querySelector('#recF').onchange = async e => {
        const f = e.target.files[0]; if (!f) return; e.target.value = '';
        for (const x of el.querySelectorAll('h3 + p, .steps')) x.hidden = false;
        out.innerHTML = '<p class="hint" style="margin-top:14px">Leggo il file…</p>';
        let r; try { r = await PL.Snoop.read(f); } catch (err) { bad('Non riesco a leggere il file: ' + esc(err.message || err) + '.'); return; }
        const devs = r.devs.filter(d => !d.enc);
        if (!r.logs) { bad('Nel file non c’è la registrazione Bluetooth. Controlla che la voce HCI fosse attiva e di aver spento e riacceso il Bluetooth prima dei salti, poi rifai la segnalazione.'); return; }
        if (!devs.length) { bad(r.cut ? 'La registrazione è filtrata: in Opzioni sviluppatore scegli quella completa e rifalla.' : 'Nella registrazione non ci sono le barre: collega le barre a FightTech dopo aver riacceso il Bluetooth e rifalla.'); return; }
        for (const x of el.querySelectorAll('h3 + p, .steps')) x.hidden = true;
        const lab = el.querySelector('#recL'); lab.classList.remove('pri'); lab.firstElementChild.textContent = 'Altro file';
        const show = i => {
          const s = devs[i], d0 = s.data[0];
          out.innerHTML = `${devs.length > 1 ? `<label class="fld" style="margin-top:14px"><span>Dispositivo nella registrazione</span><select id="recD">${devs.map((d, k) => `<option value="${k}"${k === i ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</select></label>` : ''}
            <p class="tag ${d0 ? 'ok' : 'warn'}" style="margin:4px 0 0;white-space:normal"><i></i>FightTech si collega a «${esc(s.name)}»</p>
            <p style="margin-top:8px">Comandi: ${s.cmds.length ? s.cmds.map(hx).join(', ') : 'nessuno, le barre mandano i dati da sole'}. ${d0 ? 'Dati ricevuti: ' + s.data.length + ' pacchetti, il primo è <span class="mono">' + U.hex(d0.u8, 14) + '</span>.' : 'Nessun dato dalle barre: rifai la registrazione con almeno tre salti.'}</p>
            <div class="row">${d0 ? '<button class="b pri" data-x="use">Fai come FightTech</button>' : ''}<button class="b" data-x="txt">Salva il traffico</button></div><p class="small" style="margin-top:10px">Alla fine disattiva il log HCI in Opzioni sviluppatore.</p>`;
          const sel = out.querySelector('#recD'); if (sel) sel.onchange = () => show(+sel.value);
          out.querySelector('[data-x=txt]').onclick = () => PL.download('palmlab-traffico-fighttech-' + U.dayKey(Date.now()) + '.txt', PL.Snoop.text(s), 'text/plain');
          const use = out.querySelector('[data-x=use]'); if (use) use.onclick = async () => {
            const known = PL.EXTRA_SERVICES, more = PL.parseUuids((A.set.btExtra || '') + ' ' + s.svcs.filter(u => !known.includes(u)).join(' ')).ok;
            A.set.matRec = { name: s.name, cmds: s.cmds, tx: s.tx, at: Date.now() }; A.set.btExtra = [...new Set(more)].join(', '); A.set.jump.src = 'mat'; A.save(); A.applyMat();
            A.closeSheet(); A.probe = { on: false, acks: [] };
            await A.mat.disconnect(); A.go('jump'); A.toast('Salvato: ora collega «' + s.name + '»', 5000);
          };
        };
        show(0);
      };
    });
  };
  A.devSheet = (role) => {
    const enc = role === 'encoder', dev = enc ? A.enc : A.mat, demoOn = enc ? !!A.demo.vbt : !!A.demo.mat, known = A.knownDev(role);
    const st = demoOn ? 'Dati simulati in corso' : dev.state === 'on' ? 'Collegato: ' + esc(dev.name) : dev.state === 'retry' ? 'Riconnessione a ' + esc(dev.name) + '…' : dev.state === 'connecting' ? 'Collegamento…' : 'Non collegato';
    const bat = dev.state === 'on' && U.isNum(dev.volts) ? `<p class="small">Batteria ${U.n(dev.volts, 2)} V, circa ${Math.round(PL.battPct(dev.volts))}% (stima dalla tensione)</p>` : '';
    const help = enc
      ? 'Accendi il VBT01 e tienilo fuori carica: in carica non si fa vedere. Nel selettore di Chrome compare come $ENCODE-xxxx. Un solo telefono alla volta: chiudi FightTech.'
      : 'Accendi le barre e chiudi FightTech. Nella lista di Chrome scegli VBTJUMP seguito dal numero: è la barra lunga con il display, l’unica da collegare. Se non compare, usa «Mostra tutti i dispositivi».';
    A.sheet(`<h3>${enc ? 'Encoder VBT01' : 'Barre GT01'}</h3><p class="d" style="font-size:22px;margin:0 0 4px">${st}</p>${bat}<p class="hint">${help}</p>
      <div class="foot" style="flex-wrap:wrap">
      ${dev.state === 'on' || dev.state === 'retry' ? `${enc ? '<button class="b" data-x="bat">Leggi batteria</button>' : dev.live.length < 2 ? '<button class="b" data-x="on">Collega l’altro ricevitore</button>' : ''}<button class="b warnb" data-x="off">Scollega</button>` : demoOn ? `<button class="b" data-x="stopdemo">Ferma la demo</button>` : `<button class="b" data-x="all">Mostra tutti i dispositivi</button>${known ? `<button class="b" data-x="on">Scegli dalla lista</button><button class="b pri" data-x="re">Ricollega ${esc(known.name)}</button>` : '<button class="b pri" data-x="on">Collega</button>'}`}
      </div>
      ${dev.state !== 'on' && !demoOn ? `<p class="small" style="margin-top:12px">Senza sensore: <button class="lnk" data-x="demo">usa i dati simulati</button></p>` : ''}`, el => {
      el.querySelectorAll('[data-x]').forEach(b => b.onclick = async () => {
        const x = b.dataset.x;
        if (x === 'on' || x === 'all') { A.closeSheet(); await A.connect(role, x === 'all'); }
        else if (x === 're') { A.closeSheet(); await A.again(role); }
        else if (x === 'off') { A.closeSheet(); if (enc && A.live) { /* la sessione resta aperta */ } await dev.disconnect(); }
        else if (x === 'bat') { await dev.battery(); setTimeout(() => A.devSheet(role), 400); }
        else if (x === 'demo') { A.closeSheet(); A.startDemo(enc ? 'vbt' : 'mat'); if (!enc) A.go('jump'); }
        else if (x === 'stopdemo') { A.closeSheet(); A.stopDemo(enc ? 'vbt' : 'mat'); }
      });
    });
  };

  /* ---------- foglio della chiusura automatica ---------- */
  A.stopSheet = () => {
    const ex = A.exercise(), st = A.set.stop, lab = A.set.metric === 'mpv' ? 'MPV' : 'MV', on = ex.vstop > 0;
    const sug = Math.round(((U.isNum(ex.mvt) ? ex.mvt : 0.3) + 0.2) * 20) / 20;
    A.sheet(`<h3>Chiusura automatica</h3><p>Quando una ripetizione passa il limite, PalmLab avvisa e chiude la serie, anche prima delle ripetizioni previste. Se continui, le ripetizioni restano nella stessa serie finché non tocchi «Inizia serie»; in quelle partite da sole, solo entro ${Math.min(A.set.setGap, PL.CLOSE_GAP)} s.</p>
      <label class="row chk"><input type="checkbox" id="asV"${on || !st.vl ? ' checked' : ''}><span>Sotto una velocità, solo per ${esc(ex.name)}</span></label>
      <div class="fld" style="margin:6px 0 12px"><span>Limite, ${lab} in m/s</span><div class="step"><button id="asD" aria-label="Diminuisci il limite">−</button><input id="asI" inputmode="decimal" aria-label="Velocità limite in m/s" value="${U.n(on ? ex.vstop : sug, 2)}"><button id="asU" aria-label="Aumenta il limite">+</button></div></div>
      <label class="row chk"><input type="checkbox" id="asL"${st.vl ? ' checked' : ''}><span>VL oltre ${A.set.vlStop}%, per tutti gli esercizi</span></label>
      <div class="fld" style="margin-top:14px"><span>Chiudi dopo</span><div class="seg" id="asN"><button data-n="1" aria-pressed="${st.n !== 2}">1 ripetizione</button><button data-n="2" aria-pressed="${st.n === 2}">2 di fila</button></div></div>
      <p class="hint" id="asH" style="margin-top:12px"></p>
      <div class="foot"><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
      const cv = el.querySelector('#asV'), inp = el.querySelector('#asI'), hint = () => {
        const v = U.parseNum(inp.value), m = ex.mvt;
        el.querySelector('#asH').textContent = (!U.isNum(m) ? '' : cv.checked && v <= m ? 'Il limite non supera la velocità all’1RM di questo esercizio (' + U.n(m, 2) + ' m/s): arriveresti a esaurimento prima della chiusura. ' : 'Velocità all’1RM di questo esercizio: ' + U.n(m, 2) + ' m/s. Più il limite è vicino, più la serie finisce vicino all’esaurimento. ') + (A.set.exclPartial ? 'Le ripetizioni parziali non chiudono la serie. ' : '') + 'La VL di stop si cambia in Altro › Avvisi e voce.';
      };
      const step = d => { const v = U.parseNum(inp.value); inp.value = U.n(Math.min(3, Math.max(0.05, Math.round(((v > 0 ? v : sug) + d * 0.05) * 20) / 20)), 2); cv.checked = true; hint(); };
      el.querySelector('#asD').onclick = () => step(-1); el.querySelector('#asU').onclick = () => step(1);
      inp.oninput = () => { cv.checked = true; hint(); }; cv.onchange = hint; hint();
      const seg = el.querySelector('#asN'); seg.onclick = e => { const b = e.target.closest('button'); if (b) seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
      el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
      el.querySelector('[data-x="1"]').onclick = () => {
        const v = Math.round(U.parseNum(inp.value) * 100) / 100;
        if (cv.checked && !(v >= 0.05 && v <= 3)) { A.toast('Scrivi una velocità tra 0,05 e 3 m/s'); return; }
        ex.vstop = cv.checked ? v : null; st.vl = el.querySelector('#asL').checked; st.n = +seg.querySelector('[aria-pressed=true]').dataset.n;
        A.save(); A.closeSheet(); L.refresh(); A.toast(A.stopRule() ? 'Chiusura automatica: ' + A.stopLab() : 'Chiusura automatica spenta');
      };
    });
  };

  /* ---------- navigazione ---------- */
  A.views = {};
  A.route = 'live';
  let urlT = 0, goN = 0;
  A.go = (r) => {
    /* toccando Storico dal dettaglio di una seduta si torna all'elenco */
    if (A.started && r === 'history' && A.route === r && A.views.history.open) { A.views.history.shut(); return; }
    if (A.started) A.park(r);
    A.route = r;
    $$('nav.tabs button').forEach(b => { if (b.dataset.go === r) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    /* se la pagina va rifatta quella vecchia non si mostra nemmeno: impaginarla per buttarla via costerebbe il doppio */
    const v = A.views[r], k = ++goN, el = $('#v-' + r), same = !!el._stamp && el._stamp === stamp(), late = !!A.started && !same;
    $$('.view').forEach(q => q.classList.toggle('hide', q !== el || late));
    C.tip(null);
    clearTimeout(urlT); urlT = setTimeout(() => { if (location.hash !== '#' + A.route) history.replaceState(history.state, '', '#' + A.route); }, 250);
    if (!A.started) { v.show(); return; } /* all'avvio la pagina è già in cima: chiederlo costerebbe un'impaginazione */
    window.scrollTo(0, 0); if (same) return;
    /* prima si accende il tasto, poi si calcola: su un telefono lento la pagina più pesante si fa aspettare, il tocco no */
    const run = () => { if (k !== goN) return; el.classList.remove('hide'); going = true; try { v.show(); } finally { going = false; } };
    if (document.hidden) run(); else requestAnimationFrame(() => setTimeout(run, 0));
  };

  /* ===================================================================== LIVE */
  const L = A.views.live = { el: null };
  const opts = (list, sel, f = x => x.name) => list.map(x => `<option value="${esc(x.id)}"${x.id === sel ? ' selected' : ''}>${esc(f(x))}</option>`).join('');
  A.opts = opts;
  /* tra una ripetizione e l'altra la seduta non cambia: 1RM e riepiloghi si calcolano una volta sola per ripetizione */
  const once = (k, fn) => { if (!now.has(k)) now.set(k, fn()); return now.get(k); };
  A.liveSess = () => once('s', () => Object.assign(A.live.toJSON(), { source: A.live.source }));
  /* 1RM alla ROM della serie: solo con le serie della stessa corsa */
  A.liveRM = set => { const rg = A.extra.romAt(PL.setRom(set)); return once('rm|' + set.exerciseId + '|' + set.athleteId + '|' + (rg ? rg.r : ''), () => A.extra.oneRM(A.liveSess(), set.exerciseId, set.athleteId, rg)); };
  L.render = () => {
    const el = L.el = $('#v-live');
    el.innerHTML = `<h2 class="vh">Live</h2>
      <div class="ctx lv">
        <div class="pair"><label class="fld"><span>Atleta</span><select id="lAth">${opts(A.ath, A.set.athleteId)}</select></label>
        <label class="fld"><span>Esercizio</span><select id="lEx">${opts(A.ex, A.set.exerciseId)}</select></label></div>
        <div class="pair kr"><div class="fld"><span>Carico (kg)</span><div class="step"><button data-act="load" data-d="-1" aria-label="Diminuisci il carico">−</button><input id="lLoad" inputmode="decimal" aria-label="Carico in kg" value="${A.fmt.kg(A.set.load)}"><button data-act="load" data-d="1" aria-label="Aumenta il carico">+</button></div></div>
        <div class="fld"><span>Ripetizioni<span class="w"> previste</span></span><div class="step"><button data-act="goal" data-d="-1" aria-label="Una ripetizione prevista in meno">−</button><input id="lGoal" inputmode="numeric" placeholder="–" aria-label="Ripetizioni previste per serie" value="${A.goal() || ''}"><button data-act="goal" data-d="1" aria-label="Una ripetizione prevista in più">+</button></div></div></div>
        <div class="fld stop"><span id="lStopL">Chiusura<span class="w2"> automatica</span></span><button class="selb" id="lStop" data-act="stop-set" aria-describedby="lStopL"></button></div>
        <div class="fld stop"><span id="lVtL">Valutazione</span><button class="selb" id="lVt" data-act="vt" aria-describedby="lVtL"></button></div>
      </div>
      <div id="lMode"></div>
      <div id="lTest"></div>
      <div id="lHero" class="hb"></div>
      <div id="lEnd" role="status"></div>
      <div class="two">
        <div><div class="blk hide" id="lTestR"></div><div id="lStats"></div><div class="blk hide" id="lSetB"></div><div class="blk hide" id="lRMs"></div><div class="blk hide" id="l1RM"></div></div>
        <div><div class="blk" id="lTraceB"><div class="blk-h"><div><h3>Traccia in tempo reale</h3><p>In alto la velocità, sotto la posizione del cavo; in evidenza le fasi concentriche</p></div></div><canvas class="live" id="lTrace" role="img" aria-label="Traccia della velocità e della posizione"></canvas></div><div class="blk hide" id="lCurB"></div><div class="blk hide" id="lFP"></div><div class="blk hide" id="lNext"></div></div>
      </div>
      <div class="blk hide" id="lToday"></div>
      <div class="actions" id="lAct"></div>`;
    A.trace = new C.Live($('#lTrace')); L.watch();
    $('#lAth').onchange = e => { A.set.athleteId = e.target.value; A.savePref(); L.head(); };
    $('#lEx').onchange = e => { A.set.exerciseId = e.target.value; A.savePref(); L.syncCtx(); L.onRep(); };
    const lg = $('#lGoal'); lg.onchange = () => { const t = lg.value.trim(), v = U.parseNum(t); if (!t || t === '–') L.setGoal(0); else if (v >= 0) L.setGoal(Math.min(A.MAXG, Math.round(v))); else L.syncCtx(); };
    const li = $('#lLoad');
    li.onchange = () => { const v = U.parseNum(li.value); if (v >= 0 && v < 1000) { A.set.load = Math.round(v * 100) / 100; A.savePref(); } li.value = A.fmt.kg(A.set.load); A.evalv.panel(); L.actions(); };
    L.refresh();
  };
  L.stopF = () => { A.evalv.label(); const b = $('#lStop'); if (b) { b.textContent = A.stopLab(); b.classList.toggle('lg2', b.textContent.length > 11); } };
  /* il numero nuovo vale anche per la serie che si sta facendo, se non è già finita */
  L.setGoal = v => {
    const S = A.live, c = S && S.cur; A.set.goals[A.set.exerciseId] = v; A.savePref(); L.syncCtx();
    if (c && !S.forceNew && !over(c) && c.exerciseId === A.set.exerciseId && L.phase() === 'set') { if (v) c.goal = v; else delete c.goal; }
    L.head();
  };
  L.syncCtx = () => { if (!L.el) return; L.stopF(); const a = $('#lAth'), e = $('#lEx'), l = $('#lLoad'), g = $('#lGoal'); if (g && document.activeElement !== g) g.value = A.goal() || ''; if (a) a.value = A.set.athleteId || ''; if (e) e.value = A.set.exerciseId; if (l && document.activeElement !== l) l.value = A.fmt.kg(A.set.load); };
  L.show = () => { if (!L.el) L.render(); else { L.syncCtx(); L.refresh(); } };
  /* Numero, avviso e strisce subito. I riquadri sotto appena dopo, uno alla volta, e a ogni ripetizione solo quelli che si vedono:
     gli altri si aggiornano quando ci si avvicina scorrendo, o a serie ferma. Fuori da Live non si disegna niente: ci pensa L.show. */
  const REST = { lStats: () => L.stats(), lTestR: () => A.evalv.result(), lCurB: () => L.curves(), lFP: () => A.extra.power(), lRMs: () => A.extra.rms(), l1RM: () => A.extra.rm(), lNext: () => A.extra.next(), lToday: () => L.today() };
  const near = new Set(), stale = new Set(); let restIdle = 0;
  const paint = k => { stale.delete(k); A.later(k, () => { if (A.route === 'live') REST[k](); }); };
  const seen = new IntersectionObserver(es => { for (const e of es) { const k = e.target.id; if (!e.isIntersecting) near.delete(k); else { near.add(k); if (stale.has(k)) paint(k); } } }, { rootMargin: '250px' });
  L.watch = () => { seen.disconnect(); near.clear(); stale.clear(); for (const k in REST) seen.observe($('#' + k)); };
  L.onRep = () => {
    A.bump(); now.clear(); clearTimeout(restIdle); A.views.ready.touch(); if (!L.el || A.route !== 'live') return;
    L.head(); A.evalv.panel(); L.bars();
    /* un riquadro vuoto non ha dimensioni e per l'osservatore non si vede: si riempie subito */
    for (const k in REST) if (near.has(k) || !$('#' + k).firstChild) paint(k); else stale.add(k);
    if (stale.size) restIdle = setTimeout(() => { for (const k of [...stale]) paint(k); }, 2500);
  };
  L.refresh = () => { if (!L.el || A.route !== 'live') return; $('#lTraceB').classList.toggle('hide', !A.encLive() && !A.live); L.stopF(); L.mode(); L.trace(true); L.onRep(); };
  L.trace = (force) => {
    if (!A.trace || A.route !== 'live' || A.encMode !== 'vbt') { if (force && A.trace) A.trace.set(null); return; }
    const e = A.engine; A.trace.set({ eng: e, i0: Math.max(e.base, e.i - A.trace.win), i1: e.i, shades: A.shades });
  };
  L.mode = () => {
    const m = $('#lMode');
    m.innerHTML = A.encMode === 'jump' ? `<div class="note-line"><span class="tag info"><i></i></span><span>L’encoder sta misurando i salti.</span><button class="lnk" data-act="enc-vbt">Torna alle ripetizioni</button></div>` : '';
  };
  const lastRep = () => { const s = A.live && A.live.sets[A.live.sets.length - 1]; return s && s.reps.length ? { set: s, rep: s.reps[s.reps.length - 1] } : null; };
  /* ---------- a che punto è la serie ----------
     idle: ancora niente; go: serie iniziata, si aspetta la prima ripetizione; set: si lavora; rest: si recupera.
     Il recupero è il tempo dall'ultima ripetizione dell'atleta scelto. Prende il posto della velocità dopo sei secondi se la serie è finita, dopo dieci se potrebbe
     arrivarne un'altra; oltre un'ora non è più un recupero */
  const HOUR = 3600, over = s => !!s.closed || A.live.fin === s;
  const lastOf = id => { const s = A.live && A.live.sets.filter(q => q.athleteId === id && q.reps.length).pop(); return s ? { set: s, rep: s.reps[s.reps.length - 1] } : null; };
  L.rested = () => { const q = lastOf(A.ctx().athleteId), s = q ? (Date.now() - q.rep.t) / 1000 : NaN; return s >= 0 && s < HOUR ? s : NaN; };
  L.phase = () => { if (A.live && A.live.waiting) return 'go'; if (!lastRep()) return 'idle'; const s = L.rested(); return s >= 6 && (s >= 10 || over(lastOf(A.ctx().athleteId).set)) ? 'rest' : 'set'; };
  const countOpt = () => ({ exclPartial: A.set.exclPartial, romRef: A.romRef, minRom: A.set.minRom });
  const reps = n => U.many(n, 'ripetizione', 'ripetizioni');
  /* testata: numero, avviso e pulsanti; dopo l'ultima ripetizione si aggiorna da sola, un secondo alla volta */
  let beatT = 0, shown = '';
  L.head = () => { if (!L.el || A.route !== 'live') return; shown = L.phase(); L.hero(); L.end(); L.actions(); L.beat(); };
  L.beat = () => {
    clearTimeout(beatT); if (!L.el || A.route !== 'live' || !A.live) return;
    if (L.phase() !== shown) { L.head(); return; }
    const s = L.rested(); if (!U.isNum(s)) return;
    for (const e of $$('[data-rest]', L.el)) { const t = U.dur(Math.floor(s)); if (e.textContent !== t) e.textContent = t; }
    beatT = setTimeout(L.beat, 1000 - (s * 1000) % 1000 + 15);
  };
  /* pulsanti per collegare un sensore: se è già stato scelto si ricollega con un tocco, senza la lista di Chrome */
  A.connectBtns = role => {
    const d = A.knownDev(role);
    return d ? `<button class="b pri" data-act="again" data-role="${role}">Ricollega ${esc(d.name)}</button><button class="b" data-act="connect" data-role="${role}">Scegli dalla lista</button>` : `<button class="b pri" data-act="connect" data-role="${role}">Collega ${role === 'encoder' ? 'encoder' : 'barre'}</button>`;
  };
  L.hero = () => {
    const h = $('#lHero'), num = A.encLive() || !!A.live, was = L.el.classList.contains('num'); L.el.classList.toggle('num', num);
    if (num && !was && scrollY > 0) scrollTo(0, 0); /* appena collegati il numero si deve vedere: di traverso i pulsanti per collegarsi stanno più in basso */
    if (!num) {
      const cw = A.callWords();
      h.innerHTML = `<div class="empty"><p class="t">Collega l’encoder</p><p>Accendi il Queling VBT01 fuori carica e chiudi FightTech: nel selettore di Chrome compare come <b>$ENCODE-…</b>. Poi tocca «Inizia serie»: ${cw ? `${cw.start}, e ${cw.end} quando hai finito le ripetizioni previste` : 'da lì le ripetizioni sono di quella serie, e un avviso ti dice quando hai finito quelle previste'}.</p><div class="row">${A.connectBtns('encoder')}<button class="b" data-act="demo" data-kind="vbt">Prova con dati simulati</button></div></div>`;
      return;
    }
    const ph = L.phase(), sec = L.rested(), clock = (ph === 'go' || ph === 'rest') && U.isNum(sec), lr = clock ? lastOf(A.ctx().athleteId) : ph === 'go' ? null : lastRep(), met = A.set.metric, lab = met === 'mpv' ? 'MPV' : 'MV';
    const next = `Serie ${(A.live ? A.live.sets.length : 0) + 1}: aspetto la prima ripetizione`, nx = A.goal();
    if (!lr) { h.innerHTML = `<div class="hero"><div><div class="lab hl">${ph === 'go' ? next : 'In attesa della prima ripetizione'}</div><div class="big" style="color:var(--line)">–<span class="u">m/s</span></div></div><div class="side"><span class="lab">${esc(A.exercise().name)}, ${A.fmt.kg(A.set.load)} kg</span></div></div>`; return; }
    const { set, rep } = lr, did = PL.trueReps(set, countOpt()), done = did.length, goal = set.goal || 0, vl = PL.liveVL(set, { metric: met, exclPartial: A.set.exclPartial })[rep.i], st = A.statusOf(vl);
    const z = A.zoneOf(rep.mv), rm = A.liveRM(set).best;
    const tgt = A.set.target.on ? (rep[met] < A.set.target.lo ? 'sotto il bersaglio' : rep[met] > A.set.target.hi ? 'sopra il bersaglio' : 'nel bersaglio') : '';
    const which = goal ? (!did.includes(rep) ? `parziale (${done} di ${goal})` : done > goal ? `${done}, ${goal} previste` : `${done} di ${goal}`) : rep.i + (rep.partial ? ' (parziale)' : '');
    h.innerHTML = `<div class="hero">
      ${clock ? `<div><div class="lab hl">${ph === 'go' ? next : `Recupero dopo la serie ${set.n}`}</div><div class="big clk${sec >= 600 ? ' long' : ''}" data-rest="1" role="timer" aria-label="Recupero">${U.dur(Math.floor(sec))}</div></div>`
        : `<div><div class="lab hl">${lab}, ripetizione ${which}, serie ${set.n}</div><div class="big">${U.n(rep[met], 2)}<span class="u">m/s</span></div></div>`}
      <div class="side">
        ${ph === 'go' ? `<span class="lab ls">${nx ? reps(nx) : 'Ripetizioni libere'}</span><span class="lab ls">con ${A.fmt.kg(A.set.load)} kg</span>` : clock ? `<span class="lab ls">${goal ? `${done} di ${goal} ripetizioni` : reps(done)}</span><span class="lab ls">ultima ${U.n(rep[met], 2)} m/s</span>` : ''}
        ${ph === 'go' ? '' : vl == null ? `<span class="tag vl warn"><i></i>${rep.hole ? 'Dati persi' : rep.partial ? 'Parziale' : 'Esclusa'}</span>` : `<span class="tag vl ${st}"><i></i>VL ${Math.round(vl * 100)}%</span>`}
        ${tgt && !clock ? `<span class="lab">${tgt}</span>` : ''}
        ${A.readyLab(set)}
        ${z && !clock ? `<span class="lab zn">${esc(z.name)}</span>` : ''}
        ${rm && rm.good && set.load > 0 ? `<span class="lab">1RM ≈ ${A.fmt.kg(A.half(rm.kg))} kg</span><span class="lab${clock ? ' zn' : ''}">≈ ${Math.round(A.extra.relSet(set, rm.kg) * 100)}% 1RM</span>` : ''}
      </div></div>`;
  };
  /* striscia: a serie finita quante ripetizioni, perché si è chiusa e che cosa succede adesso. A destra il recupero; quando passa nel numero grande, l'ultima velocità */
  const strip = (t, sub, v, u) => `<div class="end${v ? '' : ' solo'}"><b>${t}</b>${v ? `<b class="t">${v}</b>` : ''}<span>${sub}</span>${v ? `<span class="t">${u}</span>` : ''}</div>`;
  L.end = () => {
    const el = $('#lEnd'), S = A.live, ph = L.phase(), lr = ph === 'rest' ? lastOf(A.ctx().athleteId) : lastRep();
    if (ph === 'go') { const g = A.goal(); el.innerHTML = strip(`Serie ${S.sets.length + 1} iniziata`, `${g ? reps(g) : 'Ripetizioni libere'} con ${A.fmt.kg(A.set.load)} kg, ${esc(A.exercise().name)}`); return; }
    const c = lr && lr.set.closed; if (!lr || !(ph === 'rest' || over(lr.set))) { el.innerHTML = ''; return; }
    const { set, rep } = lr, more = set.reps.filter(r => r.after).length, v = c && c.by === 'v', n = PL.countReps(set, countOpt()), g = set.goal || 0;
    const low = v && set.reps.every(r => r.partial || Math.round(r[c.metric] * 100) / 100 < c.lim);
    const why = c ? `R${A.stopWhy(c).slice(1)}${more ? '. Poi ' + (more > 1 ? more + ' ripetizioni' : 'un’altra ripetizione') : ''}${low ? '. Nessuna ripetizione sopra il limite: abbassalo o riduci il carico' : ''}` : `${g && n > g ? `${n - g} in più. ` : ''}${set.hand ? `Registro fino alla serie ${S.sets.length + 1}` : `Una pausa di oltre ${A.set.setGap} s apre la serie ${S.sets.length + 1}`}`;
    const last = ph === 'rest', met = A.set.metric;
    el.innerHTML = strip(c ? 'Serie chiusa' : g && n <= g ? `${n} di ${g} ripetizioni` : reps(n), why, last ? U.n(rep[met], 2) : `<span data-rest="1" aria-live="off">${U.dur(Math.floor(L.rested() || 0))}</span>`, last ? 'ultima, m/s' : 'recupero');
  };
  L.stats = () => {
    const el = $('#lStats'), lr = lastRep();
    if (!lr) { el.innerHTML = ''; return; }
    const { set, rep } = lr, p = PL.repPower(rep, set), m = PL.massOf(set);
    const it = [
      ['MPV', U.n(rep.mpv, 2), 'm/s'], ['PV', U.n(rep.pv, 2), 'm/s'], ['ROM', U.int(rep.rom), 'mm'],
      ['Tempo al picco', U.n(rep.ttpv, 2), 's'], ['Concentrica', U.n(rep.dur, 2), 's'],
      ['Eccentrica', U.isNum(rep.tEcc) ? U.n(rep.tEcc, 2) : '–', 's'], ['Pausa', U.isNum(rep.pause) ? U.n(rep.pause, 2) : '–', 's'],
      ['Potenza media', m > 0 ? U.int(p.mp) : '–', 'W']
    ];
    el.innerHTML = `<div class="stats">${it.map(([l, v, u]) => `<div><b>${v}<small>${u}</small></b><span>${l}</span></div>`).join('')}</div>`;
  };
  L.bars = () => {
    const el = $('#lSetB'), lr = lastRep();
    el.classList.toggle('hide', !lr);
    if (!lr) { el.innerHTML = ''; return; }
    const set = lr.set, met = A.set.metric, vlm = PL.liveVL(set, { metric: met, exclPartial: A.set.exclPartial }), open = !!el.querySelector('.tbl.open');
    const sm = PL.setSummary(set, { metric: met, exclPartial: A.set.exclPartial }), fall = PL.D.set(set, A.extra.dropOpt(A.exercise(set.exerciseId)));
    const last = set.reps[set.reps.length - 1], plus = set.goal ? PL.trueReps(set, countOpt()).slice(set.goal) : [];
    const present = new Set();
    const bars = set.reps.map(r => {
      const st = A.statusOf(vlm[r.i]); present.add(r.partial || r.excl ? 'p' : st);
      return { v: r[met], x: r.i, fill: r.excl ? 'var(--ink3)' : A.statusFill(st), hollow: r.partial || r.excl, label: (r.i === sm.bestRep || r === last) ? U.n(r[met], 2) : '', tip: [{ v: U.n(r[met], 2) + ' m/s', l: (met === 'mpv' ? 'MPV' : 'MV') + ', rip. ' + r.i }, { v: vlm[r.i] == null ? 'esclusa' : 'VL ' + Math.round(vlm[r.i] * 100) + '%' }, { v: U.int(r.rom) + ' mm', l: 'ROM' + (r.partial ? ', parziale' : '') }, { v: U.n(r.pv, 2) + ' m/s', l: 'PV' }].concat(r.after ? [{ v: 'dopo la chiusura' }] : plus.includes(r) ? [{ v: 'oltre le previste' }] : []) };
    });
    const refs = [];
    if (sm.best) { refs.push({ y: sm.best * (1 - A.set.vlWarn / 100), label: 'VL ' + A.set.vlWarn + '%: ' + U.n(sm.best * (1 - A.set.vlWarn / 100), 2) }); refs.push({ y: sm.best * (1 - A.set.vlStop / 100), label: 'VL ' + A.set.vlStop + '%: ' + U.n(sm.best * (1 - A.set.vlStop / 100), 2) }); }
    const lim = set.closed && set.closed.by === 'v' ? set.closed.lim : (A.ex.find(e => e.id === set.exerciseId) || {}).vstop;
    if (lim > 0) refs.push({ y: lim, label: 'Chiusura: ' + U.n(lim, 2), cut: true });
    const legend = [];
    if (present.size > 1 && present.has('ok')) legend.push({ name: 'Sotto ' + A.set.vlWarn + '%', color: 'var(--ink)' });
    if (present.size > 1 && present.has('warn')) legend.push({ name: 'VL oltre ' + A.set.vlWarn + '%', color: 'var(--warn)' });
    if (present.size > 1 && present.has('crit')) legend.push({ name: 'VL oltre ' + A.set.vlStop + '%', color: 'var(--crit)' });
    if (present.size > 1 && present.has('p')) legend.push({ name: 'Parziale o esclusa', color: 'var(--ink2)', hollow: true });
    const cell = r => ({ html: `<button class="x" data-act="exrep" data-i="${r.i}" aria-label="${r.excl ? 'Includi' : 'Escludi'} la ripetizione ${r.i}">${r.excl ? 'includi' : 'escludi'}</button>` });
    el.innerHTML = `<div class="blk-h"><div><h3>Serie ${set.n}: ${esc(A.names.ex(set.exerciseId))}, ${A.fmt.kg(set.load)} kg</h3><p>${sm.nv === 1 ? '1 ripetizione valida' : sm.nv + ' ripetizioni valide'}, migliore ${U.n(sm.best, 2)} m/s, VL ${sm.vl != null ? Math.round(sm.vl * 100) + '%' : '–'}${fall.ok ? ', ' + A.extra.rirText(fall) : ''}</p></div><button class="lnk" data-act="tbl">${open ? 'Nascondi dati' : 'Dati'}</button></div><div class="chart" id="lBars"></div><div class="tbl${open ? ' open' : ''}">${C.table([{ h: 'Rip' }, { h: 'MV', num: 1 }, { h: 'MPV', num: 1 }, { h: 'PV', num: 1 }, { h: 'ROM mm', num: 1 }, { h: 'VL', num: 1 }, { h: 'Ecc. s', num: 1 }, { act: 1 }], set.reps.map(r => [r.i + (r.hole ? ' dati persi' : r.partial ? ' parziale' : ''), U.n(r.mv, 2), U.n(r.mpv, 2), U.n(r.pv, 2), U.int(r.rom), vlm[r.i] == null ? '–' : Math.round(vlm[r.i] * 100) + '%', U.isNum(r.tEcc) ? U.n(r.tEcc, 2) : '–', cell(r)]), set.reps.map(r => r.excl))}</div>`;
    C.bars($('#lBars'), { h: 230, groups: [{ label: '', bars }], refs, legend, band: A.set.target.on ? { lo: A.set.target.lo, hi: A.set.target.hi, label: 'bersaglio' } : null, aria: 'Velocità per ripetizione nella serie corrente' });
  };
  L.curves = () => {
    const el = $('#lCurB'), lr = lastRep();
    if (!lr || !lr.set.reps.some(r => r.curve)) { el.innerHTML = ''; el.classList.add('hide'); return; }
    el.classList.remove('hide');
    const set = lr.set, reps = set.reps.filter(r => r.curve && !r.excl);
    const series = reps.map((r, i) => ({ type: 'line', name: 'Rip. ' + r.i, color: A.ordinal(i, reps.length), w: i === reps.length - 1 ? 2.5 : 1.6, pts: curvePts(r) }));
    el.innerHTML = `<div class="blk-h"><div><h3>Profilo di velocità della serie</h3><p>Una curva per ripetizione, la più spessa è l’ultima; tempo in % della concentrica</p></div></div><div class="chart" id="lCur"></div>`;
    C.xy($('#lCur'), { h: 220, series, x: { min: 0, max: 100, fmt: v => v + '%', unit: 'della concentrica' }, y: { min: 0 }, aria: 'Curve di velocità delle ripetizioni' });
  };
  const curvePts = (r) => { const c = r.curve, n = Math.round(r.dur / PL.DT); const pts = []; for (let k = 0; k <= n && c.o + k < c.v.length; k++) pts.push([Math.round(k / n * 1000) / 10, c.v[c.o + k] / 1000]); return pts; };
  A.curvePts = curvePts;
  L.today = () => {
    const el = $('#lToday');
    const sets = A.live ? A.live.sets.filter(s => s.reps.length) : [];
    if (!sets.length) { el.innerHTML = ''; el.classList.add('hide'); return; }
    el.classList.remove('hide');
    const rmOf = A.extra.setRMs(A.liveSess());
    const rows = sets.map(s => { const sm = PL.setSummary(s, { metric: A.set.metric, exclPartial: A.set.exclPartial }), rm = rmOf(s); return [s.n, A.names.ex(s.exerciseId), A.fmt.kg(s.load), sm.nv + '/' + sm.n, U.dur(PL.restBefore(sets, s)), U.n(sm.best, 2), sm.vl != null ? Math.round(sm.vl * 100) + '%' : '–', rm ? U.int(rm.kg) : '–', U.int(sm.romMed), U.isNum(sm.mp) && sm.mp > 0 ? U.int(sm.mp) : '–', { html: `<button class="x" data-act="edset" data-id="${esc(s.id)}" aria-label="Modifica la serie ${s.n}">modifica</button>` }]; });
    el.innerHTML = `<div class="blk-h"><div><h3>Serie di questa sessione</h3><p>Iniziata alle ${U.time(A.live.startedAt)}; ${A.live.hand ? 'ogni serie resta aperta finché non tocchi «Inizia serie»' : `una pausa di oltre ${A.set.setGap} s apre una nuova serie`}. Recupero: dall’ultima ripetizione della serie prima</p></div></div>${C.table([{ h: 'Serie' }, { h: 'Esercizio' }, { h: 'kg', num: 1 }, { h: 'Rip.', num: 1 }, { h: 'Recupero', num: 1 }, { h: 'Migliore', num: 1 }, { h: 'VL', num: 1 }, { h: '1RM kg', num: 1 }, { h: 'ROM mm', num: 1 }, { h: 'Pot. W', num: 1 }, { act: 1 }], rows)}`;
  };
  /* a destra sempre l'inizio della serie: il posto non cambia, così un doppio tocco non finisce su «Termina» */
  L.actions = () => {
    const el = $('#lAct'), S = A.live, on = A.encLive(), wait = S && S.waiting;
    const nx = A.evalv.next();
    const go = !S && (!on || A.encMode === 'jump') ? '' : wait && A.set.call === 'off' ? `<button class="b pri" disabled>Serie ${S.sets.length + 1} iniziata</button>` : `<button class="b pri" data-act="start">${wait ? 'Ripeti ' + A.callWords().again : nx ? `Inizia ${A.fmt.kg(nx.load)} kg × ${nx.reps}` : 'Inizia serie ' + ((S ? S.sets.length : 0) + 1)}</button>`;
    const html = (S ? `<button class="b" data-act="finish">${S.sets.length ? '<span>Termina<span class="w2"> e salva</span></span>' : 'Annulla'}</button>` : on && A.encMode !== 'jump' ? `<button class="b" data-act="enc-jump">Misura i salti</button>` : '') + go;
    if (el._html !== html) { el.innerHTML = html; el._html = html; }
  };
  /* foglio per correggere una serie della seduta in corso (nello storico: fixview.js). o: { save(), drop() } */
  A.setSheet = (set, o) => A.sheet(`<h3>Serie ${set.n}</h3><p>${set.reps.length === 1 ? '1 ripetizione' : set.reps.length + ' ripetizioni'}</p><div class="form" style="grid-template-columns:1fr"><label class="fld"><span>Atleta</span><select id="esA">${opts(A.ath, set.athleteId)}</select></label><label class="fld"><span>Esercizio</span><select id="esE">${opts(A.ex, set.exerciseId)}</select></label><label class="fld"><span>Carico (kg)</span><input id="esL" inputmode="decimal" value="${A.fmt.kg(set.load)}"></label></div><div class="foot"><button class="b warnb" data-x="del">Elimina</button><button class="b" data-x="0">Annulla</button><button class="b pri" data-x="1">Salva</button></div>`, el => {
    el.querySelector('[data-x="0"]').onclick = () => A.closeSheet();
    el.querySelector('[data-x=del]').onclick = async () => { if (await A.ask('Eliminare la serie ' + set.n + '?', 'Le sue ripetizioni si cancellano e non si possono recuperare. Se una ripetizione è sbagliata puoi escludere solo quella.', 'Elimina', true)) o.drop(); };
    el.querySelector('[data-x="1"]').onclick = () => {
      const l = U.parseNum($('#esL').value); if (!(l >= 0 && l < 1000)) { A.toast('Scrivi il carico in kg'); return; }
      const at = A.ath.find(a => a.id === $('#esA').value), ex = A.ex.find(x => x.id === $('#esE').value);
      /* atleta o esercizio eliminati nel frattempo: restano quelli della serie */
      if (at && at.id !== set.athleteId) { set.athleteId = at.id; set.bodyMass = at.mass || 0; }
      if (ex && ex.id !== set.exerciseId) { set.exerciseId = ex.id; set.bwPct = ex.bw || 0; }
      set.load = Math.round(l * 100) / 100; A.closeSheet(); o.save();
    };
  });

  /* ===================================================================== SALTI */
  const JV = A.views.jump = { el: null };
  const TESTS = J.TESTS;
  JV.render = () => {
    const el = JV.el = $('#v-jump'), jp = A.set.jump;
    el.innerHTML = `<h2>Salti</h2>
      <div class="ctx jp">
        <label class="fld"><span>Atleta</span><select id="jAth">${opts(A.ath, A.set.athleteId)}</select></label>
        <label class="fld"><span>Carico (kg)</span><input id="jLoad" inputmode="decimal" value="${A.fmt.kg(jp.load || 0)}"></label>
        <div class="fld wide"><span>Test</span><div class="seg grp" id="jGrp">${J.GROUPS.map(([k, n]) => `<button data-g="${k}" aria-pressed="${k === jp.grp}">${esc(n)}</button>`).join('')}</div><div class="seg" id="jTest"></div><div id="jOpt"></div></div>
      </div>
      <div class="row" style="padding:12px 0;border-bottom:1px solid var(--line);gap:16px">
        <div class="fld"><span>Misura con</span><div class="seg" id="jSrc">${[['mat', 'Barre GT01'], ['encoder', 'Encoder'], ['manual', 'A mano']].map(([k, n]) => `<button data-s="${k}" aria-pressed="${k === jp.src}">${n}</button>`).join('')}</div></div>
        <label class="fld" id="jBoxF" style="width:120px"><span>Altro rialzo (cm)</span><input id="jBox" inputmode="decimal" value="${A.fmt.kg(jp.boxH)}"></label>
      </div>
      <div id="jHow"></div>
      <div id="jPanel"></div>
      <div id="jHero" class="hb"></div>
      <div id="jRun" role="status"></div>
      <div class="blk hide" id="jEval"></div>
      <div id="jStats"></div>
      <div class="blk hide" id="jB3"></div>
      <div class="blk" id="jList"></div>
      <div id="jTech"></div>
      <div class="actions" id="jAct"></div>`;
    $('#jAth').onchange = e => { A.set.athleteId = e.target.value; A.savePref(); if (A.js) { A.js.athleteId = e.target.value; A.reJump(A.js); A.saveDraft(); } JV.refresh(); };
    $('#jTest').onclick = e => { const b = e.target.closest('button'); if (!b) return; A.evalv.pick(b.dataset.t); };
    $('#jGrp').onclick = e => { const b = e.target.closest('button'); if (!b) return; const G = J.GROUPS.find(g => g[0] === b.dataset.g); A.evalv.pick(G[2].includes(jp.last[G[0]]) ? jp.last[G[0]] : G[2][0], G[0]); };
    A.evalv.bind();
    $('#jSrc').onclick = e => { const b = e.target.closest('button'); if (!b) return; jp.src = b.dataset.s; A.savePref(); $$('#jSrc button').forEach(x => x.setAttribute('aria-pressed', x === b)); JV.refresh(); };
    $('#jBox').onchange = e => { const v = U.parseNum(e.target.value); if (v >= 0 && v < 200) jp.boxH = v; e.target.value = A.fmt.kg(jp.boxH); A.savePref(); A.evalv.sync(); };
    $('#jLoad').onchange = e => { const v = U.parseNum(e.target.value); if (v >= 0 && v < 400) jp.load = v; e.target.value = A.fmt.kg(jp.load || 0); A.savePref(); A.evalv.sync(); };
    JV.refresh();
  };
  /* i comandi mostrano sempre quello che si registra davvero */
  JV.sync = () => {
    const jp = A.set.jump, on = (q, k, v) => $$(q + ' button').forEach(x => x.setAttribute('aria-pressed', x.dataset[k] === v)), put = (q, v) => { const e = $(q); if (e && document.activeElement !== e) e.value = v; };
    A.evalv.sync(); on('#jSrc', 's', jp.src); put('#jAth', A.set.athleteId || ''); put('#jBox', A.fmt.kg(jp.boxH)); put('#jLoad', A.fmt.kg(jp.load || 0));
  };
  JV.show = () => { if (!JV.el) JV.render(); else { JV.sync(); JV.refresh(); } };
  JV.refresh = () => { if (!JV.el || A.route !== 'jump') return; A.evalv.sync(); $('#jBoxF').classList.toggle('hide', !TESTS[A.set.jump.test].box); JV.panel(); JV.onJump(); };
  JV.onJump = () => { A.bump(); A.views.ready.touch(); if (!JV.el || A.route !== 'jump') return; JV.rd = A.readyJump(A.set.jump.test); if (matWorks() && $('#jPanel #jDiag')) JV.panel(); JV.hero(); A.evalv.sync(); A.evalv.run(); JV.stats(); JV.actions(); A.later('j-eval', () => A.evalv.live()); if (A.hopping && TESTS[A.set.jump.test].rb) return; A.later('j-more', () => curJumps().length ? A.jumpViz.session($('#jB3'), A.js, [A.set.jump.test], 'jX') : A.jumpViz.past($('#jB3'), A.set.jump.test)); A.later('j-list', () => JV.list()); };
  /* il risultato si deve vedere: se il numero è fuori dallo schermo e da qualche secondo non si tocca nulla, la pagina torna su */
  JV.reveal = first => {
    const b = $('#jHero .big'); if (!b || A.route !== 'jump' || A.set.jump.src === 'manual' || (!first && Date.now() - (A.touched || 0) < 4000)) return;
    const g = document.createRange(); g.selectNodeContents(b);
    const r = b.getBoundingClientRect(), x1 = g.getBoundingClientRect().right, hd = $('header.top').getBoundingClientRect(), bar = $$('#jAct .b, nav.tabs').map(e => e.getBoundingClientRect()).filter(q => q.width && q.left < x1 && q.right > r.left && q.top > hd.bottom).map(q => q.top);
    const lo = Math.min(innerHeight, ...bar), up = Math.max(0, hd.bottom);
    if (r.top < up || r.bottom > lo) scrollTo(0, scrollY + r.bottom <= lo ? 0 : scrollY + r.top - up - 34);
  };
  const curJumps = () => (A.js ? A.js.jumps.filter(j => j.test === A.set.jump.test) : []);
  const matWorks = () => !!A.js && A.js.jumps.some(j => j.src === 'mat');
  JV.panel = () => {
    $('#jTech').innerHTML = '';
    const el = $('#jPanel'), src = A.set.jump.src, run = J.isRun(A.set.jump.test);
    if (src === 'manual') {
      el.innerHTML = `<div class="blk"><div class="blk-h"><div><h3>${run ? 'Inserisci i rimbalzi' : 'Inserisci un salto'}</h3><p>${run ? 'Uno alla volta, nell’ordine in cui sono stati fatti: volo e contatto. Senza contatto è il salto che avvia una prova nuova' : 'Dal display delle barre o da un altro strumento: basta il tempo di volo oppure l’altezza'}</p></div></div>
        <div class="form" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));align-items:end">
          <label class="fld"><span>Tempo di volo (ms)</span><input id="mTf" inputmode="decimal"></label>
          <label class="fld"><span>oppure altezza (cm)</span><input id="mH" inputmode="decimal"></label>
          <label class="fld"><span>Contatto (ms${run ? '' : ', facoltativo'})</span><input id="mTc" inputmode="decimal"></label>
          <button class="b pri" data-act="jman">Aggiungi salto</button></div></div>`;
      return;
    }
    if (src === 'encoder') {
      const on = A.encMode === 'jump';
      el.innerHTML = `<div class="blk"><div class="blk-h"><div><h3>Salto con l’encoder</h3><p>Encoder a terra sotto di te, cavo agganciato alla cintura in vita (o al bilanciere per i salti con carico). Resta fermo un istante prima di ogni salto.</p></div></div>
        ${!A.encLive() ? `<div class="row">${A.connectBtns('encoder')}</div>` : on ? `<div class="note-line"><span class="tag ok"><i></i>Misura attiva</span><button class="lnk" data-act="enc-vbt">Ferma e torna alle ripetizioni</button></div>` : `<div class="row"><button class="b pri" data-act="enc-jump">Avvia la misura dei salti</button></div>`}
        <p class="hint">${run ? 'Per i rimbalzi usa le barre: l’encoder legge la posizione ogni 10 ms, quindi su un contatto di 170 ms sbaglia di 10–20 ms, e i rimbalzi più rapidi possono sfuggirgli. ' : ''}Altezza dal tempo di volo (decollo e atterraggio alla stessa quota, come tra le barre); con l’encoder anche profondità del contromovimento, tempo al decollo e mRSI. Incertezza tipica ±1 cm a 100 Hz.</p></div>`;
      return;
    }
    const demoOn = !!A.demo.mat, on = A.mat.state === 'on' || demoOn, map = demoOn ? PL.Demo.matMap : A.set.matMap;
    if (!on) {
      const rec = A.set.matRec, was = map && map.name;
      const who = rec ? `Nella lista di Chrome scegli <b>${esc(rec.name)}</b>: è il ricevitore a cui si collega FightTech.` : was ? `Nella lista di Chrome scegli <b>${esc(was)}</b>: l’ultima volta i risultati arrivavano da lì.` : 'Nella lista di Chrome scegli <b>VBTJUMP</b> seguito dal numero delle tue barre: è il ricevitore lungo con il display, l’unico da collegare.';
      el.innerHTML = `<div class="empty"><p class="t">Collega le barre</p><p>Accendi il GT01 e chiudi FightTech. ${who}</p><div class="row">${A.connectBtns('mat')}<button class="b" data-act="connect-all" data-role="mat">Mostra tutti i dispositivi</button><button class="b" data-act="demo" data-kind="mat">Barre simulate</button></div></div>`;
      return;
    }
    /* finché non arriva un salto il riquadro del collegamento sta in alto; poi scende in fondo e lascia il posto al risultato */
    const diag = demoOn ? '' : '<div class="blk" id="jDiag"></div>', low = !demoOn && !A.learn.on && matWorks();
    if (low) $('#jTech').innerHTML = diag;
    if (!A.learn.on) {
      const lnk = demoOn ? ['stopdemo-mat', 'Ferma la demo'] : map ? ['learn-start', 'Impara di nuovo'] : A.gtLast ? ['gt-ask', 'Altezza diversa dal display?'] : null;
      el.innerHTML = (low ? '' : diag) + (map || low ? `<div class="note-line"><span class="tag ok"><i></i>${demoOn ? 'Barre pronte (simulate)' : 'Barre pronte'}</span>${lnk ? `<button class="lnk" data-act="${lnk[0]}">${lnk[1]}</button>` : ''}</div>` : '');
      JV.diag();
      return;
    }
    const L2 = A.learn;
    el.innerHTML = diag + `<div class="blk"><div class="blk-h"><div><h3>Impara il formato delle barre</h3><p>${L2.auto ? 'I dati non sono quelli soliti del GT01. ' : ''}Serve una volta sola: fai un salto, scrivi il valore che leggi sul display e premi Registra. Al terzo salto, con altezze diverse, PalmLab trova il formato.</p></div></div>
      <div class="form" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));align-items:end">
        <label class="fld"><span>Valore letto</span><input id="lrnV" inputmode="decimal"></label>
        <div class="fld"><span>Unità</span><div class="seg" id="lrnU"><button data-u="cm" aria-pressed="true">cm</button><button data-u="ms" aria-pressed="false">ms</button></div></div>
        <label class="fld"><span>Contatto ms (se c’è)</span><input id="lrnTc" inputmode="decimal"></label>
        <button class="b pri" data-act="learn-mark">Registra salto</button></div>
      <p class="small">Salti registrati: ${L2.wins.length}. Pacchetti ricevuti dall’ultimo: <span id="lrnN">${L2.cur.length}</span>.</p>
      <div class="row">${L2.wins.length >= 2 ? `<button class="b" data-act="learn-run">Analizza</button>` : ''}<button class="lnk" data-act="learn-stop">Annulla</button><button class="lnk" data-act="log-export">Esporta il registro Bluetooth</button></div>
      <div id="lrnOut"></div></div>`;
    JV.diag();
    const u = $('#lrnU'); if (u) u.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#lrnU button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  };
  let diagT = 0;
  JV.diag = () => {
    const el = $('#jDiag'); if (!el || A.route !== 'jump') return;
    if (Date.now() - diagT < 350) { clearTimeout(JV._dt); JV._dt = setTimeout(JV.diag, 380); return; }
    diagT = Date.now();
    const d = A.mat, st = A.matStats, pr = A.probe, us = d.live, on = d.on, sec = Math.round((Date.now() - st.t0) / 1000), hx = c => [].concat(c).map((b, i) => (i ? ' ' : '0x') + b.toString(16).toUpperCase().padStart(2, '0')).join('');
    const pr2 = p => ({ read: 'R', write: 'W', writeWithoutResponse: 'Wn', notify: 'N', indicate: 'I' }[p] || p);
    const chans = u => u.chars.length ? u.chars.filter(c => !/^0000(1800|1801)/.test(c.svc)).map(c => U.shortUuid(c.svc) + '/' + U.shortUuid(c.uuid) + ' ' + c.props.map(pr2).join('+')).join(', ') : (u.tx ? 'Nordic UART' : 'nessuno');
    const n = $('#lrnN'); if (n) n.textContent = A.learn.cur.length;
    const gt = on.some(u => /^VBTJUMP/i.test(u.name)), good = on.filter(u => A.matBy(u).n > 0), mute = on.filter(u => !A.matBy(u).n), nm = u => '«' + esc(d.label(u)) + '»';
    const other = cls => `<button class="b ${cls}" data-act="connect" data-role="mat">Collega l’altro ricevitore</button>`, search = cls => d.canWrite() ? `<button class="b ${cls}" data-act="mat-probe"${pr.end && !pr.ext ? ' data-ext="1"' : ''}>${pr.end ? (pr.ext ? 'Riprova la ricerca' : 'Ricerca estesa') : 'Cerca il comando di avvio'}</button>` : '';
    let state;
    if (!on.length) state = `<span class="tag warn"><i></i>Barre scollegate</span><p class="hint">PalmLab prova a ricollegarle${pr.on ? ' e poi riprende la ricerca' : ''}.</p>`;
    else if (pr.on) state = `<span class="tag info"><i></i>Ricerca del comando: ${hx(pr.cmd)}, ${pr.i} di ${pr.n}</span><p class="hint">Continua a fare piccoli saltelli, uno ogni 2 secondi. Mi fermo appena le barre mandano un dato.</p><button class="lnk" data-act="mat-probe-stop">Ferma la ricerca</button>`;
    else if (good.length) state = `<span class="tag ok"><i></i>${us.length > 1 ? 'Arrivano dati da ' + good.map(nm).join(' e ') : 'Le barre mandano dati'}</span>${!A.gtLast && A.gtOut && Date.now() - A.gtOut.t > 1700 ? `<p class="hint">Ho visto lo stacco, dopo ${U.n(A.gtOut.c / 1000, 1)} s tra le barre, ma non l’atterraggio: l’altezza esce solo se atterri dentro i raggi. ${PLACE}</p>` : ''}${A.gtLast && !A.gtLast.ok ? `<p class="hint">L’ultimo segnale non è un salto: ${A.gtLast.q.map(U.int).join(' e ')} ms.</p>` : ''}${mute.length && st.n >= 3 ? `<p class="hint">${nm(mute[0])} non manda dati: puoi scollegarlo.</p>` : ''}${st.odd && !st.gt && !A.set.matMap && !A.learn.on ? '<p class="hint">Non è il solito formato del GT01. Se salti e il risultato non esce, PalmLab lo impara dai valori del display.</p><button class="lnk" data-act="learn-start">Impara il formato</button>' : ''}`;
    else if (sec < (gt ? 40 : 5)) state = `<span class="tag info"><i></i>In ascolto</span><p class="hint">${J.isRun(A.set.jump.test) && A.set.jump.test !== 'RJ' ? 'Comincia quando vuoi: il risultato arriva a prova finita.' : 'Fai un salto: il risultato arriva quando atterri.'} ${gt ? PLACE : ''}</p>`;
    else if (gt && !pr.end) state = `<span class="tag warn"><i></i>Nessun salto ancora</span><p class="hint">Se il display segna il salto ma qui non arriva niente, chiudi FightTech, spegni e riaccendi le barre e ricollegale.</p><div class="row">${search('')}</div>`;
    else if (us.length < 2 && !pr.end) state = `<span class="tag warn"><i></i>Nessun dato da ${nm(on[0])}</span><p class="hint">Se hai già saltato, forse questo non è il ricevitore che manda i risultati. Collega anche l’altro, quello con il display, e salta di nuovo. Se nella lista di Chrome non c’è un secondo nome, cerca il comando di avvio.</p><div class="row">${other('pri')}${search('')}<button class="lnk" data-act="connect-all" data-role="mat">Mostra tutti i dispositivi</button></div>`;
    else {
      const done = (pr.end && pr.ext) || !d.canWrite(), rec = cls => `<button class="${cls}" data-act="mat-rec">Leggi una registrazione di FightTech</button>`;
      const txt = !d.canWrite() ? 'Chrome non vede nessun canale su cui scrivere alle barre.' : pr.end ? esc(pr.end) + (pr.ext ? '' : ' La ricerca estesa prova gli stessi comandi con un parametro, un altro minuto e mezzo di saltelli.') : 'Se hai già saltato, forse le barre aspettano un comando di avvio: premi il pulsante e fai piccoli saltelli, uno ogni 2 secondi. PalmLab prova i comandi uno alla volta e tiene quello giusto. Se le barre si spengono o si bloccano, riaccendile.';
      state = `<span class="tag warn"><i></i>${on.length > 1 ? 'Nessun dato dai due ricevitori' : 'Nessun dato dalle barre'}</span><p class="hint">${txt}${done ? ' Resta la strada sicura: registrare il Bluetooth mentre usi FightTech. Dal file PalmLab legge il comando esatto.' : ''}</p><div class="row">${done ? rec('b pri') : search('pri')}${us.length < 2 ? other('') : ''}${done ? search('') : rec('lnk')}</div>`;
    }
    const ago = q => q ? Math.round((Date.now() - q.t) / 1000) + ' s fa' : '–';
    el.innerHTML = `<div class="blk-h"><div><h3>Collegamento delle barre</h3><p>${us.length > 1 ? 'Due ricevitori collegati' : 'Un ricevitore collegato'}</p></div>${us.length < 2 && good.length && !gt ? '<button class="lnk" data-act="connect" data-role="mat">Collega l’altro ricevitore</button>' : ''}</div>
      <div class="scroll"><table class="dt"><thead><tr><th>Ricevitore</th><th class="n">Dati</th>${gt ? '' : '<th class="n">Risposte</th>'}<th class="n">Ultimo dato</th><th></th></tr></thead><tbody>${us.map(u => { const b = A.matBy(u); return `<tr><td>${esc(d.label(u))}${u.state === 'on' ? '' : ' (si ricollega)'}</td><td class="n">${b.n}</td>${gt ? '' : `<td class="n">${b.ack}</td>`}<td class="n">${ago(b.last)}</td><td><button class="x" data-act="mat-off" data-i="${d.units.indexOf(u)}">scollega</button></td></tr>`; }).join('')}</tbody></table></div>
      <div style="margin:12px 0 10px">${state}</div>
      <p class="small">${us.map(u => (us.length > 1 ? esc(d.label(u)) + ': ' : 'Canali: ') + esc(chans(u)) + '.').join(' ')}${A.set.matMap ? ' Formato appreso: ' + esc(A.mapDesc(A.set.matMap)) + '.' : st.gt ? ` Formato GT01: ${J.GT[A.set.matOrd]}.` : ''}${A.set.matRec ? ' Comandi come FightTech: ' + (A.matCmds().map(hx).join(', ') || 'nessuno') + '.' : A.matCmds().length ? ' Comando di avvio salvato: ' + A.matCmds().map(hx).join(', ') + '.' : ''}${st.last ? ' Ultimi dati (' + esc(st.last.ch) + '): ' + esc(st.seq.map(([u, dt]) => U.hex(u, 20) + (dt ? ' dopo ' + U.n(dt / 1000, 2) + ' s' : '')).join('; ')) + '.' : ''}${st.gt && st.odd ? ' Altro pacchetto: ' + esc(U.hex(st.odd.u8, 20)) + '.' : ''}${st.lastAck ? ' Ultima risposta: ' + esc(st.lastAck.ch + ' ' + U.hex(st.lastAck.u8, 20)) + '.' : ''}${pr.acks && pr.acks.length ? ' Risposte: ' + esc(pr.acks.map(a => hx(a[0]) + '→' + a[1]).join('; ')) + '.' : ''}${pr.bad && pr.bad.length ? ' Scollegato dopo: ' + pr.bad.map(hx).join(', ') + '.' : ''}</p>
      ${matWorks() || st.gt ? '' : '<p class="small">Se resta bloccato, fai uno screenshot di questo riquadro: contiene quello che serve per aggiungere il protocollo esatto.</p>'}`;
  };
  JV.hero = () => {
    const el = $('#jHero'), js = curJumps(), j = js[js.length - 1]; JV.el.classList.toggle('num', !!j && A.set.jump.src !== 'manual' && !A.learn.on);
    if (!j) { el.innerHTML = A.set.jump.src === 'mat' && !(A.mat.state === 'on' || A.demo.mat) ? '' : `<div class="hero"><div><div class="lab hl">${esc(TESTS[A.set.jump.test].long)}: in attesa del primo salto</div><div class="big" style="color:var(--line)">–<span class="u">cm</span></div></div></div>`; return; }
    const ck = A.evalv.clock();
    el.innerHTML = `<div class="hero"><div><div class="lab hl">${esc(TESTS[j.test].name)}${j.side ? ' ' + J.SIDES[j.side] : ''}, salto ${j.side ? js.filter(q => q.side === j.side).length : js.length}${j.excl ? ' (escluso)' : ''}</div><div class="big">${U.n(j.h * 100, 1)}<span class="u">cm</span></div></div>
      <div class="side"><span class="lab">volo ${U.int(j.tf * 1000)} ms${j.h - J.flight(j) > 1e-6 ? ', ' + U.n(J.flight(j) * 100, 1) + ' cm' : ''}</span>${U.isNum(j.tc) ? `<span class="lab">contatto ${U.int(j.tc * 1000)} ms</span>${ck || `<span class="tag vl info"><i></i>RSI ${U.n(j.rsi, 2)}</span>`}` : ck}${U.isNum(j.ttt) ? `<span class="lab">mRSI ${U.n(J.flight(j) / j.ttt, 2)}</span>` : ''}${j.side && A.set.jump.alt && !TESTS[j.test].rb ? `<span class="lab" style="color:var(--ink)">Ora ${J.SIDES[A.set.jump.side]}</span>` : ''}${JV.rd && !(j.load > 0) && A.set.jump.grp !== 'fv' ? JV.rd.tag : ''}</div></div>`;
  };
  A.statGrid = it => `<div class="stats">${it.map(([l, v, u]) => `<div><b>${v}<small>${u || ''}</small></b><span>${esc(l)}</span></div>`).join('')}</div>`;
  JV.stats = () => {
    const el = $('#jStats'), js = curJumps(), sm = J.summary(js);
    if (!sm.n) { el.innerHTML = ''; return; }
    const at = A.athlete(A.js && A.js.athleteId), t = A.set.jump.test, it = A.evalv.stats(js, sm, A.hopping && TESTS[t].rb ? NaN : A.jumpViz.usual(A.js, t), t, at.mass); /* a metà di una prova il confronto col solito non dice niente */
    const all = A.js ? A.js.jumps : [], cmj = J.summary(all.filter(x => x.test === 'CMJ' && !(x.load > 0))), sj = J.summary(all.filter(x => x.test === 'SJ' && !(x.load > 0)));
    if (cmj.n && sj.n && it.length && !TESTS[A.set.jump.test].tc) it.push(['CMJ / SJ, sul volo', U.n(cmj.bestF / sj.bestF, 2), '']);
    el.innerHTML = it.length ? A.statGrid(it) : '';
  };
  /* colori e legenda dei salti di un test: una gamba e l'altra; il CMJ e il suo rimbalzo; vuoto il salto che avvia i rimbalzi. top: il migliore di ogni gruppo */
  A.jumpKey = js => {
    const Q = TESTS[(js[0] || {}).test] || {}, INK = 'var(--ink)', ACC = 'var(--acc)', ok = new Set(J.counted(js)), top = new Set(), cr = Q.hops === 1, grp = new Map();
    for (const j of js) if (!j.excl && (cr || ok.has(j))) { const k = Q.side ? j.side : cr ? ok.has(j) : j.load || 0, b = grp.get(k); if (!b || j.h > b.h) grp.set(k, j); } for (const j of grp.values()) top.add(j);
    return { top, fill: j => j.excl ? 'var(--ink3)' : Q.side ? (j.side === 'R' ? ACC : INK) : cr ? (ok.has(j) ? INK : ACC) : INK, hollow: j => !!j.excl || (!!Q.rb && !cr && !ok.has(j)), tip: j => (Q.side && j.side ? ', ' + J.SIDES[j.side] : cr ? (ok.has(j) ? ', CMJ' : ', rimbalzo') : ''),
      legend: Q.side ? [{ name: 'Sinistra', color: INK }, { name: 'Destra', color: ACC }] : cr ? [{ name: 'CMJ', color: INK }, { name: 'Rimbalzo', color: ACC }] : [], note: Q.rb && !cr && js.some(j => !j.excl && !ok.has(j)) ? '. Barra vuota: il salto che avvia, non conta' : '' };
  };
  /* elenco dei salti, uguale qui e in Storico; la fonte compare solo se ce n'è più di una */
  const SRC = { mat: 'barre', encoder: 'encoder', manual: 'a mano', demo: 'simulato' };
  A.jumpTable = (js, attr) => {
    const many = new Set(js.map(j => j.src)).size > 1, kg = js.some(j => j.load > 0), ms = x => (U.isNum(x) ? U.int(x * 1000) : '–'), no = new Map(), only = js.every(j => J.isRun(j.test) && TESTS[j.test].hops !== 1), names = new Set(js.map(j => j.test)).size > 1 || js.some(j => j.side), thin = only && names; /* più test di rimbalzo insieme: senza i ms di volo la tabella sta nel telefono */
    /* rimbalzi: numero della prova, e qual è il salto che la avvia */
    for (const t of new Set(js.map(j => j.test))) if (J.isRun(t)) J.runs(js.filter(j => j.test === t)).forEach((q, k) => q.forEach((j, i) => no.set(j, [k + 1, !i && q.still])));
    const rsi = j => U.isNum(j.rsi) && j.tc >= J.TCMIN ? U.n(j.rsi, 2) : no.has(j) && no.get(j)[1] && TESTS[j.test].hops !== 1 ? 'avvio' : '–';
    return C.table([{ h: '#' }].concat(names ? [{ h: 'Test' }] : [], no.size ? [{ h: 'Prova', num: 1 }] : [], [{ h: only ? 'Volo cm' : 'Altezza cm', num: 1 }].concat(thin ? [] : [{ h: 'Volo ms', num: 1 }], [{ h: 'Contatto ms', num: 1 }, { h: 'RSI', num: 1 }]), kg ? [{ h: 'Carico kg', num: 1 }] : [], many ? [{ h: 'Fonte' }] : [], [{ act: 1 }]),
      js.map((j, i) => [i + 1].concat(names ? [j.side ? TESTS[j.test].short.replace(' jump', '') + (j.side === 'L' ? ' sx' : ' dx') : TESTS[j.test].name] : [], no.size ? [no.has(j) ? no.get(j)[0] : '–'] : [], [U.n((only ? J.flight(j) : j.h) * 100, 1)].concat(thin ? [] : [ms(j.tf)], [ms(j.tc), rsi(j)]), kg ? [A.fmt.kg(j.load || 0)] : [], many ? [SRC[j.src] || j.src] : [], [{ html: `<button class="x" ${attr(i)} aria-label="${j.excl ? 'Includi' : 'Escludi'} il salto ${i + 1}">${j.excl ? 'includi' : 'escludi'}</button>` }])), js.map(j => j.excl), 'tw');
  };
  JV.list = () => {
    const el = $('#jList'), all = A.js ? A.js.jumps : [];
    if (!all.length) { el.innerHTML = ''; el.classList.add('hide'); return; }
    el.classList.remove('hide');
    el.innerHTML = `<div class="blk-h"><div><h3>Salti della sessione</h3><p>Tocca «escludi» per togliere un salto dai calcoli</p></div></div><p style="margin:0 0 10px">${A.dayBtn(A.js.athleteId)}</p>${A.jumpTable(all, i => `data-act="jx" data-i="${i}"`)}`;
  };
  JV.actions = () => { const el = $('#jAct'), l = A.js && A.js.jumps[A.js.jumps.length - 1]; el.innerHTML = l ? `<button class="b" data-act="jundo">${J.isRun(l.test) ? 'Togli la prova' : 'Annulla ultimo'}</button><button class="b pri" data-act="jfinish">Salva sessione</button>` : ''; };

  /* escludi o includi un salto a mano: da qui in poi il controllo automatico dei rimbalzi impossibili non lo tocca (vedi J.runCheck). Restituisce come tornare indietro */
  A.flipX = j => { const was = { excl: j.excl, odd: j.odd, keep: j.keep }; j.excl = !j.excl; delete j.odd; if (j.excl) delete j.keep; else j.keep = 1; return () => { for (const k in was) if (was[k] === undefined) delete j[k]; else j[k] = was[k]; }; };

  /* ---------- azioni (delega globale) ---------- */
  const act = A.act = {
    'sheet-dev': b => A.devSheet(b.dataset.role),
    connect: b => A.connect(b.dataset.role, false),
    again: b => A.again(b.dataset.role),
    'connect-all': b => A.connect(b.dataset.role, true),
    demo: b => A.startDemo(b.dataset.kind),
    'stopdemo-mat': () => A.stopDemo('mat'),
    load: b => { const d = +b.dataset.d; A.set.load = U.clamp(Math.round((A.set.load + d * A.set.step) * 100) / 100, 0, 999); A.savePref(); L.syncCtx(); A.evalv.panel(); L.actions(); },
    goal: b => L.setGoal(U.clamp(A.goal() + +b.dataset.d, 0, A.MAXG)),
    start: () => A.startSet(),
    'try-call': b => A.call(b.dataset.k, true),
    /* seduta in corso: escludere una ripetizione dai calcoli, correggere o togliere una serie */
    exrep: b => { const s = A.live && A.live.sets[A.live.sets.length - 1], r = s && s.reps.find(q => q.i === +b.dataset.i); if (!r) return; r.excl = !r.excl; L.onRep(); A.saveDraft(); },
    edset: b => {
      const s = A.live && A.live.sets.find(q => q.id === b.dataset.id); if (!s) return;
      const done = () => { L.syncCtx(); L.onRep(); A.saveDraft(); };
      A.setSheet(s, {
        /* se è la serie aperta, le prossime ripetizioni continuano con i valori corretti */
        save: () => { if (A.live.cur === s && !A.live.forceNew) { A.set.athleteId = s.athleteId; A.set.exerciseId = s.exerciseId; A.set.load = s.load; A.savePref(); } done(); },
        drop: () => { A.live.drop(s); done(); }
      });
    },
    'stop-set': () => A.stopSheet(),
    finish: async () => { await A.finishLive(); },
    tbl: b => { const t = b.closest('.blk').querySelector('.tbl'); if (t) { if (t._fill) { t._fill(); t._fill = null; } t.classList.toggle('open'); b.textContent = t.classList.contains('open') ? 'Nascondi dati' : 'Dati'; } },
    'enc-jump': () => { if (!A.encLive()) { A.toast('Collega prima l’encoder'); return; } A.engine.flush(); A.encMode = 'jump'; A.jdet.reset(); A.set.jump.src = 'encoder'; A.save(); if (JV.el) $$('#jSrc button').forEach(x => x.setAttribute('aria-pressed', x.dataset.s === 'encoder')); A.go('jump'); JV.refresh(); L.refresh(); },
    'enc-vbt': () => { A.encMode = 'vbt'; A.resetStream(); JV.refresh(); L.refresh(); },
    jman: () => {
      const tf = U.parseNum($('#mTf').value), h = U.parseNum($('#mH').value), tc = U.parseNum($('#mTc').value), off = A.offOf(A.js ? A.js.athleteId : A.set.athleteId);
      let t = NaN; if (tf > 50 && tf < 1500) t = tf / 1000; else if (h > off && h < 150) t = J.tfFromH((h - off) / 100);
      if (!U.isNum(t)) { A.toast('Scrivi il tempo di volo in ms (es. 520) oppure l’altezza in cm'); return; }
      A.addJump({ src: 'manual', tf: t, tc: tc > 20 && tc < 3000 ? tc / 1000 : undefined });
      $('#mTf').value = ''; $('#mH').value = ''; $('#mTc').value = '';
    },
    jx: b => { const j = A.js && A.js.jumps[+b.dataset.i]; if (!j) return; A.flipX(j); JV.onJump(); A.saveDraft(); },
    /* i rimbalzi si tolgono una prova alla volta */
    jundo: async () => {
      const s = A.js, l = s && s.jumps[s.jumps.length - 1]; if (!l) return;
      if (!J.isRun(l.test)) A.evalv.undo(s.jumps.pop());
      else {
        const R = J.runs(s.jumps.filter(j => j.test === l.test)), q = R[R.length - 1], n = q.length - (q.still ? 1 : 0); if (n > 1 && (!(await A.ask(`Togliere la prova ${R.length}?`, `${TESTS[l.test].name}, ${U.many(n, 'rimbalzo', 'rimbalzi')}. Non si può annullare.`, 'Togli', true)) || A.js !== s)) return;
        A.still(); s.jumps = s.jumps.filter(j => !q.includes(j));
      }
      JV.onJump(); A.saveDraft();
    },
    jfinish: () => A.finishJump(),
    'mat-off': b => { const u = A.mat.units[+b.dataset.i]; if (u) A.mat.disconnect(u); },
    /* ricerca del comando di avvio: un comando alla volta, dal più al meno plausibile, a tutti i ricevitori collegati.
       Quello che arriva entro 400 ms è una risposta al comando; un dato successivo significa che la misura è partita.
       0x31 è escluso perché per l'encoder è l'arresto. Ricerca estesa: gli stessi comandi con un parametro (0, 1, 2),
       perché il GT01 ha due modalità, salto singolo e salti continui, che potrebbero volere un argomento. */
    'mat-probe': async btn => {
      const d = A.mat, ext = !!(btn && btn.dataset && btn.dataset.ext);
      if (A.probe.on) return;
      if (d.state !== 'on' || !d.canWrite()) { A.toast('Collega prima le barre'); return; }
      const seq = [];
      if (ext) for (const c of [0x30, 0x40, 0x32, 0x33, 0x34, 0x35, 0x36, 0x38, 0x41, 0x42, 0x50, 0x60, 0x20, 0x22, 0x10, 0x01]) for (const a of [1, 0, 2]) seq.push([c, a]);
      else { seq.push([0x30], [0x20]); for (let c = 0x32; c <= 0x4f; c++) seq.push([c]); for (const c of [0x50, 0x51, 0x60, 0x70, 0x80, 0x90, 0xa0, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12]) seq.push([c]); }
      const pr = A.probe = { on: true, ext, i: 0, n: seq.length, cmd: seq[0], found: null, acks: [], bad: [], end: '' };
      if (A.set.jump.src !== 'mat') { A.set.jump.src = 'mat'; A.save(); if (JV.el) $$('#jSrc button').forEach(x => x.setAttribute('aria-pressed', x.dataset.s === 'mat')); JV.refresh(); }
      if (A.route !== 'jump') A.go('jump'); else JV.diag();
      const nm = c => c.map(b => '0x' + b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
      for (let i = 0; i < seq.length && pr.on; i++) {
        pr.i = i + 1; pr.cmd = seq[i]; JV.diag();
        const a0 = A.matStats.ack, k = d.on.length; await Promise.all(d.on.map(u => u.write(Uint8Array.from(seq[i]))));
        const t0 = Date.now(), n0 = A.matStats.n;
        while (Date.now() - t0 < 1900 && A.matStats.n === n0 && pr.on && d.on.length >= k) await U.sleep(80);
        if (A.matStats.ack > a0 && A.matStats.lastAck && pr.acks.length < 12) pr.acks.push([seq[i], U.hex(A.matStats.lastAck.u8, 8)]);
        if (A.matStats.n > n0) { pr.found = seq[i]; const f = seq.slice(Math.max(0, i - 2), i + 1), r = A.set.matRec; if (r) r.cmds = r.cmds.concat(f).slice(-10); else A.set.matStart = f; A.save(); break; }
        if (d.on.length < k && pr.on) {
          /* il comando ha scollegato un ricevitore: si annota, si aspetta il ricollegamento e si va avanti */
          pr.bad.push(seq[i]);
          const t1 = Date.now(); while (d.on.length < k && Date.now() - t1 < 15000 && pr.on) await U.sleep(200);
          if (!d.on.length) { pr.end = 'Le barre si sono scollegate dopo il comando ' + nm(seq[i]) + ' e non rispondono più: riaccendile e ricollegale.'; break; }
          await U.sleep(600);
        }
      }
      const stopped = !pr.on; pr.on = false;
      if (pr.found != null) { A.toast('Le barre mandano dati dopo il comando ' + nm(pr.found) + ': salvato per i prossimi collegamenti', 5000); }
      else if (!stopped && !pr.end) pr.end = 'Nessuno dei ' + pr.n + ' comandi ha avviato la misura.';
      JV.panel();
    },
    'mat-rec': () => A.recSheet(),
    'gt-ask': () => A.gtAsk(),
    jday: b => A.dayExcl(b.dataset.ath),
    'ath-go': b => { A.set.athleteId = b.dataset.ath; A.savePref(); if (A.route === 'jump') JV.render(); else A.views[A.route].show(); },
    'mat-probe-stop': () => { A.probe.on = false; A.probe.end = 'Ricerca fermata.'; JV.diag(); },
    'learn-start': () => { A.learn.start(); JV.panel(); },
    'learn-stop': () => { A.learn.stop(); JV.panel(); },
    'learn-mark': () => {
      const v = U.parseNum($('#lrnV').value), unit = ($('#lrnU [aria-pressed=true]') || {}).dataset.u || 'cm', tc = U.parseNum($('#lrnTc').value);
      if (!(v > 0)) { A.toast('Scrivi il valore mostrato dalle barre'); return; }
      if (!A.learn.cur.length) { A.toast('Nessun pacchetto ricevuto dalle barre dopo l’ultimo salto: controlla il collegamento'); return; }
      const ref = unit === 'ms' ? { tf: v } : { h: v }; if (tc > 0) ref.tc = tc;
      A.learn.mark(ref); JV.panel();
      if (A.learn.wins.length >= 3) A.act['learn-run']();
    },
    'learn-run': () => {
      const r = A.learn.run(), out = $('#lrnOut');
      if (!r.ok) { out.innerHTML = `<p class="tag crit" style="font-size:20px"><i></i>Formato non trovato</p><p class="hint">${esc(r.why)}. Controlla unità e valori scritti e riprova; se non basta, esporta il registro Bluetooth: contiene quello che serve per aggiungere il formato esatto.</p>`; return; }
      const m = r.map;
      out.innerHTML = `<p class="tag ok" style="font-size:20px"><i></i>Formato trovato</p><p class="hint">${esc(A.mapDesc(m).replace(/^./, c => c.toUpperCase()))}. Con questo formato i tuoi salti risultano ${A.learn.wins.map(w => { const d = w.pkts.filter(p => p.dev === m.dev).map(p => J.decodeMat(p.u8, m)).filter(Boolean).pop(); return d ? U.n(J.hFromTf(d.tf) * 100, 1) + ' cm' : '–'; }).join(', ')}: se coincidono con il display, usalo.</p><button class="b pri" data-act="learn-use">Usa questo formato</button>`;
      A.learn.last = m;
    },
    'learn-use': () => { const u = A.mat.units.find(x => x.key === A.learn.last.dev); A.set.matMap = Object.assign({}, A.learn.last, { name: u ? A.mat.own(u) : '' }); A.save(); A.learn.stop(); A.toast('Formato delle barre salvato'); JV.refresh(); },
    'log-export': () => {
      const rows = A.matLog.map(p => ({ who: p.who, unit: p.unit, t: p.t, ch: p.ch, hex: U.hex(p.u8, 999) }));
      PL.download('palmlab-registro-bluetooth-' + U.dayKey(Date.now()) + '.json', JSON.stringify({ app: 'PalmLab', v: A.VERSION, mat: A.mat.units.map((u, i) => ({ unit: i + 1, name: u.name, state: u.state, nus: !!u.tx, chars: u.chars })), matStart: A.set.matStart, matRec: A.set.matRec, probe: A.probe, enc: A.enc.name, learn: A.learn.wins.map(w => ({ ref: w.ref, pkts: w.pkts.map(p => p.unit + ' ' + U.hex(p.u8, 999)) })), packets: rows }, null, 1), 'application/json');
    }
  };
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { A.go(g.dataset.go); return; }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const f = act[b.dataset.act]; if (f) f(b, e);
  });
  /* campi: un tocco seleziona il valore, così si riscrive subito; Invio conferma e chiude la tastiera */
  document.addEventListener('focusin', e => { const t = e.target; if (!t.matches || !t.matches('input:not([type=checkbox])')) return; t.enterKeyHint = 'done'; if (t.matches('input[inputmode]')) setTimeout(() => { if (document.activeElement === t) t.select(); }, 0); });
  document.addEventListener('keydown', e => { const t = e.target; if (e.key !== 'Enter' || !t.matches || !t.matches('input:not([type=checkbox]):not([type=file])')) return; const ok = t.closest('#sheet') && $('#sheet [data-x="1"]'); t.blur(); if (ok) ok.click(); });
  document.addEventListener('pointerdown', () => { A.warmUp(); A.touched = Date.now(); }, true);
  /* tenendo premuto ± il carico continua a cambiare */
  let holdT = null;
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-act=load]'); if (!b) return;
    clearInterval(holdT); let n = 0;
    holdT = setInterval(() => { if (++n > 3) act.load(b); }, 140);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => document.addEventListener(t, () => clearInterval(holdT), true));

  /* ---------- tasto Indietro ----------
     Su Android chiuderebbe l'app, e il sensore si scollegherebbe. Qui prima chiude il dettaglio, poi torna a Live, poi avvisa. */
  let guard = false, leave = 0; history.scrollRestoration = 'manual';
  const arm = () => { if (guard) return; guard = true; history.pushState({ palmlab: 1 }, '', '#' + A.route); };
  A.back = () => {
    if ($('#sheet').open) { A.closeSheet(); return true; }
    if (A.route === 'history' && A.views.history.open) { A.views.history.shut(); return true; }
    if (A.route !== 'live') { A.go('live'); return true; }
    if ((A.live || A.busy()) && Date.now() - leave > 3500) { leave = Date.now(); A.toast('Premi di nuovo Indietro per uscire: il sensore si scollega, la sessione resta in bozza', 3500); return true; }
    return false;
  };
  addEventListener('popstate', () => { if (!guard) return; guard = false; if (A.back()) arm(); else history.back(); });
  document.addEventListener('pointerup', arm, true);

  /* ---------- aggiornamenti ----------
     L'app parte sempre dalla copia sul dispositivo; se in rete ce n'è una nuova il service worker la scarica e avvisa.
     Si ricarica da sola solo se non c'è niente in corso, altrimenti compare un pulsante. */
  A.calm = () => !A.live && !(A.js && A.js.jumps.length) && !A.busy() && !$('#sheet').open;
  A.fresh = b => {
    if (!b || b === A.BUILD || A.newer === b) return; A.newer = b;
    const go = () => { try { if (sessionStorage.getItem('palmlab.build') === b) return false; sessionStorage.setItem('palmlab.build', b); } catch (e) { } location.reload(); return true; };
    if (A.calm() && !A.touched && go()) return;
    const n = $('#upd'); n.hidden = false; n.querySelector('button').onclick = async () => { if (A.live) A.saveDraft(true); await U.sleep(150); location.reload(); };
    document.addEventListener('visibilitychange', () => { if (document.hidden && A.calm()) go(); });
  };
  A.sw = () => {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    const sw = navigator.serviceWorker; let last = Date.now();
    sw.addEventListener('message', e => A.fresh(e.data && e.data.palmlab));
    sw.register('sw.js', { updateViaCache: 'none' }).then(r => {
      /* se ne arriva una nuova avvisa lei quando entra in funzione; svegliare quella vecchia per chiederle la versione la terrebbe occupata */
      const ask = () => { if (r.active && !r.installing && !r.waiting) r.active.postMessage('versione'); }; r.update().then(ask, ask);
      document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 3e5) { last = Date.now(); r.update().catch(() => {}); } });
    }).catch(() => {});
  };

  /* ---------- avvio ----------
     Prima la schermata, poi lo storico: Live non ha bisogno delle sedute vecchie per mostrarsi. */
  A.askDraft = async d => {
    const nS = d.vbt && d.vbt.sets ? d.vbt.sets.length : 0, nJ = d.jump && d.jump.jumps ? d.jump.jumps.length : 0; if (!nS && !nJ) return;
    const n = (k, one, many) => k ? k + ' ' + (k === 1 ? one : many) : '', old = Date.now() - d.at > 6 * 36e5;
    const k = await A.choose('Sessione non salvata', `Del ${U.date(d.at)} alle ${U.time(d.at)}: ${[n(nS, 'serie', 'serie'), n(nJ, 'salto', 'salti')].filter(Boolean).join(' e ')}. Puoi riprenderla, salvarla nello storico o eliminarla.`, [['del', 'Elimina', 'warnb'], ['save', 'Salva', old ? 'pri' : ''], ['go', 'Riprendi', old ? '' : 'pri']]);
    if (k === 'del') await DB.del('kv', 'draft').catch(() => {});
    else if (k === 'save') {
      try { await A.saveDraftAs(d); await DB.del('kv', 'draft'); A.toast('Sessione salvata nello storico'); if (A.route !== 'live') A.views[A.route].show(); }
      catch (e) { A.oldDraft = d; A.toast('Non riesco a salvarla: resta in bozza', 4000); }
    } else if (k === 'go') {
      if (nS) { A.live = PL.LiveSession.from(d.vbt, { ctx: A.ctx }); const s = A.live.cur; A.set.athleteId = s.athleteId; A.set.exerciseId = s.exerciseId; A.set.load = s.load; }
      if (nJ) { A.js = A.level(d.jump); if (!nS) A.set.athleteId = A.js.athleteId; }
      if (!A.ath.some(a => a.id === A.set.athleteId)) A.set.athleteId = A.ath[0].id;
      A.save(); A.go(nS ? 'live' : 'jump');
    } else A.oldDraft = d; /* chiusa senza scegliere: si richiede al prossimo avvio */
  };
  /* sedute salvate prima della 1.7: si separano le curve, una alla volta, quando il telefono non ha altro da fare */
  A.tidy = () => { const id = DB.old.values().next().value; if (!id) return; if (A.live) { setTimeout(A.tidy, 20000); return; } A.idle(() => DB.upgrade(id).then(A.tidy, () => {})); };
  A.boot = async () => {
    A.applyTheme(); A.applyDetCfg();
    /* il carattere caricato dall'utente si aspetta un attimo, per non disegnare tutto due volte */
    const font = PL.Font.boot(); if (LS.get('font', 0)) await Promise.race([font, U.sleep(250)]);
    if (!A.ath.length) { A.ath = [{ id: U.uid(), name: 'Atleta 1', mass: 75 }]; A.set.athleteId = A.ath[0].id; A.save(); setTimeout(() => A.views.more.firstRun(), 400); }
    if (!A.ath.find(a => a.id === A.set.athleteId)) A.set.athleteId = A.ath[0].id;
    A.updDev();
    const r = (location.hash || '').slice(1);
    A.go(A.views[r] ? r : 'live'); A.started = true;
    font.then(has => { if (has) A.redraw(); });
    PL.MySound.boot().then(has => { if (!has) return; A.freshOwn(); if (A.route === 'more') A.views.more.calls(); else if (A.route === 'live') L.head(); });
    /* dopo il primo disegno: leggere document.fonts.ready adesso costringerebbe a impaginare tutto subito */
    requestAnimationFrame(() => setTimeout(() => document.fonts.ready.then(A.redraw), 0));
    try { await DB.load(a => { const have = new Set(A.sessions.map(s => s.id)); for (const s of a) if (!have.has(s.id)) A.sessions.push(A.level(s)); }); }
    catch (e) { A.toast('Non riesco a leggere lo storico: ' + (e && e.message || e), 6000); }
    A.loaded = true; A.touch(); A.gtRedo(A.set.matOrd, true); try { sessionStorage.removeItem('plRetry'); } catch (e) { }
    if (A.route === 'live') { if (A.live) L.onRep(); } else if (A.route !== 'jump') A.views[A.route].show();
    if (!DB.ok) A.toast('Chrome non mi lascia usare l’archivio (finestra in incognito?): i dati si perdono alla chiusura', 7000);
    try { const d = await DB.get('kv', 'draft'); if (d) await A.askDraft(d); } catch (e) { }
    A.recall(); A.sw(); A.tidy(); setTimeout(() => A.extra.warm(), 1200);
  };
})();
