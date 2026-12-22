// Pagina sensori: canali in tempo reale, dispositivi collegati, dati dell'atleta, rullo.
import { CHANNELS } from '../sensors.js';
import { TRAINERS } from '../physics.js';
import { settings } from '../store.js';
import { ZPCT, zoneOf } from '../record.js';
import { $, el, esc, num, toast } from './fmt.js';

let ctx, timer = 0;
const UNIT = { hr: 'bpm', power: 'W', cadence: 'rpm', speed: 'km/h' }, HOW = { hr: 'Fascia o bracciale Bluetooth, anche Polar e Bryton', power: 'Pedali, pedivelle, mozzi, rulli, BikeErg Concept2', cadence: 'Sensore sulla pedivella o dal misuratore', speed: 'Sensore sul mozzo: con un rullo non smart dà i watt stimati' };
export function init(c) { ctx = c; ctx.sensors.addEventListener('change', () => { mini(); if (!$('#sensori').hidden) devices(); }); mini(); setInterval(mini, 1000); }
export async function connect() { try { const s = await ctx.sensors.add(); if (s) toast(`${s.name} collegato.`); return !!s; } catch (e) { toast(e.message, true); return false; } }

export function mini() {
  const b = $('#mini'), S = ctx.sensors, r = ['hr', 'power', 'cadence', 'speed'].map(k => [k, S.read(k)]).filter(x => x[1]), wait = S.list.filter(s => s.state !== 'collegato'); let h;
  if (r.length) h = r.slice(0, 3).map(([k, v]) => `<div>${show(k, v.v)}<span>${UNIT[k]}</span></div>`).join(''); else if (S.list.some(s => s.state === 'collegato')) h = '<div class="chiama">Sensore collegato, in attesa di dati</div>'; else if (wait.length) h = `<div class="chiama">Collego ${esc(wait[0].name)}…</div>`; else h = '<div class="chiama">Collega un sensore</div>';
  if (b.innerHTML !== h) b.innerHTML = h; b.onclick = () => { if (S.list.length) ctx.go('sensori'); else connect(); };
}
const show = (k, v) => (k === 'speed' ? num(v * 3.6, 1) : num(v));
export function showPage() { page(); clearInterval(timer); timer = setInterval(live, 400); live(); }
export function hidePage() { clearInterval(timer); }

