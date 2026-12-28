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
3. All'ultima ripetizione prevista arriva la vibrazione, la voce dice subito la velocità e poi suona la fine: di serie il **triplice fischio**, oppure la voce, la campana o l'audio che hai scelto. Con la voce spenta il suono di fine è immediato.
4. La registrazione continua: le ripetizioni in più restano nella stessa serie, senza altri segnali, finché non tocchi **Inizia serie 2**. Nessuna pausa la chiude, quindi vale anche per serie con soste in mezzo (cluster, rest-pause). Solo un carico, un esercizio o un atleta diverso aprono comunque una serie nuova.

Se dopo più di 30 secondi arriva una ripetizione a serie finita, PalmLab la aggiunge a quella serie e te lo dice: di solito ci si è dimenticati di toccare «Inizia serie». Si rimedia nello **Storico**, con **Dividi o unisci**.

Contano le ripetizioni complete. Il bilanciere staccato dal rack, o rimesso a posto, e le parziali no (salvo includerle in Altro › Riconoscimento delle ripetizioni).

**Recupero.** Il tempo parte dall'ultima ripetizione fatta e riparte a ogni ripetizione in più. A serie finita è nella striscia; dopo pochi secondi prende il posto del numero grande, in azzurro, e la velocità dell'ultima ripetizione passa nella striscia. Con più atleti ognuno ha il suo. Quello che resta scritto, in **Serie di questa sessione**, nello Storico e nel CSV, va dall'ultima ripetizione di una serie all'inizio della prima della serie dopo, eccentrica compresa. Le sedute importate da FightTech non hanno l'ora delle ripetizioni, quindi lì manca.

**I suoni** si scelgono, e si ascoltano, in **Altro › Suoni di inizio e fine serie**:

- **Calcio**: un fischio all'inizio, triplice fischio alla fine.
- **Boxe**: «It's time!» all'inizio, tre rintocchi di campana alla fine.
- **Palestra**: «Lightweight, baby!» all'inizio, «Yeah, buddy!» alla fine.
- **Campioni**: «Ne dovete mangiare ancora di pastasciutta!» all'inizio, il «Siuuu!» di tutta la curva alla fine.
- **Spenti**: nessun suono all'inizio; alla fine restano il segnale acustico, la vibrazione e la voce, se accesi in Altro › Avvisi e voce.
- **Carica audio**: un audio tuo prende il posto del suono d'inizio, o di quello di fine, nella scelta aperta; le altre restano come sono. Va bene un file audio, una nota vocale o un video, lungo al massimo 4 minuti. Se ne sentono i primi 8 secondi, e si spegne da solo se arriva la ripetizione dopo. Alla fine della serie parte dopo che la voce ha detto la velocità. Resta solo su quel dispositivo: non finisce nel sito né nel backup.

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

### Valutazioni

In **Live** tocca **Valutazione** e scegli. Le serie fatte da lì in poi portano il nome della valutazione: il risultato compare subito, resta nel dettaglio della seduta in **Storico** e, se la ripeti, mostra quanto è cambiato dalla volta prima. **Chiudi** la termina; le ripetizioni previste tornano quelle di prima.

| Valutazione | Come si fa | Che cosa dà |
|---|---|---|
| **Test incrementale** | carichi crescenti, ogni ripetizione alla massima velocità | 1RM stimato, L0, v0, Aline, potenza massima e il carico a cui cade |
| **Due carichi** | circa 40 e 88% dell'1RM | lo stesso profilo in cinque minuti |
| **Ripetizioni con calo** | una serie a carico fisso, finché ce la fai | ripetizioni prima di perdere il 10, 20 e 30% di velocità, effort index, lavoro |
| **Destra e sinistra** | esercizi a un braccio o a una gamba, stesso carico | differenza tra i lati, e se è più grande della variabilità delle serie |

