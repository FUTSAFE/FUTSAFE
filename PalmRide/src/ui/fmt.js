// Numeri, tempi e distanze all'italiana.
const NF = {}; // un formato per tipo, creato una volta: crearlo a ogni numero era metà del costo dei riquadri
export const num = (v, d = 0) => { if (!Number.isFinite(v)) return '–'; const g = Math.abs(v) >= 10000; return (NF[d + '' + g] ||= new Intl.NumberFormat('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: g })).format(v); };
export const km = (m, d = 1) => num(m / 1000, d);
export const time = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
export const giroT = s => { const d = Math.max(0, Math.round(s * 10)); return `${time(Math.floor(d / 10))},${d % 10}`; }; // tempo sul giro, al decimo
export const minutes = s => (s % 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : String(s / 60));
export const day = t => new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (q, r = document) => r.querySelector(q);
export const $$ = (q, r = document) => [...r.querySelectorAll(q)];
export function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
export function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
let tt = null;
export function toast(text, bad = false) { const t = $('#avviso'); t.textContent = text; t.className = bad ? 'su male' : 'su'; clearTimeout(tt); tt = setTimeout(() => { t.className = ''; }, bad ? 6500 : 3600); }
