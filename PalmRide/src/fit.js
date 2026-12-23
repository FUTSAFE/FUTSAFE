// Scrittura di file FIT (Garmin) per Strava, TrainingPeaks, intervals.icu e simili.
// L'attività è marcata come ciclismo virtuale, così non finisce nelle classifiche dei segmenti reali.
const EPOCH = 631065600, T = { enum: [0x00, 1], u8: [0x02, 1], u16: [0x84, 2], s16: [0x83, 2], s32: [0x85, 4], u32: [0x86, 4], u32z: [0x8c, 4], str: [0x07, 0] };
const NONE = { enum: 0xff, u8: 0xff, u16: 0xffff, s16: 0x7fff, s32: 0x7fffffff, u32: 0xffffffff, u32z: 0 };
const CRC = [0x0000, 0xcc01, 0xd801, 0x1400, 0xf001, 0x3c00, 0x2800, 0xe401, 0xa001, 0x6c00, 0x7800, 0xb401, 0x5000, 0x9c01, 0x8801, 0x4400];
export function crc16(b, from = 0, to = b.length) { let c = 0; for (let i = from; i < to; i++) for (const n of [b[i] & 15, b[i] >> 4]) { const t = CRC[c & 15]; c = ((c >> 4) & 0x0fff) ^ t ^ CRC[n]; } return c; }

class Fit {
  constructor() { this.b = new Uint8Array(65536); this.dv = new DataView(this.b.buffer); this.p = 14; this.defs = new Map(); }
  room(n) { if (this.p + n + 2 > this.b.length) { const c = new Uint8Array(this.b.length * 2); c.set(this.b); this.b = c; this.dv = new DataView(c.buffer); } }
  // fields: [numero, tipo, valore][]
  msg(global, local, fields) {
    const sig = global + ':' + fields.map(f => f[0] + f[1] + (f[1] === 'str' ? f[2].length : '')).join(','); this.room(fields.length * 40 + 64);
    if (this.defs.get(local) !== sig) {
      this.defs.set(local, sig); const h = [0x40 | local, 0, 0, global & 255, global >> 8, fields.length]; for (const [n, t, v] of fields) h.push(n, t === 'str' ? v.length + 1 : T[t][1], T[t][0]); this.b.set(h, this.p); this.p += h.length;
    }
    this.b[this.p++] = local;
    for (const [, t, v] of fields) {
      if (t === 'str') { for (let i = 0; i < v.length; i++) this.b[this.p++] = v.charCodeAt(i) & 127; this.b[this.p++] = 0; continue; }
      const x = v === null || v === undefined || Number.isNaN(v) ? NONE[t] : Math.round(v);
      if (t === 'enum' || t === 'u8') this.b[this.p] = x; else if (t === 'u16') this.dv.setUint16(this.p, x, true); else if (t === 's16') this.dv.setInt16(this.p, x, true); else if (t === 's32') this.dv.setInt32(this.p, x, true); else this.dv.setUint32(this.p, x, true);
      this.p += T[t][1];
    }
  }
  done() {
    const n = this.p - 14; this.b.set([14, 0x10], 0); this.dv.setUint16(2, 2132, true); this.dv.setUint32(4, n, true); this.b.set([0x2e, 0x46, 0x49, 0x54], 8); this.dv.setUint16(12, crc16(this.b, 0, 12), true);
    this.dv.setUint16(this.p, crc16(this.b, 0, this.p), true); return this.b.slice(0, this.p + 2);
  }
}
const semi = d => (Number.isFinite(d) ? d * 2 ** 31 / 180 : null), ok = a => a.filter(Number.isFinite), avg = a => { const o = ok(a); return o.length ? o.reduce((x, y) => x + y, 0) / o.length : null; }, max = a => { const o = ok(a); return o.length ? o.reduce((x, y) => Math.max(x, y)) : null; };

