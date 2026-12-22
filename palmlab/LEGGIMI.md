# PalmLab

App web per Chrome che sostituisce FightTech per due sensori Queling: l'encoder lineare **VBT01** (`$ENCODE-xxxx`) e il tappeto a infrarossi per i salti **GT01**. Funziona su Android e su computer (Windows, macOS, ChromeOS) con Chrome o Edge. Su iPhone e iPad Web Bluetooth non esiste, quindi lì l'app mostra solo i dati.

Indirizzo: https://futsafe.github.io/FUTSAFE/palmlab/

## Installazione sul telefono

1. Apri il link con Chrome, menu ⋮ → **Installa app**.
2. Al primo collegamento Chrome chiede il permesso «Dispositivi nelle vicinanze» (su Android 11 o precedenti, «Posizione»).
3. Dopo la prima apertura l'app funziona anche senza rete.

Lo schermo resta acceso mentre un sensore è collegato: a schermo spento Chrome chiude il Bluetooth.

## Encoder VBT01

- Accendilo **fuori carica** (in carica non si fa vedere) e chiudi FightTech: il sensore accetta un solo telefono alla volta.
- **Collega encoder**: nel selettore compare come `$ENCODE-…`.
- Le ripetizioni si riconoscono da sole. Atleta, esercizio e carico si scelgono in alto. Cambiarli, oppure fermarsi più di 30 secondi, apre una nuova serie.
- Fase concentrica: di default è il cavo che esce, cioè encoder a terra e bilanciere che sale. Si cambia per esercizio in Altro › Esercizi.

### Cosa calcola

| Grandezza | Come |
|---|---|
| MV | ROM / durata della concentrica |
| MPV | fino a quando l'accelerazione scende sotto −g (Sánchez-Medina et al., 2010) |
| PV, tempo al picco | dalla posizione: derivata, filtro di Hampel, Butterworth a fase zero (10 Hz) |
| Eccentrica, pausa | fase precedente nel verso opposto e sosta in buca |
| Potenza, forza, lavoro | massa del sistema = carico + % del peso corporeo (per esercizio) |
| VL | dalla ripetizione più veloce; avvisi a 20% e 30% (modificabili) |
| Parziale | ROM sotto l'85% della mediana della serie; esclusa da VL e profilo |
| %1RM | equazioni generali di squat completo e panca piana |
| Profilo carico-velocità | retta dei minimi quadrati, banda di previsione al 95%, 1RM alla MVT |

Il canale di velocità del sensore è lisciato e in ritardo di circa 50 ms, e sottostima i picchi: per questo PalmLab ricava la velocità dalla posizione.

## Tappeto GT01

Il protocollo del tappeto non è pubblico, quindi PalmLab lo impara. In **Salti › Tappeto GT01**, dopo il collegamento:

1. fai un salto e scrivi il valore che leggi sul display (altezza in cm o tempo di volo in ms);
2. premi **Registra salto** e ripeti con altezze diverse: al terzo salto PalmLab cerca il formato;
3. controlla che i salti ricalcolati coincidano con il display e premi **Usa questo formato**. Serve una volta sola.

Il riquadro **Collegamento del tappeto** dice cosa succede:

- **Il tappeto non manda dati**: è collegato ma aspetta un comando di avvio. Premi **Cerca il comando di avvio** e fai piccoli saltelli, uno ogni 2 secondi: PalmLab prova i comandi uno alla volta (circa un minuto e mezzo in tutto), si ferma su quello giusto e lo reinvia a ogni collegamento.
- **Arrivano dati dal tappeto**: manca solo il formato, vedi sopra.

Se resta bloccato, lo screenshot di quel riquadro (o **Altro › Bluetooth › Esporta registro**) contiene quello che serve per aggiungere il protocollo esatto. Se il tappeto usa un servizio Bluetooth che PalmLab non conosce, il suo UUID si aggiunge in **Altro › Bluetooth › Registro dei pacchetti**.

Senza tappeto i salti si misurano anche con l'**encoder alla cintura** (altezza dal tempo di volo, profondità del contromovimento, tempo al decollo, mRSI) oppure si inseriscono **a mano**.

Test disponibili: CMJ, SJ, Abalakov, drop jump, salti continui (potenza di Bosco), RJT 10/5. Con il tempo di contatto: RSI, rigidità verticale (Dalleau et al., 2004).

## Carattere Juventus Fans

È il carattere proprietario della Juventus e non è incluso nel sito. In **Altro › Aspetto › Carica carattere** scegli il file `.ttf` o `.otf` che hai sul telefono: resta salvato solo su quel dispositivo e sostituisce Teko in tutta l'app, grafici compresi. Su un computer basta averlo installato.

## Dati

Tutto resta nel browser del dispositivo. In **Altro › Dati**:

- ripetizioni e salti in CSV (separatore `;` e virgola decimale, per Excel in italiano);
- backup completo in JSON e ripristino;
- **Importa da FightTech**: il file `.xlsx` esportato da FightTech (foglio «All»). Le serie già importate non si duplicano.

Cancellare i dati del sito in Chrome cancella anche lo storico: fai un backup ogni tanto.

## Protocollo dell'encoder

| | |
|---|---|
| Servizio | Nordic UART `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| Comandi (1 byte su RX) | `0x20` batteria → `21 00 LL HH` (centesimi di volt), `0x30` avvio, `0x31` arresto |
| Dati (notifiche su TX) | `33 00` + 20 × (posizione int16 LE in mm, velocità int16 LE in mm/s), 100 Hz |

Il protocollo è stato ricavato dalla comunità da un registro Bluetooth dell'app FightTech (progetto open source `danho96/vbt`). PalmLab ha un proprio codice di analisi, provato su una registrazione reale di un sensore `$ENCODE`.

## Licenze

Carattere di serie: Teko, SIL Open Font License 1.1 (vedi `OFL-Teko.txt`).
