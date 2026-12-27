// Avvio dell'app, navigazione e ciclo di una corsa.
import { RATES, screenHz } from './rhythm.js';
import { makeWorker } from './api.js';
import { settings, data } from './store.js';
import { Sensors } from './sensors.js';
import { CAMERAS, LIGHTS } from './luci.js';
import { aggiornamenti } from './aggiorna.js';
import * as strava from './strava.js';
import * as invio from './invio.js';
import * as percorso from './ui/percorso.js';
import * as allenamento from './ui/allenamento.js';
import * as sensori from './ui/sensori.js';
import * as storico from './ui/storico.js';
import * as hud from './ui/hud.js';
import { $, $$, el, esc, giroT, km, num, time, toast } from './ui/fmt.js';

const call = makeWorker(), sensors = new Sensors(() => settings.get('sensori'));
let world = null, ride = null, lock = null, page = 'percorso', raf = 0, garage = null;
// La grafica 3D è un file a parte: il menu compare prima e lei arriva subito dopo.
let m3 = null; const mondo = () => (m3 ||= import('./mondo.js').then(m => { garage = m.ciclista; garage.init(ctx); return m; }).catch(e => { m3 = null; throw e; }));
async function terra() {
  const { World } = await mondo(); if (world) return world; const o = settings.get('corsa'), c = $('#gl'); world = new World(c, call, { quality: o.qualita, rate: o.ritmo, hz }); world.setLight(o.luce);
  addEventListener('resize', () => world.resize()); let persa = 0; // Android può togliere la grafica a un'app in secondo piano e poi ridarla: la scena si ricarica da sola
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); clearTimeout(attesa); world.smetti(); persa = setTimeout(() => { if (ride) toast('La grafica si è interrotta. Ricarica la pagina: l\'uscita è salvata.', true); }, 4000); });
  c.addEventListener('webglcontextrestored', () => { clearTimeout(persa); if (!ride) { world.clear(); prepara(); } }); return world;
}
// Frequenza dello schermo, misurata a pagina ferma: serve a scegliere il ritmo dei fotogrammi.
let hz = 60; { const g = []; let p = 0; const f = t => { if (p) g.push(t - p); p = t; if (g.length < 60) { requestAnimationFrame(f); return; } hz = Math.max(hz, screenHz(g)); if (world && !ride) { world.rhythm.hz = hz; world.setRate(settings.get('corsa').ritmo); } }; setTimeout(() => requestAnimationFrame(f), 1500); }
const ctx = {
  call, sensors, version: __VERSION__, go, ask, dialog, start,
  world: () => world, pronto: () => prepara(),
  strava: { setup, pick },
};
const pages = { percorso: [percorso.show], allenamento: [allenamento.show], ciclista: [async () => { const w = await terra(); await w.trame; if (page !== 'ciclista') return; w.accendi(true); garage.show(); }, () => { garage?.hide(); world?.accendi(false); }], sensori: [sensori.showPage, sensori.hidePage], storico: [storico.show] };

function go(p) {
  if (page !== p) pages[page][1]?.(); page = p; for (const b of $$('.testa nav button')) b.setAttribute('aria-selected', b.dataset.p === p); for (const s of $$('.pagina')) s.hidden = s.id !== p; const ko = e => { console.error(e); toast(p === 'ciclista' ? 'La grafica 3D non parte su questo dispositivo.' : e.message, true); }; try { pages[p][0]()?.catch?.(ko); } catch (e) { ko(e); } if (p === 'percorso') prepara();
}

