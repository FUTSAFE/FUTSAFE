// Scelta del percorso: cartelli, mappa, altimetria, opzioni di partenza.
import L from 'leaflet';
import { PRESETS } from '../presets.js';
import { giro } from '../stadi.js';
import { circuito } from '../circuiti.js';
import { giroRoma } from '../roma.js';
import { giroTorino } from '../torino-giri.js';
import { giroSanremo } from '../sanremo.js';
import { planRoute, planTour, unisci, planLoop, searchPlace, placeName, parseGpx } from '../routing.js';
import { buildRoute, quote, at, findClimbs } from '../route.js';
import { settings, data } from '../store.js';
import { drawProfile } from './profile.js';
import { $, el, esc, km, num, toast } from './fmt.js';
import { LIGHTS } from '../luci.js';
import { haversine } from '../geo.js';
import { PRESETS as WORKOUTS } from '../workout.js';

let ctx, map, line, line2, eye, marks = [], cur = null, custom = null, job = 0, saved = [];
export const current = () => cur;
export const workouts = () => settings.get('allenamenti') || WORKOUTS();

export function init(c) {
  ctx = c; map = L.map('mappa', { zoomControl: false, attributionControl: true, tapHold: false }).setView([45.07, 7.72], 12);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, percorsi <a href="https://brouter.de" target="_blank" rel="noopener">BRouter</a>' }).addTo(map); map.attributionControl.setPrefix('');
  line2 = L.polyline([], { color: '#1b1d1f', weight: 9, opacity: 0.9, interactive: false }).addTo(map); line = L.polyline([], { color: '#ffffff', weight: 5, interactive: false }).addTo(map); eye = L.marker([0, 0], { icon: L.divIcon({ className: '', html: '<div class="occhio"></div>', iconSize: [0, 0] }), interactive: false, keyboard: false });
  map.on('click', e => addPoint([e.latlng.lng, e.latlng.lat]));
  $('#cerca').onsubmit = e => { e.preventDefault(); find(); }; $('#luogo').oninput = e => { if (!e.target.value) $('#trovati').hidden = true; };
  $('#gpx').onclick = () => $('#gpxFile').click(); $('#gpxFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const g = parseGpx(await f.text()); await use({ ...g, key: 'gpx-' + hash(g.points)}); } catch (x) { toast(x.message, true); } };
  $('#daStrava').onclick = () => ctx.strava.pick(async t => use({ ...t, key: 'strava-' + hash(t.points) }));
  $('#vai').onclick = () => ctx.start(); const c2 = $('#alti'); let P = null;
  const move = e => { if (!cur || !P) return; const s = P.s(e.offsetX), p = at(cur.route, s), f = cur.route.frame; P = drawProfile(c2, cur.route, { cursor: s, climbs: cur.climbs }); const n = $('#altiNota'); n.hidden = false; n.textContent = `km ${km(s, 1)}, ${num(p.y)} m, ${num(p.grade * 100, 1)}%`; n.style.left = Math.max(80, Math.min(c2.clientWidth - 80, P.X(s))) + 'px'; eye.setLatLng([f.lat(p.z), f.lon(p.x)]).addTo(map); };
  const leave = () => { $('#altiNota').hidden = true; eye.remove(); if (cur) P = drawProfile(c2, cur.route, { climbs: cur.climbs }); };
  c2.addEventListener('pointerdown', move); c2.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) move(e); }); c2.addEventListener('pointerleave', leave); c2.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') leave(); });
  redraw = () => { if (cur) P = drawProfile(c2, cur.route, { climbs: cur.climbs }); };
  Promise.all(['500 13px Barlow', '600 13px Barlow', '500 14px "Barlow Condensed"', '600 14px "Barlow Condensed"', '700 14px "Barlow Condensed"'].map(f => document.fonts.load(f))).then(() => redraw()).catch(() => {}); // le tele non aspettano i caratteri: vanno chiesti prima
  new ResizeObserver(() => { map.invalidateSize(); redraw(); }).observe($('#percorso')); signs(); options();
  const ultimo = localStorage.getItem('palmride.ultimo'), pronto = PRESETS.find(p => p.key === ultimo); // l'ultimo percorso si apre senza aspettare l'elenco degli altri
  if (pronto || !ultimo) choose(pronto || PRESETS.find(p => p.key === 'superga'), true); else data.get('percorsi', ultimo).catch(() => null).then(r => choose(r || PRESETS.find(p => p.key === 'superga'), true)); elenco().then(signs).catch(() => {});
}
let redraw = () => {};
const hash = pts => { let h = 5381; for (let i = 0; i < pts.length; i += Math.max(1, Math.floor(pts.length / 400))) h = (h * 33 ^ Math.round(pts[i][0] * 1e5) ^ Math.round(pts[i][1] * 1e5) * 7) >>> 0; return h.toString(36) + pts.length.toString(36); };
const elenco = async () => { saved = (await data.indice('percorsi')).sort((a, b) => b.when - a.when); };
function signs() {
  const box = $('#cartelli'), mine = saved.filter(s => !PRESETS.some(p => p.key === s.key)).slice(0, 14); box.innerHTML = '';
  const add = (p, cls) => { const b = el(`<button type="button" class="cartello ${cls}" aria-pressed="${cur?.key === p.key}"><span>${esc(p.name)}</span><b>${num(p.km, p.km < 9.95 ? 1 : 0)}</b></button>`); b.onclick = () => choose(p); box.append(b); };
  if (mine.length) { box.append(el('<div class="gruppo">I tuoi percorsi</div>')); mine.forEach(p => add(p, 'mio')); }
  for (const p of PRESETS) p.gruppo ? box.append(el(`<div class="gruppo">${p.gruppo}</div>`)) : add(p, p.celebre ? 'celebre' : '');
}
export function options() {
  const o = settings.get('corsa'), w = workouts(), box = $('#scelte'), sel = (id, name, list, v) => `<label for="${id}">${name}</label><select id="${id}">${list.map(([k, t]) => `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  box.innerHTML = sel('oW', 'Allenamento', [['', 'Nessuno'], ...w.map(x => [x.id, x.name])], o.allenamento || '') + sel('oC', 'Compagni', [[0, 'Nessuno'], [4, '4 simulati'], [8, '8 simulati']], o.compagni) + sel('oL', 'Luce', Object.entries(LIGHTS).map(([k, l]) => [k, l.name]), o.luce);
  $('#oW').onchange = e => settings.patch('corsa', { allenamento: e.target.value || null }); $('#oC').onchange = e => settings.patch('corsa', { compagni: +e.target.value }); $('#oL').onchange = e => { settings.patch('corsa', { luce: e.target.value }); ctx.pronto(); };
}

