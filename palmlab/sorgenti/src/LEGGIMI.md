# PalmLab

App web per Chrome che sostituisce FightTech per due sensori Queling: l'encoder lineare **VBT01** (`$ENCODE-xxxx`) e le barre a infrarossi per i salti **GT01**. Funziona su Android e su computer (Windows, macOS, ChromeOS) con Chrome o Edge. Su iPhone e iPad Web Bluetooth non esiste, quindi lì l'app mostra solo i dati.

Indirizzo: https://futsafe.github.io/FUTSAFE/palmlab/

## Installazione sul telefono

1. Apri il link con Chrome, menu ⋮ → **Installa app**.
2. Al primo collegamento Chrome chiede il permesso «Dispositivi nelle vicinanze» (su Android 11 o precedenti, «Posizione»).
3. Dopo la prima apertura l'app parte sempre dalla copia sul telefono, quindi subito e anche senza rete. Quando esce una versione nuova si aggiorna da sola all'apertura; se la stai usando compare **Aggiorna** e decidi tu quando.

Lo schermo resta acceso mentre un sensore è collegato: a schermo spento Chrome chiude il Bluetooth. Il tasto **Indietro** chiude il dettaglio o torna a Live; con un sensore collegato chiede conferma prima di uscire.

### Grandezza

Sul telefono PalmLab parte ingrandita al 120%, con il numero largo quanto lo schermo. In **Altro › Aspetto › Grandezza sul telefono** si sceglie 100%, 120% o 140%. È un ingrandimento vero: cresce tutto in proporzione e niente esce di lato.

Con il telefono di traverso il numero viene per primo e riempie lo schermo; atleta, esercizio e carico si trovano scorrendo appena più giù.

Chrome ricorda lo zoom e la modalità «Sito desktop» per tutto l'indirizzo, quindi anche per le altre app FUTSAFE. Se la pagina ne esce rimpicciolita PalmLab lo compensa da sola, e nello stesso punto c'è scritto che cosa sta succedendo.

### Guardare senza cambiare quello che si registra

Con un sensore collegato, o una seduta aperta, puoi aprire Readiness, Profilo e Storico e scegliere un altro atleta, un altro esercizio o un altro test: le ripetizioni e i salti che arrivano intanto restano di chi si sta misurando. Rientrando in Live o in Salti ritrovi le scelte di prima.

## Encoder VBT01

- Accendilo **fuori carica** (in carica non si fa vedere) e chiudi FightTech: il sensore accetta un solo telefono alla volta.
- **Collega encoder**: nel selettore compare come `$ENCODE-…`. Finché la pagina resta aperta, dopo uno scollegamento basta **Ricollega**, senza ripassare dalla lista.
- Le ripetizioni si riconoscono da sole. Atleta, esercizio, carico e ripetizioni previste si scelgono in alto.
- La serie comincia con **Inizia serie**, al segnale: vedi qui sotto. Se non lo tocchi mai, le serie si aprono da sole: cambiare atleta, esercizio o carico, oppure fermarsi più di 30 secondi, ne comincia una nuova.
- Fase concentrica: di default è il cavo che esce, cioè encoder a terra e bilanciere che sale. Si cambia per esercizio in Altro › Esercizi.
- Carico o esercizio sbagliato? In **Serie di questa sessione** tocca **modifica**: si correggono, o si elimina la serie, senza chiudere la seduta. In **Dati**, sotto il grafico della serie, **escludi** toglie una ripetizione dai calcoli.
- La voce dice la velocità («zero virgola 47»); in Altro › Avvisi e voce c'è anche la versione breve, in cm/s («47»), utile quando le ripetizioni sono veloci.

L'avviso arriva circa 0,2 s dopo la fine della spinta (misurato con il flusso simulato; il sensore spedisce i dati ogni 0,2 s, quindi varia tra 0,17 e 0,4 s).

Se tra due pacchetti del sensore ne manca uno, la ripetizione che lo contiene avrebbe un tempo sbagliato: PalmLab la riconosce dal salto della posizione, la segna **dati persi** e la tiene fuori dai calcoli.

### Serie con segnale di inizio e fine

1. Scrivi le **Ripetizioni** previste (− e +, oppure il numero). Ogni esercizio ricorda le sue; senza numero la serie è libera.
2. Tocca **Inizia serie 1**: parte il suono d'inizio, di serie un fischio. **Ripeti il fischio** serve se la partenza è da rifare.
3. All'ultima ripetizione prevista arriva il suono di fine, di serie il **triplice fischio**, con la vibrazione; la voce dice la velocità subito dopo.
4. La registrazione continua: le ripetizioni in più restano nella stessa serie, senza altri segnali, finché non tocchi **Inizia serie 2**. Nessuna pausa la chiude, quindi vale anche per serie con soste in mezzo (cluster, rest-pause). Solo un carico, un esercizio o un atleta diverso aprono comunque una serie nuova.

