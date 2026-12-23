// Editor degli allenamenti: blocchi con minuti, watt e cadenza, oppure lavori fatti solo di minuti e cadenza.
import { settings } from '../store.js';
import { aggiunti, cadenze, compile, estimate, fromZwo, newItem, PRESETS, RACCOLTA, soloCad, toZwo, uid } from '../workout.js';
import { pzoneOf } from '../record.js';
import { fitCanvas, nice } from './profile.js';
import { $, el, esc, num, time, toast, save } from './fmt.js';

const RPM = '#4fc3c7', NOMI = { blocco: 'Blocco', rampa: 'Rampa', ripetute: 'Ripetute', libero: 'Libero', cadenza: 'Cadenza', cadrip: 'Ripetute' };
const ZC = ['--z1', '--z2', '--z3', '--z4', '--z5', '--z5', '--z5'], css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
export const wattInk = (w, ftp) => css(ZC[Math.max(0, pzoneOf(w, ftp))]);
let ctx, list, id, hot = -1;
const get = () => list.find(w => w.id === id), ftp = () => settings.get('atleta').ftp, store = () => { settings.set('allenamenti', list); };

export function init(c) {
  ctx = c; const miei = settings.get('allenamenti'), da = settings.get('pronti') || 1; if (da < RACCOLTA) { if (miei) settings.set('allenamenti', [...miei, ...aggiunti(miei, da)]); settings.set('pronti', RACCOLTA); }
  list = settings.get('allenamenti') || PRESETS(); id = settings.get('corsa').allenamento || list[0]?.id; if (!get()) id = list[0]?.id;
}
export function show() { list = settings.get('allenamenti') || list; menu(); bench(); }