// ---- Anticipo: mentre si guarda il percorso, la partenza si costruisce da sola ----
let attesa = 0, scorta = false; const rete = navigator.connection, parco = () => rete?.saveData === true, calmo = () => !ride && !document.hidden && navigator.onLine && !parco() && rete?.type !== 'cellular';
function prepara() {
  clearTimeout(attesa); world?.smetti(); if (ride || document.hidden || parco() || rete?.type === 'cellular') return;
  attesa = setTimeout(async () => {
    const c = percorso.current(); if (!c?.dem || ride || page !== 'percorso') return;
    try { const respiro = () => new Promise(r => setTimeout(r, 40)), { provini, preparaTifo } = await mondo(); await respiro(); const w = await terra(); await respiro(); if (ride) return; if (await w.anticipa(c.route, settings.get('corsa').luce, provini, () => !ride && page === 'percorso' && !document.hidden)) { if (settings.get('corsa').tifo !== false && !ride) preparaTifo(w, c.route, settings.get('atleta').nome); if (scorta) return; scorta = true; setTimeout(() => { if (calmo()) percorso.scorta(calmo); else scorta = false; }, 15000); } } catch (e) { console.warn(e); } // senza anticipo si carica tutto a «Pedala»
  }, 900);
}
function dialog(html, wire) { const d = $('#dlg'); d.innerHTML = html; wire?.(d); d.showModal(); return d; }
function ask(title, text, yes, fn) { dialog(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="azioni"><button type="button" class="piatto male" id="dSi">${esc(yes)}</button><button type="button" class="piatto scuro" id="dNo">Annulla</button></div>`, d => { d.querySelector('#dSi').onclick = () => { d.close(); fn(); }; d.querySelector('#dNo').onclick = () => d.close(); }); }

// ---- Prima di partire ----
function start() {
  const c = percorso.current(), a = settings.get('atleta'); if (!c) return; if (!a.fatto) return who(start); if (!a.nome && !a.anonimo) return nome(start);
  if (!sensors.list.some(s => s.state === 'collegato')) { dialog(`<h2>Nessun sensore collegato</h2><p>Collega la fascia, il BikeErg o un misuratore di potenza. Per dare solo un'occhiata puoi partire in prova e regolare i watt a mano.</p><div class="azioni"><button type="button" class="piatto" id="dC">Collega un sensore</button><button type="button" class="piatto scuro" id="dP">Parti in prova</button><button type="button" class="piatto scuro" id="dN">Annulla</button></div>`, d => { d.querySelector('#dC').onclick = async () => { if (await sensori.connect()) { d.close(); start(); } }; d.querySelector('#dP').onclick = () => { d.close(); launch(true); }; d.querySelector('#dN').onclick = () => d.close(); }); return; }
  launch(false);
}
// Il nome che finisce sui cartelloni e sull'asfalto: si chiede una volta sola.
function nome(next) {
  dialog('<h2>Che nome scrivo sui cartelloni?</h2><p>Lungo la strada trovi cartelloni, tifosi e scritte sull\'asfalto che ti incitano. Il nome si cambia quando vuoi nella pagina Ciclista.</p><label class="campo"><span>Nome</span><input id="dNome" maxlength="14" autocomplete="off" autocapitalize="words"></label><div class="azioni"><button type="button" class="piatto" id="dOk">Scrivi questo</button><button type="button" class="piatto scuro" id="dNo">Senza nome</button></div>', d => {
    const via = v => { settings.patch('atleta', v); d.close(); next(); }, i = d.querySelector('#dNome'), ok = () => { const n = i.value.trim(); n ? via({ nome: n }) : i.focus(); }; d.querySelector('#dOk').onclick = ok; i.onkeydown = e => { if (e.key === 'Enter') ok(); }; d.querySelector('#dNo').onclick = () => via({ anonimo: true });
  });
}
function who(next) {
  const a = settings.get('atleta'), f = (id, l, min, max) => `<label class="campo"><span>${l}</span><input type="number" inputmode="numeric" id="w_${id}" min="${min}" max="${max}" value="${a[id]}"></label>`;
  dialog(`<h2>I tuoi dati</h2><p>Servono per calcolare velocità, zone e watt. Li ritrovi nella pagina Sensori.</p><label class="campo" style="margin-bottom:12px"><span>Nome, per i cartelloni lungo la strada</span><input id="wChi" maxlength="14" autocomplete="off" autocapitalize="words" value="${esc(a.nome)}"></label><div class="griglia">${f('kg', 'Peso, kg', 35, 180)}${f('cm', 'Statura, cm', 130, 220)}${f('ftp', 'FTP, W', 60, 600)}${f('hrRest', 'FC a riposo', 30, 110)}${f('hrThr', 'FC di soglia', 90, 220)}${f('hrMax', 'FC massima', 120, 230)}</div><div class="azioni"><button type="button" class="piatto" id="dOk">Salva e continua</button></div>`, d => { d.querySelector('#dOk').onclick = () => { const chi = d.querySelector('#wChi').value.trim(), n = { ...a, nome: chi, anonimo: !chi, fatto: true }; for (const i of d.querySelectorAll('input[type=number]')) { const v = parseFloat(i.value); if (!(v >= +i.min && v <= +i.max)) { i.focus(); return toast(`Controlla il valore: da ${i.min} a ${i.max}.`, true); } n[i.id.slice(2)] = v; } if (!(n.hrRest < n.hrThr && n.hrThr < n.hrMax)) return toast('La FC deve crescere da riposo a soglia a massima.', true); settings.set('atleta', n); d.close(); next(); }; });
}

// ---- Corsa ----
let parte = false;
async function launch(manual) {
  const c = percorso.current(), o = settings.get('corsa'); if (!c || parte) return; parte = true; clearTimeout(attesa); try { document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); } catch { /* resta in finestra */ }
  setTimeout(() => hud.beep(1, 10, 0.0001), 50); $('#carico').hidden = false; $('#menu').hidden = true; $('#gl').classList.remove('spento'); $('#caricoTitolo').textContent = c.name; $('#caricoNota').textContent = 'Costruisco strade, case e montagne dalle mappe aperte.'; $('#caricoBarra').style.transform = 'scaleX(0)'; let annullato = false; $('#caricoStop').onclick = () => { annullato = true; leave(); };
  let w, M; try { M = await mondo(); w = await terra(); } catch (e) { console.error(e); leave(); toast(e instanceof TypeError && !navigator.onLine ? 'Manca un pezzo dell\'app: riaprila una volta con la rete accesa.' : 'La grafica 3D non parte: in questo browser manca WebGL 2 oppure è disattivato.', true); return; } finally { parte = false; }
  if (annullato) return; if (w.renderer.getContext().isContextLost()) { toast('La grafica si era interrotta: riapro l\'app.'); setTimeout(() => location.reload(), 1200); return; } w.smetti(); w.acceso = true; w.setLight(o.luce); w.rhythm.hz = hz; w.rate = o.ritmo; w.setQuality(o.qualita);
  const wo = percorso.workouts().find(x => x.id === o.allenamento) || null, primato = await storico.primato(c.key, M.corto(c.route)); if (annullato) return;
  ride = new M.Ride({ world: w, route: c.route, sensors, athlete: settings.get('atleta'), look: settings.get('look'), opts: o, cfg: () => settings.get('sensori'), workout: wo, primato, onTick: hud.tick, onEvent: event, onSuono: hud.motori }); if (manual) ride.manual = Math.round(settings.get('atleta').ftp * 0.7 / 10) * 10; const mine = ride; $('#caricoStop').onclick = () => leave();
  try { await ride.start(f => { $('#caricoBarra').style.transform = `scaleX(${f})`; }); } catch (e) { if (ride === mine) { leave(); toast(e.message, true); } return; } if (ride !== mine) return;
  w.resize(); $('#carico').hidden = true; hud.open(ride); wake(); hud.sign(c.name, manual ? 'Regola i watt con − e + sotto la cadenza' : 'Pedala per partire', manual ? 5000 : 0); cancelAnimationFrame(raf); let ultimo = 0; const loop = t => { raf = requestAnimationFrame(loop); if (mine.state === 'pausa' && t - ultimo < 180) return; if (w.rhythm.due(t)) { ultimo = t; mine.frame(t); } }; if (!window.PALM_STEP) raf = requestAnimationFrame(loop); // in pausa bastano pochi fotogrammi: la batteria ringrazia
  setTimeout(() => { if (ride === mine && w.guasto()) toast('La scheda grafica non accetta un pezzo del disegno. Riavvia Chrome e riprova.', true); }, 1500);
}
function event(k, x) {
  if (k === 'via') { hud.unsign(); } else if (k === 'blocco') { if (!x) { hud.sign('Allenamento finito', 'Continua libero o premi pausa per chiudere'); hud.say('Allenamento finito'); hud.beep(660, 500); return; } hud.beep(1180, 380); hud.say(annuncio(x)); } else if (k === 'giri') hud.say(x.su ? 'Accelera, ' + x.cad : 'Rallenta, ' + x.cad); else if (k === 'conto') hud.beep(760, 110); else if (k === 'giro') { const su = x.record || x.meglio; hud.sign(`Giro ${x.n}: ${giroT(x.t)}`, x.record ? 'Nuovo record su questo giro' : x.meglio ? 'Il più veloce di oggi' : x.dal > 0 ? `${num(x.dal, 1)} s dal tuo giro migliore` : ''); hud.beep(su ? 1180 : 880, 160); if (x.t > 90) hud.say(`Giro ${x.n}. ${say(Math.round(x.t))}${su ? '. Il più veloce' : ''}`); } else if (k === 'arrivo') { const g = ride.primato; hud.sign(`Arrivo in ${time(x)}`, g ? (x < g ? `Nuovo record: ${time(g - x)} in meno` : `${time(x - g)} dal tuo record`) : ride.route.closed ? 'Continua per un altro giro' : 'Continua: si torna indietro', 7000); hud.beep(988, 160); setTimeout(() => hud.beep(1319, 420), 170); } else if (k === 'salva') data.put('varie', ride.rec.pack(), 'corso').catch(() => {});
}
// «Ripetuta 2 di 6. Cadenza 110. 1 minuto» oppure «Blocco. 220 watt, cadenza 90. 10 minuti».
function annuncio(x) {
  const g = x.seg, w = x.watts === null ? null : Math.round(x.watts * ride.bias), giri = x.cad ? `cadenza ${x.cad}${g.cad2 ? ` fino a ${g.cad2 + ride.giri}` : ''}` : '';
  return w === null && giri ? `${g.name === 'Cadenza' ? '' : g.name + '. '}${giri}. ${say(g.sec)}` : `${g.name}. ${w === null ? 'Libero' : w + ' watt'}${giri ? ', ' + giri : ''}. ${say(g.sec)}`;
}
const say = s => { const m = Math.floor(s / 60), r = s % 60; return `${m ? `${m} ${m === 1 ? 'minuto' : 'minuti'}` : ''}${m && r ? ' e ' : ''}${r ? `${r} secondi` : ''}`; };
async function wake() { try { lock = await navigator.wakeLock?.request('screen'); } catch { lock = null; } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && ride && ride.state !== 'carico') { wake(); ride.last = performance.now(); } else if (ride?.rec?.n) data.put('varie', ride.rec.pack(), 'corso').catch(() => {}); else if (document.hidden) world?.smetti(); else if (page === 'percorso') prepara(); });

