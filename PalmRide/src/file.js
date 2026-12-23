// File di testo accettati da Strava e dai programmi di allenamento: TCX e GPX, un punto al secondo, con gli stessi dati del FIT.
import { tratte } from './fit.js';

const N = Number.isFinite, x = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), ora = t => new Date(Math.round(t) * 1000).toISOString().replace('.000Z', 'Z');
const buoni = a => a.filter(N), media = a => { const b = buoni(a); return b.length ? b.reduce((s, v) => s + v, 0) / b.length : NaN; }, max = a => buoni(a).reduce((m, v) => Math.max(m, v), -Infinity), se = (v, f) => (N(v) ? f(v) : ''), byte = v => Math.max(0, Math.min(254, Math.round(v)));

// Che cosa finisce nel file. I watt calcolati o messi a mano si scrivono solo se lo si chiede: chi legge il file li crede misurati.
export function dentro({ c, meta }) { const ha = k => c[k].some(N); return { gps: ha('lat'), quota: ha('alt'), hr: ha('hr'), cad: ha('cad'), w: ha('w') && c.w.some(v => v > 0), misurati: meta.power === 'misurata' }; }
const scrivi = (r, o) => r.meta.power === 'misurata' || !!o.watt;

export function toTcx(r, sum, o = {}) {
  const { c, meta } = r, n = c.ts.length; if (!n) throw new Error('L\'uscita è vuota.'); const conW = scrivi(r, o), L = tratte(r), t = ['<?xml version="1.0" encoding="UTF-8"?>', '<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2" xmlns:ns3="http://www.garmin.com/xmlschemas/ActivityExtension/v2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2 http://www.garmin.com/xmlschemas/TrainingCenterDatabasev2.xsd">', `<Activities><Activity Sport="Biking"><Id>${ora(c.ts[0])}</Id>`];
  for (const l of L) {
    const sl = k => Array.from(c[k].slice(l.a, l.b + 1)), d0 = l.a ? c.d[l.a - 1] : c.d[0], hr = sl('hr'), kj = conW ? buoni(sl('w')).reduce((s, v) => s + v, 0) / 1000 : 0;
    t.push(`<Lap StartTime="${ora(c.ts[l.a])}"><TotalTimeSeconds>${l.b - l.a + 1}</TotalTimeSeconds><DistanceMeters>${(c.d[l.b] - d0).toFixed(1)}</DistanceMeters><MaximumSpeed>${Math.max(0, max(sl('v'))).toFixed(2)}</MaximumSpeed><Calories>${Math.round(kj)}</Calories>${se(media(hr), v => `<AverageHeartRateBpm><Value>${byte(v)}</Value></AverageHeartRateBpm><MaximumHeartRateBpm><Value>${byte(max(hr))}</Value></MaximumHeartRateBpm>`)}<Intensity>${meta.workout?.segs?.[l.s]?.name === 'Recupero' ? 'Resting' : 'Active'}</Intensity>${se(media(sl('cad')), v => `<Cadence>${byte(v)}</Cadence>`)}<TriggerMethod>Manual</TriggerMethod><Track>`);
    for (let i = l.a; i <= l.b; i++) {
      if (i > l.a && c.ts[i] - c.ts[i - 1] > 3) t.push('</Track><Track>'); // dopo una pausa ricomincia un tratto
      t.push(`<Trackpoint><Time>${ora(c.ts[i])}</Time>${N(c.lat[i]) ? `<Position><LatitudeDegrees>${c.lat[i].toFixed(7)}</LatitudeDegrees><LongitudeDegrees>${c.lon[i].toFixed(7)}</LongitudeDegrees></Position>` : ''}${se(c.alt[i], v => `<AltitudeMeters>${v.toFixed(1)}</AltitudeMeters>`)}<DistanceMeters>${c.d[i].toFixed(1)}</DistanceMeters>${se(c.hr[i], v => `<HeartRateBpm><Value>${byte(v)}</Value></HeartRateBpm>`)}${se(c.cad[i], v => `<Cadence>${byte(v)}</Cadence>`)}<Extensions><ns3:TPX><ns3:Speed>${Math.max(0, c.v[i] || 0).toFixed(2)}</ns3:Speed>${conW ? se(c.w[i], v => `<ns3:Watts>${Math.max(0, Math.round(v))}</ns3:Watts>`) : ''}</ns3:TPX></Extensions></Trackpoint>`);
    }
    t.push('</Track></Lap>');
  }
  t.push(`<Notes>${x(meta.name)}</Notes><Creator xsi:type="Device_t"><Name>PalmRide</Name><UnitId>0</UnitId><ProductID>0</ProductID><Version><VersionMajor>1</VersionMajor><VersionMinor>0</VersionMinor></Version></Creator></Activity></Activities></TrainingCenterDatabase>`); return t.join('\n');
}
export function toGpx(r, sum, o = {}) {
  const { c, meta } = r, n = c.ts.length; if (!n) throw new Error('L\'uscita è vuota.'); if (!dentro(r).gps) throw new Error('Senza traccia GPS il GPX sarebbe vuoto: usa il FIT o il TCX.'); const conW = scrivi(r, o);
  const t = ['<?xml version="1.0" encoding="UTF-8"?>', '<gpx version="1.1" creator="PalmRide" xmlns="http://www.topografix.com/GPX/1/1" xmlns:gpxtpx="http://www.garmin.com/xmlschemas/TrackPointExtension/v1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd http://www.garmin.com/xmlschemas/TrackPointExtension/v1 http://www.garmin.com/xmlschemas/TrackPointExtensionv1.xsd">', `<metadata><time>${ora(c.ts[0])}</time></metadata><trk><name>${x(meta.name)}</name><type>VirtualRide</type><trkseg>`];
  for (let i = 0; i < n; i++) {
    if (i && c.ts[i] - c.ts[i - 1] > 3) t.push('</trkseg><trkseg>'); if (!N(c.lat[i])) continue; const w = conW && N(c.w[i]) ? `<power>${Math.max(0, Math.round(c.w[i]))}</power>` : '', h = se(c.hr[i], v => `<gpxtpx:hr>${byte(v)}</gpxtpx:hr>`), k = se(c.cad[i], v => `<gpxtpx:cad>${byte(v)}</gpxtpx:cad>`);
    t.push(`<trkpt lat="${c.lat[i].toFixed(7)}" lon="${c.lon[i].toFixed(7)}">${se(c.alt[i], v => `<ele>${v.toFixed(1)}</ele>`)}<time>${ora(c.ts[i])}</time>${w || h || k ? `<extensions>${w}${h || k ? `<gpxtpx:TrackPointExtension>${h}${k}</gpxtpx:TrackPointExtension>` : ''}</extensions>` : ''}</trkpt>`);
  }
  t.push('</trkseg></trk></gpx>'); return t.join('\n');
}
