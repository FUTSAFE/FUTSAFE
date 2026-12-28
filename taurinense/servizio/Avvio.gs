/* FUTSAFE Taurinense, avvio. Il codice vero è su GitHub (taurinense/servizio/Codice.gs), in questa versione esatta:
   si scarica una volta sola, si controlla l'impronta SHA-256 e si conserva nelle proprietà dello script. */
var VERSIONE_GIT = 'cfc50c379e78c5dd764b9a30eec91750f00f698e';
var IMPRONTA = '0d7547df6b7d9fbce75bb4774c7491da668c16fd32449b613d3f7758a98fca03';
var M_ = null;
function m_() {
  if (M_) return M_;
  var P = PropertiesService.getScriptProperties(), p = P.getProperties(), t = '', i;
  if (p.COD_SHA === IMPRONTA) { for (i = 0; i < +p.COD_N; i++) t += p['COD_' + i]; }
  else {
    t = UrlFetchApp.fetch('https://raw.githubusercontent.com/FUTSAFE/FUTSAFE/' + VERSIONE_GIT + '/taurinense/servizio/Codice.gs').getContentText('UTF-8');
    var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
    if (h !== IMPRONTA) throw new Error('Impronta del codice diversa: ' + h);
    for (i = 0; i * 7000 < t.length; i++) P.setProperty('COD_' + i, t.slice(i * 7000, i * 7000 + 7000));
    P.setProperty('COD_N', String(i)); P.setProperty('COD_SHA', IMPRONTA);
  }
  M_ = new Function(t + '\nreturn { attiva: attiva, onOpen: onOpen, inviaNovita: inviaNovita, inviaTutti: inviaTutti, invioSerale: invioSerale, nuovoPin: nuovoPin, eliminaAtleta: eliminaAtleta, doGet: doGet, doPost: doPost };')();
  return M_;
}
function attiva() { m_().attiva(); }
function onOpen() { m_().onOpen(); }
function inviaNovita() { m_().inviaNovita(); }
function inviaTutti() { m_().inviaTutti(); }
function invioSerale() { m_().invioSerale(); }
function nuovoPin() { m_().nuovoPin(); }
function eliminaAtleta() { m_().eliminaAtleta(); }
function doGet() { return m_().doGet(); }
function doPost(e) { return m_().doPost(e); }