function pause() {
  if (!ride || ride.state === 'carico') return; ride.pause(); hud.folla(0); hud.motori([], 0); const o = settings.get('corsa'), q = ride.plan && ride.goal(), conW = q && !ride.solo, conC = q && ride.plan.segs.some(s => s.cad);
  const d = dialog(`<h2>In pausa</h2><p>${km(ride.S, 2)} km in ${time(ride.t)}.</p><div class="azioni"><button type="button" class="piatto" id="dR">Riprendi</button><button type="button" class="piatto male" id="dF">Termina l'uscita</button></div><div class="griglia" style="margin-top:22px"><label class="campo"><span>Grafica</span><select id="dG"><option value="auto">Automatica</option><option value="fluida">Più fluida</option><option value="bella">Più dettagliata</option></select></label><label class="campo"><span>Fotogrammi al secondo</span><select id="dH"><option value="auto">Automatici (${Math.min(hz, RATES[world.tier])})</option>${RATES.map(v => `<option value="${v}">${v}${v > hz ? ` (schermo: ${hz})` : ''}</option>`).join('')}</select></label><label class="campo"><span>Riquadri in orizzontale</span><select id="dQ"><option value="piccoli">Piccoli</option><option value="grandi">Grandi</option></select></label><label class="campo"><span>Visuale</span><select id="dV">${CAMERAS.map((c, i) => `<option value="${i}">${c}</option>`).join('')}</select></label>${conW ? `<label class="campo"><span>Intensità allenamento</span><select id="dB">${[80, 85, 90, 95, 100, 105, 110, 115, 120].map(v => `<option value="${v / 100}">${v}%</option>`).join('')}</select></label>` : ''}${conC ? `<label class="campo"><span>Cadenza da tenere</span><select id="dC">${[-15, -10, -5, 0, 5, 10, 15].map(v => `<option value="${v}">${v ? `${v > 0 ? '+' : '−'}${Math.abs(v)} rpm` : 'Come scritta'}</option>`).join('')}</select></label>` : ''}</div><div style="margin-top:12px"><label class="leva"><input type="checkbox" id="dVo">Voce, segnali e rumori</label>${conC ? '<label class="leva"><input type="checkbox" id="dMe">Metronomo alla cadenza da tenere</label>' : ''}<label class="leva"><input type="checkbox" id="dM">Regola i watt a mano</label><label class="leva"><input type="checkbox" id="dTi">Cartelloni, tifosi e scritte sull'asfalto</label>${ride.gp ? '<label class="leva"><input type="checkbox" id="dGp">Monoposto in pista</label>' : ''}<label class="leva"><input type="checkbox" id="dFp">Mostra i fotogrammi al secondo</label></div>${q ? '<div class="azioni"><button type="button" class="piatto scuro" id="dS">Salta questo blocco</button></div>' : ''}`, e => {
    const s = i => e.querySelector(i); s('#dG').value = o.qualita; s('#dH').value = o.ritmo || 'auto'; s('#dQ').value = o.riquadri || 'piccoli'; s('#dQ').onchange = v => { settings.patch('corsa', { riquadri: v.target.value }); hud.riquadri(); hud.tick(ride); }; s('#dV').value = ride.cam; s('#dVo').checked = o.voce !== false; s('#dM').checked = ride.manual !== null; s('#dFp').checked = o.fps; s('#dTi').checked = o.tifo !== false; s('#dTi').onchange = v => { settings.patch('corsa', { tifo: v.target.checked }); ride.tifa(v.target.checked); }; if (ride.gp) { s('#dGp').checked = o.monoposto !== false; s('#dGp').onchange = v => { settings.patch('corsa', { monoposto: v.target.checked }); ride.gp.monta(v.target.checked); }; } if (conW) { s('#dB').value = ride.bias; s('#dB').onchange = v => { ride.bias = +v.target.value; }; } if (conC) { s('#dC').value = ride.giri; s('#dC').onchange = v => { ride.giri = +v.target.value; }; s('#dMe').checked = o.metronomo === true; s('#dMe').onchange = v => settings.patch('corsa', { metronomo: v.target.checked }); } if (q) { s('#dS').onclick = () => { ride.skip(); e.close(); }; }
    s('#dR').onclick = () => e.close(); s('#dG').onchange = v => { settings.patch('corsa', { qualita: v.target.value }); world.setQuality(v.target.value); }; s('#dH').onchange = v => { settings.patch('corsa', { ritmo: v.target.value }); world.setRate(v.target.value); }; s('#dV').onchange = v => { ride.cam = +v.target.value; settings.patch('corsa', { camera: ride.cam }); }; s('#dVo').onchange = v => settings.patch('corsa', { voce: v.target.checked }); s('#dM').onchange = v => { ride.manual = v.target.checked ? Math.max(60, Math.round(ride.watts / 10) * 10) : null; hud.manual(v.target.checked); }; s('#dFp').onchange = v => { settings.patch('corsa', { fps: v.target.checked }); $('#hFps').hidden = !v.target.checked; }; s('#dF').onclick = () => { e.close(); finish(); };
  }); d.addEventListener('close', () => ride?.resume(), { once: true });
}
async function finish() {
  const r = ride; if (!r) return; const p = r.finish(); leave(true); if (p.c.ts.length < 30) { data.del('varie', 'corso').catch(() => {}); toast('Uscita sotto i 30 secondi: non salvata.'); return; } const s = await storico.keep(p), da = invio.vera(s); if (da && invio.automatico()) s.meta.invio = { stato: 'attesa' };
  storico.sheet(s, true); if (s.meta.invio) invio.accoda(s); else if (da && !strava.ready() && settings.get('strava').fit) storico.fitFile(s);
}
function leave() { cancelAnimationFrame(raf); ride?.dispose(); ride = null; world?.accendi(false); hud.close(); lock?.release?.().catch(() => {}); lock = null; $('#carico').hidden = true; $('#menu').hidden = false; $('#gl').classList.add('spento'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); go('percorso'); }

