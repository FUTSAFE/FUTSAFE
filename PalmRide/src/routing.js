// Percorsi su strade OpenStreetMap: calcolo (BRouter, riserva OSRM), ricerca luoghi, file GPX.
import { giro } from './stadi.js';
import { haversine } from './geo.js';

const BROUTER = 'https://brouter.de/brouter'; // processUnusedTags: senza, la risposta non dice dove sono ponti e gallerie
const OSRM = 'https://routing.openstreetmap.de/routed-bike/route/v1/driving/';
const PHOTON = 'https://photon.komoot.io/', NOMINATIM = 'https://nominatim.openstreetmap.org/';
const wait = ms => new Promise(r => setTimeout(r, ms));

async function getJson(url, ms = 25000, opt = {}) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { ...opt, signal: c.signal });
    const text = await r.text();
    if (!r.ok) throw new Error(text.slice(0, 160) || `errore ${r.status}`);
    return JSON.parse(text);
  } finally { clearTimeout(t); }
}

export function parseBrouter(json) {
  const f = json.features[0], coords = f.geometry.coordinates, ways = [];
  const msg = f.properties.messages || [], head = msg[0] || [], iT = head.indexOf('WayTags'), iD = head.indexOf('Distance');
  let d = 0;
  for (let i = 1; i < msg.length; i++) {
    d += +msg[i][iD] || 0;
    const tags = Object.fromEntries((msg[i][iT] || '').split(' ').map(t => t.split('=')));
    if (!tags.highway && !tags.route) continue;
    ways.push({
      to: d, cls: tags.highway || 'service', surface: tags.surface || (tags.tracktype && tags.tracktype !== 'grade1' ? 'gravel' : ''),
      bridge: !!tags.bridge && tags.bridge !== 'no', tunnel: tags.tunnel === 'yes' || tags.covered === 'yes',
    });
  }
  const note = coords.filter(p => Number.isFinite(p[2])); if (note.length && note.length < coords.length) { let e = note[0][2]; for (const p of coords) if (Number.isFinite(p[2])) e = p[2]; else p[2] = e; } // a qualche punto manca la quota: vale quella del vicino
  return { points: coords, ways, eleFrom: 'router' };
}

// expect: lunghezza attesa in km. Se il motore di riserva passa da un'altra strada, meglio dirlo che ingannare.
export async function planRoute(waypoints, { profile = 'fastbike', loop = false, expect = 0 } = {}) {
  const w = loop && waypoints.length > 1 ? [...waypoints, waypoints[0]] : waypoints, pt = p => p.map(v => v.toFixed(6)).join(',');
  let first = null; const noRoad = e => /position not mapped|datafile|no track found|target island/i.test(e?.message || '');
  for (let k = 0; k < 2; k++) {
    try { return parseBrouter(await getJson(`${BROUTER}?lonlats=${encodeURIComponent(w.map(pt).join('|'))}&profile=${profile}&alternativeidx=0&format=geojson&profile:processUnusedTags=1`, 40000)); } catch (e) { first = e; if (noRoad(e) || !navigator.onLine) break; await wait(1500); }
  }
  if (!noRoad(first)) try {
    const j = await getJson(OSRM + w.map(pt).join(';') + '?overview=full&geometries=geojson', 20000); if (j.code !== 'Ok') throw new Error(j.message || j.code);
    const r = { points: j.routes[0].geometry.coordinates, ways: null, eleFrom: null }; if (!expect || Math.abs(lengthOf(r.points) / 1000 - expect) < expect * 0.12) return r;
  } catch { /* si spiega sotto */ }
  if (!navigator.onLine) throw new Error('Il tablet non è in rete: senza connessione puoi rifare solo i percorsi già salvati.');
  throw new Error(noRoad(first) ? 'Nessuna strada ciclabile vicino a uno dei punti. Spostalo più vicino a una strada.' : 'Il servizio che calcola il percorso è sovraccarico. Riprova tra un minuto.');
}

// Unisce più tratti in una traccia sola: strade calcolate, linee dritte e giri dentro gli stadi.
export function unisci(tratti) {
  const points = [], ways = []; let d = 0;
  for (const t of tratti) {
    if (points.length) { const salto = lengthOf([points[points.length - 1], t.points[0]]); if (salto > 0.5) { d += salto; ways.push({ to: d, cls: 'service', surface: 'asphalt' }); } }
    const L = lengthOf(t.points), w = t.ways?.length ? t.ways : [{ to: L, cls: t.cls || 'residential', surface: 'asphalt' }];
    w.forEach((x, i) => ways.push({ ...x, to: d + (i === w.length - 1 ? L : Math.min(x.to, L)) })); d += L; points.push(...t.points.map(p => p.slice()));
  }
  let e = points.find(p => p[2] != null)?.[2]; const ele = e != null; if (ele) for (const p of points) { if (p[2] == null) p[2] = e; else e = p[2]; } // dove manca vale la quota precedente
  return { points, ways, eleFrom: ele ? 'router' : null };
}
export async function planTour(tappe) {
  const out = []; for (const t of tappe) out.push(t.stadio ? { points: giro(t.stadio, t), cls: 'stadio' } : t.linea ? { points: t.linea, cls: 'service' } : await planRoute(t.pts, { profile: 'trekking' }));
  return unisci(out);
}