Se dopo più di 30 secondi arriva una ripetizione a serie finita, PalmLab la aggiunge a quella serie e te lo dice: di solito ci si è dimenticati di toccare «Inizia serie». Si rimedia nello **Storico**, con **Dividi o unisci**.

Contano le ripetizioni complete. Il bilanciere staccato dal rack, o rimesso a posto, e le parziali no (salvo includerle in Altro › Riconoscimento delle ripetizioni).

**Recupero.** Il tempo parte dall'ultima ripetizione fatta e riparte a ogni ripetizione in più. A serie finita è nella striscia; dopo pochi secondi prende il posto del numero grande, in azzurro, e la velocità dell'ultima ripetizione passa nella striscia. Con più atleti ognuno ha il suo. Quello che resta scritto, in **Serie di questa sessione**, nello Storico e nel CSV, va dall'ultima ripetizione di una serie all'inizio della prima della serie dopo, eccentrica compresa. Le sedute importate da FightTech non hanno l'ora delle ripetizioni, quindi lì manca.

**I suoni** si scelgono, e si ascoltano, in **Altro › Suoni di inizio e fine serie**:

- **Calcio**: un fischio all'inizio, triplice fischio alla fine.
- **Boxe**: «It's time!» all'inizio, tre rintocchi di campana alla fine.
- **Palestra**: «Lightweight, baby!» all'inizio, «Yeah, buddy!» alla fine.
- **Spenti**: nessun suono all'inizio; alla fine restano il segnale acustico, la vibrazione e la voce, se accesi in Altro › Avvisi e voce.
- **Carica audio**: un audio tuo prende il posto del suono d'inizio, o di quello di fine, nella scelta aperta; le altre restano come sono. Va bene un file audio, una nota vocale o un video, lungo al massimo 4 minuti. Se ne sentono i primi 8 secondi, e si spegne da solo se arriva la ripetizione dopo. Alla fine della serie la voce dice la velocità quando l'audio è finito. Resta solo su quel dispositivo: non finisce nel sito né nel backup.

Fischietto e campana sono calcolati dall'app. Le voci sono sintetiche e generiche: non sono registrazioni e non imitano nessuno. Funziona tutto anche senza rete.

### Chiusura automatica della serie

In **Live** tocca **Chiusura automatica** e scegli il limite:

- **Sotto una velocità** (MV o MPV, secondo Altro › Avvisi e voce): vale solo per l'esercizio scelto, perché ogni esercizio ha la sua. Si trova anche in Altro › Esercizi.
- **VL oltre lo stop** (30%, modificabile): vale per tutti gli esercizi e si adatta da sola al carico.
- **Chiudi dopo** una ripetizione oltre il limite, oppure due di fila, per non fermarsi su una sola ripetizione riuscita male.

Quando il limite è superato, anche prima delle ripetizioni previste, PalmLab avvisa con il segnale di fine serie, la vibrazione e la voce («0,47, serie chiusa»), mostra la fascia **Serie chiusa** e conta il recupero. Poi:

- le ripetizioni che fai ancora restano nella stessa serie, segnate come «extra»: contano nella VL perché le hai fatte davvero;
- il bilanciere che torna sul rack non viene contato;
- la serie dopo comincia quando tocchi **Inizia serie**. In quelle partite da sole bastano 10 secondi di pausa o un cambio di carico.

Le ripetizioni parziali non chiudono la serie (salvo includerle in Altro › Riconoscimento delle ripetizioni), e nemmeno il distacco dal rack. Per questo alla prima serie in assoluto di un esercizio, quando la ROM abituale non è ancora nota, la chiusura parte dalla seconda ripetizione.

Il limite in m/s non cambia con il carico: se già la prima ripetizione è più lenta, la serie si chiude subito e PalmLab lo segnala. Il motivo della chiusura resta nello Storico e nel CSV.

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
| Profilo carico-velocità | retta dei minimi quadrati, banda di previsione al 95% |
| 1RM e %1RM | vedi sotto |

Il canale di velocità del sensore è lisciato e in ritardo di circa 50 ms, e sottostima i picchi: per questo PalmLab ricava la velocità dalla posizione.

### 1RM stimato

Compare in **Live** dalla prima serie, e poi in **Profilo**, **Storico**, nel dettaglio di ogni seduta e nel CSV. PalmLab usa il metodo più individuale tra quelli possibili e mostra gli altri a confronto, con il loro errore standard:

| Metodo | Quando | Come |
|---|---|---|
| Profilo di oggi | almeno due carichi, abbastanza distanti | retta carico-velocità della seduta, letta alla velocità dell'1RM (MVT) |
| Tua pendenza | un carico oggi, più carichi nei 90 giorni prima | la tua pendenza abituale fatta passare per il carico di oggi |
| Equazione generale | un carico solo, senza storico | squat completo, panca, stacco da terra, stacco trap bar |
| Ripetizioni e RPE | se scegli l'RPE della serie | tabella ripetizioni–%1RM su ripetizioni eseguite + di riserva (RPE 8 = 2 di riserva) |
| Calo nella serie | almeno 3 ripetizioni con un calo di velocità del 10% | ripetizioni fino al cedimento, poi la stessa tabella: vedi sotto |

