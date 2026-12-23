// Registrazione a 1 Hz e analisi dell'uscita.
import { normalized, TOLL } from './workout.js';

export const ZPCT = [50, 60, 70, 80, 90]; // limiti inferiori di Z1…Z5 in % della FCmax, come in PalmHR
export const zoneOf = (hr, hrMax) => { if (!hr) return -1; const p = hr / hrMax * 100; for (let k = 4; k >= 0; k--) if (p >= ZPCT[k]) return k; return -1; };
// Zone di potenza (Coggan): limiti superiori in % della FTP.
export const PZ = [55, 75, 90, 105, 120, 150, 1e9];
export const pzoneOf = (w, ftp) => PZ.findIndex(p => w / ftp * 100 <= p);
export const COLS = ['ts', 'd', 'lat', 'lon', 'alt', 'v', 'hr', 'w', 'cad', 'g', 'tw', 'tc', 'seg'];

export class Recorder {
  constructor(meta) { this.meta = { ...meta, start: Date.now() }; this.c = Object.fromEntries(COLS.map(k => [k, []])); this.pauses = []; }
  get n() { return this.c.ts.length; }
  push(r) { for (const k of COLS) this.c[k].push(r[k] ?? NaN); }
  pack() { // formato compatto da salvare
    const c = {}; for (const k of COLS) c[k] = k === 'ts' || k === 'lat' || k === 'lon' || k === 'd' ? Float64Array.from(this.c[k]) : Float32Array.from(this.c[k]);
    return { id: this.meta.start, meta: this.meta, c, pauses: this.pauses };
  }
}
const mean = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null), top = a => (a.length ? a.reduce((x, y) => Math.max(x, y), -Infinity) : null), ok = a => Array.from(a).filter(Number.isFinite);