// Anello di lunghezza indicata: quattro punti su un cerchio che passa dalla partenza.
export async function planLoop([lon, lat], km, bearing = Math.random() * 360, opt = {}) {
  let r = km * 1000 / (2 * Math.PI) / 1.28, best = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const pts = [[lon, lat]], c = dest([lon, lat], bearing, r);
    for (let i = 1; i < 5; i++) pts.push(dest(c, bearing + 180 + i * 72, r));
    try {
      const p = await planRoute(pts, { ...opt, loop: true });
      const len = lengthOf(p.points) / 1000;
      if (!best || Math.abs(len - km) < Math.abs(best.len - km)) best = { p, len };
      if (Math.abs(len - km) / km < 0.15) break;
      r *= Math.max(0.5, Math.min(1.8, km / len));
    } catch (e) { if (attempt === 2 && !best) throw e; bearing += 100; }
  }
  if (!best) throw new Error('Non trovo un anello da qui. Prova un\'altra lunghezza o un altro punto.');
  return best.p;
}
export function dest([lon, lat], bearing, d) {
  const b = bearing * Math.PI / 180;
  return [lon + Math.sin(b) * d / (111320 * Math.cos(lat * Math.PI / 180)), lat + Math.cos(b) * d / 110574];
}
export const lengthOf = pts => { let s = 0; for (let i = 1; i < pts.length; i++) s += haversine(pts[i - 1][1], pts[i - 1][0], pts[i][1], pts[i][0]); return s; };

// Ricerca di un luogo: Photon, e se non risponde Nominatim.
export async function searchPlace(q, near) {
  try {
    const u = new URL(PHOTON + 'api/'); u.searchParams.set('q', q); u.searchParams.set('limit', '6'); if (near) { u.searchParams.set('lat', near.lat.toFixed(3)); u.searchParams.set('lon', near.lng.toFixed(3)); }
    const j = await getJson(u, 7000);
    return j.features.map(f => { const p = f.properties, where = [...new Set([p.city, p.county, p.state, p.country].filter(v => v && v !== p.name))].slice(0, 2); return { name: p.name || p.street || 'Senza nome', where: where.join(', '), lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1] }; });
  } catch {
    const j = await getJson(`${NOMINATIM}search?format=jsonv2&limit=6&accept-language=it&q=${encodeURIComponent(q)}`, 10000);
    return j.map(p => { const l = p.display_name.split(', '); return { name: p.name || l[0], where: l.slice(1).filter(v => !/^\d+$/.test(v)).slice(-3, -1).join(', ') || l[l.length - 1], lon: +p.lon, lat: +p.lat }; });
  }
}
export async function placeName([lon, lat]) {
  try { const p = (await getJson(`${PHOTON}reverse?lon=${lon.toFixed(5)}&lat=${lat.toFixed(5)}`, 5000)).features[0].properties; return p.city || p.town || p.village || p.name || ''; } catch { /* prova l'altro */ }
  try { const a = (await getJson(`${NOMINATIM}reverse?format=jsonv2&zoom=12&accept-language=it&lon=${lon.toFixed(5)}&lat=${lat.toFixed(5)}`, 6000)).address; return a.city || a.town || a.village || a.municipality || a.county || ''; } catch { return ''; }
}

export function parseGpx(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('Il file non è un GPX leggibile.');
  const all = t => [...doc.getElementsByTagNameNS('*', t)];
  let nodes = all('trkpt'); if (!nodes.length) nodes = all('rtept');
  if (nodes.length < 2) throw new Error('Nel file GPX non c\'è una traccia.');
  const kid = (n, t) => { for (const c of n.children) if (c.localName === t) return c.textContent; return null; };
  const points = nodes.map(n => { const e = parseFloat(kid(n, 'ele')); return [+n.getAttribute('lon'), +n.getAttribute('lat'), Number.isFinite(e) ? e : null]; });
  const times = nodes.map(n => Date.parse(kid(n, 'time') || ''));
  const trk = all('trk')[0] || all('rte')[0], name = (trk && kid(trk, 'name')) || 'Traccia GPX';
  return { points, ways: null, eleFrom: 'file', name: name.trim(), times: times.every(Number.isFinite) ? times.map(t => (t - times[0]) / 1000) : null };
}
