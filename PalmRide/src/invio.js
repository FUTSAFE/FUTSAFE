// Invio delle uscite a Strava: da solo a fine uscita. Se manca la rete l'uscita resta in coda e parte appena torna.
import { toFit } from './fit.js';
import { data, settings } from './store.js';
import * as strava from './strava.js';
import { km } from './ui/fmt.js';

let occupato = false, avvisa = () => {};
export const quando = f => { avvisa = f; };
export const automatico = () => strava.ready() && settings.get('strava').auto !== false;
// Da sole partono solo le uscite vere: almeno tre minuti e almeno un sensore. Le prove con i watt a mano restano qui.
export const vera = r => r.sum.sec >= 180 && (r.meta.vera ?? (r.sum.hrAvg > 0 || r.meta.power === 'misurata'));

export async function invia(r) {
  const s = r.sum, v = (r.meta.invio = { ...r.meta.invio, stato: 'corso', msg: '' }); avvisa(r);
  try {
    r.meta.strava = await strava.upload(toFit(r, s, { watt: settings.get('strava').stimati === true }), { id: r.id, upload: v.upload, name: r.meta.name, description: `PalmRide, ${km(s.dist, 1)} km virtuali su strade OpenStreetMap${{ 'dalla FC': '. Velocità stimata dalla frequenza cardiaca', 'dalla velocità': '. Watt stimati dalla ruota', manuale: '. Watt impostati a mano' }[s.real ? '' : r.meta.how] || ''}` }, async n => { v.upload = n; await data.put('uscite', r); });
    delete r.meta.invio; await data.put('uscite', r); avvisa(r);
  } catch (e) { v.stato = e.attesa ? 'attesa' : 'errore'; v.msg = e.message; await data.put('uscite', r).catch(() => {}); avvisa(r); throw e; }
}
// Mette in coda un'uscita appena salvata.
export async function accoda(r) { r.meta.invio = { stato: 'attesa' }; await data.put('uscite', r); coda(); }
export async function coda() {
  if (occupato || !automatico() || !navigator.onLine) return; occupato = true;
  try {
    const l = (await data.indice('uscite')).filter(r => !r.meta.strava && /attesa|corso/.test(r.meta.invio?.stato || '')).sort((a, b) => a.id - b.id);
    for (const v of l) { const r = await data.get('uscite', v.id); if (r) try { await invia(r); } catch (e) { if (e.attesa) break; } }
  } catch { /* archivio non disponibile */ } finally { occupato = false; }
}
// Dopo un nuovo collegamento si riprovano anche quelle rifiutate.
export async function riprova() { for (const v of await data.indice('uscite')) if (v.meta.invio?.stato === 'errore' && !v.meta.strava) { const r = await data.get('uscite', v.id); if (!r?.meta.invio) continue; r.meta.invio.stato = 'attesa'; await data.put('uscite', r); } return coda(); }
export function avvia() { setTimeout(coda, 4000); addEventListener('online', () => setTimeout(coda, 1500)); document.addEventListener('visibilitychange', () => { if (!document.hidden) coda(); }); setInterval(coda, 600000); }