- **Test incrementale**: il pulsante che dà il via dice già il prossimo carico, per esempio «Inizia 70 kg × 2». Si parte da 20 kg, o dal 35% dell'1RM se PalmLab lo conosce, e ogni carico è scelto perché la velocità scenda di circa 0,15 m/s. Nello squat 3 ripetizioni sopra 1,15 m/s, 2 fino a 0,70, 1 sotto, con 3 o 5 minuti di recupero (Sánchez-Medina et al., 2017); negli altri esercizi 3 fino al 60% dell'1RM, 2 fino all'85%, 1 oltre. Si ferma da solo intorno al 90% dell'1RM: continuando a salire hai il massimale misurato. Se un carico esce dalla retta perché non è stato spinto al massimo, ti chiede di ripeterlo. Vuoi un carico diverso? Scrivilo, oppure tocca **Resta a…**.
- **L0** è il carico a velocità zero, **v0** la velocità a carico zero, **Aline** l'area sotto la retta (L0 × v0 / 2). Nello squat, tra due sedute, Aline cambia da sola del 3–4%, L0 e v0 del 5–9% (Pérez-Castilla et al., 2022): per seguire i progressi Aline è la più stabile. In **Profilo › Capacità massime nel tempo** c'è l'andamento di tutte e tre, calcolato anche dalle sedute normali con carichi abbastanza distanti.
- **Due carichi** nello squat danno velocità ripetibili quanto un test con più carichi (Chen et al., 2024). L'errore indicato è quello tipico di un profilo, perché con due punti non si può misurare il tuo.
- **Ripetizioni con calo**: gli avvisi di VL non dicono «stop», perché qui si va fino in fondo. L'effort index è la velocità della prima ripetizione per la perdita in % (Rodríguez-Rosell et al., 2018).
- **Destra e sinistra**: a ogni «Inizia serie» si passa all'altro lato. Con due serie per lato c'è l'intervallo al 95%.
- La potenza si calcola dalla velocità del bilanciere. Nello squat il bilanciere va più veloce del centro di massa, quindi i watt sono più alti di quelli di una pedana di forza, di circa il 19% (Lake et al., 2011): confrontali solo con altre misure fatte con l'encoder.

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
- **Elenco delle sessioni**: a destra il carico più alto dell'esercizio scelto con la sua velocità migliore; nei salti il migliore e la media del test scelto; in drop jump e rimbalzi l'RSI e il contatto, nei salti continui la potenza.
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

**Salita sulle punte di ogni atleta.** In **Altro › Atleti › Misure per i salti** puoi mettere quella vera, misurando il piede in piedi e con le scarpe: 0,88 × distanza dal malleolo interno alla punta delle dita + suola sotto le dita − altezza del malleolo da terra. Con questa misura l'altezza dal tempo di volo si scosta da quella vera di 0,4 ± 1,6 cm, senza la sottostima di 9,6 (Wade et al., 2020). Vale solo per quell'atleta, al posto dei 6 cm, e i suoi numeri non coincidono più con quelli di FightTech.

**L'atterraggio conta.** Il tempo di volo presume la stessa posizione allo stacco e all'atterraggio: con le caviglie piegate un salto di 30 cm risulta più alto anche del 18% (Gonçalves et al., 2024). Atterra sulle punte a gambe distese, poi ammortizza.

Il valore uguale per tutti si cambia in **Altro › Salti e readiness**: PalmLab ricalcola tutto lo storico, così l'andamento non fa scalini. Con 0 resta solo il volo. RSI e mRSI usano sempre il volo; la potenza di Sayers l'altezza di salto, come nello studio originale. La Readiness non dipende dalla compensazione.

- Il contatto e l'RSI compaiono in tutti i test con un rimbalzo. In CMJ, SJ e Abalakov il contatto è il tempo passato fermi tra le barre prima di saltare, quindi non si usa. Sotto 80 ms non è un appoggio vero e resta fuori dai calcoli.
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

### Test di salto

In **Salti** scegli il gruppo, poi il test. Sotto compaiono le sue scelte (gamba, rialzo, carico, durata, metronomo) e, toccando la riga con il numero di prove, come si esegue.

