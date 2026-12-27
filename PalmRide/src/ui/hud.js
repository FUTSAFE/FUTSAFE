// Quadro in corsa: cuore, watt, cadenza, strada, allenamento, altimetria.
import { fitCanvas, misura, profiloInCorsa, rimisura } from './profile.js';
import { drawWorkout } from './allenamento.js';
import { TOLL } from '../workout.js';
import { zoneOf } from '../record.js';
import { settings } from '../store.js';
import { $, km, num, time } from './fmt.js';

let R = null, full = true, note = 0, voice = null, audio = null, last = {};
const put = (q, t) => { if (last[q] !== t) { last[q] = t; const e = $(q), n = e.firstChild; if (n && n === e.lastChild && n.nodeType === 3) n.data = t; else e.textContent = t; } }, html = (q, t) => { if (last[q] !== t) { last[q] = t; $(q).innerHTML = t; } };
export function open(ride) {
  R = ride; last = {}; full = ride.route.length < 14000; $('#hud').hidden = false; $('#hud').classList.remove('nudo'); riquadri(); $('#hPiano').hidden = !ride.plan; delete $('#hCad').dataset.c; $('#pAgo').hidden = true; $('#hAvviso').hidden = true; $('#hMano').hidden = ride.manual === null; $('#hFps').hidden = !settings.get('corsa').fps; $('#hAlti').onclick = () => { full = !full; tick(R); };
  document.querySelectorAll('#hMano button').forEach(b => { b.onclick = () => { R.manual = Math.max(0, Math.min(900, R.manual + +b.dataset.d)); tick(R); }; }); if (!settings.get('atleta').ftp) return; tick(ride);
}
export function close() { folla(0); motori([], 0); metronomo(0); $('#hud').hidden = true; R = null; speechSynthesis?.cancel?.(); }
// Riquadri piccoli (predefiniti in orizzontale) o grandi; un tocco sul paesaggio li nasconde.
export function riquadri() { $('#hud').classList.toggle('snello', settings.get('corsa').riquadri !== 'grandi'); last = {}; rimisura(); }
export function nudo() { return $('#hud').classList.toggle('nudo'); }
export function manual(on) { $('#hMano').hidden = !on; }

