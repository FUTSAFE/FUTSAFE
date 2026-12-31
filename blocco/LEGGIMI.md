# Blocco degli accessi

Le app di questo sito si usano solo da chi ha il link e le ha installate.

- **App installata**: si apre come sempre, anche senza rete.
- **Dispositivo su cui l'app era già in uso** prima del blocco: continua a funzionare, anche nel browser. Si riconosce dai dati salvati o dalla copia offline.
- **Dispositivo nuovo, nel browser**: l'app non parte. Compare la pagina che spiega come installarla.

Con `"modo": "codice"` in `blocco.json` un dispositivo nuovo deve prima inserire un codice, una volta sola per tutte le app. Il codice non è scritto da nessuna parte in questo archivio: c'è solo la sua impronta (PBKDF2-SHA256, 300000 giri). L'invito è il link normale con `#codice=…` in fondo.

`taurinense/` è escluso: i giocatori entrano già con nome e PIN, spesso dal browser.

## Dopo ogni aggiornamento di un'app

```
python3 blocco/applica.py
```

va eseguito prima di ogni push su `gh-pages`: chi ricostruisce una pagina la pubblica senza blocco. Lo script si può ripetere, toglie il blocco vecchio e mette quello attuale, e in PalmHR aggiorna l'impronta in `version.json`. Con `--controlla` dice solo se manca qualcosa.

## Limiti

È un controllo fatto dalla pagina: ferma chi apre il link, non chi sa programmare e si copia il codice. Le pagine di GitHub Pages sono pubbliche per chi conosce l'indirizzo, anche con il repository privato.