- La retta si usa solo se non va prolungata troppo: al massimo quanto è lungo il tratto misurato (il 70% con due soli carichi).
- L'errore standard unisce la dispersione dei punti e la variabilità della velocità all'1RM tra le persone (0,03 m/s); per le equazioni è quello pubblicato.
- Le stime valgono se ogni ripetizione è spinta alla massima velocità. In media superano il massimale vero del 3,7%, con un errore standard del 9,8% (Greig et al., 2023): vanno bene per seguire l'andamento, non sostituiscono un test diretto.
- In **Profilo** l'1RM è scritto con il suo errore standard, e nel grafico l'ultima seduta risalta sulle altre. Il carico di massima potenza è segnalato quando cade fuori dai carichi provati: lì è solo il prolungamento della retta.
- La MVT si cambia per esercizio in **Altro › Esercizi**: se conosci la velocità del tuo 1RM, scrivila lì. Con la MVT vuota e nessuna equazione l'1RM è disattivato.

| Esercizio | Equazione (%1RM) | Errore | MVT |
|---|---|---|---|
| Squat completo | −12,87·MV² − 46,31·MV + 116,3; −5,961·MPV² − 50,71·MPV + 117,0 | 4,3; 4,0 | 0,30 |
| Panca piana | 8,4326·MPV² − 73,501·MPV + 112,33 | – | 0,17 |
| Stacco da terra | −80,188·MV + 124,929; −71,681·MPV + 121,118 | 5,6; 5,6 | 0,33 |
| Stacco trap bar (maniglie alte) | −68,648·MPV + 118,79 | 4,4 | 0,25 |

### RM dalle ripetizioni fatte

Prima di tutto contano le ripetizioni. Chi chiude 10 ripetizioni con 115 kg ha un 10RM di almeno 115 kg, quindi un 8RM più alto: nessuna stima può dire il contrario.

1. **Ripetizioni fatte + di riserva.** Le ripetizioni di riserva vengono dall'RPE, se lo segni, o dal calo di velocità nella serie; vince la stima con l'errore più piccolo.
2. **Velocità del primo tentativo** (profilo o equazione): solo quando mancano RPE e un calo leggibile. Nei grafici resta come confronto.
3. **Minimo garantito.** Ogni valore viene alzato, se serve, a quanto dimostrano le ripetizioni già fatte: kRM non sta mai sotto un carico fatto per almeno k ripetizioni, e la serie migliore (fino a 15 ripetizioni) si conta come se fosse finita a esaurimento. Se non c'è altro, i carichi compaiono come valori minimi.

Contano anche le serie fatte da stanchi; non contano le ripetizioni escluse e quelle parziali.

### Un RM per ogni ROM

Ogni stima usa solo serie con ROM simile: mediana delle ripetizioni valide entro ± 25 mm. Nello squat 50 mm di corsa in meno valgono in media un 1RM più alto del 10% circa (Martínez-Cava et al., 2019), quindi serie a profondità diverse non si possono mescolare. In **Profilo** si parte dalla ROM **Abituale**, quella attorno a cui hai più serie; accanto ci sono le altre. **RM per ROM** mette in tabella e in grafico 1RM, 4RM, 6RM, 8RM e 10RM a 600, 500, 400, 300 mm e così via, e, toccandole, a quelle in mezzo. Scegli tu quali ROM e quali RM (da 1 a 12) vedere e in che forma: una linea per RM, una linea per ROM o barre. In **Altre ROM e fonti** aggiungi una ROM qualsiasi, per esempio 350 mm. La scelta resta salvata. «500 mm» comprende le serie da 475 a 524 mm; con il passo di 100 mm, in **Altre ROM e fonti**, da 450 a 549. In **Live** vale la ROM della serie in corso ± 25 mm; in **Storico** quella principale della seduta.

A una ROM senza serie utili il valore è segnato «stima» (punto vuoto, riga tratteggiata). Tra due ROM provate si interpola sui tuoi valori; fuori si parte dalla ROM più vicina e si usa il rapporto medio tra gli 1RM degli studi:

| Esercizio | 1RM medio (corsa) | Fonte |
|---|---|---|
| Squat | 87,3 kg (639 mm), 94,3 (540), 131,4 (364) | Martínez-Cava et al., 2019, doi 10.1080/02640414.2018.1544187 |
| Panca | 77,8 kg (433 mm), 90,9 (296), 111,8 (148) | Martínez-Cava et al., 2019, J Sports Sci Med 18:645–652 |
| Stacco | 191,7 kg da terra, 226,0 da 2,5 cm sopra la rotula | Gillingham et al., 2023, doi 10.1519/JSC.0000000000004342 |

