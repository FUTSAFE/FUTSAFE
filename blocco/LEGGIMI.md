# Blocco degli accessi

PalmHR, PalmLab e PalmRide si usano solo con il codice di accesso e installate. Aperto a tutti resta solo `taurinense/`.

- **Dispositivo nuovo**: il link mostra la richiesta del codice. Senza codice l'app non parte e il browser non la installa. Dopo il codice compare il pulsante per installarla. Il codice si inserisce una volta sola e vale per tutte e tre le app.
- **App già installata prima del blocco**: si apre dalla sua icona come sempre, senza codice, anche fuori rete. Vale solo per quell'app: per aggiungerne un'altra serve il codice.
- **App usata finora dal browser, senza installarla**: chiede il codice una volta, poi continua nel browser con i suoi dati.
- **Taurinense**: i giocatori entrano già con nome e PIN, spesso dal browser, e non vengono fermati.

Il codice lo conosce Davide Palmieri e non è scritto in questo archivio: in `blocco.json` c'è solo la sua impronta (PBKDF2-SHA256, un milione di giri).

## Dopo ogni aggiornamento di un'app

```
python3 blocco/applica.py
```

va eseguito prima di ogni push su `gh-pages`: una pagina ricostruita dai sorgenti non ha il blocco. Non serve conoscere il codice. Lo script si può ripetere, toglie il blocco vecchio e mette quello attuale, in PalmHR aggiorna l'impronta in `version.json` e in PalmLab e PalmRide mette una firma in fondo a `sw.js`, così anche le copie offline già sui dispositivi si rinnovano. Con `--controlla` dice solo se manca qualcosa.

## Cambiare il codice

```
python3 blocco/applica.py --codice
```

chiede il codice nuovo e rinnova le pagine. Chi è già entrato non lo deve reinserire.

## Limiti

È un controllo fatto dalla pagina: ferma chi apre il link, non chi sa programmare e si copia il codice delle app.
