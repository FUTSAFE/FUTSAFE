/* PalmLab · grafici SVG e canvas fatti a mano: assi sobri, segni sottili, cursore con valori, tabella gemella. */
(function (G) {
  'use strict';
  const PL = G.PL, U = PL.U;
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
    const sx = v => ml + (v - X.lo) / (X.hi - X.lo || 1) * pw;
    const sy = v => mt + ph - (v - Y.lo) / (Y.hi - Y.lo || 1) * ph;
    let o = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sp.aria || '')}">`;
    for (const v of Y.t) { if (v < Y.lo - 1e-9 || v > Y.hi + 1e-9) continue; const y = sy(v).toFixed(1); o += `<line class="grid" x1="${ml}" x2="${W - mr}" y1="${y}" y2="${y}"/><text class="tick" x="${ml - 8}" y="${+y + 5}" text-anchor="end">${esc(fy(v))}</text>`; }
    const xt = days ? days.t : xd.ticks || X.t;
    for (const v of xt) { if (v < X.lo - 1e-9 || v > X.hi + 1e-9) continue; const x = sx(v); o += `<text class="tick" x="${x.toFixed(1)}" y="${H - mb + 20}" text-anchor="middle">${esc(fx(v))}</text>`; }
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
    /* etichette: ognuna prova la posizione preferita e quelle vicine, e prende la prima che non copre punti, altre etichette o il bordo.
       tries: [x, base del testo, allineamento, da dove far partire un filo se è lontana] */
    const pin = [], box = [], fin = p => isFinite(p[0]) && isFinite(p[1]);
    for (const s of sp.series) if (!s.band && s.color !== 'none' && (s.type === 'dots' || s.marks)) for (const p of s.pts || []) if (fin(p)) pin.push([sx(p[0]), sy(p[1]), s.r || 4.5]);
    for (const a of sp.notes || []) if (isFinite(a.x) && isFinite(a.y)) pin.push([sx(a.x), sy(a.y), 6]);
    for (const r of sp.refs || []) if (r.y != null && r.label && r.inside) { const w = tw(r.label, FS - 1), y = sy(r.y) - 6, x = r.inside === 'l' ? ml + 4 : W - mr - w; box.push([x, y - 11, x + w, y + 1]); }
    const write = (cls, txt, tries) => {
      const w = tw(txt, 16, 600); let best = null;
      tries.forEach(([x, y, an, from], i) => {
        if (an === 'middle') x = Math.max(ml + w / 2 + 3, Math.min(W - w / 2, x)); const x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x, b = [x0, y - 12, x0 + w, y + 1]; let c = i * 0.15;
        if (b[0] < ml - 2) c += 6; if (b[2] > W) c += 8; if (b[1] < 0) c += 8; if (b[3] > mt + ph) c += 5;
        for (const [px, py, r] of pin) if (px + r > b[0] && px - r < b[2] && py + r > b[1] && py - r < b[3]) c++;
        for (const q of box) if (q[2] > b[0] && q[0] < b[2] && q[3] > b[1] && q[1] < b[3]) c += 4;
        if (!best || c < best.c) best = { c, x, y, an, b, from };
      });
      box.push(best.b); if (best.from) o += `<line class="lead" x1="${best.from[0].toFixed(1)}" y1="${best.from[1].toFixed(1)}" x2="${best.from[0].toFixed(1)}" y2="${(best.y < best.from[1] ? best.y + 4 : best.y - 14).toFixed(1)}"/>`;
      o += `<text class="${cls}" x="${best.x.toFixed(1)}" y="${best.y.toFixed(1)}"${best.an === 'start' ? '' : ` text-anchor="${best.an}"`}>${esc(txt)}</text>`;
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
      o += `<circle cx="${x}" cy="${y}" r="6" fill="${a.color || 'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/>`;
      const dn = [[x + sg * 10, y + 26, an], [x - sg * 10, y + 26, na]], up = [[x + sg * 10, y - 12, an], [x - sg * 10, y - 12, na]], far = k => [x, y + k, 'middle', [x, y + (k > 0 ? 7 : -7)]];
      write('note', a.text, (a.below !== false && y + 30 < mt + ph ? dn.concat(up) : up.concat(dn)).concat([-28, -42, -58, 44, 60, 78].map(far)));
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
      const xv = X.lo + (mx - ml) / pw * (X.hi - X.lo);
      let nx = null, nd = 1e18;
      for (const s of ser) for (const p of s.pts) { const d = Math.abs(p[0] - xv); if (d < nd) { nd = d; nx = p[0]; } }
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

  /* minigrafico in linea per le righe dello storico */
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