const EDIZIONE = 2; // cambia quando cambia il modo di calcolare strade e quote: i percorsi salvati si aggiornano da soli appena c'è rete
const firma = p => JSON.stringify([EDIZIONE, p.pts, p.profile, p.stadio, p.tappe, p.circuito && [p.circuito, CIRCUITO], ...(p.roma ? [ROMA] : []), ...(p.torino ? [p.torino, TORINO] : []), ...(p.costa ? [p.costa, COSTA] : [])]), CIRCUITO = 2, ROMA = 1, TORINO = 1, COSTA = 1; // CIRCUITO cambia quando cambia la linea o l'altimetria di un circuito
const calcola = async p => (p.circuito ? circuito(p.circuito) : p.roma ? giroRoma(p.roma) : p.torino ? giroTorino(p.torino) : p.costa ? giroSanremo() : p.stadio ? unisci([{ points: giro(p.stadio), cls: 'stadio' }]) : p.tappe ? planTour(p.tappe) : planRoute(p.pts, { loop: p.loop, profile: p.profile, expect: p.km }));
async function choose(p, first = false) {
  const n = ++job; custom = null; tools(); clearMarks(); busy(p.name);
  try {
    const via = firma(p), mio = p.inverso || !p.pts && !p.stadio && !p.tappe && !p.circuito && !p.roma && !p.torino && !p.costa; let src = await data.get('percorsi', p.key).catch(() => null), vecchio = null; if (n !== job) return; if (src && !mio && src.via !== via) { vecchio = src; src = null; } if (!src) try { // un percorso già usato ha la sua traccia sul tablet
      src = { ...await calcola(p), key: p.key, name: p.name, via }; } catch (e) { if (!vecchio) throw e; src = vecchio; } if (n !== job) return; await use({ ...src, name: p.name, da: p.da }, n, !!src.dem);
  } catch (e) { if (n !== job) return; if (!first || navigator.onLine) toast(e.message, true); $('#scheda').innerHTML = `<h2>${esc(p.name)}</h2><p>Percorso non caricato. Tocca di nuovo il cartello per riprovare.</p>`; }
}
function busy(name) { $('#vai').disabled = true; $('#scheda').innerHTML = `<h2>${esc(name)}</h2><p>Calcolo la strada…</p>`; }

