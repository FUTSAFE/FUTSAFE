/* FUTSAFE · Atletico Taurinense
   Raccolta di sRPE e CMJ dai giocatori e report in PDF via email.
   Autore: Davide Palmieri

   Come si attiva: vedi LEGGIMI.md. In breve: incolla questo file in Estensioni › Apps Script di un Foglio Google,
   esegui «attiva», poi Distribuisci › Nuova distribuzione › App web (esegui come: me; accesso: chiunque).

   Dove finiscono i dati, tutti nel Google Drive di chi attiva il servizio:
     foglio «Dati»      profili, sedute, salti, check quotidiani, infortuni e presenze, con il nome del giocatore
     foglio «Chiave»    nomi, PIN cifrati, accessi e moduli dei genitori: non condividerlo
   PDF ed email arrivano solo al preparatore atletico. Per ogni allenatore c'è un PDF a parte, della sua squadra, con nomi e consigli pratici:
   per nome non ci sono umore, patologie, infortuni passati, peso e altezza, come dice l'informativa del sito. Ogni giocatore vede solo i propri dati.
   Il codice interno (es. U19N-47) lega le righe tra loro: resta valido anche se si corregge un nome nel foglio Chiave. */

var CFG = {
  EMAIL: '',                 // vuoto: l'indirizzo dell'account Google che attiva il servizio
  ORA_REPORT: 7,             // ora dell'invio automatico (0-23): di mattina il report chiude la giornata prima
  FINE_GIORNATA: 5,          // fino a quest'ora vale ancora la giornata prima: chi si allena la sera spesso scrive dopo mezzanotte
  TZ: 'Europe/Rome',
  SOCIETA: 'Atletico Taurinense',
  SITO: 'https://futsafe.github.io/FUTSAFE/taurinense/',
  SQUADRE: [
    { k: 'U19N', n: 'U19 Nazionale', gara: 'sabato', allena: 'lunedì, mercoledì' },
    { k: 'U19R', n: 'U19 Regionale', gara: 'sabato', allena: 'lunedì, mercoledì' },
    { k: 'C1', n: 'Prima squadra C1', gara: 'venerdì', allena: 'lunedì, mercoledì' }
  ],
  MIN_ALLENAMENTO: 3,        // un allenamento conta per le presenze se lo inseriscono almeno 3 giocatori
  MIN_ALTRO_GIORNO: 5,       // lo stesso, nei giorni in cui di solito non ci si allena
  AVVISO_INFORTUNI: true,    // email subito, oltre al report del mattino
  GIORNI_INDIETRO: 7,        // fino a quanti giorni fa si può inserire una seduta
  ACWR_BASSO: 0.8, ACWR_ALTO: 1.3, ACWR_SOGLIA: 1.5,
  RPE_MAX: 11                // valore usato nel carico per il punto «•» sopra il 10
};
var VERSIONE = '1.4.0';
var RPE_OK = [0, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
/* Infortuni secondo il consenso CIO 2020 (Bahr et al., 2020) e l'estensione FIFA per il calcio (Waldén et al., 2023):
   aree corporee, tipo di lesione, insorgenza, contatto, azione, ricaduta, giorni persi e fasce di gravità. */
var AREE = { testa: 'Testa', collo: 'Collo', spalla: 'Spalla', braccio: 'Braccio', gomito: 'Gomito', avambraccio: 'Avambraccio', polso: 'Polso', mano: 'Mano', torace: 'Torace', dorso: 'Schiena alta', lombare: 'Schiena bassa', addome: 'Addome', anca: 'Anca e gluteo', inguine: 'Inguine', coscia: 'Coscia', ginocchio: 'Ginocchio', gamba: 'Gamba', caviglia: 'Caviglia', piede: 'Piede' };
var TIPI = {                                                              // [come si legge, categoria CIO]
  muscolo: ['lesione muscolare', 'Muscle/tendon: muscle injury'], botta: ['contusione', 'Contusion'], legamento: ['distorsione o lesione di legamento', 'Ligament/joint capsule: joint sprain'],
  tendine: ['tendinopatia', 'Muscle/tendon: tendinopathy'], rottura: ['rottura di tendine', 'Muscle/tendon: tendon rupture'], frattura: ['frattura', 'Bone: fracture'], stress: ['frattura da stress', 'Bone: bone stress injury'],
  cartilagine: ['menisco o cartilagine', 'Cartilage/synovium/bursa: cartilage injury'], commozione: ['commozione cerebrale', 'Nervous: brain injury (concussion)'], pelle: ['taglio o abrasione', 'Superficial tissues/skin: laceration or abrasion'],
  altro: ['altro', 'Other'], boh: ['tipo non noto', 'Non-specific']
};
var CONTATTI = { no: 'senza contatto', diretto: 'contatto diretto con un giocatore', indiretto: 'contatto indiretto con un giocatore', oggetto: 'contatto con pallone o oggetto' };
var AZIONI = ['corsa', 'cambio di direzione', 'tiro o passaggio', 'colpo di testa', 'contrasto', 'atterraggio', 'caduta', 'controllo del pallone', 'colpito dal pallone', 'collisione', 'altra azione'];
var RICADUTE = { no: 'primo episodio', guarito: 'ricaduta dopo la guarigione', aperto: 'riacutizzazione prima della guarigione', boh: 'non sa se è una ricaduta' };
var FASCE = [[0, '0 giorni'], [3, '1–3 giorni'], [7, '4–7 giorni'], [28, '8–28 giorni'], [90, '29–90 giorni'], [180, '91–180 giorni'], [Infinity, 'oltre 180 giorni']];
var DISPONIBILE = { fermo: 'fermo', ridotto: 'si allena in modo ridotto', pieno: 'si allena al completo' };
var FOGLI = {
  Profili: ['ID', 'Squadra', 'Registrato il', 'Anno di nascita', 'Peso (kg)', 'Altezza (cm)', 'Infortuni pregressi', 'Patologie', 'Va a dormire alle', 'Ore di sonno', 'Dorme', 'Giocatore'],
  Sedute: ['Data', 'ID', 'Squadra', 'Tipo', 'Minuti', 'RPE CR10', 'Carico (UA)', 'Inserita il', 'Rif', 'Giocatore'],
  CMJ: ['Data', 'Settimana', 'ID', 'Squadra', 'Salto 1 (cm)', 'Salto 2 (cm)', 'Salto 3 (cm)', 'Media (cm)', 'Migliore (cm)', 'Inserito il', 'Rif', 'Giocatore'],
  Wellness: ['Data', 'ID', 'Squadra', 'Sonno (1-5)', 'Dolori muscolari (1-5)', 'Umore (1-5)', 'Totale (3-15)', 'Inserito il', 'Rif', 'Giocatore'],
  Infortuni: ['Rif', 'ID', 'Squadra', 'Origine', 'Data', 'Area', 'Lato', 'Vista', 'Tipo', 'Categoria CIO', 'Diagnosi di un sanitario', 'Insorgenza', 'Contatto', 'Quando', 'Azione', 'Ricaduta', 'Disponibilità', 'Rientro completo', 'Giorni persi', 'Gravità', 'Nota', 'Inserito il', 'Aggiornato il', 'Giocatore'],
  Presenze: ['Data', 'ID', 'Squadra', 'Presenza', 'Detto da', 'Inserita il', 'Rif', 'Giocatore'],      // solo quello che le sedute non dicono: vedi appelli_
  Impostazioni: ['Voce', 'Valore', 'Nota']
};
var CHIAVE = ['ID', 'Nome', 'Cognome', 'Squadra', 'Anno di nascita', 'Minorenne', 'Consenso genitore verificato', 'Registrato il', 'PIN', 'Accessi', 'Nome all\'allenatore'];      // l'ultima è vuota o «no»

/* ================= attivazione e menu ================= */

function attiva() {
  var P = PropertiesService.getScriptProperties();
  var ss = P.getProperty('DATI') ? SpreadsheetApp.openById(P.getProperty('DATI')) : (SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create('FUTSAFE Taurinense - Dati'));
  P.setProperty('DATI', ss.getId());
  ss.rename('FUTSAFE Taurinense - Dati');
  Object.keys(FOGLI).forEach(function (n) { prepara_(ss, n, FOGLI[n]); });
  var ks = P.getProperty('CHIAVE') ? SpreadsheetApp.openById(P.getProperty('CHIAVE')) : SpreadsheetApp.create('FUTSAFE Taurinense - Chiave nomi (riservato)');
  P.setProperty('CHIAVE', ks.getId());
  prepara_(ks, 'Chiave', CHIAVE);

  imposta_(ss);

  pianifica_();

  var vuoto = ss.getSheetByName('Foglio1'); if (vuoto && vuoto.getLastRow() === 0) ss.deleteSheet(vuoto);
  SpreadsheetApp.flush(); APERTI = {};
  var c = impostazioni_(), righe = CFG.SQUADRE.map(function (q) { return q.n + '\n' + CFG.SITO + '#' + q.k; }).join('\n\n');
  MailApp.sendEmail({ to: c['Email dei report'], subject: 'FUTSAFE Taurinense: servizio attivo', name: 'FUTSAFE Taurinense',
    body: 'Il servizio di raccolta è attivo e i report arriveranno a questo indirizzo verso le ' + CFG.ORA_REPORT + ', nei giorni in cui ci sono dati nuovi.\n\nPer registrarsi manda a ogni squadra il suo link:\n\n' + righe +
      '\n\nDati: ' + ss.getUrl() + '\nNomi, PIN e moduli dei genitori (non condividerlo): ' + ks.getUrl() });
}

/* un solo invio automatico, all'ora di CFG. Prima si crea il nuovo e poi si tolgono i vecchi, anche quello che si chiamava invioSerale: se qualcosa va storto un invio resta */
function pianifica_() {
  var vecchi = ScriptApp.getProjectTriggers().filter(function (t) { return /^invio(Serale|Automatico)$/.test(t.getHandlerFunction()); });
  ScriptApp.newTrigger('invioAutomatico').timeBased().atHour(CFG.ORA_REPORT).nearMinute(0).everyDays(1).inTimezone(CFG.TZ).create();
  vecchi.forEach(function (t) { ScriptApp.deleteTrigger(t); });
}

/* aggiunge solo le voci che mancano: quelle cambiate a mano restano */
function imposta_(ss) {
  var imp = ss.getSheetByName('Impostazioni'), gia = {}, nuove = []; righe_(imp).forEach(function (r) { gia[r[0]] = r[1]; });
  if (!('Email dei report' in gia)) nuove.push(['Email dei report', CFG.EMAIL || Session.getEffectiveUser().getEmail(), 'Dove arrivano i PDF']);
  CFG.SQUADRE.forEach(function (q) { if (!(('Giorno partita ' + q.n) in gia)) nuove.push(['Giorno partita ' + q.n, q.gara, 'Per contare i giorni che mancano alla partita']); });
  CFG.SQUADRE.forEach(function (q) { if (!(('Giorni di allenamento ' + q.n) in gia)) nuove.push(['Giorni di allenamento ' + q.n, q.allena, 'Per contare presenze e assenze']); });
  if (nuove.length) accoda_(imp, nuove); CacheService.getScriptCache().remove('allena');
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('FUTSAFE')
    .addItem('Invia adesso le novità', 'inviaNovita')
    .addItem('Invia adesso tutti i report', 'inviaTutti')
    .addSeparator()
    .addItem('Nuovo PIN per un giocatore', 'nuovoPin')
    .addItem('Elimina un giocatore e i suoi dati', 'eliminaAtleta')
    .addSeparator()
    .addItem('Chiudi gli accessi all\'area preparatore', 'chiudiAccessi')
    .addToUi();
}
function inviaNovita() { var n = report_(false); SpreadsheetApp.getUi().alert(n ? 'Email inviata: totale, PDF per gli allenatori e ' + n + ' singoli.' : 'Nessun dato nuovo dopo l\'ultimo invio.'); }
function inviaTutti() { var n = report_(true); SpreadsheetApp.getUi().alert(n ? 'Email inviata: totale, PDF per gli allenatori e ' + n + ' singoli.' : 'Nessun giocatore registrato.'); }
function invioAutomatico() { report_(false, daChiudere_()); }

/* un solo giocatore a partire da nome e cognome, dal solo cognome o dal codice interno; altrimenti dice perché e torna null */
function cercaUno_(ui, titolo, domanda) {
  var r = ui.prompt(titolo, domanda, ui.ButtonSet.OK_CANCEL); if (r.getSelectedButton() !== ui.Button.OK) return null;
  var t = String(r.getResponseText()).trim(), v = trova_(righe_(chiave_()), t);
  if (v.length === 1) return v[0];
  ui.alert(v.length ? 'Ce n\'è più di uno. Riprova scrivendo il codice tra parentesi:\n' + v.map(function (x) { return x[1] + ' ' + x[2] + ', ' + x[3] + ', ' + x[4] + ' (' + x[0] + ')'; }).join('\n') : 'Nessun giocatore trovato: ' + t);
  return null;
}
function trova_(v, t) {
  var id = t.toUpperCase(), q = t.split(/\s+/).map(lettere_).filter(String), per = v.filter(function (x) { return x[0] === id; }); if (per.length || !q.length) return per;
  var tutto = q.join(''), pari = v.filter(function (x) { var n = lettere_(x[1]), c = lettere_(x[2]); return n + c === tutto || c + n === tutto; }); if (pari.length) return pari;
  return v.filter(function (x) { var w = (x[1] + ' ' + x[2]).split(/\s+/).map(lettere_); return q.every(function (p) { return w.indexOf(p) >= 0; }); });
}
function nuovoPin() {
  var ui = SpreadsheetApp.getUi(), x = cercaUno_(ui, 'Nuovo PIN', 'Nome e cognome del giocatore:'); if (!x) return;
  ui.alert('Nuovo PIN di ' + x[1] + ' ' + x[2] + ': ' + pinNuovo_(x) + '\nDaglielo a voce: non viene salvato in chiaro.');
}
/* x: riga del foglio Chiave. Il PIN nuovo fa uscire il giocatore dai telefoni in cui era entrato */
function pinNuovo_(x) {
  var pin; do pin = ('000' + Math.floor(Math.random() * 10000)).slice(-4); while (pinFacile_(pin, x[4]));
  var sale = casuale_(8);
  sotto_(function () { var sh = chiave_(); riscrivi_(sh, indice_(sh, 0, x[0]) + 2, 9, [sale + ':' + sha_(sale + pin), '']); }); dimentica_(x[0]); freniPin_(x[1], x[2]).forEach(function (f) { f.azzera(); });
  return pin;
}
function chiudiAccessi() { PropertiesService.getScriptProperties().deleteProperty('STAFF'); SpreadsheetApp.getUi().alert('Accessi chiusi. Per rientrare chiedi un link nuovo dal sito.'); }
function eliminaAtleta() {
  var ui = SpreadsheetApp.getUi(), x = cercaUno_(ui, 'Elimina un giocatore', 'Nome e cognome del giocatore:'); if (!x) return;
  if (ui.alert('Eliminare ' + x[1] + ' ' + x[2] + ', ' + x[3] + '?', 'Nome, scheda, sedute, salti, check, infortuni e presenze vengono cancellati per sempre.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var n = sotto_(function () { return elimina_(x[0]); }); ui.alert(x[1] + ' ' + x[2] + ' eliminato (' + n + ' righe).');
}
function elimina_(id) {
  var n = 0; dimentica_(id);
  [[chiave_(), 0], [foglio_('Profili'), 0], [foglio_('Sedute'), 1], [foglio_('CMJ'), 2], [foglio_('Wellness'), 1], [foglio_('Infortuni'), 1], [foglio_('Presenze'), 1]].forEach(function (c) {
    var v = righe_(c[0]); for (var i = v.length - 1; i >= 0; i--) if (v[i][c[1]] === id) { c[0].deleteRow(i + 2); n++; }
  });
  return n;
}

/* ================= fogli ================= */

function prepara_(ss, nome, testa) {
  var sh = ss.getSheetByName(nome) || ss.insertSheet(nome);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, sh.getMaxRows(), testa.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, testa.length).setValues([testa]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  /* fogli creati da una versione precedente: si aggiungono in fondo solo le colonne che mancano */
  var c = sh.getLastColumn(); if (c < testa.length) { sh.getRange(1, c + 1, sh.getMaxRows(), testa.length - c).setNumberFormat('@'); sh.getRange(1, c + 1, 1, testa.length - c).setValues([testa.slice(c)]).setFontWeight('bold'); }
  return sh;
}
/* un solo collegamento per foglio in ogni esecuzione, e scritture confermate subito con flush: aprendo due volte lo stesso foglio
   il secondo collegamento può non vedere ancora quello che ha scritto il primo */
var APERTI = {};
function apri_(k) { return APERTI[k] || (APERTI[k] = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty(k))); }
function dati_() { return apri_('DATI'); }
/* una scheda aggiunta da un aggiornamento nasce al primo salvataggio: fino ad allora si legge come vuota */
function foglio_(n) { var d = dati_(); return d.getSheetByName(n) || (DENTRO && FOGLI[n] ? prepara_(d, n, FOGLI[n]) : null); }
function chiave_() { return apri_('CHIAVE').getSheetByName('Chiave'); }
/* tutto come testo: i Fogli a volte trasformano date e numeri anche in colonne di testo */
function righe_(sh) {
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getDataRange().getValues().slice(1).map(function (r) {
    return r.map(function (v) { return v instanceof Date ? Utilities.formatDate(v, CFG.TZ, 'yyyy-MM-dd') : typeof v === 'number' ? v : String(v); });
  });
}
function indice_(sh, col, val) { var v = righe_(sh); for (var i = 0; i < v.length; i++) if (v[i][col] === val) return i; return -1; }
/* nome del foglio, non il foglio: va aperto dopo l'attesa del turno, mai prima (vedi sotto_) */
function aggiungi_(n, r) { sotto_(function () { (n === 'Chiave' ? chiave_() : foglio_(n)).appendRow(testi_(r)); }); }
/* più righe in una volta sola; da chiamare dentro sotto_ */
function accoda_(sh, v) { var u = sh.getLastRow(), m = sh.getMaxRows(); if (u + v.length > m) sh.insertRowsAfter(m, u + v.length - m + 50); sh.getRange(u + 1, 1, v.length, v[0].length).setValues(v.map(testi_)); }
function riscrivi_(sh, riga, col, r) { sh.getRange(riga, col, 1, r.length).setValues([testi_(r)]); }
/* l'apostrofo davanti tiene il valore come testo: niente date, numeri o formule trasformati dai Fogli */
function testi_(r) { return r.map(function (v) { v = v === null || v === undefined ? '' : String(v); return v === '' ? '' : "'" + v; }); }
/* se una risposta si perde e il telefono ripete l'invio, lo stesso riferimento dello stesso atleta conta una volta sola */
var RIF = { Sedute: [1, 8], CMJ: [2, 10], Wellness: [1, 8], Infortuni: [1, 0], Presenze: [1, 6] };
function leggi_(n) { return uniche_(n, righe_(foglio_(n))); }
function uniche_(n, v) { var c = RIF[n], visti = {}; return v.filter(function (r) { var k = r[c[0]] + ' ' + r[c[1]]; if (!r[c[1]]) return true; if (visti[k]) return false; return visti[k] = true; }); }
function impostazioni_() { var o = {}; righe_(foglio_('Impostazioni')).forEach(function (r) { o[r[0]] = String(r[1]).trim(); }); return o; }
function num_(v) { return typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.')); }

/* ================= richieste dal sito ================= */

function doGet() { return json_({ ok: true, servizio: 'FUTSAFE Taurinense', versione: VERSIONE }); }
function doPost(e) {
  var r;
  try {
    var q = JSON.parse(e.postData.contents), v = function (o) { return Object.prototype.hasOwnProperty.call(o, q.azione) ? o[q.azione] : null; };
    var f = v({ registra: registra_, accedi: accedi_, home: home_, seduta: seduta_, cmj: cmj_, wellness: wellness_, infortunio: infortunio_, rientro: rientro_, assenza: assenza_, staffLink: staffLink_, staffEntra: staffEntra_ });
    var g = v({ staffElenco: staffElenco_, staffScheda: staffScheda_, staffSalva: staffSalva_, staffElimina: staffElimina_, staffPin: staffPin_, staffRegistro: staffRegistro_, staffAppello: staffAppello_, staffNome: staffNome_, staffEsci: staffEsci_ });      // solo per il preparatore
    r = f ? f(q) : g ? staffOk_(q) ? g(q) : no_('staff', 'L\'accesso è scaduto: fatti mandare un link nuovo.') : no_('richiesta', 'Richiesta non riconosciuta.');
  } catch (x) {
    console.error(x && x.stack || x);
    r = no_('errore', 'Il servizio non ha risposto come previsto. Riprova tra un minuto.');
  }
  return json_(r);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function no_(err, msg) { return { ok: false, err: err, msg: msg }; }
/* Tutte le scritture passano di qui, una alla volta. Senza, due esecuzioni contemporanee si accodano alla stessa ultima riga e una copre l'altra:
   provato con 20 salvataggi insieme, ne restavano 7. Dentro si fa solo il minimo, per non far aspettare gli altri (circa mezzo secondo l'uno).
   Il primo flush fa dimenticare le letture fatte prima dell'attesa: nella stessa esecuzione Google ridà quelle, anche riaprendo il foglio. */
var DENTRO = false;
function sotto_(f) {
  if (DENTRO) return f();
  var l = LockService.getScriptLock(); l.waitLock(30000); DENTRO = true; APERTI = {};
  try { SpreadsheetApp.flush(); var r = f(); SpreadsheetApp.flush(); return r; } finally { DENTRO = false; l.releaseLock(); }
}
function freno_(k, max, sec) {
  var c = CacheService.getScriptCache(), n = +(c.get(k) || 0);
  return { pieno: n >= max, colma: n + 1 === max, segna: function () { c.put(k, String(n + 1), sec || 900); }, azzera: function () { c.remove(k); } };
}
/* I compagni conoscono il nome, quindi a proteggere i dati è il PIN: 5 errori fermano per 15 minuti, 15 per 6 ore.
   Si conta sul nome scritto, che esista o no: dalla risposta non si capisce chi è registrato. */
function freniPin_(nome, cognome) { var k = [lettere_(nome), lettere_(cognome)].sort().join('.').slice(0, 90); return [freno_('pin' + k, 5), freno_('pin6' + k, 15, 21600)]; }
function pinFacile_(p, anno) { return /^(\d)\1{3}$/.test(p) || '01234567890'.indexOf(p) >= 0 || '09876543210'.indexOf(p) >= 0 || p === String(anno); }
/* solo le lettere, senza accenti, spazi e apostrofi: «D’Angelò» e «dangelo» sono la stessa persona */
var LETTERE = { '\u0142': 'l', '\u0141': 'L', '\u0111': 'd', '\u0110': 'D', '\u0131': 'i', '\u0259': 'e', '\u018f': 'E', '\u0127': 'h', '\u0126': 'H', '\u0167': 't', '\u0166': 'T', '\u014b': 'n', '\u014a': 'N', '\u0153': 'oe', '\u0152': 'OE', '\u00f8': 'o', '\u00d8': 'O', '\u00e6': 'ae', '\u00c6': 'AE', '\u00df': 'ss', '\u00f0': 'd', '\u00d0': 'D', '\u00fe': 'th', '\u00de': 'Th' };
function piane_(s) { return String(s === undefined || s === null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x00-\x7f]/g, function (c) { return LETTERE[c] || ''; }); }
function lettere_(s) { return piane_(s).toLowerCase().replace(/[^a-z]/g, ''); }
function stesso_(r, nome, cognome) { var a = lettere_(r[1]), b = lettere_(r[2]), n = lettere_(nome), c = lettere_(cognome); return !!(n && c) && (a === n && b === c || a === c && b === n); }
/* «marco rossi» e «MARCO ROSSI» diventano «Marco Rossi»; se ci sono già maiuscole e minuscole resta com'è scritto */
function nome_(v) { return maiuscole_(testo_(String(v === undefined || v === null ? '' : v).replace(/[^\p{L}\p{M}'\u2019 .-]+/gu, ' '), 40)); }
function maiuscole_(s) { return s !== s.toLowerCase() && s !== s.toUpperCase() ? s : s.toLowerCase().replace(/(^|[\s'\u2019-])(\S)/g, function (_, a, b) { return a + b.toUpperCase(); }); }
function giocatore_(r) { return (r[2] + ' ' + r[1]).trim(); }                // riga del foglio Chiave: «Rossi Marco»
/* La giornata finisce alle 5 del mattino, qui e nel sito: dopo mezzanotte «oggi» è ancora la sera dell'allenamento */
function oggi_() { return Utilities.formatDate(new Date(Date.now() - CFG.FINE_GIORNATA * 36e5), CFG.TZ, 'yyyy-MM-dd'); }
function calendario_() { return Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd'); }
/* una pagina vecchia, rimasta aperta dopo mezzanotte, manda come «oggi» la data del calendario */
function giornata_(d) { d = String(d || ''); return d === calendario_() ? oggi_() : d; }
/* la giornata raccontata dall'invio automatico: di mattina quella prima, che è finita; più tardi quella in corso */
function daChiudere_() { var h = +Utilities.formatDate(new Date(), CFG.TZ, 'HH'); return h >= CFG.FINE_GIORNATA && h < 12 ? data_(giorno_(oggi_()) - 1) : oggi_(); }
function adesso_() { return Utilities.formatDate(new Date(), CFG.TZ, 'yyyy-MM-dd HH:mm:ss'); }
function testo_(v, max) { return String(v === undefined || v === null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max); }
function tra_(v, a, b) { v = num_(v); return v >= a && v <= b ? v : NaN; }
function casuale_(n) { var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = '', h = ''; while (s.length < n) { h = Utilities.getUuid().replace(/-/g, ''); for (var i = 0; i + 1 < h.length && s.length < n; i += 2) { var b = parseInt(h.substr(i, 2), 16); if (b < 248 && i !== 12 && i !== 16) s += A.charAt(b % 31); } } return s; }
function sha_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join(''); }
function squadra_(k) { return CFG.SQUADRE.filter(function (q) { return q.k === k; })[0]; }

/* controlli uguali per chi si registra e per il preparatore che corregge una scheda */
function persona_(q) {
  var anno0 = +oggi_().slice(0, 4), o = { ok: true, nome: nome_(q.nome), cognome: nome_(q.cognome), anno: Math.round(tra_(q.anno, 1950, anno0 - 14)), peso: tra_(q.peso, 35, 160), alt: tra_(q.altezza, 130, 220), ora: q.ora, ore: tra_(q.ore, 2, 14), qualita: q.qualita };
  if (lettere_(o.nome).length < 2) return no_('nome', 'Scrivi il nome con le lettere del nostro alfabeto.');
  if (lettere_(o.cognome).length < 2) return no_('cognome', 'Scrivi il cognome con le lettere del nostro alfabeto.');
  if (!o.anno) return no_('anno', 'Controlla l\'anno di nascita: servono almeno 14 anni.');
  if (!o.peso) return no_('peso', 'Controlla il peso: tra 35 e 160 kg.');
  if (!o.alt) return no_('altezza', 'Controlla l\'altezza: in centimetri, tra 130 e 220.');
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(o.ora || '')) return no_('ora', 'Controlla l\'ora di andare a dormire.');
  if (!o.ore) return no_('ore', 'Controlla le ore di sonno.');
  if (o.qualita !== 'bene' && o.qualita !== 'male') return no_('qualita', 'Scegli bene o male.');
  return o;
}
var PIN_FACILE = 'Questo PIN è facile da indovinare: niente anno di nascita, 1234 o quattro cifre uguali.';
function registra_(q) {
  var sq = squadra_(q.squadra); if (!sq) return no_('squadra', 'Scegli la squadra.');
  var p = persona_(q); if (!p.ok) return p;
  var oggi = oggi_(), anno0 = +oggi.slice(0, 4), nome = p.nome, cognome = p.cognome, anno = p.anno;
  if (!/^\d{4}$/.test(q.pin || '')) return no_('pin', 'Il PIN è di 4 cifre.');
  if (pinFacile_(q.pin, anno)) return no_('pin', PIN_FACILE);
  if (q.consenso !== true) return no_('consenso', 'Serve il consenso per registrarsi.');
  var diff = anno0 - anno, minore = diff < 18 || (diff === 18 && q.maggiorenne !== true);
  if (minore && q.genitore !== true) return no_('genitore', 'Se hai meno di 18 anni serve anche il consenso di un genitore.');
  var vecchi = [], inf = dichiarato_(q.infortuni, function () {
    vecchi = (Array.isArray(q.elencoInfortuni) ? q.elencoInfortuni : []).slice(0, 12).map(function (x) { var l = luogo_(x); return l && { l: l, anno: Math.round(tra_(x.anno, 1990, anno0)) || '', tipo: TIPI[x.tipo] ? x.tipo : 'boh', stop: Math.round(tra_(x.stop, 0, 6)), nota: testo_(x.nota, 160) }; }).filter(Boolean);
    return vecchi.map(function (x) { return [nomeArea_(x.l.area, x.l.lato, x.l.vista) + ': ' + TIPI[x.tipo][0], x.anno, x.stop >= 0 ? FASCE[x.stop][1] + (x.stop ? ' fermo' : ' persi') : '', x.nota].filter(String).join(', '); }).join('; ');
  });
  var pat = dichiarato_(q.patologie, function () { return testo_(q.testoPatologie, 500); });
  if (inf === null) return no_('infortuni', 'Aggiungi almeno un infortunio, oppure scegli un\'altra risposta.');
  if (pat === null) return no_('patologie', 'Scrivi la patologia, oppure scegli un\'altra risposta.');

  var ora = adesso_(), g = giocatore_(['', nome, cognome]), scheda = function (id) {
    vecchi.forEach(function (x, i) { aggiungi_('Infortuni', ['pre' + i, id, sq.k, 'pregresso', x.anno, x.l.area, x.l.lato, x.l.vista, TIPI[x.tipo][0], TIPI[x.tipo][1], '', '', '', '', '', '', '', '', '', x.stop >= 0 ? FASCE[x.stop][1] : '', x.nota, ora, ora, g]); });
    aggiungi_('Profili', [id, sq.k, ora, anno, p.peso, p.alt, inf, pat, p.ora, p.ore, p.qualita, g]);
  };
  var c = sotto_(function () {
    var ks = chiave_(), k = righe_(ks), omonimi = k.filter(function (r) { return stesso_(r, nome, cognome); });
    if (omonimi.some(function (r) { return +r[4] === anno; })) return { gia: true };
    /* registrarsi è libero: un limite ferma chi ne crea a raffica, e i tentativi con il nome di un altro contano come PIN sbagliati */
    var fr = freno_('reg', 60); if (fr.pieno) return no_('attendi', 'Troppe registrazioni in poco tempo. Riprova tra 15 minuti.');
    if (omonimi.length) { var fp = freniPin_(nome, cognome); if (fp[0].pieno || fp[1].pieno) return no_('attendi', 'Troppi tentativi. Riprova tra 15 minuti.'); fp.forEach(function (f) { f.segna(); }); }
    if (omonimi.some(function (r) { return pinDi_(r, q.pin); })) return no_('pin', 'Scegli un altro PIN.');      // stesso nome e stesso PIN: non si saprebbe chi sta entrando
    var usati = {}, liberi = []; k.forEach(function (r) { usati[r[0]] = 1; });
    for (var i = 10; i < 100; i++) if (!usati[sq.k + '-' + i]) liberi.push(i);
    if (!liberi.length) return no_('piena', 'Non ci sono più codici liberi per questa squadra. Avvisa il preparatore.');
    var id = sq.k + '-' + liberi[Math.floor(Math.random() * liberi.length)], sale = casuale_(8), tok = casuale_(32);
    aggiungi_('Chiave', [id, nome, cognome, sq.n, anno, minore ? 'sì' : 'no', minore ? 'da verificare' : '-', ora, sale + ':' + sha_(sale + q.pin), sha_(tok)]);
    scheda(id); fr.segna();
    return { ok: true, id: id, token: tok, squadra: sq.n, nome: nome + ' ' + cognome };
  });
  /* già registrato con lo stesso PIN: la risposta di prima si era persa, quindi entra */
  if (c.gia) {
    c = accedi_({ nome: nome, cognome: cognome, pin: q.pin }); if (c.err === 'accesso') return no_('gia', 'Risulti già registrato: torna all\'inizio, tocca «Sono già registrato» ed entra con nome, cognome e PIN. Se hai perso il PIN chiedilo al preparatore.');
    if (c.ok && indice_(foglio_('Profili'), 0, c.id) < 0) sotto_(function () { if (indice_(foglio_('Profili'), 0, c.id) < 0) scheda(c.id); });
  }
  if (!c.ok) return c;
  c.stato = c.stato || { oggi: oggi, wellness: null, infortuni: [], sedute: [], cmj: null, check: [], mancano: [], assenze: [], allena: siAllena_(sq.k, oggi) };
  return c;
}
/* 'no' | 'si' | 'nd': null se ha detto sì senza scrivere niente */
function dichiarato_(r, f) { if (r === 'no') return 'nessuno'; if (r !== 'si') return 'preferisce non dirlo'; return f() || null; }

function pinDi_(r, pin) { var p = String(r[8]).split(':'); return p.length === 2 && sha_(p[0] + String(pin || '')) === p[1]; }
function accedi_(q) {
  if (!lettere_(q.nome)) return no_('nome', 'Scrivi il nome.'); if (!lettere_(q.cognome)) return no_('cognome', 'Scrivi il cognome.');
  var fr = freniPin_(q.nome, q.cognome), k = '';
  if (fr[1].pieno) return no_('attendi', 'Troppi tentativi. Chiedi un PIN nuovo al preparatore, oppure riprova più tardi.');
  if (fr[0].pieno) return no_('attendi', 'Troppi tentativi. Riprova tra 15 minuti.');
  var r = sotto_(function () {
    var sh = chiave_(), v = righe_(sh), i = -1; v.forEach(function (x, j) { if (i < 0 && stesso_(x, q.nome, q.cognome) && pinDi_(x, q.pin)) i = j; });
    if (i < 0) { fr.forEach(function (f) { f.segna(); }); return no_('accesso', 'Nome, cognome o PIN non corretti.'); }
    fr.forEach(function (f) { f.azzera(); });
    var tok = casuale_(32), tutti = [sha_(tok)].concat(String(v[i][9]).split(' ').filter(String)).slice(0, 3);
    riscrivi_(sh, i + 2, 10, [tutti.join(' ')]); dimentica_(v[i][0]); k = kSquadra_(v[i]);
    return { ok: true, id: v[i][0], token: tok, squadra: v[i][3], nome: v[i][1] + ' ' + v[i][2] };
  });
  if (r.ok) r.stato = stato_({ id: r.id, k: k }); else if (fr[1].colma) avvisaPin_(q);
  return r;
}
/* al quindicesimo errore sullo stesso nome qualcuno potrebbe provare a indovinare: lo sa subito il preparatore */
function avvisaPin_(q) {
  var x = righe_(chiave_()).filter(function (r) { return stesso_(r, q.nome, q.cognome); })[0], f = freno_('avvisi', 3, 21600); if (!x || f.pieno) return; f.segna();
  try {
    MailApp.sendEmail({ to: impostazioni_()['Email dei report'], name: 'FUTSAFE Taurinense', subject: giocatore_(x) + ', 15 PIN sbagliati',
      body: 'Qualcuno ha provato a entrare come ' + x[1] + ' ' + x[2] + ', ' + x[3] + ', e ha sbagliato il PIN 15 volte. Per 6 ore con quel nome non si entra; chi è già dentro continua.\n\nSe è stato lui, dagli un PIN nuovo dall\'area preparatore del sito. Se non è stato lui, un compagno potrebbe provare a leggere i suoi dati: parlane con la squadra.' });
  } catch (e) { console.error(e && e.stack || e); }
}
function chi_(q) {
  var id = testo_(q.id, 12), t = String(q.token || ''); if (t.length !== 32) return null;
  var h = sha_(t), a = { id: id }, m = CacheService.getScriptCache(), v = m.get('acc' + id) || '';
  /* in memoria: impronte degli accessi | squadra | «Rossi Marco» | «Marco Rossi» */
  var c = function (s) { var p = s.split('|'); if (p.length !== 4 || p[0].split(' ').indexOf(h) < 0) return false; a.k = p[1]; a.g = p[2]; a.n = p[3]; return true; };
  if (c(v)) return a;                                                     // visto da poco: si evita di riaprire il foglio Chiave
  var r = righe_(chiave_()).filter(function (x) { return x[0] === id; })[0]; if (!r || !c(v = [r[9], kSquadra_(r), giocatore_(r), r[1] + ' ' + r[2]].map(function (x) { return String(x).replace(/\|/g, ' '); }).join('|'))) return null;
  m.put('acc' + id, v, 1200); return a;
}
/* r: riga del foglio Chiave */
function kSquadra_(r) { return (CFG.SQUADRE.filter(function (q) { return q.n === r[3]; })[0] || { k: String(r[0]).replace(/-\d+$/, '') }).k; }
function modulo_(r) { return /^s[iì]$/i.test(String(r[6]).trim()); }
/* il nome nel PDF dell'allenatore. Vuoto: si vede; «tolto» dal preparatore; «modulo»: minorenne, manca il modulo firmato dal genitore */
function velo_(r) { return /^no$/i.test(String(r[10] || '').trim()) ? 'tolto' : r[5] === 'sì' && !modulo_(r) ? 'modulo' : ''; }
function dimentica_(id) { CacheService.getScriptCache().remove('acc' + id); }
var FUORI = function () { return no_('fuori', 'Entra di nuovo con nome, cognome e PIN.'); };

/* a: { id, k }; gia: righe appena lette o scritte in questa richiesta, da non rileggere.
   check: giorni in cui ha già detto come stava; mancano: allenamenti di squadra dell'ultima settimana di cui non si sa se c'era */
function stato_(a, gia) {
  var id = a.id, oggi = oggi_(), lun = lunedi_(oggi), dal = data_(giorno_(oggi) - CFG.GIORNI_INDIETRO), leggi = function (n) { return gia && gia[n] ? uniche_(n, gia[n]) : leggi_(n); };
  var S = leggi('Sedute'), s = S.filter(function (r) { return r[1] === id; }).sort(function (a, b) { return a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : a[7] < b[7] ? 1 : -1; }), ses = {}; s.forEach(function (r) { ses[r[0]] = 1; });
  var c = leggi('CMJ').filter(function (r) { return r[2] === id && r[1] === lun; })[0];
  var inf = leggi('Infortuni').filter(function (r) { return r[1] === id && r[3] === 'stagione'; }).map(riga_);
  var W = leggi('Wellness').filter(function (r) { return r[1] === id && r[0] >= dal; }), w = W.filter(function (r) { return r[0] === oggi; }).pop();
  var P = leggi('Presenze'), persi = appelli_(S, P, a.k, allenaSito_()[a.k] || []).filter(function (x) { return x.si && x.data >= dal && x.data < oggi && presenza_(x, id, ses, inf) === 'q'; });
  return {
    oggi: oggi, wellness: w ? { sonno: num_(w[3]), dolori: num_(w[4]), umore: num_(w[5]) } : null,
    infortuni: inf.filter(function (x) { return !x.rientro; }).map(function (x) { return { rif: x.rif, nome: nomeArea_(x.area, x.lato, x.vista), tipo: x.tipo, data: x.data, stato: x.disp }; }),
    sedute: s.slice(0, 6).map(function (r) { return { data: r[0], tipo: r[3], minuti: num_(r[4]), rpe: num_(r[5]), carico: num_(r[6]) }; }), cmj: c ? { data: c[0], salti: [num_(c[4]), num_(c[5]), num_(c[6])] } : null,
    check: W.map(function (r) { return r[0]; }), mancano: persi.map(function (x) { return x.data; }).reverse(), allena: siAllena_(a.k, oggi),
    assenze: P.filter(function (r) { return r[1] === id && r[4] === 'giocatore' && r[0] >= dal && !ses[r[0]]; }).map(function (r) { return r[0]; })
  };
}
function home_(q) { var a = chi_(q); return a ? { ok: true, nome: a.n, squadra: squadra_(a.k).n, stato: stato_(a) } : FUORI(); }

function seduta_(q) {
  var a = chi_(q); if (!a) return FUORI();
  var oggi = oggi_(), data = giornata_(q.data), g = /^\d{4}-\d\d-\d\d$/.test(data) ? giorno_(oggi) - giorno_(data) : NaN;
  if (!(g >= 0 && g <= CFG.GIORNI_INDIETRO)) return no_('data', 'Si può inserire una seduta fino a ' + CFG.GIORNI_INDIETRO + ' giorni fa.');
  var tipo = q.tipo === 'Partita' ? 'Partita' : q.tipo === 'Allenamento' ? 'Allenamento' : null; if (!tipo) return no_('tipo', 'Scegli allenamento o partita.');
  var min = Math.round(tra_(q.minuti, 1, 240)); if (!min) return no_('minuti', 'Controlla i minuti: tra 1 e 240.');
  var rpe = q.rpe === null || q.rpe === '' ? NaN : num_(q.rpe); if (RPE_OK.indexOf(rpe) < 0) return no_('rpe', 'Scegli un valore della scala.');
  var rif = testo_(q.rif, 40), r = [data, a.id, a.k, tipo, min, rpe, Math.round(min * rpe * 10) / 10, adesso_(), rif, a.g];
  var v = righe_(foglio_('Sedute')), mie = v.filter(function (x) { return x[1] === a.id; }), nel = mie.filter(function (x) { return x[0] === data; }), uguale = nel.filter(function (x) { return x[3] === tipo; }).pop();
  if (rif && mie.some(function (x) { return x[8] === rif; })) return { ok: true, stato: stato_(a, { Sedute: v }) };
  /* senza sonno, dolori e umore di quel giorno la seduta non passa: se il check non c'è già, arriva insieme alla seduta */
  var t = righe_(foglio_('Wellness')), w = null;
  if (!t.some(function (x) { return x[1] === a.id && x[0] === data; })) {
    var voti = voti_(q), manca = voti.indexOf(0); if (manca >= 0) return no_(VOCI[manca], 'Mancano sonno, dolori muscolari o umore: senza, la seduta non si invia. Se non vedi le domande, ricarica la pagina.');
    w = [data, a.id, a.k].concat(voti, [somma_(voti), adesso_(), rif ? rif + 'w' : '', a.g]);
  }
  if (uguale && q.modo !== 'sostituisci' && q.modo !== 'aggiungi') return { ok: false, err: 'doppia', msg: 'Hai già inserito un dato uguale per questo giorno.', prima: { minuti: num_(uguale[4]), rpe: num_(uguale[5]) } };
  if (uguale && q.modo === 'sostituisci') {
    sotto_(function () { if (w) aggiungi_('Wellness', w); var sh = foglio_('Sedute'), i = -1; righe_(sh).forEach(function (x, j) { if (x[1] === a.id && x[0] === data && x[3] === tipo) i = j; }); if (i < 0) aggiungi_('Sedute', r); else riscrivi_(sh, i + 2, 1, r); });
    return { ok: true, stato: stato_(a) };
  }
  if (nel.length >= 4) return no_('troppe', 'Per questo giorno ci sono già 4 sedute.');
  sotto_(function () { if (w) aggiungi_('Wellness', w); aggiungi_('Sedute', r); });
  return { ok: true, stato: stato_(a, { Sedute: v.concat([r]), Wellness: w ? t.concat([w]) : t }) };
}

function cmj_(q) {
  var a = chi_(q); if (!a) return FUORI();
  var s = (Array.isArray(q.salti) ? q.salti : []).map(function (x) { return Math.round(tra_(x, 5, 90) * 10) / 10; });
  if (s.length !== 3 || !s.every(function (x) { return x > 0; })) return no_('salti', 'Servono tre altezze in centimetri, tra 5 e 90.');
  var oggi = oggi_(), lun = lunedi_(oggi), r = [oggi, lun, a.id, a.k].concat(s, [Math.round(media_(s) * 10) / 10, Math.max.apply(null, s), adesso_(), testo_(q.rif, 40), a.g]);
  var v = righe_(foglio_('CMJ')), gia = v.filter(function (x) { return x[2] === a.id && x[1] === lun; }).pop();
  if (gia && r[10] && gia[10] === r[10]) return { ok: true, stato: stato_(a, { CMJ: v }) };
  if (gia && !(gia[0] === oggi && q.modo === 'sostituisci')) return no_(gia[0] === oggi ? 'doppia' : 'fatto', 'I tre salti di questa settimana ci sono già. I prossimi da lunedì.');
  if (gia) {
    sotto_(function () { var sh = foglio_('CMJ'), i = -1; righe_(sh).forEach(function (x, j) { if (x[2] === a.id && x[1] === lun) i = j; }); if (i < 0) aggiungi_('CMJ', r); else riscrivi_(sh, i + 2, 1, r); });
    return { ok: true, stato: stato_(a) };
  }
  aggiungi_('CMJ', r);
  return { ok: true, stato: stato_(a, { CMJ: v.concat([r]) }) };
}

/* Check quotidiano: sonno, dolori muscolari e umore, voci della scala a 5 punti di McLean et al. (2010), tradotte. 5 è sempre il meglio */
var VOCI = ['sonno', 'dolori', 'umore'];
function voti_(q) { return VOCI.map(function (k) { var v = num_(q[k]); return v >= 1 && v <= 5 && v % 1 === 0 ? v : 0; }); }
function wellness_(q) {
  var a = chi_(q); if (!a) return FUORI();
  var v = voti_(q), manca = v.indexOf(0); if (manca >= 0) return no_(VOCI[manca], 'Scegli una risposta.');
  var oggi = oggi_(), rif = testo_(q.rif, 40), r = [oggi, a.id, a.k].concat(v, [somma_(v), adesso_(), rif, a.g]);
  var t = righe_(foglio_('Wellness')), mio = function (x) { return x[1] === a.id && x[0] === oggi; }, gia = t.filter(mio).pop();
  if (gia && rif && gia[8] === rif) return { ok: true, stato: stato_(a, { Wellness: t }) };
  if (gia && q.modo !== 'sostituisci') return no_('doppia', 'Il check di oggi c\'è già: puoi correggerlo dalla pagina iniziale.');
  if (gia) {
    sotto_(function () { var sh = foglio_('Wellness'), i = -1; righe_(sh).forEach(function (x, j) { if (mio(x)) i = j; }); if (i < 0) aggiungi_('Wellness', r); else riscrivi_(sh, i + 2, 1, r); });
    return { ok: true, stato: stato_(a) };
  }
  aggiungi_('Wellness', r);
  return { ok: true, stato: stato_(a, { Wellness: t.concat([r]) }) };
}

/* ================= presenze ================= */
/* Si contano da sole: chi inserisce la seduta c'era. Un giorno vale come allenamento della squadra se lo inseriscono almeno 3 giocatori,
   5 nei giorni in cui di solito non ci si allena: così festivi, allenamenti saltati e lavoro a casa di uno o due non diventano assenze per gli altri.
   Chi non scrive niente resta «non ha risposto»: può essere assente o essersi dimenticato, e il sito glielo chiede quando torna.
   Vale prima la correzione del preparatore, poi la seduta, poi l'infortunio da fermo, poi il «non c'ero» del giocatore.
   Le partite non danno assenze: chi non entra in campo non può inserirle, quindi si contano solo quelle giocate.
   Nel foglio Presenze sta solo quello che le sedute non dicono: i «non c'ero» e le correzioni del preparatore
   (ID «squadra»: quel giorno si conta o non si conta). */
function giorniIn_(s) { s = piane_(s).toLowerCase(); return SETT.map(function (g, i) { return s.indexOf(piane_(g)) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; }); }
function allena_(c) { c = c || impostazioni_(); var o = {}; CFG.SQUADRE.forEach(function (q) { var g = giorniIn_(c['Giorni di allenamento ' + q.n]); o[q.k] = g.length ? g : giorniIn_(q.allena); }); return o; }
/* per il sito: riletti dal foglio al massimo ogni 10 minuti */
function allenaSito_() { var m = CacheService.getScriptCache(), v = m.get('allena'); if (v) return JSON.parse(v); var o = allena_(); m.put('allena', JSON.stringify(o), 600); return o; }
function feriale_(d) { return (giorno_(d) + 4) % 7; }                                // 0 = domenica
function siAllena_(k, d) { return (allenaSito_()[k] || []).indexOf(feriale_(d)) >= 0; }
/* sed e pre: righe dei fogli Sedute e Presenze. Un elemento per ogni giorno in cui c'è qualcosa, dal più vecchio; si: conta come allenamento */
function appelli_(sed, pre, k, giorni) {
  var o = {}, di = function (d) { return o[d] || (o[d] = { data: d, solito: giorni.indexOf(feriale_(d)) >= 0, chi: {}, n: 0, detto: {}, mano: {}, conta: '' }); };
  sed.forEach(function (r) { if (r[2] !== k || r[3] !== 'Allenamento') return; var x = di(r[0]); if (!x.chi[r[1]]) { x.chi[r[1]] = 1; x.n++; } });
  pre.forEach(function (r) { if (r[2] !== k) return; var x = di(r[0]); if (r[1] === 'squadra') x.conta = r[3]; else if (r[4] === 'preparatore') x.mano[r[1]] = r[3]; else x.detto[r[1]] = 1; });
  return Object.keys(o).sort().map(function (d) { var x = o[d]; x.si = x.conta ? x.conta === 'si conta' : x.n >= (x.solito ? CFG.MIN_ALLENAMENTO : CFG.MIN_ALTRO_GIORNO) || Object.keys(x.mano).length > 0; return x; });
}
/* c: c'era; a: assente; i: fermo per infortunio; q: non ha risposto. ses: giorni in cui ha inserito una seduta */
function presenza_(x, id, ses, inf) {
  var m = x.mano[id]; if (m === 'presente' || !m && ses[x.data]) return 'c';
  if (inf.some(function (f) { return !f.passato && f.data <= x.data && (f.rientro ? x.data < f.rientro : f.disp === DISPONIBILE.fermo); })) return 'i';
  return m || x.detto[id] ? 'a' : 'q';
}
/* gli allenamenti di un giocatore da quando inserisce i dati (dal); w: quello della giornata in corso, se non l'ha ancora inserito */
function presenzeDi_(id, app, ses, inf, dal, oggi) {
  return app.filter(function (x) { return x.si && x.data <= oggi && (x.data >= dal || x.mano[id]); }).map(function (x) { var s = presenza_(x, id, ses, inf); return { data: x.data, s: s === 'q' && x.data === oggi ? 'w' : s }; });
}
function conta_(v) { var o = { c: 0, a: 0, i: 0, q: 0 }; v.forEach(function (x) { if (x.s !== 'w') o[x.s]++; }); o.su = o.c + o.a + o.i + o.q; return o; }
/* allenamenti saltati di fila, fino all'ultimo; q: quanti senza risposta */
function coda_(v) { var n = 0, q = 0, i; v = v.filter(function (x) { return x.s !== 'w'; }); for (i = v.length - 1; i >= 0 && (v[i].s === 'a' || v[i].s === 'q'); i--) { n++; if (v[i].s === 'q') q++; } return { n: n, q: q }; }
/* allenamento per allenamento, quanti c'erano nella squadra. at: giocatori con le loro presenze */
function appello_(at, app) {
  return app.map(function (x) { var o = { data: x.data, c: 0, a: 0, i: 0, q: 0, w: 0 }; at.forEach(function (a) { a.pres.forEach(function (p) { if (p.data === x.data) o[p.s]++; }); }); o.su = o.c + o.a + o.i + o.q + o.w; return o; }).filter(function (o) { return o.su; });
}

/* il giocatore dice che non c'era: basta un tocco. Se poi inserisce la seduta, vale la seduta */
function assenza_(q) {
  var a = chi_(q); if (!a) return FUORI();
  var oggi = oggi_(), data = giornata_(q.data), g = /^\d{4}-\d\d-\d\d$/.test(data) ? giorno_(oggi) - giorno_(data) : NaN; if (!(g >= 0 && g <= CFG.GIORNI_INDIETRO)) return no_('data', 'Si può segnare un\'assenza fino a ' + CFG.GIORNI_INDIETRO + ' giorni fa.');
  var s = righe_(foglio_('Sedute')); if (s.some(function (x) { return x[1] === a.id && x[0] === data; })) return no_('data', 'Per quel giorno hai già inserito una seduta. Se è sbagliata, dillo al preparatore.');
  var p = righe_(foglio_('Presenze')), r = [data, a.id, a.k, 'assente', 'giocatore', adesso_(), testo_(q.rif, 40), a.g]; if (p.some(function (x) { return x[1] === a.id && x[0] === data && x[4] === 'giocatore'; })) return { ok: true, stato: stato_(a, { Sedute: s, Presenze: p }) };
  aggiungi_('Presenze', r);
  return { ok: true, stato: stato_(a, { Sedute: s, Presenze: p.concat([r]) }) };
}

/* ================= area del preparatore ================= */
/* Si entra con un link mandato all'email dei report: vale 15 minuti e una volta sola, poi quel telefono resta dentro
   senza scadenza, finché non si esce o non si chiudono gli accessi dal menu del foglio. Al massimo 5 telefoni: il sesto fa uscire il più vecchio.
   Nessuna password: chi non legge quella posta non entra. Nelle proprietà dello script restano solo le impronte degli accessi. */
function accessi_() { var v; try { v = JSON.parse(PropertiesService.getScriptProperties().getProperty('STAFF') || '[]'); } catch (x) { v = []; } return v; }
function staffLink_() {
  var f = freno_('slink', 3), g = freno_('slink6', 10, 21600); if (f.pieno || g.pieno) return no_('attendi', 'Ti ho già mandato più link: usa l\'ultimo arrivato, oppure riprova tra un po\'.');
  f.segna(); g.segna(); var t = casuale_(32), u = CFG.SITO + '#staff.' + t;
  CacheService.getScriptCache().put('link' + sha_(t), '1', 900);
  MailApp.sendEmail({ to: impostazioni_()['Email dei report'], name: 'FUTSAFE Taurinense', subject: 'Il tuo link per l\'area preparatore',
    body: 'Toccalo entro 15 minuti, vale una volta sola:\n\n' + u + '\n\nDa lì vedi, correggi ed elimini i dati dei giocatori. Quel telefono resta dentro senza scadenza.\n\nNon inoltrarlo. Se non l\'hai chiesto tu, ignoralo: senza questo link nessuno può entrare.',
    htmlBody: '<p style="font-size:18px"><a href="' + u + '">Entra nell\'area preparatore</a></p><p>Vale 15 minuti e una volta sola. Da lì vedi, correggi ed elimini i dati dei giocatori. Quel telefono resta dentro senza scadenza.</p><p>Non inoltrarlo. Se non l\'hai chiesto tu, ignoralo: senza questo link nessuno può entrare.</p>' });
  return { ok: true };
}
function staffEntra_(q) {
  var t = String(q.t || ''), c = CacheService.getScriptCache(), k = 'link' + sha_(t); if (t.length !== 32 || !c.get(k)) return no_('link', 'Questo link è scaduto o è già stato usato: fattene mandare un altro.');
  c.remove(k); var s = casuale_(32);
  sotto_(function () { PropertiesService.getScriptProperties().setProperty('STAFF', JSON.stringify([{ h: sha_(s), dal: oggi_() }].concat(accessi_()).slice(0, 5))); });
  return { ok: true, token: s };
}
function staffOk_(q) { var t = String(q.token || ''); if (t.length !== 32) return false; var h = sha_(t); return accessi_().some(function (x) { return x.h === h; }); }
function staffEsci_(q) { var h = sha_(String(q.token)); sotto_(function () { PropertiesService.getScriptProperties().setProperty('STAFF', JSON.stringify(accessi_().filter(function (x) { return x.h !== h; }))); }); return { ok: true }; }

var COL_ID = { Sedute: 1, CMJ: 2, Wellness: 1, Infortuni: 1, Presenze: 1 };
/* impronta del contenuto di una riga: si corregge o si elimina solo la riga che si stava guardando, mai un'altra */
function impronta_(r) { return sha_(r.join('\u0001')).slice(0, 24); }
function staffElenco_() {
  var ult = {}, vedi = function (n, d) { righe_(foglio_(n)).forEach(function (r) { var id = r[COL_ID[n]]; if (n === 'Infortuni' && r[3] !== 'stagione') return; if (!ult[id] || r[d] > ult[id]) ult[id] = r[d]; }); };
  vedi('Sedute', 0); vedi('CMJ', 0); vedi('Wellness', 0); vedi('Infortuni', 4);
  return { ok: true, giocatori: righe_(chiave_()).map(function (r) { return { id: r[0], nome: giocatore_(r), anno: num_(r[4]), squadra: kSquadra_(r), ultimo: ult[r[0]] || '', modulo: r[5] === 'sì' && !modulo_(r), o: lettere_(r[2]) + ' ' + lettere_(r[1]) }; }).sort(function (a, b) { return a.o < b.o ? -1 : a.o > b.o ? 1 : 0; }) };
}
function staffScheda_(q) { return scheda_(testo_(q.id, 12)); }
function chiaveDi_(o, f) { return Object.keys(o).filter(function (k) { return f(o[k]); })[0] || ''; }
function scheda_(id) {
  var k = righe_(chiave_()).filter(function (r) { return r[0] === id; })[0]; if (!k) return no_('giocatore', 'Questo giocatore non c\'è più.');
  var p = righe_(foglio_('Profili')).filter(function (r) { return r[0] === id; })[0] || [], T = {}, tutte = function (n) { return T[n] || (T[n] = righe_(foglio_(n))); };
  var di = function (n, f) { return tutte(n).filter(function (r) { return r[COL_ID[n]] === id; }).map(function (r) { var o = f(r); o.k = impronta_(r); return o; }).sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; }); };
  return { ok: true, oggi: oggi_(), presenze: riassunto_(id, kSquadra_(k), uniche_('Sedute', tutte('Sedute')), uniche_('Presenze', tutte('Presenze')), tutte('Infortuni'), p[2]),
    giocatore: { id: id, nome: k[1], cognome: k[2], squadra: kSquadra_(k), anno: num_(k[4]), minore: k[5] === 'sì', modulo: modulo_(k), velo: velo_(k), reg: p[2], peso: num_(p[4]), altezza: num_(p[5]), infortuni: p[6], patologie: p[7], ora: p[8], ore: num_(p[9]), qualita: p[10] },
    Sedute: di('Sedute', function (r) { return { data: r[0], tipo: r[3], minuti: num_(r[4]), rpe: num_(r[5]) }; }),
    CMJ: di('CMJ', function (r) { return { data: r[0], salti: [num_(r[4]), num_(r[5]), num_(r[6])] }; }),
    Wellness: di('Wellness', function (r) { return { data: r[0], sonno: num_(r[3]), dolori: num_(r[4]), umore: num_(r[5]) }; }),
    Infortuni: di('Infortuni', function (r) { var x = riga_(r); return { data: x.data, passato: x.passato, area: x.area, lato: x.lato, vista: x.vista, nome: nomeArea_(x.area, x.lato, x.vista), tipo: chiaveDi_(TIPI, function (t) { return t[0] === x.tipo; }), detto: detto_(x.tipo), diagnosi: x.sanitario, stato: x.passato ? '' : x.rientro ? 'pieno' : chiaveDi_(DISPONIBILE, function (t) { return t === x.disp; }), rientro: x.rientro, stop: FASCE.map(function (f) { return f[1]; }).indexOf(x.fascia), nota: x.nota }; }) };
}
function riassunto_(id, k, sed, pre, inf, reg) {
  var ses = {}, par = {}, dal = String(reg || oggi_()).slice(0, 10); sed.forEach(function (r) { if (r[1] !== id) return; ses[r[0]] = 1; if (r[3] === 'Partita') par[r[0]] = 1; if (r[0] < dal) dal = r[0]; });
  var o = conta_(presenzeDi_(id, appelli_(sed, pre, k, allena_()[k]), ses, inf.filter(function (r) { return r[1] === id; }).map(riga_), dal, oggi_())); o.gare = Object.keys(par).length; return o;
}
/* Registro di una squadra: i giorni che contano, quelli di allenamento rimasti vuoti e quelli inseriti da almeno 3 giocatori, nelle ultime 12 settimane */
function staffRegistro_(q) {
  var sq = squadra_(q.squadra); if (!sq) return no_('squadra', 'Scegli la squadra.');
  var k = sq.k, oggi = oggi_(), t = giorno_(oggi), inizio = data_(t - 83), cal = allena_()[k], S = leggi_('Sedute'), P = leggi_('Presenze'), I = righe_(foglio_('Infortuni')), reg = {}, app = {}, i, d;
  righe_(foglio_('Profili')).forEach(function (r) { reg[r[0]] = String(r[2]).slice(0, 10); });
  var g = righe_(chiave_()).filter(function (r) { return kSquadra_(r) === k; }).map(function (r) {
    var x = { id: r[0], nome: giocatore_(r), o: lettere_(r[2]) + ' ' + lettere_(r[1]), dal: reg[r[0]] || String(r[7]).slice(0, 10), ses: {}, inf: I.filter(function (f) { return f[1] === r[0]; }).map(riga_) };
    S.forEach(function (s) { if (s[1] === x.id) { x.ses[s[0]] = 1; if (s[0] < x.dal) x.dal = s[0]; } }); return x;
  }).sort(function (a, b) { return a.o < b.o ? -1 : a.o > b.o ? 1 : 0; });
  if (!g.length) return { ok: true, squadra: k, oggi: oggi, minimo: CFG.MIN_ALLENAMENTO, giocatori: [], giorni: [] };
  appelli_(S, P, k, cal).forEach(function (x) { app[x.data] = x; }); inizio = [inizio, g.map(function (x) { return x.dal; }).sort()[0]].sort()[1];
  for (i = 0; i < 84; i++) { d = data_(t - i); if (d >= inizio && !app[d] && cal.indexOf(feriale_(d)) >= 0) app[d] = { data: d, solito: true, chi: {}, n: 0, detto: {}, mano: {}, conta: '', si: false }; }
  return { ok: true, squadra: k, oggi: oggi, minimo: CFG.MIN_ALLENAMENTO, giocatori: g.map(function (x) { return { id: x.id, nome: x.nome }; }), giorni: Object.keys(app).filter(function (d) { var x = app[d]; return d >= inizio && d <= oggi && (x.si || x.solito || x.conta || x.n >= CFG.MIN_ALLENAMENTO); }).sort().reverse().map(function (d) {
    var x = app[d], v = {}; g.forEach(function (y) { v[y.id] = d >= y.dal || x.mano[y.id] ? presenza_(x, y.id, y.ses, y.inf) : '-'; }); return { data: d, si: x.si, n: x.n, conta: x.conta, v: v, mano: Object.keys(x.mano), detto: Object.keys(x.detto) };
  }) };
}
/* v: { id: 'presente' | 'assente' }, solo quelli cambiati; conta: true o false per tutta la squadra. Una riga per giocatore e giorno, che si riscrive */
function staffAppello_(q) {
  var sq = squadra_(q.squadra), d = String(q.data || ''), v = q.v || {}, nomi = {}; if (!sq) return no_('squadra', 'Scegli la squadra.'); if (!dataOk_(d, '2020-01-01', calendario_())) return no_('data', 'Controlla la data.');
  righe_(chiave_()).forEach(function (r) { if (kSquadra_(r) === sq.k) nomi[r[0]] = giocatore_(r); });
  var voci = Object.keys(v).filter(function (id) { return Object.prototype.hasOwnProperty.call(nomi, id) && (v[id] === 'presente' || v[id] === 'assente'); }).map(function (id) { return [id, v[id], nomi[id]]; });
  if (q.conta === true || q.conta === false) voci.push(['squadra', q.conta ? 'si conta' : 'non si conta', '']);
  if (voci.length) sotto_(function () {
    var sh = foglio_('Presenze'), t = righe_(sh), ora = adesso_(), nuove = [];
    voci.forEach(function (x) { var i = -1, r = [d, x[0], sq.k, x[1], 'preparatore', ora, '', x[2]]; t.forEach(function (y, j) { if (y[0] === d && y[1] === x[0] && y[2] === sq.k && y[4] === 'preparatore') i = j; }); if (i < 0) nuove.push(r); else riscrivi_(sh, i + 2, 1, r); });
    if (nuove.length) accoda_(sh, nuove);
  });
  return staffRegistro_(q);
}
function trovaRiga_(v, foglio, id, k) { for (var i = 0; i < v.length; i++) if (v[i][COL_ID[foglio]] === id && impronta_(v[i]) === k) return i; return -1; }
var CAMBIATO = function () { return no_('cambiato', 'Questo dato nel frattempo è cambiato. Riapri il giocatore e riprova.'); };
/* r: la riga com'è; v: valori corretti; altre: le altre righe dello stesso giocatore. Tornano la riga nuova o un errore */
var CORREGGI = {
  Sedute: function (r, v) {
    var min = Math.round(tra_(v.minuti, 1, 240)), rpe = v.rpe === null || v.rpe === '' ? NaN : num_(v.rpe);
    if (!dataOk_(v.data, '2020-01-01', calendario_())) return no_('data', 'Controlla la data.'); if (v.tipo !== 'Allenamento' && v.tipo !== 'Partita') return no_('tipo', 'Scegli allenamento o partita.');
    if (!min) return no_('minuti', 'Controlla i minuti: tra 1 e 240.'); if (RPE_OK.indexOf(rpe) < 0) return no_('rpe', 'Scegli un valore della scala.');
    r[0] = v.data; r[3] = v.tipo; r[4] = min; r[5] = rpe; r[6] = Math.round(min * rpe * 10) / 10; r[7] = adesso_(); return r;
  },
  CMJ: function (r, v, altre) {
    var s = (Array.isArray(v.salti) ? v.salti : []).map(function (x) { return Math.round(tra_(x, 5, 90) * 10) / 10; });
    if (!dataOk_(v.data, '2020-01-01', calendario_())) return no_('data', 'Controlla la data.'); if (s.length !== 3 || !s.every(function (x) { return x > 0; })) return no_('salti', 'Servono tre altezze in centimetri, tra 5 e 90.');
    var lun = lunedi_(v.data); if (altre.some(function (x) { return x[1] === lun; })) return no_('data', 'In quella settimana ci sono già tre salti.');
    r[0] = v.data; r[1] = lun; r[4] = s[0]; r[5] = s[1]; r[6] = s[2]; r[7] = Math.round(media_(s) * 10) / 10; r[8] = Math.max.apply(null, s); r[9] = adesso_(); return r;
  },
  Wellness: function (r, v, altre) {
    var w = voti_(v), m = w.indexOf(0); if (!dataOk_(v.data, '2020-01-01', calendario_())) return no_('data', 'Controlla la data.'); if (m >= 0) return no_(VOCI[m], 'Scegli un voto da 1 a 5.');
    if (altre.some(function (x) { return x[0] === v.data; })) return no_('data', 'Per quel giorno c\'è già un check.');
    r[0] = v.data; r[3] = w[0]; r[4] = w[1]; r[5] = w[2]; r[6] = somma_(w); r[7] = adesso_(); return r;
  },
  Infortuni: function (r, v) {
    var l = luogo_(v), t = Object.prototype.hasOwnProperty.call(TIPI, v.tipo) ? TIPI[v.tipo] : null; if (!l) return no_('area', 'Scegli la zona.'); if (!t) return no_('tipo', 'Scegli il tipo.');
    r[5] = l.area; r[6] = l.lato; r[7] = l.vista; r[8] = t[0]; r[9] = t[1]; r[20] = testo_(v.nota, 300); r[22] = adesso_();
    if (r[3] === 'pregresso') { var a = v.data ? Math.round(tra_(v.data, 1990, +oggi_().slice(0, 4))) : '', f = Math.round(tra_(v.stop, 0, 6)); if (v.data && !a) return no_('data', 'Controlla l\'anno.'); r[4] = a; r[19] = f >= 0 ? FASCE[f][1] : ''; return r; }
    if (!dataOk_(v.data, '2020-01-01', calendario_())) return no_('data', 'Controlla la data.'); if (!Object.prototype.hasOwnProperty.call(DISPONIBILE, v.stato)) return no_('stato', 'Scegli come si allena adesso.');
    var al = v.stato === 'pieno'; if (al && !dataOk_(v.rientro, v.data, calendario_())) return no_('rientro', 'Il ritorno non può essere prima dell\'infortunio.');
    var g = al ? persi_(v.data, v.rientro) : ''; r[4] = v.data; r[10] = v.diagnosi ? 'sì' : 'no'; r[16] = DISPONIBILE[v.stato]; r[17] = al ? v.rientro : ''; r[18] = g; r[19] = al ? fascia_(g) : ''; return r;
  }
};
function staffSalva_(q) {
  var id = testo_(q.id, 12), v = q.v || {}; if (q.foglio === 'Scheda') return salvaScheda_(id, v);
  if (!Object.prototype.hasOwnProperty.call(CORREGGI, q.foglio)) return no_('richiesta', 'Richiesta non riconosciuta.');
  var no = sotto_(function () {
    var sh = foglio_(q.foglio), t = righe_(sh), i = trovaRiga_(t, q.foglio, id, q.k); if (i < 0) return CAMBIATO();
    var n = CORREGGI[q.foglio](t[i].slice(), v, t.filter(function (x, j) { return j !== i && x[COL_ID[q.foglio]] === id; })); if (!Array.isArray(n)) return n;
    riscrivi_(sh, i + 2, 1, n);
  });
  return no || scheda_(id);
}
function salvaScheda_(id, v) {
  var p = persona_(v), sq = squadra_(v.squadra); if (!sq) return no_('squadra', 'Scegli la squadra.'); if (!p.ok) return p;
  var no = sotto_(function () {
    var ks = chiave_(), k = righe_(ks), i = -1; k.forEach(function (r, j) { if (r[0] === id) i = j; }); if (i < 0) return no_('giocatore', 'Questo giocatore non c\'è più.');
    if (k.some(function (r, j) { return j !== i && stesso_(r, p.nome, p.cognome) && +r[4] === p.anno; })) return no_('nome', 'C\'è già un giocatore con questo nome e lo stesso anno.');
    var diff = +oggi_().slice(0, 4) - p.anno, minore = diff < 18 ? 'sì' : diff > 18 ? 'no' : k[i][5], prima = giocatore_(k[i]), g = giocatore_(['', p.nome, p.cognome]);
    riscrivi_(ks, i + 2, 2, [p.nome, p.cognome, sq.n, p.anno, minore, minore === 'sì' ? v.modulo ? 'sì' : 'da verificare' : '-']);
    var ps = foglio_('Profili'), t = righe_(ps), j = -1; t.forEach(function (r, n) { if (r[0] === id) j = n; });
    if (j >= 0) riscrivi_(ps, j + 2, 1, [id, sq.k, t[j][2], p.anno, p.peso, p.alt, t[j][6], testo_(v.patologie, 500) || 'nessuno', p.ora, p.ore, p.qualita, g]);
    if (g !== prima) Object.keys(COL_ID).forEach(function (n) { var sh = foglio_(n), c = FOGLI[n].length, w = righe_(sh); if (w.some(function (r) { return r[COL_ID[n]] === id; })) sh.getRange(2, c, w.length, 1).setValues(w.map(function (r) { return testi_([r[COL_ID[n]] === id ? g : r[c - 1]]); })); });
  });
  if (!no) dimentica_(id);
  return no || scheda_(id);
}
function staffElimina_(q) {
  var id = testo_(q.id, 12);
  if (q.foglio === 'Giocatore') { if (indice_(chiave_(), 0, id) < 0) return no_('giocatore', 'Questo giocatore non c\'è più.'); sotto_(function () { elimina_(id); }); return staffElenco_(); }
  if (!Object.prototype.hasOwnProperty.call(COL_ID, q.foglio)) return no_('richiesta', 'Richiesta non riconosciuta.');
  var no = sotto_(function () { var sh = foglio_(q.foglio), i = trovaRiga_(righe_(sh), q.foglio, id, q.k); if (i < 0) return CAMBIATO(); sh.deleteRow(i + 2); });
  return no || scheda_(id);
}
/* toglie o rimette un nome nel PDF dell'allenatore */
function staffNome_(q) {
  var id = testo_(q.id, 12), no = sotto_(function () {
    var ks = prepara_(apri_('CHIAVE'), 'Chiave', CHIAVE), i = indice_(ks, 0, id); if (i < 0) return no_('giocatore', 'Questo giocatore non c\'è più.');
    riscrivi_(ks, i + 2, CHIAVE.length, [q.mostra === true ? '' : 'no']);
  });
  return no || scheda_(id);
}
function staffPin_(q) { var id = testo_(q.id, 12), x = righe_(chiave_()).filter(function (r) { return r[0] === id; })[0]; return x ? { ok: true, pin: pinNuovo_(x) } : no_('giocatore', 'Questo giocatore non c\'è più.'); }

/* ================= infortuni ================= */

function luogo_(x) {
  if (!x || !AREE[x.area]) return null; var lati = { dx: 1, sx: 1, due: 1 };
  return { area: x.area, lato: lati[x.lato] ? x.lato : '', vista: x.vista === 'davanti' || x.vista === 'dietro' ? x.vista : '' };
}
function nomeArea_(a, lato, vista) { return (AREE[a] || a) + (lato === 'due' ? ' dx e sx' : lato ? ' ' + lato : '') + (vista && /^(coscia|gamba|ginocchio)$/.test(a) ? ', ' + vista : ''); }
/* il giorno dopo l'infortunio è il primo giorno perso, l'ultimo è quello prima del rientro completo */
function persi_(dal, al) { return Math.max(0, giorno_(al) - giorno_(dal) - 1); }
function fascia_(g) { return FASCE.filter(function (f) { return g <= f[0]; })[0][1]; }
function dataOk_(d, dal, al) { return /^\d{4}-\d\d-\d\d$/.test(d || '') && d >= dal && d <= al; }

function infortunio_(q) {
  var a = chi_(q); if (!a) return FUORI(); q.data = giornata_(q.data); q.rientro = giornata_(q.rientro);
  var oggi = oggi_(), l = luogo_(q), m = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; };
  if (!l) return no_('area', 'Tocca la zona sulla figura o sceglila dall\'elenco.');
  if (!dataOk_(q.data, data_(giorno_(oggi) - 365), oggi)) return no_('data', 'Controlla la data dell\'infortunio.');
  var tipo = m(TIPI, q.tipo), ins = { subito: 'improvvisa', piano: 'graduale' }[q.insorgenza], quando = ['Allenamento', 'Partita', 'Fuori dal futsal'].indexOf(q.quando) >= 0 ? q.quando : '', disp = m(DISPONIBILE, q.stato), ric = m(RICADUTE, q.ricaduta);
  if (!tipo) return no_('tipo', 'Scegli il tipo di infortunio, anche «Non lo so».');
  if (!ins) return no_('insorgenza', 'Scegli come è cominciato.');
  if (!quando) return no_('quando', 'Scegli quando è successo.');
  if (!ric) return no_('ricaduta', 'Scegli una risposta.');
  if (!disp) return no_('stato', 'Scegli come riesci ad allenarti adesso.');
  var rientro = q.stato === 'pieno' ? (dataOk_(q.rientro, q.data, oggi) ? q.rientro : q.data) : '', ora = adesso_(), rif = testo_(q.rif, 40) || 'i' + casuale_(10), g = rientro ? persi_(q.data, rientro) : '';
  var r = [rif, a.id, a.k, 'stagione', q.data, l.area, l.lato, l.vista, tipo[0], tipo[1], q.diagnosi === 'si' ? 'sì' : 'no', ins, ins === 'improvvisa' ? m(CONTATTI, q.contatto) || '' : '', quando, ins === 'improvvisa' && AZIONI.indexOf(q.azioneGioco) >= 0 ? q.azioneGioco : '', ric, disp, rientro, g, rientro ? fascia_(g) : '', testo_(q.nota, 300), ora, ora, a.g];
  var v = righe_(foglio_('Infortuni')), nuovo = !v.some(function (x) { return x[0] === rif && x[1] === a.id; });
  if (nuovo) aggiungi_('Infortuni', r);
  var fuori = { ok: true, stato: stato_(a, { Infortuni: nuovo ? v.concat([r]) : v }) };
  if (nuovo && CFG.AVVISO_INFORTUNI) try {
    MailApp.sendEmail({ to: impostazioni_()['Email dei report'], name: 'FUTSAFE Taurinense', subject: a.g + ', infortunio segnalato: ' + nomeArea_(l.area, l.lato, l.vista),
      body: a.g + ', ' + squadra_(a.k).n + '\n\n' + descrivi_(riga_(r), oggi).join('\n') + '\n\nTipo e gravità vanno confermati da un medico o da un fisioterapista.' });
  } catch (x) { console.error(x && x.stack || x); }                     // il dato è salvato: esce comunque nel prossimo report
  return fuori;
}
function rientro_(q) {
  var a = chi_(q); if (!a) return FUORI(); q.data = giornata_(q.data);
  var oggi = oggi_(), disp = Object.prototype.hasOwnProperty.call(DISPONIBILE, q.stato) ? DISPONIBILE[q.stato] : null; if (!disp) return no_('stato', 'Scegli come riesci ad allenarti adesso.');
  var no = sotto_(function () {
    var sh = foglio_('Infortuni'), v = righe_(sh), i = -1; v.forEach(function (r, j) { if (r[0] === String(q.rif) && r[1] === a.id && r[3] === 'stagione') i = j; });
    if (i < 0) return no_('rif', 'Questo infortunio non c\'è più. Torna all\'inizio.');
    var al = q.stato === 'pieno'; if (al && !dataOk_(q.data, v[i][4], oggi)) return no_('data', 'Il rientro non può essere prima dell\'infortunio.');
    var g = al ? persi_(v[i][4], q.data) : '';
    riscrivi_(sh, i + 2, 17, [disp, al ? q.data : '', g, al ? fascia_(g) : '']); riscrivi_(sh, i + 2, 23, [adesso_()]);
  });
  return no || { ok: true, stato: stato_(a) };
}
function riga_(r) { return { rif: r[0], id: r[1], sq: r[2], passato: r[3] === 'pregresso', data: r[4], area: r[5], lato: r[6], vista: r[7], tipo: r[8], sanitario: r[10] === 'sì', ins: r[11], contatto: r[12], quando: r[13], azione: r[14], ricaduta: r[15], disp: r[16], rientro: r[17], giorni: r[18] === '' ? NaN : +r[18], fascia: r[19], nota: r[20], agg: r[22] }; }
/* nel foglio restano i termini del consenso CIO; per email e report si usano parole di tutti i giorni */
var DETTO = {
  contusione: 'botta', tendinopatia: 'tendine infiammato o dolorante', 'distorsione o lesione di legamento': 'distorsione o lesione di un legamento', 'tipo non noto': 'non sa che cosa sia',
  'contatto diretto con un giocatore': 'colpito da un giocatore', 'contatto indiretto con un giocatore': 'scontro con un giocatore, colpito in un altro punto', 'contatto con pallone o oggetto': 'contatto con il pallone o un oggetto', 'altra azione': '',
  'primo episodio': 'È la prima volta', 'ricaduta dopo la guarigione': 'È una ricaduta: era guarito', 'riacutizzazione prima della guarigione': 'È tornato prima che guarisse', 'non sa se è una ricaduta': 'Non sa se è una ricaduta',
  Allenamento: 'in allenamento', Partita: 'in partita', 'Fuori dal futsal': 'fuori dal futsal'
};
function detto_(v) { return Object.prototype.hasOwnProperty.call(DETTO, v) ? DETTO[v] : v; }
function gg_(n) { return n + (n === 1 ? ' giorno' : ' giorni'); }
function descrivi_(x, oggi) {
  var o = [nomeArea_(x.area, x.lato, x.vista) + ': ' + detto_(x.tipo)], da = giorno_(oggi) - giorno_(x.data), az = detto_(x.azione);
  if (x.passato) { o[0] += (x.data ? ', nel ' + x.data : '') + (!x.fascia ? '' : /^0 /.test(x.fascia) ? ', senza fermarsi' : ', fermo ' + x.fascia); if (x.nota) o.push(x.nota); return o; }
  o[0] += x.sanitario ? ' (detto da un medico o da un fisioterapista)' : ' (secondo il giocatore)';
  o.push([(x.ins === 'graduale' ? 'Cominciato piano piano dal ' : 'Successo il ') + gma_(x.data) + ' ' + detto_(x.quando) + (az ? ' (' + az + ')' : ''), detto_(x.contatto)].filter(String).join(', ') + '. ' + detto_(x.ricaduta) + '.');
  o.push(x.rientro ? (x.giorni ? 'Tornato ad allenarsi al completo il ' + gma_(x.rientro) + ', dopo ' + x.giorni + (x.giorni === 1 ? ' giorno perso.' : ' giorni persi.') : 'Non ha perso giorni.') : (x.disp === DISPONIBILE.fermo ? 'Fermo' : 'Si allena in modo ridotto') + (da > 0 ? ', sono passati ' + gg_(da) + '.' : '.'));
  if (x.nota) o.push('Nota del giocatore: ' + x.nota); return o;
}

/* ================= calcoli ================= */

function giorno_(s) { return Math.round(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5); }
function data_(n) { return new Date(n * 864e5).toISOString().slice(0, 10); }
function lunedi_(s) { var n = giorno_(s); return data_(n - (n + 3) % 7); }          // il giorno 0 (1/1/1970) era giovedì
function gm_(s) { return s.slice(8, 10) + '/' + s.slice(5, 7); }
function gma_(s) { return gm_(s) + '/' + s.slice(0, 4); }
function piena_(s) { return SETT[feriale_(s)] + ' ' + gma_(s); }                     // mercoledì 30/12/2026
function somma_(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function media_(a) { return a.length ? somma_(a) / a.length : NaN; }
function mediana_(a) { if (!a.length) return NaN; var b = a.slice().sort(function (x, y) { return x - y; }), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; }
function f_(v, d) { return isFinite(v) ? v.toFixed(d || 0).replace('.', ',') : '–'; }

/* giorno rispetto alla gara della settimana tipo: MD, MD+1, poi MD-5 ... MD-1 */
var SETT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
var MD = ['MD+1', 'MD–5', 'MD–4', 'MD–3', 'MD–2', 'MD–1', 'MD'];
function gare_(c) { c = c || impostazioni_(); var o = {}; CFG.SQUADRE.forEach(function (q) { var i = SETT.indexOf(String(c['Giorno partita ' + q.n] || q.gara).toLowerCase().replace(/i$/, 'ì')); o[q.k] = i < 0 ? SETT.indexOf(q.gara) : i; }); return o; }
function md_(data, gara) { return MD[(((giorno_(data) + 4) % 7) - gara + 6 + 7) % 7]; }                 // (n + 4) % 7: 0 = domenica

/* media mobile esponenziale: λ = 2/(N+1), partenza dal primo giorno (Williams et al., 2017), come in PalmHR */
function ewma_(x, n) { var l = 2 / (n + 1), o = [], i; for (i = 0; i < x.length; i++) o.push(i ? l * x[i] + (1 - l) * o[i - 1] : x[0]); return o; }

/* carico giorno per giorno dalla prima seduta a oggi. all e par: allenamento e partita */
function serie_(sed, oggi, dal) {
  if (!sed.length) return null;
  var t1 = giorno_(oggi), t0 = dal || Math.min.apply(null, sed.map(function (s) { return giorno_(s.data); })), n = t1 - t0 + 1, all = [], par = [], i;
  for (i = 0; i < n; i++) { all.push(0); par.push(0); }
  sed.forEach(function (s) { var k = giorno_(s.data) - t0; if (k >= 0 && k < n) (s.tipo === 'Partita' ? par : all)[k] += s.carico; });
  return indici_({ t0: t0, n: n, all: all, par: par });
}
function indici_(S) {
  S.tot = S.all.map(function (v, i) { return v + S.par[i]; });
  S.acuto = ewma_(S.tot, 7); S.cronico = ewma_(S.tot, 28);
  S.acwr = S.acuto.map(function (v, i) { return S.cronico[i] > 0 ? v / S.cronico[i] : NaN; });
  S.sette = somma_(S.tot.slice(-7)); S.maturo = S.n >= 28;
  return S;
}

/* Readiness dal solo CMJ, stesso metodo di PalmLab: la media dei tre salti di questa settimana contro le ultime 6 dello stesso atleta,
   in deviazioni standard della sua variabilità; finché lo storico è corto pesa anche quella degli studi (3,5%, come 4 sedute).
   50 = settimana tipica, 16 = una deviazione standard sotto. Media e non migliore: è più sensibile alla fatica (Claudino et al., 2017). */
function base_(xs, s0) {
  var N = 6, e = [], i, sd = function (a) { return Math.sqrt((4 * s0 * s0 + somma_(a.map(function (q) { return q * q; }))) / (4 + a.length)); };
  for (i = 2; i < xs.length; i++) { var p = xs.slice(Math.max(0, i - N), i); e.push((xs[i] - media_(p)) / Math.sqrt(1 + 1 / p.length)); }
  var s1 = sd(e), s = sd(e.filter(function (q) { return Math.abs(q) <= 2.5 * s1; })), last = xs.slice(-N);
  if (last.length >= 4) { var md = mediana_(last); last = last.filter(function (x) { return Math.abs(x - md) <= 2.5 * s; }); }
  return { m: media_(last), s: s, se: s * Math.sqrt(1 + 1 / last.length) };
}
function phi_(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; }
function pronto_(cmj, oggi) {
  if (!cmj.length) return null;
  var u = cmj[cmj.length - 1], t = giorno_(u.data), xs = cmj.slice(0, -1).filter(function (c) { return t - giorno_(c.data) <= 90; }).map(function (c) { return c.media; });
  var o = { data: u.data, x: u.media, meglio: u.meglio, vecchio: giorno_(oggi) - t > 7, n: xs.length };
  if (!xs.length) return o;
  var b = base_(xs, 0.035 * mediana_(xs)); o.m = b.m; o.s = b.s; o.z = (o.x - b.m) / b.se; o.pct = 100 * (o.x / b.m - 1);
  o.indice = Math.min(99, Math.max(1, Math.round(phi_(o.z) * 100))); o.livello = o.z < -2 ? 0 : o.z < -1 ? 1 : o.z <= 1 ? 2 : 3;
  return o;
}
var LIVELLI = ['bassa', 'ridotta', 'normale', 'alta'];

/* fino: la giornata che il report chiude; senza, quella in corso. Quello che riguarda i giorni dopo resta per il prossimo report,
   tranne gli infortuni: se uno si è fatto male stamattina l'allenatore lo deve sapere */
function raccogli_(fino) {
  var vivo = oggi_(), oggi = fino || vivo, anno0 = +oggi.slice(0, 4), A = {}, el = [];
  var vale = function (a, data, quando) { if (!a || data > oggi) return false; if (quando > a.ultimo) a.ultimo = quando; if (data > a.giorno) a.giorno = data; return true; };
  var cons = {}, chi = {}; righe_(chiave_()).forEach(function (r) { chi[r[0]] = r; if (r[5] === 'sì' && !modulo_(r)) cons[r[0]] = 1; });
  righe_(foglio_('Profili')).forEach(function (r) {
    var a = { id: r[0], sq: r[1], reg: r[2], anno: +r[3], eta: anno0 - +r[3], peso: num_(r[4]), alt: num_(r[5]), infText: r[6] === 'preferisce non dirlo' ? r[6] : 'nessuno', inf: [], pat: r[7], ora: r[8], ore: num_(r[9]), sonno: r[10], sed: [], cmj: [], well: [], consenso: !!cons[r[0]], ultimo: r[2], giorno: '' };
    /* il nome si prende dal foglio Chiave: se lo si corregge lì, i report si aggiornano */
    var c = chi[a.id]; a.nome = c ? giocatore_(c) : r[11] || a.id; a.velo = c ? velo_(c) : 'tolto'; a.ord = (c ? lettere_(c[2]) + ' ' + lettere_(c[1]) : lettere_(a.nome)) + ' ' + a.id; a.file = piane_(a.nome).replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '') || a.id;
    A[a.id] = a; el.push(a);
  });
  var S = leggi_('Sedute'), P = leggi_('Presenze'); S.forEach(function (r) { var a = A[r[1]]; if (vale(a, r[0], r[7])) a.sed.push({ data: r[0], tipo: r[3], min: num_(r[4]), rpe: num_(r[5]), carico: num_(r[6]) }); });
  leggi_('CMJ').forEach(function (r) { var a = A[r[2]]; if (vale(a, r[0], r[9])) a.cmj.push({ data: r[0], sett: r[1], media: num_(r[7]), meglio: num_(r[8]) }); });
  leggi_('Wellness').forEach(function (r) { var a = A[r[1]]; if (!vale(a, r[0], r[7])) return; a.well = a.well.filter(function (x) { return x.data !== r[0]; }); a.well.push({ data: r[0], v: [num_(r[3]), num_(r[4]), num_(r[5])] }); });
  leggi_('Infortuni').forEach(function (r) { var a = A[r[1]]; if (!a) return; var x = riga_(r); a.inf.push(x); if (x.agg > a.ultimo) a.ultimo = x.agg; });
  P.forEach(function (r) { vale(A[r[1]], r[0], r[5]); });
  var imp = impostazioni_(), gare = gare_(imp), cal = allena_(imp), app = {}; CFG.SQUADRE.forEach(function (q) { app[q.k] = appelli_(S, P, q.k, cal[q.k]).filter(function (x) { return x.si && x.data <= oggi; }); });
  el.forEach(function (a) {
    a.gara = gare[a.sq]; a.aperti = a.inf.filter(function (x) { return !x.passato && !x.rientro; });
    var per = function (x, y) { return x.data < y.data ? -1 : x.data > y.data ? 1 : 0; }; a.sed.sort(per); a.cmj.sort(per); a.well.sort(per);
    a.S = serie_(a.sed, oggi); a.R = pronto_(a.cmj, oggi);
    var t = giorno_(oggi), w = a.well[a.well.length - 1]; a.W = w && t - giorno_(w.data) <= 1 ? w : null;      // ultimo check, di quella giornata o della prima
    var u = a.sed.filter(function (s) { return t - giorno_(s.data) < 7; });
    a.n7 = u.length; a.min7 = somma_(u.map(function (s) { return s.min; })); a.rpe7 = media_(u.map(function (s) { return s.rpe; }));
    a.acwr = a.S ? a.S.acwr[a.S.n - 1] : NaN;
    var ses = {}, par = {}; a.sed.forEach(function (s) { ses[s.data] = 1; if (s.tipo === 'Partita') par[s.data] = 1; });
    a.pres = presenzeDi_(a.id, app[a.sq] || [], ses, a.inf, a.sed.length && a.sed[0].data < a.reg.slice(0, 10) ? a.sed[0].data : a.reg.slice(0, 10), vivo); a.gare = Object.keys(par).length;
    a.P = conta_(a.pres); a.P4 = conta_(a.pres.filter(function (x) { return t - giorno_(x.data) < 28; })); a.senza = a.pres.filter(function (x) { return x.s === 'c' && !ses[x.data]; }).length;      // senza: c'era, ma non ha inserito i dati
    a.note = note_(a, oggi);
  });
  el.sort(function (a, b) { return a.ord < b.ord ? -1 : 1; });
  el.forEach(function (a) { if (el.some(function (b) { return b !== a && b.file.toLowerCase() === a.file.toLowerCase(); })) a.doppio = true; }); el.forEach(function (a) { if (a.doppio) a.file += '_' + a.id; });
  return { oggi: oggi, corso: oggi === vivo ? oggi : '', atleti: el, gare: gare, app: app, cal: cal };      // corso: la giornata, se non è ancora finita
}
/* le cose da guardare, dalla più importante; urg serve a metterle in ordine. Giorni e date al posto di «oggi» e «ieri»: il report si legge la mattina dopo o quando capita */
function note_(a, oggi) {
  var t = giorno_(oggi), n = a.aperti.map(function (x) { return 'infortunato dal ' + gm_(x.data) + ' (' + nomeArea_(x.area, x.lato, x.vista).toLowerCase() + ')' + (x.disp === DISPONIBILE.fermo ? '' : ', si allena in modo ridotto'); });
  a.urg = n.length ? 0 : 1;
  if (a.W) {
    var b = [['ha dormito male', 'ha dormito malissimo'], ['ha dolori muscolari più del solito', 'ha dolori muscolari molto forti'], ['è nervoso', 'è molto giù o irritato']].map(function (p, i) { return a.W.v[i] <= 1 ? p[1] : a.W.v[i] <= 2 ? p[0] : ''; }).filter(String);
    if (b.length) n.push(b.join(', ') + ' (check di ' + SETT[feriale_(a.W.data)] + ')');
  }
  /* una settimana su sei sta oltre una deviazione standard sotto solo per caso: si segnala da una e mezza */
  if (a.R && !a.R.vecchio && a.R.z < -1.5) n.push('salta ' + il_(Math.max(1, Math.round(-a.R.pct))) + '% meno del solito, può essere affaticato');
  if (a.S && a.S.maturo && a.acwr > CFG.ACWR_SOGLIA) n.push('ha lavorato molto più del solito (' + piuMeno_(a.acwr) + ')');
  if (a.aperti.length) return n;                                          // chi è infortunato può non avere sedute
  if (!n.length) a.urg = 2;
  if (!a.sed.length) { if (t - giorno_(a.reg.slice(0, 10)) >= 7) n.push('non ha ancora inserito sedute'); }
  /* due allenamenti di fila sono una settimana. Se la squadra è ferma non si segnala niente */
  else { var g = coda_(a.pres); if (g.n >= 2) n.push(!g.q ? 'assente agli ultimi ' + g.n + ' allenamenti' : g.q === g.n ? 'non ha inserito gli ultimi ' + g.n + ' allenamenti' : 'manca agli ultimi ' + g.n + ' allenamenti, ' + g.q + ' senza risposta'); }
  return n;
}
function il_(n) { return (n === 1 || n === 8 || n === 11 || n >= 80 && n < 90 ? 'l\'' : 'il ') + n; }
/* 1,09 volte il solito si legge +9% */
function piuMeno_(q) { var v = Math.round((q - 1) * 100); return !isFinite(q) ? '–' : (v > 0 ? '+' : v < 0 ? '–' : '') + Math.abs(v) + '%'; }
function urgenti_(at) { return at.filter(function (a) { return a.note.length; }).sort(function (a, b) { return a.urg - b.urg || (a.ord < b.ord ? -1 : 1); }); }

/* ================= report ================= */

function report_(tutti, fino) {
  /* è nuovo quello che è arrivato dopo l'ultimo invio, o che riguarda una giornata che allora non era ancora finita.
     si conta da 20 secondi prima della lettura: chi salva mentre il report si prepara entra nel prossimo */
  var P = PropertiesService.getScriptProperties(), da = P.getProperty('ULTIMO_INVIO') || '', visto = P.getProperty('ULTIMO_GIORNO') || da.slice(0, 10), adesso = Utilities.formatDate(new Date(Date.now() - 20000), CFG.TZ, 'yyyy-MM-dd HH:mm:ss'), D = raccogli_(fino);
  var chi = D.atleti.filter(function (a) { return tutti || a.ultimo >= da || a.giorno > visto; }); if (!chi.length) return 0;
  var mister = pdfAllenatori_(D), file = [pdfTotale_(D)].concat(mister, chi.map(function (a) { return pdfAtleta_(a, D.oggi); })), moduli = D.atleti.filter(function (a) { return a.consenso; });
  var guarda = CFG.SQUADRE.map(function (q) { var g = urgenti_(D.atleti.filter(function (a) { return a.sq === q.k; })); return g.length ? q.n + '\n' + g.map(function (a) { return '- ' + a.nome + ': ' + a.note.join('; '); }).join('\n') : ''; }).filter(String).join('\n\n');
  var ap = CFG.SQUADRE.map(function (q) { return ultimoAppello_(q, D); }).filter(String).join('\n');
  MailApp.sendEmail({
    to: impostazioni_()['Email dei report'], name: 'FUTSAFE Taurinense', subject: 'Report ' + CFG.SOCIETA + ' di ' + piena_(D.oggi),
    body: 'Solo per te: il totale delle squadre e ' + (chi.length === 1 ? 'un report singolo' : chi.length + ' report singoli') + (tutti ? '' : ', uno per ogni giocatore con dati nuovi') + '.\n' +
      (mister.length ? 'Per gli allenatori: ' + (mister.length === 1 ? 'un PDF' : mister.length + ' PDF, uno per squadra') + ', con nomi e consigli pratici. Dai a ognuno solo quello della sua squadra: il totale e i singoli hanno anche dati che i giocatori sanno riservati a te.\n' : '') + '\n' +
      (guarda ? 'Chi guardare\n\n' + guarda : 'Nessuna segnalazione.') + (ap ? '\n\nUltimo allenamento\n\n' + ap + '\nPer correggere le presenze: area preparatore del sito.' : '') +
      (moduli.length ? '\n\nModuli dei genitori da verificare: ' + moduli.map(function (a) { return a.nome; }).join(', ') + '.\nQuando ne ricevi uno segnalo nell\'area preparatore del sito, nella scheda del giocatore: fino ad allora il suo nome non compare nel PDF dell\'allenatore.' : ''),
    attachments: file
  });
  P.setProperty('ULTIMO_INVIO', adesso); P.setProperty('ULTIMO_GIORNO', D.oggi);
  return chi.length;
}

/* l'ultimo allenamento della squadra, con i nomi di chi mancava; niente se è di più di una settimana fa */
function ultimoAppello_(q, D) {
  var at = D.atleti.filter(function (a) { return a.sq === q.k; }), v = appello_(at, D.app[q.k]), x = v[v.length - 1]; if (!x || giorno_(D.oggi) - giorno_(x.data) > 7) return '';
  var chi = function (s) { return at.filter(function (a) { return a.pres.some(function (p) { return p.data === x.data && s.indexOf(p.s) >= 0; }); }).map(function (a) { return a.nome + (a.pres.some(function (p) { return p.data === x.data && p.s === 'i'; }) ? ' (infortunato)' : ''); }).join(', '); }, a = chi('ai'), n = chi('q');
  return '- ' + q.n + ', ' + (x.data === D.corso ? 'oggi: finora l\'hanno inserito in ' : SETT[feriale_(x.data)] + ' ' + gm_(x.data) + ': c\'erano in ') + x.c + ' su ' + x.su + '.' + (a ? ' Assenti: ' + a + '.' : '') + (n ? ' Non hanno risposto: ' + n + '.' : '');
}

/* PDF scritto direttamente (niente conversioni da HTML): stesso risultato ovunque, grafici vettoriali. Misure in punti, y dall'alto. */
var K = { fondo: '#191919', riga: '#383838', griglia: '#303030', testo: '#ffffff', due: '#b9b9b9', giallo: '#FECD17', all: '#c98500', par: '#3987e5', fascia: '#3f3a22', grigio: '#8a8a8a', allerta: '#f18a59', corpo: '#4a4a4a' };
var RIS = {
 lw: 242, lh: 220,
 wC: [200,269,306,606,434,772,581,152,279,279,361,439,199,325,211,386,450,274,425,426,459,428,429,392,434,423,252,218,439,439,439,413,759,456,462,457,472,435,415,462,477,224,443,477,415,538,507,467,457,455,461,434,452,478,471,665,460,456,406,330,386,330,413,405,206,434,437,422,437,426,291,431,439,215,211,433,199,665,439,432,441,441,313,398,282,438,415,592,417,403,368,319,171,319,480,0,495,0,0,0,0,679,0,0,0,0,0,0,0,0,0,0,0,165,165,316,316,302,377,593,0,0,0,0,0,0,0,0,200,269,422,512,547,528,171,419,346,807,286,463,439,325,435,391,359,439,258,275,206,443,498,215,140,153,290,463,697,682,771,413,456,456,456,456,456,456,735,457,435,435,435,435,224,224,224,224,507,507,467,467,467,467,467,389,597,478,478,478,478,456,457,450,433,433,433,433,433,433,674,422,426,426,426,426,182,182,182,182,443,439,432,432,432,432,432,439,462,439,439,439,439,403,433,403],
 wB: [200,319,263,659,559,848,658,132,261,261,397,500,264,394,278,400,565,350,536,515,551,514,515,473,521,521,339,311,500,500,500,461,827,607,627,607,618,605,568,613,654,259,577,611,568,715,676,622,592,576,612,584,569,648,589,878,589,567,549,380,400,380,450,484,195,511,546,520,546,533,356,535,539,255,245,501,230,827,539,545,552,552,364,481,364,536,475,721,477,461,445,302,166,302,501,0,636,0,0,0,0,795,0,0,0,0,0,0,0,0,0,0,0,140,140,267,267,309,450,685,0,0,0,0,0,0,0,0,200,319,520,606,521,688,166,453,341,869,324,540,500,394,451,269,381,500,326,322,195,546,577,210,140,184,349,540,806,796,901,461,607,607,607,607,607,607,921,607,605,605,605,605,259,259,259,259,683,676,622,622,622,622,622,422,622,648,648,648,648,567,567,557,510,510,510,510,510,510,832,520,533,533,533,533,212,212,212,212,531,539,536,536,536,536,536,500,528,539,539,539,539,461,540,461],
 mC: [22056,1000,-200,700,[-313,-210,765,994],"BarlowCondensed-SemiBold"],
 mB: [21416,1000,-200,700,[-298,-209,863,989],"Barlow-Regular"],
 /* caratteri Barlow e Barlow Condensed (SIL Open Font License 1.1) e logo */
 zC: [
  'eNq1fHlgHEeVd1V1V/dMz+jWzEiakeae0X2MpNFtOZZkW4dtWbYk3/J9xE4cQk4WyEHuQAjkhOBADifkgFxAHDBXDgIhMU4cSLiCgV2uj4VdFggb4tH3q+qeQ7IMfH98smu6+3V31auqV++9+tWrJpQQkk8uJwrZumxwaKke1ZsJmVwL6nXL',
  'xletGbxo7EJc/wTXgWVrJpcceefIn3H9Lq5rV61pSqztud5LCN2L6607ztl23g3PX3sHIRx50F/t2fbe80AvxPNjONr2HLh0d+PeB0txepyQ0S/s3bVtZ3X/R17Bvd8jJfeCwB9jj+LdCK4je8+54JKxSPGNuP42IcreAwd3bLvjgqsZIXoZ',
  'aF86Z9sl55Ffkz/hfLng79xt5+xyPOjtImTtVbh+4LyD771g9ghJoPx6cZ+IutK959sef4XNFPT+xaYrvwGFvKm/e4c4/nr634+nXpxtZKeUX+BSJ4yYf3hP+c1sJ37juH8+OyVzyv37kaT8iJxNOLmaqPPuK8hJpfewdTgj7AYcUX3zSLeQ',
  'BE2Ih3Qt5/mcv7UTS9aTb5BA4FGTB7WVFps84WeWHZU1U+gHcPy2bCnHmRL7GSmgx0iSfofUyvQmzv+O9NQC6dNIx/DMT0mSnJSpnZyc/S3SCaS/0q+QInFPPMcqSKvMR6QTeGdeYpPEJ8+/Q9plehHnr+DZJ0mAPo97b6EN5qc3iJd9gnjo',
  'y6QSvJvpdlKOdyrpEwsndi+OXySN9AESk+mLSF9BeniBFCZu+hiOT5NG8gaJkC+RIFKAfGn2daSvIf2cnJh9Ffk2EvALXhrFszI9jvfmp2OkWh6fAe9PoH7P4LwLz95EquizOFagvb4E+tPz0qdJCRsnJfQe3L+FFGbSeaSMVuEYwr1nkVcx',
  'MehDqN/DaK/v4tlHSZx+Duk6PPMk7j9I3OQTOGdIJcRL3cQur3GeSydvzV7IHiaF7BlSqCi4PkHCqF+AvEu6IL9h9iAJ0zyyWKZDxIXkRvtEaSPy3EeK2RbwfCV4upI0UA/kzUP6aD/uiTQi02Y6hKNIl6IPV+N4G/jthYz2QkYPQ7oP473v',
  'kTakbtqBlCDF5E4kIb/oNxYmxVI2/oh2h15ghaQfbeWV6Wq0Z/p8fjqJdAht9BXSqKh4723kNYR8/gS5uY+ElDh4fwq87CFF5BHUXSSSepGQ2QNIk0gTuH4LxzCOPyfHiIt8mHC6Ac8fQ39cS8TIZdYILcUvlUeVvoajG5pOIRppQkt+kMwG',
  'SgPlgcpAKBALPDo7K0dpM+kmnwmUBMoCvhz6MjGST34c/z588qKTB07akasbpAT58jwtQ8kt5DHySfIF8jz5FnmcHCJ3o2+PkI+S+8hN5C5yM/kY+Ro5Sr5KbiMvgE+DOEgeKQCHLuToIT5SSaqIH5yESA2pI/WkAdLdRNowtpOkA3zfQz5F',
  '7iXPkgfJm+B1CRkgQ+BvjKwgK8kqMkmmyDTaYD3ZSLaTnWQX2U32kn3kXHKQnEfeQy4gnyYvk8+Qb5InyK3kSYynp8jT5BX06xvkO+RC8ij02P3kJfJD8l3ydXIduZ58nzwH6buD/IBcSy4in0Nr30g+Qm5HKyrQojZoUx1y7CQlaNsiSIiX',
  'lJFyUgGLFSQxSG6EVJMo2ilOWtG6LWizTlJL9pBFpIf0ksWkj/STs8ggGSXLyTAZIWvJajJB1pClZAOZIZvIZrKNbCFfIVvJOdDd+8kBcj7ZQd6bafF2vL0C9d2F2n2AvEG9dJI+Rn/Cqtl2di57H7uGfZy9oOjKgLJZ2adcqFyhfEQ5oryj',
  '+tTN6u3qveor6g/V/1D/Wz3FZ/h+/mn+I82tbdQe0F7VTul23aUH9QZ9jX6b/obNZiu1jdhutX3G9qjtiO1523HbT+wT9jvsx40a46DxpsPjCDuaHD2OZY4bHW86i5y9zinndue5zvc5r3Eecf4trzhvb949+fb8RP6i/JH8qfzt+c/lf6+g',
  'pGC64FDBicKqwgOFjxX+qvBPhakio8hd1Fv0waKjRX8qShUbxX3FdxZ/v4SUVJecX/Jqqaf0nNLnSv/Ltdt11PVLd437Q+4X3cfdP3T/wv1/3H/2FHj8niZPv2e5Z6vnHM/tngc8r3pOlS0vu7XsUNmXygPl95YfLf9B+WxFvGJvxcMVr1ek',
  'vGXegLfHO+U9z/tJ7/Pen3r/6uvwDfj2+G72fdb32Uq18srK/6raXfV1f7V/m//9/lcCeqA40B3YETgYuC3w3cCfg23BT4WaQg+GfhzeFP5GpD6yLvLeyH2RxyIvRH4W+d9oILo0+sHotdHPR5+OfiP6Izk6HRgoX4ZdLIOUk0A83hYOh1y6',
  'ht+OkmRra8JT4ioNh2M4iyuxkK7QpbRE+7hWQp0b85VbmeNsB7vVsflz2kGNdlOVdjn2cb7PkcfudzhObVLtr3Paqyip5zF2ZUnKpSiHSX/hVTpNvroA/TV6WQ795gz9GL18weePU1cO/RcZ+gk6lkO/PEN/nX4IY55hpBP2ddS8AyOXEFFj',
  'l6sU9XTjMP8qGIq1t4um0WXTxDposjUo7hE3nmkvaUPLsK/r/A3OL+O6jh+c4pj6Ctf5fSqrUxzbdJXRKtWgF3E95VPYBzhV2RVsRudfxTMrkL6GNCbe2svVA3abxg7bQUhdoHLaryqpb2KUJ1GXp8CzC7VpgtMnmWkvaktKTkt1zeN2u4jJ',
  'ebK9LRYOF5sHszb0qf1Tj4sS7p45MMyVeH3qbd5a09hY07q9sbG6m/PunTt1zu7n+tZNe+oVpXxtN72Tf5knGpvbUnmdrW09/DgXmrV29m/0fvY8tAdxm+VbDaWH2kV5Ic1VVOoWPLTjnse6+bE9eyan9up8s7M6GKiuDgSrcc71vVO2PZN0',
  'cmrXriknt6nO8nB9fTj1SfFbznVV587JPbLMZbLMxbK3/lFBohlEeaF4rKMj6XEnO9AI8Xgsyym9/zQuVg5oaqwlUuq2U07z8l0qreMDKwXD9G8LMjW8PY+p9Q1NcU1xhJ2M5RUpWrhGyds2YtUFMib662H0VwFsCUlke6pISFiytSOR7Cgy',
  'u6eoD93yyNSePVOP7OW9wRpaE+7hZl/snU49O713J22vp80N7TzlJlbOryDnStghdIKZo5QFeWiXBZnlebICMEe4Rel0tygRBRULscAPf2RYlMwT4jrBJSvsqMmCzqngqR6Jern+LTDzNev6LQ72hGQIvm4BX3X/0pgS/MlxRG/R+ZucXy5K',
  'vZzj1Bo8KGmI6wuOEtE0OMUIl2VKjVBgaZZ1cuTPp79maRCTfnOGfoxeseDzx+EXftWq08dRp8jCdco2fboyH8/VBDrfJOsxOLceqf/IqUTumErMH1Nmf86V9ZxOzo6tyX2yrJpgsLo6GKzhfSLvh7m+b9K2Y4Jun9ixY01ckGoi9fWR1KfE',
  '71ZwMixoz0zssGr6oNV7OZKalqs5VTXvSimjrVYl8ZOtsXnBvojTU2YTePmcaqd+xTlcfbNcYo6T00ZJn57OLv2ayAy91Y533pC95TF7nfxS9CJmXYT8Tw79NeqQ9BMoyCl73WP1ulPS/yrKznn+OPw60etF6I+r5AgT/ZFta9kDuSxevFty',
  'GPP74/Jkzxo094jsV6EuGJdMn0IDWy38MnKtn1dTt2lu3bqiuUrcwuaGYHA12BtTBqxmUNnt3Nihq8rt9F5q7HAoF8GKVLOc1kn9XqUKLYf9SP1aZanLmGqz06BC2YDKvs/13DHqnsdDdmhapaXHYablnzEHH/JoRR6/Rh4NaLN5giKNZAj6',
  'dr68eDzujg56oZGWDpVNc1Xl00xNd7HBtynKDDuakZg3VeVum+1uRU1Vp+XG9oiqPmLV4gVwEJ0nq6LZXCVzCy5xo8vohM43ilz2GcptUPLW1R4DjZkVU4N+VqFKamO6OCO1Edf0Xks/vKBcBUkJWJ7EXfDemRy5D2Hk5okZUnbsCnaSQlQy',
  'Q/eWffumps4+eypUWxsK1dSEbHun6PjU3r1Tqcen9u5sitENsaamWOqBWBNKk7kql6C0kKXVNpGjC9Bfo1fl0D+aoR/D7G+h549jyB2FL+HDfP0I+y1mBgnMAHBHms0i027iIi6tZ9yqjui6ZNLjoaUJSGpcVskj3B68JAYEPcL9lHrOnuqq',
  '48yjOlsNHsL1vqmeWlwzO29O/UlllzHFFQnV3GGehUO17JvGcrhHnaIBPApPGLyCO1YIimiYMlAgIVWprSpEWlUqmmIXwRP6tTwjmbpdlqnb65jhH0WPQDfQx9lXIeFhYR3dC2jq1rmeUWJ1w8zKybTqOlrc0BDthfVjX23b0rvhXJ76nZSH',
  'w/DdXuhqSfTwVzjJlCN0RG1uOa55alKUMLe4lomGrSvX5mrKVZki69q29G08l1+ZVZSXc1lqN39Zllo7eyc9BHmrwHzOsv1pNSGtQtrT8cwxGrRj95Juc6SpXUt2r1ka9/tjQmmx5w9Mp748tKOYqutEaetUWrJ9iC6dPvB0tLExmrpX/KZ9',
  'ji+htmHMHjFXUGILmAS36X+ZKozleqL0LGWSKe2ZJm5f3dBcp9Lt1LH1Ht4XaWiI9BnUr/LUv6cr3rq5d9EGD+WpE0yxs3X8Rd7Z3NwlNFgA/X4rWqBzId3cFovFG1n7gga01O2pYoJ23W45/NEG1e7q+kRfzc6JNSBtAClQFavp7VsU2r3G',
  'tnN1hWCmNN7cEK2IhQKRzlVta7bvmSwT1Ip4U10skqhv6Bpskh6qD6w9ZFoMsoB3kLHZQXpv1jPgl0hFd6FQelCtUsei+ssymjaBuj6asUM5FmO+HfrEHpkhTH+1PNk7aTu4kf5BqnCtOpGopu/I8+KNB8XYkflKu9dk6Zft0guaT3+N3pBD',
  'vzlDP0ZvXPD54zQg7adAur9mWZm4Em8z9XDCtHPQG+Hw59hHqWOXk67BxHE1dW7PU25mjt0Odr9qd6T8ikJ/7sg7tcmBvGCZmbDFtQvlNS/XkDlRxdnd9GoIlxNTVpX2U+e4kw6aZ5vz2GXUOemkA7heRJ1TVpkzKPMeR/ooynbQh1Q1NS14',
  'QPvTx0zfKBETOlCJtbeZVi0B3WgZb0/aeMP8ycliUGXXU3o9NWYMZRzFrVKMLXqattmhrAJtXHFssWl0BYpdAXtt/FBRfmjAgD+FqfNTgvCmorxpSB6olIUqmDzIQoaFTAuABV1K3BM6vRGVdyijyH9UcWzVNHYjTN4mJFqk0RswpIzULEqk',
  'hq6nLtJSf5RelSxB9mZHdpaOkstR+0tNa5sQUoziYlmBlgMNtXdnXYiArpykjL0upXs5z7lKHdH5uE2H+6Barvy4bkuVW1fQM5WQqI8wHdqtfc7cBmNYeBYxa3JjDmkTq0gmhYKVfrEY5K20brvlYoQHuqb3bWjjEa/Lp1DnNifl24YLGnlb',
  'qDZQzvRNo6lHBQslClNqzpraMMYrInVej9M5OJFaHQt18WjY7xftInk6inbplojmq0AXyAL01+h7c+gnMvRj9MIFnz9O7Vm6Es3QT9DFOc8/l6G/Ti+WR9CBHuiw3KMCZ3XPb5N4qD0pFCDsdnLO/EuoDUyKPW5dE20JU49jcfZdl0vLbcjK',
  'ret7ebDKE1apc5NT3bm8usutKg1rVm7V+c942Ov269y+wUltU8sTIw7KHOt6fs7Pxw1f6MEG3hquCVTYbp9eyiNoVbdTcQ6s8voUpWPD8mug4Op8MV+pgxrMMTAcK9cUX4y28np/dTxQ/1akqouHAn4/5KERbfBR2WbNGc0KH0VbwM66hSS4',
  'ZRu43OZciQ6OjgwkI1knEwUrJU3uipCvLKCqgTJfiOlTY98dWRdmTHFmre5LClWLCm+M+yu+X+GPB57BKIiBk+vR6rUZu3Ma7uE6Hfe4emZmYgLttckZ9npDIa83LLnYOmFbN/rS8PrpgXwIqtMoj1b7n/FXRysMrmOUFg9NyhKXyRLnox6u',
  '/wfUI80nvf40HpYu0tSohXowp4l69C8T7NINC/HUM+5gak2zBXoorKBQgh6OtYvNiqC3RBtdm+mtubPIzAg2WQKT7e0s2dEey9SJlmS7SWWR5MDI6BJPcwlTI1ZfhXw5M0pwwMLrRr47NlVUgs576dSj6c4KxInFi5jp9ADPJrRUurhuj2wl',
  'yYN0bOMYBAUs1MTahIsrrqRS9TO3u59BvbM5DU5vMbo1pTJIZ9aumald3lBXrlLDw9QR1abo1OhijEYKVceUXSsvoAobE+R/C/sE474w221TCpmavGT4qdF160afahqp9ai8uhYeFzUq8GgBpnNtpRrT9XApcnJRozL1DsbDvYF4tf9eq0bX',
  'QR4CYuYVmTOmhSCYgzrT43KMpMc2vU7nP+UhryfIFWO96M91qyaEaM68HOLv4SHfT3Te4K+u9Biqri0dnR797vD69cNXPVvtb+C8IRCHNjJLF327zNKCy6WWmk9/DStyWfqJDP0Yfc+Czx+nmlyxga9A7eybYnb5Dz0oWaOkR9RRF3c1s54U',
  '7cYXcenZ8YAQkACf2GAD8KJzXuXji+iszgWEldolzdJd3Lws3zAC4QZAQ6OxUi5bOQEZFhYoOUeGMbZQMMQ2OU+ULUnOHZ2WJG//oNvhzOvqc6ss2DewdNmSviBTg8GgHIX0b8IeBg5cSKlzRR7w4e4mB2abddOjz6+YrMOZO3Ve3P+U6Pyn',
  '/HHRQo34EfYjPg/1szz9BfRhKx0ZkJxU+SoDuTow1Mf06XHT/NHRSHVtNHUkq/1ehfarFmNIoF5PoA8dwqMrjlmihZLYPKRmrLoas4nqqkQGsWFDoAhq9SlgCPTX0vqXS682iFxvo7MLIT7VOYhP9h1IjZh1PyulZtyUPqwzQpqwBk3IWzn0',
  '18hfJf1ruHpbSp9JP0belvSfi7Jznj+OlTTUdPbV2QT5vKxpYF5N0a+tyTnethYftqp7h7M+KhmumJrMVvjdPzhHnbSxjikm+jOwqp6m+++TC+A/GRdSz3UhYxn8pz2tEs9Rja26qu5l9BLqgE85Av+uaQ4A9ClVedRm1w5hpvys8PJ+ATla',
  'qrLbZLuLeerdCyNtLQsibSbP7KD0Nf6hzJ1ZBE38AAdWPyAHZ1WFLyBP/OXWifxRWWmibCSsaKV9fqZvXJ16QsrmslhtWjbnnEvZKITjVlrcr+oBX3Z86P8/x4dZbml6fJglPgeJho0pNnETWeMq1pqQmEna1WpkYfe/yNMj+bpRaVOcNeXl',
  'fl6Qp7vzFEP12dT8Ro/TXagVOPQbzsj0JW6nza0ZAb9HMTQ3V1SXbg/47IZq8Pf8C/URuvlGtGAazcrxcpJzFNzVM1sn1mydWesLm+YN3sx3RtavH/nO6Lpd8cAR4cYdyViNG+V422hZjdGMFcilp31nk34iQz9GL1jweek741g9+zK9kyXk',
  'unZ/BslyZZCsLJRl6uqECWUxtyTK6iRj8iXTwt+pVgK6mlkbq1KZixm8266WM+bbOlEb5NQDQs+fOJ1kqrPAF8Iy3irGnTpsOzc6VSWWQPXtjNdyRYloRgso3WgVp9LAmRJJnaTqQ5xq8cA5JVT9BGcsHtiQqdlzmZqZXj7D3HoA/os+1/ON',
  'ndH1NT3frKsyPDIyIJ2nXAkJt8Pz9cIACb93evSlFZbvlFX9TohC4EYsjcGLEn6vQJw66Ycl8tMyh48Foa7E6YwsXTo04GstymWEKUpgUWnIdEbByeSKl8amy7yK+ivxgHJA/P5E4S0frpYeKH6kbA5Iu3xG3/I0i3xm37Kk2bPEmhlkfUtp',
  'kE3f8iX4liVF02MvjU7LiUFqn/AtA9Wmbyk0DaUtjEuE0SP0thAlcHAmLVNRYGOFWFl0Og1fOIcR6u2D6HBjs5OritoRM1dIqGyGRpWqZ6Gsqtl3MPvmYk6+MN4Vy7FWc+CuNN71/i06n+J61FtRVVEV7xpeP7Zyo86BQAbLK/xlVeHarrot',
  '49rYWboolpcFqjyl3vxC9+DA0lVrlgqaVhYIekoqCgqKgn0NAyvTuvZTQOG6TDTCdOmtRegMH3KVE+zEs75bsj2r+uLt+qY1a7eys9B18V2b5PTLGauNBfPlWWUo4q/0W7DFyT3n7ZraVaMonnV9M2frfBQOW08y2QPrN8D1prqm9tamVB6I',
  'YvUGvKnsg9KTtLxId0cuIHiaN5lBauVUSRWOZEWFbI7Q4BAPixP8cECkwsWkX4ClfSfspXI1LzFEW0DvRjpXPHiuuJBrev8LmAfj+8wzoZzlF4HnUVeujFYu7huVp92VAdNXLBf33LB5dcNjVHqxqS+M1kXpMomGozSpH/fN0bPz6Wk9a9JP',
  'ZOhpjGL+86aepYgrIpiHEwvRm4M8eUzs7WblfY7dTtoLn6SHOnfnK5cqjrMN+lsBrn0HWFOHg+Wlyg0zL7YYedWentdpuWYRvcvZfsc6J21D/h3UudJJO3HWTp3Tecp+5gAM0Y7rNlw76G+yZTpS38axU5RdAUQvAlTtJw5LRm5G79RIRA+2',
  'IJ5B9HK8MU/GG5N4HgzqBZRewBw7DXWRovSrBkImsqR+RVkkSPofFeUPKrPZr9O06+y6/gdF+aO4vFHTbxAxa4WzXfQa1D+UGdGLWMcCjZrPEH2jamow5uH0g47tTtpnNu6OfOWaktqxZfxFnQNeowV1NRr9L1HpL6Kyo6jsqf9ZtrRK9KdZ',
  'lujP91hy0Uuy9BMZ+jG6S/aziBfegHYJZ7G+06G+LNLn19VHFe2Q1FpBSO0TivaIFMwf6HwSOF9A0/lqQcBF6qR5gdIKSYo6oD2qEVE3SEjJHPDKdKHSo3UO8ufOwlOtWrJ1Dsj/GC8tzXOpipFEi6iLG5PQZ+1OuJXRmt6BXruPBzze+AU6',
  '/6VgBz+snbs8lQV5BtO16ubexE+47mDCoazv6m64qcxdxd2u2HvwrFw3j4PrEjJL8621vjo5Szijf6TNXaEPr1+8uKOjv7+juKysWKSL9DQjdG934urmnp7mqxPdS7yll7q8Xtelpd5H0uVKVDQ2+xdo2xf/+Srjh3fvXjuJcIBgPB4MxGIB',
  'x/5punJ6//7p1JPT+3c1xemmeFNTPHV/vAl9baDHfwXZAL5bPG8dF/KOpo8DFTnfttVSSQqbUByKbX12iZa1MZUWOgYM4T2aKLlYmWmDwnPPi58SbleHpfw9mT5LWnYLplPX9M8y5cdSeO6DCo3HRyu6w5WVIWjZLZCsXeOrtoWi5UOOqvy9',
  'GezYrrW3Hajb2l/d2BCVzVU3vn3P2sT2zuqtBdWlgicfvKsPoY4DqKsIkjJ9F7mK4AIGZaInctlMGHA51CWzpwHcJnxEP6Q7J4fHtmqMARJljAfKywJY5NeqPAVOTWFak6p8AO7N19JhH/x8VavpMaijpSU8OLJ6qbvW6QwV+YP+yqrm1lCF',
  'z66qzSrWOR8W/tGoeGuVbvuURvlgq6WlvgLu23Ixkax9tQ7Z8IH55gyWSudV1mLTXyHzNyrGTqwGXE75RRa1ivrlqOSHReH44WfZNfoZsTBwsWYuUF0i477iaMmbwcui3JY0l2NKPfPbcU5MTAZ+Nge2h96s8i0rRzYZCtqQMmcz5jmqxv2e',
  '5nzF2CxbTrodP+QqK2rx9g7rgEVqKkfGx8Z8TqfmXBSoLI/Dm6lsdODRj8hoC/D9HAIdil0rlmK8CF4/JmPU+oCUZfu9XVlwZdD00sCZJmog9ZCr1BIO5MNnwCwaZcfqsa2y0YIeXxgGum5oSj+PO5vKwL7C/WK6dirqqR1bs2LUG6FDq2e2',
  'jkuTXRJqqA/vgUvpXTe8wVfR0O2vCgcrY4FQJCisARr3/ea6TsLUthn2OnKVbjg8rRxm2rWo6TIJyNI16NAHEV2Yx4Y0HhElXSF+VqvGqWcM6Csxs/gw+zbmRr0S7fC4Pe6ctmjrSHZYkKfVMfKuHs9WPt2jml6cOctpmn4tWOQqLJ3s6Z4s',
  'LSguiKlqsLi0tHRNR3KNy11aHHxAN3RfiatSt+FYWuzVL7RrlS5XpWZDb7s9AU4PKiXxpp726mRfb7K2rae22q0ormhde3e8vrmpvrazrTbqOlrsq/K6yso9ZVVoGo+rOHVxRQzhsr6KipC/wucPVKLH3ajr5ekej2ZA3lxfOW1I5lR4oR6/',
  'fKGOxlx6ZtUwolQuUBwt5QGO0B6/p8yvfnZuN+9GN1esGw5GQ34hB1XBRLAquiQSLKuOhnxV/ipi9ji5kt5/Zr0rNFAn7xKZtgu9W6IYdhm3mLpAjo6VULuqI2ioDiu3t7HjIZG22Dma1rWApoUmyyrncJnOvbZkcbC0oKBElsb6EonewsL8',
  '9gJMfPaL4o5hLmLXwo7llR0RT3l5aYl0Q1u7enqq2io94y6huWrN6CLv7DvkHewgOAsWIFfShLY1m9cUqTPp2tZcXfsO5531zX1YuGuDligpqLBxxeazcWhLFQEhy8GfnCmKqMBuRS0Pqp/0+DzVjcl6ezEmWrDuwXKXuySKmZVX5VxZbzGK',
  '6tj0McQAJQKCZ/i3NA+9AR0b+Qc6NuMUnqZjNTFZAQ9tSDegAccVows6dhnlHRbV+QTQdZ7FunjErv0RGvZnmhmn18eFR0bLyJXQAzq5AhyVgeLFXpZ32FdA+ZBFKUQ/X6mssJ55yKK8rUyAcqVF8aIu78hnxFsPY+sTPHt6ADnnweWU4cui',
  'IhQVvIar9G7V6NG5mtqmGt26zh6w6fqpDTaRM7z0u6XneDUkLExuwM4E4SleiR00xLr/+AL3r0L/i/vwVNg78v415n3sqjHv/6e8H55NYWfGh8Hn98jTp56RkR2HsevhEHYxwMcxG1y63XGdVlDHeJ7SwhzJjbp20pF30oEcujDuv0V/DP32',
  'PfLKrE3m9MopEd8dnn2QPE1/BjS3bD5unZPvitqGysqG2kC/TkuYsTpPqaPOJB1qCPobGvzBhtR2XfuxI+/HDotbdhW4DWH/iKjNTeR3sjY30dclWrMY6RWJrXrljFixJEQRguTO4WBGd0rVAtM1pFow8u8xpiUcl4I3/ztBE7EpMlcDuT5v',
  '4e9ua/EKeVnObzrUreRwdVyCz03IVeaNEpzs+XRW/23lLcoR3LpmZ4GlfAvaMim5RZbQGhmdIZxwa4lMlCncM3NE5FbkJj0WDQQiVcGYE4U1T3VObC8LeX1elF0QN7nBJKCmuTtU2RSON7VUuxyqjRd0rW/ZM9nQX11eHvWGuP5GTm3ds430',
  'OvoX1DY5t7Zua5FTy2jy9MKn9YTkXg7Kv1tFt0ruopULcEf/ki7zjX/On+j7KHblPIn5kY5eZ9iTI+JbbqWl9CNiRCVz4BctfFFXaLitdTjUFbw11B1sW768LdgdElqmGCEZ69jvJE5sIgC5GrDNRCkFXpzMKBe9VE5FE3IWisdLPRJqEogm',
  '4u9Ed3wSMMFqlWmqi2mTjE3auYAsx4WeqxeTIDauMl3cXMvYWgPQgV3chOtQT2/U+QxMVTPT4yKDBMgtmlED5LIFenVGiIq438L0GhWmrgWZJcR9lr4vkEHiYe3YS7gR+4gspEWfEx0tp3MdHW3zzjPIy7wrOeuVOeSeIzet3coD16wd+lIr',
  'Uhul4tRcIjSButR9mbMmcWMRnrBOTn8Cr75ehGskYVTh4wrPm3/MQfNu4tbBJF1iRmLNvzV2E+4It9jERaZN3SojgyxHPBwu19grirFJMw/Y0XE/onpObRL4B1Zv6UHznagZ7GtFNdGDDjjFr1D5axgGIpMM49QmuYd19jPkx+xvwmdwm4if',
  'ZZDkoDBX/8Nnq42dXY2qsQFTs2iiJUY1vnGrbewHl1/xo1GbTZt4/X2XvDbBFFX6832zn6FlyFFoSI8Vuyf3t0hFYFrtz6mNXV1NIkOVRVtaotTYyP5mG33jsit+NIYM15649NLjaxCkZNr+i2hY8Qh01m1GIgqzmZw7D5bqxYLoc7yQO3uA',
  '1HT0dC6TqxEeb7uqtns9peJq2Q19PSdW25kx5GD2Vcd6+mSPRPyf2+hVlMqNTwTCEoXL5QA4tScHcBRcxE1ff66fIblI6zY5fSwt87Zx3uYzi17e2ZN0OLzens4bZBnhwBMbKxXFt+Fz/ojkYlH3sVXgbKnBeH3Nie5FJg/kP8HD3Ii9zGp2',
  'zhUK+LIoZQUXeeMChSjXpyczpxI8U6/NqFejmaeqzd3iMadGRbQRwfxmDuYEGRcf0s09B+xYevPEuxdLDfZ3WktnxFpgch5WITh7Wzz49t+tN8ZMPZh+h2EXpWxv8js6Q1fm5BHMzPmFqamXJu313+XkYr7Fkmd+K71oOu8tMRO+CvsLCywv',
  'N+etMlGWdK1ShzF7FSdnSf2k0F/QXowzp/S0cy1/IvfCrrEBxViSrzQpxvTHOVuiGGflKw2KsY7+QtefNfKeM+ThWYfYRYY8uzJ5us09YVnnMH1xV242d+cWAPTEzMzKGnUDn+SwzHMulzbOzlKMwXyljjk2Wbw865DaAG/ca72RW+wh+cZQ',
  'nlLLHJszJQmL30b209uxn9wlkKsOC9TMdWv9bAGix/O2Y9xAlD6i9Y1xXVM3ULrh06eT3os4fY2pKuL1tUOKckibdy2kpxsc3AUOQuTz0nP6PDw9URfQgQYKziAPKBqxOK1ZoxcOL9bU9YytZ45V6VJX7c+WwjSOXQKihsX0p9SP3dp5VqyC',
  'ifHIEJHEnKuIzXBMOwwb778rc0Z/qvPnnc7nhfCYR2mzT5Kr4X/nzc9P5LDZ4bDxQXoSuIPT+Zx8PoZVoevZkwLR/KfxWqYBl3N8K0wLqjKesfxCIS8UszXQyxWdY4OJwnsGBnqyF4OAehaI2epe5WTqoKjVoMqcaxe91Ls2L0vIG+8UUVvF',
  '2AFexGKIJpzGHMiCvdP+iZ5eSc0KhzmBzoiKxMzT2wSyPYeD6s4u+NBfVlK2WFW7BNq1iPGmns5GVenBHhCQ1F6FBasYEHW1U9zvVdSWnkUtnPWLiRvuDzLqTX15oLFpiUj/A5RtsXguoap9CqusYEq3vOBqj6Im+rrxprzfgqwYxfoJMlJb',
  'FEwdBxlv7mgcWNLUNDDQJOccj9FblVLsdUZE1ULdsmB0+el9tVCoOb11tF9sNemXgPTIvKDzkcXiHpaTmNo/Mjf6fD8gHbVXdFIv9iPODJ4eiL5sC/p1iSAPcJq/fdlpQenpXWXfwewBDkTEjPvMxojNXQCbvxyWEIFyAoqIp1dQs/pt/gXW',
  'Vlv9CnNs1Dgcl6FVM5n9g9ZxZtWyzYZjE7Mz5i+vCPDb4RMhpOEazgEwirPdPFCxKVjppE6qa0PYdykMIOwxx74fHkMan9q1einedzgqw/VhsVEhZoibetzgk+HM3sNfo65DEnsOzsWekwtX0WNVcYGdipqOfQdUmqIUolX1gIBGBD6ybc3Q',
  '+kJqrGcGy29ZzMU9/BQ4Mpj0KpseWCbwVECYfO+Og6tGVRsYH9x3jkUbDyaFMUO0AqXHoMMnBLabu6iyEDvhf9Jrp0WD029r7FKK7cRg6X0c/+XRhHwvFReXcvO4RzyXGywuzEbqIU1CJRw+tDzKDSlX8jlEDY5vNpBcWvZL6SF826TuH6LV',
  'p6250tuR91XIczGXx5wLunshqnkhfQmIzCG6U3gFxQt5IGfLDrydOuWb8kesqJNb6G76Ixnfl5lZZTVeaK6yy1VzCeuE7lI3MbZZxSI9Zk+bmSrOVRVXW1R80ECccMUk46SR3o+7m8QljKJ4Z7N4WW0UJhIvbLLetahEfG1kC3b5VMl5f3wu',
  'gqHNq2fulPzZaLSiAunLOXW/y6LRe3CMRMsroh/LNsaTaZr07r6ItnwZVuwZfKtCw+9Dsk+7wAkRuzCSJjIZTcajkgcPl/4zj2JpkyqaljqFjYd0v92euq3LMWmo5yvK+dw+Ca/2EdVYbecPm95fJ0qZFflFNDMj5AjDKnLSZJb0ELY/3Ga3',
  '0/1i0TR1StOoYu/jysPcvtpQH2EOzHNF3qoxaXqlxeCwE3wfAfarg28yq8mSPitlo1xIYyUL5whiMLMZ53ZhJc8SUaG/lejI2RQrukO63Au1xpQ3k+vv0xcQiQTAMBKz1jjSsV6ZVSQr2ItCS5f7iuI+3d5iVwqX1rojLm+otLjCqRttBvcs',
  'in0/v6AgP2ZoVZpRl8x3FhWUFBlaULfXtMpVNNpAL5NfZRDeYHpNPDcqMIygV/ZvirHSUN5PHSOGHLpjijFCG3SdXmwYqevFwJxFKM+sGJeNiOD5CNq88QyRCOHYaaE86YiE8rkRCQU5u9YWCEtgmgzaY4/lxCbgyyTJ2bfZK+wFuRO+Bqjd',
  'kKhZzMKXTNyEzcEli5MZO9pK5j2ZzLl331B19VBNNX4Ha2qwTfCA6ujG/tjUrTgubUmEI4lEhA4MytvyVxAk8daapbU1S2vwv3ZpTeoApucPwFUF8Elfa49FhaFvT0Vzn1mEWKI2QZarsU+y19gV+MrLPmvnnzSr8XQMklAX5nqSG8C76c2n',
  'A7VF1uBerjeYeHjaY5LvipcXsVaW7FeTclkCzwm8nqauG1Pydo8uDqlKQb27tQdLY1rxjrxKp06dnU5aRgMVkRab0rlryfIPrjWU3u2do3AVNaWC8ci2zvHLh9W8A4e3tHvRSga2X5aUYCeGZqOlJeyK5R+aKq/Ydk41ggVLepuKAlirON9w',
  'wC9x5B3RnKHIcK+ndGBncvTqtWXu4X3JWkWrFZ5UedXwtRsD3r2HN6UCPo/LWFPk9vncrri+uMwr/PsAer0KFrkda6/jchUunHEoTfwiE7lkbRx0Sw2bHkmSQEx0wwIni8XsIGY2JqsydmA1SVGXb57a0dumKs2+zStaxxv7k8D7Q2Jhutyl',
  'OQYNLRRRWHlH6qv+AjzsDwbL/fAeo0OK2lsbc6jwIRTWuW7tks01ijrQH125uW5l66L1uNAal2GDQY1Di+v2s5pVxT/CxuJ+dwTRfeWJyqpYisQVtXmDqiSS4UaxSwqj7KiMkyP0H2yej1vyTOXHOLD/XqzzCCeeL51onOwUi+vv3irD4Eo5',
  'f/f3Uis9BVf9kvWL93SLeU5oto1ejXYdw/d4zhgRll3eS8O4p3uo7vSCXzpoqzhnvU8uhyHMUw71QHl5MFATrW/Lz/e6ghpfUz/eumKrdasiUN/S0lrsLS2La1qsZvuKaKFRaCvLLyrXDaMg/PL64QJRCR2Qa2V5rKLYUx8M1LdVB4tUpW8d',
  'NkFsHnXIGLNATU1VpL6sLFiOmVa0EbcrBluGN9CLA25v0OXIK8kr9VWW+CFZ8GvZKbRAAb7QNAJMZJ6GWMTSg0wOsdi/vlmHNhzesuXw7t2HZ2YO715zzYoV16zB79i1a2pbW+vqADzGnCUF+cXF+YXF0jFtr7NtObxr532bN9+3c9fhLUtW',
  'XDux+uqxsatXT1y74n2JmrtqWlpqKLcxpz2vuDjvcH5RUb65IYHWJPDVpiLaRe9DVIeox1n4bpS1i9jSA3JbW3JOVZJzQpLmelemEMTm7Lot3tTevqmzU/7WDsbjQzXid7B2sFyhHuooMRQ3UzSIXpHogc4K/1peaGDprJC92La+o0u819Wx',
  'vi11OD5UVz0Qjw9U1w3F78hnao+wL92qWODS8bEmSIEbAXJ5diNPSGgRfYtOKdXmWkjxP9Df14zU1Y00NIzW1Y02ZFTzW/VjjQ2j9fWjDY1j9SvaotE2kUx873HyUSCWBfN2w1qYlWmYxjFymiXMdVzYbpbzll96UnPeY2fMJ/tDr0CHSUQ8',
  'dQ/2gDdl0SaxMyH1Ir6cRmQk1fd0ofe+N7tRfnDwABua/V+5o4CwHB/tgLXmk90ugGcnWf/sn6E78pFBBoaRKIjT0W3nw4pjuQONvsxm282ZzbZH5D9hvSOaPJaLQH1WU3tUx3Kbqo5wexfrt2l7sCVgDzzf1Ft45zd4R3ztwnpnfoxb6pdc',
  'RWDbHjtfIpBNHlKUMDeGWL+u70HJGtVt/Zz327BnIgyvKx/7Fh1yj25OHXP7+BODg4mWwcEWdyCAFf+Ah3UOJRKgJYb6g56yQKDMg+0gNPVzNjH7LqKgwyInES0/x8Myw+kzdnJ/WZFe6LR5CnQjYFfz6yoKfcVqYQGUDkLfuVrU5GYTMubd',
  'Y2geEQ3vdDCH5nbqbgXqzlcOr9HF+snT7KjcSfKcxKH47AC+qEaE3+U2N9FJDNv8iIS1u46L7wMVeeJcU1vsWmNLpMT9BUfEwViRKxKFSVa1hjbsj0P+RWyIjqD3RWTdiFzvLMuUeNwqcR0boY3skzmzl4yinjHXtfHDgA10yuEpxBlaIym+',
  'pqeKOMKExNHEOYPkJKxzNYeuAY1fjG9cbcPX2g7g23MXw4MdwPFc+U26c/H9tl04C+A7b7vwXbd9ePIgntuJOekurOlciHPxZu77p7/dcNrbme9yzn5R8nL6H6J0Z8X+H/FVQKdFY/j6HsOX7CjkqQS/LszTgM8gRpBix4yIhmrHP4o46MX4',
  'HQDKRrGDbBS/K/DFPYrv1U3jdz14pfJ7exSzmHPwexD/qPzmHsWX9p7E7xfIF/H7NP5R9MRzghuUb2APP0ocXDq2Flyokv/Z7HdNcT8GXpi8n39g2wXnQlLmPiX//i9WZGn7'
].join(''),
 zB: [
  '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'
].join(''),
 logo: [
  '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',
  'CxxrNHtVsi21m4tygUNpebX97lSNJSBvv19k1h/7OmsrhfXoecSZLFziIhXORGYZ1cGkKJSOg02oJPLseXcd6zf9n0dORXG7zbmZFtl29NuctjrCEsojp+ykr76B2dn16npVDVS0RaYxlrl4zY3blnv81tMrXz0lRtlBDvt+cF8cP+I7WfXG',
  '+tRoSmIdvcaEZ5ZPNJbWFac5T2B5dj3Gpg++1FZW++6hpptPMtxaglKR6knoBVIOZPw54UX27z8abRcp01ttlESH0ZihI9oeKSeilAEgbOxVZ5pxJyHOXSLlK8OGDtEJjaWU/Ed1H3q38qnRdl31s+3ADHDYeYZ6C9hvz35DgtbsQETLOzdy',
  'VocRPpANtB22YeQ459ldyUn2U/8AKSe5/iPT0B71RUmS/MkOSZLzj77qitxxxRUpaj5knua66V6DhuE02Hx7EDep3nqfpoqaeofMbvKUpSrJaEpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpRFkrHkt5xqQZFmuU',
  'qC4fteCvSV/5k9j8xXov2aZFk5P7YvMyYjv4Sl8rY/kTpP6VhaVpNNCZO9LBtcbC/vqstt1tm+SUpStyxSlKURKUpREpSlESlKURKUpREpSlEX//2Q=='
].join('')
};
/* figura davanti e dietro: [area, lato, vista, punti]; gli angoli si arrotondano nel disegno */
var CORPO = [["testa","","davanti",[85.0,14.0,95.5,17.8,103.2,28.0,106.0,42.0,103.2,56.0,95.5,66.2,85.0,70.0,74.5,66.2,66.8,56.0,64.0,42.0,66.8,28.0,74.5,17.8]],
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
var CP = { 0x20ac: 128, 0x2026: 133, 0x2018: 145, 0x2019: 146, 0x201c: 147, 0x201d: 148, 0x2022: 149, 0x2013: 150, 0x2014: 151 };
var BIN = {};
function bin_(k) {
  if (!BIN[k]) { var b = Utilities.base64Decode(RIS[k]), s = '', i; for (i = 0; i < b.length; i += 4096) s += String.fromCharCode.apply(null, b.slice(i, i + 4096).map(function (v) { return v & 255; })); BIN[k] = s; }
  return BIN[k];
}
/* testo per il PDF: le lettere che il carattere non ha (\u010d, \u0219, \u0142...) si scrivono senza segno, non con un punto interrogativo */
function win_(s) {
  s = String(s).normalize('NFC'); var o = '', i;
  for (i = 0; i < s.length; i++) {
    var ch = s.charAt(i), c = s.charCodeAt(i); c = CP[c] || (c === 0x2212 ? 150 : c === 0x2032 ? 39 : c);
    if (c >= 0xd800 && c <= 0xdfff) { i++; o += '?'; continue; }
    if (c >= 0x300 && c <= 0x36f) continue;
    if (c >= 32 && c < 256 && !(c > 126 && c < 160 && [128, 133, 145, 146, 147, 148, 149, 150, 151].indexOf(c) < 0)) o += String.fromCharCode(c); else o += piane_(ch).replace(/[^ -~]/g, '') || '?';
  }
  return o;
}
function largo_(s, f, z) { s = win_(s); var w = 0, W = RIS['w' + f]; for (var i = 0; i < s.length; i++) w += W[s.charCodeAt(i) - 32] || 0; return w * z / 1000; }
function n_(v) { return String(Math.round(v * 100) / 100); }
function col_(h) { return [1, 3, 5].map(function (i) { return n_(parseInt(h.substr(i, 2), 16) / 255); }).join(' '); }

function Pdf(titolo) { this.pg = []; this.titolo = titolo; this.H = 841.89; this.W = 595.28; this.M = 40; }
Pdf.prototype = {
  pagina: function () { this.o = []; this.pg.push(this.o); this.r(0, 0, this.W, this.H, K.fondo); this.y = this.M; return this; },
  r: function (x, y, w, h, c) { this.o.push(col_(c) + ' rg ' + [x, this.H - y - h, w, h].map(n_).join(' ') + ' re f'); },
  l: function (p, c, w, tratto) { var H = this.H; this.o.push(col_(c) + ' RG ' + n_(w || 0.6) + ' w 1 J 1 j [' + (tratto || '') + '] 0 d ' + p.map(function (q, i) { return n_(q[0]) + ' ' + n_(H - q[1]) + (i ? ' l' : ' m'); }).join(' ') + ' S'); },
  c: function (x, y, r, c, bordo) {
    var k = r * 0.5523, Y = this.H - y, m = function (a) { return a.map(n_).join(' '); };
    this.o.push(col_(c) + ' rg ' + (bordo ? col_(bordo) + ' RG 1.6 w [] 0 d ' : '') + m([x + r, Y]) + ' m ' + m([x + r, Y + k, x + k, Y + r, x, Y + r]) + ' c ' + m([x - k, Y + r, x - r, Y + k, x - r, Y]) + ' c ' + m([x - r, Y - k, x - k, Y - r, x, Y - r]) + ' c ' + m([x + k, Y - r, x + r, Y - k, x + r, Y]) + ' c ' + (bordo ? 'b' : 'f'));
  },
  /* f: C condensato, B testo; a: s sinistra, d destra, c centro */
  t: function (x, y, s, f, z, c, a) { var w = a === 'd' || a === 'c' ? largo_(s, f, z) : 0; x -= a === 'd' ? w : a === 'c' ? w / 2 : 0; this.o.push('BT /' + f + ' ' + n_(z) + ' Tf ' + col_(c || K.testo) + ' rg ' + n_(x) + ' ' + n_(this.H - y) + ' Td (' + win_(s).replace(/[\\()]/g, '\\$&') + ') Tj ET'); return this; },
  /* poligono con gli angoli arrotondati; k scala */
  sagoma: function (q, x, y, k, c) {
    var n = q.length / 2, H = this.H, o = [col_(c) + ' rg'], P = function (i) { i = (i + n) % n; return [x + q[2 * i] * k, y + q[2 * i + 1] * k]; }, m = function (a) { return n_(a[0]) + ' ' + n_(H - a[1]); };
    for (var i = 0; i < n; i++) {
      var v = P(i), verso = function (w) { var d = Math.sqrt((w[0] - v[0]) * (w[0] - v[0]) + (w[1] - v[1]) * (w[1] - v[1])), t = Math.min(9 * k, d / 2) / d; return [v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]; }, a = verso(P(i - 1)), b = verso(P(i + 1)), t = function (u) { return [u[0] + (v[0] - u[0]) * 2 / 3, u[1] + (v[1] - u[1]) * 2 / 3]; };
      o.push(m(a) + (i ? ' l' : ' m'), m(t(a)) + ' ' + m(t(b)) + ' ' + m(b) + ' c');
    }
    this.o.push(o.join(' ') + ' h f');
  },
  logo: function (x, y, h) { var w = h * RIS.lw / RIS.lh; this.o.push('q ' + [w, 0, 0, h, x, this.H - y - h].map(n_).join(' ') + ' cm /L Do Q'); return w; },
  /* testo a capo; torna la y dopo l'ultima riga */
  capo: function (x, y, s, f, z, c, max, passo) {
    var r = '', me = this, giu = function () { me.t(x, y, r, f, z, c); y += passo; };
    String(s).split(' ').forEach(function (p) {
      while (largo_(p, f, z) > max) { var k = p.length; while (k > 1 && largo_(p.slice(0, k), f, z) > max) k--; if (r) { giu(); r = ''; } r = p.slice(0, k); giu(); r = ''; p = p.slice(k); }
      if (r && largo_(r + ' ' + p, f, z) > max) { giu(); r = p; } else r = r ? r + ' ' + p : p;
    });
    if (r) giu(); return y;
  },
  righe: function (s, f, z, max) { var n = 0, me = { t: function () { n++; } }; Pdf.prototype.capo.call(me, 0, 0, s, f, z, K.testo, max, 1); return n; },
  /* spazio per un blocco alto h, altrimenti pagina nuova */
  posto: function (h) { if (this.y + h > this.H - this.M - 12) { this.pagina(); this.y += 6; return true; } return false; },
  blob: function (nome) {
    var ob = [], add = function (s) { ob.push(s); return ob.length; }, st = function (d, s) { return '<<' + d + '/Length ' + s.length + '>>\nstream\n' + s + '\nendstream'; }, F = {}, me = this;
    ['C', 'B'].forEach(function (f) {
      var m = RIS['m' + f], a = add(st('/Filter/FlateDecode/Length1 ' + m[0], bin_('z' + f)));
      var d = add('<</Type/FontDescriptor/FontName/' + m[5] + '/Flags 32/FontBBox[' + m[4].join(' ') + ']/ItalicAngle 0/Ascent ' + m[1] + '/Descent ' + m[2] + '/CapHeight ' + m[3] + '/StemV 80/FontFile2 ' + a + ' 0 R>>');
      F[f] = add('<</Type/Font/Subtype/TrueType/BaseFont/' + m[5] + '/FirstChar 32/LastChar 255/Widths[' + RIS['w' + f].join(' ') + ']/FontDescriptor ' + d + ' 0 R/Encoding/WinAnsiEncoding>>');
    });
    var L = add(st('/Type/XObject/Subtype/Image/Width ' + RIS.lw + '/Height ' + RIS.lh + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode', bin_('logo')));
    var kids = [], padre = ob.length + this.pg.length * 2 + 1, tot = this.pg.length;
    this.pg.forEach(function (o, i) {
      me.o = o; me.t(me.M, me.H - 24, me.piede || me.titolo, 'B', 7.5, K.grigio); me.t(me.W - me.M, me.H - 24, 'pagina ' + (i + 1) + ' di ' + tot, 'B', 7.5, K.grigio, 'd');
      var c = add(st('', o.join('\n')));
      kids.push(add('<</Type/Page/Parent ' + padre + ' 0 R/MediaBox[0 0 ' + me.W + ' ' + me.H + ']/Contents ' + c + ' 0 R/Resources<</Font<</C ' + F.C + ' 0 R/B ' + F.B + ' 0 R>>/XObject<</L ' + L + ' 0 R>>>>>>') + ' 0 R');
    });
    add('<</Type/Pages/Count ' + tot + '/Kids[' + kids.join(' ') + ']>>');
    var cat = add('<</Type/Catalog/Lang(it-IT)/Pages ' + padre + ' 0 R>>'), inf = add('<</Title(' + win_(this.titolo).replace(/[\\()]/g, '\\$&') + ')/Author(Davide Palmieri)>>');
    var s = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n', pos = [];
    ob.forEach(function (b, i) { pos.push(s.length); s += (i + 1) + ' 0 obj\n' + b + '\nendobj\n'; });
    var x = s.length; s += 'xref\n0 ' + (ob.length + 1) + '\n0000000000 65535 f \n' + pos.map(function (p) { return ('0000000000' + p).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer\n<</Size ' + (ob.length + 1) + '/Root ' + cat + ' 0 R/Info ' + inf + ' 0 R>>\nstartxref\n' + x + '\n%%EOF';
    var by = new Array(s.length), i; for (i = 0; i < s.length; i++) { var c = s.charCodeAt(i); by[i] = c > 127 ? c - 256 : c; }
    return Utilities.newBlob(by, 'application/pdf', nome);
  }
};

function taglia_(s, f, z, max) { if (largo_(s, f, z) <= max) return s; while (s.length > 1 && largo_(s + '…', f, z) > max) s = s.slice(0, -1); return s.trim() + '…'; }
function testata_(p, titolo, sotto) {
  var w = p.logo(p.M, p.y, 62), x = p.M + w + 16, max = p.W - p.M - x - 76, z = 30; while (z > 17 && largo_(titolo, 'C', z) > max) z -= 0.5;
  p.t(x, p.y + 32, taglia_(titolo, 'C', z, max), 'C', z, K.testo); p.t(x, p.y + 51, sotto, 'B', 10, K.due);
  p.t(p.W - p.M, p.y + 32, 'FUTSAFE', 'C', 15, K.giallo, 'd'); p.y += 86;
}
/* titolo e, sotto, una riga che dice come si legge */
function titolo_(p, s, nota) { p.t(p.M, p.y + 11, s, 'C', 14, K.testo); p.y += 20; if (nota) p.y = p.capo(p.M, p.y + 4, nota, 'B', 9, K.due, p.W - 2 * p.M, 11.5) + 2; }
function leggenda_(p, y, voci) {                                        // allineata a destra: [testo, colore, 'q'|'l'|'t']
  var x = p.W - p.M; voci.slice().reverse().forEach(function (v) { p.t(x, y, v[0], 'B', 8, K.due, 'd'); x -= largo_(v[0], 'B', 8) + 5; if (v[2] === 'q') p.r(x - 7, y - 6.5, 7, 7, v[1]); else p.l([[x - 12, y - 3], [x, y - 3]], v[1], 1.6, v[2] === 't' ? '3 3' : ''); x -= v[2] === 'q' ? 19 : 24; });
}
function passo_(max, n) { var g = Math.pow(10, Math.floor(Math.log(max / n) / Math.LN10)), k = [1, 2, 2.5, 5, 10].filter(function (q) { return q * g * n >= max * 0.999; })[0] || 10; return k * g; }
/* riquadro di un grafico: assi, griglia e scale. y0..y1 valori; nomi: funzione che dà l'etichetta, altrimenti il numero */
var FINE = 32;                                                          // spazio a destra per l'ultimo valore
function riquadro_(p, h, y0, y1, passo, dec, nomi, fine) {
  var G = { x: p.M + 30, w: p.W - 2 * p.M - 30 - (fine || 0), y: p.y, h: h }, v;
  G.Y = function (q) { return G.y + G.h * (1 - (q - y0) / (y1 - y0)); };
  for (v = y0; v <= y1 + 1e-9; v += passo) { p.l([[G.x, G.Y(v)], [G.x + G.w, G.Y(v)]], v === y0 ? '#474747' : K.griglia, 0.6); p.t(G.x - 6, G.Y(v) + 3, nomi ? nomi(v) : f_(v, dec), 'B', 8, K.due, 'd'); }
  return G;
}
/* etichette dei lunedì sull'asse dei giorni */
function giorni_(p, G, t0, n) {
  var dx = G.w / n, i, salta = n > 63 ? 14 : 7, m = [];
  for (i = 0; i < n; i++) if ((t0 + i + 3) % 7 === 0) m.push(i);
  m.filter(function (_, j) { return salta === 7 || j % 2 === 0; }).forEach(function (i) { var x = G.x + dx * (i + 0.5); p.l([[x, G.y + G.h], [x, G.y + G.h + 3]], '#474747', 0.6); p.t(x, G.y + G.h + 13, gm_(data_(t0 + i)), 'B', 8, K.due, 'c'); });
}
var FIN = 56;                                                            // giorni mostrati nei grafici
function finestra_(S) { var n = Math.max(28, Math.min(FIN, S.n)), t1 = S.t0 + S.n - 1; return { n: n, t0: t1 - n + 1, da: S.n - n }; }   // da < 0: giorni prima della prima seduta

/* ---------- parole al posto dei numeri. Le soglie sono quelle dell'ACWR ---------- */
function dice_(q) { return q > CFG.ACWR_SOGLIA ? 'molto più del solito' : q > CFG.ACWR_ALTO ? 'più del solito' : q >= CFG.ACWR_BASSO ? 'nella norma' : 'meno del solito'; }
function volte_(v) { return v < 0.01 ? '0' : { '0.5': 'metà', '1': 'solito', '1.5': '+50%', '2': 'doppio', '3': 'triplo' }[String(v)] || piuMeno_(v); }
function sforzo_(v) { return v < 1.5 ? 'molto leggero' : v < 2.5 ? 'leggero' : v < 3.5 ? 'moderato' : v < 4.5 ? 'abbastanza pesante' : v < 6.5 ? 'pesante' : v < 8.5 ? 'molto pesante' : 'quasi massimo'; }
var QUANDO = ['giorno dopo', '5 giorni prima', '4 giorni prima', '3 giorni prima', '2 giorni prima', 'giorno prima', 'partita'];      // stesso ordine di MD
function quando_(m) { return QUANDO[MD.indexOf(m)]; }
function rpe_(v) { return v === 11 ? 'oltre 10' : f_(v, v % 1 ? 1 : 0); }
function salto_(R) { var v = Math.round(R.pct); return !v ? 'salta come al solito' : 'salta ' + il_(Math.abs(v)) + '% ' + (v > 0 ? 'più' : 'meno') + ' del solito'; }

/* carico sRPE di ogni giorno, con carico acuto e cronico */
function graficoCarico_(p, S, h, squadra) {
  titolo_(p, squadra ? 'Quanto ha lavorato la squadra ogni giorno' : 'Quanto ha lavorato ogni giorno', 'Ogni colonna è un giorno: più è alta, più è stato pesante. Carico = minuti × sforzo da 0 a 10' + (squadra ? ', in media per giocatore.' : '.'));
  leggenda_(p, p.y + 5, [['allenamento', K.all, 'q'], ['partita', K.par, 'q'], ['media dell\'ultima settimana', K.testo, 'l'], ['media dell\'ultimo mese', K.grigio, 'l']]); p.y += 14;
  var W = finestra_(S), i, m = 1, da = S.salta || 0, v = function (a, i) { return W.da + i >= da ? a[W.da + i] : 0; };
  for (i = 0; i < W.n; i++) m = Math.max(m, v(S.tot, i)); m = Math.max(m, 100) * 1.05;
  var ps = passo_(m, 4), G = riquadro_(p, h, 0, Math.ceil(m / ps) * ps, ps, 0, null, FINE), dx = G.w / W.n, b = Math.min(14, dx - 2);
  for (i = 0; i < W.n; i++) {
    var a = v(S.all, i), q = v(S.par, i), x = G.x + dx * (i + 0.5) - b / 2, ya = G.Y(a);
    if (a > 0) p.r(x, ya, b, G.Y(0) - ya, K.all);
    if (q > 0) { var yq = G.Y(a + q); p.r(x, yq, b, Math.max(0.5, ya - yq - (a > 0 ? 1.2 : 0)), K.par); }
  }
  [[S.cronico, K.grigio], [S.acuto, K.testo]].forEach(function (s) { var l = []; for (var i = 0; i < W.n; i++) if (W.da + i >= da) l.push([G.x + dx * (i + 0.5), G.Y(s[0][W.da + i])]); if (l.length > 1) p.l(l, s[1], 1.6); });
  giorni_(p, G, W.t0, W.n); p.y += h + 30;
}
/* ACWR: la scala è in parole, 1 = solito */
function graficoAcwr_(p, S, h, squadra) {
  titolo_(p, 'Ultima settimana rispetto al solito', 'Il solito è la media dell\'ultimo mese ' + (squadra ? 'della squadra' : 'dello stesso giocatore') + '. Dentro la fascia il carico è nella norma, sopra il tratteggio è molto più alto.');
  leggenda_(p, p.y + 5, (S.maturo ? [['confronto con il solito', K.giallo, 'l']] : []).concat([['prime 4 settimane, ancora indicativo', K.grigio, 'l'], ['nella norma', K.fascia, 'q'], ['molto più del solito', K.allerta, 't']])); p.y += 14;
  var W = finestra_(S), da = S.salta || 0, i, m = 2; for (i = 0; i < W.n; i++) if (W.da + i >= da && S.acwr[W.da + i] > m) m = S.acwr[W.da + i];
  var y1 = Math.ceil(m * 2) / 2, H = p.y, G;
  var Y = function (q) { return H + h * (1 - q / y1); };
  p.r(p.M + 30, Y(CFG.ACWR_ALTO), p.W - 2 * p.M - 30 - FINE, Y(CFG.ACWR_BASSO) - Y(CFG.ACWR_ALTO), K.fascia);
  G = riquadro_(p, h, 0, y1, 0.5, 1, volte_, FINE); var dx = G.w / W.n;
  p.l([[G.x, G.Y(CFG.ACWR_SOGLIA)], [G.x + G.w, G.Y(CFG.ACWR_SOGLIA)]], K.allerta, 1, '3 3');
  var g = [], ok = [], ult = null;
  for (i = 0; i < W.n; i++) { var k = W.da + i, q = k >= da ? S.acwr[k] : NaN; if (!isFinite(q)) continue; var pt = [G.x + dx * (i + 0.5), G.Y(q)]; if (k <= 27) g.push(pt); if (k >= 27) ok.push(pt); ult = [pt, q, k >= 27]; }
  if (g.length > 1) p.l(g, K.grigio, 1.8); if (ok.length > 1) p.l(ok, K.giallo, 2);
  if (ult) { p.c(ult[0][0], ult[0][1], 4, ult[2] ? K.giallo : K.grigio, K.fondo); p.t(G.x + G.w + 4, ult[0][1] + 4, piuMeno_(ult[1]), 'C', 11.5, K.testo); }
  giorni_(p, G, W.t0, W.n); p.y += h + 30;
}
function graficoCmj_(p, a, h) {
  var R = a.R, c = a.cmj.slice(-12); if (R.m) leggenda_(p, p.y + 11, [['il suo solito', K.fascia, 'q']]);
  titolo_(p, 'Salto di ogni settimana', 'Media dei tre salti, in cm. Sotto la fascia salta meno del solito: può essere affaticato.'); p.y += 4;
  var v = c.map(function (q) { return q.media; }).concat(R.m ? [R.m - R.s, R.m + R.s] : []), lo = Math.floor((Math.min.apply(null, v) - 1) / 2) * 2, hi = Math.ceil((Math.max.apply(null, v) + 1.5) / 2) * 2, ps = Math.max(2, passo_(hi - lo, 4)); hi = lo + Math.ceil((hi - lo) / ps) * ps;
  var Y = function (q) { return p.y + h * (1 - (q - lo) / (hi - lo)); }; if (R.m) p.r(p.M + 30, Y(R.m + R.s), p.W - 2 * p.M - 30, Y(R.m - R.s) - Y(R.m + R.s), K.fascia);
  var G = riquadro_(p, h, lo, hi, ps, ps % 1 ? 1 : 0), dx = G.w / Math.max(6, c.length);
  var l = c.map(function (q, i) { return [G.x + dx * (i + 0.5), G.Y(q.media)]; }); if (l.length > 1) p.l(l, K.giallo, 2);
  l.forEach(function (q, i) { p.c(q[0], q[1], 4, K.giallo, K.fondo); p.t(q[0], q[1] - 8, f_(c[i].media, 1), 'C', 10, K.testo, 'c'); p.t(q[0], G.y + G.h + 13, gm_(c[i].data), 'B', 8, K.due, 'c'); });
  p.y += h + 30;
}
/* check quotidiano: una riga per voce, una casella per giorno. Spiccano solo i voti bassi, in arancione */
var DOMANDE = [['Sonno', '5 = ha dormito benissimo'], ['Dolori muscolari', '5 = nessun dolore'], ['Umore', '5 = ottimo']];
function tinta_(v) { return v < 1.75 ? '#f18a59' : v < 2.6 ? '#9c5a3c' : v < 3.4 ? '#4d4d4d' : v < 4.3 ? '#363636' : '#2a2a2a'; }
/* giorni: { giorno: [sonno, dolori, umore] } */
function graficoCheck_(p, giorni, oggi, squadra) {
  var N = 28, t0 = giorno_(oggi) - N + 1, alto = 20, G = { x: p.M + 104, w: p.W - 2 * p.M - 104, h: alto * 3 }, dx = G.w / N, i;
  titolo_(p, squadra ? 'Come sta la squadra' : 'Come sta', (squadra ? 'Media di chi ha fatto il check quel giorno' : 'Lo dice il giocatore una volta al giorno') + ', con un voto da 1 a 5: più è alto, meglio è. In arancione i voti bassi.'); p.y += 4; G.y = p.y;
  DOMANDE.forEach(function (d, j) {
    var y = G.y + alto * j; p.t(p.M, y + 9, d[0], 'B', 9, K.testo); p.t(p.M, y + 17.5, d[1], 'B', 7, K.due);
    for (i = 0; i < N; i++) {
      var g = giorni[t0 + i], v = g ? g[j] : NaN, x = G.x + dx * i; p.r(x + 0.7, y + 1, dx - 1.4, alto - 3, isFinite(v) ? tinta_(v) : '#1f1f1f');
      if (isFinite(v)) p.t(x + dx / 2, y + 13, squadra ? f_(v, 1) : f_(v), 'C', squadra ? 8.5 : 10, v < 1.75 ? K.fondo : K.testo, 'c');
    }
  });
  giorni_(p, G, t0, N); p.y += G.h + 26;
}
function numeri_(p, v) {                                                 // una riga di valori principali: [nome, valore, spiegazione, colore]
  var w = (p.W - 2 * p.M) / v.length; v.forEach(function (q, i) { var x = p.M + w * i; if (i) p.l([[x - 8, p.y + 2], [x - 8, p.y + 48]], K.riga, 0.8); p.t(x, p.y + 9, q[0], 'B', 9, K.due); p.t(x, p.y + 34, q[1], 'C', 25, q[3] || K.testo); p.t(x, p.y + 48, taglia_(q[2], 'B', 8, w - 12), 'B', 8, K.due); }); p.y += 68;
}
/* col: [titolo, x relativa 0-1, allineamento]; una cella può essere [testo, colore]; gruppi: [titolo, da, a] sopra le colonne */
function tabella_(p, col, dati, z, gruppi) {
  var L = p.W - 2 * p.M, alto = 15, X = function (c) { return p.M + L * c; }, primo = L * ((col[1][2] === 'd' ? col[1][1] - 0.075 : col[1][1] - 0.01)), testa = function () {
    if (gruppi) { gruppi.forEach(function (g) { p.t(X((g[1] + g[2]) / 2), p.y + 8, g[0], 'B', 8, K.due, 'c'); p.l([[X(g[1]), p.y + 12.5], [X(g[2]), p.y + 12.5]], K.riga, 0.8); }); p.y += 14; }
    col.forEach(function (c) { p.t(X(c[1]), p.y + 9, c[0], 'B', 8, K.due, c[2]); }); p.l([[p.M, p.y + 14], [p.W - p.M, p.y + 14]], K.riga, 0.8); p.y += alto + 2;
  };
  p.posto(alto * 3 + (gruppi ? 14 : 0)); testa();
  dati.forEach(function (r) { if (p.posto(alto)) testa(); col.forEach(function (c, i) { var q = r[i], k = K.testo; if (Array.isArray(q)) { k = q[1]; q = q[0]; } p.t(X(c[1]), p.y + 9, i ? q : taglia_(q, 'C', z + 1.5, primo), i ? 'B' : 'C', i ? z : z + 1.5, k, c[2]); }); p.l([[p.M, p.y + 14], [p.W - p.M, p.y + 14]], K.griglia, 0.5); p.y += alto; });
  p.y += 14;
}
/* righe «nome, testo» con il testo a capo */
var CN = 128;                                                            // larghezza della colonna dei nomi
function voce_(p, nome, righe, colore, z) {
  var m = p.W - 2 * p.M - CN, n = 0; righe.forEach(function (s) { n += p.righe(s, 'B', z, m); }); p.posto(n * (z + 3) + 6);
  p.t(p.M, p.y + 9, taglia_(nome, 'C', 11.5, CN - 10), 'C', 11.5, colore); righe.forEach(function (s, i) { p.y = p.capo(p.M + CN, p.y + 9, s, 'B', z, i ? K.due : K.testo, m, z + 3) - 9; }); p.y += 6;
}

/* ---------- infortuni ---------- */
function figura_(p, x, y, h, colore) {
  var k = h / 500; CORPO.forEach(function (r) { p.sagoma(r[3], x, y, k, colore(r[0], r[1], r[2])); });
  p.t(x + 85 * k, y + h + 9, 'davanti', 'B', 8, K.due, 'c'); p.t(x + 255 * k, y + h + 9, 'dietro', 'B', 8, K.due, 'c'); return 340 * k;
}
function tocca_(x, area, lato, vista) { return x.area === area && (!lato || !x.lato || x.lato === 'due' || x.lato === lato) && (!x.vista || x.vista === vista); }
function infortuniAtleta_(p, a, oggi) {
  var v = a.inf.slice().sort(function (x, y) { var r = function (q) { return q.passato ? 2 : q.rientro ? 1 : 0; }; return r(x) - r(y) || (x.data < y.data ? 1 : -1); }), h = 165, col = function (x) { return x.passato ? K.grigio : x.rientro ? K.giallo : K.allerta; };
  p.posto(h + 62); leggenda_(p, p.y + 11, [['in corso', K.allerta, 'q'], ['finiti, di questa stagione', K.giallo, 'q'], ['di prima della registrazione', K.grigio, 'q']]); titolo_(p, 'Infortuni', 'Li segnala il giocatore.');
  var y0 = p.y + 4, w = figura_(p, p.M, y0, h, function (ar, l, vi) { var t = v.filter(function (x) { return tocca_(x, ar, l, vi); })[0]; return t ? col(t) : K.corpo; }), X = p.M + w + 24, W = p.W - p.M - X, giu = y0 + h + 14, qui = p.pg.length; p.y = y0;
  v.forEach(function (x) {
    var r = descrivi_(x, oggi), n = 0; r.forEach(function (s) { n += p.righe(s, 'B', 9.5, W); });
    if (p.posto(n * 12.5 + 10)) { X = p.M; W = p.W - 2 * p.M; } else if (p.pg.length === qui && p.y > giu) { /* sotto la figura */ }
    p.r(X - 10, p.y + 1, 3, n * 12.5, col(x)); r.forEach(function (s, i) { p.y = p.capo(X, p.y + 9, s, 'B', 9.5, i ? K.due : K.testo, W, 12.5) - 9; }); p.y += 9;
  });
  if (p.pg.length === qui) p.y = Math.max(p.y, giu); p.y += 12;
}
/* incidenza e burden per 1000 ore: infortuni in allenamento e in partita, esposizione dai minuti inseriti (dal primo giorno di dati di ognuno) */
function epidemia_(at, oggi) {
  var o = { nuovi: 0, aperti: 0, hA: 0, hP: 0, iA: 0, iP: 0, persi: 0, tutti: 0 };
  at.forEach(function (a) {
    a.sed.forEach(function (s) { o[s.tipo === 'Partita' ? 'hP' : 'hA'] += s.min / 60; }); var t0 = a.sed.length ? a.sed[0].data : null;
    a.inf.forEach(function (x) { if (x.passato) return; var g = x.rientro ? x.giorni : Math.max(0, giorno_(oggi) - giorno_(x.data)); o.nuovi++; o.tutti += g; if (!x.rientro) o.aperti++; if (!t0 || x.data < t0 || !/^(Allenamento|Partita)$/.test(x.quando)) return; o[x.quando === 'Partita' ? 'iP' : 'iA']++; o.persi += g; });
  });
  return o;
}
function infortuniSquadre_(p, D, T) {
  var tutti = []; D.atleti.forEach(function (a) { a.inf.forEach(function (x) { if (!x.passato) tutti.push(x); }); });
  if (!tutti.length) { p.posto(46); titolo_(p, 'Infortuni'); p.t(p.M, p.y + 9, 'Nessuno segnalato dopo la registrazione.', 'B', 10, K.due); p.y += 26; return; }
  p.pagina(); testata_(p, 'Infortuni', 'Tutte le squadre, ' + piena_(D.oggi));
  var ap = []; D.atleti.forEach(function (a) { a.aperti.forEach(function (x) { ap.push([a, x]); }); });
  if (ap.length) { titolo_(p, 'Infortunati adesso', 'Li segnala il giocatore: tipo e gravità vanno confermati da un medico o da un fisioterapista.'); p.y += 2; ap.forEach(function (q) { voce_(p, q[0].nome, descrivi_(q[1], D.oggi), K.giallo, 9.5); }); p.y += 12; }
  var conta = function (ar, l, v) { return tutti.filter(function (x) { return tocca_(x, ar, l, v); }).length; }, max = Math.max.apply(null, CORPO.map(function (r) { return conta(r[0], r[1], r[2]); })), h = 270, scala = ['#6b5a1d', '#a5871b', '#fecd17'], tono = function (n) { return scala[max === 1 ? 2 : Math.min(2, Math.floor((n - 1) / (max - 1) * 2.999))]; };
  var elenchi = [['Zona', function (x) { return nomeArea_(x.area, '', x.vista); }], ['Che cosa', function (x) { return detto_(x.tipo); }], ['Come è successo', function (x) { return x.ins === 'graduale' ? 'piano piano, senza un momento preciso' : detto_(x.contatto); }]].map(function (e) { var c = {}; tutti.forEach(function (x) { var q = e[1](x); if (q) c[q] = (c[q] || 0) + 1; }); return { t: e[0], c: c, v: Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 7) }; }).filter(function (e) { return e.v.length; });
  var alti = 0; elenchi.forEach(function (e) { alti += 25 + 13.5 * e.v.length; });
  p.posto(Math.max(h + 30, alti) + 32); titolo_(p, 'Dove si sono fatti male', (tutti.length === 1 ? 'Un infortunio' : tutti.length + ' infortuni') + ' da quando si sono registrati. Il numero sulla figura dice quanti.');
  var y0 = p.y, w = figura_(p, p.M, y0, h, function (ar, l, v) { var n = conta(ar, l, v); return n ? tono(n) : K.corpo; }), k = h / 500;
  CORPO.forEach(function (r) { var n = conta(r[0], r[1], r[2]); if (!n) return; var q = r[3], sx = 0, sy = 0, m = q.length / 2; for (var i = 0; i < m; i++) { sx += q[2 * i]; sy += q[2 * i + 1]; } p.t(p.M + sx / m * k, y0 + sy / m * k + 3.5, String(n), 'C', 10, tono(n) === scala[2] ? K.fondo : K.testo, 'c'); });
  var X = p.M + w + 34;
  elenchi.forEach(function (e) { p.t(X, p.y + 9, e.t, 'C', 12, K.testo); p.y += 16; e.v.forEach(function (q) { p.t(X, p.y + 9, taglia_(q, 'B', 9.5, p.W - p.M - X - 20), 'B', 9.5, K.due); p.t(p.W - p.M, p.y + 9, String(e.c[q]), 'C', 11, K.testo, 'd'); p.y += 13.5; }); p.y += 9; });
  p.y = Math.max(p.y, y0 + h + 30);
  p.posto(150); titolo_(p, 'Quanto pesano');
  var i1000 = function (n, ore) { return ore >= 100 ? f_(1000 * n / ore, 1) : '–'; };
  tabella_(p, [['Squadra', 0, 's'], ['Infortuni', 0.28, 'd'], ['In corso', 0.38, 'd'], ['Giorni persi', 0.5, 'd'], ['Ore in campo', 0.63, 'd'], ['in allenamento', 0.77, 'd'], ['in partita', 0.87, 'd'], ['giorni persi', 1, 'd']], T.map(function (t) { var e = epidemia_(t.a, D.oggi); return [t.q.n, String(e.nuovi), String(e.aperti), String(e.tutti), f_(e.hA + e.hP), i1000(e.iA, e.hA), i1000(e.iP, e.hP), i1000(e.persi, e.hA + e.hP)]; }), 9.5, [['ogni 1000 ore in campo', 0.67, 1]]);
  p.y = p.capo(p.M, p.y - 4, 'Le colonne «ogni 1000 ore» servono a confrontare squadre che giocano quantità diverse: 1000 ore sono 20 giocatori in campo per 50 ore. Il valore compare da 100 ore in su; con pochi infortuni cambia molto da una settimana all\'altra.', 'B', 9, K.due, p.W - 2 * p.M, 12) + 10;
}

/* settimana tipo: carico medio delle sedute inserite, per giorno dalla gara, ultime 4 settimane */
function graficoMicro_(p, at, oggi, h, minimo) {
  var t = giorno_(oggi), c = MD.map(function () { return []; }), chi = MD.map(function () { return {}; }), g = at[0].gara;
  at.forEach(function (a) { var d = {}; a.sed.forEach(function (s) { if (t - giorno_(s.data) < 28) d[s.data] = (d[s.data] || 0) + s.carico; }); Object.keys(d).forEach(function (k) { var j = MD.indexOf(md_(k, g)); c[j].push(d[k]); chi[j][a.id] = 1; }); });
  var m = c.map(function (v, j) { return Object.keys(chi[j]).length >= (minimo || 1) ? media_(v) : NaN; }), top = Math.max.apply(null, m.filter(isFinite)); if (!isFinite(top) || top <= 0) return;
  p.posto(h + 84); titolo_(p, 'Come è distribuito il carico nella settimana', 'Media delle ultime 4 settimane, contando solo chi ha inserito la seduta. Si gioca di ' + SETT[g] + '.' + (minimo ? ' Solo i giorni con almeno ' + minimo + ' giocatori.' : '')); p.y += 10;
  var ps = passo_(top * 1.1, 3), G = riquadro_(p, h, 0, Math.ceil(top * 1.1 / ps) * ps, ps, 0), dx = G.w / 7;
  m.forEach(function (v, i) { var x = G.x + dx * (i + 0.5), w = (g + i + 1) % 7; if (isFinite(v)) { p.r(x - 14, G.Y(v), 28, G.Y(0) - G.Y(v), i === 6 ? K.par : K.all); p.t(x, G.Y(v) - 4, f_(v), 'C', 10.5, K.testo, 'c'); } p.t(x, G.y + h + 13, SETT[w], 'B', 8.5, K.testo, 'c'); p.t(x, G.y + h + 24, QUANDO[i], 'B', 8, K.due, 'c'); });
  p.y += h + 42;
}

/* ---------- presenze ---------- */
var CELLE = { c: ['', K.giallo], a: ['A', '#5c5c5c'], i: ['I', '#9c5a3c'], q: ['?', '#2f2f2f'], w: ['…', '#242424'] };
function cella_(p, x, y, w, h, s) { var c = CELLE[s]; p.r(x, y, w, h, c[1]); if (c[0]) p.t(x + w / 2, y + h / 2 + 3.4, c[0], 'C', 9.5, s === 'w' || s === 'q' ? K.due : K.testo, 'c'); }
function legendaCelle_(p, y, corso) {
  var x = p.W - p.M; (corso ? [['non ancora', 'w']] : []).concat([['non ha risposto', 'q'], ['fermo per infortunio', 'i'], ['assente', 'a'], ['c\'era', 'c']]).forEach(function (v) { p.t(x, y, v[0], 'B', 8, K.due, 'd'); x -= largo_(v[0], 'B', 8) + 5 + 11; cella_(p, x, y - 8.5, 11, 11, v[1]); x -= 12; });
}
function mancanze_(o) { return [o.a ? o.a + (o.a === 1 ? ' assenza' : ' assenze') : '', o.i ? o.i + ' da infortunato' : '', o.q ? o.q + ' senza risposta' : ''].filter(String).join(', '); }
function inCorto_(o) { var a = o.a + o.i; return !a && !o.q ? 'sempre presente' : !a ? o.q + ' senza risposta' : a + (a === 1 ? ' assenza' : ' assenze') + (o.q ? ', ' + o.q + (o.q === 1 ? ' incerta' : ' incerte') : ''); }
function inMedia_(e) { return f_(media_(e.map(function (x) { return x.c; }))) + ' su ' + f_(media_(e.map(function (x) { return x.su; }))); }
/* un giocatore: una casella per allenamento, gli ultimi 16 */
function presenzeAtleta_(p, a) {
  var v = a.pres.slice(-16), m = mancanze_(a.P), oggi = v.some(function (x) { return x.s === 'w'; }), dx = 32; p.posto(86); legendaCelle_(p, p.y + 11, oggi);
  titolo_(p, 'Presenze'); p.y = p.capo(p.M, p.y + 6, 'Da quando è registrato: ' + (a.P.su ? 'presente a ' + a.P.c + ' allenamenti su ' + a.P.su + (m ? ', ' + m : '') + '. ' : '') + (a.gare === 1 ? 'Ha giocato 1 partita.' : 'Ha giocato ' + a.gare + ' partite.') + (a.senza ? ' In ' + (a.senza === 1 ? 'un allenamento c\'era ma non ha' : a.senza + ' allenamenti c\'era ma non ha') + ' inserito i dati: quel carico manca.' : ''), 'B', 10, K.testo, p.W - 2 * p.M, 13) + 2;
  v.forEach(function (x, i) { var X = p.M + dx * i; cella_(p, X, p.y, dx - 4, 15, x.s); p.t(X + (dx - 4) / 2, p.y + 25, gm_(x.data), 'B', 8, K.due, 'c'); }); p.y += 44;
}
/* la squadra: giocatori in riga, ultimi allenamenti in colonna */
function registro_(p, t, corso) {
  var E = t.E.slice(-8), z = 9.5, alto = 15, L = p.W - 2 * p.M, X0 = p.M + 134, dx = 26, col = [0.8, 0.91, 1], fuori = E.some(function (e) { return e.data === corso; });
  if (!E.length) { p.posto(46); titolo_(p, 'Presenze agli allenamenti'); p.t(p.M, p.y + 9, 'Ancora nessun allenamento inserito da almeno ' + CFG.MIN_ALLENAMENTO + ' giocatori.', 'B', 10, K.due); p.y += 30; return; }
  var testa = function () {
    E.forEach(function (e, j) { var x = X0 + dx * j + (dx - 4) / 2; p.t(x, p.y + 7, SETT[feriale_(e.data)].slice(0, 3), 'B', 7.5, K.due, 'c'); p.t(x, p.y + 16, gm_(e.data), 'B', 8, K.due, 'c'); });
    ['4 settimane', 'in tutto', 'partite'].forEach(function (n, j) { p.t(p.M + L * col[j], p.y + 16, n, 'B', 8, K.due, 'd'); }); p.l([[p.M, p.y + 21], [p.W - p.M, p.y + 21]], K.riga, 0.8); p.y += 23;
  };
  p.posto(Math.min(58 + alto * t.a.length + 40, p.H - 2 * p.M - 20)); legendaCelle_(p, p.y + 11, fuori); titolo_(p, 'Presenze agli allenamenti'); p.y += 4; testa();
  t.a.forEach(function (a) {
    if (p.posto(alto)) testa(); p.t(p.M, p.y + 9.5, taglia_(a.nome, 'C', z + 1.5, 126), 'C', z + 1.5, K.testo);
    E.forEach(function (e, j) { var q = a.pres.filter(function (x) { return x.data === e.data; })[0]; if (q) cella_(p, X0 + dx * j, p.y + 0.5, dx - 4, 11.5, q.s); });
    [a.P4.su ? a.P4.c + ' su ' + a.P4.su : '–', a.P.su ? a.P.c + ' su ' + a.P.su : '–', String(a.gare)].forEach(function (n, j) { p.t(p.M + L * col[j], p.y + 9.5, n, 'B', z, K.testo, 'd'); });
    p.l([[p.M, p.y + 14], [p.W - p.M, p.y + 14]], K.griglia, 0.5); p.y += alto;
  });
  p.posto(20); p.t(p.M, p.y + 10, 'C\'erano', 'B', z, K.due); E.forEach(function (e, j) { p.t(X0 + dx * j + (dx - 4) / 2, p.y + 10, String(e.c), 'C', 10.5, K.giallo, 'c'); }); p.y += 34;
}

function altoLegge_(p, voci) { var alt = 26; voci.forEach(function (q) { alt += p.righe(q[1], 'B', 9, p.W - 2 * p.M - 100) * 12 + 5; }); return alt; }
function comeSiLegge_(p, voci) {
  var m = p.W - 2 * p.M - 100; p.posto(altoLegge_(p, voci)); titolo_(p, 'Come si legge');
  voci.forEach(function (q) { p.t(p.M, p.y + 9, q[0], 'C', 10.5, K.testo); p.y = p.capo(p.M + 100, p.y + 9, q[1], 'B', 9, K.due, m, 12) - 4; });
}
var LEGGI = {
  carico: ['Carico', 'Minuti della seduta × sforzo da 0 a 10 detto dal giocatore. Per esempio 90 minuti a 6 fanno 540. Chi non inserisce la seduta risulta a riposo.'],
  solito: ['Rispetto al solito', 'L\'ultima settimana contro la media dell\'ultimo mese dello stesso giocatore: +20% vuol dire un quinto di lavoro in più. È affidabile dopo 4 settimane di dati. Dice quanto è cambiato il lavoro, non chi si farà male.'],
  check: ['Come sta', 'Una volta al giorno il giocatore dà un voto da 1 a 5 a sonno, dolori muscolari e umore. 5 è sempre il meglio: per i dolori vuol dire che non ne ha.'],
  fresco: ['Freschezza', 'Viene solo dai tre salti della settimana, confrontati con le ultime 6 settimane dello stesso giocatore. Se salta meno del solito può essere affaticato: è un indizio, non una certezza.'],
  persi: ['Giorni persi', 'Dal giorno dopo l\'infortunio al giorno prima del ritorno completo in gruppo.'],
  presenze: ['Presenze', 'Si contano da sole: chi inserisce l\'allenamento c\'era. Un allenamento conta se lo inseriscono almeno ' + CFG.MIN_ALLENAMENTO + ' giocatori, ' + CFG.MIN_ALTRO_GIORNO + ' nei giorni in cui di solito non ci si allena. Chi non scrive niente risulta «non ha risposto»: può essere assente o essersi dimenticato. Le partite non danno assenze, si contano quelle giocate.'],
  parziali: ['Dati parziali', 'I numeri vengono da quello che scrivono i giocatori e dai salti. Senza accelerometri e cardiofrequenzimetri non si sa quanto hanno corso né quanto batteva il cuore: vanno letti insieme a quello che si è visto dal vivo.'],
  nomi: ['Nomi tecnici', 'Carico: sRPE in unità arbitrarie, RPE sulla scala Borg CR10; il punto sopra il 10 vale ' + 11 + '. Rispetto al solito: ACWR con medie mobili esponenziali a 7 e 28 giorni; +9% è un ACWR di 1,09, la fascia va da 0,8 a 1,3, il tratteggio è 1,5. Come sta: voci sonno, dolori muscolari e umore della scala a 5 punti di McLean et al. (2010), tradotte. Salto: CMJ. Freschezza: readiness dal solo CMJ.'],
  nomiBrevi: ['Nomi tecnici', 'Carico: sRPE. Rispetto al solito: ACWR, medie esponenziali a 7 e 28 giorni. Salto: CMJ. Freschezza: readiness dal solo CMJ. I dettagli sono in fondo al totale.'],
  nomiInf: ['', 'Infortuni: definizioni del consenso CIO 2020 e dell\'estensione FIFA per il calcio (2023); ogni 1000 ore: incidenza e burden.']
};

function pdfAtleta_(a, oggi) {
  var sq = squadra_(a.sq), p = new Pdf(a.nome + ', report del ' + gma_(oggi)).pagina(), S = a.S, R = a.R, fresco = R && R.indice && !R.vecchio;
  p.piede = p.titolo + '. Solo per il preparatore atletico.'; testata_(p, a.nome, (sq ? sq.n : a.sq) + ', ' + piena_(oggi));
  numeri_(p, [
    ['Carico, 7 giorni', S ? f_(S.sette) : '–', a.n7 + (a.n7 === 1 ? ' seduta, ' : ' sedute, ') + a.min7 + ' minuti'],
    ['Rispetto al solito', piuMeno_(a.acwr), !S ? 'nessuna seduta' : S.maturo ? dice_(a.acwr) : 'indicativo, ' + gg_(S.n), S && S.maturo && a.acwr > CFG.ACWR_SOGLIA ? K.allerta : null],
    ['Sforzo medio, 0-10', f_(a.rpe7, 1), isFinite(a.rpe7) ? sforzo_(a.rpe7) : 'nessuna seduta'],
    ['Freschezza', fresco ? LIVELLI[R.livello] : '–', !R ? 'nessun salto' : R.vecchio ? 'nessun salto recente' : !R.n ? 'dalla 2ª settimana' : Math.round(R.pct) ? 'salta ' + il_(Math.abs(Math.round(R.pct))) + '% ' + (R.pct > 0 ? 'in più' : 'in meno') : 'salta come al solito', fresco && R.livello < 2 ? K.allerta : null],
    ['Presenze, 4 settimane', a.P4.su ? a.P4.c + ' su ' + a.P4.su : '–', !a.P4.su ? 'nessun allenamento' : inCorto_(a.P4)]
  ]);
  p.y = p.capo(p.M, p.y + 4, a.note.length ? 'Da guardare: ' + a.note.join('; ') + '.' : 'Niente da segnalare.', 'B', 10, a.note.length ? K.giallo : K.due, p.W - 2 * p.M, 14) + 8;
  if (S) { graficoCarico_(p, S, 80); graficoAcwr_(p, S, 70); }
  else { titolo_(p, 'Quanto ha lavorato'); p.t(p.M, p.y + 8, 'I grafici compaiono dalla prima seduta inserita.', 'B', 10, K.due); p.y += 30; }
  if (a.well.length) { var gio = {}; a.well.forEach(function (x) { gio[giorno_(x.data)] = x.v; }); p.posto(120); graficoCheck_(p, gio, oggi); }
  if (R) { p.posto(108); graficoCmj_(p, a, 54); }

  if (a.pres.length) presenzeAtleta_(p, a);
  if (a.inf.length) infortuniAtleta_(p, a, oggi);

  var prof = [['Anno di nascita', String(a.anno)], ['Altezza e peso', f_(a.alt, a.alt % 1 ? 1 : 0) + ' cm, ' + f_(a.peso, a.peso % 1 ? 1 : 0) + ' kg'], ['Sonno abituale', 'a letto alle ' + a.ora + ', ' + f_(a.ore, a.ore % 1 ? 1 : 0) + ' ore, dorme ' + a.sonno + (a.ore < (a.eta <= 18 ? 8 : 7) ? '. Alla sua età se ne consigliano almeno ' + (a.eta <= 18 ? 8 : 7) : '')], ['Patologie', a.pat]];      // ore consigliate: AASM, 2015 e 2016
  if (a.consenso) prof.push(['Modulo del genitore', 'da verificare']);
  if (!a.inf.some(function (x) { return x.passato; })) prof.push(['Infortuni passati', a.infText]);
  var max = p.W - 2 * p.M - 110, alt = 38; prof.forEach(function (q) { alt += p.righe(q[1], 'B', 10, max) * 13 + 4; }); p.posto(alt);
  titolo_(p, 'Scheda', 'Detta dal giocatore alla registrazione, il ' + gma_(a.reg.slice(0, 10)) + '.'); p.y += 2;
  prof.forEach(function (q) { p.t(p.M, p.y + 9, q[0], 'B', 10, K.due); p.y = p.capo(p.M + 110, p.y + 9, q[1], 'B', 10, K.testo, max, 13) - 5; }); p.y += 14;

  var legge = [LEGGI.parziali, LEGGI.solito, LEGGI.fresco, LEGGI.nomiBrevi], righe = Math.max(6, Math.min(10, Math.floor((p.H - p.M - 12 - p.y - 52 - altoLegge_(p, legge)) / 15)));      // quante sedute stanno sopra la legenda
  if (a.sed.length) {
    p.posto(80); titolo_(p, 'Ultime sedute');
    tabella_(p, [['Giorno', 0, 's'], ['Tipo', 0.18, 's'], ['Rispetto alla partita', 0.36, 's'], ['Minuti', 0.65, 'd'], ['Sforzo', 0.8, 'd'], ['Carico', 1, 'd']], a.sed.slice(-righe).reverse().map(function (s) { return [gma_(s.data), s.tipo, s.tipo === 'Partita' ? '' : quando_(md_(s.data, a.gara)), String(s.min), rpe_(s.rpe), f_(s.carico, s.carico % 1 ? 1 : 0)]; }), 9.5);
  }
  comeSiLegge_(p, legge);
  return p.blob(a.file + '_' + oggi + '.pdf');
}

/* media di squadra: ogni giorno il carico medio di chi aveva già iniziato a inserire */
function squadraSerie_(at) {
  var c = at.filter(function (a) { return a.S; }); if (!c.length) return null;
  var t0 = Math.min.apply(null, c.map(function (a) { return a.S.t0; })), t1 = c[0].S.t0 + c[0].S.n, all = [], par = [], t;
  for (t = t0; t < t1; t++) { var k = c.filter(function (a) { return a.S.t0 <= t; }); all.push(media_(k.map(function (a) { return a.S.all[t - a.S.t0]; }))); par.push(media_(k.map(function (a) { return a.S.par[t - a.S.t0]; }))); }
  return indici_({ t0: t0, n: t1 - t0, all: all, par: par });
}
/* un punto per giocatore: ACWR in ordine; la linea parte dal suo solito (ACWR 1) */
function graficoAtleti_(p, at) {
  var d = at.filter(function (a) { return isFinite(a.acwr); }).sort(function (a, b) { return b.acwr - a.acwr; }); if (!d.length) return;
  var riga = 13, max = Math.max(2, Math.ceil(d[0].acwr * 2) / 2), largo = Math.min(118, Math.max.apply(null, d.map(function (a) { return largo_(a.nome, 'C', 10.5); }))), X0 = p.M + largo + 38, L = p.W - p.M - X0 - 36, X = function (v) { return X0 + L * v / max; }, i = 0;
  /* se sta in una pagina non si divide */
  p.posto(Math.min(48 + riga * d.length + 30, p.H - 2 * p.M - 20));
  while (i < d.length) {
    p.posto(60 + riga * Math.min(4, d.length - i) + 24);
    titolo_(p, 'Chi ha lavorato più o meno del solito', i ? 'Continua.' : 'Ultima settimana contro la media del mese di ognuno: a destra ha lavorato di più, a sinistra di meno. In grigio chi ha meno di 4 settimane di dati.'); p.y += 4;
    var n = Math.min(d.length - i, Math.floor((p.H - p.M - 12 - p.y - 24) / riga)), y0 = p.y, y1 = p.y + n * riga, v;
    p.r(X(CFG.ACWR_BASSO), y0, X(CFG.ACWR_ALTO) - X(CFG.ACWR_BASSO), y1 - y0, K.fascia);
    for (v = 0; v <= max + 1e-9; v += 0.5) { p.l([[X(v), y0], [X(v), y1]], v === 1 ? '#6a6a6a' : K.griglia, v === 1 ? 0.9 : 0.6); p.t(X(v), y1 + 12, volte_(v), 'B', 8, K.due, 'c'); }
    p.l([[X(CFG.ACWR_SOGLIA), y0], [X(CFG.ACWR_SOGLIA), y1]], K.allerta, 1, '3 3');
    d.slice(i, i + n).forEach(function (a, j) {
      var y = y0 + riga * (j + 0.5), c = !a.S.maturo ? K.grigio : a.acwr > CFG.ACWR_SOGLIA ? K.allerta : K.giallo, s = piuMeno_(a.acwr), w = largo_(s, 'C', 10.5), x = X(a.acwr), so = X(CFG.ACWR_SOGLIA), destra = a.acwr >= 1;
      p.t(p.M, y + 3.5, taglia_(a.nome, 'C', 10.5, 118), 'C', 10.5, K.testo); p.l([[X(1), y], [x, y]], c, 1.4); p.c(x, y, 4, c, K.fondo);
      if (destra && x + 6 < so && x + 10 + w > so) p.r(x + 6, y - 6, w + 4, 12, K.fondo);
      p.t(destra ? x + 8 : x - 8, y + 3.5, s, 'C', 10.5, K.testo, destra ? 's' : 'd');
    });
    i += n; p.y = y1 + 30;
  }
}
/* la settimana della squadra in due frasi */
function frase_(t) {
  var S = t.S, q = S ? S.acwr[S.n - 1] : NaN, v = Math.round((q - 1) * 100), n = t.a.filter(function (a) { return a.n7; }).length, f = t.a.filter(function (a) { return a.aperti.length; }).length;
  return (!isFinite(q) ? '' : !S.maturo ? 'La squadra inserisce dati da ' + gg_(S.n) + ': il confronto con il solito è affidabile dopo 4 settimane. ' : 'Nell\'ultima settimana la squadra ha lavorato ' + (v ? il_(Math.abs(v)) + '% ' + (v > 0 ? 'più' : 'meno') + ' del solito' : 'come al solito') + ': ' + (q > CFG.ACWR_SOGLIA ? 'molto sopra la norma. ' : q > CFG.ACWR_ALTO ? 'sopra la norma. ' : q >= CFG.ACWR_BASSO ? 'è nella norma. ' : 'sotto la norma. ')) +
    (n === 1 ? 'Ha compilato 1 giocatore' : 'Hanno compilato ' + n + ' giocatori') + ' su ' + t.a.length + (f ? f === 1 ? ', 1 è infortunato.' : ', ' + f + ' sono infortunati.' : '.');
}
/* media di squadra, giorno per giorno, di chi ha fatto il check */
function checkSquadra_(at, minimo) {
  var o = {}, m = {}; at.forEach(function (a) { a.well.forEach(function (x) { var g = giorno_(x.data); (o[g] = o[g] || []).push(x.v); }); });
  Object.keys(o).forEach(function (g) { if (o[g].length >= (minimo || 1)) m[g] = [0, 1, 2].map(function (j) { return media_(o[g].map(function (v) { return v[j]; })); }); }); return m;
}
function pdfTotale_(D) {
  var oggi = D.oggi, p = new Pdf('Report delle squadre del ' + gma_(oggi)).pagina(), T = CFG.SQUADRE.map(function (q) { return { q: q, a: D.atleti.filter(function (a) { return a.sq === q.k; }) }; });
  p.piede = p.titolo + '. Solo per il preparatore atletico: contiene i dati di tutti i giocatori.';
  testata_(p, 'Report delle squadre', CFG.SOCIETA + ', ' + piena_(oggi) + '. Come si legge: ultima pagina.');
  T.forEach(function (t) { t.S = squadraSerie_(t.a); t.E = appello_(t.a, D.app[t.q.k]); });
  titolo_(p, 'Le squadre negli ultimi 7 giorni');
  tabella_(p, [['Squadra', 0, 's'], ['Hanno compilato', 0.285, 'd'], ['Presenti', 0.375, 'd'], ['Salti fatti', 0.475, 'd'], ['Check del ' + gm_(oggi), 0.605, 'd'], ['Carico rispetto al solito', 0.81, 'd'], ['Infortunati', 0.9, 'd'], ['Da guardare', 1, 'd']], T.map(function (t) {
    var su = function (f) { return t.a.length ? t.a.filter(f).length + ' su ' + t.a.length : '–'; }, q = t.S ? t.S.acwr[t.S.n - 1] : NaN, e = t.E.filter(function (x) { return x.data !== D.corso && giorno_(oggi) - giorno_(x.data) < (D.corso ? 8 : 7); });
    return [t.q.n, su(function (a) { return a.n7; }), e.length ? inMedia_(e) : '–', su(function (a) { return a.R && !a.R.vecchio; }), su(function (a) { return a.W && a.W.data === oggi; }), isFinite(q) ? piuMeno_(q) + ', ' + (t.S.maturo ? dice_(q) : 'indicativo') : '–', String(t.a.filter(function (a) { return a.aperti.length; }).length), String(t.a.filter(function (a) { return a.note.length; }).length)];
  }), 9.5);
  var g = D.atleti.some(function (a) { return a.note.length; });
  titolo_(p, 'Chi guardare', g ? 'Segnali rispetto al solito di ognuno, non diagnosi.' : ''); p.y += 2;
  if (!g) { p.t(p.M, p.y + 9, 'Nessuna segnalazione.', 'B', 10, K.due); p.y += 24; }
  T.forEach(function (t) {
    var u = urgenti_(t.a); if (!u.length) return;
    p.posto(48); p.t(p.M, p.y + 9, t.q.n, 'C', 12, K.testo); p.l([[p.M, p.y + 14], [p.W - p.M, p.y + 14]], K.riga, 0.8); p.y += 19;
    u.forEach(function (a) { voce_(p, a.nome, [a.note.join('; ')], K.giallo, 10); }); p.y += 8;
  });

  if (D.atleti.length) infortuniSquadre_(p, D, T);

  T.forEach(function (t) {
    if (!t.a.length) return;
    p.pagina(); testata_(p, t.q.n, piena_(oggi) + ', ' + t.a.length + (t.a.length === 1 ? ' giocatore' : ' giocatori'));
    p.y = p.capo(p.M, p.y + 2, frase_(t), 'B', 11, K.testo, p.W - 2 * p.M, 15) + 8;
    if (t.S) { graficoCarico_(p, t.S, 116, true); graficoAcwr_(p, t.S, 104, true); graficoMicro_(p, t.a, oggi, 84); }
    if (t.a.some(function (a) { return a.well.length; })) { p.posto(120); graficoCheck_(p, checkSquadra_(t.a), oggi, true); }
    if (t.S) graficoAtleti_(p, t.a);
    var tabelle = 98 + 86 + 30 * t.a.length; if (tabelle < p.H - 2 * p.M - 12) p.posto(tabelle);
    registro_(p, t, D.corso);
    p.posto(110); titolo_(p, 'Tutti i giocatori'); var poco = false;
    var voto = function (a, j) { return a.W ? [String(a.W.v[j]), a.W.v[j] <= 2 ? K.allerta : K.testo] : '–'; };
    tabella_(p, [['Giocatore', 0, 's'], ['Sedute', 0.29, 'd'], ['Minuti', 0.365, 'd'], ['Sforzo', 0.44, 'd'], ['Carico', 0.52, 'd'], ['dal solito', 0.61, 'd'], ['Sonno', 0.69, 'd'], ['Dolori', 0.755, 'd'], ['Umore', 0.82, 'd'], ['Salto', 0.89, 'd'], ['Freschezza', 1, 'd']], t.a.map(function (a) {
      var R = a.R && !a.R.vecchio ? a.R : null, acerbo = a.S && !a.S.maturo; if (acerbo) poco = true;
      return [a.nome, String(a.n7), String(a.min7), f_(a.rpe7, 1), a.S ? f_(a.S.sette) : '–', [piuMeno_(a.acwr) + (acerbo ? '*' : ''), !acerbo && a.acwr > CFG.ACWR_SOGLIA ? K.allerta : K.testo], voto(a, 0), voto(a, 1), voto(a, 2), R && R.n ? piuMeno_(1 + R.pct / 100) : '–', R && R.indice ? [LIVELLI[R.livello], R.livello < 2 ? K.allerta : K.testo] : '–'];
    }), 9.5, [['ultimi 7 giorni', 0.235, 0.61], ['ultimo check, 5 = bene', 0.635, 0.82], ['rispetto al solito', 0.845, 1]]);
    if (poco) { p.y = p.capo(p.M, p.y - 4, '* meno di 4 settimane di dati: ancora indicativo.', 'B', 9, K.due, p.W - 2 * p.M, 12) + 6; }
  });
  p.y += 4; comeSiLegge_(p, [LEGGI.parziali, LEGGI.carico, LEGGI.solito, LEGGI.presenze, LEGGI.check, LEGGI.fresco, LEGGI.persi, LEGGI.nomi, LEGGI.nomiInf]);
  return p.blob('Totale_' + oggi + '.pdf');
}

/* ---------- per gli allenatori ----------
   Un PDF per squadra, scritto per chi non ha studiato scienze motorie: domande e risposte al posto dei numeri, grafici senza unità di misura, nomi e consigli pratici.
   I dati sono affidabili solo in parte: ogni consiglio passa prima da quello che si vede in campo, e accanto a ogni nome c'è scritto se i dati sono pochi.
   Per nome non escono umore, patologie, infortuni passati, peso e altezza: lo dice l'informativa del sito, e l'umore si scrive sul serio solo se lo legge una persona sola. */
var MINIMO = 5;                                                          // sotto i 5 giocatori una media non rappresenta la squadra
var MISTER = {
  sonno: ['pessimo', 'cattivo', 'così così', 'buono', 'ottimo'], dolori: ['fortissimi', 'tanti', 'un po\'', 'pochi', 'quasi nessuno'], dolore: ['dolori muscolari fortissimi', 'tanti dolori muscolari', 'un po\' di dolori muscolari', 'pochi dolori muscolari', 'quasi nessun dolore muscolare'], umore: ['pessimo', 'basso', 'così così', 'buono', 'ottimo'], gambe: ['stanche', 'un po\' stanche', 'nella norma', 'fresche'],
  parziali: 'Questi numeri vengono da quello che i giocatori scrivono sul telefono, a memoria, e da tre salti a settimana quando li fanno. Non abbiamo accelerometri né cardiofrequenzimetri: non sappiamo quanto hanno corso, quanti scatti hanno fatto o quanto batteva il cuore. Danno un\'idea, non una misura precisa. Se non vanno d\'accordo con quello che hai visto dal vivo, conta quello che hai visto: poi parlane con il preparatore atletico.',
  persone: 'Ognuno scrive da solo e a modo suo: qualcuno arrotonda, qualcuno si dimentica, qualcuno scrive quello che pensa tu voglia leggere. Usa questa pagina per sapere a chi fare una domanda in più, non per decidere chi gioca. Non mostrarla ai giocatori: ognuno di loro vede solo i propri dati.'
};
function grado_(v) { return v < 1.75 ? 0 : v < 2.6 ? 1 : v < 3.4 ? 2 : v < 4.3 ? 3 : 4; }
function parola_(j, v) { return MISTER[VOCI[j]][grado_(v)]; }
function perc_(q) { return Math.abs(Math.round((q - 1) * 100)); }
function dataLunga_(d) { return SETT[feriale_(d)] + ' ' + gm_(d); }
function elenco_(v) { return v.length < 2 ? v.join('') : v.slice(0, -1).join(', ') + ' e ' + v[v.length - 1]; }
/* media dei check negli ultimi 7 giorni, o in una settimana prima (s): ogni giocatore pesa uguale. null se sono in meno di 5 */
function check7_(at, oggi, s) {
  var b = giorno_(oggi) - 7 * (s || 0), per = []; at.forEach(function (a) { var v = a.well.filter(function (x) { var g = giorno_(x.data); return g > b - 7 && g <= b; }); if (v.length) per.push([0, 1, 2].map(function (j) { return media_(v.map(function (x) { return x.v[j]; })); })); });
  return per.length < MINIMO ? null : [0, 1, 2].map(function (j) { return media_(per.map(function (x) { return x[j]; })); });
}
/* corso: la giornata, se non è ancora finita: chi non l'ha inserita può farlo ancora, quindi non entra nelle medie delle presenze.
   le risposte in breve: [domanda, risposta, spiegazione, da guardare]; consigli: [che cosa dicono i dati, che cosa guardare in campo, che cosa provare se lo si vede] */
function inBreve_(t, oggi, corso) {
  var S = t.S, q = S.acwr[S.n - 1], v = perc_(q), piu = q >= 1, m = check7_(t.a, oggi), f = t.a.filter(function (x) { return x.R && !x.R.vecchio && x.R.indice; }), giu = f.filter(function (x) { return x.R.livello < 2; }).length, e = t.E.filter(function (x) { return x.data !== corso; }).slice(-8), inf = t.a.filter(function (x) { return x.aperti.length; }), fermi = inf.filter(function (x) { return x.aperti.some(function (y) { return y.disp === DISPONIBILE.fermo; }); }).length, r = [];
  var quanto = v <= 3 ? 'Quanto in una settimana media dell\'ultimo mese' : 'Circa ' + il_(v) + '% in ' + (piu ? 'più' : 'meno') + ' di una settimana media dell\'ultimo mese';
  r.push(!isFinite(q) ? ['Quanto hanno lavorato?', 'Non si sa', 'I minuti e la fatica inseriti non bastano per un confronto.'] : !S.maturo ? ['Quanto hanno lavorato?', 'È presto per dirlo', 'Per sapere se è tanto o poco serve un mese di dati: per ora ' + (S.n === 1 ? 'c\'è un giorno' : 'ci sono ' + S.n + ' giorni') + '.']
    : q > CFG.ACWR_SOGLIA ? ['Quanto hanno lavorato?', 'Molto più del solito', quanto + '. Prima di aumentare ancora, parlane con il preparatore atletico.', 1]
    : q > CFG.ACWR_ALTO ? ['Quanto hanno lavorato?', 'Più del solito', quanto + '. È un aumento da tenere d\'occhio.', 1]
    : q < CFG.ACWR_BASSO ? ['Quanto hanno lavorato?', 'Meno del solito', quanto + '.']
    : v <= 10 ? ['Quanto hanno lavorato?', 'Come al solito', quanto + '.'] : ['Quanto hanno lavorato?', 'Un po\' ' + (piu ? 'più' : 'meno') + ' del solito', quanto + ': è normale.']);
  if (m) { var g = grado_(media_(m)); r.push(['Come stanno?', ['Male', 'Non bene', 'Così così', 'Bene', 'Molto bene'][g], 'Dicono: sonno ' + parola_(0, m[0]) + ', ' + MISTER.dolore[grado_(m[1])] + ', umore ' + parola_(2, m[2]) + '.', g < 2]); }
  else r.push(['Come stanno?', 'Non si sa', 'In questa settimana hanno risposto in meno di ' + MINIMO + '.']);
  if (f.length >= MINIMO) r.push(['Come sono le gambe?', giu > f.length / 2 ? 'Stanche' : giu > f.length / 4 ? 'Un po\' stanche' : 'Nella norma', giu ? (f.length - giu) + ' su ' + f.length + ' saltano come al solito o di più, ' + giu + ' di meno.' : 'Tutti e ' + f.length + ' saltano come al solito o di più.', giu > f.length / 2]);
  if (e.length) { var nr = Math.round(media_(e.map(function (x) { return x.q; }))); r.push(['Quanti c\'erano?', inMedia_(e), (e.length === 1 ? 'Allenamento di ' + dataLunga_(e[0].data) + '.' : 'In media, negli ultimi ' + e.length + ' allenamenti' + (t.E.some(function (x) { return x.data === corso; }) ? ' prima di oggi' : '') + '.') + (nr ? ' ' + (nr === 1 ? 'Un altro non ha risposto: può' : 'Altri ' + nr + ' non hanno risposto: possono') + ' esserci stat' + (nr === 1 ? 'o' : 'i') + '.' : '')]); }
  r.push(['Quanti sono infortunati?', inf.length ? String(inf.length) : 'Nessuno', !inf.length ? 'Nessuno ha segnalato un infortunio aperto.' : fermi === inf.length ? (fermi === 1 ? 'Per ora non si allena.' : 'Per ora non si allenano.') : !fermi ? (inf.length === 1 ? 'Si allena in modo ridotto.' : 'Si allenano in modo ridotto.') : (fermi === 1 ? '1 è fermo, ' : fermi + ' sono fermi, ') + (inf.length - fermi === 1 ? '1 si allena in modo ridotto.' : (inf.length - fermi) + ' si allenano in modo ridotto.')]);
  /* consigli per la squadra, dal più importante: ne escono al massimo 4 */
  var c = [], vivi = t.a.filter(function (x) { return x.n7; }).length, w = e.slice(-4);
  if (S.maturo && q > CFG.ACWR_SOGLIA) c.push(['Hanno lavorato molto più del solito', 'calano negli ultimi minuti o arrivano tardi sui palloni', 'Partita finale più corta di 10 minuti e pause più lunghe tra un esercizio e l\'altro.']);
  if (m && m[1] < 3.4) c.push([m[1] < 2.6 ? 'Hanno tanti dolori muscolari' : 'Hanno un po\' di dolori muscolari', 'qualcuno si tocca una gamba o evita gli scatti', 'Riscaldamento più lungo di 5 minuti. Scatti e cambi di direzione forti solo quando sono ben caldi.' + (m[1] < 2.6 ? ' Partita finale più corta.' : '')]);
  if (f.length >= MINIMO && giu > f.length / 4) c.push([giu > f.length / 2 ? 'Più della metà salta meno del solito' : 'Alcuni saltano meno del solito', 'sono pesanti negli scatti e nei contrasti', 'Meno scatti uno dietro l\'altro e recuperi più lunghi.']);
  if (S.maturo && q > CFG.ACWR_ALTO && q <= CFG.ACWR_SOGLIA) c.push(['Hanno lavorato più del solito', 'sono meno pronti verso la fine', 'Non aggiungere altro: stessa durata e una pausa in più nella partita finale.']);
  if (m && m[0] < 3.4) c.push([m[0] < 2.6 ? 'Dormono male' : 'Dormono così così', 'sono distratti o lenti a reagire', 'Poche consegne, una per volta. Negli ultimi 5 minuti abbassa il ritmo: se si finisce tardi e a tutta, poi si può far fatica a dormire.']);
  if (m && m[2] < 3.4) c.push(['L\'umore non è alto', 'sono silenziosi o nervosi', 'Comincia con un gioco con la palla e scambia due parole con chi vedi spento.']);
  if (S.maturo && q < CFG.ACWR_BASSO) c.push(['Hanno lavorato meno del solito', 'sono freschi ma fuori ritmo', 'Aumenta un po\' per volta: 5 minuti in più a ogni allenamento, non tutto in una sera.']);
  if (vivi < 0.7 * t.a.length) c.push(['Hanno compilato in ' + vivi + ' su ' + t.a.length, 'a fine allenamento vanno via senza scrivere', 'Lascia due minuti nello spogliatoio per compilare: più rispondono, più ci si può fidare di questi dati.']);
  else if (w.length > 1 && media_(w.map(function (x) { return x.c / x.su; })) < 0.6) c.push(['Agli allenamenti risultano in pochi', 'anche tu ne conti meno del solito', 'Prepara anche una versione dell\'allenamento per 6-8 giocatori.']);
  if (!c.length) c.push(['Nessun segnale particolare', 'la fatica che hanno segnato è quella che hai visto anche tu', 'Allena come avevi previsto.']);
  return { r: r, c: c.slice(0, 4) };
}
/* il prossimo allenamento e quanto manca alla partita: vicino alla gara si tolgono minuti e non intensità (Bosquet et al., 2007) */
function prossimo_(giorni, gara, oggi) {
  for (var i = 1, d; i <= 7; i++) { d = data_(giorno_(oggi) + i); if (giorni.indexOf(feriale_(d)) >= 0) break; } if (i > 7) return '';
  var k = (gara - feriale_(d) + 7) % 7; if (!k) return ''; var dopo = k <= 4, s = 'Il prossimo è ' + dataLunga_(d) + '. Se ' + dataLunga_(data_(giorno_(d) + (dopo ? k : k - 7))) + ' si gioca, ';
  return k <= 2 ? s + (k === 1 ? 'manca un giorno' : 'mancano due giorni') + ': tienilo corto e vivace. Togli minuti, non velocità.'
    : dopo ? s + 'mancano ' + (k === 3 ? 'tre' : 'quattro') + ' giorni: è il momento giusto per lavorare forte.'
    : s + (k === 6 ? 'sarà passato un giorno' : 'saranno passati due giorni') + ': chi ha giocato tanto parte piano, gli altri possono lavorare di più.';
}
function risposteMister_(p, r) {
  var X = p.M + 150, W = p.W - p.M - X;
  r.forEach(function (q, i) {
    var n = p.righe(q[2], 'B', 10, W), alto = 30 + 13 * n; if (i) p.l([[p.M, p.y - 3], [p.W - p.M, p.y - 3]], K.riga, 0.8);
    p.t(p.M, p.y + 18, q[0], 'B', 10.5, K.due); p.t(X, p.y + 19, q[1], 'C', 19, q[3] ? K.allerta : K.testo); p.capo(X, p.y + 33, q[2], 'B', 10, K.due, W, 13); p.y += alto + 5;
  });
  p.y += 5;
}
/* l'avvertenza è l'unico blocco pieno della pagina: non si può saltare */
function bloccoMister_(p, titolo, x) {
  var d = 14, W = p.W - 2 * p.M - 2 * d, alto = 40 + 14 * p.righe(x, 'B', 10.5, W); p.posto(alto + 12);
  p.r(p.M, p.y, p.W - 2 * p.M, alto, K.fascia); p.t(p.M + d, p.y + 21, titolo, 'C', 14, K.giallo); p.capo(p.M + d, p.y + 38, x, 'B', 10.5, K.testo, W, 14); p.y += alto + 20;
}
function parzialiMister_(p, hanno) { bloccoMister_(p, 'Dati affidabili solo in parte: leggili insieme a quello che hai visto in campo', MISTER.parziali + (hanno ? ' ' + hanno : '')); }
/* tre colonne: i dati, il campo, il consiglio. Si prova solo quello che si vede anche in campo */
function consigliMister_(p, intro, v) {
  var W = p.W - 2 * p.M, X = [0, 146, 306], L = [132, 146, W - 306], n = v.map(function (r) { return Math.max.apply(null, r.map(function (s, i) { return p.righe(s, 'B', 10, L[i]); })); });
  p.posto(60 + 13 * somma_(n) + 9 * n.length + (intro ? 14 * p.righe(intro, 'B', 10.5, W) : 0)); titolo_(p, 'Consigli pratici per il prossimo allenamento'); if (intro) p.y = p.capo(p.M, p.y + 9, intro, 'B', 10.5, K.testo, W, 14) - 2;
  ['I dati dicono', 'In campo guarda se', 'Se lo vedi, prova così'].forEach(function (s, i) { p.t(p.M + X[i], p.y + 10, s, 'B', 9, i === 2 ? K.giallo : K.due); }); p.y += 15;
  v.forEach(function (r, j) { p.l([[p.M, p.y], [p.W - p.M, p.y]], K.riga, 0.8); r.forEach(function (s, i) { p.capo(p.M + X[i], p.y + 14, s, 'B', 10, i === 1 ? K.due : K.testo, L[i], 13); }); p.y += 13 * n[j] + 9; }); p.y += 14;
}

/* ---------- per gli allenatori: i nomi ---------- */
function lavoro_(a) {
  var q = a.acwr; if (a.aperti.length) return [a.aperti.some(function (x) { return x.disp === DISPONIBILE.fermo; }) ? 'fermo, infortunato' : 'ridotto, infortunato', K.allerta];
  return !a.S ? '–' : !a.S.maturo || !isFinite(q) ? ['presto per dirlo', K.due] : q > CFG.ACWR_SOGLIA ? ['molto di più', K.allerta] : q > CFG.ACWR_ALTO ? ['di più', K.allerta] : q < CFG.ACWR_BASSO ? 'di meno' : 'come al solito';
}
/* pochi dati: meno di 4 settimane, o più di metà degli allenamenti senza risposta */
function pochi_(a) { return !a.S || !a.S.maturo || a.P4.su > 1 && a.P4.q > a.P4.su / 2; }
/* che cosa tenere d'occhio in un giocatore: [importanza, che cosa risulta, che cosa fare]; ne restano al massimo due */
function seguire_(a, oggi) {
  var o = [], t = giorno_(oggi), v = a.W ? a.W.v : [9, 9], quando = a.W ? ' (' + SETT[feriale_(a.W.data)] + ')' : '', q = a.S && a.S.maturo ? a.acwr : NaN, g = coda_(a.pres), fermo = false;
  a.aperti.forEach(function (x) {
    var s = 'Infortunato dal ' + gm_(x.data) + ' (' + nomeArea_(x.area, x.lato, x.vista).toLowerCase() + ')';
    if (x.area === 'testa') { fermo = fermo || x.disp === DISPONIBILE.fermo; o.push([0, s + (x.disp === DISPONIBILE.fermo ? ', fermo' : ', si allena in modo ridotto'), 'Niente allenamento, nemmeno leggero, finché un medico non dice che può.']); }
    else if (x.disp === DISPONIBILE.fermo) { fermo = true; o.push([0, s + ', fermo', 'Non farlo allenare. Rientra per gradi, e solo quando un medico o un fisioterapista dice che può.']); }
    else o.push([1, s + ', si allena in modo ridotto', 'Solo esercizi che fa senza dolore. Scatti, contrasti e partita finale solo quando un medico o un fisioterapista è d\'accordo.']);
  });
  if (!fermo) {
    if (v[1] <= 1) o.push([2, 'Dolori muscolari molto forti' + quando, 'Prima di cominciare chiedigli dove. Se indica un punto preciso fermalo e avvisa il preparatore; se è indolenzito dappertutto, lavoro leggero e niente partita finale.']);
    else if (v[1] <= 2) o.push([4, 'Dolori muscolari più del solito' + quando, 'Prima di cominciare chiedigli dove. Riscaldamento più lungo e meno scatti; se peggiora, fermalo.']);
    if (q > CFG.ACWR_SOGLIA) o.push([3, 'Ha lavorato molto più del solito', 'Turni più corti nella partita finale. Se lo vedi calare, fallo smettere qualche minuto prima.']);
    if (a.R && !a.R.vecchio && a.R.z < -1.5) o.push([5, 'Salta meno del solito', 'Gambe forse stanche: pochi scatti uno dietro l\'altro e recuperi più lunghi.']);
    if (v[0] <= 1) o.push([5, 'Ha dormito malissimo' + quando, 'Può reagire in ritardo: turni più corti e occhio ai contrasti.']);
    else if (v[0] <= 2) o.push([7, 'Ha dormito male' + quando, 'Può essere meno attento: poche consegne, una per volta.']);
    if (!a.sed.length) { if (t - giorno_(a.reg.slice(0, 10)) >= 7) o.push([9, 'Non ha ancora inserito allenamenti', 'Chiedigli a voce com\'è andata e ricordagli di compilare.']); }
    else if (g.n >= 2 && !a.aperti.length) o.push(!g.q ? [6, 'Assente agli ultimi ' + g.n + ' allenamenti', 'Quando torna, fallo rientrare per gradi: nei primi due allenamenti metà partita finale.'] : [9, 'Non ha inserito gli ultimi ' + g.n + ' allenamenti', 'Chiedigli se c\'era e com\'è andata, e ricordagli di compilare.']);
  }
  return o.sort(function (x, y) { return x[0] - y[0]; }).slice(0, 2);
}
/* riempi: quello che può occupare il fondo della pagina se la tabella, che resta intera, passa alla successiva */
function nomiMister_(p, at, senza, contati, oggi, riempi) {
  var W = p.W - 2 * p.M, X = 214, voto = function (a, j) { var v = a.W ? a.W.v[j] : 0; return v ? [MISTER[VOCI[j]][v - 1], v <= 2 ? K.allerta : K.testo] : '–'; };
  var s = at.map(function (a) { return { a: a, o: seguire_(a, oggi) }; }).filter(function (x) { return x.o.length; }).sort(function (x, y) { return x.o[0][0] - y.o[0][0] || (x.a.ord < y.a.ord ? -1 : 1); });
  bloccoMister_(p, 'Dati affidabili solo in parte', MISTER.persone);
  titolo_(p, 'Chi seguire da vicino', s.length ? 'Prima guarda se in campo vedi la stessa cosa, poi prova il consiglio.' + (s.length < at.length ? ' Per gli altri nessun segnale: allenali come avevi previsto.' : '') : 'Nessun segnale: allenali come avevi previsto.'); p.y += 4;
  s.forEach(function (x) {
    var fatti = x.o.map(function (y) { return y[1]; }), fai = x.o.map(function (y) { return y[2]; }), nf = somma_(fatti.map(function (y) { return p.righe(y, 'B', 9.5, X - 14); })), nc = somma_(fai.map(function (y) { return p.righe(y, 'B', 10, W - X); })), alto = Math.max(18 + 12 * nf, 4 + 13 * nc) + 8;
    p.posto(alto); p.l([[p.M, p.y], [p.W - p.M, p.y]], K.riga, 0.8); p.t(p.M, p.y + 15, taglia_(x.a.nome, 'C', 13, X - 14), 'C', 13, K.testo); var y = p.y + 28, z = p.y + 14;
    fatti.forEach(function (f, i) { y = p.capo(p.M, y, f, 'B', 9.5, x.o[i][0] <= 5 ? K.allerta : K.due, X - 14, 12); }); fai.forEach(function (f) { z = p.capo(p.M + X, z, f, 'B', 10, K.testo, W - X, 13); }); p.y += alto;
  });
  if (s.length) p.y += 12;
  var serve = Math.min(76 + 15 * at.length + (senza ? 20 : 0), 640); if (riempi && p.y + serve > p.H - p.M - 12) riempi(p); p.posto(serve); titolo_(p, 'Tutti, uno per uno', 'Presenze: ultime 4 settimane. Lavoro: ultima settimana rispetto al suo solito. Sonno e dolori: ultima risposta, di ' + SETT[feriale_(data_(giorno_(oggi) - 1))] + ' o ' + SETT[feriale_(oggi)] + '. Gambe: dai salti. Dati «pochi»: meno di 4 settimane, o più di metà degli allenamenti senza risposta.'); p.y += 3;
  tabella_(p, [['Giocatore', 0, 's'], ['Presenze', 0.27, 's'], ['Lavoro', 0.375, 's'], ['Sonno', 0.555, 's'], ['Dolori', 0.665, 's'], ['Gambe', 0.79, 's'], ['Dati', 1, 'd']], at.map(function (a) {
    var R = a.R && !a.R.vecchio && a.R.indice ? a.R : null;
    return [a.nome, a.P4.su ? a.P4.c + ' su ' + a.P4.su : '–', lavoro_(a), voto(a, 0), voto(a, 1), R ? [MISTER.gambe[R.livello], R.livello < 2 ? K.allerta : K.testo] : '–', pochi_(a) ? ['pochi', K.due] : 'discreti'];
  }), 9.5);
  if (senza) { p.posto(20); p.y = p.capo(p.M, p.y - 2, (senza === 1 ? 'Un altro giocatore registrato non ' : 'Altri ' + senza + ' giocatori registrati non ') + (contati ? senza === 1 ? 'compare per nome, ma è contato' : 'compaiono per nome, ma sono contati' : senza === 1 ? 'è' : 'sono') + (contati ? ' nei numeri della squadra.' : ' in questo report.'), 'B', 9.5, K.due, W, 13) + 6; }
}
/* titolo, che cosa si vede (bianco) e come si legge (grigio) */
function titoloMister_(p, t, vedi, leggi) { var W = p.W - 2 * p.M; p.t(p.M, p.y + 12, t, 'C', 15, K.testo); p.y += 17; if (vedi) p.y = p.capo(p.M, p.y + 11, vedi, 'B', 10.5, K.testo, W, 14) - 9; if (leggi) p.y = p.capo(p.M, p.y + 10, leggi, 'B', 9, K.due, W, 12) - 6; p.y += 8; }
var LATO = 66;                                                           // spazio a destra per le parole
/* fatica giorno per giorno, ultime 4 settimane: niente unità di misura, conta il confronto tra i giorni */
function faticaMister_(p, S, oggi, h) {
  var N = 28, t0 = giorno_(oggi) - N + 1, da = S.t0 + (S.salta || 0), W = p.W - 2 * p.M - LATO, dx = W / N, g = [], i;
  for (i = 0; i < N; i++) { var k = t0 + i - S.t0, ok = t0 + i >= da && k >= 0; g.push(ok ? { a: S.all[k], p: S.par[k], t: S.tot[k] } : { a: 0, p: 0, t: 0 }); }
  var vivi = g.filter(function (x) { return x.t > 0; }); if (!vivi.length) return;
  var top = Math.max.apply(null, g.map(function (x) { return x.t; })), j = g.map(function (x) { return x.t; }).indexOf(top), medio = media_(vivi.map(function (x) { return x.t; })), al = vivi.filter(function (x) { return x.a > 0 && !x.p; }), pa = vivi.filter(function (x) { return x.p > 0 && !x.a; }), bassa = al.length && pa.length && media_(pa.map(function (x) { return x.p; })) < 0.8 * media_(al.map(function (x) { return x.a; }));
  /* differenze sotto il 5% non vogliono dire niente: si nominano insieme, fino a tre */
  var pari = g.map(function (x, i) { return x.t >= 0.95 * top ? i : -1; }).filter(function (i) { return i >= 0; }).slice(-3);
  p.posto(h + 92); titoloMister_(p, 'Quanta fatica hanno fatto, giorno per giorno', vivi.length === 1 ? 'Per ora c\'è un giorno solo.' : (pari.length > 1 ? 'I giorni più faticosi: ' + elenco_(pari.map(function (i) { return dataLunga_(data_(t0 + i)); })) + '.' : 'Il giorno più faticoso è stato ' + (g[j].p > g[j].a ? 'quello della partita di ' : '') + dataLunga_(data_(t0 + j)) + '.') + (bassa ? ' Le partite risultano più basse perché si contano solo i minuti in campo.' : ''), 'Una colonna per ogni giorno: più è alta, più è stato faticoso. Conta quanto è durato e quanta fatica hanno sentito, in media.');
  leggenda_(p, p.y + 2, [['allenamento', K.all, 'q']].concat(pa.length ? [['partita', K.par, 'q']] : [])); p.y += 10;
  var y0 = p.y + h, Y = function (v) { return y0 - h * v / (top * 1.05); }, b = 11, ult = -9;
  p.l([[p.M, y0], [p.M + W, y0]], '#474747', 0.8);
  g.forEach(function (x, i) { if (!(x.t > 0)) return; var X = p.M + dx * (i + 0.5), ya = Y(x.a), d = data_(t0 + i); if (x.a > 0) p.r(X - b / 2, ya, b, y0 - ya, K.all); if (x.p > 0) p.r(X - b / 2, Y(x.t), b, Math.max(0.6, ya - Y(x.t) - (x.a > 0 ? 1.4 : 0)), K.par); p.t(X, y0 + 10, SETT[feriale_(d)].slice(0, 3), 'B', 7.5, K.due, 'c'); if (i - ult > 1) { p.t(X, y0 + 19, gm_(d), 'B', 7, K.due, 'c'); ult = i; } });
  if (vivi.length > 2) { p.l([[p.M, Y(medio)], [p.M + W, Y(medio)]], K.testo, 0.9, '2 3'); p.t(p.M + W + 7, Y(medio) + 3, 'giorno medio', 'B', 8.5, K.testo); }
  p.y = y0 + 36;
}
/* più o meno del solito: le zone hanno il nome scritto accanto, senza numeri */
function solitoMister_(p, S, oggi, h) {
  var N = 28, t0 = giorno_(oggi) - N + 1, da = S.salta || 0, W = p.W - 2 * p.M - LATO, dx = W / N, m = 2, g = [], i, q = S.acwr[S.n - 1];
  for (i = 0; i < N; i++) { var k = t0 + i - S.t0; if (k >= da && isFinite(S.acwr[k])) { g.push([i, S.acwr[k], k >= 27]); m = Math.max(m, S.acwr[k]); } } if (!g.length) return;
  p.posto(h + 88); titoloMister_(p, 'Più o meno del solito?', S.maturo ? 'La squadra è ' + (q > CFG.ACWR_SOGLIA ? 'molto sopra il solito.' : q > CFG.ACWR_ALTO ? 'sopra il solito.' : q >= CFG.ACWR_BASSO ? 'nella norma.' : 'sotto il solito.') : 'Nel primo mese la linea è grigia: il «solito» si sta ancora formando, quindi non è affidabile.', 'La linea confronta l\'ultima settimana con l\'ultimo mese. Se sale, hanno lavorato più di quanto sono abituati; se scende, meno.');
  var y0 = p.y + h, Y = function (v) { return y0 - h * Math.min(v, m) / m; }, X = function (i) { return p.M + dx * (i + 0.5); };
  p.r(p.M, Y(CFG.ACWR_ALTO), W, Y(CFG.ACWR_BASSO) - Y(CFG.ACWR_ALTO), K.fascia); p.r(p.M, Y(m), W, Y(CFG.ACWR_SOGLIA) - Y(m), '#33231c'); p.l([[p.M, y0], [p.M + W, y0]], '#474747', 0.8);
  [['molto di più', (CFG.ACWR_SOGLIA + m) / 2], ['di più', (CFG.ACWR_ALTO + CFG.ACWR_SOGLIA) / 2], ['nella norma', (CFG.ACWR_BASSO + CFG.ACWR_ALTO) / 2], ['di meno', CFG.ACWR_BASSO / 2]].forEach(function (z) { p.t(p.M + W + 7, Y(z[1]) + 3, z[0], 'B', 8.5, K.testo); });
  [[false, K.grigio], [true, K.giallo]].forEach(function (c) { var l = g.filter(function (x, i) { return x[2] === c[0] || !c[0] && i && !g[i - 1][2]; }).map(function (x) { return [X(x[0]), Y(x[1])]; }); if (l.length > 1) p.l(l, c[1], 2.2); });
  var u = g[g.length - 1]; p.c(X(u[0]), Y(u[1]), 4.5, u[2] ? K.giallo : K.grigio, K.fondo); var su = Y(u[1]) - p.y > 16; p.t(X(u[0]) + 5, Y(u[1]) + (su ? -9 : 15), gm_(oggi), 'B', 8.5, K.testo, 'd');
  for (i = 0; i < N; i++) if (feriale_(data_(t0 + i)) === 1) p.t(X(i), y0 + 11, gm_(data_(t0 + i)), 'B', 8, K.due, 'c');
  p.y = y0 + 30;
}
/* la settimana tipo in un'unica barra: quanta parte della fatica arriva in ogni giorno, ultime 4 settimane */
function settimanaMister_(p, at, oggi) {
  var t = giorno_(oggi), c = MD.map(function () { return []; }), chi = MD.map(function () { return {}; }), g = at[0].gara;
  at.forEach(function (a) { var d = {}; a.sed.forEach(function (s) { if (t - giorno_(s.data) < 28) d[s.data] = (d[s.data] || 0) + s.carico; }); Object.keys(d).forEach(function (k) { var j = MD.indexOf(md_(k, g)); c[j].push(d[k]); chi[j][a.id] = 1; }); });
  var v = c.map(function (x, j) { return { j: j, n: SETT[(g + j + 1) % 7], v: Object.keys(chi[j]).length >= MINIMO ? media_(x) : 0 }; }).filter(function (x) { return x.v > 0; }), tot = somma_(v.map(function (x) { return x.v; })); if (v.length < 2) return;
  /* le parti fanno sempre 100: i punti che mancano vanno a chi ha il resto più alto */
  v.forEach(function (x) { x.r = 100 * x.v / tot; x.q = Math.floor(x.r); }); v.slice().sort(function (a, b) { return (b.r - b.q) - (a.r - a.q); }).slice(0, 100 - somma_(v.map(function (x) { return x.q; }))).forEach(function (x) { x.q++; }); var ord = v.slice().sort(function (a, b) { return b.v - a.v; }), top = ord[0], W = p.W - 2 * p.M, X = p.M, h = 32;
  p.posto(h + 74); titoloMister_(p, 'Come si divide la fatica nella settimana', top.q - ord[1].q < 4 ? 'Pesano quasi uguale ' + elenco_([top, ord[1]].sort(function (a, b) { return a.j - b.j; }).map(function (x) { return x.n; })) + '.' : 'Il giorno che pesa di più è ' + (top.j === 6 ? 'quello della partita, ' : '') + top.n + ': ' + top.q + ' su 100.', 'La barra è tutta la settimana, ogni pezzo è un giorno: più è largo, più pesa. Media delle ultime 4 settimane, per chi c\'era.');
  v.forEach(function (x, i) { var w = W * x.v / tot, n = x.n + (x.j === 6 ? ', partita' : ''); p.r(X, p.y, w - (i < v.length - 1 ? 2 : 0), h, x.j === 6 ? K.par : K.all); if (w > 46) { p.t(X + 9, p.y + 14, taglia_(w > largo_(n, 'B', 9.5) + 16 ? n : x.n.slice(0, 3), 'B', 9.5, w - 14), 'B', 9.5, K.fondo); p.t(X + 9, p.y + 27, x.q + '%', 'C', 13, K.fondo); } X += w; });
  p.y += h + 24;
}
/* sonno, dolori e umore: una parola per settimana */
function comeStannoMister_(p, at, oggi) {
  var C = [3, 2, 1, 0].map(function (s) { var b = giorno_(oggi) - 7 * s; return { da: data_(b - 6), al: data_(b), v: check7_(at, oggi, s) }; }), piene = C.filter(function (x) { return x.v; }); if (!piene.length) return;
  var u = C[3].v, prima = C[2].v, X0 = p.M + 104, w = (p.W - p.M - X0) / 4, h = 24, vedi = '';
  if (u && prima) { var d = media_(u) - media_(prima); vedi = Math.abs(d) < 0.25 ? 'Come la settimana prima.' : d > 0 ? 'Meglio della settimana prima.' : 'Peggio della settimana prima.'; }
  p.posto(h * 3 + 84); titoloMister_(p, 'Come dicono di stare, settimana per settimana', vedi, 'Rispondono sul telefono, una volta al giorno. Il numero è il voto medio: 5 è il meglio, 1 il peggio. In arancione quello che non va.');
  C.forEach(function (c, i) { p.t(X0 + w * i + (w - 3) / 2, p.y + 8, i === 3 ? 'ultimi 7 giorni' : 'dal ' + gm_(c.da) + ' al ' + gm_(c.al), 'B', 8.5, i === 3 ? K.testo : K.due, 'c'); }); p.y += 14;
  DOMANDE.forEach(function (q, j) {
    var y = p.y + h * j; p.t(p.M, y + 15, q[0], 'B', 10.5, K.testo);
    C.forEach(function (c, i) { var x = X0 + w * i; p.r(x, y, w - 3, h - 3, c.v ? tinta_(c.v[j]) : '#1f1f1f'); if (!c.v) return; var s = parola_(j, c.v[j]), n = f_(c.v[j], 1), a = largo_(s, 'C', 12), b = largo_(n, 'B', 8.5), k = c.v[j] < 1.75 ? K.fondo : K.testo, x0 = x + (w - 3 - a - 6 - b) / 2; p.t(x0, y + 15, s, 'C', 12, k); p.t(x0 + a + 6, y + 15, n, 'B', 8.5, c.v[j] < 1.75 ? K.fondo : c.v[j] < 2.6 ? K.testo : K.due); });
  });
  p.y += h * 3 + 18;
}
/* quanti c'erano, allenamento per allenamento */
function presenzeMister_(p, E, corso, h) {
  var v = E.slice(-8), N = Math.max(5, v.length), W = p.W - 2 * p.M, dx = W / N, b = Math.min(40, dx - 14); if (!v.length) return;
  var top = Math.max.apply(null, v.map(function (x) { return x.su; })), c = v.filter(function (x) { return x.data !== corso; }), mx = c.slice().sort(function (x, y) { return y.c - x.c; })[0], mn = c.slice().sort(function (x, y) { return x.c - y.c; })[0];
  p.posto(h + 88); titoloMister_(p, 'Quanti c\'erano agli allenamenti', c.length > 1 ? mx.c === mn.c ? 'Sempre in ' + mx.c + '.' : 'Da un minimo di ' + mn.c + ' (' + dataLunga_(mn.data) + ') a un massimo di ' + mx.c + ' (' + dataLunga_(mx.data) + ').' : '', 'Si contano da soli: chi inserisce l\'allenamento c\'era. Chi non ha risposto può essere assente o essersi dimenticato.');
  leggenda_(p, p.y + 2, [['c\'erano', K.giallo, 'q'], ['assenti o infortunati', K.grigio, 'q'], ['non hanno risposto', '#4a4a4a', 'q']]); p.y += 24;
  var y0 = p.y + h, H = function (n) { return h * n / top; }; p.l([[p.M, y0], [p.W - p.M, y0]], '#474747', 0.8);
  v.forEach(function (x, i) { var X = p.M + dx * (i + 0.5), y = y0; [[x.c, K.giallo], [x.a + x.i, K.grigio], [x.q + x.w, '#4a4a4a']].forEach(function (z) { if (!z[0]) return; var k = H(z[0]); p.r(X - b / 2, y - k, b, Math.max(0.8, k - 1.4), z[1]); y -= k; }); p.t(X, y - 5, x.c + ' su ' + x.su, 'C', 11, K.testo, 'c'); p.t(X, y0 + 12, x.data === corso ? 'oggi, finora' : SETT[feriale_(x.data)], 'B', 8.5, K.testo, 'c'); p.t(X, y0 + 22, gm_(x.data), 'B', 8, K.due, 'c'); });
  p.y = y0 + 42;
}
var FAQ = [
  ['Da dove vengono questi dati?', 'Li scrivono i giocatori sul telefono: dopo ogni allenamento o partita i minuti, la fatica da 0 a 10, il sonno, i dolori muscolari e l\'umore; una volta a settimana, se vogliono, anche tre salti.'],
  ['Quanto mi posso fidare?', 'In parte. Mancano le cose che si misurano con gli strumenti, come corsa, scatti e battito, e mancano i dati di chi non ha compilato. Il report ti dice dove guardare; la risposta è quella che vedi in campo.'],
  ['Come uso i consigli?', 'Come un promemoria. Prima guarda se in campo vedi la stessa cosa, poi decidi. Non sono ordini e non sono diagnosi: per dolori e infortuni valgono il medico e il fisioterapista.'],
  ['Posso usarli per decidere chi gioca?', 'Meglio di no. Se un giocatore pensa che una risposta sincera lo mandi in panchina, smette di scriverla, e il report non serve più a nessuno.'],
  ['Come si misura la fatica?', 'Si moltiplicano i minuti per la fatica sentita. Un\'ora tirata, con fatica 7, vale 420: più di un\'ora e mezza tranquilla con fatica 3, che vale 270.'],
  ['Che cosa vuol dire «più del solito»?', 'Si confronta l\'ultima settimana con la media dell\'ultimo mese. Fino a un quinto in meno o a circa un terzo in più è una variazione normale. Molto di più non vuol dire che si faranno male: vuol dire che il lavoro è cambiato in fretta. Con chi risulta «di più» aggiungi una pausa, con chi risulta «di meno» aumenta un po\' per volta.'],
  ['Perché i salti?', 'Chi salta meno del suo solito può avere le gambe stanche. È un indizio, non una prova: può anche aver dormito male o saltato con meno voglia.'],
  ['Come si contano le presenze?', 'Da sole: chi inserisce l\'allenamento c\'era, e un allenamento conta se lo inseriscono almeno ' + CFG.MIN_ALLENAMENTO + ' giocatori. Se i numeri non tornano con chi hai visto, dillo al preparatore atletico: li corregge.']
];
/* prima: quello che non ha trovato posto nelle pagine precedenti */
function domandeMister_(p, testa, prima) {
  var W = p.W - 2 * p.M, alto = 30 + somma_(FAQ.map(function (q) { return 24 + 13 * p.righe(q[1], 'B', 10, W); }));
  if (!prima && p.y + alto < p.H - p.M - 6) { p.y += 10; titolo_(p, 'Domande e risposte'); } else { p.pagina(); testa(p, prima ? 'Presenze, domande e risposte' : 'Domande e risposte'); if (prima) prima(); }
  FAQ.forEach(function (q) { p.t(p.M, p.y + 11, q[0], 'C', 13, K.giallo); p.y = p.capo(p.M, p.y + 24, q[1], 'B', 10, K.testo, W, 13); });
}
/* prova la pagina su un foglio a parte e abbassa i grafici finché ci sta: il testo non si rimpicciolisce mai */
function unaPagina_(p, f) { var k = 1, q; for (; k > 0.55; k -= 0.1) { q = new Pdf(''); q.pagina(); f(q, k); if (q.pg.length === 1) break; } p.pagina(); f(p, k); }
function pdfAllenatori_(D) { return CFG.SQUADRE.map(function (q) { return pdfAllenatore_(D, q); }).filter(Boolean); }
function pdfAllenatore_(D, q) {
  var oggi = D.oggi, tutti = D.atleti.filter(function (x) { return x.sq === q.k; }), nomi = tutti.filter(function (x) { return !x.velo; }), senza = tutti.length - nomi.length; if (!tutti.length) return null;
  /* se chi non compare è uno o due, resta fuori anche dai conteggi: per differenza si capirebbe che cosa ha scritto */
  var a = senza > 0 && senza < 3 ? nomi : tutti, vivi = a.filter(function (x) { return x.n7; }).length; if (vivi < MINIMO && !nomi.length) return null;
  var p = new Pdf('Report per l\'allenatore, ' + q.n + ', ' + gma_(oggi)), W = p.W - 2 * p.M, hanno = !a.length ? '' : 'Questa settimana ' + (vivi === 1 ? 'ha compilato 1 giocatore' : 'hanno compilato ' + vivi + ' giocatori') + ' su ' + a.length + '.', testa = function (p, s) { testata_(p, q.n, s || 'Report per l\'allenatore, ' + piena_(oggi)); };
  p.piede = p.titolo + (nomi.length ? '. Contiene nomi: non mostrarlo ai giocatori.' : '. Dati di squadra, senza nomi.');
  if (vivi < MINIMO) { p.pagina(); testa(p); p.y = p.capo(p.M, p.y + 6, hanno + ' Le pagine sulla squadra compaiono da ' + MINIMO + ' in su: con meno i numeri non la rappresentano.', 'B', 12, K.testo, W, 17) + 10; nomiMister_(p, nomi, senza, a === tutti, oggi); domandeMister_(p, testa); }
  else {
    var t = { q: q, a: a, S: squadraSerie_(a), E: appello_(a, D.app[q.k]) }, inizi = a.filter(function (x) { return x.S; }).map(function (x) { return x.S.t0; }).sort(function (x, y) { return x - y; }); t.S.salta = Math.max(0, (inizi[MINIMO - 1] || giorno_(oggi)) - t.S.t0);
    var B = inBreve_(t, oggi, D.corso), poi = prossimo_(D.cal[q.k], D.gare[q.k], oggi), messe = false, presenze = function (p) { messe = p.y + 170 < p.H - p.M; if (messe) presenzeMister_(p, t.E, D.corso, 74); };
    unaPagina_(p, function (p, k) { testa(p); titolo_(p, 'La settimana in breve'); risposteMister_(p, B.r); parzialiMister_(p, hanno); consigliMister_(p, poi, B.c); if (!nomi.length) p.y = p.capo(p.M, p.y + 4, 'I nomi non compaiono ancora: chiedi al preparatore atletico.', 'B', 10, K.due, W, 13) + 8; presenze(p); });
    if (nomi.length) { p.pagina(); testa(p, 'Giocatore per giocatore, ' + piena_(oggi)); nomiMister_(p, nomi, senza, a === tutti, oggi, messe ? null : presenze); if (!messe) { p.y += 8; presenze(p); } }
    domandeMister_(p, testa, messe ? null : function () { presenzeMister_(p, t.E, D.corso, 74); });
    unaPagina_(p, function (p, k) { testa(p, 'I grafici: ultime 4 settimane'); faticaMister_(p, t.S, oggi, 104 * k); solitoMister_(p, t.S, oggi, 96 * k); settimanaMister_(p, a, oggi); comeStannoMister_(p, a, oggi); });
  }
  return p.blob('Allenatore_' + piane_(q.n).replace(/[^A-Za-z0-9]+/g, '_') + '_' + oggi + '.pdf');
}

