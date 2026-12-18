# DualHR 1.1 – web app installabile

Frequenza cardiaca da due fasce Bluetooth in contemporanea (es. Polar + Bryton): valori live, tempi in Z1–Z5, curva dei picchi di FC, recuperi dopo i picchi, carico interno (Edwards, Stagno, Banister, sRPE), HRV con DFA α1 e diagramma di Poincaré, stima di glicogeno, grassi e proteine consumati e concordanza tra i due sensori. Funziona con Chrome su Android.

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
- **Grafici**, divisa in sezioni; con due fasce scegli in alto quale analizzare (**A** o **B**):
  - **Intensità**: curva dei picchi di FC, zone minuto per minuto, distribuzione della FC a classi di 5 bpm, recupero della FC dopo i picchi (curve sovrapposte o andamento nella sessione).
  - **Carico**: carico interno cumulativo diviso per zona, con il metodo scelto toccando i riquadri (Edwards, Stagno, Banister), e RPE della sessione per il carico sRPE.
  - **HRV**: intervalli RR battito per battito colorati per zona oppure RMSSD su 60″, DFA α1 nel tempo e in funzione della FC con le soglie HRVT1 e HRVT2, diagramma di Poincaré con SD1 e SD2.
  - **Energia**: substrati energetici.
  - **Confronto** (con due fasce): curve dei picchi, carico cumulativo e distribuzioni di A e B; con le fasce sullo stesso atleta anche differenza A − B nel tempo e Bland–Altman (bolle con area proporzionale al tempo).

  Ogni grafico ha in alto i suoi indicatori principali. Tieni premuto e scorri su un grafico per leggere i valori.
- **Zone**: tempi e percentuali in Z1–Z5 (più *sotto Z1*), FC media/max/min, dati validi, intensità media, picchi della media su 1′ e 5′, tempo in Z4–Z5 e sopra il 90% della FCmax, TRIMP di Edwards, Stagno e Banister, sRPE, calorie stimate (Keytel), grammi di carboidrati (glicogeno), grassi e proteine, RER medio stimato, RMSSD della sessione, recupero medio dopo i picchi, soglie stimate da DFA α1, concordanza A − B. **Esporta CSV**, **Esporta RR** (per Kubios), **Condividi**, **Copia riepilogo**.
- **Impostazioni**: FCmax, FC a riposo, modello delle zone (% FCmax, Karvonen, soglie in bpm), sesso, peso, età e VO2max (per calorie, substrati e TRIMP di Banister), alimentazione (carboidrati e grassi giornalieri, carboidrati nelle 4 h prima e durante), un profilo o due atleti, registrazione a schermo spento, schermo acceso durante la sessione, carattere.

## Substrati energetici (stima)

La scheda **Grafici › Substrati energetici** stima quanti grammi di carboidrati (soprattutto glicogeno), grassi e proteine sono stati ossidati, con l'andamento nel tempo (kcal/min, g/min o totale). Servono peso ed età; VO2max e alimentazione sono facoltativi ma rendono la stima più aderente.

1. Energia dalla FC: equazioni di Keytel et al. (2005), con il VO2max se inserito.
2. Intensità: %FCR = %VO2R (Swain e Leutholtz, 1997); VO2max inserito o stimato da FCmax/FC a riposo (Uth et al., 2004).
3. RER dal modello II di Rothschild et al. (2022, *Sports Medicine*): intensità, durata, sesso, età, VO2max e alimentazione. Il modello vale fino al 75% del VO2max; oltre, la quota di carboidrati sale fino al 100% al VO2max.
4. RER convertito in quote di energia di carboidrati e grassi secondo Gan et al. (2025), coerente con la tabella di Péronnet e Massicotte.
5. Proteine: 5% dell'energia (in letteratura 1–6%). Grammi: 4,1 kcal/g per carboidrati e proteine, 9,4 kcal/g per i grassi.

È una stima, non una misura: il modello spiega circa il 39% della variabilità del RER ed è stato sviluppato su ciclismo a intensità costante.

## Analisi da sport scientist