| Gruppo | Test | Risultato principale |
|---|---|---|
| **Da fermo** | CMJ, SJ, Abalakov | altezza |
| **Reattivi** | drop jump, depth jump | RSI o altezza da ogni rialzo |
| | CMJ + rimbalzo | altezza del CMJ e RSI del rimbalzo nella stessa prova (Xu et al., 2024) |
| | 5 balzi | RSI medio dei quattro dopo il primo (Lloyd et al., 2009) |
| | RJT 10/5 | media dei cinque RSI migliori su 10 rimbalzi con contatto fino a 250 ms (Stratford et al., 2020) |
| | pogo | RSI e rigidità della gamba, liberi o con metronomo a 2,0, 2,2 o 2,5 Hz |
| **Una gamba** | CMJ, SJ, drop jump, pogo | differenza tra destra e sinistra |
| **Continui** | salti di Bosco, liberi o da 15, 30, 60 s | potenza media e quanta ne resta alla fine |
| **Profilo F-V** | SJ o CMJ con carichi crescenti | F0, V0 e potenza massima |

- **Quando una prova è completa.** Nei salti singoli PalmLab lo dice sotto il numero: almeno tre salti, i due migliori entro il 5% e l'ultimo che non sia il più alto. È una regola pratica.
- **Il salto che avvia i rimbalzi non conta**, né nell'altezza né nella media: nei grafici è la barra vuota. Fino alla 3.1 entrava: nelle sedute vecchie di RJT e salti continui altezza migliore e media cambiano. RSI 10/5 e potenza cambiano solo dove c'erano più prove nella stessa seduta o contatti oltre 250 ms.
- Con un rimbalzo ci sono anche contatto, RSI e, tranne nel depth jump, rigidità verticale (Dalleau et al., 2004). La rigidità dipende molto dal ritmo: confronta solo prove alla stessa frequenza.

### Destra e sinistra

Scegli la gamba prima di ogni salto, oppure **Alterna** e la cambia PalmLab dopo ognuno. La differenza è in % sulla gamba più forte, con l'intervallo al 95%. È **reale** quando supera quanto cambiano da soli i salti della stessa gamba (Exell et al., 2012), stimato anche dalle sedute degli ultimi sei mesi; con tre salti per gamba e nessuna seduta alle spalle si riconosce solo una differenza oltre il 10% circa.

In 28 calciatori e rugbisti amatoriali la differenza media era 7–8%, e la gamba più forte poteva cambiare da una seduta all'altra (Bishop et al., 2019): guarda se si ripete, in **Storico › Differenza tra le gambe**, prima di darle peso.

### Prova a tempo

In **Continui** scegli 15, 30 o 60 secondi e tocca **Avvia la prova**. Dopo il segnale si salta: il tempo parte dal primo atterraggio, il conto alla rovescia è accanto al numero grande e alla fine c'è il segnale; i salti dopo non entrano. Il risultato è la potenza media con la formula di Bosco (1983), in tutto e ogni 15 secondi. La formula assume ginocchia a circa 90°: con rimbalzi più rigidi i watt salgono senza che cambi il lavoro. Nel tempo si confrontano solo prove della stessa durata.

### Profilo forza-velocità

Cinque carichi, due salti ciascuno, dal corpo libero fino a un peso con cui salti circa 10 cm. Serve una misura in più, la **corsa della spinta**: di quanto sale l'anca dalla posizione di partenza alla punta dei piedi. PalmLab la chiede la prima volta; con l'encoder alla cintura la misura a ogni salto.

Forza e velocità medie si ricavano dal salto migliore a ogni carico (Samozino et al., 2008): F = m·g·(h/corsa + 1), v = √(g·h/2), con h altezza di volo. Dalla retta escono F0, V0 e potenza massima, per kg di peso.

Usa F0 e potenza, che tra due sedute variano del 4–6%. V0 e pendenza variano del 9–19% (Lindberg et al., 2021): per questo PalmLab le segna come indicative, non calcola lo «squilibrio» forza-velocità e non ne ricava l'allenamento.

### Drop jump e depth jump

Tutti e due partono da un rialzo, di cui scrivi l'altezza in **Rialzo**. Cambia lo scopo:

| | Drop jump | Depth jump |
|---|---|---|
| Consegna | contatto più breve possibile | più in alto possibile |
| Contatto | breve, poco piegamento | più lungo, piegamento ampio |
| Rialzo migliore | quello con l'RSI più alto | quello da cui salti più in alto |
| Confronto | RSI per rialzo | altezza per rialzo, contro il CMJ dello stesso periodo |

