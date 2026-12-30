/* FUTSAFE Taurinense, avvio. Il codice vero è su GitHub (taurinense/servizio/Codice.gs), in questa versione esatta:
   si scarica una volta sola, si controlla l'impronta SHA-256 e si conserva nelle proprietà dello script. */
var VERSIONE_GIT = 'f61104843ffbf5372ca53a8f41142781b5596594';
var IMPRONTA = '3ca9ba30d7474e104a62254d99e1e0b3dd14be0114844315cdc1e195c1f08083';
var M_ = null;
function m_() {
  if (M_) return M_;
  var P = PropertiesService.getScriptProperties(), p = P.getProperties(), t = '', i;
  if (p.COD_SHA === IMPRONTA) { for (i = 0; i < +p.COD_N; i++) t += p['COD_' + i]; }
  else {
    t = UrlFetchApp.fetch('https://raw.githubusercontent.com/FUTSAFE/FUTSAFE/' + VERSIONE_GIT + '/taurinense/servizio/Codice.gs').getContentText('UTF-8');
    var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
    if (h !== IMPRONTA) throw new Error('Impronta del codice diversa: ' + h);
    var o = { COD_SHA: IMPRONTA };
    for (i = 0; i * 7000 < t.length; i++) o['COD_' + i] = t.slice(i * 7000, i * 7000 + 7000);
    o.COD_N = String(i); P.setProperties(o);
  }
  M_ = new Function(t + '\nreturn { attiva: attiva, onOpen: onOpen, inviaNovita: inviaNovita, inviaTutti: inviaTutti, invioSerale: invioSerale, nuovoPin: nuovoPin, eliminaAtleta: eliminaAtleta, chiudiAccessi: chiudiAccessi, doGet: doGet, doPost: doPost };')();
  return M_;
}
function attiva() { m_().attiva(); }
function onOpen() { m_().onOpen(); }
function inviaNovita() { m_().inviaNovita(); }
function inviaTutti() { m_().inviaTutti(); }
function invioSerale() { m_().invioSerale(); }
function nuovoPin() { m_().nuovoPin(); }
function eliminaAtleta() { m_().eliminaAtleta(); }
function chiudiAccessi() { m_().chiudiAccessi(); }
function doGet() { return m_().doGet(); }
function doPost(e) { return m_().doPost(e); }