Per lo squat sotto i 364 mm si prosegue con la stessa pendenza, senza dati che la confermino. Lo studio sullo stacco non riporta le corse: i circa 300 mm di differenza sono un'approssimazione. Sono medie di gruppo, quindi valori indicativi: una o due serie a quella ROM li sostituiscono. Per gli altri esercizi si stimano solo le ROM comprese tra due provate.

 La MVT resta quella dell'esercizio: a corsa molto ridotta la velocità di cedimento può essere diversa, quindi lì l'RPE è più affidabile.

### 1RM, 4RM, 6RM, 8RM e 10RM dal calo di velocità

PalmLab legge quanto cala la velocità **concentrica** da una ripetizione all'altra, la prolunga fino al cedimento e ne ricava i carichi per 1, 4, 6, 8 e 10 ripetizioni massime. L'eccentrica non entra nel conto.

- **Live**: velocità ripetizione per ripetizione con la curva fino al cedimento, carichi in chili con il loro intervallo, tabella (c'è anche il 3RM). Accanto al riepilogo della serie, le ripetizioni residue.
- **Profilo**: gli stessi carichi come media delle sedute del periodo, e l'andamento nel tempo dei cinque valori, esportabile in CSV. **Tutti** mostra le cinque linee; toccando un RM si vedono le singole sedute e quanto se ne scostano di solito. La linea è una retta locale robusta (Cleveland, 1979): una seduta fuori scala quasi non la sposta.
- **Storico**: curva e carichi di ogni serie, nel dettaglio della seduta.
- La linea tratteggiata è la stima dal profilo carico-velocità (o dall'equazione): se le due vanno d'accordo il numero è più solido. Finché il calo non basta, i carichi vengono da lì.

Come si calcola:

1. Dalla ripetizione più veloce in poi la velocità segue v(i) = v_max − (v_max − v_ced) · (i / N)^p: scende piano all'inizio e più in fretta verso la fine. v_ced è la velocità di cedimento, cioè la MVT dell'esercizio; N è la ripetizione del cedimento.
2. p viene dagli studi con serie portate a cedimento: circa 1,6 nello squat al 70–90% 1RM (Jukic et al. 2023), 1,5–2,0 nella panca negli uomini (Rodiles-Guerrero et al. 2026; Pérez-Castilla et al. 2021), 1,0–1,2 nella panca nelle donne (Bachero-Mena et al. 2025). Si parte da 1,55 (due persone su tre tra 1,1 e 2,3), e p, v_ced (± 0,04 m/s) e N si adattano insieme alle velocità della serie.
3. Se il cedimento è alla 9ª, quel carico è il 9RM. Gli altri carichi vengono dalle ripetizioni medie a ogni percentuale (Nuzzo et al. 2024: 269 studi, 7289 persone):

| | 10RM | 8RM | 6RM | 4RM | 3RM |
|---|---|---|---|---|---|
| Esercizi in genere, % 1RM (± 1 DS tra persone) | 79 (74–84) | 83 (78–87) | 87 (82–92) | 93 (87–96) | 95 (90–97) |
| Panca piana, % 1RM (± 1 DS tra persone) | 78 (73–81) | 81 (77–85) | 85 (82–89) | 90 (86–94) | 93 (89–96) |

Limiti:

- Servono almeno 3 ripetizioni spinte alla massima velocità e un calo del 10%. In serie simulate l'1RM è incerto di circa il 13% con un calo del 10%, del 10% con il 20%, del 5–9% vicino al cedimento. Vicino al numero di ripetizioni della serie l'intervallo è più stretto.
- Nello squat libero gli autori dello studio più grande (Jukic et al. 2023) sconsigliano di dosare la singola serie con la perdita di velocità, perché l'errore supera il 10%: guarda l'intervallo e l'andamento, non il singolo numero.
- In ogni seduta conta la prima serie a ciascun carico: le altre risentono della fatica e darebbero carichi troppo bassi.
- La forma del calo è misurata in squat e panca; negli altri esercizi è la stessa, con meno garanzie. Nella trap bar il metodo non è affidabile (Chen et al. 2026) ed è spento: i carichi vengono dal profilo.
- Le percentuali valgono per una serie sola a esaurimento: per più serie parti dal valore basso.

Fonti: Nuzzo et al. 2024 (doi 10.1007/s40279-023-01937-7); Sánchez-Medina et al. 2017 (doi 10.1055/s-0043-102933); González-Badillo e Sánchez-Medina 2010; Benavides-Ubric et al. 2020 (J Sports Sci Med 19:452–459); Gantois et al. 2023 (doi 10.5114/biolsport.2023.112966); MVT della trap bar da Janicijevic et al. 2024 (doi 10.1055/a-2330-3001); Çetin et al. 2022 (doi 10.7717/peerj.13013); Greig et al. 2023 (doi 10.1007/s40279-023-01854-9). Calo di velocità: Jukic et al. 2023 (doi 10.1007/s00421-023-05155-x); Rodiles-Guerrero et al. 2026 (doi 10.5114/jhk/214212); Pérez-Castilla et al. 2021 (doi 10.3390/ijerph18031057); Bachero-Mena et al. 2025 (doi 10.5114/jhk/190387); Chen et al. 2026 (doi 10.1519/JSC.0000000000005549).

### Storico

- **Velocità migliore** al carico più usato e **1RM stimato**: solo serie con la stessa ROM.
- **ROM mediana per seduta**: un punto per seduta e la fascia della corsa abituale. Quelle a un'altra profondità sono in grigio.
- **Elenco delle sessioni**: a destra il carico più alto dell'esercizio scelto con la sua velocità migliore; nei salti il migliore e la media del test scelto (l'RSI, se c'è il contatto).
- **Dettaglio di una seduta**: nella tabella delle serie c'è il recupero prima di ognuna; sotto, le ripetizioni previste, con «extra» accanto a quelle in più.
- **Classifica atleti**, se ce n'è più di uno: ultimi 90 giorni per tutti. Nelle trazioni il rapporto comprende il peso del corpo.

### Correggere serie e ripetizioni

In **Storico** apri la seduta: c'è **modifica** accanto a ogni serie della tabella e, sotto i numeri delle serie, **Modifica serie** e **Aggiungi serie**.

| Errore | Correzione |
|---|---|
| Ripetizione contata per errore, per esempio il bilanciere tolto dal rack | Toccala: esce dalla serie e le altre si rinumerano. Un altro tocco la rimette |
| Ripetizione che l'encoder non ha visto | **+**, in fondo o all'inizio della serie. La velocità è facoltativa |
| Due serie contate come una | **Dividi o unisci › Dividi**, dalla ripetizione con cui comincia la seconda |
| Una serie contata come due | **Dividi o unisci › Unisci alla serie** precedente |
| Serie di troppo, o mancante | **Elimina**, o **Aggiungi serie** nel punto giusto |
| Carico, esercizio o atleta sbagliato | Nello stesso foglio |

- VL, 1RM, carichi da 4RM a 10RM, profilo, volume e Readiness si ricalcolano subito.
- Una ripetizione aggiunta senza velocità conta nel numero, nel volume e nella posizione delle altre (serve alla stima dal calo), non in velocità, potenza, VL e profilo. Nella tabella e nel CSV è segnata «a mano». Se quella che manca è la prima, la serie non entra nella Readiness.
- Alla prima correzione PalmLab mette da parte la seduta com'era registrata, curve comprese: **Ripristina com'era registrata** annulla tutte le correzioni. Il backup contiene tutte e due le versioni. Solo eliminare l'unica serie di una seduta non si può annullare, perché cancella la seduta.
- **Escludi**, nella tabella delle ripetizioni, è diverso: la ripetizione resta nel numero e nel volume ma esce dai calcoli.

## Barre GT01

In **Salti › Barre GT01** premi **Collega barre** e scegli **VBTJUMP** seguito dal numero delle tue barre: è il ricevitore lungo con il display, l'unico da collegare. Chiudi FightTech prima di iniziare: le barre accettano un solo collegamento. Se si scollega basta **Ricollega**.

Il GT01 è fatto di due barre: un emettitore corto e un ricevitore lungo, con il display. Il contatto comincia quando i piedi interrompono i raggi e finisce allo stacco. Tieni tutti e due i piedi tra le barre, allo stacco e all'atterraggio: se atterri fuori dai raggi il salto non si può misurare, e PalmLab te lo dice. Metti la barra corta di fronte alla metà di quella lunga e stai vicino a quella lunga, dove lo spazio coperto è più ampio.

Il risultato compare quando atterri, senza niente da impostare. A ogni salto le barre mandano due pacchetti: `11` allo stacco, con il contatto, e `10` all'atterraggio, con il volo e lo stesso contatto, in millisecondi. Se l'altezza è diversa da quella del display tocca **Altezza diversa dal display?** e scrivi quella giusta: il volo non cambia, PalmLab adatta i centimetri da sommare.

In CMJ, SJ e Abalakov un'altezza di volo sotto il 60% o sopra il 160% della tua mediana (con almeno sei salti in archivio) entra come esclusa: di solito è chi entra o esce dalle barre. Se era un salto vero tocca **includi** nell'elenco.

**Escludi i salti di oggi**, in Salti e in Readiness, toglie dai calcoli tutti quelli della giornata, per esempio dopo una prova dell'attrezzatura. Restano in archivio e si rimettono con lo stesso pulsante; quelli che fai dopo contano normalmente.

### Altezza di salto e altezza di volo

- **Altezza di salto**, quella che PalmLab mostra: dalla posizione in piedi all'apice. È l'altezza di volo più la salita sulle punte.
- **Altezza di volo**: dal distacco all'apice, h = g·t²/8. È l'unica che le barre misurano; compare in piccolo accanto al salto e nel CSV.

La salita sulle punte non si misura con le barre: FightTech somma 6 cm fissi e PalmLab fa lo stesso, quindi i numeri coincidono. È una stima uguale per tutti: con metodi che misurano il centro di massa la differenza è in genere più grande, circa 10–12 cm. Tra le sedute dello stesso atleta non cambia nulla; per confrontare atleti misurati con strumenti diversi guarda il volo.

Si cambia in **Altro › Salti e readiness**: PalmLab ricalcola tutto lo storico, così l'andamento non fa scalini. Con 0 resta solo il volo. RSI e mRSI usano sempre il volo; la potenza di Sayers l'altezza di salto, come nello studio originale. La Readiness non dipende dalla compensazione.

- Il contatto e l'RSI compaiono in drop jump, depth jump, salti continui e RJT 10/5. In CMJ, SJ e Abalakov il contatto è il tempo passato fermi tra le barre prima di saltare, quindi non si usa.
- Un volo oltre 1,5 s non conta come salto: è chi esce dalle barre e rientra.

### Se è collegato ma non arriva niente

Il riquadro **Collegamento delle barre** conta i dati ricevuti (quando i salti arrivano scende in fondo alla pagina). Procedi in quest'ordine:

1. Chiudi FightTech, spegni e riaccendi le barre e ricollegale.
2. **Cerca il comando di avvio** e fai piccoli saltelli, uno ogni 2 secondi: PalmLab prova 45 comandi uno alla volta (circa un minuto e mezzo), si ferma su quello giusto e lo reinvia a ogni collegamento. Se non basta, **Ricerca estesa** ne prova altri 48 con un parametro.
3. **Leggi una registrazione di FightTech**. È la strada sicura: Android registra il traffico Bluetooth mentre usi FightTech e dal file PalmLab ricava il ricevitore, il canale e i comandi esatti.
   - Impostazioni › Informazioni sul telefono: tocca 7 volte **Numero build**.
   - In **Opzioni sviluppatore** attiva il log **HCI Bluetooth** (completo, non filtrato), poi spegni e riaccendi il Bluetooth.
   - Apri FightTech, collega le barre, fai tre salti e chiudi FightTech.
   - In **Opzioni sviluppatore** crea una **segnalazione di bug** e salva lo `.zip` sul telefono.
   - In PalmLab scegli il file e premi **Fai come FightTech**, poi ricollega le barre.

Il file si legge solo sul telefono. Lo `.zip` contiene dati privati, non mandarlo a nessuno: se serve aiuto, **Salva il traffico** crea un testo con i soli messaggi delle barre. Alla fine disattiva il log HCI.

Se i dati hanno un altro formato, per esempio con un modello diverso, PalmLab lo impara: fai un salto, scrivi il valore del display, premi **Registra salto** e ripeti con altezze diverse. Al terzo salto trova il formato; controlla i valori e premi **Usa questo formato**.

Anche lo screenshot del riquadro, o **Altro › Bluetooth › Esporta registro**, contiene quello che serve per aggiungere il protocollo esatto. Se le barre usano un servizio Bluetooth che PalmLab non conosce, il suo UUID si aggiunge in **Altro › Bluetooth › Registro dei pacchetti**.

### Senza barre

Senza barre i salti si misurano anche con l'**encoder alla cintura** (altezza dal tempo di volo, profondità del contromovimento, tempo al decollo, mRSI) oppure si inseriscono **a mano**.

Test disponibili: CMJ, SJ, Abalakov, drop jump, depth jump, salti continui (potenza di Bosco), RJT 10/5. Con il tempo di contatto: RSI e, tranne nel depth jump, rigidità verticale (Dalleau et al., 2004).

### Drop jump e depth jump

Tutti e due partono da un rialzo, di cui scrivi l'altezza in **Rialzo**. Cambia lo scopo:

| | Drop jump | Depth jump |
|---|---|---|
| Consegna | contatto più breve possibile | più in alto possibile |
| Contatto | breve, poco piegamento | più lungo, piegamento ampio |
| Rialzo migliore | quello con l'RSI più alto | quello da cui salti più in alto |
| Confronto | RSI per rialzo | altezza per rialzo, contro il CMJ dello stesso periodo |

La rigidità non si calcola nel depth jump: il modello massa-molla vale per i rimbalzi.

### Grafici dei salti

In **Salti**, prima di saltare, e in **Storico › Salti**. Se non c'è ancora niente la pagina permette di importare subito il file di FightTech.

- **Nel tempo:** tutti i salti (punti piccoli), il migliore di ogni seduta (grandi), andamento robusto e fascia dell'errore tipico. Sotto, in parole, se l'ultima seduta è cambiata davvero.
- **Dove sta l'ultima seduta:** quante sedute a ogni altezza, con l'ultima in azzurro.
- **CMJ e SJ**, **vantaggio del CMJ sullo SJ**, **Depth jump e CMJ**.
- **Ultima seduta** salto per salto; con il contatto anche altezza e contatto con le linee di pari RSI, RSI, contatto e rigidità; con carichi diversi altezza e carico; per rialzo RSI (drop jump) o altezza contro il CMJ (depth jump).

### Che cosa è un cambiamento reale

| Grandezza | Come |
|---|---|
| Errore tipico | deviazione standard delle differenze tra sedute vicine / √2 (Hopkins, 2000, doi 10.2165/00007256-200030010-00001). Non contano quelle a cavallo di una pausa oltre sei settimane |
| Differenza minima reale | t · √2 · errore tipico, al 95% (Weir, 2005, doi 10.1519/15184.1) |
| Ultima seduta | differenza dalla media delle 6 prima, con intervallo al 95%: «reale» se non comprende lo zero |
| Adesso e prima (Profilo) | ultimi 30 giorni contro i 90 prima, stessa ROM: pendenza comune, una velocità per seduta, t di Student. L'unità è la seduta, non il singolo punto |
| Salti e squat (Readiness) | correlazione tra gli scarti della stessa giornata, intervallo di Fisher; da otto giornate in su |

Servono almeno sei sedute vicine nel tempo. Controllando tante sedute, una su venti risulta «reale» per caso: conta di più se si ripete.

Il vantaggio del CMJ sullo SJ non misura l'energia elastica: dipende soprattutto da quanto il contromovimento mette in tensione i muscoli prima della spinta (Van Hooren e Zolotarjova, 2017, doi 10.1519/JSC.0000000000001913), ed è poco utile per prevedere la prestazione (Kozinc et al., 2021, doi 10.3390/ijerph182211754). La potenza stimata dal salto non ha un grafico: a peso costante è la stessa curva dell'altezza.

## Readiness

La sezione **Readiness** confronta i test di oggi con lo storico dell'atleta: miglior CMJ, miglior SJ e prima ripetizione di squat. **Ne basta uno**, con almeno una seduta precedente confrontabile negli ultimi 90 giorni; l'indice unisce quelli che ci sono e PalmLab scrive quali. Con tutti e tre nello stesso giorno è più solido; con uno solo è fragile. Lo stacco non conta.

Con poche sedute alle spalle lo scarto è meno preciso, quindi pesa meno. Se oggi hai usato carichi lontani da quelli in storico il confronto si fa lo stesso (fino a circa il doppio), con un margine d'errore che cresce con la distanza. Finché non c'è niente da confrontare la sezione dice a che punto sei, e **Vedi un esempio** mostra come sarà con dati simulati. Le sedute importate da FightTech valgono finché non ce ne sono almeno tre fatte con PalmLab.

### Che cosa legge

- **CMJ e SJ:** il salto migliore della giornata. Fai sempre lo stesso numero di salti: con più tentativi il migliore tende a salire. Contano i salti senza carico e non esclusi, nella prima mezz'ora: quelli rifatti dopo l'allenamento ne misurano la fatica. Barre ed encoder si confrontano ognuno con se stesso.
- **Squat:** velocità della prima ripetizione valida a ogni carico mentre sali. Le serie dopo non contano, perché risentono della fatica della seduta. Vale per tutti gli esercizi con «squat» nel nome (se in un giorno ce ne sono due, conta quello con più storico); squat jump e split squat restano fuori.

La velocità si confronta con le sedute passate agli stessi carichi di oggi e con ROM simile (± 25 mm): a parità di carico, scendere 50 mm in meno vale circa 0,12 m/s in più. Se non ce ne sono si usa la ROM più vicina, fino a 100 mm, con un margine d'errore più largo. Se un carico manca, si ricava dai carichi vicini della stessa seduta oppure dalla pendenza carico-velocità dell'atleta, al massimo il 20% (o 10 kg) più in là.

### Come si calcola

1. **Solito:** media delle ultime 6 sedute. Le giornate oltre 2,5 deviazioni standard non la spostano.
2. **Variabilità abituale:** quanto cambia di norma il valore da una seduta all'altra (deviazione standard). Si stima dalle ultime 20 sedute; finché lo storico è corto pesano anche gli studi, come se fossero 4 sedute: 3,5% per i salti, 0,04 m/s per la prima ripetizione.
3. **Scarto:** distanza di oggi dal solito, in deviazioni standard.
4. **Indice:** gli scarti disponibili si uniscono con lo stesso peso e si leggono sulla curva normale, da 1 a 100. Se più indicatori concordano, lo scarto conta di più.

| Indice | Livello | Quanto capita di norma |
|---|---|---|
| sopra 84 | Alta | circa una giornata su sei |
| 16–84 | Nella norma | due giornate su tre |
| 2–16 | Ridotta | circa una su sette |
| sotto 2 | Bassa | circa una su quaranta |

In **Altro › Salti e readiness** si cambiano le sedute di riferimento e l'ampiezza della fascia. Il pulsante **CSV** scarica una riga per indicatore e per giornata.

### Limiti

Confronta sempre con lo stesso riscaldamento, alla stessa ora e alla massima velocità. L'indice guarda solo la parte neuromuscolare: sonno, dolore e HRV restano fuori. La differenza in chili sul bilanciere è un ordine di grandezza, non un carico da impostare: la velocità segue le variazioni di forza, ma da sola non è abbastanza precisa per decidere i carichi del giorno (Hughes et al., 2019).

- Claudino et al., 2017, meta-analisi in cui la media del CMJ segue la fatica meglio del migliore (qui si usa il migliore): https://doi.org/10.1016/j.jsams.2016.08.011
- Glatthorn et al., 2011, SJ e CMJ con fotocellule, variabilità 2,7% a una settimana: https://doi.org/10.1519/JSC.0b013e3181ccb18d
- Grgic et al., 2020, errore della velocità media tra sedute 0,03–0,06 m/s in squat e stacco: https://doi.org/10.3389/fphys.2020.561682
- Watkins et al., 2017, meno salto prima della seduta e meno volume nello squat (r = 0,65): https://doi.org/10.1519/JSC.0000000000002231
- Hughes et al., 2019: https://doi.org/10.1519/JSC.0000000000003007

## Carattere Juventus Fans

È il carattere proprietario della Juventus e non è incluso nel sito. In **Altro › Aspetto › Carica carattere** scegli il file `.ttf` o `.otf` che hai sul telefono: resta salvato solo su quel dispositivo e sostituisce Teko in tutta l'app, grafici compresi. Su un computer basta averlo installato.

## Dati

Tutto resta nel browser del dispositivo. In **Altro › Dati**:

- ripetizioni e salti in CSV (separatore `;` e virgola decimale, per Excel in italiano);
- backup completo in JSON e ripristino;
- **Importa da FightTech**: il file `.xlsx` esportato da FightTech (foglio «All»), dell'encoder o dei salti. PalmLab capisce da solo quale dei due è, e quello che è già importato non si duplica. Per i salti riconosce i test dal nome (Squat jump, Counter movement jump, Salto contromovimento…); per gli altri, come «Allenamento libero», scegli tu. L'altezza di salto è la stessa di FightTech: volo più i suoi 6 cm. I salti sotto il 60% o sopra il 160% della mediana di quel test, di solito chi entra o esce dalle barre, entrano come esclusi. Se con la 2.5 o una versione precedente avevi già importato un file di salti, importalo di nuovo: le serie di bilanciere create per errore spariscono.

Cancellare i dati del sito in Chrome cancella anche lo storico: fai un backup ogni tanto. In **Altro › Dati** c'è scritto quando hai fatto l'ultimo e quante sessioni sono venute dopo; con otto o più sedute registrate qui e mai salvate, **Storico** lo ricorda e il pulsante è lì. Le sedute importate da FightTech non contano, perché si possono riscaricare. A ogni salvataggio PalmLab chiede anche a Chrome di non cancellare l'archivio quando manca spazio.

Su un telefono nuovo il ripristino riporta anche le impostazioni: compensazione dei salti, soglie, punti esclusi dal profilo. Dove ci sono già dati restano quelle del telefono.

Le sedute fatte con i dati simulati restano nell'elenco, segnate «simulata», ma non entrano mai in grafici e stime insieme a quelle vere.

Se qualcosa non funziona, in fondo ad **Altro › Informazioni** compaiono gli **Errori recenti**: basta uno screenshot per capire dove. Restano solo sul dispositivo.

La seduta in corso si salva da sola dopo ogni ripetizione. Se l'app si chiude all'improvviso, alla riapertura puoi **riprenderla** da dove eri, salvarla nello storico o eliminarla. Se lo spazio finisce mentre salvi, la seduta resta aperta e puoi scaricarla come file.

## Protocollo dell'encoder

| | |
|---|---|
| Servizio | Nordic UART `6e400001-b5a3-f393-e0a9-e50e24dcca9e` |
| Comandi (1 byte su RX) | `0x20` batteria → `21 00 LL HH` (centesimi di volt), `0x30` avvio, `0x31` arresto |
| Dati (notifiche su TX) | `33 00` + 20 × (posizione int16 LE in mm, velocità int16 LE in mm/s), 100 Hz |

Il protocollo è stato ricavato dalla comunità da un registro Bluetooth dell'app FightTech (progetto open source `danho96/vbt`). PalmLab ha un proprio codice di analisi, provato su una registrazione reale di un sensore `$ENCODE`.

## Sorgenti

`palmlab-….js` è compresso. Il codice leggibile e lo script che costruisce l'app sono nella cartella `sorgenti/`: `python3 sorgenti/tools/build.py` scrive il risultato in `sorgenti/dist/palmlab` (serve `esbuild` per la versione compressa); i controlli del calcolo si avviano con `node sorgenti/test/synth.test.js` e simili, quelli del collegamento Bluetooth, con sensori finti, con `node sorgenti/test/ble.test.js`.

## Licenze

Carattere di serie: Teko, SIL Open Font License 1.1 (vedi `OFL-Teko.txt`).

Voci dei suoni di inizio e fine serie: generate con [CMU Flite](http://www.festvox.org/flite/), voce «rms» (Language Technologies Institute, Carnegie Mellon University, licenza libera di tipo BSD), e rilavorate con `sorgenti/tools/voci.py`.