export function tick(r) {
  if (r.route.zone.length || r.gp) { const i = r.p.i, corsa = r.state === 'corsa' && settings.get('corsa').voce !== false, dentro = corsa && (r.pubblico || r.route.zone.some(z => i >= z.a && i <= z.b)), strada = corsa && r.gente ? Math.min(0.13, r.gente.vicini * 0.0021) * (0.7 + 0.3 * Math.min(1, r.watts / r.athlete.ftp)) : 0; folla(dentro ? 0.03 + 0.11 * Math.min(1, r.watts / (r.athlete.ftp * 1.2)) + 0.22 * (r.boato || 0) : strada); if (!dentro) applausi(strada); }
  if (r !== R || !R) return; const a = r.athlete, z = zoneOf(r.hr, a.hrMax), p = r.p, g = r.goal();
  put('#hFc b', r.hr ? num(r.hr) : r.demoHr && r.kind === 'manuale' ? num(r.demoHr) : '–'); const zz = r.hr ? z : r.kind === 'manuale' && r.demoHr ? zoneOf(r.demoHr, a.hrMax) : -1; if (last.z !== zz) { last.z = zz; const e = $('#hZona'); e.textContent = zz < 0 ? '' : 'Z' + (zz + 1); e.style.setProperty('--c', zz < 0 ? 'var(--cordolo)' : `var(--z${zz + 1})`); }
  put('#hW b', r.kind ? num(r.watts) : '–'); put('#hWn', { misurata: `${num(r.watts / a.kg, 1)} W/kg`, 'dalla FC': 'stimati, da FC', 'dalla velocità': 'stimati, da ruota', manuale: 'a mano' }[r.kind] || 'nessun sensore'); put('#hCad b', r.cadReal !== null ? num(r.cadReal) : r.kind === 'manuale' ? num(r.cad) : '–'); // senza sensore non si mostra una cadenza inventata
  put('#hV', num(r.bike.v * 3.6, 1)); put('#hD', `${km(r.S, r.S < 1e5 ? 2 : 1)} km`); put('#hT', time(r.t)); if (r.corto) { put('#hUn', `Giro ${r.giro + 1}`); put('#hU', time(r.t - r.tGiro)); } else { put('#hUn', 'Dislivello'); put('#hU', `${num(climbed(r))} m`); }
  const st = r.street(); if (st) { html('#hVia', `${esc(st.name || 'Strada senza nome')}${st.ref ? `<i>${esc(st.ref.split(';')[0])}</i>` : ''}`); } if (last.st !== !!st) { last.st = !!st; $('#hVia').hidden = !st; }
  const sc = r.draft > 0.05; put('#hScia', `In scia, −${num(r.draft * 100)}% d'aria`); if (last.sc !== sc) { last.sc = sc; $('#hScia').hidden = !sc; }
  const bl = !!r.blu; if (last.bl !== bl) { last.bl = bl; $('#hBlu').hidden = !bl; }
  slope(p.grade); const L = r.route.length, da = Math.max(0, Math.min(L - 5000, Math.floor(p.s / 250) * 250 - 600)), w = full ? {} : { from: da, to: Math.min(L, da + 5000) }; profiloInCorsa($('#hAlti'), r.route, { pos: p.s, others: r.others.map(o => r.locate(o.S, {}).s), ...w }); mini(r); // la finestra di 5 km avanza a passi di 250 m
  if (r.plan) piano(r, g, a);
  if (!$('#hFps').hidden) { const s = r.world.stats; put('#hFps', `${num(s.fps)} fps  ${num(r.world.scale * 100)}%  ${s.calls}  ${num(s.tris / 1000)}k`); }
}
// Cartello giallo dell'allenamento. Nei tratti di sola cadenza il numero grande sono i giri da tenere.
function piano(r, g, a) {
  const metro = settings.get('corsa').metronomo === true, c = g?.cad || 0, vera = r.cadReal, dc = c && vera !== null ? Math.round(vera) - c : 0, giusta = Math.abs(dc) <= TOLL; metronomo(metro && r.state === 'corsa' ? c : 0);
  const ago = !!c && vera !== null, stato = !ago ? '' : giusta ? 'ok' : dc < 0 ? 'giu' : 'su'; if (last.ago !== ago) { last.ago = ago; $('#pAgo').hidden = !ago; } if (last.stato !== stato) { last.stato = stato; $('#hCad').dataset.c = stato; $('#pAgo').dataset.c = stato; } if (ago) { const x = Math.max(-48, Math.min(48, dc * 2.4)).toFixed(1); if (last.x !== x) { last.x = x; $('#pAgo i').style.transform = `translateX(${x}%)`; } }
  if (!g) { put('#pNome', 'Allenamento finito'); html('#pW', ''); html('#pC', ''); put('#pT', ''); put('#pPoi', 'Da qui pedali libero.'); return; }
  const w = g.watts === null ? null : g.watts * r.bias, solo = w === null && c; put('#pNome', g.seg.name); html('#pW', solo ? `${c}<i>rpm</i>` : w === null ? 'Libero' : `${num(w)}<i>W</i>`); html('#pC', c && !solo ? `${c}<i>rpm</i>` : ''); put('#pT', time(g.left));
  const T = []; if (w !== null) { const dw = r.watts - w; T.push(Math.abs(dw) <= Math.max(8, w * 0.05) ? 'Watt giusti' : `${dw < 0 ? 'Aggiungi' : 'Togli'} ${num(Math.abs(dw))} W`); }
  if (ago) T.push(giusta ? 'Cadenza giusta' : solo ? `${dc < 0 ? 'Accelera' : 'Rallenta'} di ${num(Math.abs(dc))} giri` : dc < 0 ? 'Cadenza più alta' : 'Cadenza più bassa'); else if (solo) T.push(metro ? 'Senza sensore di cadenza segui il metronomo' : 'Nessun sensore di cadenza');
  const n = g.next, giri = n?.cad ? `${n.cad + r.giri}${n.cad2 ? `–${n.cad2 + r.giri}` : ''} rpm` : ''; T.push(n ? `Poi ${n.a !== null ? `${n.name.toLowerCase()}, ${num(n.a * r.bias)} W` : giri ? (n.name === 'Cadenza' ? giri : `${n.name.toLowerCase()} a ${giri}`) : n.name.toLowerCase()} per ${time(n.sec)}` : 'Ultimo blocco'); put('#pPoi', T.join('. ') + '.');
  drawWorkout($('#pGraf'), r.plan, a.ftp, { dark: true, pos: r.wt });
}
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function climbed(r) { const c = r.rec.c.alt; r.upI ??= 0; r.upV ??= 0; for (; r.upI < c.length; r.upI++) { const v = c[r.upI]; r.upR ??= v; const d = v - r.upR; if (d > 1.5) { r.upV += d; r.upR = v; } else if (d < -1.5) r.upR = v; } return r.upV; }
// Il cartello «salita ripida» con la pendenza vera sotto le ruote.
function slope(g) { const v = Math.round(Math.abs(g) * 100), dir = g >= 0, k = v < 1 ? 'piano' : v + (dir ? 'su' : 'giu'); if (last.k === k) return; last.k = k; $('#hPend').innerHTML = v < 1 ? '' : `<svg viewBox="0 0 112 98" role="img" aria-label="${dir ? 'Salita' : 'Discesa'} ${v}%"><path d="M56 5L107 93H5z" fill="#c8102e" stroke="#c8102e" stroke-width="8" stroke-linejoin="round"/><path d="M56 22L92 84H20z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="${dir ? 'M27 83L85 83L85 69z' : 'M27 69L27 83L85 83z'}" fill="#1b1d1f"/><text x="56" y="67" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="${v > 9 ? 27 : 30}" fill="#1b1d1f">${v}%</text></svg>`; }
function mini(r) { // mappa orientata nel verso di marcia
  const c = $('#hMappa'); if (!misura(c)[0]) return; const [g, w, h] = fitCanvas(c), p = r.p, R0 = r.route, vista = r.corto ? Math.max(240, R0.length * 0.6) : 900, k = w / vista, ca = p.tx, sa = p.tz, T = (x, z) => { const dx = x - p.x, dz = z - p.z; return [w / 2 + (-sa * dx + ca * dz) * k, h * 0.68 - (ca * dx + sa * dz) * k]; }; g.fillStyle = 'rgba(28,30,33,.62)'; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.lineCap = 'round'; const n = Math.min(R0.closed ? (R0.n >> 1) - 1 : 1e9, Math.round(vista / R0.ds)), path = (a, b) => { g.beginPath(); let on = false; for (let i = a; i <= b; i += 3) { const j = R0.closed ? ((i % (R0.n - 1)) + R0.n - 1) % (R0.n - 1) : i; if (j < 0 || j >= R0.n) { on = false; continue; } const [x, y] = T(R0.X[j], R0.Z[j]); on ? g.lineTo(x, y) : g.moveTo(x, y); on = true; } }; path(p.i - n, p.i + n); g.strokeStyle = '#8b9197'; g.lineWidth = 6; g.stroke(); path(p.dir > 0 ? p.i : p.i - n, p.dir > 0 ? p.i + n : p.i); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
  for (const o of r.gp?.auto.auto || []) { const q = r.locate(o.S, {}), [x, y] = T(q.x, q.z); g.fillStyle = o.tinta; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); }
  for (const o of r.others) { const q = r.locate(o.S, {}), [x, y] = T(q.x, q.z); g.fillStyle = '#b9bec3'; g.strokeStyle = '#26282b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.stroke(); } const [x, y] = T(p.x, p.z); g.fillStyle = '#0b57a4'; g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y - 11); g.lineTo(x + 8, y + 8); g.lineTo(x, y + 4); g.lineTo(x - 8, y + 8); g.closePath(); g.fill(); g.stroke();
}
export function sign(text, sub = '', ms = 4200) { const e = $('#hAvviso'); e.innerHTML = esc(text) + (sub ? `<small>${esc(sub)}</small>` : ''); e.hidden = false; clearTimeout(note); if (ms) note = setTimeout(() => { e.hidden = true; }, ms); }
export function unsign() { clearTimeout(note); $('#hAvviso').hidden = true; }
export function beep(f = 880, ms = 130, v = 0.18) { try { audio ||= new AudioContext(); if (audio.state === 'suspended') audio.resume(); const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + ms / 1000); o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + ms / 1000 + 0.02); } catch { /* audio non disponibile */ } }
// Metronomo: un tocco per giro di pedali, messo in fila con mezzo secondo d'anticipo sull'orologio dell'audio.
let battito = 0;
export function metronomo(rpm) {
  if (!rpm) { battito = 0; return; }
  try {
    audio ||= new AudioContext(); if (audio.state === 'suspended') audio.resume(); const ora = audio.currentTime; if (battito < ora) battito = ora + 0.05;
    for (; battito < ora + 0.55; battito += 60 / rpm) { const o = audio.createOscillator(), g = audio.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(1750, battito); o.frequency.exponentialRampToValueAtTime(820, battito + 0.03); g.gain.setValueAtTime(0.34, battito); g.gain.exponentialRampToValueAtTime(0.001, battito + 0.06); o.connect(g).connect(audio.destination); o.start(battito); o.stop(battito + 0.07); }
  } catch { /* audio non disponibile */ }
}
// Brusio del pubblico dentro gli stadi: rumore filtrato, più forte quando si spinge.
let coro = null;
export function folla(v) {
  if (!coro && v <= 0) return;
  try {
    if (!coro) {
      audio ||= new AudioContext(); const n = audio.sampleRate * 4, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0); let a = 0;
      for (let i = 0; i < n; i++) { a = a * 0.82 + (Math.random() * 2 - 1) * 0.18; d[i] = a * 2.6 * (0.78 + 0.22 * Math.sin(i / n * 2 * Math.PI * 3)); }
      const s = audio.createBufferSource(), f = audio.createBiquadFilter(); coro = audio.createGain(); s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 640; f.Q.value = 0.55; coro.gain.value = 0; s.connect(f).connect(coro).connect(audio.destination); s.start();
    }
    if (audio.state === 'suspended') audio.resume(); coro.gain.setTargetAtTime(v, audio.currentTime, v > 0 ? 0.9 : 0.15);
  } catch { /* senza audio si pedala lo stesso */ }
}
// Lungo la strada: battiti di mani sparsi nel prossimo quarto di secondo e, ogni tanto, un campanaccio.
let mano = null;
function applausi(v) {
  if (v < 0.012) return;
  try {
    audio ||= new AudioContext(); if (audio.state === 'suspended') audio.resume(); const t = audio.currentTime, caso = Math.random, lato = () => { const p = audio.createStereoPanner(); p.pan.value = caso() * 1.6 - 0.8; p.connect(audio.destination); return p; };
    if (!mano) { const n = Math.round(audio.sampleRate * 0.045), d = (mano = audio.createBuffer(1, n, audio.sampleRate)).getChannelData(0); for (let i = 0; i < n; i++) d[i] = (caso() * 2 - 1) * Math.exp(-7 * i / n); }
    for (let i = Math.min(9, Math.round(v * 80)); i > 0; i--) { const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = mano; f.type = 'bandpass'; f.frequency.value = 900 + 1500 * caso(); f.Q.value = 1.1; g.gain.value = v * (0.5 + caso()); s.connect(f).connect(g).connect(lato()); s.start(t + caso() * 0.25); }
    if (caso() < v * 1.8) for (const [hz, k] of [[587, 1], [845, 0.8]]) { const o = audio.createOscillator(), f = audio.createBiquadFilter(), g = audio.createGain(), q = t + 0.02; o.type = 'square'; o.frequency.value = hz * (0.97 + 0.06 * caso()); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 1; g.gain.setValueAtTime(v * 0.5 * k, q); g.gain.exponentialRampToValueAtTime(0.0008, q + 0.34); o.connect(f).connect(g).connect(lato()); o.start(q); o.stop(q + 0.36); }
  } catch { /* senza audio si pedala lo stesso */ }
}
// Motori delle monoposto: due voci per le due vetture più vicine, con marce, distanza, lato e effetto Doppler. Se nessuno la richiama, il suono sfuma da solo.
let motore = null; const MARCE = [0, 21, 29, 37, 45, 53, 61, 69, 80];
export function motori(voci, v) {
  const on = voci.length && settings.get('corsa').voce !== false; if (!motore && (!on || Math.abs(voci[0].g) > 240)) return;
  try {
    audio ||= new AudioContext(); if (audio.state === 'suspended') audio.resume();
    motore ||= [0, 1].map(() => { const a = audio.createOscillator(), b = audio.createOscillator(), h = audio.createGain(), f = audio.createBiquadFilter(), g = audio.createGain(), p = audio.createStereoPanner(); a.type = 'sawtooth'; b.type = 'square'; h.gain.value = 0.45; f.type = 'lowpass'; f.Q.value = 0.8; g.gain.value = 0; p.pan.value = -0.3; a.connect(f); b.connect(h).connect(f); f.connect(g).connect(p).connect(audio.destination); a.start(); b.start(); return { a, b, f, g }; });
    const t = audio.currentTime; motore.forEach((m, i) => {
      const q = on ? voci[i] : null, G = m.g.gain; G.cancelScheduledValues(t); if (!q || Math.abs(q.g) > 260) { G.setTargetAtTime(0, t, 0.08); return; }
      const d = Math.hypot(q.g, 3.3), via = (q.v - v) * q.g / d, k = MARCE.findIndex((x, j) => j && q.v < x), lo = MARCE[(k < 0 ? 8 : k) - 1], hi = MARCE[k < 0 ? 8 : k], giri = k === 1 ? 0.36 + 0.64 * q.v / hi : 0.66 + 0.34 * (q.v - lo) / (hi - lo), F = 540 * giri * 340 / Math.max(200, 340 + via); // via: di quanto si allontana, m/s
      m.a.frequency.setTargetAtTime(F, t, 0.02); m.b.frequency.setTargetAtTime(F * 0.5, t, 0.02); m.f.frequency.setTargetAtTime(500 + 3200 / (1 + d / 40), t, 0.05); G.setTargetAtTime((q.v < 1 ? 0.35 : 1) * 0.085 / (1 + (d / 13) ** 1.35), t, 0.04); G.setTargetAtTime(0, t + 0.45, 0.12);
    });
  } catch { /* senza audio si pedala lo stesso */ }
}
export function say(t) { if (settings.get('corsa').voce === false || !window.speechSynthesis) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); voice ||= speechSynthesis.getVoices().find(v => v.lang?.startsWith('it')); if (voice) u.voice = voice; u.lang = 'it-IT'; u.rate = 1.05; speechSynthesis.speak(u); } catch { /* voce non disponibile */ } }