**Profilo di caduta.** Fai tre salti da ogni rialzo, dal più basso, finché il valore smette di aumentare: PalmLab dice da quale altezza rendi di più e quali altre non si distinguono, considerata la variabilità dei tuoi salti. Se due rialzi sono pari scegli il più basso, che carica meno. L'RSI da rialzi di 20–50 cm cambia da un salto all'altro del 2–3% (Markwick et al., 2015).

**Quale rialzo** mostra la media di ogni rialzo con il suo intervallo al 95% e dice se il migliore batte davvero gli altri: il confronto è dentro le stesse sedute quando ce ne sono almeno tre con tutti e due i rialzi, e il limite si alza con il numero di confronti. L'altezza da cui si cade è quasi sempre diversa da quella del rialzo (dal 29 al 37% con rialzi da 20 a 50 cm: McMahon et al., 2021, doi 10.3390/biomechanics1020015): scendi sempre allo stesso modo.

Sopra 250 ms di contatto un drop jump non è più un ciclo stiramento-accorciamento veloce (soglia convenzionale: Flanagan e Comyns, 2008, doi 10.1519/SSC.0b013e318187e25b). La linea compare nei grafici quando ci arrivi vicino.

La rigidità non si calcola nel depth jump: il modello massa-molla vale per i rimbalzi.

### Prove di rimbalzi

CMJ + rimbalzo, 5 balzi, 10/5, pogo e salti continui si misurano con le barre: l'encoder legge la posizione ogni 10 ms, troppo poco per i contatti brevi. Entra tra i raggi, stai fermo un secondo, fai un salto di avvio e poi rimbalza sul posto.

- **Quando fermarsi.** Nel 10/5 e nei 5 balzi il numero è quello del test; nel pogo lo scegli tu in **Rimbalzi previsti** (di serie 20, 15 a una gamba, oppure liberi). Allo stacco dell'ultimo suona il segnale di fine serie scelto in Altro, così atterri e ti fermi.
- **Mentre rimbalzi** nessun suono e nessuna voce a ogni appoggio: darebbero il ritmo e cambierebbero la frequenza che vuoi misurare. A prova finita la voce dice RSI e contatto; i grafici arrivano due secondi e mezzo dopo l'ultimo rimbalzo.
- **Una prova nuova** comincia dopo una pausa: con un contatto più lungo di 1,2 s, o quando esci dalle barre e rientri. **Togli la prova** elimina l'ultima intera.

| | Quali rimbalzi entrano nella media |
|---|---|
| Pogo | i centrali: da otto in su senza i primi due e gli ultimi due, come nel test di Tourillon et al., 2024 (doi 10.1123/ijspp.2024-0062); da cinque a sette senza i primi due; meno di cinque, tutti |
| RJT 10/5 | i cinque con l'RSI più alto tra i contatti fino a 250 ms (Comyns et al., 2019; Stratford et al., 2020). Se sono meno di cinque si usano i cinque migliori comunque, e PalmLab lo segnala |
| 5 balzi | i quattro dopo il primo |
| Salti continui | tutti |

Con più prove nella stessa seduta ognuna resta separata: valgono la migliore e la media delle prove, non la somma dei rimbalzi. RSI, contatto, altezza di volo e rigidità vengono sempre dagli stessi rimbalzi.

Un rimbalzo impossibile in mezzo agli altri entra come escluso: altezza di volo sotto un quarto o sopra due volte e mezzo la mediana della prova, contatto sotto la metà o quasi il triplo. Di solito è un atterraggio fuori dai raggi, che unisce due voli, o un appoggio letto in due pezzi. Un rimbalzo soltanto venuto male resta. Se l'esclusione è sbagliata tocca **includi**. Un contatto sotto 80 ms conta nel numero dei rimbalzi ma non nella media.

RSI = altezza di volo / contatto (m/s); volo / contatto è lo stesso rapporto con i tempi. Lo stesso RSI si ottiene saltando di più o stando meno a terra: guarda sempre i due pezzi (Healy et al., 2018, doi 10.1123/ijspp.2017-0511). Un sistema ottico legge il contatto circa 5 ms più lungo e il volo 5 ms più corto di una pedana di forza (Healy et al., 2016, doi 10.1515/hukin-2016-0032). Nel test di Tourillon l'RSI cambiava del 12% da una settimana all'altra: va bene per vedere l'effetto di un ciclo di lavoro, non per giudicare un giorno solo.

