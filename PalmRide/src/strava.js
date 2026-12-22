// Collegamento a Strava con l'app API personale dell'atleta. Le credenziali restano su questo dispositivo.
import { settings } from './store.js';

const WEB = 'https://www.strava.com', BASES = [WEB + '/api/v3', 'https://api-v3.strava.com']; // il secondo è l'indirizzo annunciato da Strava per il 2027
const SCOPE = 'read,activity:read_all,activity:write';
const cfg = () => settings.get('strava'), save = o => settings.patch('strava', o);
export const redirectUri = () => location.origin + location.pathname.replace(/index\.html$/, '');
export const ready = () => !!cfg().token;
export const uploadPage = WEB + '/upload/select';

export function begin(id, secret) {
  save({ id: String(id).trim(), secret: String(secret).trim() }); const st = Math.random().toString(36).slice(2); sessionStorage.setItem('palmride.stato', st); localStorage.setItem('palmride.stato', st);
  const mobile = /Android/i.test(navigator.userAgent), u = new URL(WEB + (mobile ? '/oauth/mobile/authorize' : '/oauth/authorize'));
  Object.entries({ client_id: cfg().id, redirect_uri: redirectUri(), response_type: 'code', approval_prompt: 'auto', scope: SCOPE, state: st }).forEach(([k, v]) => u.searchParams.set(k, v)); location.href = u;
}
// Al ritorno da Strava l'indirizzo contiene il codice: si scambia con i token e si ripulisce la barra.
export async function comeBack() {
  const q = new URLSearchParams(location.search); if (!q.has('code') && !q.has('error')) return null;
  const st = localStorage.getItem('palmride.stato'); localStorage.removeItem('palmride.stato'); history.replaceState(null, '', location.pathname);
  if (q.has('error')) throw new Error('Su Strava hai annullato il collegamento.'); if (!st || q.get('state') !== st) throw new Error('La risposta di Strava non corrisponde alla richiesta. Riprova a collegare.');
  if (!/activity:write/.test(q.get('scope') || '')) throw new Error('Su Strava manca il permesso di caricare attività. Ricollega lasciando tutte le caselle attive.');
  await token({ grant_type: 'authorization_code', code: q.get('code') }); return cfg().token;
}
async function token(extra) {
  const c = cfg(); let r;
  try { r = await fetch(WEB + '/oauth/token', { method: 'POST', body: new URLSearchParams({ client_id: c.id, client_secret: c.secret, ...extra }) }); } catch { throw new Error('Strava non risponde. Controlla la rete e riprova.'); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(explain(r.status, j));
  save({ token: { access: j.access_token, refresh: j.refresh_token, until: j.expires_at, name: j.athlete ? `${j.athlete.firstname || ''} ${j.athlete.lastname || ''}`.trim() : c.token?.name, athlete: j.athlete?.id || c.token?.athlete } });
}
function explain(status, j) {
  const f = j.errors?.[0]; if (status === 401) return 'Strava non accetta più il collegamento. Ricollega l\'account.';
  if (f?.resource === 'Application' || /client/i.test(f?.field || '')) return 'Client ID o Client Secret non validi. Ricontrollali su strava.com/settings/api.';
  if (status === 403) return 'Strava ha rifiutato la richiesta: per usare le API serve un abbonamento attivo.'; if (status === 429) return 'Troppe richieste a Strava. Riprova tra 15 minuti.';
  return `Strava ha risposto con un errore (${status}${f ? `, ${f.field} ${f.code}` : j.message ? `, ${j.message}` : ''}).`;
}
async function call(path, opt = {}) {
  const c = cfg(); if (!c.token) throw new Error('Strava non è collegato.'); if (c.token.until * 1000 < Date.now() + 120000) await token({ grant_type: 'refresh_token', refresh_token: c.token.refresh });
  let last; for (const b of BASES) {
    let r; try { r = await fetch(b + path, { ...opt, headers: { Authorization: 'Bearer ' + cfg().token.access } }); } catch (e) { last = e; continue; }
    if (r.status === 404 && b === BASES[0] && BASES.length > 1 && path.startsWith('/athlete')) { last = new Error('404'); continue; }
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error && typeof j.error === 'string' ? j.error : explain(r.status, j)); return j;
  }
  throw new Error('Strava non risponde. Controlla la rete e riprova.');
}
export const disconnect = () => save({ token: null });
export async function activities(page = 1) { const j = await call(`/athlete/activities?per_page=40&page=${page}`); return j.filter(a => a.map?.summary_polyline && a.distance > 1000).map(a => ({ id: a.id, name: a.name, date: a.start_date_local, km: a.distance / 1000, up: a.total_elevation_gain, type: a.sport_type || a.type, sec: a.moving_time })); }
export async function routes() { const id = cfg().token.athlete; const j = await call(`/athletes/${id}/routes?per_page=40`); return j.map(a => ({ id: a.id_str || a.id, name: a.name, km: a.distance / 1000, up: a.elevation_gain, route: true })); }
export async function track(item) { // → percorso con quote e, per le attività, i tempi per il fantasma
  const s = await call(item.route ? `/routes/${item.id}/streams` : `/activities/${item.id}/streams?keys=latlng,altitude,distance,time&key_by_type=true`), g = k => (Array.isArray(s) ? s.find(x => x.type === k) : s[k])?.data;
  const ll = g('latlng'), alt = g('altitude'), t = g('time'), d = g('distance'); if (!ll?.length) throw new Error('Questa attività non ha una traccia GPS.');
  return { name: item.name, points: ll.map((p, i) => [p[1], p[0], alt ? alt[i] : null]), ways: null, eleFrom: 'file', ghost: t && d ? { t, d, label: new Date(item.date).toLocaleDateString('it-IT') } : null };
}
export async function upload(fit, { name, description, id }) {
  const b = new FormData(); b.set('file', new Blob([fit], { type: 'application/octet-stream' }), `palmride-${id}.fit`); b.set('data_type', 'fit'); b.set('sport_type', 'VirtualRide'); b.set('trainer', '1'); b.set('name', name); b.set('description', description); b.set('external_id', `palmride-${id}.fit`);
  let r = await call('/uploads', { method: 'POST', body: b });
  for (let i = 0; i < 25 && !r.activity_id; i++) { if (r.error) throw new Error(/duplicate/i.test(r.error) ? 'Questa uscita è già su Strava.' : r.error); await new Promise(k => setTimeout(k, 1500)); r = await call('/uploads/' + (r.id_str || r.id)); }
  if (!r.activity_id) throw new Error('Strava sta ancora elaborando il file: controlla tra un minuto nel tuo profilo.'); return r.activity_id;
}