// Rende attivo un percorso: geometria subito, poi le quote del terreno, le stesse del mondo 3D.
export async function use(src, n = ++job, salvato = false) { // salvato: viene dal tablet, non va riscritto
  let r = buildRoute(src, !src.dem); if (src.dem && src.dem.length !== r.n) r = buildRoute(src); if (n !== job) return; r.key = src.key; cur = { key: src.key, name: src.name, da: src.da || '', route: r, src, climbs: [] };
  const ll = src.points.map(p => [p[1], p[0]]); line.setLatLngs(ll); line2.setLatLngs(ll); const b = line.getBounds(), wide = innerWidth > 860; map.fitBounds(b, { paddingTopLeft: [wide ? 380 : 40, 70], paddingBottomRight: [50, 60], maxZoom: 17 });
  tools(); localStorage.setItem('palmride.ultimo', src.key); const prima = src.dem && src.dem.length === r.n ? src.dem : null; let dem = src.edizione === EDIZIONE ? prima : null; if (!dem) salvato = false; $('#vai').disabled = false; signs(); if (!dem) { cur.climbs = findClimbs(r); card(); redraw(); const h = await ctx.call('heights', { lon0: r.frame.lon0, lat0: r.frame.lat0, X: Float64Array.from(r.X), Z: Float64Array.from(r.Z) }); if (n !== job) return; dem = h.H || prima; }
  if (dem) {
    quote(r, dem); cur.climbs = findClimbs(r); cur.dem = true; card(); redraw(); ctx.pronto();
  } else if (!r.eleFrom) { cur.piatto = true; card(); toast('Quote non disponibili: il percorso sarà piatto finché la rete non torna.', true); }
  if (salvato) return;
  const rec = scheda(src, r, dem);
  try { await data.put('percorsi', rec); await elenco(); for (const s of saved.filter(s => !PRESETS.some(p => p.key === s.key)).slice(24)) await data.del('percorsi', s.key); signs(); } catch { /* memoria piena: il percorso resta usabile */ }
}
const scheda = (src, r, dem) => ({ key: src.key, name: src.name, da: src.da || '', points: src.points, ways: src.ways, eleFrom: src.eleFrom, dem, km: r.length / 1000, when: saved.find(s => s.key === src.key)?.when || Date.now(), waypoints: src.waypoints || null, loop: src.loop || false, via: src.via || null, metri: src.metri || null, circuito: src.circuito || null, roma: src.roma || false, torino: src.torino || null, costa: src.costa || null, inverso: !!src.inverso, edizione: EDIZIONE });
// Ad app ferma mette sul tablet, uno alla volta e con calma, i percorsi pronti non ancora aperti: poi si aprono subito, anche senza rete.
export async function scorta(libero) {
  for (const p of PRESETS) {
    if (p.gruppo) continue; const via = firma(p); if (saved.some(s => s.key === p.key && s.via === via)) continue;
    await new Promise(r => setTimeout(r, 7000)); if (!libero()) return;
    try { const src = { ...await calcola(p), key: p.key, name: p.name, da: p.da, via }, r = buildRoute(src); if (!libero()) return; const h = await ctx.call('heights', { lon0: r.frame.lon0, lat0: r.frame.lat0, X: Float64Array.from(r.X), Z: Float64Array.from(r.Z) }); if (!h.H) return; await data.put('percorsi', scheda(src, r, h.H)); await elenco(); } catch { return; } // servizio occupato o rete assente: sarà per la prossima volta
  }
}
function card() {
  const r = cur.route, w = Math.max(1, Math.round(100 / r.ds)); let mx = 0; for (let i = 0; i + w < r.n; i += 5) mx = Math.max(mx, (r.H[i + w] - r.H[i]) / (w * r.ds)); const net = (r.H[r.n - 1] - r.H[0]) / r.length, main = cur.climbs.slice().sort((a, b) => b.gain - a.gain)[0], note = cur.dem || cur.piatto || r.eleFrom; // le quote arrivano un attimo dopo la strada
  $('#scheda').innerHTML = `<h2>${esc(cur.name)}</h2><dl><dt>Lunghezza</dt><dd>${km(r.length, 1)} km${r.closed ? ', ad anello' : ''}</dd><dt>Dislivello</dt><dd>${note ? num(r.ascent) + ' m' : '…'}</dd>${net > 0.03 ? `<dt>Pendenza media</dt><dd>${num(net * 100, 1)}%</dd>` : main ? `<dt>Salita principale</dt><dd>${km(main.to - main.from, 1)} km al ${num(main.grade * 100, 1)}%</dd>` : ''}<dt>Pendenza massima</dt><dd>${note ? num(mx * 100, 0) + '%' : '…'}</dd></dl>`;
}

