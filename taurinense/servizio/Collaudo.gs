/* FUTSAFE Taurinense, prove da eseguire su Google dopo un aggiornamento del servizio.
   prepara   aggiunge ai fogli veri le schede e le colonne nuove, senza toccare i dati
   percorso  un giocatore finto in schede a parte, dalla registrazione all'eliminazione; la posta è finta
   raffica   20 giocatori finti che salvano insieme sul servizio pubblicato
   Alla fine tolgono da sole quello che hanno creato. */
var WEB = 'https://script.google.com/macros/s/AKfycbxsqYIx1Q9GkHgaPUBEGQiiIy2spqkkmZyw_UmfWQqId1kgruIo-XKaQ0OuNIlMJn5wJg/exec';
var FATTI = 0;
function vero_(c, n) { if (!c) throw new Error('NON PASSA: ' + n); FATTI++; }
function pezzi_(nomi, prima) {
m_();
var p = PropertiesService.getScriptProperties().getProperties(), t = '', i;
for (i = 0; i < +p.COD_N; i++) t += p['COD_' + i];
return new Function(t + '\n' + (prima || '') + '\nreturn { ' + nomi.split(' ').map(function (n) { return n + ': ' + n; }).join(', ') + ' };')();
}
function cron_() { var t = Date.now(); return function (n) { console.log(n + ': ' + (Date.now() - t) + ' ms'); t = Date.now(); }; }
function prepara() {
var X = pezzi_('FOGLI prepara_ VERSIONE'), D = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('DATI')); Object.keys(X.FOGLI).forEach(function (n) { X.prepara_(D, n, X.FOGLI[n]); }); SpreadsheetApp.flush();
console.log('versione ' + X.VERSIONE + '. ' + D.getSheets().map(function (h) { return h.getName() + ': ' + h.getLastRow() + ' righe, ' + h.getLastColumn() + ' colonne, ultima «' + h.getRange(1, h.getLastColumn()).getValues()[0][0] + '»'; }).join('; '));
Object.keys(X.FOGLI).forEach(function (n) { var h = D.getSheetByName(n), c = X.FOGLI[n]; if (h.getRange(1, 1, 1, c.length).getValues()[0].join('|') !== c.join('|')) throw new Error('intestazione diversa in ' + n); }); console.log('intestazioni giuste');
}
function percorso() {
var t = cron_(), P = PropertiesService.getScriptProperties(), D = SpreadsheetApp.openById(P.getProperty('DATI')), ultimo = P.getProperty('ULTIMO_INVIO'), id = '', cache = CacheService.getScriptCache(), staff = P.getProperty('STAFF');
var X = pezzi_('doPost report_ elimina_ FOGLI CHIAVE prepara_ POSTA nuova_ righe_ VERSIONE CFG pinFacile_ freniPin_', 'var POSTA = [], MailApp = { sendEmail: function (o) { POSTA.push(o); } }; function nuova_() { APERTI = {}; } apri_ = function (k) { if (!APERTI[k]) { var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("DATI")); APERTI[k] = { getSheetByName: function (n) { return ss.getSheetByName("Collaudo " + n); } }; } return APERTI[k]; };');
var manda = function (q) { X.nuova_(); return JSON.parse(X.doPost({ postData: { contents: JSON.stringify(q) } }).getContent()); };
var r_ = function (n) { return X.righe_(SpreadsheetApp.openById(P.getProperty('DATI')).getSheetByName('Collaudo ' + n)); };
try {
Object.keys(X.FOGLI).forEach(function (n) { X.prepara_(D, 'Collaudo ' + n, X.FOGLI[n]); }); X.prepara_(D, 'Collaudo Chiave', X.CHIAVE);
var im = [['Email dei report', 'prova@example.com', '']]; X.CFG.SQUADRE.forEach(function (q) { im.push(['Giorno partita ' + q.n, q.gara, '']); });
D.getSheetByName('Collaudo Impostazioni').getRange(2, 1, im.length, 3).setValues(im); SpreadsheetApp.flush(); t('fogli di prova, versione ' + X.VERSIONE);
var facile = function (p) { return X.pinFacile_(p, 2009); }, pin; do pin = String(1000 + Math.floor(Math.random() * 9000)); while (facile(pin)); var altro = pin; do altro = String(1000 + (+altro + 1) % 9000); while (facile(altro) || altro === pin);
var oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd'), ieri = Utilities.formatDate(new Date(Date.now() - 864e5), 'Europe/Rome', 'yyyy-MM-dd'), domani = Utilities.formatDate(new Date(Date.now() + 864e5), 'Europe/Rome', 'yyyy-MM-dd');
var R = { azione: 'registra', squadra: 'U19N', nome: 'Collaudo', cognome: "D'Prova", anno: 2009, peso: '72,5', altezza: 180, ora: '23:30', ore: 7.5, qualita: 'bene', pin: pin, consenso: true, genitore: true, infortuni: 'si', elencoInfortuni: [{ area: 'caviglia', lato: 'dx', vista: 'davanti', anno: 2024, stop: 3, tipo: 'legamento' }, { area: 'coscia', lato: 'sx', vista: 'dietro', anno: 2025, stop: 4, tipo: 'muscolo' }], patologie: 'no' }, piu = function (o, x) { var y = {}; Object.keys(o).forEach(function (k) { y[k] = o[k]; }); Object.keys(x).forEach(function (k) { y[k] = x[k]; }); return y; };
vero_(manda(piu(R, { genitore: false })).err === 'genitore', 'minorenne senza genitore');
var a = manda(R); vero_(a.ok && /^U19N-\d\d$/.test(a.id), 'registrazione ' + JSON.stringify(a)); id = a.id; vero_(r_('Chiave').length === 1 && r_('Profili').length === 1 && r_('Infortuni').length === 2, 'righe della registrazione'); vero_(manda(piu(R, { nome: 'Altro', pin: '1234' })).err === 'pin' && manda(piu(R, { nome: 'Altro', pin: '2009' })).err === 'pin', 'PIN facili rifiutati'); vero_(a.nome === "Collaudo D'Prova" && r_('Profili')[0][11] === "D'Prova Collaudo" && r_('Infortuni')[1][23] === "D'Prova Collaudo", 'nome nei dati'); vero_(r_('Chiave')[0][6] === 'da verificare', 'consenso da verificare');
var b = manda(R); vero_(b.ok && b.id === id && r_('Chiave').length === 1 && r_('Profili').length === 1 && r_('Infortuni').length === 2, 'registrazione ripetuta'); vero_(manda(piu(R, { pin: altro })).err === 'gia', 'gia registrato'); t('registrazione');
vero_(manda({ azione: 'accedi', nome: 'Collaudo', cognome: "D'Prova", pin: altro }).err === 'accesso', 'PIN sbagliato'); var c = manda({ azione: 'accedi', nome: 'DPROVA', cognome: 'collaudò', pin: pin }); vero_(c.ok && c.id === id, 'accesso con il nome');
var z, io = function (x) { return piu(x, { id: id, token: c.token }); }; z = manda(io({ azione: 'home' })); vero_(z.ok && z.nome === "Collaudo D'Prova" && z.squadra === 'U19 Nazionale' && z.stato.wellness === null, 'pagina iniziale'); vero_(manda({ azione: 'home', id: id, token: a.token }).ok, 'primo telefono ancora dentro'); vero_(manda({ azione: 'home', id: id, token: new Array(33).join('A') }).err === 'fuori', 'accesso falso'); t('accesso');
var s = { azione: 'seduta', data: oggi, tipo: 'Allenamento', minuti: 90, rpe: 5, rif: 'uno' }; z = manda(io(s)); vero_(z.ok && z.stato.sedute[0].carico === 450, 'seduta'); vero_(manda(io(s)).ok && r_('Sedute').length === 1, 'seduta ripetuta'); vero_(manda(io(piu(s, { rif: 'due' }))).err === 'doppia', 'seduta doppia');
z = manda(io(piu(s, { rif: 'tre', modo: 'sostituisci', rpe: 7 }))); vero_(z.ok && z.stato.sedute[0].rpe === 7 && r_('Sedute').length === 1, 'seduta corretta'); vero_(manda(io({ azione: 'seduta', data: ieri, tipo: 'Partita', minuti: 25, rpe: 0.5, rif: 'quattro' })).ok, 'partita'); vero_(r_('Sedute')[1][5] === '0.5' && r_('Sedute')[1][6] === '12.5' && r_('Sedute')[1][0] === ieri, 'valori come testo ' + JSON.stringify(r_('Sedute')[1])); vero_(manda(io(piu(s, { data: domani, rif: 'cinque' }))).err === 'data', 'data futura'); t('sedute');
z = manda(io({ azione: 'cmj', salti: [34.2, 35, 34.6], rif: 'sei' })); vero_(z.ok && z.stato.cmj.salti[0] === 34.2, 'salti'); vero_(manda(io({ azione: 'cmj', salti: [30, 30, 30], rif: 'sette' })).err === 'doppia', 'salti una volta a settimana'); z = manda(io({ azione: 'cmj', salti: [33, 34, 35], rif: 'otto', modo: 'sostituisci' })); vero_(z.ok && z.stato.cmj.salti[0] === 33 && r_('CMJ').length === 1, 'salti corretti'); t('salti');
var w = { azione: 'wellness', sonno: 4, dolori: 2, umore: 5, rif: 'w1' }; vero_(manda(io(piu(w, { umore: 6 }))).err === 'umore', 'voto fuori scala'); z = manda(io(w)); vero_(z.ok && z.stato.wellness.dolori === 2 && r_('Wellness')[0][6] === '11', 'check'); vero_(manda(io(w)).ok && r_('Wellness').length === 1, 'check ripetuto'); vero_(manda(io(piu(w, { rif: 'w2' }))).err === 'doppia', 'check doppio'); z = manda(io(piu(w, { rif: 'w3', umore: 1, modo: 'sostituisci' }))); vero_(z.ok && z.stato.wellness.umore === 1 && r_('Wellness').length === 1, 'check corretto'); t('check');
var f = { azione: 'infortunio', area: 'coscia', lato: 'dx', vista: 'dietro', data: ieri, quando: 'Partita', tipo: 'muscolo', diagnosi: 'no', insorgenza: 'subito', contatto: 'no', azioneGioco: 'corsa', ricaduta: 'no', stato: 'fermo', nota: '=prova', rif: 'nove' }; z = manda(io(f)); vero_(z.ok && z.stato.infortuni.length === 1 && X.POSTA.length === 1 && X.POSTA[0].subject === "D'Prova Collaudo, infortunio segnalato: Coscia dx, dietro", 'infortunio'); vero_(manda(io(f)).ok && r_('Infortuni').length === 3 && X.POSTA.length === 1, 'infortunio ripetuto'); vero_(r_('Infortuni')[2][20] === '=prova', 'nota che sembra una formula');
z = manda(io({ azione: 'rientro', rif: 'nove', stato: 'ridotto' })); vero_(z.ok && z.stato.infortuni[0].stato === 'si allena in modo ridotto', 'lavoro ridotto'); X.nuova_(); vero_(X.report_(true) === 1 && X.POSTA.length === 2 && X.POSTA[1].attachments.length === 3, 'report'); var posta = X.POSTA[1]; console.log(posta.attachments.map(function (x) { return x.getName() + ' ' + Math.round(x.getBytes().length / 1024) + ' KB'; }).join(', ') + '\n' + posta.body);
z = manda(io({ azione: 'rientro', rif: 'nove', stato: 'pieno', data: oggi })); vero_(z.ok && z.stato.infortuni.length === 0 && r_('Infortuni')[2][18] === '0' && r_('Infortuni')[2][19] === '0 giorni', 'rientro ' + JSON.stringify(r_('Infortuni')[2])); t('infortunio, rientro e report');
/* area preparatore: la posta è finta, il link non parte */
vero_(manda({ azione: 'staffElenco', token: c.token }).err === 'staff', 'un giocatore non entra'); vero_(manda({ azione: 'staffLink' }).ok && X.POSTA.length === 3 && X.POSTA[2].to === 'prova@example.com', 'link'); var tk = X.POSTA[2].body.match(/#staff\.([A-Z0-9]{32})/)[1], en = manda({ azione: 'staffEntra', t: tk }); vero_(en.ok && manda({ azione: 'staffEntra', t: tk }).err === 'link', 'il link vale una volta');
var st = function (azione, x) { return manda(piu({ azione: azione, id: id, token: en.token }, x || {})); }; z = st('staffElenco'); vero_(z.ok && z.giocatori.length === 1 && z.giocatori[0].nome === "D'Prova Collaudo" && z.giocatori[0].modulo === true, 'elenco'); z = st('staffScheda'); vero_(z.ok && z.Sedute.length === 2 && z.CMJ.length === 1 && z.Wellness.length === 1 && z.Infortuni.length === 3, 'scheda'); t('area preparatore');
var k = z.Sedute.filter(function (x) { return x.tipo === 'Partita'; })[0].k; z = st('staffSalva', { foglio: 'Sedute', k: k, v: { data: ieri, tipo: 'Partita', minuti: 30, rpe: 8 } }); vero_(z.ok && r_('Sedute')[1][6] === '240', 'seduta corretta dal preparatore'); vero_(st('staffElimina', { foglio: 'Sedute', k: k }).err === 'cambiato', 'riga cambiata'); z = st('staffElimina', { foglio: 'Sedute', k: z.Sedute.filter(function (x) { return x.tipo === 'Partita'; })[0].k }); vero_(z.ok && r_('Sedute').length === 1 && r_('Sedute')[0][3] === 'Allenamento', 'seduta eliminata');
z = st('staffSalva', { foglio: 'Scheda', v: { nome: 'Collaudo', cognome: 'Nuovo', squadra: 'U19R', anno: 2009, peso: 73, altezza: 181, ora: '23:00', ore: 8, qualita: 'bene', patologie: 'nessuna', modulo: true } }); vero_(z.ok && z.giocatore.modulo === true && r_('Sedute')[0][9] === 'Nuovo Collaudo' && r_('Chiave')[0][6] === 'sì' && manda(io({ azione: 'home' })).squadra === 'U19 Regionale', 'scheda corretta ' + JSON.stringify(z.giocatore)); t('correzioni del preparatore');
for (var i = 0; i < 5; i++) manda({ azione: 'accedi', nome: 'Collaudo', cognome: 'Nuovo', pin: altro }); vero_(manda({ azione: 'accedi', nome: 'Collaudo', cognome: 'Nuovo', pin: pin }).err === 'attendi', 'blocco dopo 5 PIN sbagliati'); z = st('staffPin'); vero_(/^\d{4}$/.test(z.pin) && manda({ azione: 'accedi', nome: 'Collaudo', cognome: 'Nuovo', pin: z.pin }).ok && manda(io({ azione: 'home' })).err === 'fuori', 'PIN nuovo');
z = st('staffElimina', { foglio: 'Giocatore' }); vero_(z.ok && z.giocatori.length === 0, 'giocatore eliminato'); SpreadsheetApp.flush(); vero_(r_('Chiave').length + r_('Profili').length + r_('Sedute').length + r_('CMJ').length + r_('Wellness').length + r_('Infortuni').length === 0, 'tutto cancellato'); vero_(st('staffEsci').ok && st('staffElenco').err === 'staff', 'uscita'); t('PIN, eliminazione e uscita');
console.log('TUTTO OK, controlli passati: ' + FATTI);
} finally {
D = SpreadsheetApp.openById(P.getProperty('DATI')); D.getSheets().forEach(function (h) { if (/^Collaudo /.test(h.getName())) D.deleteSheet(h); }); SpreadsheetApp.flush();
if (ultimo) P.setProperty('ULTIMO_INVIO', ultimo); else P.deleteProperty('ULTIMO_INVIO'); if (staff) P.setProperty('STAFF', staff); else P.deleteProperty('STAFF'); if (id) cache.remove('acc' + id); ['slink', 'slink6'].forEach(function (k) { cache.remove(k); }); [['Collaudo', "D'Prova"], ['Collaudo', 'Nuovo'], ['DPROVA', 'collaudò']].forEach(function (x) { X.freniPin_(x[0], x[1]).forEach(function (f) { f.azzera(); }); });
console.log('schede rimaste: ' + SpreadsheetApp.openById(P.getProperty('DATI')).getSheets().map(function (h) { return h.getName(); }).join(', '));
}
}
function pulisci_() {
SpreadsheetApp.flush(); var P = PropertiesService.getScriptProperties(), n = 0;
[['CHIAVE', 'Chiave', 0], ['DATI', 'Profili', 0], ['DATI', 'Sedute', 1], ['DATI', 'CMJ', 2], ['DATI', 'Wellness', 1], ['DATI', 'Infortuni', 1]].forEach(function (c) { var sh = SpreadsheetApp.openById(P.getProperty(c[0])).getSheetByName(c[1]), v = sh.getDataRange().getDisplayValues(); for (var i = v.length - 1; i > 0; i--) if (/-0\d$/.test(v[i][c[2]])) { var f = i; while (i > 1 && /-0\d$/.test(v[i - 1][c[2]])) i--; sh.deleteRows(i + 1, f - i + 1); n += f - i + 1; } });
SpreadsheetApp.flush(); return n;
}
function raffica() {
console.log('righe di prova vecchie tolte: ' + pulisci_());
var N = 20, P = PropertiesService.getScriptProperties(), staff = P.getProperty('STAFF'), X = pezzi_('chiave_ casuale_ sha_ adesso_ oggi_ CFG VERSIONE'), t = cron_(), ora = X.adesso_(), oggi = X.oggi_(), giorno = function (n) { return Utilities.formatDate(new Date(Date.now() - n * 864e5), 'Europe/Rome', 'yyyy-MM-dd'); }, A = [], righe = [], i;
for (i = 0; i < N; i++) { var q = X.CFG.SQUADRE[i % 3], tok = X.casuale_(32); A.push({ id: q.k + '-0' + (1 + Math.floor(i / 3)), token: tok }); righe.push([A[i].id, 'Collaudo', 'Prova ' + i, q.n, '1998', 'no', '-', ora, '', X.sha_(tok)]); }
var ks = X.chiave_(); ks.getRange(ks.getLastRow() + 1, 1, N, 10).setNumberFormat('@').setValues(righe); SpreadsheetApp.flush(); t(N + ' atleti finti, versione ' + X.VERSIONE + ', nel servizio ' + UrlFetchApp.fetch(WEB).getContentText());
var ID = PropertiesService.getScriptProperties().getProperty('DATI'), KID = PropertiesService.getScriptProperties().getProperty('CHIAVE');
var mie = function (n, c) { SpreadsheetApp.flush(); var v = SpreadsheetApp.openById(ID).getSheetByName(n).getDataRange().getDisplayValues(); return v.filter(function (r) { return /-0\d$/.test(r[c]); }); }, male = 0;
try {
var una = function (a, q) { q.id = a.id; q.token = a.token; return { url: WEB, method: 'post', contentType: 'text/plain', payload: JSON.stringify(q), muteHttpExceptions: true }; };
var manda = function (nome, f, foglio, col, attese, prova) {
var r = UrlFetchApp.fetchAll(A.map(function (a, j) { return una(a, f(a, j)); })), c = {};
r.forEach(function (x) { var k; try { var j = JSON.parse(x.getContentText()); k = j.ok ? 'ok' : j.err; } catch (e) { k = 'http ' + x.getResponseCode(); } c[k] = (c[k] || 0) + 1; });
t(N + ' ' + nome + ': ' + JSON.stringify(c)); if (c.ok !== N) male++;
if (foglio) { var v = mie(foglio, col), d = {}; v.filter(prova || function () { return true; }).forEach(function (r) { d[r.join('|')] = 1; }); var n = Object.keys(d).length; if (n !== attese) male++; t('   righe in ' + foglio + ': ' + n + ' su ' + attese + (n === attese ? '' : '  <<< MANCANO')); }
};
var sed = function (a, j) { return { azione: 'seduta', data: oggi, tipo: 'Allenamento', minuti: 60 + j, rpe: 5, rif: 'collaudo' + a.id + ora }; };
manda('sedute insieme', sed, 'Sedute', 1, N); manda('sedute ripetute', sed, 'Sedute', 1, N);
manda('partite di ieri insieme', function (a, j) { return { azione: 'seduta', data: giorno(1), tipo: 'Partita', minuti: 10 + j, rpe: 8, rif: 'gara' + a.id + ora }; }, 'Sedute', 1, 2 * N);
manda('volte tre salti insieme', function (a, j) { return { azione: 'cmj', salti: [30 + j, 31 + j, 32 + j], rif: 'salti' + a.id + ora }; }, 'CMJ', 2, N);
manda('correzioni e sedute nuove insieme', function (a, j) { return j % 2 ? { azione: 'seduta', data: giorno(2), tipo: 'Allenamento', minuti: 70 + j, rpe: 4, rif: 'altra' + a.id + ora } : { azione: 'seduta', data: oggi, tipo: 'Allenamento', minuti: 95, rpe: 7, modo: 'sostituisci', rif: 'corr' + a.id + ora }; }, 'Sedute', 1, 2 * N + N / 2);
var cor = mie('Sedute', 1).filter(function (r) { return r[4] === '95' && r[5] === '7'; }).length; if (cor !== N / 2) male++; t('   sedute corrette: ' + cor + ' su ' + N / 2);
manda('check insieme', function (a, j) { return { azione: 'wellness', sonno: 1 + j % 5, dolori: 3, umore: 4, rif: 'check' + a.id + ora }; }, 'Wellness', 1, N);
var ts = X.casuale_(32); P.setProperty('STAFF', JSON.stringify([{ h: X.sha_(ts), f: Date.now() + 6e5 }].concat(JSON.parse(staff || '[]'))));
var SC = UrlFetchApp.fetchAll(A.map(function (a) { return { url: WEB, method: 'post', contentType: 'text/plain', payload: JSON.stringify({ azione: 'staffScheda', id: a.id, token: ts }), muteHttpExceptions: true }; })).map(function (x) { return JSON.parse(x.getContentText()); }); t('schede lette dal preparatore: ' + SC.filter(function (x) { return x.ok; }).length);
var z = UrlFetchApp.fetchAll(A.map(function (a, j) { return j % 2 ? una(a, { azione: 'seduta', data: giorno(4), tipo: 'Allenamento', minuti: 50, rpe: 3, rif: 'mentre' + a.id + ora }) : { url: WEB, method: 'post', contentType: 'text/plain', payload: JSON.stringify({ azione: 'staffElimina', id: a.id, token: ts, foglio: 'Wellness', k: SC[j].Wellness[0].k }), muteHttpExceptions: true }; })).filter(function (x) { return JSON.parse(x.getContentText()).ok; }).length;
var rw = mie('Wellness', 1), rs = mie('Sedute', 1), giusti = rw.filter(function (q) { return A.some(function (a, j) { return j % 2 && a.id === q[1]; }); }).length; if (z !== N || rw.length !== N / 2 || giusti !== N / 2 || rs.length !== 3 * N) male++; t('preparatore elimina mentre i giocatori salvano: ' + z + ' ok, check rimasti ' + rw.length + ' su ' + N / 2 + ', dei giocatori giusti ' + giusti + ', sedute ' + rs.length + ' su ' + 3 * N);
manda('aperture della pagina', function () { return { azione: 'home' }; });
[['una pagina', { azione: 'home' }], ['una partita', { azione: 'seduta', data: giorno(3), tipo: 'Partita', minuti: 20, rpe: 8, rif: 'sola' + ora }]].forEach(function (x) { var r = UrlFetchApp.fetchAll([una(A[0], x[1])])[0].getContentText(); t('da solo, ' + x[0] + ' ' + r.slice(0, 10)); });
console.log(male ? 'NON PASSA: ' + male : 'TUTTO OK, nessuna riga persa');
} finally {
if (staff) P.setProperty('STAFF', staff); else P.deleteProperty('STAFF'); t('cancellate ' + pulisci_() + ' righe di prova'); A.forEach(function (a) { CacheService.getScriptCache().remove('acc' + a.id); });
console.log('righe rimaste, intestazione compresa: ' + [[KID, 'Chiave'], [ID, 'Profili'], [ID, 'Sedute'], [ID, 'CMJ'], [ID, 'Wellness'], [ID, 'Infortuni']].map(function (c) { return c[1] + ' ' + SpreadsheetApp.openById(c[0]).getSheetByName(c[1]).getLastRow(); }).join(', '));
}
}
