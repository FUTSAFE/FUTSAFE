/* Collegamento al servizio di raccolta. Finché «servizio» è vuoto il sito è in anteprima: non invia e non salva niente.
   servizio      indirizzo dell'app web di Google Apps Script, finisce con /exec (vedi LEGGIMI.md)
   titolare      chi è titolare dei dati, come va scritto nell'informativa
   salti         giorno consigliato ai giocatori per i tre CMJ
   conservazione per quanto tempo si tengono i dati, per esempio: fino al 30 giugno 2027 */
window.FUTSAFE = {
  servizio: '',
  titolare: '',
  conservazione: '',
  salti: 'mercoledì',
  contatto: 'davide.palmieri@protonmail.ch'
};
