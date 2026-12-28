/* Collegamento al servizio di raccolta.
   servizio      indirizzo dell'app web di Google Apps Script, finisce con /exec (vedi LEGGIMI.md)
   attivo        false: anteprima, il sito non invia e non salva niente. true: raccolta aperta ai giocatori
   titolare      chi è titolare dei dati, come va scritto nell'informativa
   salti         giorno consigliato ai giocatori per i tre CMJ
   conservazione per quanto tempo si tengono i dati */
window.FUTSAFE = {
  servizio: 'https://script.google.com/macros/s/AKfycbxsqYIx1Q9GkHgaPUBEGQiiIy2spqkkmZyw_UmfWQqId1kgruIo-XKaQ0OuNIlMJn5wJg/exec',
  attivo: true,
  titolare: 'Davide Palmieri, preparatore atletico',
  conservazione: 'fino al 30 giugno 2027',
  salti: 'mercoledì',
  contatto: 'davide.palmieri@protonmail.ch'
};