// ---- Strava ----
function setup(after = null) {
  const c = settings.get('strava'), dom = location.hostname;
  dialog(`<h2>Collega Strava</h2><p>Da giugno 2026 Strava apre le sue API solo a chi ha un abbonamento, e ogni atleta usa una propria app personale. Si fa una volta sola:</p><ol><li>Apri <a href="https://www.strava.com/settings/api" target="_blank" rel="noopener">strava.com/settings/api</a> e crea un'app. Nome e sito a piacere.</li><li>In «Authorization Callback Domain» scrivi <code>${esc(dom)}</code></li><li>Copia qui sotto Client ID e Client Secret.</li></ol><p>Poi ogni uscita con almeno un sensore va su Strava da sola quando la termini. Se manca la rete, parte appena torna.</p><div class="griglia" style="grid-template-columns:1fr 2fr"><label class="campo"><span>Client ID</span><input id="dI" inputmode="numeric" autocomplete="off" value="${esc(c.id)}"></label><label class="campo"><span>Client Secret</span><input id="dK" type="password" autocomplete="off" value="${esc(c.secret)}"></label></div><p class="appunto">Restano salvati solo su questo dispositivo.</p><div class="azioni"><button type="button" class="piatto" id="dOk">Vai su Strava e autorizza</button><button type="button" class="piatto scuro" id="dN">Annulla</button></div><p class="appunto">Senza abbonamento: a fine uscita tocca «Salva FIT e apri Strava» e scegli il file nella pagina che si apre.</p>`, d => { d.querySelector('#dN').onclick = () => d.close(); d.querySelector('#dOk').onclick = () => { const i = d.querySelector('#dI').value.trim(), k = d.querySelector('#dK').value.trim(); if (!/^\d+$/.test(i) || k.length < 20) return toast('Controlla: il Client ID è un numero, il Client Secret una stringa di 40 caratteri.', true); if (after?.id) localStorage.setItem('palmride.dopo', String(after.id)); strava.begin(i, k); }; });
}
async function pick(use) {
  if (!strava.ready()) return setup(); const d = dialog('<h2>Scegli da Strava</h2><p class="tenue" id="dA">Carico le tue uscite…</p><div id="dL"></div><div class="azioni"><button type="button" class="piatto scuro" id="dN">Chiudi</button></div>', e => { e.querySelector('#dN').onclick = () => e.close(); });
  try { const [r, a] = await Promise.all([strava.routes().catch(() => []), strava.activities()]), l = [...r, ...a.filter(x => /Ride/.test(x.type))]; d.querySelector('#dA').textContent = l.length ? 'Tocca un\'uscita per ripercorrerla.' : 'Nessuna uscita in bici con traccia GPS.'; for (const x of l) { const b = el(`<button type="button" class="disp" style="width:100%;text-align:left"><div><strong>${esc(x.name)}</strong><small class="tenue">${x.route ? 'Percorso salvato' : new Date(x.date).toLocaleDateString('it-IT')}, ${num(x.km, 1)} km, ${num(x.up)} m</small></div></button>`); b.onclick = async () => { b.disabled = true; d.querySelector('#dA').textContent = 'Scarico la traccia…'; try { const t = await strava.track(x); d.close(); await use(t); } catch (e) { d.querySelector('#dA').textContent = e.message; b.disabled = false; } }; d.querySelector('#dL').append(b); } } catch (e) { d.querySelector('#dA').textContent = e.message; }
}

