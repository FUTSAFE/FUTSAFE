# Atletico Taurinense: carico, salti e infortuni

Sito per i giocatori di U19 Nazionale, U19 Regionale e Prima squadra C1. Ognuno si registra una volta, poi inserisce RPE (Borg CR10) e minuti dopo ogni seduta, tre CMJ a settimana e gli eventuali infortuni sulla figura del corpo. Il preparatore riceve via email un report totale e uno per atleta, in PDF.

Indirizzo: https://futsafe.github.io/FUTSAFE/taurinense/

Finché in `config.js` c'è `attivo: false` il sito è in **anteprima**: non invia e non salva niente.

## Come è fatto

- **Sito** (questa cartella): solo pagine statiche, senza dati e senza servizi esterni.
- **Servizio** (`servizio/Codice.gs`): uno script di Google nell'account del preparatore. Riceve i dati, li tiene in due Fogli nel suo Drive e spedisce i report.
  - Foglio **Dati**: profili, sedute, salti e infortuni, solo con il codice atleta (es. U19N-47).
  - Foglio **Chiave nomi**: l'unico che collega codice, nome e cognome. Non va condiviso.

I dati sono quindi pseudonimi, non anonimi: chi ha il foglio Chiave può risalire al giocatore.

## Attivazione (una volta sola, meglio da computer)

1. Con l'account Google che deve ricevere i report apri https://sheets.new, poi **Estensioni › Apps Script**.
2. Cancella quello che c'è, incolla tutto `servizio/Codice.gs` e salva.
3. In alto scegli la funzione **attiva** e premi **Esegui**. Google chiede i permessi per Fogli, email e invio serale: l'app risulta «non verificata» perché è tua, si prosegue da **Avanzate**.
4. Arriva un'email con i link per registrarsi, uno per squadra, già con il codice.
5. **Distribuisci › Nuova distribuzione › App web**, esegui come **Io**, accesso **Chiunque**. Copia l'indirizzo che finisce con `/exec`.
6. Mettilo in `config.js`, alla voce `servizio`, insieme a `titolare` e `conservazione` per l'informativa. Con `attivo: true` la raccolta si apre ai giocatori.

Nell'account è installato `servizio/Avvio.gs` al posto del codice intero: scarica una volta `Codice.gs` da questo archivio in una versione fissata, controlla l'impronta SHA-256 e lo conserva nel progetto. Per aggiornare il servizio si cambiano `VERSIONE_GIT` e `IMPRONTA`. In questo caso i permessi vanno dichiarati in `appsscript.json`: fogli, invio email, esecuzione automatica, connessione esterna, finestre nel foglio, indirizzo email.

Se cambi il codice: **Distribuisci › Gestisci distribuzioni › Modifica › Nuova versione**, così l'indirizzo resta lo stesso.

## Uso

- Report: ogni sera verso le 22 se ci sono dati nuovi. Dal menu **FUTSAFE** del foglio Dati si inviano anche subito, tutti o solo le novità.
- Un infortunio segnalato manda anche un'email subito.
- Dal menu: nuovo PIN per un atleta, eliminazione di un atleta con tutti i suoi dati.
- Foglio **Impostazioni**: email dei report, codici squadra, giorno della partita di ogni squadra.
- Minorenni: quando hai il modulo firmato dal genitore scrivi «sì» nel foglio Chiave, colonna «Consenso genitore verificato».

## Metodi

- **Carico sRPE** = RPE × minuti, in UA (Foster et al., 2001). Il punto «•» sopra il 10 vale 11. Una seduta non inserita conta come riposo.
- **RPE**: Borg CR10 con i descrittori originali tradotti in italiano, senza colori né figure.
- **ACWR**: medie mobili esponenziali a 7 e 28 giorni, λ = 2/(N+1) (Williams et al., 2017), come in PalmHR. Sotto le 4 settimane di dati è in grigio. Descrive le variazioni di carico, non prevede gli infortuni (Impellizzeri et al., 2020).
- **Readiness**: solo dal CMJ. Media dei tre salti della settimana contro le ultime 6 dello stesso atleta, in deviazioni standard; 50 = settimana tipica. Stesso metodo di PalmLab, ma con la media al posto del migliore (Claudino et al., 2017).
- **Giorno dalla gara**: MD è la partita. Con la gara di venerdì il mercoledì è MD–2 (C1), con quella di sabato è MD–3 (U19).
- **Infortuni**: aree, tipo, insorgenza, contatto, ricaduta e giorni persi secondo il consenso CIO 2020 (Bahr et al., https://doi.org/10.1136/bjsports-2019-101969) e l'estensione FIFA per il calcio (Waldén et al., 2023, https://doi.org/10.1136/bjsports-2022-106405). I giorni persi vanno dal giorno dopo l'infortunio al giorno prima del rientro completo. Incidenza e burden per 1000 ore, da 100 ore in su.

I dati sono dichiarati dai giocatori: tipo e gravità di un infortunio vanno confermati da un sanitario.

Autore: Davide Palmieri. Caratteri Barlow e Barlow Condensed, SIL Open Font License 1.1 (`OFL-Barlow.txt`).
