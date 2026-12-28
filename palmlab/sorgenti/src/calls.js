/* PalmLab · segnali di inizio e fine serie, da scegliere: calcio (fischietto da arbitro), boxe (annunciatore e campana), palestra (due incitamenti gridati) o campioni (la pastasciutta e il «Siuuu» della curva).
   Fischietto e campana si calcolano campione per campione: nessuna registrazione. I valori sono stati scelti facendoli ascoltare a un riconoscitore
   di suoni (YAMNet), da vicino e con l'eco e il rumore di una palestra.
   Le voci sono sintetiche e generiche (CMU Flite e Piper, rilavorate da tools/voci.py): una decina di kilobyte l'una, dentro lo script, così ci sono anche senza rete. */
(function (G) {
  'use strict';
  const PL = G.PL, TAU = 2 * Math.PI, C = PL.Calls = {};
  /* bastano 24.000 campioni al secondo: il telefono li porta da solo alla sua frequenza */
  C.RATE = 24000;
  C.THEMES = { calcio: { start: 'one', end: 'three' }, boxe: { start: 'time', end: 'bell' }, palestra: { start: 'light', end: 'yeah' }, campioni: { start: 'pasta', end: 'siu' } };
  /* le voci, come file da decodificare: ce le mette build.py */
  const VOICES = { time: '@its-time@', light: '@lightweight-baby@', yeah: '@yeah-buddy@', pasta: '@pastasciutta@', siu: '@siuuu@' };
  C.voice = id => { const s = atob(VOICES[id]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };
  C.isVoice = id => id in VOICES;
  /* durata del segnale, e secondi dopo cui la voce può dire la velocità senza coprirsi con lui */
  C.LEN = { one: 0.95, three: 2.19, bell: 2.6, time: 2.01, light: 2.19, yeah: 1.63, pasta: 2.69, siu: 2.51 }; C.FREE = { one: 0.8, three: 2.04, bell: 1.5, time: 1.45, light: 1.8, yeah: 1.2, pasta: 2.3, siu: 1.8 };

  /* ---------- fischietto ----------
     Come quelli senza pallina usati nel calcio: tre camere, tre note vicine tra 3,4 e 4,1 kHz, dove il telefono suona più forte e l'orecchio sente meglio.
     Il trillo (una trentina di battiti al secondo) viene dal battimento tra le note; attorno c'è il soffio, che non è mai del tutto fermo. */
  const NOTES = [[3450, 1], [3735, 0.62], [4040, 0.42]], LOUD = 1 / NOTES.reduce((a, q) => a + q[1], 0);
  /* fischi: [inizio, durata] in secondi. All'inizio uno solo, deciso; alla fine due brevi e uno lungo */
  const BLOWS = { one: [[0, 0.75]], three: [[0, 0.27], [0.42, 0.27], [0.84, 1.15]] };
  function* whistle(id, sr, out) {
    const fall = s => Math.exp(-1 / (s * sr));
    let seed = 20261; const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 1073741823.5 - 1; };
    /* respiro: rumore lento (9 Hz) portato a deviazione standard 1; soffio: rumore attorno alla nota di mezzo, più un filo di fruscio */
    const ls = TAU * 9 / sr, ns = Math.sqrt(3 * (2 - ls) / ls), w0 = TAU * NOTES[1][0] / sr, al = Math.sin(w0) / 10, a0 = 1 + al, a1 = -2 * Math.cos(w0) / a0, a2 = (1 - al) / a0, b0 = al / a0;
    const ny = 0.03 * Math.sqrt(3 * (sr / 2) / (Math.PI / 2 * NOTES[1][0] / 5)), lh = 1 - Math.exp(-TAU * 6500 / sr), nh = 0.045 * Math.sqrt(sr / 16000);
    const kUp = fall(0.009), kIn = fall(0.09), kBend = fall(0.03), kOff = fall(0.027);
    for (const [t0, dur] of BLOWS[id]) {
      const i0 = Math.round(t0 * sr), n = Math.min(out.length - i0, Math.round((dur + 0.15) * sr)), end = dur * sr, ph = NOTES.map(() => 3 + 3 * rnd());
      let slow = 0, tr = 3 + 3 * rnd(), x1 = 0, x2 = 0, y1 = 0, y2 = 0, hiss = 0, up = 1, first = 1, low = 1, off = 1, drop = 1, s = 0;
      for (let i = 0; i < n; i++) {
        if (!(i & 1023)) yield;
        slow += (rnd() - slow) * ls; const z = slow * ns;
        /* la pressione sale di colpo, un filo più forte all'attacco, e si spegne in pochi centesimi; la nota la segue: scivola su all'inizio e giù alla fine */
        const press = (1 - up) * (0.8 + 0.2 * first) * off, bend = 1 - 0.13 * low - 0.13 * (1 - drop) + 0.006 * z;
        up *= kUp; first *= kIn; low *= kBend; if (i > end) { off *= kOff; drop *= kBend; }
        tr += TAU * 30 * (1 + 0.1 * z) / sr; if (!(i & 7)) s = Math.tanh(1.2 * Math.sin(tr)) / 0.8337;
        const am = 0.79 + 0.21 * s, f = TAU * (bend + 0.007 * s) / sr;
        let v = 0; for (let k = 0; k < 3; k++) { ph[k] += NOTES[k][0] * f; v += NOTES[k][1] * (Math.sin(ph[k]) + 0.1 * Math.sin(2 * ph[k] + 0.6)); }
        const x = rnd(), y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; hiss += (x - hiss) * lh;
        out[i0 + i] += Math.tanh(1.4 * press * (am * v * LOUD + ny * y + nh * hiss));
      }
    }
  }

  /* ---------- campana da ring ----------
     Sei modi di vibrare (rapporto con la nota più bassa, forza, secondi per spegnersi), ognuno sdoppiato di uno o due hertz: una campana vera non è mai
     perfettamente rotonda, e i due quasi uguali battono tra loro. Tre rintocchi svelti, ognuno sommato a quello che sta ancora suonando, con lo schiocco del battente. */
  const MODES = [[1, 0.49, 2.6], [1.5, 0.52, 1.75], [2.05, 0.33, 1.7], [2.32, 0.42, 1.2], [2.7, 0.77, 1.5], [3.75, 0.17, 1.2]], HITS = [[0.01, 0.92], [0.31, 0.95], [0.61, 1]];
  function* bell(sr, out) {
    const N = out.length, res = [], hits = HITS.map(([t, g]) => [Math.round(t * sr), g]), wide = Math.max(2, Math.round(0.00025 * sr)), kKnock = Math.exp(-1 / (0.0019 * sr)), tail = 0.25 * sr;
    for (const [q, g, t] of MODES) for (const s of [-1, 1]) { const w = TAU * (704 * q + s * (0.51 + 0.36 * q)) / sr, r = Math.pow(10, -3 / (t * sr)); res.push([2 * r * Math.cos(w), -r * r, g * Math.sin(w) * (s < 0 ? 1 : 0.72), 0, 0]); }
    let seed = 7, knock = 0, lo = 0, hi = 0; const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 1073741823.5 - 1; };
    for (let i = 0; i < N; i++) {
      if (!(i & 1023)) yield;
      let x = 0, v = 0;
      for (const [at, g] of hits) { const d = i - at; if (d >= 0 && d < wide) x += g * (1 - Math.cos(TAU * (d + 0.5) / wide)) / wide; if (!d) knock = g; }
      for (const m of res) { const y = m[0] * m[3] + m[1] * m[4] + x * m[2]; m[4] = m[3]; m[3] = y; v += y; }
      const z = rnd() * knock; knock *= kKnock; lo += (z - lo) * 0.45; hi += (lo - hi) * 0.18; out[i] = (v + 0.043 * (lo - hi)) * Math.min(1, (N - i) / tail);
    }
  }

  /* a pezzi, così il telefono può calcolarli nei momenti liberi senza fermare lo schermo; il risultato è un canale tra −1 e 1 */
  C.steps = function* (id, sr = C.RATE) {
    const out = new Float32Array(Math.ceil(C.LEN[id] * sr)); yield* id === 'bell' ? bell(sr, out) : whistle(id, sr, out);
    let top = 0; for (const v of out) if (Math.abs(v) > top) top = Math.abs(v);
    /* la campana si comprime un poco: i rintocchi sono brevi e in palestra si perderebbero */
    const g = 1 / top, k = Math.tanh(1); for (let i = 0; i < out.length; i++) out[i] = 0.86 * (id === 'bell' ? Math.tanh(out[i] * g) / k : out[i] * g);
    return out;
  };
  C.render = (id, sr) => { const it = C.steps(id, sr); for (;;) { const r = it.next(); if (r.done) return r.value; } };
})(typeof window !== 'undefined' ? window : globalThis);