function info() {
  const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  dialog(`<h2>PalmRide ${ctx.version}</h2><p>In bici da casa sulle strade vere. I tuoi dati restano su questo dispositivo.</p><ul style="padding-left:20px;margin-bottom:12px"><li>Strade, case, boschi: © ${a('https://www.openstreetmap.org/copyright', 'OpenStreetMap contributors')}, ODbL. Tile ${a('https://openfreemap.org', 'OpenFreeMap')}, schema © ${a('https://openmaptiles.org', 'OpenMapTiles')}.</li><li>Quote del terreno: ${a('https://github.com/tilezen/joerd/blob/master/docs/attribution.md', 'AWS Terrain Tiles')} (Copernicus EU-DEM, SRTM e altri). Monte Carlo: IGN, RGE ALTI, Licence Ouverte.</li><li>Percorsi: ${a('https://brouter.de', 'BRouter')}, riserva OSRM di FOSSGIS. Ricerca: ${a('https://photon.komoot.io', 'Photon')}.</li><li>Monte Carlo e Roma: strade di OpenStreetMap, rifinite sulle foto aeree (per Monte Carlo IGN BD ORTHO, Licence Ouverte).</li><li>Programmi: three.js, Leaflet, earcut. Carattere: Barlow.</li></ul><div class="azioni"><button type="button" class="piatto" id="dOk">Chiudi</button><a class="piatto scuro" style="display:grid;place-items:center;text-decoration:none;color:#fff" href="https://github.com/FUTSAFE/FUTSAFE/blob/gh-pages/palmride/LEGGIMI.md" target="_blank" rel="noopener">Guida</a></div>`, d => { d.querySelector('#dOk').onclick = () => d.close(); });
}
// ---- Avvio ----
$('#marca').onclick = info;
for (const b of $$('.testa nav button')) b.onclick = () => go(b.dataset.p);
$('#hPausa').onclick = pause; $('#hCam').onclick = () => { if (!ride) return; ride.cam = (ride.cam + 1) % CAMERAS.length; settings.patch('corsa', { camera: ride.cam }); toast(`Visuale: ${CAMERAS[ride.cam].toLowerCase()}`); };
addEventListener('keydown', e => { if (!ride || $('#dlg').open) return; if (e.key === ' ' || e.key === 'Escape') { e.preventDefault(); pause(); } else if (e.key === 'c') $('#hCam').click(); else if (e.key === 'ArrowUp' && ride.manual !== null) ride.manual = Math.min(900, ride.manual + 10); else if (e.key === 'ArrowDown' && ride.manual !== null) ride.manual = Math.max(0, ride.manual - 10); });
{ const c = $('#gl'); let p = null, giu = null; c.addEventListener('pointerdown', e => { if (!ride) return; p = [e.clientX, e.clientY]; giu = [e.clientX, e.clientY, e.timeStamp]; ride.dragging = true; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (!p || !ride) return; ride.orbit.a += (e.clientX - p[0]) * 0.006; ride.orbit.h = Math.max(-0.2, Math.min(1.6, ride.orbit.h + (e.clientY - p[1]) * 0.004)); p = [e.clientX, e.clientY]; }); const up = () => { p = null; if (ride) ride.dragging = false; }; c.addEventListener('pointerup', e => { up(); if (ride && giu && Math.hypot(e.clientX - giu[0], e.clientY - giu[1]) < 9 && e.timeStamp - giu[2] < 350 && hud.nudo() && !localStorage.getItem('palmride.nudo')) { localStorage.setItem('palmride.nudo', '1'); toast('Riquadri nascosti. Tocca di nuovo il paesaggio per riaverli.'); } giu = null; }); c.addEventListener('pointercancel', up); }
$('#gl').classList.add('spento');
allenamento.init(ctx); sensori.init(ctx); storico.init(ctx);
(async () => {
  if (window.PALM_SRC) await call('sources', { src: window.PALM_SRC }); percorso.init(ctx); go('percorso'); sensors.restore(); await storico.rescue(); invio.avvia();
  try { const t = await strava.comeBack(); if (t) { if (t.name && !settings.get('atleta').nome) settings.patch('atleta', { nome: t.name.split(' ')[0].slice(0, 14) }); toast(`Strava collegato${t.name ? ': ciao ' + t.name.split(' ')[0] : ''}. Da ora le uscite partono da sole.`); go('storico'); const id = +localStorage.getItem('palmride.dopo'); localStorage.removeItem('palmride.dopo'); if (id) { const r = await data.get('uscite', id); if (r) { r.meta.invio = { stato: 'attesa' }; await data.put('uscite', r); storico.sheet(r); } } invio.riprova(); } } catch (e) { toast(e.message, true); }
})();
aggiornamenti(__VERSION__, () => !ride && !parte && $('#foglio').hidden && !$('#dlg').open, vai => { const t = el('<div class="nuova"><span>È pronta una versione nuova.</span><button type="button" class="piatto">Aggiorna</button></div>'); t.querySelector('button').onclick = () => { t.remove(); vai(); }; $('#menu').append(t); });
window.PALM = { ctx, settings, data, sensors, call, percorso, storico, mondo, terra, get ciclista() { return garage; }, get ride() { return ride; }, get world() { return world; }, LIGHTS };