// ---- Disegno a mano: si toccano i punti, la strada segue la rete OpenStreetMap ----
function clearMarks() { marks.forEach(m => m.remove()); marks = []; }
function addPoint(p) { if (!$('#trovati').hidden) { $('#trovati').hidden = true; return; } if (!custom) { custom = { pts: [], loop: false }; job++; line.setLatLngs([]); line2.setLatLngs([]); $('#vai').disabled = true; $('#scheda').innerHTML = '<h2>Il tuo percorso</h2><p>Tocca la mappa per aggiungere i punti di passaggio, oppure scegli un anello da qui.</p>'; } if (custom.pts.length >= 25) return toast('Massimo 25 punti di passaggio.', true); custom.pts.push(p); drawMarks(); tools(); if (custom.pts.length > 1) compute(); }
function drawMarks() { clearMarks(); custom.pts.forEach((p, i) => { const last = i === custom.pts.length - 1 && i > 0 && !custom.loop, m = L.marker([p[1], p[0]], { draggable: true, icon: L.divIcon({ className: '', html: `<div class="tappa ${i ? (last ? 'fine' : '') : 'via0'}">${i ? i : ''}</div>`, iconSize: [0, 0] }) }).addTo(map); m.on('dragend', () => { const q = m.getLatLng(); custom.pts[i] = [q.lng, q.lat]; if (custom.pts.length > 1) compute(); }); marks.push(m); }); }
function tools() {
  const box = $('#arnesi'), b = (t, fn, c = '') => { const x = el(`<button type="button" class="piatto ${c}">${t}</button>`); x.onclick = fn; box.append(x); }; box.innerHTML = ''; if (!custom) { box.append(el('<span class="guida">Tocca la mappa per disegnare un percorso tuo</span>')); if (cur && !cur.route.zone.length && !cur.route.circuito && !cur.route.roma && !cur.route.costa) b('Inverti il senso', inverti, 'scuro'); return; }
  if (custom.pts.length === 1) for (const d of [10, 20, 40, 60]) b(`Anello di ${d} km`, () => ring(d)); b('Togli l\'ultimo punto', () => { custom.pts.pop(); if (!custom.pts.length) { custom = null; clearMarks(); tools(); if (cur) use(cur.src); return; } drawMarks(); tools(); if (custom.pts.length > 1) compute(); else { line.setLatLngs([]); line2.setLatLngs([]); $('#vai').disabled = true; } }, 'scuro');
  if (custom.pts.length > 1) { b(custom.loop ? 'Riapri l\'anello' : 'Chiudi ad anello', () => { custom.loop = !custom.loop; drawMarks(); tools(); compute(); }); b('Inverti il senso', () => { custom.pts.reverse(); drawMarks(); compute(); }); }
}
// Lo stesso percorso al contrario: punti e tratti si rovesciano, le quote si rileggono. Un secondo tocco torna all'originale.
async function inverti() {
  const s = cur.src, inv = s.key.endsWith('-inv'), key = inv ? s.key.slice(0, -4) : s.key + '-inv', pronto = inv && (PRESETS.find(p => p.key === key) || saved.find(p => p.key === key)); if (pronto) return choose(pronto);
  const w = s.ways || [], L = w.length ? w[w.length - 1].to : 0; await use({ ...s, key, name: inv ? s.name.replace(/, al contrario$/, '') : `${s.name}, al contrario`, points: [...s.points].reverse(), ways: w.map((o, i) => ({ ...o, to: L - (i ? w[i - 1].to : 0) })).reverse(), dem: null, waypoints: null, via: null, inverso: !s.inverso });
}
async function compute() {
  const n = ++job; busy('Il tuo percorso'); try { const r = await planRoute(custom.pts, { loop: custom.loop }); if (n !== job) return; await use({ ...r, key: 'mio-' + hash(r.points), name: await nameFor(custom.pts, custom.loop), waypoints: custom.pts.slice(), loop: custom.loop }, n); } catch (e) { if (n === job) { toast(e.message, true); $('#scheda').innerHTML = '<h2>Il tuo percorso</h2><p>Sposta o togli l\'ultimo punto e riprova.</p>'; } }
}
async function ring(d) { const n = ++job, p = custom.pts[0]; busy(`Anello di ${d} km`); try { const r = await planLoop(p, d); if (n !== job) return; const nm = await placeName(p); if (n !== job) return; custom = null; clearMarks(); tools(); await use({ ...r, key: 'mio-' + hash(r.points), name: nm ? `Anello da ${nm}` : `Anello di ${d} km` }, n); } catch (e) { if (n === job) { toast(e.message, true); tools(); } } }
async function nameFor(pts, loop) { const a = await placeName(pts[0]); if (loop) return a ? `Anello da ${a}` : 'Anello'; const b = await placeName(pts[pts.length - 1]); return a && b ? (a === b ? `Giro a ${a}` : `${a} – ${b}`) : 'Il tuo percorso'; }
async function find() {
  const q = $('#luogo').value.trim(), box = $('#trovati'); if (q.length < 2) return; $('#luogo').blur(); box.hidden = false; box.innerHTML = '<button type="button" disabled>Cerco…</button>';
  try { const l = await searchPlace(q, map.getCenter()); box.innerHTML = ''; if (!l.length) box.append(el('<button type="button" disabled>Nessun luogo con questo nome</button>')); for (const p of l) { const b = el(`<button type="button">${esc(p.name)}<small>${esc(p.where)}</small></button>`); b.onclick = () => { box.hidden = true; $('#luogo').value = p.name; map.setView([p.lat, p.lon], 14); if (custom === null) toast('Tocca la mappa dove vuoi partire.'); }; box.append(b); } } catch { box.hidden = true; toast('La ricerca non risponde. Riprova o sposta la mappa a mano.', true); }
}
export function show() { map?.invalidateSize(); redraw(); options(); tools(); }
