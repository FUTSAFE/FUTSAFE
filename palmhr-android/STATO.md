# PalmHR per Android: a che punto è (in pausa dal 22/12/2026)

Nulla è stato pubblicato: l'app esiste solo come codice in questo ramo. La pagina inclusa in `app/src/main/assets/www/` è la 1.7.0; alla ripresa va sostituita con quella pubblicata in `palmhr/` sul ramo `gh-pages` (`index.html` e `version.json`).

Prove superate su telefono emulato con una Polar H10 virtuale (Android 14 e 16) e con la demo (Android 9 e 11): permessi, ricerca, collegamento, batteria, registrazione ad app chiusa e a schermo spento, fascia persa e ricollegata, ECG, esportazione CSV, aggiornamento dell'interfaccia.

Da fare alla ripresa:

1. **Pulsante della notifica.** Su Android 16, con l'app chiusa, circa un tocco su 20 su Pausa/Riprendi va perso: ogni aggiornamento della notifica ricrea il pulsante. Rimedio previsto: tempo mostrato dal cronometro di sistema (`setUsesChronometer`), FC aggiornata ogni 5 s e nessun aggiornamento a schermo spento. Prova: `PART=pulsanti` in `ci/e2e.py`.
2. Ripetere la prova completa: il primo schermo intero mostra un avviso di Android che trattiene il tasto Indietro finché non si tocca «Ho capito» (la prova ora lo gestisce).
3. Firma con una chiave da tenere fuori dal repository, controllo con `apksigner`, pubblicazione.
