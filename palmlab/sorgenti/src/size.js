/* PalmLab · grandezza sul telefono. Gira in testa alla pagina, prima che si disegni.
   Ingrandire vuol dire impaginare su uno schermo più stretto e portarlo a tutta larghezza: cresce tutto in proporzione e niente esce di lato.
   Di norma basta il «viewport». Se Chrome lo ignora (modalità «Sito desktop», che vale per tutto l'indirizzo e rimpicciolisce la pagina di
   oltre due volte) si usa lo zoom dei CSS e si spostano in proporzione anche le soglie di larghezza. */
(function (w, d) {
  'use strict';
  const h = d.documentElement, m = d.querySelector('meta[name=viewport]'), base = m.content, touch = navigator.maxTouchPoints > 0;
  const small = Math.min(screen.width, screen.height), phone = touch && small < 600;
  /* def: grandezza di partenza; k: quanto si vede più grande del normale; css: parte fatta con lo zoom dei CSS; chrome: zoom già applicato da Chrome; page: larghezza della pagina */
  const P = w.PalmSize = { on: phone || touch && /Android/.test(navigator.userAgent), def: phone ? 1.2 : 1, k: 1, css: 1, chrome: 1, page: 0 };
  let rules = null, last = 0, seen = 1;
  const media = f => {
    if (!rules) { rules = []; for (const s of d.styleSheets) for (const r of s.cssRules) if (r.media) rules.push([r, r.media.mediaText]); }
    for (const [r, t] of rules) r.media.mediaText = f === 1 ? t : t.replace(/([\d.]+)px/g, (a, x) => x * f + 'px');
  };
  /* con lo zoom dei CSS anche 100vw e 100dvh si ingrandiscono: si misura di quanto e si riporta allo schermo */
  const unit = () => { const t = d.createElement('i'); t.style.cssText = 'position:absolute;width:100vw'; h.appendChild(t); const q = t.getBoundingClientRect().width / w.innerWidth || 1; t.remove(); h.style.setProperty('--W', `calc(100vw/${q})`); h.style.setProperty('--H', `calc(100dvh/${q})`); };
  P.set = want => {
    if (!P.on) return;
    last = want;
    if (P.css !== 1) { h.style.zoom = ''; media(1); P.css = 1; h.style.removeProperty('--W'); h.style.removeProperty('--H'); }
    m.content = base;
    /* c < 1: Chrome sta già mostrando la pagina più piccola del normale (zoom del sito o «Sito desktop»), quindi si compensa.
       In ogni caso restano almeno 270 px di larghezza, anche in una finestra stretta o con lo zoom di Chrome già alto */
    const W = h.clientWidth || screen.width, c = screen.width / W, tiny = c < 0.92;
    want = Math.max(1, Math.min(+want || P.def, small / 270, (tiny ? screen.width : W) / 270));
    const k = tiny ? want / c : want;
    if (k > 1.001) {
      m.content = `initial-scale=${k.toFixed(4)}, minimum-scale=${k.toFixed(4)}, viewport-fit=cover`;
      if (Math.abs(h.clientWidth * k / W - 1) > 0.04) { m.content = base; P.css = k; media(k); h.style.zoom = k; unit(); }
    }
    seen = c * k; P.k = want; P.chrome = c; P.page = Math.round(W / k); h.classList.toggle('z', want > 1.05 || P.page < 345);
  };
  /* le misure prese all'inizio possono cambiare: finestra non ancora pronta, schermo diviso, telefono girato in «Sito desktop».
     Se quello che si vede non è più quello calcolato, si rifà il conto */
  let t = 0; const check = () => { clearTimeout(t); t = setTimeout(() => { if (P.on && h.clientWidth && Math.abs(screen.width / h.clientWidth * P.css / seen - 1) > 0.12) P.set(last); }, 80); };
  w.addEventListener('resize', check); w.addEventListener('load', check); w.addEventListener('pageshow', check); d.addEventListener('DOMContentLoaded', check); d.addEventListener('visibilitychange', check);
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', () => { if (P.css !== 1) { clearTimeout(t); t = setTimeout(() => P.set(last), 80); } });
  let s = 0; try { s = JSON.parse(localStorage.getItem('palmlab.settings')).size; } catch (e) { }
  P.set(s);
})(window, document);
