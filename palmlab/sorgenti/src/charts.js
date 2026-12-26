/* PalmLab · grafici SVG e canvas fatti a mano: assi sobri, segni sottili, cursore con valori, tabella gemella. */
(function (G) {
  'use strict';
  const PL = G.PL, { U, S } = PL;
  const C = PL.C = {};
  /* colori, carattere e larghezze dei testi si leggono una volta: chiederli al browser a ogni disegno lo costringe a ricalcolare la pagina */
  const cssC = new Map(), twC = new Map();
  const css = k => { let v = cssC.get(k); if (v === undefined) cssC.set(k, v = getComputedStyle(document.documentElement).getPropertyValue(k).trim()); return v; };
  C.css = css;
  const FONT = () => css('--disp') || 'sans-serif';
  let mctx = null;
  const tw = C.tw = (s, px, wt = 500) => {
    const k = px + '|' + wt + '|' + s; let w = twC.get(k); if (w !== undefined) return w;
    if (!mctx) mctx = document.createElement('canvas').getContext('2d');
    mctx.font = `${wt} ${px}px ${FONT()}`; w = mctx.measureText(String(s)).width;
    if (twC.size > 3000) twC.clear(); twC.set(k, w); return w;
  };

  /* tacche "tonde"; whole: solo numeri interi (conteggi) */
  C.ticks = (min, max, n = 5, whole) => {
    if (!(isFinite(min) && isFinite(max))) { min = 0; max = 1; }
    if (min === max) { const d = Math.abs(min) * 0.1 || 1; min -= d; max += d; }
    const span = max - min, s0 = Math.max(span / n, whole ? 1 : 0), mag = Math.pow(10, Math.floor(Math.log10(s0))), r = s0 / mag;
    const step = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag;
    const lo = Math.floor(min / step + 1e-9) * step, hi = Math.ceil(max / step - 1e-9) * step;
    const t = []; for (let v = lo; v <= hi + step * 1e-6; v += step) t.push(+v.toFixed(12));
    return { lo, hi, step, t };
  };
  const dec = step => Math.max(0, Math.min(3, -Math.floor(Math.log10(step) + 1e-9)));
  /* asse dei giorni: tacche a mezzanotte, a passi di giorni o di mesi interi */
  const MES = C.MES = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
  C.days = (a, b, n) => {
    const t = [], span = (b - a) / 864e5, st = [1, 2, 3, 7, 14].find(s => span / s <= n), e = new Date(b);
    if (st) { for (let x = new Date(e.getFullYear(), e.getMonth(), e.getDate()); +x >= a; x = new Date(x.getFullYear(), x.getMonth(), x.getDate() - st)) t.unshift(+x); return { t, fmt: U.dateShort }; }
    const m = [1, 2, 3, 6, 12, 24].find(s => span / 30.44 / s <= n) || 24, s = new Date(a);
    for (let y = s.getFullYear(), k = m < 12 ? Math.floor(s.getMonth() / m) * m : 0; ; k += m) { const x = +new Date(y, k, 1); if (x > b) break; if (x >= a) t.push(x); }
    return { t, fmt: v => { const d = new Date(v), q = d.getMonth(); return MES[q] + (q === 0 || v === t[0] || m >= 12 ? ' ' + U.two(d.getFullYear() % 100) : ''); } };
  };

  /* tooltip unico */
  let tt = null;
  C.tip = (rows, x, y) => {
    if (!tt) { tt = document.createElement('div'); tt.className = 'tt'; tt.setAttribute('role', 'tooltip'); document.body.appendChild(tt); }
    if (!rows) { tt.hidden = true; return; }
    tt.replaceChildren();
    for (const r of rows) {
      const d = document.createElement('div'); d.className = 'tt-r';
      if (r.c) { const k = document.createElement('i'); k.style.background = r.c; if (r.hollow) k.className = 'h'; d.appendChild(k); }
      const v = document.createElement('b'); v.textContent = r.v; d.appendChild(v);
      if (r.l) { const l = document.createElement('span'); l.textContent = r.l; d.appendChild(l); }
      tt.appendChild(d);
    }
    tt.hidden = false;
    /* se la pagina è ingrandita con lo zoom dei CSS, le coordinate del tocco e quelle del riquadro hanno unità diverse */
    const bw = tt.offsetWidth, bh = tt.offsetHeight, z = tt.getBoundingClientRect().width / bw || 1, W = innerWidth / z, H = innerHeight / z; x /= z; y /= z;
    let px = x + 14, py = y - bh - 12; if (px + bw > W - 8) px = x - bw - 14; if (px < 8) px = 8; if (py < 8) py = y + 16; if (py + bh > H - 8) py = H - bh - 8;
    tt.style.transform = `translate(${Math.round(px)}px,${Math.round(py)}px)`;
  };
  /* il riquadro si chiude scorrendo o toccando altrove. Con il dito resta 4 secondi dopo averlo alzato: prima lo copre la mano */
  let tipT = 0, tipOff = null;
  /* punto toccato, nelle unità del disegno */
  const at = (svg, ev) => { const b = svg.getBoundingClientRect(), z = b.width / svg.width.baseVal.value || 1; return [(ev.clientX - b.left) / z, (ev.clientY - b.top) / z]; };
  const hideTip = () => { clearTimeout(tipT); if (tipOff) tipOff(); tipOff = null; C.tip(null); };
  const onLeave = (hit, off) => hit.addEventListener('pointerleave', e => { clearTimeout(tipT); if (tipOff && tipOff !== off) tipOff(); tipOff = off || null; if (e.pointerType === 'touch') tipT = setTimeout(hideTip, 4000); else hideTip(); });
  document.addEventListener('scroll', hideTip, { passive: true, capture: true });
  document.addEventListener('pointerdown', hideTip, true);

  /* montaggio con ridisegno al cambio di larghezza. La larghezza di ogni riquadro si ricorda tra un disegno e l'altro (misurarla subito
     dopo aver scritto l'HTML costerebbe un'impaginazione intera); se non è più quella, l'osservatore ridisegna prima che si veda. */
  const wC = new Map(); let page = 0, one = null; addEventListener('resize', () => { wC.clear(); page = 0; one = null; });
  /* un riquadro mai visto, su una colonna sola, è largo quanto la pagina: lo si sa già, e se non è così l'osservatore corregge prima che si veda */
  const guess = () => { if (one == null) one = matchMedia('(max-width:759px)').matches; if (one && !page) { const m = document.getElementById('main'), c = m && getComputedStyle(m); page = m ? Math.round(m.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)) : 0; } return one ? page : 0; };
  C.width = el => el.id && wC.get(el.id) || guess() || el.clientWidth;
  const RO = new ResizeObserver(es => {
    for (const e of es) {
      const el = e.target, w = Math.round(e.contentRect.width);
      if (!el.isConnected) { RO.unobserve(el); continue; }
      if (w && el._plDraw && Math.abs(el._plW - w) > 1) { el._plW = w; if (el.id) wC.set(el.id, w); el._plDraw(); }
    }
  });
  const mount = (el, draw) => {
    let w = el.id && wC.get(el.id); if (!w) { w = guess() || el.clientWidth; if (w && el.id) wC.set(el.id, w); }
    el._plDraw = draw; el._plW = w; if (!el._plObs) { el._plObs = 1; RO.observe(el); } draw();
  };
  /* dopo un cambio di tema o di carattere */
  C.redrawAll = () => { cssC.clear(); twC.clear(); document.querySelectorAll('.chart').forEach(el => el._plDraw && el._plDraw()); };

  const esc = U.esc;
  const pathOf = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');

  /* ---------- grafico XY: linee, punti, bande, riferimenti ---------- */
  C.xy = (el, spec) => mount(el, () => drawXY(el, spec));
  function drawXY(el, sp) {
    const W = Math.max(230, el._plW), H = sp.h || 240;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const eat = (x, y) => { if (isFinite(x)) { if (x < x0) x0 = x; if (x > x1) x1 = x; } if (isFinite(y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; } };
    for (const s of sp.series) { if (s.band) for (const b of s.band) { eat(b[0], b[1]); eat(b[0], b[2]); } else for (const p of s.pts || []) eat(p[0], p[1]); }
    for (const r of sp.refs || []) eat(r.x == null ? NaN : r.x, r.y == null ? NaN : r.y);
    const xd = sp.x || {}, yd = sp.y || {}, a0 = xd.min != null ? xd.min : x0, a1 = xd.max != null ? xd.max : x1; let nx = xd.n || Math.max(3, xd.time ? Math.floor((W - 60) / 60) : Math.round((W - 60) / 52)), X = C.ticks(a0, a1, nx, xd.whole);
    if (!xd.time && !xd.n && !xd.ticks) for (const fit = () => Math.max(...X.t.map(v => tw((xd.fmt || (q => U.n(q, dec(X.step))))(v), 14))) + 12 <= (W - 70) * X.step / (a1 - a0 || 1); nx > 3 && !fit();) X = C.ticks(a0, a1, --nx, xd.whole);
    const Y = C.ticks(yd.min != null ? yd.min : y0, yd.max != null ? yd.max : y1, yd.n || 4, yd.whole);
    if (xd.min != null) X.lo = xd.min; if (xd.max != null) X.hi = xd.max;
    if (yd.min != null) Y.lo = yd.min; if (yd.max != null) Y.hi = yd.max;
    const days = xd.time && C.days(X.lo, X.hi, nx), fx = days ? days.fmt : xd.fmt || (v => U.n(v, dec(X.step))), fy = yd.fmt || (v => U.n(v, dec(Y.step))), fxT = days ? U.date : fx;
    const FS = 14;
    const ml = Math.max(sp.ml || 0, Math.ceil(Math.max(...Y.t.map(v => tw(fy(v), FS)))) + 10);
    const refLab = (sp.refs || []).filter(r => r.y != null && r.label && !r.inside).map(r => tw(r.label, FS - 1));
    /* end: nome della linea scritto alla sua destra */
    const ends = sp.series.filter(s => s.end && s.pts.length);
    const mr = 10 + (refLab.length ? Math.min(150, Math.max(...refLab)) + 6 : 0) + (sp.mr || 0) + (ends.length ? Math.ceil(Math.max(...ends.map(s => tw(s.end, 16, 600)))) + 4 : 0);
    const mt = sp.mt || (yd.unit ? 30 : 14), mb = xd.label ? 44 : 28;
    const pw = W - ml - mr, ph = H - mt - mb;
    /* x.cut: pause lunghe, [da, a, scritta]: ogni tratto vuoto si stringe a CW px e i punti si prendono tutto lo spazio */
    const CW = 26, cuts = (xd.cut || []).filter(c => c[0] > X.lo && c[1] < X.hi), kx = (pw - CW * cuts.length) / (X.hi - X.lo - S.sum(cuts.map(c => c[1] - c[0])) || 1);
    const sx = v => { let x = ml, t = X.lo; for (const [a, b] of cuts) { if (v <= a) break; x += (a - t) * kx; if (v < b) return x + (v - a) / (b - a) * CW; x += CW; t = b; } return x + (v - t) * kx; };
    const sy = v => mt + ph - (v - Y.lo) / (Y.hi - Y.lo || 1) * ph;
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sp.aria || '')}">`;
    for (const v of Y.t) { if (v < Y.lo - 1e-9 || v > Y.hi + 1e-9) continue; const y = sy(v).toFixed(1); o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="tick" x="${ml - 8}" y="${+y + 5}" text-anchor="end">${esc(fy(v))}</text>`; }
    const xt = days ? days.t : xd.ticks || X.t;
    const tickX = (x, s) => { o += `<text class="tick" x="${x.toFixed(1)}" y="${H - mb + 20}" text-anchor="middle">${esc(s)}</text>`; };
    if (cuts.length && days) {
      /* date tratto per tratto: un tratto corto ha una data sola, gli altri le loro; poi si tolgono quelle che si toccherebbero */
      const seg = []; let a = X.lo, end = -1e9; for (const c of cuts) { seg.push([a, c[0]]); a = c[1]; } seg.push([a, X.hi]);
      for (const [p, z] of seg) { const w = (z - p) * kx, q = z - p < 14 * 864e5 || w < 44 ? { t: [(p + z) / 2], fmt: U.dateShort } : C.days(p, z, Math.max(1, Math.floor(w / 60))); for (const v of q.t) { const s = q.fmt(v), h = tw(s, FS) / 2, x = U.clamp(sx(v), h, W - h); if (x - h < end + 8) continue; tickX(x, s); end = x + h; } }
    } else for (const v of xt) if (v >= X.lo - 1e-9 && v <= X.hi + 1e-9) { const s = fx(v), h = tw(String(s), FS) / 2; tickX(U.clamp(sx(v), h, W - h), s); }
    o += `<line class="axis" x1="${ml}" x2="${W - mr}" y1="${mt + ph}" y2="${mt + ph}"/>`;
    if (xd.label) o += `<text class="alab" x="${ml + pw / 2}" y="${H - 6}" text-anchor="middle">${esc(xd.label)}</text>`;
    if (yd.unit) o += `<text class="alab" x="0" y="11">${esc(yd.unit)}</text>`;
    o += `<g clip-path="none">`;
    for (const s of sp.series) if (s.band) {
      const up = s.band.map(b => [sx(b[0]), sy(b[2])]), dn = s.band.map(b => [sx(b[0]), sy(b[1])]).reverse();
      o += `<path d="${pathOf(up.concat(dn))}Z" fill="${s.color}" fill-opacity="${s.op || 0.12}" stroke="none"/>`;
    }
    for (const r of sp.zones || []) { const y1 = sy(Math.min(r.hi, Y.hi)), y0 = sy(Math.max(r.lo, Y.lo)); o += `<rect x="${ml}" y="${y1}" width="${pw}" height="${Math.max(0, y0 - y1)}" fill="${r.color}" fill-opacity="${r.op || 0.1}"/>`; }
    for (const r of sp.refs || []) {
      if (r.y != null && r.y >= Y.lo && r.y <= Y.hi) { const y = sy(r.y); o += `<line class="ref" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/>`; if (r.label) o += r.inside === 'l' ? `<text class="rlab" x="${ml + 4}" y="${y - 6}">${esc(r.label)}</text>` : r.inside ? `<text class="rlab" x="${W - mr}" y="${y - 6}" text-anchor="end">${esc(r.label)}</text>` : `<text class="rlab" x="${W - mr + 6}" y="${y + 5}">${esc(r.label)}</text>`; }
      if (r.x != null && r.x >= X.lo && r.x <= X.hi) { const x = sx(r.x); o += `<line class="ref" x1="${x}" x2="${x}" y1="${mt}" y2="${mt + ph}"/>`; if (r.label) o += `<text class="rlab" x="${x + 6}" y="${mt + 12}">${esc(r.label)}</text>`; }
    }
    for (const s of sp.series) {
      if (s.band) continue;
      const src = (s.pts || []).filter(p => isFinite(p[0]) && isFinite(p[1])), pts = src.map(p => [sx(p[0]), sy(p[1])]);
      if (s.type === 'line' && pts.length > 1) o += `<path d="${pathOf(pts)}" fill="none" stroke="${s.color}" stroke-width="${s.w || 2}" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}${s.op ? ` stroke-opacity="${s.op}"` : ''}/>`;
      /* con tanti punti i segni si rimpiccioliscono; oltre uno ogni 3 px resta solo la linea */
      const gap = s.marks && pts.length > 1 ? (pts[pts.length - 1][0] - pts[0][0]) / (pts.length - 1) : 99, r = s.marks ? Math.min(s.r || 4.5, gap * 0.42) : s.r || 4.5;
      /* centinaia di punti: un tracciato solo, un poco trasparente, così si vede dove si addensano e la pagina resta leggera */
      if (s.type === 'dots' && pts.length > 150 && !src.some(p => p[2] && p[2].off)) o += `<path d="${pts.map(p => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`).join('')}" fill="none" stroke="${s.color}" stroke-width="${(2 * r).toFixed(1)}" stroke-linecap="round" stroke-opacity=".7"/>`;
      else if (s.type === 'dots' || (s.marks && gap >= 3)) pts.forEach((p, i) => { const hol = src[i][2] && src[i][2].off; o += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${hol ? 'var(--bg)' : s.color}" stroke="${hol ? s.color : 'var(--bg)'}" stroke-width="${r < 3 ? 1 : 2}"/>`; });
    }
    for (const [a, b, s] of cuts) { const x = sx(a), y = mt + ph / 2, t = [s, (s || '').split(' ').slice(0, 2).join(' ')].find(q => q && tw(q, FS) < ph - 8) || ''; o += `<rect x="${x.toFixed(1)}" y="${mt}" width="${CW}" height="${ph}" fill="var(--fill)"/><text class="tick" transform="translate(${(x + CW / 2 + 5).toFixed(1)} ${y.toFixed(1)}) rotate(-90)" text-anchor="middle">${esc(t)}</text>`; }
    /* etichette: ognuna prova la posizione preferita e quelle vicine, e prende la prima che non copre punti, altre etichette o il bordo.
       tries: [x, base del testo, allineamento, da dove far partire un filo se è lontana] */
    const pin = [], box = yd.unit ? [[0, 0, tw(yd.unit, FS - 1) + 6, 13]] : [], fin = p => isFinite(p[0]) && isFinite(p[1]);
    for (const s of sp.series) if (!s.band && s.color !== 'none' && (s.type === 'dots' || s.marks)) for (const p of s.pts || []) if (fin(p)) pin.push([sx(p[0]), sy(p[1]), s.r || 4.5]);
    for (const a of sp.notes || []) if (isFinite(a.x) && isFinite(a.y)) pin.push([sx(a.x), sy(a.y), 6]);
    for (const r of sp.refs || []) if (r.y != null && r.label && r.inside) { const w = tw(r.label, FS - 1), y = sy(r.y) - 6, x = r.inside === 'l' ? ml + 4 : W - mr - w; box.push([x, y - 11, x + w, y + 1]); }
    /* opt: se nessuna posizione è pulita l'etichetta non si scrive */
    const write = (cls, txt, tries, opt) => {
      const w = tw(txt, 16, 600); let best = null;
      tries.forEach(([x, y, an, from], i) => {
        if (an === 'middle') x = Math.max(ml + w / 2 + 3, Math.min(W - w / 2, x)); const x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x, b = [x0, y - 12, x0 + w, y + (opt ? 4 : 1)]; let c = i * 0.15;
        if (b[0] < ml - 2) c += 6; if (b[2] > W) c += 8; if (b[1] < 0) c += 8; if (b[3] > mt + ph) c += 5;
        for (const [px, py, r] of pin) if (px + r > b[0] && px - r < b[2] && py + r > b[1] && py - r < b[3]) c++;
        for (const q of box) if (q[2] > b[0] && q[0] < b[2] && q[3] > b[1] && q[1] < b[3]) c += 4;
        if (!best || c < best.c) best = { c, x, y, an, b, from };
      });
      if (opt && best.c >= 1) return false; box.push(best.b); if (best.from) o += `<line class="lead" x1="${best.from[0].toFixed(1)}" y1="${best.from[1].toFixed(1)}" x2="${best.from[0].toFixed(1)}" y2="${(best.y < best.from[1] ? best.y + 4 : best.y - 14).toFixed(1)}"/>`;
      o += `<text class="${cls}" x="${best.x.toFixed(1)}" y="${best.y.toFixed(1)}"${best.an === 'start' ? '' : ` text-anchor="${best.an}"`}>${esc(txt)}</text>`; return true;
    };
    /* lab: valore scritto sopra i punti (a destra, se side lo dice), dopo tutte le linee così nessuna lo copre */
    for (const s of sp.series) if (s.lab) for (const p of s.pts) {
      const t = s.lab(p), r = s.r || 4.5; if (!t || !fin(p)) continue; const x = sx(p[0]), y = sy(p[1]), up = [x, y - r - 6, 'middle'], rt = [x + r + 5, y - 3, 'start'];
      write('blab', t, (s.side && s.side(p) ? [rt, up] : [up]).concat([[x, y + r + 16, 'middle'], [x + r + 3, y - r - 4, 'start'], [x - r - 3, y - r - 4, 'end'], [x - r - 5, y + 5, 'end'], [x + r + 5, y + 5, 'start'], [x, y - r - 20, 'middle'], [x, y + r + 30, 'middle']]));
    }
    if (ends.length) {
      const e = ends.map(s => ({ s, y: sy(s.pts[s.pts.length - 1][1]) })).sort((a, b) => a.y - b.y), gap = 17;
      for (let k = 0, mv = true; k < 60 && mv; k++) { mv = false; for (let i = 1; i < e.length; i++) { const d = gap - (e[i].y - e[i - 1].y); if (d > 0.4) { e[i - 1].y -= d / 2; e[i].y += d / 2; mv = true; } } const up = mt + 4 - e[0].y, dn = e[e.length - 1].y - (mt + ph); if (up > 0.4) { e[0].y += up; mv = true; } else if (dn > 0.4) { e[e.length - 1].y -= dn; mv = true; } }
      for (const q of e) o += `<text class="note" x="${W - mr + 6}" y="${(q.y + 5).toFixed(1)}">${esc(q.s.end)}</text>`;
    }
    for (const a of sp.notes || []) {
      if (!isFinite(a.x) || !isFinite(a.y)) continue;
      const x = sx(a.x), y = sy(a.y), right = x > ml + pw * 0.62, sg = right ? -1 : 1, an = right ? 'end' : 'start', na = right ? 'start' : 'end';
      const dn = [[x + sg * 10, y + 26, an], [x - sg * 10, y + 26, na]], up = [[x + sg * 10, y - 12, an], [x - sg * 10, y - 12, na]], far = k => [x, y + k, 'middle', [x, y + (k > 0 ? 7 : -7)]];
      if (write('note', a.text, (a.at ? [[x + a.at[0], y + a.at[1], a.at[2]]] : []).concat(a.below !== false && y + 30 < mt + ph ? dn.concat(up) : up.concat(dn), [-28, -42, -58, 44, 60, 78].map(far)), a.opt)) o += `<circle cx="${x}" cy="${y}" r="6" fill="${a.color || 'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/>`;
    }
    o += `</g><line class="xh" x1="0" x2="0" y1="${mt}" y2="${mt + ph}" visibility="hidden"/><rect class="hit" x="${ml}" y="${mt}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
    if (sp.legend && sp.legend.length) o = `<div class="lg">${sp.legend.map(l => `<span><i class="${l.type === 'line' ? 'ln' : l.type === 'dash' ? 'ln da' : l.type === 'dot' ? (l.hollow ? 'c o' : 'c') : l.hollow ? 'h' : ''}" style="--c:${l.color}"></i>${esc(l.name)}</span>`).join('')}</div>` + o;
    el.innerHTML = o;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit'), xh = svg.querySelector('.xh');
    const ser = sp.series.filter(s => !s.band && s.pts && s.pts.length && s.name);
    const move = (ev) => {
      const [mx, my] = at(svg, ev);
      if (sp.hover === 'pt') {
        let best = null, bd = 1e9;
        for (const s of ser) for (const p of s.pts) { if (!isFinite(p[1])) continue; const d = Math.hypot(sx(p[0]) - mx, sy(p[1]) - my); if (d < bd) { bd = d; best = { s, p }; } }
        if (best && bd < 40) { xh.setAttribute('visibility', 'hidden'); C.tip(sp.tip ? sp.tip(best.p, best.s) : [{ v: fy(best.p[1]), l: best.s.name, c: best.s.color }], ev.clientX, ev.clientY); }
        else C.tip(null);
        return;
      }
      let nx = null, nd = 1e18;
      for (const s of ser) for (const p of s.pts) { const d = Math.abs(sx(p[0]) - mx); if (d < nd) { nd = d; nx = p[0]; } }
      if (nx == null) return;
      xh.setAttribute('x1', sx(nx)); xh.setAttribute('x2', sx(nx)); xh.setAttribute('visibility', 'visible');
      const rows = sp.tipX ? sp.tipX(nx) : ser.map(s => { const p = s.pts.find(q => q[0] === nx); return p && isFinite(p[1]) ? { v: fy(p[1]), l: s.name, c: s.color } : null; }).filter(Boolean);
      C.tip([{ v: fxT(nx), l: xd.unit || '' }].concat(rows), ev.clientX, ev.clientY);
    };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
    onLeave(hit, () => xh.setAttribute('visibility', 'hidden'));
  }

  /* ---------- barre verticali (le «strisce»): una per ripetizione, gruppi per serie ---------- */
  C.bars = (el, spec) => mount(el, () => drawBars(el, spec));
  function drawBars(el, sp) {
    const W = Math.max(230, el._plW), H = sp.h || 220;
    const groups = sp.groups.filter(g2 => g2.bars.length);
    let top = Math.max(sp.y && sp.y.max || 0, sp.band ? sp.band.hi : 0);
    for (const g2 of groups) for (const b of g2.bars) if (b.v > top && isFinite(b.v)) top = b.v;
    for (const r of sp.refs || []) if (r.y > top && isFinite(r.y)) top = r.y;
    top = top * 1.08 || 1;
    const Y = C.ticks(0, top, 4, sp.y && sp.y.whole); Y.lo = 0;
    const fy = (sp.y && sp.y.fmt) || (v => U.n(v, dec(Y.step)));
    const FS = 14, ml = Math.ceil(Math.max(...Y.t.map(v => tw(fy(v), FS)))) + 10;
    const refLab = (sp.refs || []).filter(r => r.label).map(r => tw(r.label, FS - 1));
    const mr = 10 + (refLab.length ? Math.min(150, Math.max(...refLab)) + 6 : 0);
    const mt = 22, mb = groups.length > 1 || sp.xlab ? 46 : 28;
    const pw = W - ml - mr, ph = H - mt - mb;
    const nb = groups.reduce((a, g2) => a + g2.bars.length, 0), gaps = Math.max(0, groups.length - 1);
    const unit = pw / Math.max(1, nb + gaps * 0.9);
    const bw = sp.wide ? unit * 0.94 : Math.max(1.5, Math.min(24, unit * 0.64)); /* wide: istogramma, barre accostate */
    const sy = v => mt + ph - (v - Y.lo) / (Y.hi - Y.lo) * ph;
    /* etichette sotto le barre: tutte se ci stanno, altrimenti una ogni tante */
    let lw = 0; if (sp.xlab !== false) for (const g2 of groups) g2.bars.forEach((b, i) => { lw = Math.max(lw, tw(b.x != null ? b.x : i + 1, 14)); });
    const every = Math.max(1, Math.ceil((lw + 5) / unit));
    /* nomi dei gruppi: interi se ci stanno, altrimenti in breve, altrimenti uno ogni tanti */
    const pitch = Math.min(...groups.map(q => (q.bars.length + 0.9) * unit)), wide = f => Math.max(0, ...groups.map(q => tw(f(q), 15))) + 7;
    const gname = [q => q.label, q => q.short || q.label, q => q.tiny || q.short || q.label], gn = gname.find(f => wide(f) <= pitch) || gname[2], gev = Math.max(1, Math.ceil(wide(gn) / pitch));
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sp.aria || '')}">`;
    for (const v of Y.t) { if (v > Y.hi + 1e-9) continue; const y = sy(v).toFixed(1); o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="tick" x="${ml - 8}" y="${+y + 5}" text-anchor="end">${esc(fy(v))}</text>`; }
    if (sp.band) { const y1 = sy(Math.min(sp.band.hi, Y.hi)), y0 = sy(sp.band.lo); o += `<rect x="${ml}" y="${y1}" width="${pw}" height="${Math.max(0, y0 - y1)}" fill="${sp.band.color || 'var(--acc)'}" fill-opacity=".1"/>`; if (sp.band.label) o += `<text class="rlab" x="${W - mr + 6}" y="${y1 + 12}">${esc(sp.band.label)}</text>`; }
    const marks = [], tops = [];
    let x = ml;
    groups.forEach((g2, gi) => {
      const gx0 = x;
      g2.bars.forEach((b, bi) => {
        const cx = x + unit / 2, y = isFinite(b.v) ? sy(Math.max(0, b.v)) : sy(0), h = sy(0) - y, x0 = cx - bw / 2, r = Math.min(4, bw / 2, h);
        const fill = b.fill || 'var(--ink)';
        if (h > 0.5) {
          const d = `M${x0.toFixed(1)} ${sy(0).toFixed(1)}V${(y + r).toFixed(1)}Q${x0.toFixed(1)} ${y.toFixed(1)} ${(x0 + r).toFixed(1)} ${y.toFixed(1)}H${(x0 + bw - r).toFixed(1)}Q${(x0 + bw).toFixed(1)} ${y.toFixed(1)} ${(x0 + bw).toFixed(1)} ${(y + r).toFixed(1)}V${sy(0).toFixed(1)}Z`;
          o += b.hollow ? `<path d="${d}" fill="var(--bg)" stroke="${fill}" stroke-width="2" stroke-dasharray="3 2"/>` : `<path d="${d}" fill="${fill}"/>`;
        }
        if (b.label) tops.push({ x: cx, y: y - 7, w: tw(b.label, 16, 600) + 4, t: b.label });
        if (sp.xlab !== false && bi % every === 0) o += `<text class="tick" x="${cx.toFixed(1)}" y="${mt + ph + 18}" text-anchor="middle">${esc(b.x != null ? b.x : bi + 1)}</text>`;
        marks.push({ x0: x, x1: x + unit, b, g: g2 });
        x += unit;
      });
      if ((groups.length > 1 || sp.glab) && gi % gev === 0) o += `<text class="glab" x="${((gx0 + x) / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(gn(g2))}</text>`;
      if (gi < groups.length - 1) { x += unit * 0.9; }
    });
    o += `<line class="axis" x1="${ml}" x2="${W - mr}" y1="${sy(0)}" y2="${sy(0)}"/>`;
    const refs = (sp.refs || []).filter(r => isFinite(r.y) && r.y <= Y.hi).map(r => ({ r, y: sy(r.y), ly: sy(r.y) + 5 })).sort((a, b) => a.y - b.y), labs = refs.filter(q => q.r.label);
    for (let k = 0, mv = true; k < 30 && mv; k++) { mv = false; for (let i = 1; i < labs.length; i++) { const d = 14 - (labs[i].ly - labs[i - 1].ly); if (d > 0.4) { labs[i - 1].ly -= d / 2; labs[i].ly += d / 2; mv = true; } } }
    for (const q of refs) o += `<line class="ref${q.r.cut ? ' cut' : ''}" x1="${ml}" x2="${W - mr}" y1="${q.y}" y2="${q.y}"/>` + (q.r.label ? `<text class="rlab${q.r.cut ? ' cut' : ''}" x="${W - mr + 6}" y="${q.ly.toFixed(1)}">${esc(q.r.label)}</text>` : '');
    /* i valori sopra le barre per ultimi: le linee di riferimento non li barrano. Due vicini, con barre strette e quasi alte uguali: quello della barra più alta sale di una riga e resta sopra la sua */
    for (let i = 1; i < tops.length; i++) { const a = tops[i - 1], b = tops[i], up = b.y < a.y ? b : a, lo = up === a ? b : a; if (b.x - a.x < (a.w + b.w) / 2 && lo.y - up.y < 16) up.y = Math.max(12, lo.y - 16); }
    o += tops.map(q => `<text class="blab" x="${q.x.toFixed(1)}" y="${q.y.toFixed(1)}" text-anchor="middle">${esc(q.t)}</text>`).join('') + `<rect class="hit" x="${ml}" y="${mt - 16}" width="${pw}" height="${ph + 16}" fill="transparent"/></svg>`;
    if (sp.legend && sp.legend.length) o = `<div class="lg">${sp.legend.map(l => `<span><i class="${l.hollow ? 'h' : ''}" style="--c:${l.color}"></i>${esc(l.name)}</span>`).join('')}</div>` + o;
    el.innerHTML = o;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit');
    const move = ev => {
      const [mx] = at(svg, ev);
      const m = marks.find(q => mx >= q.x0 && mx < q.x1);
      if (!m) { C.tip(null); return; }
      C.tip(m.b.tip || [{ v: fy(m.b.v) }], ev.clientX, ev.clientY);
      if (sp.onPick && ev.type === 'pointerdown') sp.onPick(m.b);
    };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  }

  /* ---------- barre orizzontali segmentate (tempi eccentrica / pausa / concentrica) ---------- */
  C.seg = (el, spec) => mount(el, () => {
    const W = Math.max(230, el._plW), rows = spec.rows, rh = 14, gap = 8;
    const tot = Math.max(...rows.map(r => r.parts.reduce((a, p) => a + (p.v || 0), 0)), 0.1);
    const X = C.ticks(0, tot, Math.max(3, Math.round(W / 120))); X.lo = 0;
    const ml = 34, mr = 12, mt = 4, pw = W - ml - mr, H = mt + rows.length * (rh + gap) + 26;
    const sx = v => ml + v / X.hi * pw;
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.aria || '')}">`;
    for (const v of X.t) { const x = sx(v); o += `<line class="grid" x1="${x}" x2="${x}" y1="${mt}" y2="${H - 24}"/><text class="tick" x="${x}" y="${H - 6}" text-anchor="middle">${U.n(v, dec(X.step))}</text>`; }
    const marks = [];
    rows.forEach((r, i) => {
      const y = mt + i * (rh + gap); let acc = 0;
      o += `<text class="tick" x="${ml - 8}" y="${y + rh - 2}" text-anchor="end">${esc(r.label)}</text>`;
      r.parts.forEach(p => { if (!(p.v > 0)) return; const x0 = sx(acc) + (acc ? 1 : 0), x1 = sx(acc + p.v) - 1; acc += p.v; if (x1 - x0 > 0.5) o += `<rect x="${x0.toFixed(1)}" y="${y}" width="${(x1 - x0).toFixed(1)}" height="${rh}" rx="2" fill="${p.color}"/>`; });
      marks.push({ y0: y - gap / 2, y1: y + rh + gap / 2, r });
    });
    o += `<rect class="hit" x="0" y="0" width="${W}" height="${H - 24}" fill="transparent"/></svg>`;
    if (spec.legend) o = `<div class="lg">${spec.legend.map(l => `<span><i style="--c:${l.color}"></i>${esc(l.name)}</span>`).join('')}</div>` + o;
    el.innerHTML = o;
    const svg = el.querySelector('svg');
    const hit = svg.querySelector('.hit'), move = ev => { const [, my] = at(svg, ev), m = marks.find(q => my >= q.y0 && my < q.y1); if (!m) return C.tip(null); C.tip([{ v: 'rip. ' + m.r.label, l: '' }].concat(m.r.parts.map(p => ({ v: U.n(p.v, 2) + ' s', l: p.name, c: p.color }))), ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* ---------- stime a confronto: un punto per metodo, linea = ± errore standard, valore scritto a destra ---------- */
  C.forest = (el, spec) => mount(el, () => {
    const rows = spec.rows.filter(r => isFinite(r.v)), W = Math.max(230, el._plW), rh = 30, FS = 16;
    const fmt = spec.fmt || (v => U.n(v, 1)), se = r => isFinite(r.se) ? r.se : 0, txt = r => fmt(r.v) + (se(r) ? ' ± ' + spec.fmtSe(r.se) : '');
    const a = Math.min(...rows.map(r => r.v - se(r))), b = Math.max(...rows.map(r => r.v + se(r))), pad = Math.max((b - a) * 0.06, b * 0.015);
    const ml = Math.ceil(Math.max(...rows.map(r => tw(r.label, FS)))) + 14, mr = Math.ceil(Math.max(...rows.map(r => tw(txt(r), FS)))) + 16;
    const mt = 2, H = mt + rows.length * rh + 24, pw = W - ml - mr, x0 = a - pad, x1 = b + pad;
    const X = C.ticks(x0, x1, Math.max(2, Math.round(pw / 64))), sx = v => ml + (v - x0) / (x1 - x0) * pw;
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + rows.map(r => r.label + ' ' + txt(r)).join(', '))}">`;
    for (const v of X.t) { if (v < x0 || v > x1) continue; const x = sx(v).toFixed(1); o += `<line class="grid" x1="${x}" x2="${x}" y1="${mt}" y2="${H - 22}"/><text class="tick" x="${x}" y="${H - 5}" text-anchor="middle">${esc(U.n(v, dec(X.step)))}</text>`; }
    const main = rows.find(r => r.main);
    if (main) o += `<line class="ref" x1="${sx(main.v).toFixed(1)}" x2="${sx(main.v).toFixed(1)}" y1="${mt}" y2="${H - 22}"/>`;
    rows.forEach((r, i) => {
      const y = mt + i * rh + rh / 2, col = r.main ? 'var(--acc)' : r.weak ? 'var(--ink3)' : 'var(--ink)';
      o += `<text class="${r.main ? 'blab' : 'flab'}" x="0" y="${y + 5}">${esc(r.label)}</text>`;
      if (se(r)) o += `<line x1="${sx(r.v - r.se).toFixed(1)}" x2="${sx(r.v + r.se).toFixed(1)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
      o += `<circle cx="${sx(r.v).toFixed(1)}" cy="${y}" r="${r.main ? 6.5 : 5}" fill="${col}" stroke="var(--bg)" stroke-width="2"/><text class="${r.main ? 'blab' : 'flab'}" x="${W}" y="${y + 5}" text-anchor="end">${esc(txt(r))}</text>`;
    });
    el.innerHTML = o + `<rect class="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit');
    const move = ev => { const k = Math.floor((at(svg, ev)[1] - mt) / rh), r = rows[k]; if (!r) return C.tip(null); C.tip([{ v: txt(r) + (spec.unit ? ' ' + spec.unit : ''), l: r.label }].concat(r.tip ? [{ v: r.tip }] : []), ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* ---------- scarti dal solito: un indicatore per riga, in deviazioni standard, con la fascia della norma ----------
     rows: { label, sub: valori a destra (short: in breve, se il nome non ci sta), z, txt: z scritto, color, tip }; k: ampiezza della fascia */
  C.dev = (el, spec) => mount(el, () => {
    const rows = spec.rows, W = Math.max(230, el._plW), rh = 58, lim = 3.2, k = spec.k || 1, H = rows.length * rh + 24;
    const mr = Math.ceil(Math.max(...rows.map(r => tw(r.txt, 19, 600)))) + 12, x0 = 9, x1 = W - mr - 9, sx = z => x0 + (U.clamp(z, -lim, lim) + lim) / (2 * lim) * (x1 - x0);
    const cut = (s, w) => { if (tw(s, 19, 600) <= w) return s; while (s.length > 3 && tw(s + '…', 19, 600) > w) s = s.slice(0, -1).trimEnd(); return s + '…'; };
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + rows.map(r => `${r.label} ${r.txt}`).join(', '))}">`;
    rows.forEach((r, i) => {
      const y = i * rh, m = y + 38, x = sx(r.z), sub = tw(r.label, 19, 600) + tw(r.sub, 16) + 14 <= W ? r.sub : r.short || r.sub;
      o += `<text class="dvl" x="0" y="${y + 18}">${esc(cut(r.label, W - tw(sub, 16) - 14))}</text><text class="flab" x="${W}" y="${y + 18}" text-anchor="end">${esc(sub)}</text>`;
      o += `<rect x="${sx(-k).toFixed(1)}" y="${m - 9}" width="${(sx(k) - sx(-k)).toFixed(1)}" height="18" fill="var(--acc)" fill-opacity=".16"/><line class="axis" x1="0" x2="${x1 + 9}" y1="${m}" y2="${m}"/><line x1="${sx(0).toFixed(1)}" x2="${sx(0).toFixed(1)}" y1="${m - 9}" y2="${m + 9}" stroke="var(--ink2)" stroke-width="1.5"/>`;
      o += `<line x1="${sx(0).toFixed(1)}" x2="${x.toFixed(1)}" y1="${m}" y2="${m}" stroke="${r.color}" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${m}" r="7.5" fill="${r.color}" stroke="var(--bg)" stroke-width="2"/><text class="dvl" x="${W}" y="${m + 7}" text-anchor="end">${esc(r.txt)}</text>`;
    });
    const ty = H - 6; for (const [z, t] of [[-2, '−2'], [0, 'solito'], [2, '+2']]) o += `<text class="tick" x="${sx(z).toFixed(1)}" y="${ty}" text-anchor="middle">${t}</text>`;
    el.innerHTML = o + `<text class="tick" x="${W}" y="${ty}" text-anchor="end">DS</text><rect class="hit" x="0" y="0" width="${W}" height="${H - 20}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit');
    const move = ev => { const r = rows[Math.floor(at(svg, ev)[1] / rh)]; C.tip(r ? r.tip : null, ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* ---------- strisce allineate: più misure della stessa sequenza una sotto l'altra, stesso asse orizzontale, ognuna con la sua scala ----------
     rows: { name, unit, d: decimali, v: [valori], mean }; on: [entra nella media]; off: [escluso]; what: che cosa conta l'asse. A sinistra minimo e massimo veri */
  C.strips = (el, spec) => mount(el, () => {
    const W = Math.max(230, el._plW), rows = spec.rows, n = rows[0].v.length, on = spec.on || rows[0].v.map(() => true), off = spec.off || [], hd = 21, ph = 52, gap = 15, rh = hd + ph + gap, H = rows.length * rh + 14;
    const lim = rows.map(r => { const q = r.v.filter((v, i) => isFinite(v) && !off[i]); return q.length ? [Math.min(...q), Math.max(...q)] : [0, 1]; }), fv = (r, v) => U.n(v, r.d), has = v => typeof v === 'number' && isFinite(v), dom = rows.map((r, k) => has(r.ref) ? [Math.min(lim[k][0], r.ref), Math.max(lim[k][1], r.ref)] : lim[k]);
    const ml = Math.ceil(Math.max(...rows.flatMap((r, k) => lim[k].map(v => tw(fv(r, v), 14))))) + 12, mr = 10, pw = W - ml - mr, sx = i => ml + (n > 1 ? (i + 0.5) / n : 0.5) * pw;
    const every = Math.max(1, Math.ceil((tw(String(n), 14) + 8) / (pw / n)));
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + rows.map(r => r.name + ' ' + (isFinite(r.mean) ? 'media ' + fv(r, r.mean) : '')).join(', '))}">`;
    rows.forEach((r, k) => {
      const y0 = k * rh, top = y0 + hd, [a, b] = lim[k], [da, db] = dom[k], pad = Math.max((db - da) * 0.14, Math.abs(db) * 0.01, 1e-9), sy = v => U.clamp(top + ph - (v - da + pad) / (db - da + 2 * pad) * ph, top - 2, top + ph + 2);
      const ttl = r.name + (r.unit ? ', ' + r.unit : ''), mt = isFinite(r.mean) ? 'media ' + fv(r, r.mean) : '', us = has(r.ref) ? 'solito ' + fv(r, r.ref) : '', wt = tw(ttl, 16, 600), wm = tw(mt, 16, 600);
      o += `<text class="blab" x="0" y="${y0 + 14}">${esc(ttl)}</text>${mt && wt + wm + 14 < W ? `<text class="blab" x="${W - mr}" y="${y0 + 14}" text-anchor="end">${esc(mt)}</text>` : ''}${us && wt + wm + tw(us, 14) + 34 < W ? `<text class="tick" x="${(W - mr - wm - 10).toFixed(1)}" y="${y0 + 14}" text-anchor="end">${esc(us)}</text>` : ''}`;
      o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${top + ph}" y2="${top + ph}"/>`; if (us) o += `<line class="ref" x1="${ml}" x2="${W - mr}" y1="${sy(r.ref).toFixed(1)}" y2="${sy(r.ref).toFixed(1)}"/>`;
      /* minimo e massimo: se la serie occupa poco spazio le due scritte si allontanano quanto basta */
      if (b > a) { let ya = sy(a), yb = sy(b); if (ya - yb < 16) { const m = U.clamp((ya + yb) / 2, top + 12, top + ph - 4); ya = m + 8; yb = m - 8; } for (const [v, y] of [[a, ya], [b, yb]]) o += `<text class="tick" x="${ml - 8}" y="${(y + 5).toFixed(1)}" text-anchor="end">${esc(fv(r, v))}</text>`; } else o += `<text class="tick" x="${ml - 8}" y="${(sy(a) + 5).toFixed(1)}" text-anchor="end">${esc(fv(r, a))}</text>`;
      const p = r.v.map((v, i) => isFinite(v) ? [sx(i), sy(v), i] : null).filter(Boolean), ln = p.filter(q => !off[q[2]]);
      if (ln.length > 1) o += `<path d="${pathOf(ln)}" fill="none" stroke="var(--ink3)" stroke-width="1.5" stroke-linejoin="round"/>`;
      const w = p.filter(q => on[q[2]] && !off[q[2]]); if (isFinite(r.mean) && w.length > 1) o += `<line x1="${(w[0][0] - 6).toFixed(1)}" x2="${(w[w.length - 1][0] + 6).toFixed(1)}" y1="${sy(r.mean).toFixed(1)}" y2="${sy(r.mean).toFixed(1)}" stroke="var(--acc)" stroke-width="2.5" stroke-linecap="round"/>`;
      for (const [x, y, i] of p) o += off[i] ? `<path d="M${(x - 4).toFixed(1)} ${(y - 4).toFixed(1)}l8 8m0 -8l-8 8" stroke="var(--ink3)" stroke-width="2" fill="none"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 40 ? 2.6 : n > 24 ? 3.3 : 4.4}" fill="${on[i] ? 'var(--ink)' : 'var(--bg)'}" stroke="${on[i] ? 'var(--bg)' : 'var(--ink3)'}" stroke-width="2"/>`;
    });
    for (let i = 0; i < n; i++) if (i % every === 0) o += `<text class="tick" x="${sx(i).toFixed(1)}" y="${H - 2}" text-anchor="middle">${i + 1}</text>`;
    el.innerHTML = o + `<line class="xh" y1="${hd}" y2="${H - 16}" x1="0" x2="0" visibility="hidden"/><rect class="hit" x="${ml}" y="0" width="${pw}" height="${H}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit'), xh = svg.querySelector('.xh');
    const move = ev => { const i = U.clamp(Math.floor((at(svg, ev)[0] - ml) / pw * n), 0, n - 1), x = sx(i); xh.setAttribute('x1', x); xh.setAttribute('x2', x); xh.setAttribute('visibility', 'visible'); C.tip([{ v: (spec.what || 'n.') + ' ' + (i + 1), l: off[i] ? 'escluso' : on[i] ? '' : 'fuori dalla media' }].concat(rows.filter(r => isFinite(r.v[i])).map(r => ({ v: fv(r, r.v[i]) + (r.unit ? ' ' + r.unit : ''), l: r.name }))), ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit, () => xh.setAttribute('visibility', 'hidden'));
  });

  /* ---------- scatole: come si distribuiscono i valori in ogni gruppo ----------
     groups: { label, name: per esteso, v: [valori], hi: in evidenza, dots: false per non disegnare i singoli valori }.
     Scatola: metà centrale; linea: mediana; baffi: minimo e massimo; punti: tutti i valori */
  C.box = (el, spec) => mount(el, () => {
    const W = Math.max(230, el._plW), H = spec.h || 240, gs = spec.groups.filter(q => q.v.length), all = gs.flatMap(q => q.v), Y = C.ticks(Math.min(...all), Math.max(...all), 4), fy = v => U.n(v, dec(Y.step)), f = v => U.n(v, spec.d == null ? 1 : spec.d);
    const ml = Math.ceil(Math.max(...Y.t.map(v => tw(fy(v), 14)))) + 10, mr = 8, mt = spec.unit ? 30 : 12, mb = 28, pw = W - ml - mr, ph = H - mt - mb, u = pw / gs.length, bw = Math.min(54, u * 0.62), sy = v => mt + ph - (v - Y.lo) / (Y.hi - Y.lo) * ph;
    const every = Math.max(1, Math.ceil((Math.max(...gs.map(q => tw(q.label, 14))) + 6) / u));
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + gs.map(q => `${q.name || q.label} mediana ${f(S.median(q.v))}`).join(', '))}">`;
    for (const v of Y.t) { const y = sy(v).toFixed(1); o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="tick" x="${ml - 8}" y="${+y + 5}" text-anchor="end">${esc(fy(v))}</text>`; }
    if (spec.unit) o += `<text class="alab" x="0" y="11">${esc(spec.unit)}</text>`;
    gs.forEach((q, i) => {
      const cx = ml + (i + 0.5) * u, b = S.box(q.v), col = q.hi ? 'var(--acc)' : 'var(--ink)', x0 = cx - bw / 2, many = q.v.length;
      if (many > 3) o += `<line x1="${cx.toFixed(1)}" x2="${cx.toFixed(1)}" y1="${sy(b.max).toFixed(1)}" y2="${sy(b.min).toFixed(1)}" stroke="var(--ink3)" stroke-width="1.5"/><rect x="${x0.toFixed(1)}" y="${sy(b.q3).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, sy(b.q1) - sy(b.q3)).toFixed(1)}" rx="3" fill="var(--bg)"/><rect x="${x0.toFixed(1)}" y="${sy(b.q3).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, sy(b.q1) - sy(b.q3)).toFixed(1)}" rx="3" fill="${col}" fill-opacity=".16"/>`;
      if (q.dots !== false) q.v.forEach((v, k) => { const x = cx + ((k * 0.618) % 1 - 0.5) * bw * 0.72; o += `<circle cx="${x.toFixed(1)}" cy="${sy(v).toFixed(1)}" r="${many > 40 ? 1.8 : 2.4}" fill="${q.hi ? 'var(--acc)' : 'var(--ink3)'}"/>`; });
      o += `<line x1="${x0.toFixed(1)}" x2="${(x0 + bw).toFixed(1)}" y1="${sy(b.med).toFixed(1)}" y2="${sy(b.med).toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
      if ((gs.length - 1 - i) % every === 0) o += `<text class="tick" x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(q.label)}</text>`;
    });
    el.innerHTML = o + `<rect class="hit" x="${ml}" y="${mt}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit'), un = spec.unit ? ' ' + spec.unit : '';
    const move = ev => { const q = gs[U.clamp(Math.floor((at(svg, ev)[0] - ml) / u), 0, gs.length - 1)], b = S.box(q.v); C.tip([{ v: q.name || q.label }, { v: f(b.med) + un, l: 'mediana' }, { v: `${f(b.q1)}–${f(b.q3)}`, l: 'metà centrale' }, { v: `${f(b.min)}–${f(b.max)}`, l: 'minimo e massimo' }, { v: String(b.n), l: b.n === 1 ? spec.one || 'valore' : spec.many || 'valori' }], ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* ---------- una serie di rimbalzi vista di lato: contatti a terra e voli, in scala vera di tempo e altezza ----------
     hops: { t: stacco in s, tf, tc, on, off } */
  C.bounce = (el, spec) => mount(el, () => {
    const hs = spec.hops, W = Math.max(230, el._plW), hOf = q => PL.g * q.tf * q.tf / 8 * 100, H = 176, mt = 22, mb = 44, ml = 6, mr = 6, pw = W - ml - mr, ph = H - mt - mb, base = mt + ph;
    const a = hs[0].t - (hs[0].tc || 0.05), z = hs[hs.length - 1].t + hs[hs.length - 1].tf, top = Math.max(...hs.filter(q => !q.off).map(hOf)) * 1.04, sx = t => ml + (t - a) / (z - a) * pw, use = hs.filter(q => q.on && !q.off && q.tc > 0);
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.aria || '')}"><line class="axis" x1="${ml}" x2="${W - mr}" y1="${base}" y2="${base}"/>`;
    for (const q of hs) {
      const x0 = sx(q.t), x1 = sx(q.t + q.tf), h = Math.min(1, hOf(q) / top) * ph, col = q.off ? 'var(--line)' : q.on ? 'var(--ink)' : 'var(--ink3)';
      o += `<path d="M${x0.toFixed(1)} ${base}Q${((x0 + x1) / 2).toFixed(1)} ${(base - 2 * h).toFixed(1)} ${x1.toFixed(1)} ${base}" fill="none" stroke="${col}" stroke-width="2"${q.off ? ' stroke-dasharray="3 3"' : ''}/>`;
      if (q.tc > 0) { const c0 = sx(q.t - q.tc); o += `<rect x="${c0.toFixed(1)}" y="${base}" width="${Math.max(2, x0 - c0).toFixed(1)}" height="9" rx="2" fill="${q.on && !q.off ? 'var(--acc)' : 'var(--ink3)'}"/>`; }
    }
    /* scritte solo dove servono: il volo più alto e il contatto più breve tra quelli che contano */
    if (use.length) {
      const hi = use.reduce((p, q) => q.tf > p.tf ? q : p), lo = use.reduce((p, q) => q.tc < p.tc ? q : p), put = (t, x, y) => { const w = tw(t, 16, 600) / 2; return `<text class="blab" x="${U.clamp(x, w + 2, W - w - 2).toFixed(1)}" y="${y}" text-anchor="middle">${esc(t)}</text>`; };
      o += put(U.n(hOf(hi), 1) + ' cm', sx(hi.t + hi.tf / 2), base - hOf(hi) / top * ph - 8) + put(U.int(lo.tc * 1000) + ' ms', sx(lo.t - lo.tc / 2), base + 27);
    }
    const X = C.ticks(0, z - a, Math.max(2, Math.round(pw / 90))); for (const v of X.t) if (v <= z - a + 1e-9) { const s = U.n(v, dec(X.step)) + ' s', w = tw(s, 14) / 2; o += `<text class="tick" x="${U.clamp(sx(a + v), w, W - w).toFixed(1)}" y="${H - 3}" text-anchor="middle">${s}</text>`; }
    el.innerHTML = `<div class="lg"><span><i style="--c:var(--acc)"></i>Contatto</span><span><i class="ln" style="--c:var(--ink)"></i>Volo</span></div>` + o + `<rect class="hit" x="${ml}" y="0" width="${pw}" height="${H - 16}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit');
    const move = ev => { const t = a + (at(svg, ev)[0] - ml) / pw * (z - a), k = hs.findIndex(q => t <= q.t + q.tf), q = hs[k < 0 ? hs.length - 1 : k]; C.tip([{ v: q.name, l: q.off ? 'escluso' : q.on ? '' : 'fuori dalla media' }].concat(q.tc > 0 ? [{ v: U.int(q.tc * 1000) + ' ms', l: 'contatto' }] : [], [{ v: U.int(q.tf * 1000) + ' ms', l: 'volo' }, { v: U.n(hOf(q), 1) + ' cm', l: 'altezza di volo' }], q.tc > 0 ? [{ v: U.n(hOf(q) / 100 / q.tc, 2), l: 'RSI' }] : []), ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* ---------- differenze con intervallo: una riga per misura, zero al centro ----------
     rows: { label, sub, d, lo, hi, txt, real, tip }; unit. Azzurro: l'intervallo non comprende lo zero */
  C.delta = (el, spec) => mount(el, () => {
    const rows = spec.rows, W = Math.max(230, el._plW), rh = 52, H = rows.length * rh + 22, X = C.ticks(0, Math.max(...rows.flatMap(r => [Math.abs(r.lo), Math.abs(r.hi)]), spec.min || 0.1), 2), L = X.hi;
    const mr = Math.ceil(Math.max(...rows.map(r => tw(r.txt, 19, 600)))) + 14, x0 = 6, x1 = W - mr - 6, sx = v => x0 + (U.clamp(v, -L, L) + L) / (2 * L) * (x1 - x0), sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + U.n(Math.abs(v), dec(X.step)) + (spec.unit || '');
    const cut = (s, w) => { if (tw(s, 19, 600) <= w) return s; while (s.length > 3 && tw(s + '…', 19, 600) > w) s = s.slice(0, -1).trimEnd(); return s + '…'; };
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + rows.map(r => r.label + ' ' + r.txt).join(', '))}">`;
    for (const v of [-L, -L / 2, 0, L / 2, L]) o += `<line class="grid" x1="${sx(v).toFixed(1)}" x2="${sx(v).toFixed(1)}" y1="24" y2="${H - 20}"${v ? '' : ' style="stroke:var(--ink2)"'}/>`;
    for (const v of [-L, 0, L]) o += `<text class="tick" x="${sx(v).toFixed(1)}" y="${H - 4}" text-anchor="${v < 0 ? 'start' : v > 0 ? 'end' : 'middle'}">${esc(sg(v))}</text>`;
    rows.forEach((r, i) => {
      const y = i * rh, m = y + 36, col = !r.real ? 'var(--ink)' : r.bad ? 'var(--crit)' : 'var(--acc)', sub = r.sub && tw(r.label, 19, 600) + tw(r.sub, 16) + 14 <= W ? r.sub : '';
      o += `<rect x="0" y="${y + 1}" width="${Math.min(W, tw(cut(r.label, W), 19, 600) + 6).toFixed(0)}" height="22" fill="var(--bg)"/><text class="dvl" x="0" y="${y + 17}">${esc(cut(r.label, W - (sub ? tw(sub, 16) + 14 : 0)))}</text>${sub ? `<text class="flab" x="${W}" y="${y + 17}" text-anchor="end">${esc(sub)}</text>` : ''}`;
      o += `<line x1="${sx(r.lo).toFixed(1)}" x2="${sx(r.hi).toFixed(1)}" y1="${m}" y2="${m}" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-opacity=".35"/><circle cx="${sx(r.d).toFixed(1)}" cy="${m}" r="6.5" fill="${col}" stroke="var(--bg)" stroke-width="2"/><text class="dvl" x="${W}" y="${m + 6}" text-anchor="end">${esc(r.txt)}</text>`;
    });
    el.innerHTML = o + `<rect class="hit" x="0" y="0" width="${W}" height="${H - 20}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit');
    const move = ev => { const r = rows[Math.floor(at(svg, ev)[1] / rh)]; C.tip(r ? r.tip : null, ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  /* minigrafico in linea per le righe dello storico */
  /* ---------- scarti dal solito, uno dopo l'altro: una barra per seduta, sopra o sotto lo zero, con la fascia entro cui si oscilla per caso ----------
     rows: { d, h: mezza fascia di quella seduta, real, x: scritta sotto, o '', tip }; d: decimali */
  C.control = (el, spec) => mount(el, () => {
    const rows = spec.rows, W = Math.max(230, el._plW), H = spec.h || 236, f = (v, d = spec.d) => (+Math.abs(v).toFixed(d) === 0 ? '' : v < 0 ? '−' : '+') + U.n(Math.abs(v), d), v = rows.map(r => r.d), lim = Math.max(...rows.map(r => r.h)), lo = Math.min(-lim, ...v), hi = Math.max(lim, ...v), pad = (hi - lo) * 0.09;
    const Y = C.ticks(lo - pad, hi + pad, 4), fy = q => f(q, dec(Y.step)), ml = Math.ceil(Math.max(...Y.t.map(q => tw(fy(q), 14)))) + 10, mr = 6, mt = spec.unit ? 30 : 14, mb = 28, pw = W - ml - mr, ph = H - mt - mb, u = pw / rows.length, bw = U.clamp(u * 0.64, 1.6, 16), sy = q => mt + ph - (q - Y.lo) / (Y.hi - Y.lo) * ph, cx = i => ml + (i + 0.5) * u, y0 = sy(0);
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(spec.aria || '')}">`;
    for (const q of Y.t) { const y = sy(q).toFixed(1); o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="tick" x="${ml - 8}" y="${+y + 5}" text-anchor="end">${esc(fy(q) || '0')}</text>`; }
    if (spec.unit) o += `<text class="alab" x="0" y="11">${esc(spec.unit)}</text>`;
    const edge = s => rows.flatMap((r, i) => [[ml + i * u, sy(s * r.h)], [ml + (i + 1) * u, sy(s * r.h)]]); o += `<path d="${pathOf(edge(1).concat(edge(-1).reverse()))}Z" fill="var(--acc)" fill-opacity=".13"/>`;
    rows.forEach((r, i) => { const y = sy(r.d); o += `<rect x="${(cx(i) - bw / 2).toFixed(1)}" y="${Math.min(y, y0).toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, Math.abs(y - y0)).toFixed(1)}" rx="${Math.min(2.5, bw / 3).toFixed(1)}" fill="${!r.real ? 'var(--ink3)' : r.d > 0 ? 'var(--acc)' : 'var(--crit)'}"/>`; });
    o += `<line class="axis" x1="${ml}" x2="${W - mr}" y1="${y0.toFixed(1)}" y2="${y0.toFixed(1)}"/>`;
    /* si scrivono l'ultima e quelle fuori dalla fascia, se c'è posto; l'ultima ha la precedenza */
    const put = [], n = rows.length; for (const i of [n - 1].concat(rows.map((r, k) => k).filter(k => rows[k].real && k < n - 1).sort((a, b) => Math.abs(rows[b].d) - Math.abs(rows[a].d)))) { const s = f(rows[i].d), w = tw(s, 16, 600), x = U.clamp(cx(i), ml + w / 2, W - w / 2), dn = rows[i].d < 0, y = sy(rows[i].d) + (dn ? 16 : -6), b = [x - w / 2 - 3, y - 13, x + w / 2 + 3, y + 2]; if (y > mt + ph + 2 || put.some(q => q[0] < b[2] && b[0] < q[2] && q[1] < b[3] && b[1] < q[3]) || rows.some((r, k) => k !== i && cx(k) + bw / 2 > b[0] && cx(k) - bw / 2 < b[2] && (dn ? sy(Math.min(0, r.d)) > b[1] : sy(Math.max(0, r.d)) < b[3]))) continue; put.push(b); o += `<text class="blab" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${esc(s)}</text>`; }
    let end = -1e9; rows.forEach((r, i) => { if (!r.x) return; const w = tw(r.x, 14) / 2, x = U.clamp(cx(i), w, W - w); if (x - w < end + 8) return; end = x + w; o += `<text class="tick" x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(r.x)}</text>`; });
    el.innerHTML = o + `<line class="xh" x1="0" x2="0" y1="${mt}" y2="${mt + ph}" visibility="hidden"/><rect class="hit" x="${ml}" y="${mt}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit'), xh = svg.querySelector('.xh');
    const move = ev => { const i = U.clamp(Math.floor((at(svg, ev)[0] - ml) / u), 0, n - 1); xh.setAttribute('x1', cx(i)); xh.setAttribute('x2', cx(i)); xh.setAttribute('visibility', 'visible'); C.tip(rows[i].tip, ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit, () => xh.setAttribute('visibility', 'hidden'));
  });

  /* ---------- corsie: una riga per nome, tutte sulla stessa scala. Punti: tutti i valori; scatola: la metà centrale; trattino: la mediana; punto grande: l'ultimo ----------
     rows: { label, sub, txt: l'ultimo valore scritto, v: [valori], last, hi, tip } */
  C.lanes = (el, spec) => mount(el, () => {
    const rows = spec.rows, W = Math.max(230, el._plW), rh = 56, H = rows.length * rh + 22, all = rows.flatMap(r => r.v.concat(r.last)), a = Math.min(...all), b = Math.max(...all), mr = Math.ceil(Math.max(...rows.map(r => tw(r.txt, 19, 600)))) + 14, x0 = 8, x1 = W - mr - 8, X = C.ticks(a, b, Math.max(2, Math.round((x1 - x0) / 70))), sx = v => x0 + (v - a) / (b - a || 1) * (x1 - x0);
    const cut = (s, w) => { if (tw(s, 19, 600) <= w) return s; while (s.length > 3 && tw(s + '…', 19, 600) > w) s = s.slice(0, -1).trimEnd(); return s + '…'; };
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((spec.aria || '') + ': ' + rows.map(r => r.label + ' ' + r.txt).join(', '))}">`;
    for (const v of X.t) if (v >= a - 1e-9 && v <= b + 1e-9) { const s = U.n(v, dec(X.step)), w = tw(s, 14) / 2, x = sx(v); rows.forEach((r, i) => { o += `<line class="grid" x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${i * rh + 24}" y2="${(i + 1) * rh - 2}"/>`; }); o += `<text class="tick" x="${U.clamp(x, w, W - w).toFixed(1)}" y="${H - 4}" text-anchor="middle">${esc(s)}</text>`; }
    rows.forEach((r, i) => {
      const y = i * rh, m = y + 38, q = S.box(r.v), sub = r.sub && tw(r.sub, 16) < W * 0.6 ? r.sub : '';
      o += `<text class="dvl" x="0" y="${y + 17}">${esc(cut(r.label, W - (sub ? tw(sub, 16) + 14 : 0)))}</text>${sub ? `<text class="flab" x="${W}" y="${y + 17}" text-anchor="end">${esc(sub)}</text>` : ''}<line x1="${sx(q.min).toFixed(1)}" x2="${sx(q.max).toFixed(1)}" y1="${m}" y2="${m}" stroke="var(--ink3)" stroke-width="1.5"/>`;
      if (r.v.length > 3) o += `<rect x="${sx(q.q1).toFixed(1)}" y="${m - 9}" width="${Math.max(1, sx(q.q3) - sx(q.q1)).toFixed(1)}" height="18" rx="3" fill="var(--bg)"/><rect x="${sx(q.q1).toFixed(1)}" y="${m - 9}" width="${Math.max(1, sx(q.q3) - sx(q.q1)).toFixed(1)}" height="18" rx="3" fill="var(--ink)" fill-opacity=".16"/>`;
      r.v.forEach((v, k) => { o += `<circle cx="${sx(v).toFixed(1)}" cy="${(m + ((k * 0.618) % 1 - 0.5) * 11).toFixed(1)}" r="${r.v.length > 40 ? 1.8 : 2.4}" fill="var(--ink3)"/>`; });
      if (r.v.length > 1) o += `<line x1="${sx(q.med).toFixed(1)}" x2="${sx(q.med).toFixed(1)}" y1="${m - 9}" y2="${m + 9}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
      o += `<circle cx="${sx(r.last).toFixed(1)}" cy="${m}" r="6.5" fill="${r.hi ? 'var(--acc)' : 'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/><text class="dvl" x="${W}" y="${m + 6}" text-anchor="end">${esc(r.txt)}</text>`;
    });
    el.innerHTML = o + `<rect class="hit" x="0" y="0" width="${W}" height="${H - 20}" fill="transparent"/></svg>`;
    const svg = el.querySelector('svg'), hit = svg.querySelector('.hit'), move = ev => { const r = rows[Math.floor(at(svg, ev)[1] / rh)]; C.tip(r ? r.tip : null, ev.clientX, ev.clientY); };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); onLeave(hit);
  });

  C.spark = (vals, w = 96, h = 26, color = 'var(--ink)') => {
    const v = vals.filter(isFinite); if (v.length < 3) return '';
    const mn = Math.min(...v), mx = Math.max(...v), sx = i => 2 + i / (v.length - 1) * (w - 4), sy = y => h - 3 - (y - mn) / (mx - mn || 1) * (h - 6);
    const d = v.map((y, i) => (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(y).toFixed(1)).join('');
    return `<svg class="spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="${sx(v.length - 1)}" cy="${sy(v[v.length - 1])}" r="2.5" fill="${color}"/></svg>`;
  };

  /* tabella gemella di un grafico (accessibile anche senza puntatore) */
  /* cols: { h, num: allineata a destra, act: pulsanti, sempre visibili }; off: righe escluse dai calcoli; una cella può essere { html } */
  const cc = c => c && c.act ? ' class="a"' : c && c.num ? ' class="n"' : '';
  C.table = (cols, rows, off, cls) => `<div class="scroll" tabindex="0"><table class="dt${cls ? ' ' + cls : ''}"><thead><tr>${cols.map(c => c.h ? `<th${cc(c)}>${esc(c.h)}</th>` : `<td${cc(c)}></td>`).join('')}</tr></thead><tbody>${rows.map((r, k) => `<tr${off && off[k] ? ' class="off"' : ''}>${r.map((v, i) => `<td${cc(cols[i])}>${v && v.html != null ? v.html : esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* ---------- traccia live su canvas: velocità sopra, posizione sotto, fasi concentriche evidenziate ----------
     Disegna solo se il riquadro si vede davvero: fuori schermo non consuma niente. I campioni si leggono dal motore senza copiarli. */
  class Live {
    constructor(cv) {
      this.cv = cv; this.data = null; this.raf = 0; this.win = 800; this.W = this.H = 0; this.seen = true;
      new ResizeObserver(es => { const r = es[es.length - 1].contentRect; this.W = Math.round(r.width); this.H = Math.round(r.height); this.kick(); }).observe(cv);
      new IntersectionObserver(es => { this.seen = es[es.length - 1].isIntersecting; if (this.seen) this.kick(); }).observe(cv);
    }
    kick() { if (!this.raf && this.seen) this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); }); }
    /* d: { eng, i0, i1, shades }, campioni da i0 a i1 del motore */
    set(d) { this.data = d; this.kick(); }
    draw() {
      const cv = this.cv, d = this.data, W = this.W, H = this.H, dpr = Math.min(2, devicePixelRatio || 1) * (window.PalmSize ? PalmSize.k : 1); if (!W || !H) return;
      const cw = Math.round(W * dpr), ch = Math.round(H * dpr); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      const ink2 = css('--ink2'), line = css('--line'), acc = css('--acc'), ink = css('--ink');
      const ml = 46, mr = 8, h1 = Math.round((H - 22) * 0.62), h2 = H - 22 - h1 - 10, t1 = 4, t2 = t1 + h1 + 10;
      x.font = `500 13px ${FONT()}`; x.textBaseline = 'middle';
      /* il motore può essere ripartito da zero dopo l'ultimo pacchetto */
      const e = d && d.eng, i0 = d ? Math.max(d.i0, e.base) : 0, i1 = d ? Math.min(d.i1, e.i) : 0, n = this.win, m = i1 - i0;
      if (m <= 0) { x.fillStyle = ink2; x.textAlign = 'center'; x.fillText('In attesa del flusso dell’encoder', W / 2, H / 2); return; }
      const off = n - m; let vmax = 600, pmin = Infinity, pmax = -Infinity;
      for (let i = i0; i < i1; i++) { const v = Math.abs(e.va(i)), p = e.pAt(i); if (v > vmax) vmax = v; if (p < pmin) pmin = p; if (p > pmax) pmax = p; }
      vmax *= 1.1 / 1000; const pr = Math.max(50, pmax - pmin), kx = (W - ml - mr) / (n - 1);
      const sx = i => ml + (i - i0 + off) * kx, sv = v => t1 + h1 / 2 - v / 1000 / vmax * (h1 / 2), sp = p => t2 + h2 - (p - pmin) / pr * h2;
      x.fillStyle = acc; x.globalAlpha = 0.12;
      for (const sh of d.shades || []) { const a = Math.max(ml, sx(sh[0])), b = Math.min(W - mr, sx(sh[1])); if (b > a) x.fillRect(a, t1, b - a, h1); }
      x.globalAlpha = 1; x.strokeStyle = line; x.lineWidth = 1;
      for (const k of [-1, 0, 1]) { const v = k * Math.floor(vmax * 2) / 2 * 1000, y = Math.round(sv(v)) + 0.5; x.beginPath(); x.moveTo(ml, y); x.lineTo(W - mr, y); x.stroke(); x.fillStyle = ink2; x.textAlign = 'right'; x.fillText(U.n(v / 1000, 1), ml - 6, y); }
      x.beginPath(); x.moveTo(ml, t2 + h2 + 0.5); x.lineTo(W - mr, t2 + h2 + 0.5); x.stroke();
      x.fillStyle = ink2; x.textAlign = 'left'; x.fillText('m/s', 2, t1 + 8); x.fillText('posizione, escursione ' + U.int(pmax - pmin) + ' mm', ml, H - 8);
      x.lineJoin = x.lineCap = 'round';
      x.strokeStyle = acc; x.lineWidth = 2; x.beginPath(); for (let i = i0; i < i1; i++) x.lineTo(sx(i), sv(e.va(i))); x.stroke();
      x.strokeStyle = ink; x.lineWidth = 1.5; x.beginPath(); for (let i = i0; i < i1; i++) x.lineTo(sx(i), sp(e.pAt(i))); x.stroke();
      x.fillStyle = ink2; x.textAlign = 'right'; x.fillText('ultimi ' + Math.round(n / 100) + ' s', W - mr, H - 8);
    }
  }
  C.Live = Live;
})(typeof window !== 'undefined' ? window : globalThis);