### Grafici dei salti

In **Salti**, prima di saltare, e in **Storico › Salti**. Se non c'è ancora niente la pagina permette di importare subito il file di FightTech.

Una pausa lunga tra due periodi di test si stringe in una fascia grigia con la sua durata, così le sedute hanno tutto lo spazio. I centimetri sono di altezza di salto; le percentuali partono dall'altezza di volo.

**Nel tempo**

- **Il test scelto:** tutti i salti o tutte le prove (punti piccoli), il valore di ogni seduta (grandi), andamento robusto e fascia dell'errore tipico. La misura è quella del test: altezza nei salti da fermo e nel depth jump, RSI in drop jump, CMJ + rimbalzo, 5 balzi, 10/5 e pogo, potenza nei salti continui; a una gamba, destra e sinistra. Sopra scegli **Migliore** o **Media**, nel pogo anche **Rigidità**: per seguire fatica e recupero nel CMJ la media è risultata più sensibile (Claudino et al., 2017, doi 10.1016/j.jsams.2016.08.011).
- **Numeri del periodo:** ultima seduta, media, deviazione standard, errore tipico, differenza reale e variazione al mese, per ogni misura.
- **Ogni seduta contro il tuo solito:** una barra per seduta, scarto dalla media delle sei prima. La fascia è quanto oscilli senza che cambi niente; in colore le sedute che ne escono.
- **Che cosa è cambiato:** ultime quattro settimane di test contro le otto prima, in % con intervallo al 95%, tutti i test insieme. Con poche sedute, le ultime cinque contro le dieci prima.
- **Mese per mese:** la distribuzione di tutti i salti.
- **CMJ e SJ**, **vantaggio del CMJ sullo SJ**, **depth jump e CMJ**; con i carichi **F0 e potenza massima** di ogni profilo; a una gamba la **differenza tra le gambe**.
- Con il contatto: **come cambia il rimbalzo** (contatto e altezza, con le linee di pari RSI), **da dove viene il cambio di RSI**, contatto, altezza di volo e rigidità.

**Quanto fidarsi del test**

- **La tua prova tipo** (rimbalzi): RSI, o altezza nei salti continui, rimbalzo per rimbalzo: media di tutte le prove e fascia in cui ne cadono otto su dieci, con l'ultima seduta sopra. Dice da quale rimbalzo rendi al massimo e quando cali.
- **Quale prova rende di più:** quanto ogni tentativo si scosta dalla media della sua seduta. Se l'ultimo è ancora il migliore, le prove sono poche.
- **Quanti salti fare:** la differenza minima reale con uno, due, tre… dieci salti per seduta, e facendo la media di due sedute.
- **Regolarità nella seduta:** coefficiente di variazione tra i salti dello stesso giorno.

**Confronti:** il salto dopo i pesi per le gambe, i tuoi test, gli atleti che hanno fatto lo stesso test, quale rialzo, altezza e carico. Il salto dopo i pesi confronta le sedute fatte uno o due giorni dopo con quelle fatte dopo tre giorni o più: ne servono almeno tre per gruppo.

**Seduta:** ogni salto sulla fascia in cui cadono di solito otto salti su dieci, la seduta contro la media delle sei prima con intervallo al 95%, le ultime dieci sedute. Con sei salti o più anche la distanza di ognuno dal migliore. Se hai fatto più prove del solito, PalmLab dice di quanto sale il migliore solo per quello. Nei rimbalzi ogni prova si legge rimbalzo per rimbalzo (RSI, contatto, altezza di volo, rigidità), con contatti e voli in scala vera e le prove a confronto.

### Che cosa è un cambiamento reale

