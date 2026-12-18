# DualHR 1.0 – web app installabile

Frequenza cardiaca da due fasce Bluetooth in contemporanea (es. Polar + Bryton): valori live, grafici di analisi, tempi in Z1–Z5, TRIMP, HRV, stima di glicogeno, grassi e proteine consumati e concordanza tra i due sensori. Funziona con Chrome su Android.

Indirizzo pubblicato: https://futsafe.github.io/FUTSAFE/dualhr/

## Installarla sul telefono

Apri il link con **Chrome** → menu **⋮** → **Installa app** (o *Aggiungi a schermata Home*). Si apre con la sua icona e funziona anche offline (il Bluetooth va comunque acceso). Il Bluetooth dal browser funziona solo da un indirizzo `https://` in Chrome: non dall'anteprima dentro altre app né su iPhone/iPad.

## Una o due fasce

Con una sola fascia collegata l'app mostra solo quella: scheda grande con la FC, la zona e una scala delle zone, grafico con la linea colorata per zona, statistiche e grafici solo per quella fascia (niente confronti A − B). Con **+ Collega la seconda fascia** torni alla vista a due fasce.

## Registrazione a schermo spento

Con **Impostazioni › Registra anche a schermo spento** (attiva di serie), durante la sessione l'app riproduce una traccia audio inudibile: Android la tratta come un lettore musicale e non sospende la pagina. Compare la notifica DualHR con la FC aggiornata ogni 5 secondi, da cui puoi anche mettere in pausa e riprendere. I campioni a 1 Hz vengono ricostruiti dalle notifiche delle fasce, quindi anche se Android rallenta i timer i secondi non vanno persi. Quando riaccendi lo schermo l'app dice quanta parte del tempo è stata registrata.

Se Android chiude comunque la pagina, la sessione non va persa: riaprendo DualHR compare come **Interrotta**. Entro 4 ore puoi ricollegare la fascia e toccare **Continua sessione**: i secondi tra la chiusura e la ripresa restano segnati come dati mancanti.

- Per la massima affidabilità: Impostazioni di Android › App › Chrome › Batteria › «Senza restrizioni».
- Se avvii musica, video o una chiamata da un'altra app, Android interrompe la traccia e a schermo spento possono mancare dati. In quel caso tieni lo schermo acceso.

## Schede

- **Live**: le due fasce con FC, zona, % FCmax o % FCR, batteria e HRV (RMSSD sugli ultimi 60 s, se la fascia trasmette gli RR). Sessione con avvio, pausa e stop; riepilogo rapido A/B con FC media, massima, TRIMP e tempo in Z4–Z5; grafico della FC con le soglie delle zone (finestra 1′, 5′, 10′, 30′ o tutta la sessione; tocca e trascina per leggere i valori).
- **Grafici**: zone minuto per minuto (fascia A o B), substrati energetici, distribuzione della FC a classi di 5 bpm, TRIMP cumulativo, HRV (RR battito per battito oppure RMSSD su 60 s), differenza A − B nel tempo e Bland–Altman (bolle con area proporzionale al tempo). Gli ultimi due compaiono quando le fasce sono sullo stesso atleta. Tieni premuto e scorri su un grafico per leggere i valori.
- **Zone**: tempi e percentuali in Z1–Z5 (più *sotto Z1*), FC media/max/min, dati validi, intensità media, picchi della media su 1′ e 5′, tempo in Z4–Z5, TRIMP di Edwards e di Banister, calorie stimate (Keytel), grammi di carboidrati (glicogeno), grassi e proteine, RER medio stimato, RMSSD della sessione, concordanza A − B. **Esporta CSV**, **Esporta RR** (per Kubios), **Condividi**, **Copia riepilogo**.
- **Impostazioni**: FCmax, FC a riposo, modello delle zone (% FCmax, Karvonen, soglie in bpm), sesso, peso, età e VO2max (per calorie, substrati e TRIMP di Banister), alimentazione (carboidrati e grassi giornalieri, carboidrati nelle 4 h prima e durante), un profilo o due atleti, registrazione a schermo spento, schermo acceso durante la sessione, carattere.

## Substrati energetici (stima)

La scheda **Grafici › Substrati energetici** stima quanti grammi di carboidrati (soprattutto glicogeno), grassi e proteine sono stati ossidati, con l'andamento nel tempo (kcal/min, g/min o totale). Servono peso ed età; VO2max e alimentazione sono facoltativi ma rendono la stima più aderente.

1. Energia dalla FC: equazioni di Keytel et al. (2005), con il VO2max se inserito.
2. Intensità: %FCR = %VO2R (Swain e Leutholtz, 1997); VO2max inserito o stimato da FCmax/FC a riposo (Uth et al., 2004).
3. RER dal modello II di Rothschild et al. (2022, *Sports Medicine*): intensità, durata, sesso, età, VO2max e alimentazione. Il modello vale fino al 75% del VO2max; oltre, la quota di carboidrati sale fino al 100% al VO2max.
4. RER convertito in quote di energia di carboidrati e grassi secondo Gan et al. (2025), coerente con la tabella di Péronnet e Massicotte.
5. Proteine: 5% dell'energia (in letteratura 1–6%). Grammi: 4,1 kcal/g per carboidrati e proteine, 9,4 kcal/g per i grassi.

È una stima, non una misura: il modello spiega circa il 39% della variabilità del RER ed è stato sviluppato su ciclismo a intensità costante.

## Schermo intero

Ogni grafico ha il pulsante **⤢**: si apre a schermo intero e ruota in orizzontale. Il pulsante **⤢** nella scheda Sessione apre il **display**: FC delle due fasce a caratteri grandi, zona, media, massima, TRIMP e differenza A − B, da leggere a distanza durante l'allenamento. Si esce con lo stesso pulsante o con il tasto Indietro.

## Carattere

L'app usa **DualHR Condensed**, un carattere condensato simile a Juventus Fans, derivato da Saira Extra Condensed (SIL Open Font License 1.1, testo in `OFL-font.txt`). Juventus Fans è il carattere proprietario di Juventus e non può essere distribuito con l'app pubblicata: se ne hai una copia (TTF, OTF, WOFF o WOFF2) caricala da **Impostazioni › Carattere**. Il file resta solo su quel telefono; **Font incluso** torna al carattere predefinito.

## Uso

1. **Live › Connetti**: Chrome mostra l'elenco delle fasce (inumidisci gli elettrodi e indossala). Per la seconda fascia tocca **+ Collega la seconda fascia**. La volta successiva l'app propone di ricollegare l'ultima fascia usata.
2. **Avvia sessione**. Pausa e Riprendi escludono il tempo di pausa. Puoi spegnere lo schermo con il tasto di accensione: la registrazione continua (vedi *Registrazione a schermo spento*).
3. Alla fine, **Stop**: grafici e tempi in zona restano consultabili ed esportabili.

La sessione viene salvata sul telefono ogni 30 secondi: se chiudi la pagina per errore, la ritrovi riaprendola e puoi continuarla. I secondi senza dato (fascia scollegata, senza contatto o app sospesa) risultano come dati mancanti e non entrano nei tempi in zona.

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
