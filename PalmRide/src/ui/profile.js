// Altimetria: la stessa figura nella scelta del percorso e in corsa.
import { at, findClimbs } from '../route.js';
import { km, num } from './fmt.js';

// Una sola tinta, più scura dove sale di più.
export const gradeInk = g => (g < 0.02 ? '#747a80' : g < 0.05 ? '#dba697' : g < 0.08 ? '#d66b50' : g < 0.11 ? '#c43a2c' : '#8f1822');
export function fitCanvas(c, dpr = Math.min(2, devicePixelRatio || 1)) { const w = c.clientWidth, h = c.clientHeight, W = Math.round(w * dpr), H = Math.round(h * dpr); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h]; }

export function drawProfile(c, r, o = {}) {
  const [g, w, h] = fitCanvas(c); if (!r || !w) return null;
  const pad = o.compact ? [6, 8, 4, 8] : [46, 18, 26, 52], a = o.from ?? 0, b = o.to ?? r.length, x0 = pad[3], x1 = w - pad[1], y0 = h - pad[2], y1 = pad[0];
  const N = Math.max(2, Math.min(700, Math.round((x1 - x0) / 1.5))), P = {}, pt = []; let lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= N; i++) { const s = a + (b - a) * i / N, p = at(r, s, P); pt.push([s, p.y]); lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); }
  const span = Math.max(hi - lo, o.compact ? 40 : 90), base = lo - span * (o.compact ? 0.16 : 0.10), top = lo + span * (hi - lo < span ? 1.0 : 1.04), X = s => x0 + (s - a) / (b - a) * (x1 - x0), Y = y => y0 - (y - base) / (top - base) * (y0 - y1);
  // riempimento a tratti, secondo la pendenza media del tratto
  const seg = Math.max(60, (b - a) / 90);
  for (let s = a; s < b - 1; s += seg) { const e = Math.min(b, s + seg), p = at(r, s).y, q = at(r, e).y, i0 = Math.floor((s - a) / (b - a) * N), i1 = Math.min(N, Math.ceil((e - a) / (b - a) * N)); g.fillStyle = gradeInk((q - p) / (e - s)); g.beginPath(); g.moveTo(X(s), y0); let yy = y0; for (let i = i0; i <= i1; i++) g.lineTo(X(Math.max(s, Math.min(e, pt[i][0]))), yy = Y(pt[i][1])); const xe = Math.min(x1, X(e) + 0.8); g.lineTo(xe, yy); g.lineTo(xe, y0); g.fill(); }
  if (o.pos !== undefined && o.pos >= a) { const x = Math.min(x1, X(o.pos)); g.fillStyle = 'rgba(255,255,255,.34)'; g.beginPath(); g.moveTo(x0, y0); for (let i = 0; i <= N && pt[i][0] <= o.pos; i++) g.lineTo(X(pt[i][0]), Y(pt[i][1])); g.lineTo(x, y0); g.fill(); }
  g.strokeStyle = '#fff'; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); pt.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); g.stroke();
  if (!o.compact) {
    g.fillStyle = '#b9bec3'; g.font = '500 13px Barlow, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'right';
    const st = nice(span / 3); for (let y = Math.ceil(lo / st) * st; y <= hi + 1; y += st) { if (Y(y) < y1 - 2) break; g.fillText(num(y), x0 - 8, Y(y)); g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Math.round(Y(y)) + 0.5); g.lineTo(x1, Math.round(Y(y)) + 0.5); g.stroke(); }
    g.textAlign = 'center'; const kx = nice((b - a) / 1000 / 6); for (let k = 0; k * 1000 <= b - a + 1; k += kx) { const x = X(a + k * 1000); g.fillText(km(k * 1000, kx < 1 ? 1 : 0) + (k === 0 ? ' km' : ''), Math.min(x1 - 8, Math.max(x0 + 10, x)), h - 11); }
    // salite: quota in cima e pendenza media, come sulle altimetrie delle corse
    let last = -1e9; for (const cl of (o.climbs || findClimbs(r)).slice().sort((p, q) => q.gain - p.gain).slice(0, 6).sort((p, q) => p.to - q.to)) { const x = X(cl.to), y = Y(at(r, cl.to).y), t1 = `${num(at(r, cl.to).y)} m`, t2 = `${num(cl.grade * 100, 1)}% per ${km(cl.to - cl.from, 1)} km`; g.font = '600 15px "Barlow Condensed", sans-serif'; const tw = g.measureText(t2).width; if (x - tw / 2 < last + 10) continue; const cx = Math.max(x0 + tw / 2, Math.min(x1 - tw / 2, x)); last = cx + tw / 2; g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 1; g.beginPath(); g.moveTo(Math.round(x) + 0.5, y - 3); g.lineTo(Math.round(x) + 0.5, 38); g.stroke(); g.fillStyle = '#fff'; g.fillText(t1, cx, 12); g.font = '500 14px "Barlow Condensed", sans-serif'; g.fillStyle = '#d5d9dc'; g.fillText(t2, cx, 28); }
  }
  for (const m of o.others || []) if (m >= a && m <= b) { g.fillStyle = '#b9bec3'; g.beginPath(); g.arc(X(m), Y(at(r, m).y), 3, 0, 7); g.fill(); }
  const mark = o.pos ?? o.cursor; if (mark !== undefined && mark !== null) { const x = X(Math.max(a, Math.min(b, mark))), y = Y(at(r, mark).y); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y); g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = '#26282b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, o.compact ? 6 : 5, 0, 7); g.fill(); g.stroke(); }
  return { s: px => a + Math.max(0, Math.min(1, (px - x0) / (x1 - x0))) * (b - a), X, Y };
}
export function nice(v) { const p = 10 ** Math.floor(Math.log10(Math.max(1e-6, v))), n = v / p; return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p; }
