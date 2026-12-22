// Allenamenti a blocchi: minuti, watt, cadenza. I watt sono assoluti oppure in % della FTP.
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const newItem = (t, ftp, unit = 'W') => {
  const w = p => (unit === '%' ? p : Math.round(ftp * p / 100 / 5) * 5);
  return { blocco: { t, sec: 600, w: w(75), cad: 90 }, rampa: { t, sec: 600, w: w(45), w2: w(75), cad: 85 }, ripetute: { t, n: 4, sec: 240, w: w(105), cad: 95, rsec: 180, rw: w(50), rcad: 85 }, libero: { t, sec: 300 } }[t];
};
// Espande i blocchi in tratti consecutivi con obiettivo in watt.
export function compile(wo, ftp) {
  const W = v => (wo.unit === '%' ? v * ftp / 100 : v), out = []; let t = 0;
  const add = (sec, a, b, cad, name, item, rep) => { if (sec > 0) { out.push({ from: t, to: t + sec, sec, a, b, cad: cad || null, name, item, rep }); t += sec; } };
  wo.items.forEach((x, i) => {
    if (x.t === 'blocco') add(x.sec, W(x.w), W(x.w), x.cad, 'Blocco', i);
    else if (x.t === 'rampa') add(x.sec, W(x.w), W(x.w2), x.cad, 'Rampa', i);
    else if (x.t === 'libero') add(x.sec, null, null, null, 'Libero', i);
    else if (x.t === 'ripetute') for (let n = 1; n <= x.n; n++) { add(x.sec, W(x.w), W(x.w), x.cad, `Ripetuta ${n} di ${x.n}`, i, n); if (n < x.n || x.ultimo) add(x.rsec, W(x.rw), W(x.rw), x.rcad, 'Recupero', i, n); }
  });
  return { name: wo.name, segs: out, total: t };
}
export function targetAt(c, t) {
  let i = c.segs.findIndex(s => t < s.to); if (i < 0) return null; const s = c.segs[i], f = Math.max(0, (t - s.from) / s.sec);
  return { i, seg: s, watts: s.a === null ? null : s.a + (s.b - s.a) * f, cad: s.cad, left: s.to - t, next: c.segs[i + 1] || null };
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
const m = x => x * 60, B = (min, w, cad) => ({ t: 'blocco', sec: m(min), w, cad }), R = (min, w, w2, cad = 85) => ({ t: 'rampa', sec: m(min), w, w2, cad }), I = (n, sec, w, cad, rsec, rw, rcad = 85) => ({ t: 'ripetute', n, sec, w, cad, rsec, rw, rcad });
export const PRESETS = () => [
  { id: 'p1', name: 'Fondo Z2, 60 minuti', unit: '%', items: [R(8, 45, 65), B(47, 68, 90), R(5, 60, 40)] },
  { id: 'p2', name: '4×8 minuti in soglia', unit: '%', items: [R(12, 45, 80), I(4, 480, 98, 90, 180, 50), R(8, 60, 40)] },
  { id: 'p3', name: '4×4 minuti VO2max', unit: '%', items: [R(12, 45, 80), I(4, 240, 112, 98, 180, 50), R(8, 60, 40)] },
  { id: 'p4', name: '30/30, tre serie', unit: '%', items: [R(12, 45, 80), I(10, 30, 125, 100, 30, 50), B(5, 50, 85), I(10, 30, 125, 100, 30, 50), B(5, 50, 85), I(10, 30, 125, 100, 30, 50), R(8, 60, 40)] },
  { id: 'p5', name: 'Forza resistente, 5×5 a 55 rpm', unit: '%', items: [R(12, 45, 75), I(5, 300, 85, 55, 180, 50, 90), R(8, 60, 40)] },
  { id: 'p6', name: 'Agilità, 6×3 a 110 rpm', unit: '%', items: [R(10, 45, 70), I(6, 180, 70, 110, 120, 50, 85), R(8, 60, 40)] },
];
// ---- Formato .zwo di Zwift ----
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
export function toZwo(wo, ftp) {
  const p = v => (wo.unit === '%' ? v / 100 : v / ftp).toFixed(3), c = v => (v ? ` Cadence="${v}"` : '');
  const L = wo.items.map(x => x.t === 'blocco' ? `<SteadyState Duration="${x.sec}" Power="${p(x.w)}"${c(x.cad)}/>` : x.t === 'rampa' ? `<Ramp Duration="${x.sec}" PowerLow="${p(x.w)}" PowerHigh="${p(x.w2)}"${c(x.cad)}/>` : x.t === 'libero' ? `<FreeRide Duration="${x.sec}"/>` : `<IntervalsT Repeat="${x.n}" OnDuration="${x.sec}" OffDuration="${x.rsec}" OnPower="${p(x.w)}" OffPower="${p(x.rw)}"${c(x.cad)}${x.rcad ? ` CadenceResting="${x.rcad}"` : ''}/>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<workout_file>\n  <author>PalmRide</author>\n  <name>${esc(wo.name)}</name>\n  <sportType>bike</sportType>\n  <workout>\n    ${L.join('\n    ')}\n  </workout>\n</workout_file>\n`;
}
export function fromZwo(text) {
  const d = new DOMParser().parseFromString(text, 'application/xml'); if (d.querySelector('parsererror') || !d.querySelector('workout')) throw new Error('Il file non è un allenamento .zwo leggibile.');
  const items = [], n = (e, k, f = 0) => { const v = parseFloat(e.getAttribute(k)); return Number.isFinite(v) ? v : f; }, pc = v => Math.round(v * 100);
  for (const e of d.querySelector('workout').children) {
    const k = e.tagName, sec = Math.round(n(e, 'Duration')), cad = Math.round(n(e, 'Cadence')) || null;
    if (k === 'SteadyState') items.push({ t: 'blocco', sec, w: pc(n(e, 'Power', n(e, 'PowerLow', 0.5))), cad });
    else if (k === 'Warmup' || k === 'Cooldown' || k === 'Ramp') items.push({ t: 'rampa', sec, w: pc(n(e, 'PowerLow', 0.4)), w2: pc(n(e, 'PowerHigh', 0.7)), cad });
    else if (k === 'IntervalsT') items.push({ t: 'ripetute', n: Math.max(1, Math.round(n(e, 'Repeat', 1))), sec: Math.round(n(e, 'OnDuration')), rsec: Math.round(n(e, 'OffDuration')), w: pc(n(e, 'OnPower', n(e, 'PowerOnHigh', 1))), rw: pc(n(e, 'OffPower', n(e, 'PowerOffHigh', 0.5))), cad, rcad: Math.round(n(e, 'CadenceResting')) || null, ultimo: true });
    else if (/FreeRide|MaxEffort/i.test(k)) items.push({ t: 'libero', sec });
  }
  if (!items.length) throw new Error('Nel file non ci sono blocchi riconosciuti.');
  return { id: uid(), name: d.querySelector('name')?.textContent?.trim() || 'Allenamento importato', unit: '%', items };
}
