/* FUTSAFE · Atletico Taurinense: sito per i giocatori. Autore: Davide Palmieri */
(function () {
  'use strict';
  const C = window.FUTSAFE || {}, PROVA = !C.servizio || !C.attivo || /[?&]anteprima/.test(location.search), app = document.getElementById('app');
  const SQUADRE = [['U19N', 'U19 Nazionale'], ['U19R', 'U19 Regionale'], ['C1', 'Prima squadra C1']];
  /* Infortuni: aree, tipi, contatto, ricaduta e giorni secondo il consenso CIO 2020 e l'estensione FIFA per il calcio (2023) */
  const AREE = { testa: 'Testa', collo: 'Collo', spalla: 'Spalla', braccio: 'Braccio', gomito: 'Gomito', avambraccio: 'Avambraccio', polso: 'Polso', mano: 'Mano e dita', torace: 'Torace', addome: 'Addome', dorso: 'Schiena alta', lombare: 'Schiena bassa', anca: 'Anca e gluteo', inguine: 'Inguine', coscia: 'Coscia', ginocchio: 'Ginocchio', gamba: 'Gamba', caviglia: 'Caviglia', piede: 'Piede e dita' };
  const ELENCO = Object.entries(AREE).flatMap(([k, n]) => k === 'coscia' ? [['coscia|davanti', 'Coscia, davanti'], ['coscia|dietro', 'Coscia, dietro']] : k === 'gamba' ? [['gamba|davanti', 'Gamba, davanti (tibia)'], ['gamba|dietro', 'Gamba, dietro (polpaccio)']] : [[k + '|', n]]);
  const CENTRALI = ['testa', 'collo', 'torace', 'addome', 'dorso', 'lombare'];
  const TIPI = [['muscolo', 'Stiramento, strappo o altra lesione muscolare'], ['botta', 'Botta, contusione'], ['legamento', 'Distorsione o lesione di un legamento'], ['tendine', 'Tendine infiammato o dolorante'], ['rottura', 'Rottura di un tendine'], ['cartilagine', 'Menisco o cartilagine'], ['frattura', 'Frattura'], ['stress', 'Frattura da stress'], ['commozione', 'Commozione cerebrale'], ['pelle', 'Taglio o abrasione'], ['altro', 'Altro'], ['boh', 'Non lo so']];
  const FASCE = ['0 giorni', '1–3 giorni', '4–7 giorni', '8–28 giorni', '29–90 giorni', '91–180 giorni', 'Oltre 180 giorni'];
  const AZIONI = ['corsa', 'cambio di direzione', 'tiro o passaggio', 'colpo di testa', 'contrasto', 'atterraggio', 'caduta', 'controllo del pallone', 'colpito dal pallone', 'collisione', 'altra azione'];
  const CORPO = [["testa","","davanti",[85.0,14.0,95.5,17.8,103.2,28.0,106.0,42.0,103.2,56.0,95.5,66.2,85.0,70.0,74.5,66.2,66.8,56.0,64.0,42.0,66.8,28.0,74.5,17.8]],
    ["torace","","davanti",[85,97,97,98,111,104,119,112,123,127,121,148,103,153,85,154,67,153,49,148,47,127,51,112,59,104,73,98]],
    ["addome","","davanti",[85,158,104,157,120,152,117,176,120,201,103,207,85,208,67,207,50,201,53,176,50,152,66,157]],
    ["spalla","dx","davanti",[66,88,51,91,38,98,31,112,32,128,44,124,48,110,58,101,73,95]],
    ["spalla","sx","davanti",[104,88,119,91,132,98,139,112,138,128,126,124,122,110,112,101,97,95]],
    ["braccio","dx","davanti",[44,128,32,132,27,150,25,172,39,175,43,152]],
    ["braccio","sx","davanti",[126,128,138,132,143,150,145,172,131,175,127,152]],
    ["avambraccio","dx","davanti",[35,202,22,199,16,218,15,238,26,241,33,221]],
    ["avambraccio","sx","davanti",[135,202,148,199,154,218,155,238,144,241,137,221]],
    ["mano","dx","davanti",[24,259,13,255,6,268,7,284,14,294,22,286,26,272]],
    ["mano","sx","davanti",[146,259,157,255,164,268,163,284,156,294,148,286,144,272]],
    ["ginocchio","dx","davanti",[72,328,51,328,50,343,53,359,71,359,73,343]],
    ["ginocchio","sx","davanti",[98,328,119,328,120,343,117,359,99,359,97,343]],
    ["gamba","dx","davanti",[71,362,53,362,48,382,51,408,57,438,69,438,73,408,75,382]],
    ["gamba","sx","davanti",[99,362,117,362,122,382,119,408,113,438,101,438,97,408,95,382]],
    ["anca","dx","davanti",[49,205,44,222,42,241,53,240,58,222,64,210]],
    ["anca","sx","davanti",[121,205,126,222,128,241,117,240,112,222,106,210]],
    ["inguine","dx","davanti",[83.5,212,67,211,60,224,55,242,66,248,81,253,83.5,250]],
    ["inguine","sx","davanti",[86.5,212,103,211,110,224,115,242,104,248,89,253,86.5,250]],
    ["coscia","dx","davanti",[80,257,65,252,54,245,42,245,42,272,47,302,51,325,72,325,77,296]],
    ["coscia","sx","davanti",[90,257,105,252,116,245,128,245,128,272,123,302,119,325,98,325,93,296]],
    ["piede","dx","davanti",[71,459,56,459,48,474,48,484,71,486,75,475]],
    ["piede","sx","davanti",[99,459,114,459,122,474,122,484,99,486,95,475]],
    ["testa","","dietro",[255.0,14.0,265.5,17.8,273.2,28.0,276.0,42.0,273.2,56.0,265.5,66.2,255.0,70.0,244.5,66.2,236.8,56.0,234.0,42.0,236.8,28.0,244.5,17.8]],
    ["dorso","","dietro",[255,97,267,98,281,104,290,112,293,127,290,150,288,163,255,164,222,163,220,150,217,127,220,112,229,104,243,98]],
    ["lombare","","dietro",[255,168,288,167,288,180,291,202,273,206,255,207,237,206,219,202,222,180,222,167]],
    ["spalla","sx","dietro",[236,88,221,91,208,98,201,112,202,128,214,124,218,110,228,101,243,95]],
    ["spalla","dx","dietro",[274,88,289,91,302,98,309,112,308,128,296,124,292,110,282,101,267,95]],
    ["braccio","sx","dietro",[214,128,202,132,197,150,195,172,209,175,213,152]],
    ["braccio","dx","dietro",[296,128,308,132,313,150,315,172,301,175,297,152]],
    ["avambraccio","sx","dietro",[205,202,192,199,186,218,185,238,196,241,203,221]],
    ["avambraccio","dx","dietro",[305,202,318,199,324,218,325,238,314,241,307,221]],
    ["mano","sx","dietro",[194,259,183,255,176,268,177,284,184,294,192,286,196,272]],
    ["mano","dx","dietro",[316,259,327,255,334,268,333,284,326,294,318,286,314,272]],
    ["ginocchio","sx","dietro",[242,328,221,328,220,343,223,359,241,359,243,343]],
    ["ginocchio","dx","dietro",[268,328,289,328,290,343,287,359,269,359,267,343]],
    ["gamba","sx","dietro",[241,362,223,362,218,382,221,408,227,438,239,438,243,408,245,382]],
    ["gamba","dx","dietro",[269,362,287,362,292,382,289,408,283,438,271,438,267,408,265,382]],
    ["anca","sx","dietro",[253.5,211,237,210,218,206,213,224,212,244,225,251,243,254,253.5,248]],
    ["anca","dx","dietro",[256.5,211,273,210,292,206,297,224,298,244,285,251,267,254,256.5,248]],
    ["coscia","sx","dietro",[250,258,241,258,223,254,212,248,212,274,217,302,221,325,242,325,247,296]],
    ["coscia","dx","dietro",[260,258,269,258,287,254,298,248,298,274,293,302,289,325,268,325,263,296]],
    ["piede","sx","dietro",[241,459,226,459,222,470,224,482,242,482,244,470]],
    ["piede","dx","dietro",[269,459,284,459,288,470,286,482,268,482,266,470]],
    ["collo","","davanti",[95,72,96,80,102,87,95,92,85,93,75,92,68,87,74,80,75,72]],
    ["gomito","dx","davanti",[39,178,25,175,22,196,35,199]],
    ["gomito","sx","davanti",[131,178,145,175,148,196,135,199]],
    ["polso","dx","davanti",[26,244,15,241,13,252,24,256]],
    ["polso","sx","davanti",[144,244,155,241,157,252,146,256]],
    ["caviglia","dx","davanti",[70,441,57,441,56,456,71,456]],
    ["caviglia","sx","davanti",[100,441,113,441,114,456,99,456]],
    ["collo","","dietro",[265,72,266,80,272,87,265,92,255,93,245,92,238,87,244,80,245,72]],
    ["gomito","sx","dietro",[209,178,195,175,192,196,205,199]],
    ["gomito","dx","dietro",[301,178,315,175,318,196,305,199]],
    ["polso","sx","dietro",[196,244,185,241,183,252,194,256]],
    ["polso","dx","dietro",[314,244,325,241,327,252,316,256]],
    ["caviglia","sx","dietro",[240,441,227,441,226,456,241,456]],
    ["caviglia","dx","dietro",[270,441,283,441,284,456,269,456]]];
  /* Borg CR10, descrittori tradotti dall'originale (Borg, 1982). 11 è il punto sopra il 10 */
  const CR10 = [[0, 'Nessuno'], [0.5, 'Estremamente debole (appena percettibile)'], [1, 'Molto debole'], [2, 'Debole (leggero)'], [3, 'Moderato'], [4, ''], [5, 'Forte (pesante)'], [6, ''], [7, 'Molto forte'], [8, ''], [9, ''], [10, 'Estremamente forte (quasi massimale)'], [11, 'Massimo assoluto']];
  /* Check quotidiano: voci della scala a 5 punti di McLean et al. (2010), tradotte. La prima risposta vale 5, l'ultima 1 */
  const CHECK = [
    ['sonno', 'Sonno', 'Come hai dormito stanotte?', ['Benissimo, sono riposato', 'Bene', 'Ho fatto fatica ad addormentarmi', 'Sonno agitato', 'Quasi per niente']],
    ['dolori', 'Dolori muscolari', 'Hai dolori muscolari?', ['Nessuno', 'Appena un po’', 'Come al solito', 'Più del solito', 'Molto forti']],
    ['umore', 'Umore', 'Di che umore sei?', ['Ottimo', 'Buono', 'Ho meno voglia del solito', 'Nervoso', 'Molto irritato o giù']]
  ];
  /* le stesse voci quando si chiedono insieme alla seduta: contano come stava prima di cominciare */
  const PRIMA = [
    ['sonno', 'Sonno', 'Come avevi dormito?', ['Benissimo, ero riposato', 'Bene', 'Avevo fatto fatica ad addormentarmi', 'Sonno agitato', 'Quasi per niente']],
    ['dolori', 'Dolori muscolari', 'Avevi dolori muscolari?', ['Nessuno', 'Appena un po’', 'Come al solito', 'Più del solito', 'Molto forti']],
    ['umore', 'Umore', 'Di che umore eri?', ['Ottimo', 'Buono', 'Avevo meno voglia del solito', 'Nervoso', 'Molto irritato o giù']]
  ];
  const GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'], LUNGHI = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];

  /* ---------- piccoli attrezzi ---------- */
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
  const num = v => { v = parseFloat(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(v) ? v : NaN; };
  const it = v => String(v).replace('.', ',');
  const rpeT = v => v === 11 ? '•' : it(v);
  const rif = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => (b % 36).toString(36)).join('');
  const dataDi = t => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(t)).map(x => [x.type, x.value])); return p.year + '-' + p.month + '-' + p.day; };
  /* la giornata finisce alle 5 del mattino, come nel servizio: chi scrive dopo mezzanotte parla ancora della sera prima. Di notte niente «oggi» e «ieri», solo il giorno */
  const oggi = () => dataDi(Date.now() - 5 * 36e5), notte = () => oggi() !== dataDi(Date.now());
  const piu = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const lunedi = d => piu(d, -((new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7));
  const gm = d => GIORNI[new Date(d + 'T00:00:00Z').getUTCDay()] + ' ' + (+d.slice(8)) + '/' + (+d.slice(5, 7));
  const gl = d => LUNGHI[new Date(d + 'T00:00:00Z').getUTCDay()] + gm(d).slice(3);
  const M = { leggi(k) { try { return JSON.parse(localStorage.getItem('taurinense.' + k)); } catch { return null; } }, scrivi(k, v) { try { v === null ? localStorage.removeItem('taurinense.' + k) : localStorage.setItem('taurinense.' + k, JSON.stringify(v)); } catch { /* memoria del browser non disponibile */ } } };
  let io = PROVA ? null : M.leggi('io'), stato = null, bozza = PROVA ? null : M.leggi('bozza'), visto = !PROVA && !!M.leggi('visto');
  /* chi si era registrato prima del 30/12/2026 trova una volta sola, nella pagina iniziale, che cosa vede l'allenatore; chi si registra adesso lo legge prima di acconsentire */
  const capito = () => { visto = true; if (!PROVA) M.scrivi('visto', 1); };

  /* ---------- servizio ---------- */
  /* se il servizio è occupato o la rete salta, riprova da solo: ogni invio ha un riferimento, quindi non si conta due volte */
  async function chiama(q) {
    if (PROVA) return finto(q);
    for (let n = 1, t0 = Date.now(); ; n++) {
      const r = await manda(q);
      if (r.ok || (r.err !== 'rete' && r.err !== 'errore') || n === 3 || navigator.onLine === false || Date.now() - t0 > 50000) return r;
      const b = $('button:disabled'); if (b) b.textContent = 'Un momento, riprovo…';
      await new Promise(ok => setTimeout(ok, n * 2000 + Math.random() * 3000));
    }
  }
  async function manda(q) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 45000);
    try {
      const r = await fetch(C.servizio, { method: 'POST', body: JSON.stringify(q), signal: ac.signal, credentials: 'omit' });   // text/plain: nessuna richiesta preliminare
      return await r.json();
    } catch { return { ok: false, err: 'rete', msg: 'Non riesco a raggiungere il servizio. Controlla la connessione e riprova: quello che hai scritto resta qui.' }; }
    finally { clearTimeout(t); }
  }
  /* anteprima: stesse risposte, tutto in memoria fino alla chiusura della pagina */
  const F = { sedute: [], cmj: null, inf: [], check: null, giorni: [], ass: [] };
  async function finto(q) {
    await new Promise(r => setTimeout(r, 350));
    const st = () => ({ oggi: oggi(), sedute: [...F.sedute].sort((a, b) => a.data < b.data ? 1 : -1).slice(0, 6), cmj: F.cmj, wellness: F.check, infortuni: F.inf, check: F.giorni, mancano: [], assenze: F.ass, allena: true });
    if (q.azione === 'registra') return { ok: true, id: q.squadra + '-' + (10 + Math.floor(Math.random() * 90)), token: 'x', nome: q.nome + ' ' + q.cognome, squadra: SQUADRE.find(s => s[0] === q.squadra)[1], stato: st() };
    if (q.azione === 'accedi') return { ok: true, id: 'C1-47', token: 'x', nome: q.nome + ' ' + q.cognome, squadra: SQUADRE[2][1], stato: st() };
    if (/^staff/.test(q.azione)) return { ok: false, err: '', msg: 'Nell’anteprima quest’area non si apre.' };
    if (q.azione === 'wellness') { F.check = { sonno: q.sonno, dolori: q.dolori, umore: q.umore }; F.giorni.push(oggi()); }
    if (q.azione === 'assenza') F.ass.push(q.data);
    if (q.azione === 'seduta') {
      const i = F.sedute.findIndex(s => s.data === q.data && s.tipo === q.tipo), n = { data: q.data, tipo: q.tipo, minuti: q.minuti, rpe: q.rpe, carico: q.minuti * q.rpe };
      if (i >= 0 && !q.modo) return { ok: false, err: 'doppia', prima: F.sedute[i] };
      if (i >= 0 && q.modo === 'sostituisci') F.sedute[i] = n; else F.sedute.push(n);
      if (q.sonno) { F.giorni.push(q.data); if (q.data === oggi()) F.check = { sonno: q.sonno, dolori: q.dolori, umore: q.umore }; }
      F.ass = F.ass.filter(d => d !== q.data);
    }
    if (q.azione === 'infortunio' && q.stato !== 'pieno') F.inf.push({ rif: q.rif, nome: q.nome, data: q.data, stato: { fermo: 'fermo', ridotto: 'si allena in modo ridotto' }[q.stato] });
    if (q.azione === 'rientro') { const x = F.inf.find(f => f.rif === q.rif); if (q.stato === 'pieno') F.inf = F.inf.filter(f => f !== x); else if (x) x.stato = q.stato === 'fermo' ? 'fermo' : 'si allena in modo ridotto'; }
    if (q.azione === 'cmj') F.cmj = { data: oggi(), salti: q.salti };
    return { ok: true, stato: st() };
  }
  /* ---------- figura da toccare ---------- */
  const via = q => {                                                      // poligono con gli angoli arrotondati
    const n = q.length / 2, P = i => { i = (i + n) % n; return [q[2 * i], q[2 * i + 1]]; }, f = a => a.map(x => x.toFixed(1)).join(' '); let o = '';
    for (let i = 0; i < n; i++) { const v = P(i), verso = w => { const d = Math.hypot(w[0] - v[0], w[1] - v[1]), t = Math.min(9, d / 2) / d; return [v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]; }; o += (i ? 'L' : 'M') + f(verso(P(i - 1))) + 'Q' + f(v) + ' ' + f(verso(P(i + 1))); }
    return o + 'Z';
  };
  const FORME = CORPO.map(([a, l, v, q]) => `<path data-a="${a}" data-l="${l}" data-v="${v}" d="${via(q)}"/>`).join('');
  const nomeLuogo = x => AREE[x.area] + (x.lato === 'due' ? ', destra e sinistra' : x.lato === 'dx' ? ', lato destro' : x.lato === 'sx' ? ', lato sinistro' : '') + (x.vista && /^(coscia|gamba)$/.test(x.area) ? ', ' + x.vista : '');
  const luogoHtml = (x, di = 'tua') => `<div data-campo="area"><p class="et">Tocca dove</p>
      <svg class="corpo" viewBox="0 0 340 492" aria-hidden="true">${FORME}</svg>
      <div class="sotto" aria-hidden="true"><span>Davanti<br><small>la ${di} destra è a sinistra</small></span><span>Dietro<br><small>la ${di} destra è a destra</small></span></div>
      <p class="luogo" id="luogo" aria-live="polite"></p>
      <div class="campo"><label class="et" for="area">Oppure scegli dall’elenco</label><select id="area"><option value="">Scegli</option>${ELENCO.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div></div>
      <fieldset data-campo="lato" id="lati"><legend>Quale lato?</legend>${scelte('lato', [['dx', 'Destro'], ['sx', 'Sinistro'], ['due', 'Tutti e due']], x.lato, 1)}</fieldset>`;
  function lega(x, dopo) {
    const el = $('#area'), agg = () => {
      const c = x.area && CENTRALI.includes(x.area), k = /^(coscia|gamba)$/.test(x.area) ? x.vista || 'davanti' : '';
      $$('.corpo path').forEach(p => p.classList.toggle('su', p.dataset.a === x.area && (!p.dataset.l || x.lato === 'due' || p.dataset.l === x.lato) && (!x.vista || p.dataset.v === x.vista)));
      el.value = x.area ? x.area + '|' + k : ''; $('#lati').hidden = !x.area || c; $$('input[name=lato]').forEach(i => { i.checked = i.value === x.lato; }); $('#luogo').textContent = x.area ? nomeLuogo(x) : ''; if (dopo) dopo();
    };
    $('.corpo').addEventListener('click', ev => { const p = ev.target.closest('path'); if (!p) return; x.area = p.dataset.a; x.lato = p.dataset.l; x.vista = p.dataset.v; agg(); });
    el.addEventListener('change', () => { const [a, v] = el.value.split('|'); x.area = a || ''; x.vista = v || ''; if (!a || CENTRALI.includes(a)) x.lato = ''; agg(); });
    $$('input[name=lato]').forEach(i => i.addEventListener('change', () => { x.lato = i.value; agg(); })); agg();
  }
  const luogoOk = x => !x.area ? errore('area', 'Tocca la zona sulla figura o sceglila dall’elenco.') : !CENTRALI.includes(x.area) && !x.lato ? errore('lato', 'Scegli il lato.') : true;

  const mio = q => ({ ...q, id: io.id, token: io.token });

  /* ---------- schermate ---------- */
  let vista = 0;                                                          // cambia a ogni schermata: una risposta arrivata tardi non copre quella nuova
  function mostra(html, su) {
    vista++; app.innerHTML = html; window.scrollTo(0, 0);
    const h = $('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    $$('[data-vai]').forEach(b => b.addEventListener('click', () => VAI[b.dataset.vai](b.dataset)));
    if (su) su();
  }
  const testa = () => `<header class="testa"><img src="logo.png" alt="Atletico Taurinense" width="58" height="53"><div class="chi">${io ? `<span class="num">${e(io.nome)}</span><span class="piano">${e(io.squadra)}</span>` : ''}</div></header>`;
  const indietro = (vai, t = 'Indietro') => `<button type="button" class="testo indietro" data-vai="${vai}">${t}</button>`;
  const scelte = (nome, voci, val, riga) => `<div class="scelte${riga ? ' riga' : ''}">${voci.map(([v, t]) => `<label class="sc"><input type="radio" name="${nome}" value="${e(v)}"${String(val ?? '') === String(v) ? ' checked' : ''}><span>${e(t)}</span></label>`).join('')}</div>`;
  const campo = (id, et, html, aiuto) => `<div class="campo" data-campo="${id}"><label class="et" for="${id}">${et}</label>${aiuto ? `<span class="aiuto" id="${id}-a">${aiuto}</span>` : ''}${html}</div>`;
  const gruppo = (id, et, html, aiuto) => `<fieldset data-campo="${id}"><legend>${et}</legend>${aiuto ? `<span class="aiuto">${aiuto}</span>` : ''}${html}</fieldset>`;
  const val = n => { const r = $(`input[name="${n}"]:checked`); return r ? r.value : ''; };
  function pulisci() { $$('.err,.avviso').forEach(x => x.remove()); $$('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); }
  /* errore accanto al campo; se il campo non c'è, sopra i pulsanti */
  function errore(id, msg) {
    const c = id && $(`[data-campo="${id}"]`), p = document.createElement('p'); p.className = 'err'; p.setAttribute('role', 'alert'); p.textContent = msg;
    if (c) { c.append(p); const i = $('input,select,textarea', c); if (i) { if (i.type !== 'radio') i.setAttribute('aria-invalid', 'true'); i.focus({ preventScroll: true }); } c.scrollIntoView({ block: 'center' }); }
    else { const a = $('.azioni') || app; a.prepend(p); p.style.marginBottom = '14px'; p.scrollIntoView({ block: 'center' }); }
    return false;
  }
  async function occupato(b, testo, f) { const t = b.textContent; b.disabled = true; b.textContent = testo; try { return await f(); } finally { b.disabled = false; b.textContent = t; } }

  const VAI = {};
  VAI.inizio = () => {
    if (io) return VAI.casa();
    mostra(`<img class="stemma" src="logo.png" alt="Atletico Taurinense" width="650" height="591">
      <h1>Com’è andata oggi?</h1>
      <p>Dopo ogni allenamento o partita inserisci i minuti e lo sforzo che hai sentito. Una volta a settimana, tre salti.</p>
      <div class="azioni"><button type="button" class="b" data-vai="registra">Registrati</button><button type="button" class="b due" data-vai="accedi">Sono già registrato</button></div>
      <p class="piano su">I tuoi dati li leggono il preparatore atletico e, in parte, il tuo allenatore.<br><button type="button" class="testo" data-vai="info">Come usiamo i tuoi dati</button><br><button type="button" class="testo" data-vai="staff">Area preparatore</button></p>`);
  };

  VAI.info = () => {
    const d = document.createElement('dialog');
    d.innerHTML = `<h2>Come usiamo i tuoi dati</h2>
      <p>${C.titolare ? `Il titolare, cioè chi decide come si usano i tuoi dati e ne risponde, è ${e(C.titolare)}` : 'La raccolta è curata da Davide Palmieri, preparatore atletico'}.</p>
      <h2>Che cosa si raccoglie</h2><p>Nome, cognome, anno di nascita, peso, altezza, abitudini di sonno, infortuni e patologie se vuoi dirli. Poi quello che inserisci tu: come hai dormito, dolori muscolari e umore, minuti e sforzo delle sedute, assenze, salti e infortuni. Da quello che inserite si contano le presenze agli allenamenti.</p>
      <h2>A che cosa serve</h2><p>A regolare i carichi di allenamento, a seguire il recupero di ognuno e a contare le presenze.</p>
      <h2>Chi li vede</h2><p>Il preparatore atletico, Davide Palmieri, legge tutto. L’allenatore della tua squadra riceve un report con nome e cognome: presenze, quanto hai lavorato rispetto al solito, sonno, dolori muscolari, salti, infortuni aperti e un consiglio su come farti allenare. Se hai meno di 18 anni il tuo nome compare solo quando un genitore ha firmato il modulo.</p><p>Umore, patologie, infortuni passati, peso e altezza li legge solo il preparatore: all’allenatore arriva l’umore medio della squadra, senza nomi. Gli altri giocatori non vedono niente di tuo.</p>
      <h2>Dove stanno</h2><p>Nel Google Drive e nella posta Gmail del preparatore. Google può elaborarli anche su server fuori dall’Unione Europea. Questo sito non li pubblica e su questo telefono resta solo il tuo accesso.${C.conservazione ? ` Si conservano ${e(C.conservazione)}.` : ''}</p>
      <h2>Che cosa puoi chiedere</h2><p>Di vedere, correggere o cancellare i tuoi dati, di non comparire per nome nel report dell’allenatore e di ritirare il consenso, quando vuoi, a voce o scrivendo a <a href="mailto:${e(C.contatto)}">${e(C.contatto)}</a>. Se pensi che siano usati male puoi rivolgerti anche al Garante per la protezione dei dati personali.</p>
      <button type="button" class="b">Chiudi</button>`;
    document.body.append(d); d.addEventListener('close', () => d.remove()); d.querySelector('.b').addEventListener('click', () => d.close()); d.showModal(); d.scrollTop = 0;
  };

  /* ---------- registrazione, 5 passi ---------- */
  const R = { passo: 0, inf: [] };
  VAI.registra = () => { const m = location.hash.match(/^#(U19N|U19R|C1)(\.|$)/); if (m && !R.squadra) R.squadra = m[1]; passo(R.passo); };
  const CAMPI = [['squadra'], ['nome', 'cognome', 'anno', 'altezza', 'peso'], ['infortuni', 'patologie'], ['ora', 'ore', 'qualita'], ['pin', 'pin2', 'genitore', 'consenso']];
  const eta = () => new Date().getFullYear() - num(R.anno);
  function passo(n) {
    R.passo = n;
    const c = [
      () => `<h1>La tua squadra</h1>${gruppo('squadra', 'In quale squadra giochi?', scelte('squadra', SQUADRE, R.squadra))}`,
      () => `<h1>Chi sei</h1>${campo('nome', 'Nome', `<input id="nome" autocomplete="given-name" maxlength="40" value="${e(R.nome)}">`)}${campo('cognome', 'Cognome', `<input id="cognome" autocomplete="family-name" maxlength="40" value="${e(R.cognome)}">`)}
        ${campo('anno', 'Anno di nascita', `<input id="anno" inputmode="numeric" autocomplete="bday-year" maxlength="4" placeholder="2008" value="${e(R.anno)}" aria-describedby="eta"><span class="aiuto giu" id="eta"></span>`)}
        <div class="coppia">${campo('altezza', 'Altezza', `<div class="unita"><input id="altezza" inputmode="decimal" maxlength="5" value="${e(R.altezza)}"><span>cm</span></div>`)}${campo('peso', 'Peso', `<div class="unita"><input id="peso" inputmode="decimal" maxlength="5" value="${e(R.peso)}"><span>kg</span></div>`)}</div>`,
      () => `<h1>Infortuni e salute</h1><p class="piano">Scrivi solo quello che vuoi condividere.</p>
        ${gruppo('infortuni', 'Hai avuto infortuni in passato?', scelte('infortuni', [['no', 'No'], ['si', 'Sì'], ['nd', 'Preferisco non dirlo']], R.infortuni, 1) + `<div id="inf" class="su14"></div>`)}
        ${gruppo('patologie', 'Hai patologie o condizioni che è utile conoscere?', scelte('patologie', [['no', 'No'], ['si', 'Sì'], ['nd', 'Preferisco non dirlo']], R.patologie, 1) + `<div id="pat" class="su14"></div>`, 'Per esempio asma, allergie, diabete.')}`,
      () => `<h1>Il tuo sonno</h1>${campo('ora', 'A che ora vai a dormire di solito?', `<input id="ora" type="time" value="${e(R.ora)}">`)}
        ${campo('ore', 'Quante ore dormi di solito per notte?', `<select id="ore"><option value="">Scegli</option>${Array.from({ length: 17 }, (_, i) => 4 + i / 2).map(v => `<option value="${v}"${num(R.ore) === v ? ' selected' : ''}>${v === 4 ? '4 o meno' : v === 12 ? '12 o più' : it(v)} ore</option>`).join('')}</select>`)}
        ${gruppo('qualita', 'Di solito dormi', scelte('qualita', [['bene', 'Bene'], ['male', 'Male']], R.qualita, 1))}`,
      () => `<h1>PIN e consenso</h1>${campo('pin', 'Scegli un PIN di 4 cifre', `<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password" aria-describedby="pin-a">`, 'Con nome, cognome e PIN rientri se cambi telefono. Non usare la data di nascita e non dirlo ai compagni: vedrebbero i tuoi dati.')}
        ${campo('pin2', 'Ripeti il PIN', `<input id="pin2" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password">`)}
        <p><button type="button" class="testo" data-vai="info">Leggi come usiamo i tuoi dati</button></p>
        ${eta() === 18 ? gruppo('maggiorenne', 'Hai già compiuto 18 anni?', scelte('maggiorenne', [['si', 'Sì'], ['no', 'Non ancora']], R.maggiorenne, 1)) : ''}
        <div data-campo="genitore" id="gen"${eta() < 18 || (eta() === 18 && R.maggiorenne === 'no') ? '' : ' hidden'}><label class="spunta"><input type="checkbox" id="genitore"><span>Ho meno di 18 anni e un mio genitore, o chi ne fa le veci, ha letto come vengono usati i dati ed è d’accordo.</span></label></div>
        <div data-campo="consenso"><label class="spunta"><input type="checkbox" id="consenso"><span>Ho letto come vengono usati i miei dati e acconsento, anche per quelli sulla salute e per il report con il mio nome che riceve l’allenatore.</span></label></div>`
    ][n]();
    mostra(testa() + `<form novalidate><p class="passo">Passo ${n + 1} di 5</p>${c}<div class="azioni"><button class="b">${n === 4 ? 'Completa la registrazione' : 'Continua'}</button><button type="button" class="b due" id="dietro">Indietro</button></div></form>`, () => {
      $('#dietro').addEventListener('click', () => { prendi(n); n ? passo(n - 1) : VAI.inizio(); });
      if (n === 1) { const f = () => { R.anno = $('#anno').value; const a = eta(); $('#eta').textContent = a >= 14 && a < 80 ? `Compi ${a} anni nel ${new Date().getFullYear()}.` : ''; }; $('#anno').addEventListener('input', f); f(); }
      if (n === 2) { $$('input[name=infortuni]').forEach(i => i.addEventListener('change', () => { R.infortuni = i.value; infortuni(); })); $$('input[name=patologie]').forEach(i => i.addEventListener('change', () => { R.patologie = i.value; patologie(); })); infortuni(); patologie(); }
      if (n === 4) $$('input[name=maggiorenne]').forEach(i => i.addEventListener('change', () => { R.maggiorenne = i.value; $('#gen').hidden = i.value !== 'no'; }));
      $('form').addEventListener('submit', ev => { ev.preventDefault(); pulisci(); prendi(n); if (!controlla(n)) return; n < 4 ? passo(n + 1) : completa(ev.submitter || $('.azioni .b')); });
    });
  }
  function infortuni() {
    $('#inf').innerHTML = R.infortuni !== 'si' ? '' : (R.inf.length ? `<ul class="elenco due">${R.inf.map((x, i) => `<li><span>${e(nomeLuogo(x))}${x.anno ? ', ' + e(x.anno) : ''}</span><button type="button" class="testo" data-via="${i}" aria-label="Togli: ${e(nomeLuogo(x))}">Togli</button></li>`).join('')}</ul>` : '') + (R.inf.length < 12 ? `<button type="button" class="b due" id="altro">${R.inf.length ? 'Aggiungi un altro infortunio' : 'Aggiungi l’infortunio'}</button>` : '');
    $$('#inf [data-via]').forEach(b => b.addEventListener('click', () => { R.inf.splice(+b.dataset.via, 1); infortuni(); }));
    const a = $('#altro'); if (a) a.addEventListener('click', () => { prendi(); vecchioInfortunio(); });
  }
  function vecchioInfortunio() {
    const x = { area: '', lato: '', vista: '' };
    mostra(testa() + `<form novalidate><button type="button" class="testo indietro" id="dietro">Indietro</button><h1>Un infortunio passato</h1>${luogoHtml(x)}
      ${campo('tipo', 'Che cos’era?', `<select id="tipo"><option value="">Scegli</option>${TIPI.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`)}
      ${campo('annoInf', 'In che anno?', '<input id="annoInf" inputmode="numeric" maxlength="4">')}
      ${campo('stop', 'Quanti giorni sei stato fermo?', `<select id="stop"><option value="">Non ricordo</option>${FASCE.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select>`)}
      ${campo('nota', 'Vuoi aggiungere qualcosa?', '<input id="nota" maxlength="160" placeholder="Operazione, ricadute…">')}
      <div class="azioni"><button class="b">Aggiungi</button></div></form>`, () => {
      lega(x); $('#dietro').addEventListener('click', () => passo(2));
      $('form').addEventListener('submit', ev => {
        ev.preventDefault(); pulisci(); if (!luogoOk(x)) return; const an = $('#annoInf').value.trim();
        if (!$('#tipo').value) return errore('tipo', 'Scegli il tipo, anche «Non lo so».'); if (an && !(num(an) >= 1990 && num(an) <= new Date().getFullYear())) return errore('annoInf', 'Controlla l’anno.');
        R.inf.push({ ...x, tipo: $('#tipo').value, anno: an, stop: $('#stop').value, nota: $('#nota').value.trim() }); passo(2); $('#inf').scrollIntoView({ block: 'center' });
      });
    });
  }
  function patologie() { $('#pat').innerHTML = R.patologie === 'si' ? `<label class="et" for="testoPatologie">Quali?</label><textarea id="testoPatologie" maxlength="500">${e(R.testoPatologie)}</textarea>` : ''; const t = $('#testoPatologie'); if (t) t.addEventListener('input', () => { R.testoPatologie = t.value; }); }
  function prendi() {
    ['nome', 'cognome', 'anno', 'altezza', 'peso', 'ora', 'ore', 'pin', 'pin2'].forEach(k => { const i = $('#' + k); if (i) R[k] = i.value.trim(); });
    ['squadra', 'infortuni', 'patologie', 'qualita', 'maggiorenne'].forEach(k => { if ($(`input[name=${k}]`)) R[k] = val(k); });
    ['genitore', 'consenso'].forEach(k => { const i = $('#' + k); if (i) R[k] = i.checked; });
  }
  function controlla(n) {
    const tra = (v, a, b) => num(v) >= a && num(v) <= b, anno = new Date().getFullYear();
    if (n === 0) { if (!R.squadra) return errore('squadra', 'Scegli la tua squadra.'); }
    if (n === 1) {
      if (R.nome.length < 2) return errore('nome', 'Scrivi il nome.'); if (R.cognome.length < 2) return errore('cognome', 'Scrivi il cognome.');
      if (!/^\d{4}$/.test(R.anno) || !tra(R.anno, 1950, anno - 14)) return errore('anno', `Scrivi l’anno con 4 cifre. Bisogna essere nati entro il ${anno - 14}.`);
      if (!tra(R.altezza, 130, 220)) return errore('altezza', 'In centimetri, tra 130 e 220.'); if (!tra(R.peso, 35, 160)) return errore('peso', 'In chili, tra 35 e 160.');
    }
    if (n === 2) {
      if (!R.infortuni) return errore('infortuni', 'Scegli una risposta.'); if (R.infortuni === 'si' && !R.inf.length) return errore('infortuni', 'Aggiungi almeno un infortunio, oppure cambia risposta.');
      if (!R.patologie) return errore('patologie', 'Scegli una risposta.'); if (R.patologie === 'si' && !(R.testoPatologie || '').trim()) return errore('patologie', 'Scrivi quali.');
    }
    if (n === 3) { if (!R.ora) return errore('ora', 'Scegli l’ora.'); if (!R.ore) return errore('ore', 'Scegli le ore di sonno.'); if (!R.qualita) return errore('qualita', 'Scegli bene o male.'); }
    if (n === 4) {
      if (!/^\d{4}$/.test(R.pin)) return errore('pin', 'Il PIN è di 4 cifre.'); if (/^(\d)\1{3}$/.test(R.pin) || '01234567890'.includes(R.pin) || '09876543210'.includes(R.pin) || R.pin === R.anno) return errore('pin', 'È facile da indovinare: niente anno di nascita, 1234 o quattro cifre uguali.'); if (R.pin !== R.pin2) return errore('pin2', 'I due PIN sono diversi.');
      if (eta() === 18 && !R.maggiorenne) return errore('maggiorenne', 'Scegli una risposta.');
      if (!$('#gen').hidden && !R.genitore) return errore('genitore', 'Senza il consenso di un genitore non puoi registrarti.'); if (!R.consenso) return errore('consenso', 'Senza consenso non puoi registrarti.');
    }
    return true;
  }
  async function completa(b) {
    const r = await occupato(b, 'Registro…', () => chiama({ azione: 'registra', squadra: R.squadra, nome: R.nome, cognome: R.cognome, anno: R.anno, altezza: R.altezza, peso: R.peso, infortuni: R.infortuni, elencoInfortuni: R.infortuni === 'si' ? R.inf : [], patologie: R.patologie, testoPatologie: R.patologie === 'si' ? R.testoPatologie : '', ora: R.ora, ore: R.ore, qualita: R.qualita, pin: R.pin, maggiorenne: R.maggiorenne === 'si', genitore: !!R.genitore, consenso: !!R.consenso }));
    if (!r.ok) { const k = CAMPI.findIndex(c => c.includes(r.err)); if (k >= 0 && k !== 4) passo(k); return errore(r.err, r.msg); }
    entra(r); capito(); Object.keys(R).forEach(k => delete R[k]); R.passo = 0; R.inf = []; if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    mostra(testa() + `<h1>Sei registrato</h1><p>Su questo telefono resti già dentro. Se lo cambi rientri con nome, cognome e PIN: tienilo a mente e non dirlo ai compagni.</p><div class="azioni"><button type="button" class="b" data-vai="casa">Continua</button></div>`);
  }
  function entra(r) { io = { id: r.id, token: r.token, nome: r.nome, squadra: r.squadra }; stato = r.stato; if (!PROVA) M.scrivi('io', io); }

  VAI.accedi = () => mostra(testa() + `<form novalidate>${indietro('inizio')}<h1>Bentornato</h1>${campo('nome', 'Nome', '<input id="nome" autocomplete="given-name" maxlength="40">')}${campo('cognome', 'Cognome', '<input id="cognome" autocomplete="family-name" maxlength="40">')}${campo('pin', 'PIN', '<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="current-password">')}<div class="azioni"><button class="b">Entra</button></div><p class="piano su">Hai perso il PIN? Chiedine uno nuovo al preparatore.</p></form>`, () => {
    $('form').addEventListener('submit', async ev => {
      ev.preventDefault(); pulisci(); const nome = $('#nome').value.trim(), cognome = $('#cognome').value.trim(), pin = $('#pin').value;
      if (!nome) return errore('nome', 'Scrivi il nome.'); if (!cognome) return errore('cognome', 'Scrivi il cognome.'); if (!/^\d{4}$/.test(pin)) return errore('pin', 'Il PIN è di 4 cifre.');
      const r = await occupato($('.azioni .b'), 'Entro…', () => chiama({ azione: 'accedi', nome, cognome, pin })); if (!r.ok) return errore(r.err === 'accesso' ? 'pin' : r.err, r.msg); entra(r); VAI.casa();
    });
  });

  /* ---------- pagina di ogni giorno ---------- */
  const parole = w => CHECK.map(([k, n, , v]) => n + ': ' + v[5 - w[k]].toLowerCase()).join('. ') + '.';
  VAI.casa = async () => {
    if (stato && stato.oggi !== oggi()) stato = null;                     // pagina rimasta aperta da ieri
    const disegna = () => {
      const s = stato, t = oggi(), chiede = s && s.mancano || [], salta = s && s.allena && !s.sedute.some(x => x.data === t), c = s && s.cmj, sett = c && lunedi(c.data) === lunedi(oggi()), w = s && s.wellness, attesa = '<p class="piano attesa">Carico…</p>';
      mostra(testa() + (bozza ? `<div class="avviso"><p><b>Hai un dato non ancora inviato.</b></p><button type="button" class="b" data-vai="bozza">Riprendi e invia</button></div>` : '') +
        (visto ? '' : `<div class="avviso nuovo" id="novita"><p><b>Il tuo allenatore riceve un report con i nomi.</b></p><p>Di te vede presenze, quanto hai lavorato, sonno, dolori muscolari, salti e infortuni aperti. Umore e patologie li legge solo il preparatore. Se non vuoi comparire per nome, dillo a lui.</p><button type="button" class="testo" id="capito">Ho capito</button></div>`) +
        `<section class="come"><h1>Come stai oggi?</h1>${!s ? attesa : w ? `<p><b>Fatto.</b> ${e(parole(w))}</p>` : '<p class="piano">Sonno, dolori muscolari e umore. Meglio prima dell’allenamento: senza, la seduta non si può inviare.</p>'}${w ? '<button type="button" class="testo" data-vai="check">Correggi</button>' : `<button type="button" class="b due" data-vai="check"${s ? '' : ' disabled'}>Rispondi</button>`}</section>
        <section class="blocco" id="andata"><h2>Com’è andata?</h2><p class="piano">Meglio circa 30 minuti dopo la fine.</p>
        ${chiede.slice(0, 2).map(d => `<div class="avviso chiedi"><p><b>${gl(d)} c’è stato allenamento.</b> C’eri?</p><div class="coppia"><button type="button" class="b" data-vai="seduta" data-tipo="Allenamento" data-data="${d}">C’ero</button><button type="button" class="b due" data-assente="${d}">Non c’ero</button></div></div>`).join('')}
        <div class="oggi"><button type="button" class="b" data-vai="seduta" data-tipo="Allenamento">Allenamento</button><button type="button" class="b" data-vai="seduta" data-tipo="Partita">Partita</button></div>${!salta ? '' : s.assenze.includes(t) ? `<p class="piano">${notte() ? 'Hai segnato che non c’eri.' : 'Hai segnato che oggi non ti alleni. Se poi ti alleni, inserisci la seduta.'}</p>` : `<button type="button" class="testo" data-assente="${t}">${notte() ? gl(t) + ' non c’ero' : 'Oggi non mi alleno'}</button>`}</section>
        <section class="blocco"><h2>I tre salti della settimana</h2>${!s ? attesa : sett ? `<p>Fatti ${gm(c.data)}: ${c.salti.map(it).join(', ')} cm. I prossimi da lunedì.</p>` : '<p class="piano">Facoltativi. Non ancora inseriti questa settimana.</p>'}${s && (!sett || c.data === oggi()) ? `<button type="button" class="b due" data-vai="salti">${sett ? 'Correggi i salti' : 'Inserisci i tre salti'}</button>` : ''}</section>
        <section class="blocco"><h2>Infortuni</h2>${s && s.infortuni.length ? s.infortuni.map(x => `<div class="aperto"><p><b>${e(x.nome)}</b><br><span class="piano">dal ${gm(x.data)}, ${e(x.stato)}</span></p><button type="button" class="b due" data-vai="rientro" data-rif="${e(x.rif)}">Aggiorna o segnala il rientro</button></div>`).join('') : ''}<button type="button" class="b due" data-vai="infortunio">Segnala un infortunio</button></section>
        <section class="blocco"><h2>Le tue ultime sedute</h2>${!s ? attesa : s.sedute.length ? `<ul class="elenco">${s.sedute.map(x => `<li><span>${gm(x.data)}</span><span>${e(x.tipo)}</span><span>${x.minuti} min, RPE ${rpeT(x.rpe)}</span></li>`).join('')}</ul>` : '<p class="piano">Qui compaiono dopo il primo inserimento.</p>'}</section>
        <p class="blocco"><button type="button" class="testo" data-vai="info">Come usiamo i tuoi dati</button><br><button type="button" class="testo" data-vai="esci">Esci da questo telefono</button>${st ? '<br><button type="button" class="testo" data-vai="staff">Area preparatore</button>' : ''}</p>`, () => { const n = $('#capito'); if (n) n.addEventListener('click', () => { capito(); $('#novita').remove(); $('h1').focus({ preventScroll: true }); }); $$('[data-assente]').forEach(b => b.addEventListener('click', async () => {
        pulisci(); const v = vista, q = mio({ azione: 'assenza', data: b.dataset.assente, rif: rif() }), r = await occupato(b, 'Salvo…', () => chiama(q)); if (v !== vista) return;
        if (r.err === 'fuori') return fuori(); if (!r.ok) { const p = document.createElement('p'); p.className = 'err'; p.setAttribute('role', 'alert'); p.textContent = r.msg; b.closest('.chiedi, #andata').append(p); return; }
        const y = window.scrollY; stato = r.stato; disegna(); window.scrollTo(0, y);
      })); });
    };
    const vecchio = !stato; disegna(); if (!vecchio) return;
    const r = await chiama(mio({ azione: 'home' })); if (r.err === 'fuori') return fuori();
    if (r.ok) { stato = r.stato; if (r.nome && (r.nome !== io.nome || r.squadra !== io.squadra)) { io = { ...io, nome: r.nome, squadra: r.squadra }; if (!PROVA) M.scrivi('io', io); } }
    if (!$('.oggi')) return; if (r.ok) return disegna();
    $$('.attesa').forEach(p => { p.textContent = 'Senza connessione non riesco a leggerli.'; }); $('.come .b').disabled = false;
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && io && stato && stato.oggi !== oggi() && $('.oggi')) VAI.casa(); });
  function fuori() { io = null; stato = null; M.scrivi('io', null); VAI.accedi(); errore('', 'Entra di nuovo con nome, cognome e PIN.'); }
  VAI.esci = () => mostra(testa() + `<h1>Vuoi uscire?</h1><p>Per rientrare ti servono nome, cognome e PIN. I dati già inviati restano al preparatore.</p><div class="azioni"><button type="button" class="b" id="si">Esci</button><button type="button" class="b due" data-vai="casa">Resta</button></div>`, () => $('#si').addEventListener('click', () => { io = null; stato = null; bozza = null; M.scrivi('io', null); M.scrivi('bozza', null); VAI.inizio(); }));
  const tieni = q => { bozza = q; if (!PROVA) M.scrivi('bozza', q); };
  VAI.bozza = () => bozza.azione === 'cmj' ? VAI.salti() : VAI.seduta({ tipo: bozza.tipo, data: bozza.data });

  const votiHtml = (w, voci = CHECK) => voci.map(([k, , t, v]) => gruppo(k, t, scelte(k, v.map((x, i) => [5 - i, x]), w && w[k]))).join('');
  const AIUTO = 'Se va così da qualche giorno parlane con qualcuno di cui ti fidi: un familiare, un amico o il preparatore.';
  VAI.check = () => {
    const w = stato && stato.wellness, r0 = rif(); let modo = w ? 'sostituisci' : '';
    mostra(testa() + `<form novalidate>${indietro('casa')}<h1>Come stai oggi?</h1><p class="piano">Una volta al giorno, meglio prima dell’allenamento. Rispondi per come ti senti davvero. Sonno e dolori li vede anche l’allenatore, l’umore solo il preparatore atletico.</p>${votiHtml(w)}<div class="azioni"><button class="b">Salva</button></div></form>`, () => $('form').addEventListener('submit', async ev => {
      ev.preventDefault(); pulisci(); const q = { azione: 'wellness', rif: r0, modo };
      for (const [k] of CHECK) { if (!val(k)) return errore(k, 'Scegli una risposta.'); q[k] = +val(k); }
      const r = await occupato($('.azioni .b'), 'Salvo…', () => chiama(mio(q)));
      if (r.ok) { stato = r.stato; return q.umore === 1 ? fatto('Salvato', AIUTO) : VAI.casa(); }
      if (r.err === 'fuori') return fuori();
      if (r.err === 'doppia') { modo = 'sostituisci'; return errore('', 'Il check di oggi c’è già. Per correggerlo tocca di nuovo Salva.'); }
      errore(r.err, r.msg);
    }));
  };

  /* Per inviare servono minuti, sforzo e come stava prima: sonno, dolori muscolari e umore. Se il check di quel giorno c'è già, le tre domande non compaiono.
     Il controllo si ripete nel servizio, quindi vale anche per una pagina vecchia rimasta aperta */
  const checkFatto = d => !!stato && (stato.check ? stato.check.includes(d) : d === oggi() && !!stato.wellness);
  VAI.seduta = ({ tipo, data }) => {
    const part = tipo === 'Partita', t = oggi(), b = bozza && bozza.azione === 'seduta' && bozza.tipo === tipo && (!data || bozza.data === data) ? bozza : null, r0 = b ? b.rif : rif(), g0 = data || (b && b.data), giorni = Array.from({ length: 8 }, (_, i) => piu(t, -i));
    mostra(testa() + `<form novalidate>${indietro('casa')}<h1>${part ? 'Partita' : 'Allenamento'}</h1>
      ${campo('data', 'Quando?', `<select id="data">${giorni.map((d, i) => `<option value="${d}"${g0 === d ? ' selected' : ''}>${notte() ? '' : i === 0 ? 'Oggi, ' : i === 1 ? 'Ieri, ' : ''}${gm(d)}</option>`).join('')}</select>`)}
      ${campo('minuti', part ? 'Quanti minuti hai giocato?' : 'Quanti minuti è durato?', `<div class="unita"><input id="minuti" inputmode="numeric" maxlength="3" value="${b ? b.minuti : ''}"><span>minuti</span></div>`, part ? 'Solo quelli in campo.' : 'Dall’inizio del riscaldamento alla fine.')}
      <fieldset data-campo="rpe"><legend>Quanto sforzo hai sentito?</legend><p class="piano">Pensa a tutta la seduta. Leggi prima le parole, poi scegli il numero. 10 è lo sforzo più forte che ricordi di aver mai provato; se è stato ancora di più, scegli •. Conta solo quello che hai sentito tu, senza confrontarti con i compagni.</p>
        <div class="scala">${CR10.map(([v, w]) => `<label class="sc"><input type="radio" name="rpe" value="${v}"${b && b.rpe === v ? ' checked' : ''} aria-label="${v === 11 ? 'Punto, sopra il 10' : it(v)}${w ? ', ' + w : ''}"><span><b>${rpeT(v)}</b>${w}</span></label>`).join('')}</div></fieldset>
      <section id="prima"><h2>Com’eri prima di cominciare?</h2><p class="piano">Rispondi per come stavi prima ${part ? 'della partita' : 'dell’allenamento'}, non dopo.</p>${votiHtml(b, PRIMA)}</section>
      <div class="azioni"><p class="piano" id="manca" role="status"></p><button class="b">Salva ${part ? 'la partita' : 'l’allenamento'}</button></div></form>`, () => {
      const chiedi = () => !$('#prima').hidden, manca = () => {
        const m = num($('#minuti').value);
        return [['minuti', 'minuti', !(m >= 1 && m <= 240), 'Scrivi i minuti, tra 1 e 240.'], ['rpe', 'sforzo', val('rpe') === '', 'Scegli un valore della scala.'], ...(chiedi() ? PRIMA.map(([k, n]) => [k, n.toLowerCase(), !val(k), 'Scegli una risposta.']) : [])].filter(x => x[2]);
      };
      const agg = () => { $('#prima').hidden = checkFatto($('#data').value); const p = $('#manca'), m = manca().map(x => x[1]); if (p) p.textContent = !m.length ? '' : `Per inviare ${m.length > 1 ? 'mancano' : 'manca'}: ${m.join(', ')}.`; };
      const invia = async (modo, tasto) => {
        const q = { azione: 'seduta', data: $('#data').value, tipo, minuti: Math.round(num($('#minuti').value)), rpe: num(val('rpe')), rif: r0, modo }; if (chiedi()) PRIMA.forEach(([k]) => { q[k] = +val(k); });
        tieni(q); const r = await occupato(tasto, 'Salvo…', () => chiama(mio(q)));
        if (r.ok) { stato = r.stato; tieni(null); return fatto('Salvato', `${tipo} di ${gm(q.data)}: ${q.minuti} minuti, RPE ${rpeT(q.rpe)}.${q.umore === 1 ? ' ' + AIUTO : ''}`); }
        if (r.err === 'fuori') return fuori();
        if (r.err !== 'rete' && r.err !== 'errore') tieni(null);
        if (r.err === 'doppia') return doppia(r.prima, invia);
        if (PRIMA.some(([k]) => k === r.err) && stato && stato.check) { stato.check = stato.check.filter(d => d !== q.data); agg(); }      // il check di quel giorno nel frattempo non c'è più
        errore(r.err, r.msg);
      };
      $('form').addEventListener('input', agg); $('form').addEventListener('change', agg); agg();
      $('form').addEventListener('submit', ev => { ev.preventDefault(); if ($('#corr')) return; pulisci(); const m = manca()[0]; if (m) return errore(m[0], m[3]); invia('', $('.azioni .b')); });
    });
    function doppia(p, invia) {
      const a = $('.azioni'); a.innerHTML = `<div class="avviso" role="alert"><p><b>Per questo giorno c’è già ${part ? 'una partita' : 'un allenamento'}:</b> ${p.minuti} minuti, RPE ${rpeT(p.rpe)}.</p><p>Vuoi correggerlo o ne hai fatto un altro?</p></div><button type="button" class="b" id="corr">Correggi quello di prima</button><button type="button" class="b due" id="agg">Aggiungi un’altra seduta</button><button type="button" class="b due" data-x>Annulla</button>`;
      $('#corr').addEventListener('click', ev => invia('sostituisci', ev.target)); $('#agg').addEventListener('click', ev => invia('aggiungi', ev.target)); $('[data-x]').addEventListener('click', () => VAI.casa()); a.scrollIntoView({ block: 'center' }); $('#corr').focus({ preventScroll: true });
    }
  };

  VAI.salti = () => {
    const b = bozza && bozza.azione === 'cmj' ? bozza : null, gia = stato && stato.cmj && stato.cmj.data === oggi() ? stato.cmj.salti : null, v = b ? b.salti : gia || [], r0 = b ? b.rif : rif(); let sicuro = false;
    mostra(testa() + `<form novalidate>${indietro('casa')}<h1>Tre salti</h1><p>Countermovement jump, uno dopo l’altro con un po’ di recupero. Scrivi l’altezza di ognuno in centimetri, com’è sul display.</p>
      <fieldset data-campo="salti"><legend>Altezza in cm</legend><div class="salti">${[0, 1, 2].map(i => `<div><input id="s${i}" inputmode="decimal" maxlength="5" aria-label="Salto ${i + 1}, in centimetri" placeholder="${i + 1}°" value="${v[i] ? it(v[i]) : ''}"></div>`).join('')}</div></fieldset>
      <p class="piano">${C.salti ? `Falli il ${e(C.salti)}, prima` : 'Falli sempre lo stesso giorno, prima'} dell’allenamento e da riscaldato, con lo stesso attrezzo: così il confronto con le settimane passate vale.</p><div class="azioni"><button class="b">Salva i tre salti</button></div></form>`, () => $('form').addEventListener('submit', async ev => {
      ev.preventDefault(); pulisci(); const s = [0, 1, 2].map(i => num($('#s' + i).value));
      if (!s.every(x => x >= 5 && x <= 90)) return errore('salti', 'Servono tre altezze, tra 5 e 90 cm.');
      if (!sicuro && Math.max(...s) - Math.min(...s) > 0.2 * Math.max(...s)) { sicuro = true; return errore('salti', 'I tre salti sono molto diversi tra loro. Ricontrolla i numeri; se sono giusti, salva di nuovo.'); }
      const q = { azione: 'cmj', salti: s, rif: r0, modo: gia ? 'sostituisci' : '' }; tieni(q); const r = await occupato($('.azioni .b'), 'Salvo…', () => chiama(mio(q)));
      if (r.ok) { stato = r.stato; tieni(null); return fatto('Salvato', `Salti di questa settimana: ${s.map(it).join(', ')} cm.`); }
      if (r.err === 'fuori') return fuori(); if (r.err !== 'rete' && r.err !== 'errore') tieni(null); errore(r.err === 'salti' ? 'salti' : '', r.msg);
    }));
  };
  /* ---------- infortunio in stagione ---------- */
  VAI.infortunio = () => {
    const x = { area: '', lato: '', vista: '' }, r0 = rif(), t = oggi();
    mostra(testa() + `<form novalidate>${indietro('casa')}<h1>Segnala un infortunio</h1><p>Avvisa anche a voce lo staff: questo modulo non sostituisce una visita.</p>${luogoHtml(x)}
      <div class="avviso" id="allarme" role="alert" hidden><p><b>Hai preso un colpo alla testa?</b> Se hai mal di testa, nausea, vista strana, confusione o sonnolenza fermati, non restare solo e fatti vedere subito da un medico. Se peggiori chiama il 112.</p></div>
      ${campo('data', 'Quando ti sei fatto male?', `<input type="date" id="data" max="${t}" min="${piu(t, -365)}" value="${t}">`, 'Se è cominciato piano, il giorno in cui l’hai sentito la prima volta.')}
      ${gruppo('quando', 'Dove eri?', scelte('quando', [['Allenamento', 'In allenamento'], ['Partita', 'In partita'], ['Fuori dal futsal', 'Fuori dal futsal']], ''))}
      ${campo('tipo', 'Che cos’è?', `<select id="tipo"><option value="">Scegli</option>${TIPI.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`)}
      ${gruppo('diagnosi', 'Te l’ha detto un medico o un fisioterapista?', scelte('diagnosi', [['si', 'Sì'], ['no', 'No']], '', 1))}
      ${gruppo('insorgenza', 'Com’è cominciato?', scelte('insorgenza', [['subito', 'All’improvviso, in un momento preciso'], ['piano', 'Piano piano, senza un momento preciso']], ''))}
      <div id="dinamica" hidden>${gruppo('contatto', 'C’è stato un contatto?', scelte('contatto', [['no', 'No, nessun contatto'], ['diretto', 'Sì, un giocatore mi ha colpito proprio lì'], ['indiretto', 'Sì, con un giocatore, ma in un altro punto del corpo'], ['oggetto', 'Sì, con il pallone, il palo o un altro oggetto']], ''))}
      ${campo('azioneGioco', 'Che cosa stavi facendo?', `<select id="azioneGioco"><option value="">Non ricordo</option>${AZIONI.map(a => `<option value="${a}">${a[0].toUpperCase() + a.slice(1)}</option>`).join('')}</select>`)}</div>
      ${gruppo('ricaduta', 'Avevi già avuto lo stesso problema nello stesso punto?', scelte('ricaduta', [['no', 'No'], ['guarito', 'Sì, ma ero guarito'], ['aperto', 'Sì, e non ero ancora guarito'], ['boh', 'Non lo so']], ''))}
      ${gruppo('stato', 'Adesso riesci ad allenarti?', scelte('stato', [['fermo', 'No, sono fermo'], ['ridotto', 'In parte, in modo ridotto'], ['pieno', 'Sì, al completo']], ''))}
      <div id="torna" hidden>${campo('rientro', 'Da quando ti alleni di nuovo al completo?', `<input type="date" id="rientro" max="${t}" value="${t}">`, 'Se non ti sei mai fermato, metti il giorno dell’infortunio.')}</div>
      ${campo('nota', 'Vuoi aggiungere qualcosa?', '<textarea id="nota" maxlength="300"></textarea>')}
      <div class="azioni"><button class="b">Invia la segnalazione</button></div></form>`, () => {
      lega(x, () => { $('#allarme').hidden = x.area !== 'testa' && $('#tipo').value !== 'commozione'; });
      $('#tipo').addEventListener('change', () => { $('#allarme').hidden = x.area !== 'testa' && $('#tipo').value !== 'commozione'; });
      $$('input[name=insorgenza]').forEach(i => i.addEventListener('change', () => { $('#dinamica').hidden = i.value !== 'subito'; }));
      $$('input[name=stato]').forEach(i => i.addEventListener('change', () => { $('#torna').hidden = i.value !== 'pieno'; }));
      $('form').addEventListener('submit', async ev => {
        ev.preventDefault(); pulisci(); if (!luogoOk(x)) return; const d = $('#data').value, ins = val('insorgenza'), st = val('stato');
        if (!d || d > t || d < piu(t, -365)) return errore('data', 'Controlla la data.');
        for (const [k, m] of [['quando', 'Scegli dove eri.'], ['tipo', 'Scegli il tipo, anche «Non lo so».'], ['diagnosi', 'Scegli sì o no.'], ['insorgenza', 'Scegli com’è cominciato.'], ['contatto', 'Scegli una risposta.'], ['ricaduta', 'Scegli una risposta.'], ['stato', 'Scegli una risposta.']]) if (!(k === 'contatto' && ins !== 'subito') && !(k === 'tipo' ? $('#tipo').value : val(k))) return errore(k, m);
        const rt = $('#rientro').value; if (st === 'pieno' && (!rt || rt < d || rt > t)) return errore('rientro', 'Dev’essere tra il giorno dell’infortunio e oggi.');
        const r = await occupato($('.azioni .b'), 'Invio…', () => chiama(mio({ azione: 'infortunio', ...x, data: d, quando: val('quando'), tipo: $('#tipo').value, diagnosi: val('diagnosi'), insorgenza: ins, contatto: ins === 'subito' ? val('contatto') : '', azioneGioco: ins === 'subito' ? $('#azioneGioco').value : '', ricaduta: val('ricaduta'), stato: st, rientro: st === 'pieno' ? rt : '', nota: $('#nota').value, rif: r0, nome: nomeLuogo(x) })));
        if (r.ok) { stato = r.stato; return fatto('Segnalato', st === 'pieno' ? 'Il preparatore riceve la segnalazione.' : 'Il preparatore riceve la segnalazione. Quando torni ad allenarti al completo, segnalo dalla pagina iniziale.'); }
        if (r.err === 'fuori') return fuori(); errore(r.err, r.msg);
      });
    });
  };
  VAI.rientro = ({ rif: rf }) => {
    const x = stato.infortuni.find(q => q.rif === rf), t = oggi(); if (!x) return VAI.casa();
    mostra(testa() + `<form novalidate>${indietro('casa')}<h1>Come va?</h1><p>${e(x.nome)}, dal ${gm(x.data)}.</p>${gruppo('stato', 'Adesso riesci ad allenarti?', scelte('stato', [['fermo', 'No, sono fermo'], ['ridotto', 'In parte, in modo ridotto'], ['pieno', 'Sì, al completo e senza limiti']], ''))}
      <div id="torna" hidden>${campo('data', 'Da quando?', `<input type="date" id="data" min="${x.data}" max="${t}" value="${t}">`, 'Il primo allenamento completo con la squadra, o la prima partita.')}</div><div class="azioni"><button class="b">Salva</button></div></form>`, () => {
      $$('input[name=stato]').forEach(i => i.addEventListener('change', () => { $('#torna').hidden = i.value !== 'pieno'; }));
      $('form').addEventListener('submit', async ev => {
        ev.preventDefault(); pulisci(); const st = val('stato'), d = $('#data').value; if (!st) return errore('stato', 'Scegli una risposta.'); if (st === 'pieno' && (!d || d < x.data || d > t)) return errore('data', 'Dev’essere tra il giorno dell’infortunio e oggi.');
        const r = await occupato($('.azioni .b'), 'Salvo…', () => chiama(mio({ azione: 'rientro', rif: rf, stato: st, data: d })));
        if (r.ok) { stato = r.stato; return fatto('Salvato', st === 'pieno' ? 'Bentornato in campo.' : 'Aggiorna di nuovo quando cambia qualcosa.'); } if (r.err === 'fuori') return fuori(); errore(r.err, r.msg);
      });
    });
  };
  const fatto = (t, x) => mostra(testa() + `<h1>${t}</h1><p>${e(x)}</p><div class="azioni"><button type="button" class="b" data-vai="casa">Torna all’inizio</button></div>`);

  /* l'errore sparisce appena si corregge il campo */
  const corretto = ev => { const c = ev.target.closest('[data-campo]'); if (c) { $$('.err', c).forEach(x => x.remove()); $$('[aria-invalid]', c).forEach(x => x.removeAttribute('aria-invalid')); } };
  app.addEventListener('input', corretto); app.addEventListener('change', corretto);
  document.getElementById('anteprima').hidden = !PROVA;
  /* ================= area preparatore =================
     Si entra con il link mandato all'email dei report; su questo telefono resta solo l'accesso, mai i dati dei giocatori */
  let st = PROVA ? null : M.leggi('staff'), elenco = null, S = null, tutti = {};
  const suo = q => ({ ...q, token: st }), pieno = g => g.nome + ' ' + g.cognome, squadraDi = k => (SQUADRE.find(s => s[0] === k) || ['', k])[1];
  const testaSt = () => '<header class="testa"><img src="logo.png" alt="Atletico Taurinense" width="58" height="53"><div class="chi"><span class="num">Area preparatore</span></div></header>';
  const nota = msg => msg ? `<p class="esito" role="status">${e(msg)}</p>` : '';

  /* «#staff.» e 32 caratteri: il link dell'email. Si toglie subito dall'indirizzo e si scambia con l'accesso di questo telefono */
  function daLink() {
    const m = location.hash.match(/^#staff(?:\.([A-Z0-9]{32}))?$/); if (!m) return false;
    history.replaceState(null, '', location.pathname + location.search); m[1] ? entraSt(m[1]) : VAI.staff(); return true;
  }
  window.addEventListener('hashchange', daLink);
  async function entraSt(t) {
    mostra(testaSt() + '<h1>Entro…</h1>'); const v = vista, r = await chiama({ azione: 'staffEntra', t }); if (v !== vista) return;
    if (r.ok) { st = r.token; elenco = null; M.scrivi('staff', st); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); return VAI.staff(); }
    if (st) return VAI.staff();                                           // link già usato, ma questo telefono è dentro
    chiediLink(r.msg);
  }
  function chiediLink(msg) {
    mostra(testaSt() + `${indietro('inizio')}<h1>Entra con un link</h1><p>Quest’area è solo per il preparatore atletico. Il link arriva all’email dei report: aprilo da questo telefono e sei dentro, senza password.</p><div class="azioni"><button type="button" class="b" id="manda">Mandami il link</button></div>`, () => {
      if (msg) errore('', msg);
      $('#manda').addEventListener('click', async ev => {
        pulisci(); const r = await occupato(ev.target, 'Invio…', () => chiama({ azione: 'staffLink' })); if (!r.ok) return errore('', r.msg);
        mostra(testaSt() + `<h1>Link inviato</h1><p>Apri la posta e toccalo entro 15 minuti. Vale una volta sola.</p><p class="piano">Se non lo vedi, guarda nello spam.</p>`);
      });
    });
  }
  /* risposta negativa: accesso scaduto, giocatore eliminato, rete assente */
  function noSt(r, ancora) {
    if (r.err === 'staff') { st = null; elenco = null; S = null; M.scrivi('staff', null); return chiediLink(r.msg); }
    if (r.err === 'giocatore') { elenco = null; return VAI.staff(); }
    mostra(testaSt() + `<h1>Non riesco a leggere i dati</h1><p>${r.err === 'rete' ? 'Controlla la connessione e riprova.' : e(r.msg)}</p><div class="azioni"><button type="button" class="b" id="ancora">Riprova</button></div>`, () => $('#ancora').addEventListener('click', ancora));
  }

  /* ---------- elenco ---------- */
  const liscio = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), quandoSt = d => !d ? 'nessun dato' : d >= oggi() ? 'oggi' : d === piu(oggi(), -1) ? 'ieri' : gm(d);
  VAI.staff = async () => {
    if (!st) return chiediLink(); if (elenco) return lista();
    mostra(testaSt() + '<h1>Giocatori</h1><p class="piano">Carico…</p>'); const v = vista, r = await chiama(suo({ azione: 'staffElenco' })); if (v !== vista) return;
    if (!r.ok) return noSt(r, VAI.staff); elenco = r.giocatori; lista();
  };
  function lista(msg) {
    const omonimo = x => elenco.some(y => y !== x && y.nome === x.nome);
    mostra(testaSt() + `<h1>Giocatori</h1>${nota(msg)}` + (elenco.length ? `<button type="button" class="b due giu" data-vai="registro">Presenze agli allenamenti</button><p class="piano">Tocca un nome per vedere, correggere o eliminare i suoi dati. A destra c’è l’ultimo dato inserito.</p>${campo('cerca', 'Cerca', '<input id="cerca" type="search" autocomplete="off" spellcheck="false">')}
      ${SQUADRE.map(([k, n]) => [n, elenco.filter(x => x.squadra === k)]).filter(q => q[1].length).map(([n, g]) => `<section class="blocco gruppo"><h2>${n}, ${g.length}</h2><ul class="elenco nudo">${g.map(x => `<li data-n="${e(liscio(x.nome))}"><button type="button" class="tasto" data-id="${e(x.id)}"><span class="chiaro"><b>${e(x.nome)}</b>${omonimo(x) ? ` <small>nato nel ${x.anno}</small>` : ''}${x.modulo ? '<br><small>manca il modulo del genitore</small>' : ''}</span><span class="fine">${quandoSt(x.ultimo)}</span></button></li>`).join('')}</ul></section>`).join('')}<p class="piano" id="vuoto" hidden>Nessun giocatore con questo nome.</p>`
      : '<p>Ancora nessun giocatore registrato. Manda alle squadre l’indirizzo di questo sito.</p>') +
      `<p class="blocco"><button type="button" class="testo" id="agg">Aggiorna l’elenco</button><br><button type="button" class="testo" data-vai="inizio">Pagina dei giocatori</button><br><button type="button" class="testo" id="fuoriSt">Esci dall’area preparatore</button></p>`, () => {
      $$('[data-id]').forEach(b => b.addEventListener('click', () => apri(b.dataset.id)));
      $('#agg').addEventListener('click', () => { elenco = null; VAI.staff(); });
      $('#fuoriSt').addEventListener('click', () => { const t = st; st = null; elenco = null; S = null; M.scrivi('staff', null); chiama({ azione: 'staffEsci', token: t }); VAI.inizio(); });
      const c = $('#cerca'); if (c) c.addEventListener('input', () => {
        const q = liscio(c.value).split(/\s+/).filter(Boolean); let n = 0;
        $$('.gruppo').forEach(g => { let k = 0; $$('li', g).forEach(l => { l.hidden = !q.every(w => l.dataset.n.includes(w)); if (!l.hidden) k++; }); g.hidden = !k; n += k; }); $('#vuoto').hidden = n > 0;
      });
    });
  }

  /* ---------- presenze: si contano da sole, qui si correggono ---------- */
  let reg = null, laSquadra = SQUADRE[0][0];
  const quanti = (n, uno, piu) => n + ' ' + (n === 1 ? uno : piu);
  const conto = p => !p || !p.su && !p.gare ? 'Ancora nessun allenamento da contare.' : [p.su ? `Allenamenti: <b>${p.c} su ${p.su}</b>` + [p.a && quanti(p.a, 'assenza', 'assenze'), p.i && p.i + ' da infortunato', p.q && p.q + ' senza risposta'].filter(Boolean).map(x => ', ' + x).join('') : '', 'Partite giocate: ' + p.gare].filter(Boolean).join('. ') + '.';
  const appelloDi = g => { const n = s => Object.values(g.v).filter(x => s.includes(x)).length, a = n('ai'), q = n('q'), ora = g.data === oggi(); return `<b>${quanti(n('c'), 'presente', 'presenti')}</b>` + (a ? ', ' + quanti(a, 'assente', 'assenti') : '') + (q ? `, ${q} ${ora ? 'non ancora' : 'senza risposta'}` : ''); };
  const sceltaSquadra = () => `<div class="campo">${scelte('squadra', SQUADRE, laSquadra, 1)}</div>`, ascoltaSquadra = () => $$('input[name=squadra]').forEach(i => i.addEventListener('change', () => VAI.registro({ squadra: i.value })));
  VAI.registro = async d => {
    if (!st) return chiediLink(); if (d && d.squadra) laSquadra = d.squadra;
    mostra(testaSt() + `${indietro('staff', 'Tutti i giocatori')}<h1>Presenze</h1>${sceltaSquadra()}<p class="piano">Carico…</p>`, ascoltaSquadra);
    const v = vista, r = await chiama(suo({ azione: 'staffRegistro', squadra: laSquadra })); if (v !== vista) return; if (!r.ok) return noSt(r, () => VAI.registro()); reg = r; giorniReg();
  };
  function giorniReg(msg, tutti) {
    const v = reg.giorni, n = tutti ? v.length : 10;
    mostra(testaSt() + `${indietro('staff', 'Tutti i giocatori')}<h1>Presenze</h1>${sceltaSquadra()}${nota(msg)}<p class="piano">Si contano da sole: chi inserisce l’allenamento c’era. Tocca un giorno per vedere i nomi e correggere.</p>` +
      (v.length ? `<ul class="elenco nudo">${v.slice(0, n).map((g, i) => `<li><button type="button" class="tasto" data-g="${i}"><span class="data">${gm(g.data)}</span><span class="chiaro">${g.si ? appelloDi(g) : `<span class="spento">Non si conta: ${g.conta ? 'l’hai tolto tu' : g.n ? 'inserito solo da ' + g.n : 'nessuno l’ha inserito'}</span>`}</span></button></li>`).join('')}</ul>${v.length > n ? '<button type="button" class="testo" id="altri">Mostra tutti</button>' : ''}` : '<p>Ancora nessun giorno di allenamento.</p>'), () => {
      ascoltaSquadra(); $$('[data-g]').forEach(b => b.addEventListener('click', () => unGiorno(reg.giorni[+b.dataset.g]))); const a = $('#altri'); if (a) a.addEventListener('click', () => giorniReg('', true));
    });
  }
  function unGiorno(g) {
    const PERCHE = { c: 'ha inserito la seduta', a: 'ha detto che non c’era', i: 'fermo per infortunio', q: g.data === oggi() ? 'non ha ancora inserito' : 'non ha risposto', '-': 'si è registrato dopo' }, prima = {};
    reg.giocatori.forEach(p => { const s = g.v[p.id]; prima[p.id] = s === 'c' ? 'presente' : s === 'a' || s === 'i' ? 'assente' : ''; });
    mostra(testaSt() + `<form novalidate><button type="button" class="testo indietro" id="dietro">Tutti i giorni</button><h1>${gl(g.data)}</h1><p class="piano">${squadraDi(reg.squadra)}. ${g.si ? appelloDi(g) + '.' : g.conta ? 'Hai tolto questo giorno dal conto.' : `Questo giorno non si conta: servono almeno ${reg.minimo} giocatori che lo inseriscono, oppure segna tu chi c’era.`}</p>
      <h2 id="cera">C’era?</h2><ul class="appello">${reg.giocatori.map(p => `<li><span><b>${e(p.nome)}</b><br><small>${g.mano.includes(p.id) ? 'corretto da te' : PERCHE[g.v[p.id]]}</small></span><span class="duo" role="radiogroup" aria-label="${e(p.nome)}, c’era?">${[['presente', 'Sì'], ['assente', 'No']].map(([v, t]) => `<label class="sc"><input type="radio" name="p${e(p.id)}" value="${v}"${prima[p.id] === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</span></li>`).join('')}</ul>
      <div class="azioni"><button class="b">Salva le presenze</button><button type="button" class="b due" id="conta">${g.si ? 'Non contare questo giorno' : 'Conta questo giorno'}</button></div></form>`, () => {
      const manda = async (b, q, msg) => { pulisci(); const v = vista, r = await occupato(b, 'Salvo…', () => chiama(suo({ azione: 'staffAppello', squadra: reg.squadra, data: g.data, ...q }))); if (v !== vista) return; if (r.err === 'staff') return noSt(r); if (!r.ok) return errore('', r.msg); reg = r; elenco = null; giorniReg(msg); };
      $('#dietro').addEventListener('click', () => giorniReg());
      $('#conta').addEventListener('click', ev => manda(ev.target, { conta: !g.si }, `${gl(g.data)}: ${g.si ? 'tolto dal conto' : 'adesso si conta'}.`));
      $('form').addEventListener('submit', ev => {
        ev.preventDefault(); const v = {}; reg.giocatori.forEach(p => { const x = val('p' + p.id); if (x && x !== prima[p.id]) v[p.id] = x; });
        if (!Object.keys(v).length) return giorniReg('Nessuna modifica.');
        manda($('.azioni .b'), g.conta === 'non si conta' ? { v, conta: true } : { v }, `${gl(g.data)}: presenze salvate.`);
      });
    });
  }

  /* ---------- un giocatore ---------- */
  async function apri(id, dove, msg) {
    mostra(testaSt() + `${indietro('staff', 'Tutti i giocatori')}<h1>${e((elenco || []).filter(x => x.id === id).map(x => x.nome)[0] || 'Giocatore')}</h1><p class="piano">Carico…</p>`);
    const v = vista, r = await chiama(suo({ azione: 'staffScheda', id })); if (v !== vista) return; if (!r.ok) return noSt(r, () => apri(id)); tutti = {}; scheda(r, dove, msg);
  }
  const SEZIONI = [
    ['Sedute', 'Allenamenti e partite', 'Nessuna seduta inserita.', x => [gm(x.data), `${e(x.tipo)}, ${x.minuti} min, RPE ${rpeT(x.rpe)}`]],
    ['Wellness', 'Come sta', 'Nessun check inserito.', x => [gm(x.data), `Sonno ${x.sonno}, dolori ${x.dolori}, umore ${x.umore}`]],
    ['CMJ', 'Salti', 'Nessun salto inserito.', x => [gm(x.data), x.salti.map(it).join(', ') + ' cm']],
    ['Infortuni', 'Infortuni', 'Nessun infortunio segnalato.', x => [x.passato ? e(x.data) || 'passato' : gm(x.data), `${e(x.nome)}: ${e(x.detto)}${x.passato ? '' : x.stato === 'pieno' ? ', rientrato il ' + gm(x.rientro).slice(4) : x.stato === 'ridotto' ? ', si allena in modo ridotto' : ', fermo'}`]]
  ];
  function scheda(r, dove, msg) {
    S = r; const g = r.giocatore, voce = (n, v) => `<div><dt>${n}</dt><dd>${e(v)}</dd></div>`;
    mostra(testaSt() + `${indietro('staff', 'Tutti i giocatori')}<h1>${e(pieno(g))}</h1><p class="piano">${squadraDi(g.squadra)}, nato nel ${g.anno}. Tocca un dato per correggerlo o eliminarlo.</p>` +
      `<section class="blocco" id="zPresenze"><h2>Presenze</h2><p>${conto(r.presenze)}</p><button type="button" class="testo" data-vai="registro" data-squadra="${e(g.squadra)}">Vedi o correggi il registro</button></section>` +
      SEZIONI.map(([k, t, vuoto, riga]) => {
        const v = r[k], n = tutti[k] ? v.length : 5;
        return `<section class="blocco" id="z${k}"><h2>${t}</h2>${dove === k ? nota(msg) : ''}${k === 'Wellness' && v.length ? '<p class="piano">Voti da 1 a 5, 5 è sempre il meglio.</p>' : ''}${v.length ? `<ul class="elenco nudo">${v.slice(0, n).map((x, i) => { const [a, b] = riga(x); return `<li><button type="button" class="tasto" data-f="${k}" data-i="${i}"><span class="data">${a}</span><span class="chiaro">${b}</span></button></li>`; }).join('')}</ul>${v.length > n ? `<button type="button" class="testo" data-tutti="${k}">Mostra tutti, ${v.length}</button>` : ''}` : `<p class="piano">${vuoto}</p>`}</section>`;
      }).join('') +
      `<section class="blocco" id="zScheda"><h2>Scheda</h2>${dove === 'Scheda' ? nota(msg) : ''}<dl>${voce('Altezza e peso', it(g.altezza) + ' cm, ' + it(g.peso) + ' kg')}${voce('Sonno abituale', `a letto alle ${g.ora}, ${it(g.ore)} ore, dorme ${g.qualita}`)}${voce('Patologie', g.patologie)}${g.minore ? voce('Modulo del genitore', g.modulo ? 'ricevuto' : 'manca') : ''}${voce('Nome nel report dell’allenatore', { '': 'compare', tolto: 'non compare', modulo: 'non compare finché manca il modulo' }[g.velo || ''])}</dl><button type="button" class="b due" id="modScheda">Modifica la scheda</button>${g.velo === 'modulo' ? '' : `<button type="button" class="b due" id="nomeMister">${g.velo ? 'Rimetti il nome' : 'Togli il nome'} per l’allenatore</button>`}</section>
      <section class="blocco"><h2>Accesso</h2><button type="button" class="b due" id="pinNuovo">Dai un PIN nuovo</button><button type="button" class="b due" id="viaTutto">Elimina il giocatore</button></section>`, () => {
      $$('[data-f]').forEach(b => b.addEventListener('click', () => correggi(b.dataset.f, S[b.dataset.f][+b.dataset.i])));
      $$('[data-tutti]').forEach(b => b.addEventListener('click', () => { tutti[b.dataset.tutti] = true; scheda(S, b.dataset.tutti); }));
      const nm = $('#nomeMister'); if (nm) nm.addEventListener('click', async () => { pulisci(); const r = await occupato(nm, 'Salvo…', () => chiama(suo({ azione: 'staffNome', id: g.id, mostra: !!g.velo }))); esito(r, 'Scheda', r.ok ? { '': 'Il nome compare nel report dell’allenatore.', tolto: 'Il nome non compare più nel report dell’allenatore.', modulo: 'Il nome comparirà quando segni il modulo del genitore.' }[r.giocatore.velo] : ''); });
      $('#modScheda').addEventListener('click', modificaScheda); $('#pinNuovo').addEventListener('click', pinNuovo); $('#viaTutto').addEventListener('click', eliminaTutto);
      const z = dove && $('#z' + dove); if (z) z.scrollIntoView();
    });
  }
  /* esito di una correzione: in f la sezione da mostrare */
  function esito(r, f, msg) {
    if (r.ok) return scheda(r, f, msg);
    if (r.err === 'cambiato') return apri(S.giocatore.id, f, 'Il dato nel frattempo era cambiato: questi sono quelli aggiornati.');
    if (r.err === 'staff' || r.err === 'giocatore') return noSt(r);
    return errore(r.err, r.msg);
  }
  /* la conferma prende il posto dei pulsanti */
  function sicuro(testo, tasto, fai) {
    const a = $('.azioni'), prima = [...a.childNodes]; pulisci();
    a.innerHTML = `<div class="avviso" role="alert"><p><b>${testo}</b></p></div><button type="button" class="b via" id="si">${tasto}</button><button type="button" class="b due" id="no">Annulla</button>`;
    $('#no').addEventListener('click', () => a.replaceChildren(...prima)); $('#si').addEventListener('click', ev => fai(ev.target)); a.scrollIntoView({ block: 'center' }); $('#no').focus({ preventScroll: true });
  }
  const giorno = x => campo('data', 'Giorno', `<input type="date" id="data" max="${oggi()}" value="${e(x.data)}">`), opzioni = (v, s) => v.map(([k, t]) => `<option value="${e(k)}"${String(s) === String(k) ? ' selected' : ''}>${e(t)}</option>`).join('');
  /* t: titolo; h: campi; leggi: valori da mandare; su: cosa fare quando la pagina c'è; ok: controllo prima di mandare */
  const MODULI = {
    Sedute: { t: x => x.tipo + ' di ' + gm(x.data),
      h: x => giorno(x) + gruppo('tipo', 'Che cos’era?', scelte('tipo', [['Allenamento', 'Allenamento'], ['Partita', 'Partita']], x.tipo, 1)) + campo('minuti', 'Minuti', `<div class="unita"><input id="minuti" inputmode="numeric" maxlength="3" value="${x.minuti}"><span>minuti</span></div>`) + campo('rpe', 'Sforzo, RPE', `<select id="rpe">${opzioni(CR10.map(([v, w]) => [v, rpeT(v) + (w ? ', ' + w.toLowerCase() : '')]), x.rpe)}</select>`),
      leggi: () => ({ data: $('#data').value, tipo: val('tipo'), minuti: num($('#minuti').value), rpe: num($('#rpe').value) }) },
    CMJ: { t: x => 'Salti di ' + gm(x.data),
      h: x => giorno(x) + `<fieldset data-campo="salti"><legend>Altezza in cm</legend><div class="salti">${x.salti.map((v, i) => `<div><input id="s${i}" inputmode="decimal" maxlength="5" aria-label="Salto ${i + 1}, in centimetri" value="${it(v)}"></div>`).join('')}</div></fieldset>`,
      leggi: () => ({ data: $('#data').value, salti: [0, 1, 2].map(i => num($('#s' + i).value)) }) },
    Wellness: { t: x => 'Come stava ' + gm(x.data), h: x => giorno(x) + votiHtml(x), leggi: () => ({ data: $('#data').value, sonno: +val('sonno'), dolori: +val('dolori'), umore: +val('umore') }) },
    Infortuni: { t: x => x.passato ? 'Infortunio passato' : 'Infortunio di ' + gm(x.data),
      h: x => luogoHtml(x, 'sua') + campo('tipo', 'Che cos’è?', `<select id="tipo"><option value="">Scegli</option>${opzioni(TIPI, x.tipo)}</select>`) + (x.passato
        ? campo('data', 'Anno', `<input id="data" inputmode="numeric" maxlength="4" value="${e(x.data)}">`) + campo('stop', 'Quanto è stato fermo', `<select id="stop"><option value="">Non si sa</option>${opzioni(FASCE.map((t, i) => [i, t]), x.stop)}</select>`)
        : campo('data', 'Quando si è fatto male', `<input type="date" id="data" max="${oggi()}" value="${e(x.data)}">`) + gruppo('diagnosi', 'Detto da un medico o da un fisioterapista?', scelte('diagnosi', [['si', 'Sì'], ['no', 'No']], x.diagnosi ? 'si' : 'no', 1)) + gruppo('stato', 'Adesso', scelte('stato', [['fermo', 'È fermo'], ['ridotto', 'Si allena in modo ridotto'], ['pieno', 'Si allena al completo']], x.stato)) + `<div id="torna" hidden>${campo('rientro', 'Da quando si allena al completo', `<input type="date" id="rientro" max="${oggi()}" value="${e(x.rientro || oggi())}">`)}</div>`) + campo('nota', 'Nota', `<textarea id="nota" maxlength="${x.passato ? 160 : 300}">${e(x.nota)}</textarea>`),
      su: x => { lega(x); const f = () => { if (!x.passato) $('#torna').hidden = val('stato') !== 'pieno'; }; $$('input[name=stato]').forEach(i => i.addEventListener('change', f)); f(); }, ok: luogoOk,
      leggi: x => ({ area: x.area, lato: x.lato, vista: x.vista, tipo: $('#tipo').value, data: $('#data').value, nota: $('#nota').value, ...(x.passato ? { stop: $('#stop').value } : { diagnosi: val('diagnosi') === 'si', stato: val('stato'), rientro: $('#rientro').value }) }) }
  };
  function correggi(f, orig) {
    const m = MODULI[f], x = { ...orig }, id = S.giocatore.id, manda = (azione, q) => chiama(suo({ azione, id, foglio: f, k: x.k, ...q }));
    mostra(testaSt() + `<form novalidate><button type="button" class="testo indietro" id="dietro">Indietro</button><h1>${e(m.t(x))}</h1><p class="piano">${e(pieno(S.giocatore))}</p>${m.h(x)}<div class="azioni"><button class="b">Salva la correzione</button><button type="button" class="b due" id="via">Elimina</button></div></form>`, () => {
      if (m.su) m.su(x); $('#dietro').addEventListener('click', () => scheda(S, f));
      $('form').addEventListener('submit', async ev => { ev.preventDefault(); if ($('#si')) return; pulisci(); if (m.ok && !m.ok(x)) return; const v = m.leggi(x); esito(await occupato($('.azioni .b'), 'Salvo…', () => manda('staffSalva', { v })), f, 'Corretto.'); });
      $('#via').addEventListener('click', () => sicuro('Vuoi eliminare questo dato? Non si può annullare.', 'Elimina', async b => esito(await occupato(b, 'Elimino…', () => manda('staffElimina')), f, 'Eliminato.')));
    });
  }
  function modificaScheda() {
    const g = S.giocatore, testo = (id, et, v, x = '') => campo(id, et, `<input id="${id}" maxlength="40" value="${e(v)}" ${x}>`), unita = (id, et, v, u) => campo(id, et, `<div class="unita"><input id="${id}" inputmode="decimal" maxlength="5" value="${e(it(v))}"><span>${u}</span></div>`);
    mostra(testaSt() + `<form novalidate><button type="button" class="testo indietro" id="dietro">Indietro</button><h1>Scheda</h1><p class="piano">${e(pieno(g))}</p>${testo('nome', 'Nome', g.nome)}${testo('cognome', 'Cognome', g.cognome)}${gruppo('squadra', 'Squadra', scelte('squadra', SQUADRE, g.squadra))}${testo('anno', 'Anno di nascita', g.anno, 'inputmode="numeric"')}
      <div class="coppia">${unita('altezza', 'Altezza', g.altezza, 'cm')}${unita('peso', 'Peso', g.peso, 'kg')}</div>
      ${campo('ora', 'A che ora va a dormire', `<input id="ora" type="time" value="${e(g.ora)}">`)}${unita('ore', 'Ore di sonno', g.ore, 'ore')}${gruppo('qualita', 'Di solito dorme', scelte('qualita', [['bene', 'Bene'], ['male', 'Male']], g.qualita, 1))}
      ${campo('patologie', 'Patologie', `<textarea id="patologie" maxlength="500">${e(g.patologie)}</textarea>`)}
      ${g.minore ? `<div data-campo="modulo"><label class="spunta"><input type="checkbox" id="modulo"${g.modulo ? ' checked' : ''}><span>Ho ricevuto il modulo firmato dal genitore.</span></label></div>` : ''}<div class="azioni"><button class="b">Salva la scheda</button></div></form>`, () => {
      $('#dietro').addEventListener('click', () => scheda(S, 'Scheda'));
      $('form').addEventListener('submit', async ev => {
        ev.preventDefault(); pulisci(); const v = { squadra: val('squadra'), qualita: val('qualita'), modulo: !!($('#modulo') && $('#modulo').checked) }; ['nome', 'cognome', 'anno', 'altezza', 'peso', 'ora', 'ore', 'patologie'].forEach(k => { v[k] = $('#' + k).value.trim(); });
        const r = await occupato($('.azioni .b'), 'Salvo…', () => chiama(suo({ azione: 'staffSalva', id: g.id, foglio: 'Scheda', v }))); if (r.ok) elenco = null; esito(r, 'Scheda', 'Scheda salvata.');
      });
    });
  }
  function pinNuovo() {
    const g = S.giocatore, torna = () => scheda(S);
    mostra(testaSt() + `<h1>PIN nuovo per ${e(g.nome)}?</h1><p>Quello di adesso smette di funzionare e ${e(g.nome)} deve rientrare su ogni telefono con il nuovo.</p><div class="azioni"><button type="button" class="b" id="crea">Crea il PIN</button><button type="button" class="b due" id="dietro">Annulla</button></div>`, () => {
      $('#dietro').addEventListener('click', torna);
      $('#crea').addEventListener('click', async ev => {
        pulisci(); const r = await occupato(ev.target, 'Creo…', () => chiama(suo({ azione: 'staffPin', id: g.id }))); if (!r.ok) return esito(r);
        mostra(testaSt() + `<h1>PIN di ${e(pieno(g))}</h1><p class="num codice">${e(r.pin)}</p><p>Diglielo a voce: dopo questa pagina non si può più rivedere. Entra da «Sono già registrato» con nome, cognome e PIN.</p><div class="azioni"><button type="button" class="b" id="dietro">Fatto</button></div>`, () => $('#dietro').addEventListener('click', torna));
      });
    });
  }
  function eliminaTutto() {
    const g = S.giocatore;
    mostra(testaSt() + `<h1>Elimina ${e(pieno(g))}?</h1><p>Nome, scheda, sedute, salti, check e infortuni vengono cancellati per sempre dal foglio dei dati. Restano solo i PDF già arrivati per email.</p><div class="azioni"><button type="button" class="b via" id="si">Elimina per sempre</button><button type="button" class="b due" id="dietro">Annulla</button></div>`, () => {
      $('#dietro').addEventListener('click', () => scheda(S));
      $('#si').addEventListener('click', async ev => { pulisci(); const r = await occupato(ev.target, 'Elimino…', () => chiama(suo({ azione: 'staffElimina', id: g.id, foglio: 'Giocatore' }))); if (!r.ok) return esito(r); elenco = r.giocatori; S = null; lista(pieno(g) + ' eliminato.'); });
    });
  }
  if (!daLink()) st && !io ? VAI.staff() : VAI.inizio();
})();