| Grandezza | Come |
|---|---|
| Percentuali (Salti) | sull'altezza di volo. I 6 cm fissi aggiunti all'altezza di salto renderebbero più piccoli scarti, CV e vantaggio del CMJ sullo SJ rispetto agli studi, che usano il volo |
| Errore tipico | deviazione standard delle differenze tra sedute vicine / √2 (Hopkins, 2000, doi 10.2165/00007256-200030010-00001). Non contano quelle a cavallo di una pausa oltre sei settimane. Con il suo intervallo al 95% (chi quadrato, 2m²/(3m − 1) gradi di libertà per m differenze) |
| Differenza minima reale | t · √2 · errore tipico, al 95% (Weir, 2005, doi 10.1519/15184.1) |
| Ultima seduta | differenza dalla media delle 6 prima, con intervallo al 95%: «reale» se non comprende lo zero |
| Variazione al mese (Salti) | retta sulle sedute del periodo; l'intervallo si allarga secondo quanto si somigliano le sedute vicine. Da cinque sedute in tre settimane |
| Che cosa è cambiato (Salti) | confronto tra medie sui logaritmi dei valori di seduta, almeno tre per periodo, con una variabilità sola e la correzione per le sedute vicine che si somigliano |
| Fascia dei salti (Salti) | dove cadranno otto salti su dieci di una giornata nuova: variabilità tra sedute più variabilità dentro la seduta, dalle ultime sei. I percentili semplici ne conterrebbero sei o sette |
| Quanti salti fare (Salti) | errore tipico diviso in giornata e singolo salto; t · √2 · √(giornata² + salto²/n) |
| Quale rialzo (Salti) | differenza con intervallo al 95%, dentro le stesse sedute, corretta per il numero di confronti (Bonferroni) |
| Adesso e prima (Profilo) | ultimi 30 giorni contro i 90 prima, stessa ROM: pendenza comune, una velocità per seduta, t di Student. L'unità è la seduta, non il singolo punto |
| Salti e squat (Readiness) | correlazione tra gli scarti della stessa giornata, intervallo di Fisher; da otto giornate in su |

Prova dei metodi su storici simulati in cui non cambia niente: l'ultima seduta risulta «reale» nel 5% dei casi, il confronto tra periodi dal 3 al 7% (con sedute correlate fino a 0,3). Le prove sono in `sorgenti/test`.

Servono almeno sei sedute vicine nel tempo. Controllando tante sedute, una su venti risulta «reale» per caso: conta di più se si ripete.

Barre ed encoder non danno lo stesso valore: se un test è stato misurato con tutti e due, i grafici usano solo le sedute fatte con lo strumento dell'ultima. Per le barre ottiche di un'altra marca (Optojump) l'altezza è risultata molto vicina a quella di una pedana di forza (Glatthorn et al., 2011, doi 10.1519/JSC.0b013e3181ccb18d); per il GT01 non risultano studi.

La media di due o tre salti è di solito sufficiente (Kennedy e Drake, 2021, doi 10.1519/JSC.0000000000002615). Atterra a gambe distese, come allo stacco, altrimenti il volo si allunga (Sports Medicine, 2024, doi 10.1007/s40279-024-02098-x). Nello SJ un piccolo contromovimento è frequente e a occhio non si vede (Sheppard e Doyle, 2008, doi 10.1519/JSC.0b013e31816602d4). Dopo squat al 60% dell'1RM il CMJ era ancora più basso a 24 ore (Pareja-Blanco et al., 2019, doi 10.3390/sports7030059).

Il vantaggio del CMJ sullo SJ non misura l'energia elastica: dipende soprattutto da quanto il contromovimento mette in tensione i muscoli prima della spinta (Van Hooren e Zolotarjova, 2017, doi 10.1519/JSC.0000000000001913), ed è poco utile per prevedere la prestazione (Kozinc et al., 2021, doi 10.3390/ijerph182211754). La potenza stimata dal salto non ha un grafico: a peso costante è la stessa curva dell'altezza.

### Fonti delle valutazioni