export function summarize(ride, at) {
  const { c, meta } = ride, n = c.ts.length, hr = ok(c.hr), w = ok(c.w), cad = ok(c.cad).filter(v => v > 20), alt = c.alt; let up = 0, down = 0, ref = alt[0];
  for (let i = 1; i < n; i++) { const d = alt[i] - ref; if (d > 1.5) { up += d; ref = alt[i]; } else if (d < -1.5) { down -= d; ref = alt[i]; } }
  const zones = [0, 0, 0, 0, 0]; let below = 0; for (const h of hr) { const z = zoneOf(h, at.hrMax); z < 0 ? below++ : zones[z]++; }
  const dist = n ? c.d[n - 1] - c.d[0] : 0, moving = Array.from(c.v).filter(v => v > 0.4).length, np = normalized(w), real = meta.power === 'misurata';
  const out = { sec: n, moving, dist, up, down, vAvg: moving ? dist / moving : 0, vMax: top(ok(c.v)) || 0, hrAvg: mean(hr), hrMax: top(hr), wAvg: mean(w), wMax: top(w), np: w.length >= 30 ? np : null, cadAvg: mean(cad), cadMax: top(cad), zones, below, trimp: zones.reduce((s, t, k) => s + t / 60 * (k + 1), 0), kj: w.reduce((a, b) => a + b, 0) / 1000, real };
  if (out.np) { out.IF = np / at.ftp; out.tss = n / 3600 * out.IF ** 2 * 100; }
  const q = inCadenza(c, c.ts.keys()); if (q !== null) out.cadIn = q;
  const g = giroMigliore(perGiro(ride)); if (g) out.giro = g.sec;
  // Disaccoppiamento potenza:FC tra le due metà, solo con watt misurati e almeno 20 minuti.
  if (real && n >= 1200 && hr.length > n * 0.9) { const h = n >> 1, e = (a, b) => { const p = normalized(ok(c.w.slice(a, b))), f = mean(ok(c.hr.slice(a, b))); return p / f; }, a = e(0, h), b = e(h, n); if (a > 0) out.drift = (a - b) / a * 100; }
  return out;
}
// Quota dei secondi entro la tolleranza dalla cadenza chiesta, tra quelli in cui il sensore c'era.
function inCadenza(c, ix) { let n = 0, ok = 0; for (const j of ix) if (Number.isFinite(c.tc[j]) && Number.isFinite(c.cad[j])) { n++; if (Math.abs(c.cad[j] - c.tc[j]) <= TOLL) ok++; } return n ? ok / n : null; }
// Confronto obiettivo / svolto per ogni tratto dell'allenamento.
export function perBlock(ride) {
  const { c, meta } = ride, segs = meta.workout?.segs; if (!segs) return [];
  return segs.map((s, i) => {
    const ix = []; for (let k = 0; k < c.seg.length; k++) if (c.seg[k] === i) ix.push(k); if (!ix.length) return null;
    const m = k => mean(ix.map(j => c[k][j]).filter(Number.isFinite)); return { name: s.name, sec: ix.length, plan: s.sec, target: s.a === null ? null : (s.a + s.b) / 2, cadT: s.cad && s.cad2 ? (s.cad + s.cad2) / 2 : s.cad, cadDa: s.cad2 ? s.cad : null, cadA: s.cad2 || null, dentro: inCadenza(c, ix), w: m('w'), cad: m('cad'), hr: m('hr') };
  }).filter(Boolean);
}
// Giri di circuito o di campo. Il passaggio sulla linea cade tra due campioni: il tempo si ricava al decimo.
export function perGiro(ride) {
  const { c, meta } = ride, L = meta.giro, n = c.d.length; if (!(L > 0) || n < 2) return [];
  const out = [], metti = (a, b, t0, t1, metri, intero) => { const m = k => mean(ok(c[k].slice(a, b + 1))); out.push({ n: out.length + 1, sec: t1 - t0, da: a, t0, metri, intero, v: metri / Math.max(1e-6, t1 - t0), w: m('w'), cad: m('cad'), hr: m('hr') }); };
  let a = 0, t0 = 0; for (let i = 0; i < n; i++) { const q = (out.length + 1) * L; if (c.d[i] < q) continue; const p = i ? c.d[i - 1] : 0, t = i + (q - p) / Math.max(1e-6, c.d[i] - p); metti(a, i, t0, t, L, true); a = i; t0 = t; }
  const resto = c.d[n - 1] - out.length * L; if (n - t0 > 20 && resto > 30) metti(a, n - 1, t0, n, resto, false); return out;
}
export const giroMigliore = l => l.filter(g => g.intero).reduce((a, g) => (!a || g.sec < a.sec ? g : a), null);
// Un giro come fantasma da inseguire: secondi e metri dalla linea.
export function giroFantasma(c, g) { const base = (g.n - 1) * g.metri, t = [0], d = [0]; for (let i = Math.max(0, Math.ceil(g.t0) - 1); i < c.d.length && i + 1 - g.t0 < g.sec - 0.05; i++) if (i + 1 - g.t0 > 0.05) { t.push(i + 1 - g.t0); d.push(c.d[i] - base); } t.push(g.sec); d.push(g.metri); return { t, d, giro: g.sec }; }
export function toCsv(ride) {
  const { c, meta } = ride, f = (v, d) => (Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : ''), real = meta.power === 'misurata';
  const head = ['ora', 'secondi', 'distanza_m', 'latitudine', 'longitudine', 'quota_m', 'velocita_kmh', 'pendenza_%', 'fc_bpm', real ? 'watt' : 'watt_stimati', 'cadenza_rpm', 'watt_obiettivo', 'cadenza_obiettivo'], out = [head.join(';')];
  for (let i = 0; i < c.ts.length; i++) out.push([new Date(c.ts[i] * 1000).toISOString(), i, f(c.d[i], 1), f(c.lat[i], 6), f(c.lon[i], 6), f(c.alt[i], 1), f(c.v[i] * 3.6, 1), f(c.g[i] * 100, 1), f(c.hr[i], 0), f(c.w[i], 0), f(c.cad[i], 0), f(c.tw[i], 0), f(c.tc[i], 0)].join(';'));
  return '\ufeff' + out.join('\r\n') + '\r\n';
}