function menu() {
  const box = $('#wLista'), use = settings.get('corsa').allenamento; box.innerHTML = '<div class="bottoni"><button type="button" class="piatto" id="wNuovo">Nuovo</button><button type="button" class="piatto" id="wCad">Nuovo di cadenza</button><button type="button" class="piatto scuro" id="wApri">Importa .zwo</button><input type="file" id="wFile" accept=".zwo,application/xml,text/xml" hidden></div>';
  for (const w of list) { const c = compile(w, ftp()), b = el(`<button type="button" class="cartello lavori" aria-pressed="${w.id === id}"><span>${esc(w.name)}${w.id === use ? '<br><small style="font:500 14px/1.2 Barlow">scelto per la prossima uscita</small>' : ''}</span><b>${Math.round(c.total / 60)}′</b></button>`); b.onclick = () => { id = w.id; hot = -1; menu(); bench(); $('#wBanco').scrollTop = 0; }; box.append(b); }
  $('#wNuovo').onclick = () => { const w = { id: uid(), name: 'Nuovo allenamento', unit: 'W', items: [newItem('rampa', ftp()), newItem('ripetute', ftp()), { ...newItem('rampa', ftp()), sec: 480, w: Math.round(ftp() * 0.12) * 5, w2: Math.round(ftp() * 0.08) * 5 }] }; list.unshift(w); id = w.id; store(); menu(); bench(); $('#wNome').select(); };
  $('#wCad').onclick = () => { const k = (min, cad) => ({ ...newItem('cadenza'), sec: min * 60, cad }), w = { id: uid(), name: 'Lavoro di cadenza', unit: 'W', items: [k(5, 85), k(1, 60), k(2, 90), k(1, 110), k(5, 85)] }; list.unshift(w); id = w.id; hot = 1; store(); menu(); bench(); $('#wNome').select(); };
  $('#wApri').onclick = () => $('#wFile').click(); $('#wFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const w = fromZwo(await f.text()); list.unshift(w); id = w.id; store(); menu(); bench(); toast('Allenamento importato.'); } catch (x) { toast(x.message, true); } };
}
function bench() {
  const w = get(), box = $('#wBanco'); if (!w) { box.innerHTML = '<h2 class="capo">Nessun allenamento</h2><p class="tenue">Creane uno con «Nuovo» oppure importa un file .zwo.</p>'; return; } const used = settings.get('corsa').allenamento === w.id;
  box.innerHTML = `<div class="wtesta"><label class="campo" style="flex:1 1 260px"><span>Nome</span><input id="wNome" maxlength="60" value="${esc(w.name)}"></label><label class="campo" style="width:228px" id="wIn"><span>Intensità in</span><select id="wUnit"><option value="W"${w.unit === 'W' ? ' selected' : ''}>watt</option><option value="%"${w.unit === '%' ? ' selected' : ''}>% della FTP (${ftp()} W)</option></select></label><button type="button" class="piatto${used ? ' scuro' : ''}" id="wUsa">${used ? 'Togli dalla prossima uscita' : 'Usa nella prossima uscita'}</button></div><div class="wgraf"><canvas id="wGraf"></canvas></div><div class="wsomma" id="wSomma"></div><div class="blocchi" id="wBlocchi"></div><div class="aggiungi"><span>Aggiungi solo cadenza</span><button type="button" class="piatto" data-n="cadenza">Minuti e cadenza</button><button type="button" class="piatto" data-n="cadrip">Ripetute</button></div><div class="aggiungi"><span>Aggiungi con i watt</span><button type="button" class="piatto" data-n="blocco">Blocco</button><button type="button" class="piatto" data-n="ripetute">Ripetute</button><button type="button" class="piatto" data-n="rampa">Rampa</button><button type="button" class="piatto" data-n="libero">Tratto libero</button></div><label class="leva" id="wMetro"><input type="checkbox">Metronomo in corsa: un tocco a ogni giro di pedali, alla cadenza da tenere</label><div class="aggiungi"><button type="button" class="piatto scuro" id="wCopia">Duplica allenamento</button><button type="button" class="piatto scuro" id="wZwo">Esporta .zwo</button><button type="button" class="piatto scuro" id="wVia">Elimina</button></div>`;
  $('#wNome').onchange = e => { w.name = e.target.value.trim() || 'Senza nome'; store(); menu(); }; $('#wUnit').onchange = e => { const u = e.target.value; if (u === w.unit) return; const f = ftp(), k = v => (u === '%' ? Math.round(v / f * 100) : Math.round(v * f / 500) * 5); for (const x of w.items) for (const q of ['w', 'w2', 'rw']) if (x[q] !== undefined) x[q] = k(x[q]); w.unit = u; store(); bench(); };
  $('#wUsa').onclick = () => { settings.patch('corsa', { allenamento: used ? null : w.id }); menu(); bench(); toast(used ? 'Uscita libera, senza allenamento.' : `«${w.name}» partirà con la prossima uscita.`); };
  // Dopo un tratto di sola cadenza ne arriva uno lungo uguale, 10 giri più su.
  const metro = $('#wMetro input'); metro.checked = settings.get('corsa').metronomo === true; metro.onchange = () => settings.patch('corsa', { metronomo: metro.checked });
  box.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => { const it = newItem(b.dataset.n, ftp(), w.unit), at = hot >= 0 ? hot + 1 : w.items.length, prima = w.items[at - 1]; if (it.t === 'cadenza' && prima?.t === 'cadenza') Object.assign(it, { sec: prima.sec, cad: (prima.cad2 || prima.cad) + (prima.cad < 120 ? 10 : -10) }); w.items.splice(at, 0, it); hot = at; store(); rows(); draw(); $$last()?.scrollIntoView({ block: 'nearest' }); }; });
  $('#wCopia').onclick = () => { const c = { ...structuredClone(w), id: uid(), name: w.name + ' (copia)' }; list.splice(list.indexOf(w) + 1, 0, c); id = c.id; store(); menu(); bench(); }; $('#wZwo').onclick = () => save(new Blob([toZwo(w, ftp())], { type: 'application/xml' }), w.name.replace(/[^\p{L}\d _-]+/gu, '').trim().replace(/ +/g, '-') + '.zwo');
  $('#wVia').onclick = () => ctx.ask(`Eliminare «${w.name}»?`, 'L\'allenamento viene tolto da questo dispositivo.', 'Elimina', () => { list = list.filter(x => x !== w); if (settings.get('corsa').allenamento === w.id) settings.patch('corsa', { allenamento: null }); id = list[0]?.id; store(); menu(); bench(); });
  $('#wGraf').onclick = e => { const c = compile(w, ftp()), r = e.target.getBoundingClientRect(), t = (e.clientX - r.left) / r.width * c.total, s = c.segs.find(q => t < q.to); if (s) { hot = s.item; rows(); draw(); $$last()?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }; rows(); draw();
}
const $$last = () => document.querySelectorAll('.blocco')[hot];

