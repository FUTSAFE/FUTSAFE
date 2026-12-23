// Allenamenti a blocchi: minuti, watt, cadenza. I watt sono assoluti oppure in % della FTP; nei lavori sulla sola cadenza restano liberi.
export const TOLL = 5; // giri al minuto di scarto entro cui la cadenza è giusta
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const newItem = (t, ftp, unit = 'W') => {
  const w = p => (unit === '%' ? p : Math.round(ftp * p / 100 / 5) * 5);
  return { blocco: { t, sec: 600, w: w(75), cad: 90 }, rampa: { t, sec: 600, w: w(45), w2: w(75), cad: 85 }, ripetute: { t, n: 4, sec: 240, w: w(105), cad: 95, rsec: 180, rw: w(50), rcad: 85 }, libero: { t, sec: 300 }, cadenza: { t, sec: 60, cad: 90, cad2: 0 }, cadrip: { t, n: 6, sec: 60, cad: 110, rsec: 60, rcad: 80 } }[t];
};
// Espande i blocchi in tratti consecutivi. a e b: watt all'inizio e alla fine (null = liberi). cad e cad2: cadenza all'inizio e, se cambia, alla fine.
export function compile(wo, ftp) {
  const W = v => (wo.unit === '%' ? v * ftp / 100 : v), out = []; let t = 0;
  const add = (sec, a, b, cad, name, item, rep, cad2) => { if (sec > 0) { out.push({ from: t, to: t + sec, sec, a, b, cad: cad || null, cad2: cad && cad2 && cad2 !== cad ? cad2 : null, name, item, rep }); t += sec; } };
  wo.items.forEach((x, i) => {
    if (x.t === 'blocco') add(x.sec, W(x.w), W(x.w), x.cad, 'Blocco', i);
    else if (x.t === 'rampa') add(x.sec, W(x.w), W(x.w2), x.cad, 'Rampa', i);
    else if (x.t === 'libero') add(x.sec, null, null, null, 'Libero', i);
    else if (x.t === 'cadenza') add(x.sec, null, null, x.cad, 'Cadenza', i, undefined, x.cad2);
    else if (x.t === 'cadrip') for (let n = 1; n <= x.n; n++) { add(x.sec, null, null, x.cad, `Ripetuta ${n} di ${x.n}`, i, n); if (n < x.n || x.ultimo) add(x.rsec, null, null, x.rcad, 'Recupero', i, n); }
    else if (x.t === 'ripetute') for (let n = 1; n <= x.n; n++) { add(x.sec, W(x.w), W(x.w), x.cad, `Ripetuta ${n} di ${x.n}`, i, n); if (n < x.n || x.ultimo) add(x.rsec, W(x.rw), W(x.rw), x.rcad, 'Recupero', i, n); }
  });
  return { name: wo.name, segs: out, total: t };
}
export function targetAt(c, t) {
  let i = c.segs.findIndex(s => t < s.to); if (i < 0) return null; const s = c.segs[i], f = Math.max(0, (t - s.from) / s.sec);
  return { i, seg: s, watts: s.a === null ? null : s.a + (s.b - s.a) * f, cad: s.cad2 ? Math.round(s.cad + (s.cad2 - s.cad) * f) : s.cad, left: s.to - t, next: c.segs[i + 1] || null };
}
// Solo cadenza: nessun tratto chiede watt.
export const soloCad = c => c.segs.length > 0 && c.segs.every(s => s.a === null) && c.segs.some(s => s.cad);
export function cadenze(c) { // media pesata sul tempo, minimo e massimo delle cadenze richieste
  let s = 0, t = 0, min = Infinity, max = 0; for (const q of c.segs) if (q.cad) { const b = q.cad2 || q.cad; s += (q.cad + b) / 2 * q.sec; t += q.sec; min = Math.min(min, q.cad, b); max = Math.max(max, q.cad, b); }
  return t ? { media: s / t, min, max } : null;
}
// Potenza normalizzata (Coggan): media mobile a 30 s, quarta potenza.
export function normalized(w) {
  if (w.length < 30) return w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0; let sum = 0, acc = 0, n = 0;
  for (let i = 0; i < w.length; i++) { sum += w[i]; if (i >= 30) sum -= w[i - 30]; if (i >= 29) { acc += (sum / 30) ** 4; n++; } } return (acc / n) ** 0.25;
}
export function estimate(c, ftp) { // carico previsto
  const w = []; for (const s of c.segs) for (let i = 0; i < s.sec; i++) w.push(s.a === null ? ftp * 0.55 : s.a + (s.b - s.a) * i / s.sec);
  const np = normalized(w), avg = w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0, IF = np / ftp; return { np, avg, IF, tss: w.length / 3600 * IF * IF * 100, kj: avg * w.length / 1000 };
}
const m = x => x * 60, B = (min, w, cad) => ({ t: 'blocco', sec: m(min), w, cad }), R = (min, w, w2, cad = 85) => ({ t: 'rampa', sec: m(min), w, w2, cad }), I = (n, sec, w, cad, rsec, rw, rcad = 85) => ({ t: 'ripetute', n, sec, w, cad, rsec, rw, rcad }), K = (min, cad, cad2 = 0) => ({ t: 'cadenza', sec: m(min), cad, cad2 });
export const PRESETS = () => [
  { id: 'p1', name: 'Fondo Z2, 60 minuti', unit: '%', items: [R(8, 45, 65), B(47, 68, 90), R(5, 60, 40)] },
  { id: 'p2', name: '4×8 minuti in soglia', unit: '%', items: [R(12, 45, 80), I(4, 480, 98, 90, 180, 50), R(8, 60, 40)] },
  { id: 'p3', name: '4×4 minuti VO2max', unit: '%', items: [R(12, 45, 80), I(4, 240, 112, 98, 180, 50), R(8, 60, 40)] },
  { id: 'p4', name: '30/30, tre serie', unit: '%', items: [R(12, 45, 80), I(10, 30, 125, 100, 30, 50), B(5, 50, 85), I(10, 30, 125, 100, 30, 50), B(5, 50, 85), I(10, 30, 125, 100, 30, 50), R(8, 60, 40)] },
  { id: 'p5', name: 'Forza resistente, 5×5 a 55 rpm', unit: '%', items: [R(12, 45, 75), I(5, 300, 85, 55, 180, 50, 90), R(8, 60, 40)] },
  { id: 'p6', name: 'Agilità, 6×3 a 110 rpm', unit: '%', items: [R(10, 45, 70), I(6, 180, 70, 110, 120, 50, 85), R(8, 60, 40)] },
  { id: 'p7', name: 'Piramide di cadenza, da 60 a 110', unit: '%', items: [K(10, 85), ...[60, 70, 80, 90, 100, 110, 100, 90, 80, 70, 60].map(c => K(1, c)), K(5, 85)] },
  { id: 'p8', name: 'Cambi di cadenza, 8×1 a 110', unit: '%', items: [K(8, 80, 90), { t: 'cadrip', n: 8, sec: 60, cad: 110, rsec: 60, rcad: 80, ultimo: true }, K(5, 85)] },
  { id: 'p9', name: 'Un minuto a 60, 90 e 110, 4 giri', unit: '%', items: [K(8, 85), ...Array(4).fill([60, 90, 110]).flat().map(c => K(1, c)), K(5, 85)] },
];
// Chi ha già una raccolta sua riceve gli allenamenti pronti aggiunti dopo, una volta sola.
export const RACCOLTA = 2, aggiunti = (miei, da) => (da < 2 ? PRESETS().slice(6) : []).filter(p => !miei.some(w => w.id === p.id));
// ---- Formato .zwo di Zwift ----
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
export function toZwo(wo, ftp) {
  const p = v => (wo.unit === '%' ? v / 100 : v / ftp).toFixed(3), c = v => (v ? ` Cadence="${v}"` : '');
  const giri = (sec, cad) => `<FreeRide Duration="${sec}"${c(cad)}/>`; // solo cadenza: tratto libero con i giri da tenere; una rampa diventa una scala di 5 rpm
  const scala = x => { const n = x.cad2 && x.cad2 !== x.cad ? Math.max(2, Math.min(Math.floor(x.sec / 5), Math.round(Math.abs(x.cad2 - x.cad) / 5) + 1)) : 1, o = []; for (let i = 0; i < n; i++) o.push(giri(Math.round(x.sec * (i + 1) / n) - Math.round(x.sec * i / n), n > 1 ? Math.round(x.cad + (x.cad2 - x.cad) * i / (n - 1)) : x.cad)); return o; };
  const L = wo.items.flatMap(x => x.t === 'cadenza' ? scala(x) : x.t === 'cadrip' ? Array.from({ length: x.n }, (_, i) => (i < x.n - 1 || x.ultimo ? [giri(x.sec, x.cad), giri(x.rsec, x.rcad)] : [giri(x.sec, x.cad)])).flat() : x.t === 'blocco' ? `<SteadyState Duration="${x.sec}" Power="${p(x.w)}"${c(x.cad)}/>` : x.t === 'rampa' ? `<Ramp Duration="${x.sec}" PowerLow="${p(x.w)}" PowerHigh="${p(x.w2)}"${c(x.cad)}/>` : x.t === 'libero' ? `<FreeRide Duration="${x.sec}"/>` : `<IntervalsT Repeat="${x.n}" OnDuration="${x.sec}" OffDuration="${x.rsec}" OnPower="${p(x.w)}" OffPower="${p(x.rw)}"${c(x.cad)}${x.rcad ? ` CadenceResting="${x.rcad}"` : ''}/>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<workout_file>\n  <author>PalmRide</author>\n  <name>${esc(wo.name)}</name>\n  <sportType>bike</sportType>\n  <workout>\n    ${L.join('\n    ')}\n  </workout>\n</workout_file>\n`;
}
export function fromZwo(text) {
  const d = new DOMParser().parseFromString(text, 'application/xml'); if (d.querySelector('parsererror') || !d.querySelector('workout')) throw new Error('Il file non è un allenamento .zwo leggibile.');
  const items = [], n = (e, k, f = 0) => { const v = parseFloat(e.getAttribute(k)); return Number.isFinite(v) ? v : f; }, pc = v => Math.round(v * 100);
  for (const e of d.querySelector('workout').children) {
    const k = e.tagName, sec = Math.round(n(e, 'Duration')), cad = Math.round(n(e, 'Cadence') || (n(e, 'CadenceLow') + n(e, 'CadenceHigh')) / 2) || null;
    if (k === 'SteadyState') items.push({ t: 'blocco', sec, w: pc(n(e, 'Power', n(e, 'PowerLow', 0.5))), cad });
    else if (k === 'Warmup' || k === 'Cooldown' || k === 'Ramp') items.push({ t: 'rampa', sec, w: pc(n(e, 'PowerLow', 0.4)), w2: pc(n(e, 'PowerHigh', 0.7)), cad });
    else if (k === 'IntervalsT') items.push({ t: 'ripetute', n: Math.max(1, Math.round(n(e, 'Repeat', 1))), sec: Math.round(n(e, 'OnDuration')), rsec: Math.round(n(e, 'OffDuration')), w: pc(n(e, 'OnPower', n(e, 'PowerOnHigh', 1))), rw: pc(n(e, 'OffPower', n(e, 'PowerOffHigh', 0.5))), cad, rcad: Math.round(n(e, 'CadenceResting')) || null, ultimo: true });
    else if (/FreeRide|MaxEffort/i.test(k)) items.push(cad ? { t: 'cadenza', sec, cad, cad2: 0 } : { t: 'libero', sec });
  }
  if (!items.length) throw new Error('Nel file non ci sono blocchi riconosciuti.');
  return { id: uid(), name: d.querySelector('name')?.textContent?.trim() || 'Allenamento importato', unit: '%', items };
}