- Altezza dal volo e posizione all'atterraggio: Gonçalves et al., 2024, https://doi.org/10.7717/peerj.17704
- Salita sulle punte dalle misure del piede: Wade et al., 2020, https://doi.org/10.1111/sms.13556
- RSI nel drop jump da più altezze: Markwick et al., 2015, https://doi.org/10.1123/ijspp.2014-0265
- RJT 10/5: Stratford et al., 2020, https://doi.org/10.3390/biomechanics1010001; affidabilità dell'RSI dai rimbalzi: Comyns et al., 2019, https://doi.org/10.1123/ijspp.2018-0829
- CMJ con rimbalzo: Xu et al., 2024, J Strength Cond Res 38:e150
- Cinque balzi, nei giovani: Lloyd et al., 2009, https://doi.org/10.1080/02640410903311572
- Rigidità da volo e contatto: Dalleau et al., 2004, https://doi.org/10.1055/s-2003-45252
- Destra e sinistra: Exell et al., 2012, https://doi.org/10.1080/02640414.2011.647047; Bishop et al., 2019, https://doi.org/10.3390/sports7030058
- Forza-velocità dai salti: Samozino et al., 2008, https://doi.org/10.1016/j.jbiomech.2008.07.028; affidabilità: Lindberg et al., 2021, https://doi.org/10.1371/journal.pone.0245791
- Test incrementale nello squat: Sánchez-Medina et al., 2017, https://doi.org/10.1055/s-0043-102933
- L0, v0 e Aline nello squat: Pérez-Castilla et al., 2022, https://doi.org/10.1177/19417381211064603
- Due carichi nello squat: Chen et al., 2024, https://doi.org/10.5114/jhk/193975
- Effort index: Rodríguez-Rosell et al., 2018, https://doi.org/10.1519/JSC.0000000000002629
- Potenza dal bilanciere e dal centro di massa nello squat: Lake et al., 2011, https://ojs.ub.uni-konstanz.de/cpa/article/view/4978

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

- ripetizioni e salti in CSV (separatore `;` e virgola decimale, per Excel in italiano), con valutazione, lato, gamba, carico, corsa della spinta, numero della prova e quali rimbalzi entrano nella media;
- backup completo in JSON e ripristino;
- **Importa da FightTech**: il file `.xlsx` esportato da FightTech (foglio «All»), dell'encoder o dei salti. PalmLab capisce da solo quale dei due è, e quello che è già importato non si duplica. Per i salti riconosce i test dal nome (Squat jump, Counter movement jump, Salto contromovimento…); per gli altri, come «Allenamento libero», scegli tu. Se il nome dice anche la gamba (destra, sinistra, dx, sx, left, right) il salto va dalla parte giusta. L'altezza di salto è la stessa di FightTech: volo più i suoi 6 cm. I salti sotto il 60% o sopra il 160% della mediana di quel test, di solito chi entra o esce dalle barre, entrano come esclusi. Se con la 2.5 o una versione precedente avevi già importato un file di salti, importalo di nuovo: le serie di bilanciere create per errore spariscono.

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

`palmlab-….js` è compresso. Il codice leggibile e lo script che costruisce l'app sono nella cartella `sorgenti/`: `python3 sorgenti/tools/build.py` scrive il risultato in `sorgenti/dist/palmlab` (serve `esbuild` per la versione compressa); i controlli del calcolo si avviano con `node sorgenti/test/synth.test.js`, `eval.test.js` (valutazioni), `rimbalzi.test.js`, `metodi.test.js` (statistica dei salti) e simili, quelli del collegamento Bluetooth, con sensori finti, con `node sorgenti/test/ble.test.js`.

## Licenze

Carattere di serie: Teko, SIL Open Font License 1.1 (vedi `OFL-Teko.txt`).

Voci dei suoni di inizio e fine serie, in inglese: generate con [CMU Flite](http://www.festvox.org/flite/), voce «rms» (Language Technologies Institute, Carnegie Mellon University, licenza libera di tipo BSD), e rilavorate con `sorgenti/tools/voci.py`. Quella della pastasciutta: generata con [Piper](https://github.com/rhasspy/piper) (licenza MIT), voce italiana addestrata sul [M-AILABS Speech Dataset](https://github.com/i-celeste-aurora/m-ailabs-dataset) (letture LibriVox, di pubblico dominio), e rilavorata con `sorgenti/tools/voci_it.py`. Il «Siuuu!» è calcolato dallo stesso script, senza registrazioni: una ventina di voci diverse e il boato attorno.