// Giri: uno per blocco di allenamento, oppure uno per giro di circuito; altrimenti uno solo. s: numero del blocco o del giro, a e b: primo e ultimo secondo.
export function tratte({ c, meta }) {
  const laps = [], giro = !meta.workout && meta.giro > 0 ? meta.giro : 0; for (let i = 0; i < c.ts.length; i++) { const s = giro ? Math.floor((i ? c.d[i - 1] : 0) / giro) : Number.isFinite(c.seg[i]) ? c.seg[i] : -1, l = laps[laps.length - 1]; if (l && l.s === s) l.b = i; else laps.push({ s, a: i, b: i }); } return laps;
}
// watt: scrive anche i watt stimati o impostati a mano. Senza, nel file vanno solo quelli misurati: chi lo legge non saprebbe distinguerli.
export function toFit(ride, sum, { watt = false } = {}) {
  const { c, meta } = ride, n = c.ts.length; if (!n) throw new Error('L\'uscita è vuota.');
  const f = new Fit(), ts = i => Math.round(c.ts[i]) - EPOCH, real = meta.power === 'misurata' || watt, t0 = ts(0), t1 = ts(n - 1), wall = t1 - t0 + 1;
  f.msg(0, 0, [[0, 'enum', 4], [1, 'u16', 255], [2, 'u16', 1], [3, 'u32z', Math.floor(meta.start / 1000) % 4294967295 || 1], [4, 'u32', t0], [8, 'str', 'PalmRide']]);
  f.msg(49, 1, [[0, 'u16', 100]]); f.msg(21, 2, [[253, 'u32', t0], [0, 'enum', 0], [1, 'enum', 0]]);
  const laps = tratte(ride); let L = 0;
  for (let i = 0; i < n; i++) {
    if (i && ts(i) - ts(i - 1) > 3) { f.msg(21, 2, [[253, 'u32', ts(i - 1)], [0, 'enum', 0], [1, 'enum', 4]]); f.msg(21, 2, [[253, 'u32', ts(i)], [0, 'enum', 0], [1, 'enum', 0]]); }
    const r = [[253, 'u32', ts(i)], [0, 's32', semi(c.lat[i])], [1, 's32', semi(c.lon[i])], [2, 'u16', (c.alt[i] + 500) * 5], [3, 'u8', c.hr[i]], [4, 'u8', c.cad[i]], [5, 'u32', c.d[i] * 100], [6, 'u16', c.v[i] * 1000], [9, 's16', c.g[i] * 10000]];
    if (real) r.push([7, 'u16', c.w[i]]); f.msg(20, 3, r);
    const l = laps[L];
    if (i === l.b) {
      const sl = k => Array.from(c[k].slice(l.a, l.b + 1)), d0 = l.a ? c.d[l.a - 1] : c.d[0]; let up = 0, down = 0, ref = c.alt[l.a]; for (let k = l.a; k <= l.b; k++) { const d = c.alt[k] - ref; if (d > 1.5) { up += d; ref = c.alt[k]; } else if (d < -1.5) { down -= d; ref = c.alt[k]; } }
      const dur = l.b - l.a + 1, rest = meta.workout?.segs?.[l.s]?.name === 'Recupero';
      const q = [[254, 'u16', L], [253, 'u32', ts(l.b)], [2, 'u32', ts(l.a)], [7, 'u32', (ts(l.b) - ts(l.a) + 1) * 1000], [8, 'u32', dur * 1000], [9, 'u32', (c.d[l.b] - d0) * 100], [13, 'u16', (c.d[l.b] - d0) / dur * 1000], [14, 'u16', max(sl('v')) * 1000], [15, 'u8', avg(sl('hr'))], [16, 'u8', max(sl('hr'))], [17, 'u8', avg(sl('cad'))], [18, 'u8', max(sl('cad'))], [21, 'u16', up], [22, 'u16', down], [23, 'enum', rest ? 1 : 0], [24, 'enum', L === laps.length - 1 ? 7 : 1], [25, 'enum', 2], [0, 'enum', 9], [1, 'enum', 1]];
      if (real) q.push([19, 'u16', avg(sl('w'))], [20, 'u16', max(sl('w'))]); f.msg(19, 4, q); L++;
    }
  }
  f.msg(21, 2, [[253, 'u32', t1], [0, 'enum', 0], [1, 'enum', 4]]);
  const s = [[254, 'u16', 0], [253, 'u32', t1], [2, 'u32', t0], [3, 's32', semi(c.lat[0])], [4, 's32', semi(c.lon[0])], [5, 'enum', 2], [6, 'enum', 58], [7, 'u32', wall * 1000], [8, 'u32', n * 1000], [9, 'u32', sum.dist * 100], [14, 'u16', sum.vAvg * 1000], [15, 'u16', sum.vMax * 1000], [16, 'u8', sum.hrAvg], [17, 'u8', sum.hrMax], [18, 'u8', sum.cadAvg], [19, 'u8', sum.cadMax], [22, 'u16', sum.up], [23, 'u16', sum.down], [25, 'u16', 0], [26, 'u16', laps.length], [0, 'enum', 8], [1, 'enum', 1], [28, 'enum', 0]];
  if (real) s.push([20, 'u16', sum.wAvg], [21, 'u16', sum.wMax], [34, 'u16', sum.np]); f.msg(18, 5, s);
  const off = -new Date(c.ts[n - 1] * 1000).getTimezoneOffset() * 60; f.msg(34, 6, [[253, 'u32', t1], [0, 'u32', n * 1000], [1, 'u16', 1], [2, 'enum', 0], [3, 'enum', 26], [4, 'enum', 1], [5, 'u32', t1 + off]]);
  return f.done();
}