function page() {
  const a = settings.get('atleta'), c = settings.get('sensori'), S = ctx.sensors;
  $('#canali').innerHTML = `<h2 class="capo">Sensori</h2><button type="button" class="piatto" id="sAdd">Collega un sensore</button><p class="appunto">Accendi il sensore e chiudi le altre app che lo usano. Ne puoi collegare più di uno, uno alla volta. Serve il Bluetooth: i sensori solo ANT+ non funzionano.</p><div id="sCan" style="margin-top:12px"></div><h2 class="capo">Dispositivi</h2><div id="sDisp"></div><p class="appunto">Per il BikeErg: sul monitor PM5 tieni lo schermo acceso, apri Altre opzioni e attiva il wireless, poi scegli «PM5» nella finestra di Chrome.</p>`;
  $('#sAdd').onclick = connect; const box = $('#sCan'); for (const k of Object.keys(CHANNELS)) box.append(el(`<div class="canale" data-k="${k}"><b>–<i>${UNIT[k]}</i></b><div><strong>${CHANNELS[k]}</strong><small>${HOW[k]}</small></div></div>`));
  const f = (id, l, u, min, max, st = 1) => `<label class="campo"><span>${l}${u ? ', ' + u : ''}</span><input type="number" id="${id}" inputmode="decimal" min="${min}" max="${max}" step="${st}" value="${a[id]}"></label>`;
  $('#profilo').innerHTML = `<h2 class="capo">Atleta</h2><div class="griglia">${f('kg', 'Peso', 'kg', 35, 180, 0.5)}${f('cm', 'Statura', 'cm', 130, 220)}${f('ftp', 'FTP', 'W', 60, 600)}${f('hrRest', 'FC a riposo', 'bpm', 30, 110)}${f('hrThr', 'FC di soglia', 'bpm', 90, 220)}${f('hrMax', 'FC massima', 'bpm', 120, 230)}</div><p class="appunto" id="pZone"></p><p class="appunto" id="pStima"></p>
  <h2 class="capo">Rullo e bici</h2><div class="griglia"><label class="campo largo"><span>Rullo senza misuratore: curva per stimare i watt dalla velocità</span><select id="cRullo">${Object.entries(TRAINERS).map(([k, t]) => `<option value="${k}"${k === c.rullo ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select></label><label class="campo"><span>Circonferenza ruota, mm</span><input type="number" id="cRuota" min="1000" max="2400" value="${c.ruota}"></label><label class="campo" style="grid-column:span 2"><span>Pendenza simulata sul rullo smart: <b id="cPv">${c.pendenza}%</b></span><input type="range" id="cPend" min="0" max="100" step="10" value="${c.pendenza}"></label></div>
  <label class="leva"><input type="checkbox" id="cErg"${c.erg ? ' checked' : ''}>Negli allenamenti il rullo smart impone i watt (ERG)</label>`;
  for (const k of ['kg', 'cm', 'ftp', 'hrRest', 'hrThr', 'hrMax']) $('#' + k).onchange = e => { const v = parseFloat(e.target.value), i = e.target; if (!Number.isFinite(v) || v < +i.min || v > +i.max) { i.value = settings.get('atleta')[k]; toast(`Valore fuori dai limiti (${i.min}–${i.max}).`, true); return; } const n = { ...settings.get('atleta'), [k]: v, fatto: true }; if (!(n.hrRest < n.hrThr && n.hrThr < n.hrMax)) { i.value = settings.get('atleta')[k]; toast('La FC deve crescere da riposo a soglia a massima.', true); return; } settings.set('atleta', n); notes(); };
  $('#cRullo').onchange = e => settings.patch('sensori', { rullo: e.target.value }); $('#cRuota').onchange = e => settings.patch('sensori', { ruota: Math.max(1000, Math.min(2400, +e.target.value || 2105)) }); $('#cPend').oninput = e => { settings.patch('sensori', { pendenza: +e.target.value }); $('#cPv').textContent = e.target.value + '%'; }; $('#cErg').onchange = e => settings.patch('sensori', { erg: e.target.checked });
  notes(); devices(); void S;
}
function notes() {
  const a = settings.get('atleta'), z = ZPCT.map(p => Math.round(a.hrMax * p / 100)); $('#pZone').textContent = 'Zone in % della FC massima: ' + z.map((v, i) => `Z${i + 1} da ${v}`).join(', ') + ' bpm.';
  $('#pStima').textContent = `Con la sola fascia i watt sono stimati: a ${a.hrThr} bpm corrispondono ${a.ftp} W. Più FTP e FC di soglia sono precise, più la velocità è credibile.`;
}
function devices() {
  const S = ctx.sensors, box = $('#sDisp'); if (!box) return; box.innerHTML = S.list.length ? '' : `<p class="tenue">${S.supported ? 'Nessun dispositivo collegato.' : 'Questo browser non ha il Bluetooth per le pagine web: apri PalmRide con Chrome.'}</p>`;
  for (const s of S.list) { const st = { collego: 'Collegamento in corso', collegato: 'Collegato', perso: 'Segnale perso, riprovo', errore: 'Non risponde, riprovo', spento: 'Scollegato' }[s.state] || s.state, what = [...s.has].filter(k => CHANNELS[k]).map(k => CHANNELS[k].toLowerCase()).join(', '), e = el(`<div class="disp"><div><strong>${esc(s.name)}</strong><small class="tenue">${st}${what ? ': ' + what : ''}${s.ctl ? ', resistenza controllata' : ''}${s.battery !== null ? `. Batteria ${s.battery}%` : ''}</small></div><button type="button" class="piatto scuro">Scollega</button></div>`); e.querySelector('button').onclick = () => S.remove(s); box.append(e); }
  for (const c of document.querySelectorAll('.canale')) { const k = c.dataset.k, o = S.offers(k); c.querySelector('select')?.remove(); if (o.length > 1) { const cur = settings.get('sensori').fonte?.[k] || '', q = el(`<select aria-label="Sorgente per ${CHANNELS[k]}"><option value="">Scelta automatica</option>${o.map(s => `<option${s.name === cur ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select>`); q.onchange = () => settings.patch('sensori', { fonte: { ...settings.get('sensori').fonte, [k]: q.value } }); c.lastElementChild.append(q); } }
}
function live() { for (const c of document.querySelectorAll('.canale')) { const k = c.dataset.k, v = ctx.sensors.read(k), t = v ? show(k, v.v) : '–', b = c.querySelector('b'); if (b.firstChild.nodeValue !== t) b.firstChild.nodeValue = t; if (k === 'hr') b.style.color = v ? `var(--z${Math.max(1, zoneOf(v.v, settings.get('atleta').hrMax) + 1)})` : ''; const s = c.querySelector('small'), w = v ? `Da ${v.s.name}` : HOW[k]; if (s.textContent !== w) s.textContent = w; } }
