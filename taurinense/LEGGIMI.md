# Atletico Taurinense: come stanno, carico, salti e infortuni

Sito per i giocatori di U19 Nazionale, U19 Regionale e Prima squadra C1. Ognuno si registra una volta con nome e cognome, poi inserisce:

- ogni giorno sonno, dolori muscolari e umore;
- dopo ogni seduta RPE (Borg CR10) e minuti;
- una volta a settimana tre CMJ;
- gli eventuali infortuni, sulla figura del corpo.

Il preparatore atletico riceve i report in PDF via email e dal sito corregge o elimina i dati sbagliati.

Indirizzo: https://futsafe.github.io/FUTSAFE/taurinense/

Con `attivo: false` in `config.js` il sito torna in **anteprima**: non invia e non salva niente.

## Come è fatto

- **Sito** (questa cartella): solo pagine statiche, senza dati e senza servizi esterni.
- **Servizio** (`servizio/Codice.gs`): uno script di Google nell'account del preparatore. Riceve i dati, li tiene in due Fogli nel suo Drive e spedisce i report.
  - Foglio **Dati**: schede, sedute, salti, check e infortuni, con il nome del giocatore.
  - Foglio **Chiave nomi**: nomi, PIN cifrati, accessi e moduli dei genitori. Non va condiviso.

## Chi vede che cosa

- **Un giocatore** vede solo i propri dati. Rientra con nome, cognome e un PIN di 4 cifre: i compagni conoscono il nome, quindi il PIN non va detto. Quelli facili sono rifiutati e dopo 5 errori ci si ferma 15 minuti.
- **Il preparatore atletico** vede tutto, come dice l'informativa del sito.
- **I tecnici** possono ricevere il PDF «Tecnici»: medie e conteggi di squadra, senza nomi. I grafici compaiono da 5 giocatori in su, perché con meno si capirebbe di chi sono i dati.

I PDF «Totale» e quelli singoli hanno nomi, infortuni e, nei singoli, le patologie: se servono anche ad altri va prima cambiata l'informativa in `app.js`.

## Area preparatore

In fondo alla pagina iniziale, **Area preparatore › Mandami il link**: arriva un'email con un link che vale 15 minuti e una volta sola. Il telefono da cui lo si apre resta dentro senza scadenza (al massimo 5 telefoni) e l'indirizzo che finisce con `#staff` porta dritto lì. Da lì si cercano i giocatori, si correggono o eliminano sedute, check, salti e infortuni, si modifica la scheda, si segna il modulo del genitore, si dà un PIN nuovo e si elimina un giocatore con tutti i suoi dati.

Per far uscire tutti i telefoni: menu **FUTSAFE › Chiudi gli accessi all'area preparatore** nel foglio Dati.

## Report

Ogni sera verso le 22, se ci sono dati nuovi, una sola email con:

- **Totale**: le tre squadre, chi guardare, infortuni, grafici e tabella di ogni squadra;
- **Tecnici**: dati di squadra senza nomi, da girare ad allenatori e staff;
- **un PDF per ogni giocatore** con dati nuovi.

I testi sono in parole semplici; in fondo ai PDF per il preparatore ci sono i nomi tecnici. Dal menu **FUTSAFE** del foglio Dati si inviano anche subito, tutti o solo le novità. Un infortunio segnalato manda anche un'email subito.

## Attivazione (una volta sola, meglio da computer)

1. Con l'account Google che deve ricevere i report apri https://sheets.new, poi **Estensioni › Apps Script**.
2. Cancella quello che c'è, incolla tutto `servizio/Codice.gs` e salva.
3. In alto scegli la funzione **attiva** e premi **Esegui**. Google chiede i permessi per Fogli, email e invio serale: l'app risulta «non verificata» perché è tua, si prosegue da **Avanzate**.
4. Arriva un'email con i link per registrarsi, uno per squadra. Ci si registra anche dall'indirizzo del sito, scegliendo la squadra: non serve nessun codice, quindi un estraneo registrato per errore o per gioco si elimina dall'area preparatore.
5. **Distribuisci › Nuova distribuzione › App web**, esegui come **Io**, accesso **Chiunque**. Copia l'indirizzo che finisce con `/exec`.
6. Mettilo in `config.js`, alla voce `servizio`, insieme a `titolare` e `conservazione` per l'informativa. Con `attivo: true` la raccolta si apre ai giocatori.

Nell'account è installato `servizio/Avvio.gs` al posto del codice intero: scarica una volta `Codice.gs` da questo archivio in una versione fissata, controlla l'impronta SHA-256 e lo conserva nel progetto. Per aggiornare il servizio si cambiano `VERSIONE_GIT` e `IMPRONTA`. In questo caso i permessi vanno dichiarati in `appsscript.json`: fogli, invio email, esecuzione automatica, connessione esterna, finestre nel foglio, indirizzo email.

Se cambi il codice: **Distribuisci › Gestisci distribuzioni › Modifica › Nuova versione**, così l'indirizzo resta lo stesso.

`servizio/Collaudo.gs` contiene le prove da eseguire su Google dopo un aggiornamento: un giocatore finto dalla registrazione all'eliminazione e 20 salvataggi nello stesso momento. Tolgono da sole quello che creano.

Foglio **Impostazioni**: email dei report, giorno della partita di ogni squadra.

## Metodi

- **Carico sRPE** = RPE × minuti, in UA (Foster et al., 2001). Il punto «•» sopra il 10 vale 11. Una seduta non inserita conta come riposo.
- **RPE**: Borg CR10 con i descrittori tradotti in italiano, senza colori né figure.
- **ACWR**: medie mobili esponenziali a 7 e 28 giorni, λ = 2/(N+1) (Williams et al., 2017), come in PalmHR. Nei report è scritto come differenza dal solito: +9% è un ACWR di 1,09. Fascia 0,8–1,3, tratteggio a 1,5. Sotto le 4 settimane di dati è in grigio. Descrive le variazioni di carico, non prevede gli infortuni (Impellizzeri et al., 2020).
- **Check quotidiano**: le voci sonno, dolori muscolari e umore del questionario a 5 punti di McLean et al. (2010, https://pubmed.ncbi.nlm.nih.gov/20861526/), una volta al giorno. 5 è sempre il valore migliore. La traduzione italiana è nostra e non è una versione validata; il questionario originale ha anche affaticamento e stress, che qui non ci sono, quindi il totale non si confronta con quello pubblicato.
- **Freschezza (readiness)**: solo dal CMJ. Media dei tre salti della settimana contro le ultime 6 dello stesso giocatore, in deviazioni standard: alta sopra 1, normale tra –1 e 1, ridotta tra –2 e –1, bassa sotto –2. Stesso metodo di PalmLab, ma con la media al posto del migliore (Claudino et al., 2017).
- **Giorno dalla gara**: con la partita di venerdì il mercoledì è a due giorni (C1), con quella di sabato è a tre (U19).
- **Infortuni**: aree, tipo, insorgenza, contatto, ricaduta e giorni persi secondo il consenso CIO 2020 (Bahr et al., https://doi.org/10.1136/bjsports-2019-101969) e l'estensione FIFA per il calcio (Waldén et al., 2023, https://doi.org/10.1136/bjsports-2022-106405). I giorni persi vanno dal giorno dopo l'infortunio al giorno prima del rientro completo. Incidenza e burden per 1000 ore, da 100 ore in su.

I dati sono dichiarati dai giocatori: tipo e gravità di un infortunio vanno confermati da un sanitario.

Autore: Davide Palmieri. Caratteri Barlow e Barlow Condensed, SIL Open Font License 1.1 (`OFL-Barlow.txt`).
