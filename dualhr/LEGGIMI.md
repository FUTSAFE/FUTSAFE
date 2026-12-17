# DualHR – web app installabile

Frequenza cardiaca da due fasce Bluetooth in contemporanea (es. Polar + Bryton): valori live, grafici di analisi, tempi in Z1–Z5, TRIMP, HRV e concordanza tra i due sensori. Funziona con Chrome su Android.

Indirizzo pubblicato: https://futsafe.github.io/FUTSAFE/dualhr/

## Installarla sul telefono

Apri il link con **Chrome** → menu **⋮** → **Installa app** (o *Aggiungi a schermata Home*). Si apre con la sua icona e funziona anche offline (il Bluetooth va comunque acceso). Il Bluetooth dal browser funziona solo da un indirizzo `https://` in Chrome: non dall'anteprima dentro altre app né su iPhone/iPad.

## Schede

- **Live**: le due fasce con FC, zona, % FCmax o % FCR, batteria e HRV (RMSSD sugli ultimi 60 s, se la fascia trasmette gli RR). Sessione con avvio, pausa e stop; riepilogo rapido A/B con FC media, massima, TRIMP e tempo in Z4–Z5; grafico della FC con le soglie delle zone (finestra 1′, 5′, 10′, 30′ o tutta la sessione; tocca e trascina per leggere i valori).
- **Grafici**: zone minuto per minuto (fascia A o B), distribuzione della FC a classi di 5 bpm, TRIMP cumulativo, HRV (RR battito per battito oppure RMSSD su 60 s), differenza A − B nel tempo e Bland–Altman. Gli ultimi due compaiono quando le fasce sono sullo stesso atleta.
- **Zone**: tempi e percentuali in Z1–Z5 (più *sotto Z1*), FC media/max/min, dati validi, intensità media, picchi della media su 1′ e 5′, tempo in Z4–Z5, TRIMP di Edwards e di Banister, calorie stimate (Keytel), RMSSD della sessione, concordanza A − B. **Esporta CSV**, **Esporta RR** (per Kubios), **Condividi**, **Copia riepilogo**.
- **Impostazioni**: FCmax, FC a riposo, modello delle zone (% FCmax, Karvonen, soglie in bpm), sesso, peso ed età (facoltativi, per calorie e TRIMP di Banister), un profilo o due atleti, schermo sempre acceso, carattere.

## Schermo intero

Ogni grafico ha il pulsante **⤢**: si apre a schermo intero e ruota in orizzontale. Il pulsante **⤢** nella scheda Sessione apre il **display**: FC delle due fasce a caratteri grandi, zona, media, massima, TRIMP e differenza A − B, da leggere a distanza durante l'allenamento. Si esce con lo stesso pulsante o con il tasto Indietro.

## Carattere

L'app usa **DualHR Condensed**, un carattere condensato simile a Juventus Fans, derivato da Saira Extra Condensed (SIL Open Font License 1.1, testo in `OFL-font.txt`). Juventus Fans è il carattere proprietario di Juventus e non può essere distribuito con l'app pubblicata: se ne hai una copia (TTF, OTF, WOFF o WOFF2) caricala da **Impostazioni › Carattere**. Il file resta solo su quel telefono; **Font incluso** torna al carattere predefinito.

## Uso

1. **Live › Connetti** sul sensore A: Chrome mostra l'elenco delle fasce (inumidisci gli elettrodi e indossala). Ripeti per il sensore B. La volta successiva propone di ricollegare l'ultima fascia.
2. **Avvia sessione**. Pausa e Riprendi escludono il tempo di pausa. Durante la sessione lo schermo resta acceso: tieni Chrome in primo piano.
3. Alla fine, **Stop**: grafici e tempi in zona restano consultabili ed esportabili.

La sessione viene salvata sul telefono ogni 30 secondi: se chiudi la pagina per errore, la ritrovi riaprendola. Se la pagina resta sospesa (schermo spento, altra app in primo piano), quei secondi risultano come dati mancanti e non entrano nei tempi in zona.

## Pubblicarla altrove

La cartella funziona su qualsiasi hosting statico in https, per esempio GitHub Pages (repository pubblico, *Settings › Pages*, branch e cartella con questi file) o Netlify Drop (trascina la cartella su app.netlify.com/drop).

## File

| file | contenuto |
|---|---|
| `index.html` | l'app completa, carattere incluso (funziona anche da sola) |
| `manifest.webmanifest`, `sw.js` | installazione come app e uso offline |
| `icon-*.png` | icone |
| `OFL-font.txt` | licenza del carattere incluso |

CSV a 1 Hz: `tempo_s;data_ora;fc_A_bpm;fc_B_bpm;zona_A;zona_B` (cella vuota = dato assente; zona 0 = sotto Z1). CSV RR: `sensore;data_ora;rr_ms`.

Riferimenti degli indicatori: TRIMP di Edwards (1993) e di Banister (1991); spesa energetica dalla FC secondo Keytel et al. (2005), stima indicativa; RMSSD con esclusione di RR fuori 300–2000 ms e variazioni tra battiti oltre il 20%.