// Un valore con − e +, ripetuti tenendo premuto. passo: di quanto cambia, oppure una funzione (valore, verso) → valore nuovo.
function stepper(label, v, passo, min, max, fmt, parse, set) {
  const dopo = typeof passo === 'function' ? passo : (x, d) => Math.round((x + d * passo) / passo) * passo;
  const e = el(`<div class="passo"><span>${label}</span><div><button type="button" aria-label="${label}: meno">−</button><input inputmode="${fmt === mmss ? 'text' : 'numeric'}" aria-label="${label}" value="${fmt(v)}"><button type="button" aria-label="${label}: più">+</button></div></div>`), [a, b] = e.querySelectorAll('button'), i = e.querySelector('input'); let x = v;
  const put = n => { x = Math.max(min, Math.min(max, n)); i.value = fmt(x); set(x); }, hold = (el2, d) => { let t = null, k = 0; const stop = () => { clearTimeout(t); t = null; }; el2.addEventListener('pointerdown', ev => { ev.preventDefault(); k = 0; const go = () => { put(dopo(x, d)); t = setTimeout(go, k++ ? 90 : 420); }; go(); }); for (const q of ['pointerup', 'pointerleave', 'pointercancel']) el2.addEventListener(q, stop); el2.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); put(dopo(x, d)); } }); }; hold(a, -1); hold(b, 1);
  i.onfocus = () => i.select(); i.onchange = () => { const n = parse(i.value); put(Number.isFinite(n) ? n : x); }; return e;
}
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, unmm = t => { const m = String(t).trim().replace(',', '.').match(/^(\d+)(?::(\d{1,2}))?$/); if (m) return +m[1] * 60 + +(m[2] || 0); const f = parseFloat(t); return Number.isFinite(f) ? Math.round(f * 60) : NaN; }, int = v => Math.round(parseFloat(String(v).replace(',', '.'))), tstep = (x, d) => { const s = (d < 0 ? x <= 60 : x < 60) ? 5 : (d < 0 ? x <= 300 : x < 300) ? 15 : 60; return Math.round((x + d * s) / s) * s; };
const cstep = (x, d) => { if (!x) return d > 0 ? 60 : 0; const n = Math.round((x + d * 5) / 5) * 5; return n < 30 ? 0 : n; }; // sotto i 30 giri la cadenza è libera
function rows() {
  const w = get(), box = $('#wBlocchi'), f = ftp(); box.innerHTML = ''; const pc = w.unit === '%', W = v => (pc ? v * f / 100 : v), top = pc ? 300 : 2000, st = pc ? 1 : 5, ul = pc ? '% FTP' : 'Watt';
  w.items.forEach((x, i) => {
    const e = el(`<div class="blocco${i === hot ? ' tocco' : ''}"><h3>${NOMI[x.t]}</h3></div>`), color = () => e.style.setProperty('--zc', x.t === 'cadenza' || x.t === 'cadrip' ? RPM : x.t === 'libero' ? css('--cordolo') : wattInk(W(x.t === 'rampa' ? Math.max(x.w, x.w2) : x.w), f)), ch = k => v => { x[k] = v; store(); draw(); color(); }, add = (...a) => e.append(stepper(...a)); color(); const cad = v => (v ? String(v) : '–'), uncad = v => (/^\s*[–-]?\s*$/.test(v) ? 0 : int(v));
    if (x.t === 'cadenza') {
      const poi = (v, d) => { const n = v ? Math.round((v + d * 5) / 5) * 5 : x.cad + d * 10; return n === x.cad ? 0 : Math.max(30, Math.min(160, n)); }; // uguale alla partenza = costante
      add('Minuti', x.sec, tstep, 5, 21600, mmss, unmm, ch('sec')); add('Cadenza, rpm', x.cad, 5, 30, 160, String, int, ch('cad')); add('Fino a, rpm', x.cad2 || 0, poi, 0, 160, cad, uncad, ch('cad2'));
    } else if (x.t === 'cadrip') { add('Ripetizioni', x.n, 1, 1, 60, String, int, ch('n')); add('Minuti', x.sec, tstep, 5, 21600, mmss, unmm, ch('sec')); add('Cadenza, rpm', x.cad, 5, 30, 160, String, int, ch('cad')); add('Recupero, minuti', x.rsec, tstep, 5, 21600, mmss, unmm, ch('rsec')); add('Recupero, rpm', x.rcad, 5, 30, 160, String, int, ch('rcad')); }
    else if (x.t === 'ripetute') { add('Ripetizioni', x.n, 1, 1, 60, String, int, ch('n')); add('Minuti', x.sec, tstep, 5, 21600, mmss, unmm, ch('sec')); add(ul, x.w, st, 0, top, String, int, ch('w')); add('Cadenza', x.cad || 0, cstep, 0, 180, cad, uncad, ch('cad')); add('Recupero, minuti', x.rsec, tstep, 5, 21600, mmss, unmm, ch('rsec')); add(`Recupero, ${pc ? '% FTP' : 'watt'}`, x.rw, st, 0, top, String, int, ch('rw')); add('Recupero, cadenza', x.rcad || 0, cstep, 0, 180, cad, uncad, ch('rcad')); }
    else { add('Minuti', x.sec, tstep, 5, 21600, mmss, unmm, ch('sec')); if (x.t !== 'libero') { add(x.t === 'rampa' ? `Da, ${pc ? '%' : 'watt'}` : ul, x.w, st, 0, top, String, int, ch('w')); if (x.t === 'rampa') add(`A, ${pc ? '%' : 'watt'}`, x.w2, st, 0, top, String, int, ch('w2')); add('Cadenza', x.cad || 0, cstep, 0, 180, cad, uncad, ch('cad')); } }
    const o = el(`<div class="ordine"><button type="button" aria-label="Sposta su"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button><button type="button" aria-label="Sposta giù"><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button><button type="button" aria-label="Duplica"><svg viewBox="0 0 24 24"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg></button><button type="button" aria-label="Elimina"><svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div>`), [u, d, c, z] = o.children;
    u.onclick = () => { if (!i) return; w.items.splice(i - 1, 0, w.items.splice(i, 1)[0]); hot = i - 1; store(); rows(); draw(); }; d.onclick = () => { if (i === w.items.length - 1) return; w.items.splice(i + 1, 0, w.items.splice(i, 1)[0]); hot = i + 1; store(); rows(); draw(); }; c.onclick = () => { w.items.splice(i + 1, 0, structuredClone(x)); hot = i + 1; store(); rows(); draw(); }; z.onclick = () => { w.items.splice(i, 1); hot = -1; store(); rows(); draw(); }; e.append(o);
    e.addEventListener('pointerdown', () => { if (hot !== i) { hot = i; document.querySelectorAll('.blocco').forEach((q, k) => q.classList.toggle('tocco', k === i)); draw(); } }); box.append(e);
  });
}
function draw() {
  const w = get(), f = ftp(), c = compile(w, f), e = estimate(c, f), k = cadenze(c), solo = soloCad(c), voce = (v, t) => `<span><b>${v}</b>${t}</span>`; $('.wgraf').classList.toggle('doppio', pannelli(c)); drawWorkout($('#wGraf'), c, f, { hot, axis: true }); const i = list.indexOf(w), b = document.querySelectorAll('#wLista .cartello b')[i]; if (b) b.textContent = Math.round(c.total / 60) + '′';
  $('#wIn').hidden = solo; $('#wMetro').hidden = !k; const rpm = k ? voce(`${num(k.media)} rpm`, 'cadenza media') : '';
  $('#wSomma').innerHTML = !c.total ? '<span>Aggiungi il primo blocco.</span>' : solo ? voce(time(c.total), 'durata') + rpm + (k.max > k.min ? voce(`${num(k.min)}–${num(k.max)} rpm`, 'da tenere') : '') + '<span>I watt li scegli tu.</span>' : voce(time(c.total), 'durata') + voce(`${num(e.avg)} W`, 'media') + voce(`${num(e.np)} W`, 'normalizzata') + voce(num(e.IF, 2), 'IF') + voce(num(e.tss), 'TSS previsti') + voce(num(e.kj), 'kJ') + rpm;
}
// Grafico dell'allenamento: larghezza = tempo, altezza = watt con il colore della zona, oppure giri al minuto se il lavoro è di sola cadenza.
// Nell'editor, quando ci sono tutti e due, i pannelli sono due con lo stesso asse del tempo.
const pannelli = c => !soloCad(c) && new Set(c.segs.filter(s => s.cad).flatMap(s => [s.cad, s.cad2 || s.cad])).size > 1;
export function drawWorkout(cv, c, ftp, o = {}) {
  const [g, w, h] = fitCanvas(cv); if (!c.total) return; const solo = soloCad(c), due = o.axis && pannelli(c), x0 = o.axis ? 36 : 0, fondo = o.axis ? h - 20 : h, buio = '#1b1d1f', tenue = '#b9bec3', X = t => x0 + t / c.total * (w - x0);
  const pannello = (y0, y1, rpm) => {
    const alto = s => (rpm ? [s.cad, s.cad2 || s.cad] : [s.a, s.b]), top = Math.max(rpm ? 100 : ftp * 1.15, ...c.segs.map(s => Math.max(...alto(s).map(v => v || 0)))) * (rpm ? 1.16 : 1.06), Y = v => y1 - v / top * (y1 - y0);
    if (o.axis) { g.font = '500 13px Barlow, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; const st = due && rpm ? 50 : nice(top / 3); for (let v = 0; v < top; v += st) { const y = Y(v); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x0, Math.round(y), w - x0, 1); g.fillStyle = tenue; if (y > y0 + 14) g.fillText(num(v), x0 - 7, Math.min(y1 - 5, y)); } g.fillText(rpm ? 'rpm' : 'W', x0 - 7, y0 + 4); }
    for (const s of c.segs) {
      const [p, q] = alto(s), a = X(s.from), b = Math.max(a + 1, X(s.to) - (w > 300 ? 1.5 : 0.7)); g.globalAlpha = o.hot >= 0 && s.item !== o.hot ? 0.55 : 1;
      if (!p && p !== 0) { const y = Y(rpm ? 50 : ftp * 0.5); g.strokeStyle = o.dark ? buio : tenue; g.lineWidth = 2; g.setLineDash([5, 5]); g.strokeRect(a + 1, y, b - a - 2, y1 - y - 1); g.setLineDash([]); continue; }
      g.fillStyle = o.dark ? buio : rpm ? RPM : wattInk(Math.max(p, q), ftp); g.beginPath(); g.moveTo(a, y1); g.lineTo(a, Y(p)); g.lineTo(b, Y(q)); g.lineTo(b, y1); g.fill();
      if (rpm && o.axis) { const t = p === q ? num(p) : `${num(p)}–${num(q)}`; g.font = '600 15px "Barlow Condensed", sans-serif'; if (g.measureText(t).width < b - a - 6) { g.globalAlpha = 1; g.fillStyle = buio; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, (a + b) / 2, Math.max(Y(p), Y(q)) + 12); } }
    }
    g.globalAlpha = 1; if (o.axis && !rpm && ftp < top) { g.strokeStyle = '#d5d9dc'; g.lineWidth = 1.5; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(x0, Y(ftp)); g.lineTo(w, Y(ftp)); g.stroke(); g.setLineDash([]); g.fillStyle = '#fff'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.font = '600 13px Barlow, sans-serif'; g.fillText(`FTP ${ftp}`, w - 4, Y(ftp) - 9); }
  };
  const taglio = due ? Math.round(fondo * 0.62) : fondo; pannello(4, taglio, solo); if (due) pannello(taglio + 12, fondo, true);
  if (o.axis) { g.font = '500 13px Barlow, sans-serif'; g.fillStyle = tenue; g.textAlign = 'center'; g.textBaseline = 'middle'; const ms = [1, 2, 5, 10, 15, 20, 30, 60].find(m => c.total / 60 / m <= 13) || 60; for (let m = 0; m * 60 <= c.total; m += ms) g.fillText(m ? `${m}′` : '0', Math.min(w - 10, Math.max(x0 + 4, X(m * 60))), h - 7); }
  if (o.pos !== undefined) { const x = X(o.pos); g.fillStyle = 'rgba(245,196,0,.62)'; g.fillRect(0, 0, x, h); g.fillStyle = '#c8102e'; g.fillRect(x - 1.5, 0, 3, h); }
}