**Curva dei picchi di FC.** Per ogni durata, da 5″ a tutta la sessione, la media più alta della FC (almeno l'80% di dati validi nella finestra): il profilo dei momenti più impegnativi, come i *most demanding passages* dei dati GPS. Riquadri: picchi su 1′, 5′ e 10′ e tempo sopra il 90% della FCmax.

**Recupero della FC dopo i picchi.** Picchi in Z4–Z5 seguiti da un calo di almeno 8 bpm in 30″ (FC lisciata su 5″); il recupero dura finché la FC non risale di oltre 5 bpm dal minimo, al massimo 2′. HRR30 e HRR60: calo in bpm dopo 30″ e 60″; T30: costante di tempo del calo nei primi 30″ (Imai et al., 1994). La vista *Nella sessione* mostra HRR60 di ogni recupero con la retta di tendenza: un calo nel corso della sessione indica un recupero più lento. Confronta recuperi simili, perché dipendono dall'intensità del picco e da cosa fa l'atleta subito dopo (Buchheit et al., 2007).

**Carico interno.** Edwards (1993): minuti in zona × numero della zona. Stagno et al. (2007), per gli sport di squadra: minuti in cinque fasce di % FCmax (65–71, 72–78, 79–85, 86–92, 93–100) × 1,25 · 1,71 · 2,54 · 3,61 · 5,16. Banister (1991): minuti × frazione di FC di riserva × 0,64 · e^(b·frazione), b = 1,92 uomini, 1,67 donne. sRPE (Foster et al., 2001): RPE CR-10 della sessione × minuti, da raccogliere circa 30′ dopo la fine. Il grafico mostra quanto carico arriva da ogni zona del profilo.

**DFA α1 e soglie.** α1 della *detrended fluctuation analysis* (Peng et al., 1995) sugli intervalli RR: scatole di 4–16 battiti, finestre di 2′ ricalcolate ogni 5″, trend rimosso con *smoothness priors* (λ = 500; Tarvainen et al., 2002). Battiti persi o in più (RR lontano oltre il 20% dalla mediana di 11 battiti) sono corretti per interpolazione; le finestre con più del 5% di artefatti sono escluse, perché già con l'1–3% α1 è distorto (Rogers et al., 2021, *Sensors*). α1 ≈ 0,75 indica la prima soglia (HRVT1; Rogers et al., 2021, *Front Physiol*) e α1 ≈ 0,50 la seconda (HRVT2; Rogers et al., 2021, *J Funct Morphol Kinesiol*): le soglie in bpm vengono dalla retta α1–FC sul tratto di discesa (α1 tra 0,4 e 1,1), solo con una relazione chiaramente negativa (r ≤ −0,6), e valgono in un test incrementale continuo, non in una partita. La vista *Nel tempo* dà anche la distribuzione dell'intensità secondo α1 (sotto HRVT1, tra le soglie, sopra HRVT2). Serve una fascia toracica che trasmetta gli RR (es. Polar H10); il metodo è ancora discusso (es. Cassirame et al., 2025).

**Diagramma di Poincaré.** Coppie di battiti consecutivi senza artefatti, colorate per zona; ellisse con semiassi SD1 (variabilità battito-battito, legata al tono vagale) e SD2 (variabilità più lenta) secondo Brennan et al. (2001). Vista della sessione intera o degli ultimi 5′.

## Schermo intero

Ogni grafico ha il pulsante **⤢**: si apre a schermo intero e ruota in orizzontale, con gli indicatori a sinistra e il grafico a destra. Il pulsante **⤢** nella scheda Sessione apre il **display**: FC delle due fasce a caratteri grandi, zona, media, massima, TRIMP e differenza A − B, da leggere a distanza durante l'allenamento. Si esce con lo stesso pulsante o con il tasto Indietro.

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

Riferimenti degli indicatori: TRIMP di Edwards (1993), Banister (1991) e Stagno et al. (2007); sRPE di Foster et al. (2001); spesa energetica dalla FC secondo Keytel et al. (2005), stima indicativa; RMSSD con esclusione di RR fuori 300–2000 ms e variazioni tra battiti oltre il 20%; recupero della FC secondo Imai et al. (1994); DFA α1 secondo Peng et al. (1995) e Rogers et al. (2021); Poincaré secondo Brennan et al. (2001).
