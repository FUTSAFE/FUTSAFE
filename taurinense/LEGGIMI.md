# Atletico Taurinense: come stanno, carico, salti e infortuni

Sito per i giocatori di U19 Nazionale, U19 Regionale e Prima squadra C1. Ognuno si registra una volta con nome e cognome, poi inserisce:

- ogni giorno sonno, dolori muscolari e umore;
- dopo ogni seduta minuti e RPE (Borg CR10);
- una volta a settimana, se vuole, tre CMJ;
- gli eventuali infortuni, sulla figura del corpo.

**Dati obbligatori.** Una seduta si invia solo con minuti, RPE, sonno, dolori muscolari e umore di quel giorno. Se il check è già stato fatto non si richiede; altrimenti le tre domande compaiono nel modulo della seduta e valgono per prima dell'inizio. Il controllo c'è sia nel sito sia nel servizio. I salti sono facoltativi.

**La giornata finisce alle 5 del mattino.** Chi si allena la sera spesso scrive dopo mezzanotte: fino alle 5 il sito propone ancora il giorno prima, e il servizio fa lo stesso con una pagina vecchia rimasta aperta.

Il preparatore atletico riceve i report in PDF via email e dal sito corregge o elimina i dati sbagliati.

Indirizzo: https://futsafe.github.io/FUTSAFE/taurinense/

Con `attivo: false` in `config.js` il sito torna in **anteprima**: non invia e non salva niente.

## Come è fatto

- **Sito** (questa cartella): solo pagine statiche, senza dati e senza servizi esterni.
- **Servizio** (`servizio/Codice.gs`): uno script di Google nell'account del preparatore. Riceve i dati, li tiene in due Fogli nel suo Drive e spedisce i report.
  - Foglio **Dati**: schede, sedute, salti, check, infortuni e presenze, con il nome del giocatore.
  - Foglio **Chiave nomi**: nomi, PIN cifrati, accessi, moduli dei genitori e chi non compare nel PDF dell'allenatore. Non va condiviso.

## Chi vede che cosa

- **Un giocatore** vede solo i propri dati. Rientra con nome, cognome e un PIN di 4 cifre: i compagni conoscono il nome, quindi il PIN non va detto. Quelli facili sono rifiutati e dopo 5 errori ci si ferma 15 minuti.
- **Il preparatore atletico** vede tutto, come dice l'informativa del sito.
- **Ogni allenatore** può ricevere il PDF «Allenatore» della sua squadra, con nome e cognome: presenze, lavoro rispetto al solito, sonno, dolori muscolari, salti, infortuni aperti e consigli pratici. Umore, patologie, infortuni passati, peso e altezza per nome non ci sono; l'umore compare solo come media di squadra.

Chi non vuole comparire per nome si toglie dall'**Area preparatore**, nella sua scheda. Il nome di un minorenne compare solo quando è segnato il modulo firmato dal genitore. Se chi non compare è uno o due, resta fuori anche dai conteggi della squadra: per differenza si capirebbe che cosa ha scritto.

I PDF «Totale» e quelli singoli hanno anche i dati riservati al preparatore: se servono ad altri va prima cambiata l'informativa in `app.js`. Chi si era registrato prima del 30 dicembre 2026 trova una volta, nella pagina iniziale, un avviso su che cosa vede l'allenatore.

## Area preparatore

In fondo alla pagina iniziale, **Area preparatore › Mandami il link**: arriva un'email con un link che vale 15 minuti e una volta sola. Il telefono da cui lo si apre resta dentro senza scadenza (al massimo 5 telefoni) e l'indirizzo che finisce con `#staff` porta dritto lì. Da lì si cercano i giocatori, si correggono o eliminano sedute, check, salti e infortuni, si modifica la scheda, si segna il modulo del genitore, si toglie o si rimette il nome nel PDF dell'allenatore, si dà un PIN nuovo e si elimina un giocatore con tutti i suoi dati.

Per far uscire tutti i telefoni: menu **FUTSAFE › Chiudi gli accessi all'area preparatore** nel foglio Dati.

## Presenze e assenze

Si contano da sole, senza che nessuno faccia l'appello:

