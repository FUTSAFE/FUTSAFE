/* Blocco degli accessi. Sta in cima alla pagina di ogni app e decide prima che parta qualsiasi altro codice.
   Modo «codice»:   senza codice passa solo chi apre dalla sua icona un'app già in uso su questo dispositivo. A tutti gli altri serve il codice, una volta sola:
                    chi la usava dal browser poi continua lì, su un dispositivo nuovo il passo dopo è installarla.
   Modo «installa»: niente codice, ma su un dispositivo nuovo funziona solo installata.
   Non tocca i dati delle app. Lo inserisce blocco/applica.py: non modificarlo dentro le pagine. */
(() => {
  const C = __CONFIG__, KEY = 'futsafe.accesso';
  if (location.hostname !== 'futsafe.github.io' || window.PalmNative) return;          // prove in locale e app Android
  const mia = n => ({ palmhr: /^(palmhr|dualhr)\b/, palmlab: /^palmlab\b/, palmride: /^palmride\b/ })[C.id].test(n);      // dati e copie offline di questa app
  const leggi = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const segna = k => { try { const a = leggi(); if (!a[k]) { a[k] = new Date().toISOString().slice(0, 10); localStorage.setItem(KEY, JSON.stringify(a)); } return !!leggi()[k]; } catch (e) { return false; } };
  const finestra = () => navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay', 'tabbed'].some(m => matchMedia('(display-mode: ' + m + ')').matches);
  const sw = navigator.serviceWorker; let nomi = []; try { nomi = Object.keys(localStorage); } catch (e) { }
  /* usata: su questo dispositivo c'erano già i suoi dati. noto: può entrare. qui: è installata, o era già in uso */
  const stato = () => {
    const a = leggi(), usata = !!a[C.id] || !!(sw && sw.controller) || nomi.some(mia), icona = finestra();
    return { usata, icona, noto: C.modo === 'installa' || !!a.codice || !!a['installata.' + C.id] || (icona && usata), qui: usata || icona };
  }, entrata = () => segna(C.id) && (!finestra() || segna('installata.' + C.id));
  const passa = () => { const s = stato(); return s.noto && s.qui; }, invito = (/^#codice=([\w-]+)$/i.exec(location.hash) || [])[1];
  if (invito) history.replaceState(null, '', location.pathname + location.search);
  if (passa()) { entrata(); return; }

  /* Da qui in poi l'app non parte: il resto della pagina diventa testo nascosto dentro <plaintext> e nessuno script viene eseguito */
  let pronta = null, vista = '';
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); pronta = e; if (vista === 'installa') disegna(); });
  addEventListener('appinstalled', () => { vista = 'fatta'; disegna(); });
  document.write('<title>' + C.nome + '</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#000000"><meta name="color-scheme" content="dark">' +
    '<link rel="icon" href="' + C.icona + '"><link rel="apple-touch-icon" href="' + C.touch + '"><style>' +
    'html{background:#000;color:#fff;font:400 18px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-text-size-adjust:100%}body{margin:0}[hidden]{display:none!important}' +
    '#blocco{box-sizing:border-box;min-height:100vh;min-height:100dvh;max-width:31rem;margin:0 auto;padding:max(24px,env(safe-area-inset-top)) 24px max(24px,env(safe-area-inset-bottom));display:flex;flex-direction:column;justify-content:center;align-items:flex-start}' +
    '#blocco img{width:84px;height:84px;display:block;margin:0 0 26px}h1{font-size:32px;line-height:1.12;font-weight:800;letter-spacing:-.01em;margin:0 0 14px;text-wrap:balance}p{margin:0 0 16px;color:#c9c9c9}b{color:#fff}' +
    'form{width:100%;margin:6px 0 0}label{display:block;font-weight:600;margin:0 0 6px}input{box-sizing:border-box;width:100%;height:58px;background:#000;color:#fff;border:2px solid #fff;border-radius:0;padding:0 14px;font:600 24px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase}' +
    'button{box-sizing:border-box;width:100%;min-height:58px;margin:14px 0 4px;background:#fff;color:#000;border:2px solid #fff;border-radius:0;font:700 19px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer}button:disabled{opacity:.6}' +
    ':focus-visible{outline:3px solid #6aabf1;outline-offset:3px}#errore{color:#ff8a7a;font-weight:600;margin:12px 0 0}.nota{font-size:16px;margin:18px 0 0}</style></head><body><main id="blocco"></main><plaintext hidden>');
  const M = document.getElementById('blocco'), ua = navigator.userAgent, tocco = navigator.maxTouchPoints > 0;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua) || (/Linux/.test(ua) && tocco), chiusa = /FBAN|FBAV|Instagram|Line\/|; wv\)/.test(ua);
  /* «Sito desktop» di Chrome impagina a 980 px: si ingrandisce quanto basta per leggere */
  const grande = () => { let z = tocco && screen.width < innerWidth * .87 ? innerWidth / screen.width : 1; if (z < 1.15) z = 1; document.documentElement.style.zoom = z > 1 ? z : ''; M.style.minHeight = z > 1 ? innerHeight / z + 'px' : ''; }; grande(); addEventListener('resize', grande);
  const come = () => chiusa ? 'Da questa finestra non si può installare. Nel suo menu scegli <b>Apri nel browser</b>, poi installala da lì.'
    : ios ? 'In Safari tocca <b>Condividi</b>, poi <b>Aggiungi alla schermata Home</b>.' + (C.modo === 'codice' ? ' Alla prima apertura ti chiederà di nuovo il codice.' : '')
      : android ? 'Nel menu di Chrome, in alto a destra, tocca <b>Aggiungi a schermata Home</b> e poi <b>Installa</b>.'
        : /Firefox/.test(ua) ? 'Firefox non installa le app: apri questo link con <b>Chrome</b> o <b>Edge</b>.' : 'In Chrome o Edge premi l’icona di installazione a destra nella barra dell’indirizzo.';
  function disegna() {
    const testa = '<img src="' + C.icona + '" alt="" width="84" height="84">';
    if (vista === 'codice') {
      M.innerHTML = testa + '<h1>' + C.nome + ' è riservata</h1><p>Su questo dispositivo serve il codice di accesso di Davide Palmieri. Si inserisce una volta sola.' + (stato().usata ? ' I dati salvati qui restano al loro posto.' : '') + '</p>' +
        '<form><label for="cod">Codice di accesso</label><input id="cod" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="20"><p id="errore" role="alert" hidden></p><button>Entra</button></form>' + (stato().icona ? '' : '<p class="nota">Se l’hai già installata, aprila dalla sua icona.</p>');
      M.querySelector('form').onsubmit = e => { e.preventDefault(); entra(M.querySelector('input').value, true); };
    } else if (vista === 'fatta') {
      M.innerHTML = testa + '<h1>' + C.nome + ' è installata</h1><p>Aprila dalla sua icona' + (android || ios ? ' nella schermata Home' : '') + '. Può volerci qualche secondo prima che compaia. Questa pagina si può chiudere.</p>';
    } else {
      if (!document.querySelector('link[rel=manifest]')) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l); }
      M.innerHTML = testa + '<h1>' + C.nome + ' si usa solo installata</h1><p>Nel browser non si apre. Installala su questo dispositivo e poi aprila dalla sua icona.</p>' + (pronta ? '<button>Installa ' + C.nome + '</button>' : '<p>' + come() + '</p>') + '<p class="nota">Se l’hai già installata, aprila dalla sua icona.</p>';
      if (pronta) M.querySelector('button').onclick = async e => { const b = e.currentTarget, p = pronta; b.disabled = true; pronta = null; try { p.prompt(); if ((await p.userChoice).outcome === 'accepted') { vista = 'fatta'; } } catch (x) { } disegna(); };
    }
  }
  async function entra(testo, avvisa) {
    const cod = testo.toUpperCase().replace(/[^A-Z0-9]/g, ''), er = M.querySelector('#errore'), bt = M.querySelector('button'), dire = t => { if (avvisa && er) { er.textContent = t; er.hidden = false; M.querySelector('input').focus(); } if (bt) { bt.disabled = false; bt.textContent = 'Entra'; } };
    if (!cod) return dire('Scrivi il codice.'); if (bt) { bt.disabled = true; bt.textContent = 'Controllo…'; }
    try {
      const T = new TextEncoder(), k = await crypto.subtle.importKey('raw', T.encode(cod), 'PBKDF2', false, ['deriveBits']), b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: T.encode(C.sale), iterations: C.giri }, k, 256);
      if ([...new Uint8Array(b)].map(x => ('0' + x.toString(16)).slice(-2)).join('') !== C.impronta) return dire('Codice non valido. Controlla di averlo scritto giusto.');
    } catch (x) { return dire('Questo browser non riesce a controllare il codice: usa Chrome aggiornato.'); }
    if (!segna('codice')) return dire('Il browser non salva i dati di questo sito: esci dalla navigazione in incognito o attiva i cookie.');
    return avanti();
  }
  function avanti() { if (passa() && entrata()) { location.reload(); return true; } vista = stato().noto ? 'installa' : 'codice'; disegna(); return true; }
  for (const m of ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay']) matchMedia('(display-mode: ' + m + ')').addEventListener('change', e => { if (e.matches) avanti(); });
  (async () => {
    /* tracce che non si leggono subito: archivi e copie offline lasciati dalle app */
    try { nomi = nomi.concat((await indexedDB.databases()).map(d => d.name || '')); } catch (e) { }
    try { nomi = nomi.concat(await caches.keys()); } catch (e) { }
    if (invito && C.modo === 'codice' && !stato().noto && await entra(invito, false)) return;
    avanti();
  })();
})();
