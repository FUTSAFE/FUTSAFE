/* PalmLab · nucleo: utilità, statistica, filtri. Nessuna dipendenza. */
(function (G) {
  'use strict';
  const PL = G.PL = G.PL || {};
  const FS = 100, DT = 1 / FS, g = 9.80665;
  PL.FS = FS; PL.DT = DT; PL.g = g;

  /* ---------- utilità ---------- */
  const U = PL.U = {};
  U.clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  U.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  U.isNum = x => typeof x === 'number' && isFinite(x);
  U.sleep = ms => new Promise(r => setTimeout(r, ms));
  U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* numeri all'italiana: virgola decimale, punto per le migliaia */
  /* fatti a mano: preparare Intl.NumberFormat costa da solo un quarto dell’avvio su un telefono lento. Il ritocco finale arrotonda 0,015 a 0,02 */
  U.n = (x, d = 2) => {
    if (!U.isNum(x)) return '–';
    const s = (Math.abs(x) * (1 + 1e-15)).toFixed(d), i = s.indexOf('.'), neg = x < 0 && +s !== 0; let a = i < 0 ? s : s.slice(0, i);
    if (a.length > 4) a = a.replace(/\B(?=(\d{3})+$)/g, '.');
    return (neg ? '−' : '') + a + (i < 0 ? '' : ',' + s.slice(i + 1));
  };
  U.int = x => U.n(x, 0);
  /* «del 10%», «dell’8%», «dello 0,5%»: l'articolo segue come si legge il numero */
  U.del = (x, d = 0) => { const s = U.n(x, d), i = s.split(',')[0]; return (i === '0' ? 'dello ' : /^(1|8|11|8\d)$/.test(i) ? 'dell’' : 'del ') + s; };
  /* «1 salto», «3 salti» */
  U.many = (n, one, many) => n + ' ' + (n === 1 ? one : many);
  U.pct = (x, d = 0) => U.isNum(x) ? U.n(x * 100, d) + '%' : '–';
  /* «0,5», «0.5», «0.500», «1.250,5», «1 250»: un separatore solo è sempre il decimale, le migliaia si riconoscono se i separatori sono di più */
  U.parseNum = s => {
    if (typeof s === 'number') return s;
    if (s == null) return NaN;
    let t = String(s).replace(/[\s\u00a0'’]/g, '').replace('−', '-');
    const c = t.lastIndexOf(','), p = t.lastIndexOf('.'), many = ch => t.indexOf(ch) !== t.lastIndexOf(ch);
    if (c >= 0 && p >= 0) t = c > p ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '');
    else if (c >= 0) t = many(',') ? t.replace(/,/g, '') : t.replace(',', '.');
    else if (p >= 0 && many('.')) t = t.replace(/\./g, '');
    return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t) ? Number(t) : NaN;
  };
  const two = x => String(x).padStart(2, '0');
  U.two = two;
  U.date = t => { const d = new Date(t); return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear(); };
  U.dateShort = t => { const d = new Date(t); return two(d.getDate()) + '/' + two(d.getMonth() + 1); };
  U.time = t => { const d = new Date(t); return two(d.getHours()) + ':' + two(d.getMinutes()); };
  U.dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  U.dur = s => { if (!U.isNum(s)) return '–'; s = Math.round(s); const m = Math.floor(s / 60); return m + ':' + two(s % 60); };
  U.hex = (u8, max = 64) => Array.from(u8.slice(0, max), b => b.toString(16).padStart(2, '0')).join(' ') + (u8.length > max ? ' …' : '');
  /* UUID breve: 4 cifre se è un servizio Bluetooth standard a 16 bit, altrimenti le prime 8 */
  U.shortUuid = u => /^0000[0-9a-f]{4}-0000-1000-8000-00805f9b34fb$/i.test(u) ? u.slice(4, 8) : String(u).slice(0, 8);
  U.hexToU8 = h => { const s = h.replace(/[^0-9a-f]/gi, ''); const o = new Uint8Array(s.length >> 1); for (let i = 0; i < o.length; i++) o[i] = parseInt(s.substr(i * 2, 2), 16); return o; };

  /* ---------- statistica ---------- */
  const S = PL.S = {};
  S.sum = a => { let s = 0; for (const x of a) s += x; return s; };
  S.mean = a => a.length ? S.sum(a) / a.length : NaN;
  S.sd = a => { if (a.length < 2) return NaN; const m = S.mean(a); let s = 0; for (const x of a) s += (x - m) * (x - m); return Math.sqrt(s / (a.length - 1)); };
  S.cv = a => { const m = S.mean(a); return a.length > 1 && m ? S.sd(a) / m : NaN; };
  S.median = a => { if (!a.length) return NaN; const b = [...a].sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };
  /* quartili per le scatole: interpolazione lineare tra i valori ordinati */
  /* quantile (p·(n + 1)-esimo valore): su pochi dati non stringe la fascia come fa quello dei fogli di calcolo */
  S.q = (v, p) => { const a = [...v].sort((x, y) => x - y), i = U.clamp(p * (a.length + 1) - 1, 0, a.length - 1), k = Math.floor(i); return a[k] + (a[Math.min(a.length - 1, k + 1)] - a[k]) * (i - k); };
  /* quantile della t di Student, p > 0,5, anche con gradi di libertà non interi: x = √v·tan θ, la densità diventa cos^(v−1) θ e si integra con Simpson */
  const TQ = new Map();
  S.tq = (p, v) => {
    const key = p + '|' + v.toFixed(2); if (TQ.has(key)) return TQ.get(key); const f = z => { const h = z / 200; let s = 0; for (let i = 0; i <= 200; i++) s += Math.max(0, Math.cos(i * h)) ** (v - 1) * (i === 0 || i === 200 ? 1 : i % 2 ? 4 : 2); return s * h; }, tot = 2 * f(Math.PI / 2);
    let a = 0, b = Math.PI / 2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(m) / tot < p - 0.5) a = m; else b = m; } const t = Math.sqrt(v) * Math.tan((a + b) / 2); TQ.set(key, t); return t;
  };
  /* chi quadrato al 2,5 e al 97,5% (Wilson e Hilferty): intervallo di una deviazione standard */
  S.chi95 = v => [-1.959964, 1.959964].map(z => { const a = 2 / (9 * v); return v * (1 - a + z * Math.sqrt(a)) ** 3; });
  S.box = v => { const a = [...v].sort((x, y) => x - y), q = p => { const i = (a.length - 1) * p, k = Math.floor(i); return a[k] + (a[Math.min(a.length - 1, k + 1)] - a[k]) * (i - k); }; return { n: a.length, min: a[0], q1: q(0.25), med: q(0.5), q3: q(0.75), max: a[a.length - 1] }; };
  /* con un ciclo: Math.max(...a) si rompe sugli elenchi molto lunghi */
  S.max = a => { if (!a.length) return NaN; let m = -Infinity; for (const x of a) if (x > m) m = x; return m; };
  S.min = a => { if (!a.length) return NaN; let m = Infinity; for (const x of a) if (x < m) m = x; return m; };
  S.argmax = (a, i0 = 0, i1 = a.length - 1) => { let k = i0; for (let i = i0; i <= i1; i++) if (a[i] > a[k]) k = i; return k; };
  /* t di Student bilaterale al 95% (interpolazione su tabella) */
  const T95 = [[1, 12.706], [2, 4.303], [3, 3.182], [4, 2.776], [5, 2.571], [6, 2.447], [7, 2.365], [8, 2.306], [9, 2.262], [10, 2.228], [12, 2.179], [15, 2.131], [20, 2.086], [25, 2.06], [30, 2.042], [40, 2.021], [60, 2.0], [120, 1.98], [1e9, 1.96]];
  S.t95 = df => { if (df < 1) return NaN; for (let i = 1; i < T95.length; i++) if (df <= T95[i][0]) { const [d0, t0] = T95[i - 1], [d1, t1] = T95[i]; return t0 + (t1 - t0) * (df - d0) / (d1 - d0); } return 1.96; };
  /* regressione lineare y = a + b·x con R², SEE e banda di previsione */
  S.linfit = pts => {
    const n = pts.length; if (n < 2) return null;
    let xb = 0, yb = 0; for (const p of pts) { xb += p[0]; yb += p[1]; } xb /= n; yb /= n;
    let sxx = 0, sxy = 0, syy = 0;
    for (const p of pts) { const dx = p[0] - xb, dy = p[1] - yb; sxx += dx * dx; sxy += dx * dy; syy += dy * dy; }
    if (sxx === 0) return null;
    const b = sxy / sxx, a = yb - b * xb;
    let sse = 0; for (const p of pts) { const e = p[1] - a - b * p[0]; sse += e * e; }
    const r2 = syy > 0 ? 1 - sse / syy : 1;
    const see = n > 2 ? Math.sqrt(sse / (n - 2)) : NaN;
    const fit = { a, b, n, r2, see, xb, sxx, r: Math.sign(b) * Math.sqrt(Math.max(0, r2)) };
    fit.at = x => a + b * x;
    fit.inv = y => (y - a) / b;
    fit.band = x => { if (!(n > 2)) return null; const h = S.t95(n - 2) * see * Math.sqrt(1 + 1 / n + (x - xb) ** 2 / sxx); return [fit.at(x) - h, fit.at(x) + h]; };
    return fit;
  };

  /* ---------- filtri ---------- */
  const F = PL.F = {};
  /* Butterworth passa-basso del 2° ordine (trasformata bilineare con pre-warping) */
  F.butter2 = (fc, fs = FS) => {
    const K = Math.tan(Math.PI * Math.min(fc, fs * 0.45) / fs), K2 = K * K, q = Math.SQRT2;
    const nrm = 1 / (1 + q * K + K2);
    const b0 = K2 * nrm;
    return { b0, b1: 2 * b0, b2: b0, a1: 2 * (K2 - 1) * nrm, a2: (1 - q * K + K2) * nrm };
  };
  const pass = (x, c) => {
    const y = new Float64Array(x.length);
    let x1 = x[0], x2 = x[0], y1 = x[0], y2 = x[0];
    for (let i = 0; i < x.length; i++) {
      const xi = x[i], yi = c.b0 * xi + c.b1 * x1 + c.b2 * x2 - c.a1 * y1 - c.a2 * y2;
      y[i] = yi; x2 = x1; x1 = xi; y2 = y1; y1 = yi;
    }
    return y;
  };
  /* filtro a fase zero (avanti e indietro) con estensione speculare dei bordi */
  F.filtfilt = (x, fc, fs = FS) => {
    const n = x.length; if (n < 4) return Float64Array.from(x);
    const c = F.butter2(fc, fs), p = Math.min(n - 1, 24);
    const ext = new Float64Array(n + 2 * p);
    for (let i = 0; i < p; i++) ext[i] = 2 * x[0] - x[p - i];
    for (let i = 0; i < n; i++) ext[p + i] = x[i];
    for (let i = 0; i < p; i++) ext[p + n + i] = 2 * x[n - 1] - x[n - 2 - i];
    let y = pass(ext, c); y.reverse(); y = pass(y, c); y.reverse();
    return y.slice(p, p + n);
  };
  /* derivata centrale */
  F.diff = (x, dt = DT) => {
    const n = x.length, d = new Float64Array(n);
    if (n < 2) return d;
    d[0] = (x[1] - x[0]) / dt; d[n - 1] = (x[n - 1] - x[n - 2]) / dt;
    for (let i = 1; i < n - 1; i++) d[i] = (x[i + 1] - x[i - 1]) / (2 * dt);
    return d;
  };
  /* filtro di Hampel: sostituisce i valori anomali con la mediana locale */
  F.hampel = (x, k = 3, nsig = 3, floor = 0) => {
    const n = x.length, y = Float64Array.from(x), w = [];
    for (let i = 0; i < n; i++) {
      w.length = 0;
      for (let j = Math.max(0, i - k); j <= Math.min(n - 1, i + k); j++) w.push(x[j]);
      const m = S.median(w), d = Math.abs(x[i] - m);
      if (d > floor && d > nsig * 1.4826 * S.median(w.map(v => Math.abs(v - m)))) y[i] = m;
    }
    return y;
  };
  F.median3 = x => {
    const n = x.length, y = Float64Array.from(x);
    for (let i = 1; i < n - 1; i++) { const a = x[i - 1], b = x[i], c = x[i + 1]; y[i] = Math.max(Math.min(a, b), Math.min(Math.max(a, b), c)); }
    return y;
  };
})(typeof window !== 'undefined' ? window : globalThis);