- **presente**: ha inserito la seduta;
- **assente**: ha detto che non c'era, oppure è fermo per un infortunio che ha segnalato;
- **non ha risposto**: non ha scritto niente. Può essere assente o essersi dimenticato: per una settimana, quando riapre il sito, gli viene chiesto se c'era.

Un giorno conta come allenamento quando lo inseriscono almeno 3 giocatori della squadra, o 5 nei giorni in cui di solito non ci si allena: così feste e allenamenti saltati non diventano assenze. I giorni di allenamento di ogni squadra stanno nel foglio **Impostazioni** (all'inizio lunedì e mercoledì). Chi non l'ha inserito risulta «non ha risposto» solo quando la giornata è finita, quindi nel report del mattino dopo.

Le partite non danno assenze: chi non entra in campo non può inserirle, quindi si contano quelle giocate. Chi si allena da solo in un giorno di allenamento risulta presente.

Per correggere: **Area preparatore › Presenze agli allenamenti**, si sceglie il giorno e si segna sì o no accanto a ogni nome. Da lì si toglie o si aggiunge anche un giorno intero. La correzione del preparatore vale più di tutto il resto.

## Report

Ogni mattina verso le 7, se ci sono dati nuovi, una sola email sulla giornata prima: così ci sono anche i dati scritti la sera tardi. Quello che i giocatori scrivono la mattina prima dell'invio resta per il report del giorno dopo, tranne gli infortuni. Per cambiare ora: `ORA_REPORT` in `Codice.gs` e poi la funzione **orario** di `Collaudo.gs`. L'email contiene:

- **Totale**: le tre squadre, chi guardare, infortuni, grafici, registro delle presenze e tabella di ogni squadra;
- **Allenatore**, uno per squadra, da dare solo all'allenatore di quella squadra. Scritto per chi non ha studiato scienze motorie: la settimana in breve, consigli pratici per il prossimo allenamento, chi seguire da vicino e che cosa fare, tutti i giocatori uno per uno, domande e risposte, grafici senza unità di misura. In ogni pagina importante c'è scritto che i dati sono affidabili solo in parte (li scrivono i giocatori, senza accelerometri né cardiofrequenzimetri) e che conta prima quello che si vede in campo. Le pagine sulla squadra compaiono da 5 giocatori in su;
- **un PDF per ogni giocatore** con dati nuovi.

Nel testo dell'email c'è anche chi mancava all'ultimo allenamento. In fondo ai PDF per il preparatore ci sono i nomi tecnici. Date e giorni della settimana sono scritti per esteso, senza «oggi» e «ieri», perché il report si legge quando capita. Dal menu **FUTSAFE** del foglio Dati si inviano anche subito, tutti o solo le novità: in quel caso raccontano la giornata in corso. Un infortunio segnalato manda anche un'email subito.

## Attivazione (una volta sola, meglio da computer)

1. Con l'account Google che deve ricevere i report apri https://sheets.new, poi **Estensioni › Apps Script**.
2. Cancella quello che c'è, incolla tutto `servizio/Codice.gs` e salva.
3. In alto scegli la funzione **attiva** e premi **Esegui**. Google chiede i permessi per Fogli, email e invio automatico: l'app risulta «non verificata» perché è tua, si prosegue da **Avanzate**.
4. Arriva un'email con i link per registrarsi, uno per squadra. Ci si registra anche dall'indirizzo del sito, scegliendo la squadra: non serve nessun codice, quindi un estraneo registrato per errore o per gioco si elimina dall'area preparatore.
5. **Distribuisci › Nuova distribuzione › App web**, esegui come **Io**, accesso **Chiunque**. Copia l'indirizzo che finisce con `/exec`.
6. Mettilo in `config.js`, alla voce `servizio`, insieme a `titolare` e `conservazione` per l'informativa. Con `attivo: true` la raccolta si apre ai giocatori.

Nell'account è installato `servizio/Avvio.gs` al posto del codice intero: scarica una volta `Codice.gs` da questo archivio in una versione fissata, controlla l'impronta SHA-256 e lo conserva nel progetto. Per aggiornare il servizio si cambiano `VERSIONE_GIT` e `IMPRONTA`. In questo caso i permessi vanno dichiarati in `appsscript.json`: fogli, invio email, esecuzione automatica, connessione esterna, finestre nel foglio, indirizzo email.

Se cambi il codice: **Distribuisci › Gestisci distribuzioni › Modifica › Nuova versione**, così l'indirizzo resta lo stesso.

`servizio/Collaudo.gs` contiene le prove da eseguire su Google per un aggiornamento: un giocatore finto dalla registrazione all'eliminazione, in schede a parte; il report sui dati veri senza inviarlo; 20 salvataggi nello stesso momento, solo finché non ci sono giocatori veri. Tolgono da sole quello che creano. La funzione **orario** invece riprogramma l'invio automatico, dopo un cambio di ora.

Foglio **Impostazioni**: email dei report, giorno della partita e giorni di allenamento di ogni squadra.

## Metodi

- **Carico sRPE** = RPE × minuti, in UA (Foster et al., 2001). Il punto «•» sopra il 10 vale 11. Una seduta non inserita conta come riposo.
- **RPE**: Borg CR10 con i descrittori tradotti in italiano, senza colori né figure.
- **ACWR**: medie mobili esponenziali a 7 e 28 giorni, λ = 2/(N+1) (Williams et al., 2017), come in PalmHR. Nei report è scritto come differenza dal solito: +9% è un ACWR di 1,09. Fascia 0,8–1,3, tratteggio a 1,5. Sotto le 4 settimane di dati è in grigio. Descrive le variazioni di carico, non prevede gli infortuni (Impellizzeri et al., 2020).
- **Check quotidiano**: le voci sonno, dolori muscolari e umore del questionario a 5 punti di McLean et al. (2010, https://pubmed.ncbi.nlm.nih.gov/20861526/), una volta al giorno. 5 è sempre il valore migliore. La traduzione italiana è nostra e non è una versione validata; il questionario originale ha anche affaticamento e stress, che qui non ci sono, quindi il totale non si confronta con quello pubblicato.
- **Freschezza (readiness)**: solo dal CMJ. Media dei tre salti della settimana contro le ultime 6 dello stesso giocatore, in deviazioni standard: alta sopra 1, normale tra –1 e 1, ridotta tra –2 e –1, bassa sotto –2. Stesso metodo di PalmLab, ma con la media al posto del migliore (Claudino et al., 2017).
- **Giorno dalla gara**: con la partita di venerdì il mercoledì è a due giorni (C1), con quella di sabato è a tre (U19).
- **Consigli per l'allenatore**: regole semplici scritte per questo report, non un modello validato; vanno riviste con l'esperienza. Per nome si segnalano infortuni aperti, sonno o dolori con voto 1 o 2 nell'ultimo check, carico oltre 1,5 volte il solito dopo 4 settimane di dati, CMJ sotto di oltre 1,5 deviazioni standard, due o più allenamenti mancati. Vicino alla partita si tolgono minuti e non intensità: è il principio dello scarico (Bosquet et al., 2007, https://doi.org/10.1249/mss.0b013e31806010e0), studiato però soprattutto in nuotatori, ciclisti e corridori. Abbassare il ritmo a fine allenamento serve al sonno: può peggiorare se lo sforzo intenso finisce a meno di un'ora da quando si va a letto (Stutz et al., 2019, https://doi.org/10.1007/s40279-018-1015-0).
- **Infortuni**: aree, tipo, insorgenza, contatto, ricaduta e giorni persi secondo il consenso CIO 2020 (Bahr et al., https://doi.org/10.1136/bjsports-2019-101969) e l'estensione FIFA per il calcio (Waldén et al., 2023, https://doi.org/10.1136/bjsports-2022-106405). I giorni persi vanno dal giorno dopo l'infortunio al giorno prima del rientro completo. Incidenza e burden per 1000 ore, da 100 ore in su.

I dati sono dichiarati dai giocatori: tipo e gravità di un infortunio vanno confermati da un sanitario.

Autore: Davide Palmieri. Caratteri Barlow e Barlow Condensed, SIL Open Font License 1.1 (`OFL-Barlow.txt`).
