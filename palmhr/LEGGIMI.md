# PalmHR 1.19 – web app installabile

Frequenza cardiaca da 1 a 8 fasce Bluetooth in contemporanea (es. Polar, Bryton, Garmin, Wahoo), con un atleta per fascia oppure tutte sulla stessa persona, il tipo di allenamento di ogni sessione e il segnale di ogni fascia: valori live con α1 della DFA, tempi in Z1–Z5, giri ed esercizi, curva dei picchi di FC, recuperi dopo i picchi, carico interno (Edwards, Stagno, Banister, sRPE), HRV con DFA α1 e diagramma di Poincaré, stima di carboidrati, glicogeno muscolare e grassi con FATmax e crossover point, stima della temperatura muscolare, concordanza tra fasce sulla stessa persona con le statistiche di uno studio di validazione, Storico per atleta con carico nel tempo (ACWR, monotonia, strain, forma e fatica), carico per tipo di allenamento e test HRV in stile Kubios con valutazione e storico. Con una Polar H10 anche ECG in diretta con analisi del complesso QRS e battiti da controllare, movimento in diretta (attività, cadenza, impatti, simmetria, carico e salti), movimento salvato accanto alla FC in ogni sessione, registrazione nella memoria della fascia senza telefono e test ortostatico che riconosce da solo l'alzata. Funziona con Chrome su Android.

Indirizzo pubblicato: https://futsafe.github.io/FUTSAFE/palmhr/

Prima si chiamava DualHR: il vecchio indirizzo (…/dualhr/) porta qui, e atleti, sessioni e test già salvati sul telefono restano.

## Installarla sul telefono

Apri il link con **Chrome** → menu **⋮** → **Installa app** (o *Aggiungi a schermata Home*). Si apre con la sua icona e funziona anche offline (il Bluetooth va comunque acceso). Il Bluetooth dal browser funziona solo da un indirizzo `https://` in Chrome: non dall'anteprima dentro altre app né su iPhone/iPad.

### Apertura e versioni nuove

Dopo la prima visita PalmHR si apre sempre dalla copia salvata sul telefono, quindi parte subito anche dove la rete è debole o assente. Intanto controlla se sul sito c'è una versione nuova e la scarica: se non hai ancora toccato lo schermo la pagina si ricarica da sola, altrimenti compare l'avviso **Aggiorna**. Con una fascia collegata o una sessione in corso non succede nulla, e l'avviso compare dopo. Se lo ignori, la versione nuova si apre la volta successiva.

### Se la pagina appare lontana

Chrome può aprire un indirizzo come **Sito desktop**: impagina su 980 px, come su un monitor, e rimpicciolisce tutto. La scelta vale per tutto `futsafe.github.io`, quindi per tutte le app FUTSAFE, anche installate. PalmHR se ne accorge e si ingrandisce da sola, in verticale e di traverso, a tutto schermo compreso; in fondo alle Impostazioni un avviso dice quando succede. Per toglierlo alla radice apri la pagina in Chrome, tocca il menu **⋮** e togli la spunta a **Sito desktop**.

## Da una a otto fasce

Ogni fascia ha una lettera, dalla A alla H, e un colore. Prima dell'avvio vedi otto caselle, con l'atleta e l'ultima fascia usata: tocca una casella per collegare la sua fascia. Quelle collegate diventano schede, le altre restano piccole qui sotto e **spariscono quando avvii la sessione**. Se qualcuno arriva dopo, **+ Aggiungi una fascia** riapre le caselle libere. Una fascia che perde il segnale durante la sessione resta visibile e si ricollega da sola.

Con una sola fascia l'app mostra la FC a tutta larghezza, la zona e una scala delle zone; con due, due colonne affiancate; da tre a otto, un tabellone a righe con atleta, segnale, zona e FC. Quando PalmHR conosce già due o più fasce delle caselle libere compare **Ricollega tutte**, che le collega una dopo l'altra.

Con più di due atleti i menu per sceglierli stanno in una riga sola (**Cambia** li apre), così Avvia, Pausa e Stop restano vicini. Se due atleti hanno lo stesso nome si aggiunge l'iniziale del cognome: Marco R., Marco F.

**Quante fasce regge il telefono.** Nel codice di Android i collegamenti Bluetooth a basso consumo sono 7 al massimo fino ad Android 14 e almeno 8 da Android 15 (tra 8 e 16, lo decide il produttore). Contano tutti i dispositivi collegati, anche orologi e altri accessori, non solo le fasce. Per usare 8 fasce insieme serve quindi Android 15 o più recente. Se una fascia nuova non si aggancia mentre ce ne sono già almeno cinque, PalmHR lo dice e continua a riprovare.

Con la demo, le caselle e **+ Aggiungi una fascia simulata** arrivano fino a 8 fasce: A e B simulano lo stesso cuore (confronto tra dispositivi), dalla C in poi atleti diversi, alcuni con segnale disturbato.

### Avvisi sulla FC

**Avvisi FC**, sotto le schede, apre due soglie in % della FCmax di ogni atleta, spente finché non le scegli:

- **Sopra**: la scheda si segna in rosso quando l'atleta resta oltre la soglia per 3 secondi di fila; l'avviso finisce quando scende di 1 punto sotto.
- **Recupero**: la scheda si segna in verde dopo 3 secondi di fila sotto la soglia, e una riga conta quanti hanno recuperato («Sotto il 65%: 5 su 8»): serve a decidere quando far ripartire il gruppo.

Suono e vibrazione sono facoltativi e valgono solo mentre registri: due note quando un atleta passa la soglia alta, tre quando tutti hanno recuperato. Gli avvisi si vedono anche nel display a schermo intero.

## Contagiri

In **Live**, sopra le fasce, scegli **Cifre** o **Contagiri**. Il contagiri mostra la FC come lo strumento di un'auto, in sei stili tra cui scegliere. **Tocca il quadrante per averlo a tutto schermo**, in verticale o in orizzontale; **Ruota** gira lo schermo anche con la rotazione automatica del telefono disattivata. Il disegno usa tutti i pixel dello schermo, quindi resta nitido a ogni grandezza.

- I numeri da 1 a 5 sono le zone, non le migliaia di giri: ogni numero sta all'inizio della sua zona, quindi con la lancetta oltre il 5 sei in Z5, dove comincia la linea rossa.
- La scala interna riporta i bpm a cui inizia ogni zona; ai due estremi ci sono la FC a riposo (il minimo) e la FCmax (il fondo scala), presi dal profilo dell'atleta.
- Le zone occupano archi uguali, anche con soglie personalizzate di ampiezza diversa. Il bordo si accende fino alla lancetta, ogni tratto con il colore della sua zona (nel Classico i colori sono fissi, in Ambra la luce è una sola).
- Nel display ci sono i bpm, la zona e la percentuale della FCmax (o della FC di riserva, se le zone usano Karvonen).
- Il piccolo indice sul bordo segna la FC massima della sessione. Il cuore rosso si accende in Z5, la batteria gialla quando la fascia è al 15% o meno.

### Stili

Tocca **Stile** (in Live sopra le fasce, a tutto schermo tra i pulsanti): si apre una striscia di miniature e il quadrante cambia appena ne tocchi una. Cambiano tutti gli strumenti insieme, con qualunque numero di fasce, e la scelta resta per le volte dopo. Numeri, scale e formule sono gli stessi in tutti gli stili.

| Stile | Com'è |
|---|---|
| Sport | ghiera in metallo, fondo nero, lancetta rossa illuminata; quello di partenza |
| Classico | strumento da gran turismo anni Sessanta: ghiera cromata, scala avorio, bpm su rulli come un contachilometri |
| Corsa | cruscotto da gara: carbonio, tacche gialle, corona di LED che si accende fino alla lancetta, cifre a segmenti |
| Digitale | niente lancetta: barre che si riempiono nel colore della zona e bpm grandi al centro, i più facili da leggere da lontano |
| Ambra | retroilluminazione arancio degli anni Ottanta: un colore solo e poca luce, adatto al buio |
| Bianco | fondo chiaro e display a cristalli liquidi: il più leggibile sotto il sole |

Con una fascia sola, sotto o accanto al contagiri ci sono cinque strumenti, in Live e a tutto schermo. Sul telefono il contagiri occupa tutta la larghezza e gli strumenti si vedono grandi, **due alla volta**: VO2max con turbo del glicogeno, grassi e carboidrati con temperatura muscolare, % FCmax con VO2max. Per cambiarli scorri con il dito a destra o a sinistra, oppure tocca le frecce; PalmHR ricorda gli ultimi scelti. Su tablet e computer, se lo schermo è abbastanza grande, si vedono tutti insieme.

- **Turbo del glicogeno**: la lancetta segna quanto glicogeno muscolare stai usando, in g/min; il display il totale in grammi; l'indice sul bordo il massimo raggiunto. Sotto, lo stesso consumo in cifre. Il totale avanza sempre: prima dell'avvio conta da quando la fascia è collegata, con la sessione riparte da zero, in pausa si ferma. A sessione finita il display mostra il consumo del momento (*g/min ora*) e il totale della sessione passa sotto. La spia del turbo si accende quando i carboidrati superano i grassi (oltre il crossover). Il rosso comincia dall'uso che corrisponde all'inizio di Z5.
- **Grassi e carboidrati**: due lancette, una per i grassi e una per i carboidrati (gialla e blu nello stile Sport), sulla stessa scala di kcal/min. Quando si sovrappongono sei al **crossover point**; il triangolo sul bordo è la massima ossidazione di grassi. Nel display la FC a **FATmax** e quella al crossover: la riga FATmax si illumina quando sei entro il 10% dal massimo, la riga crossover quando l'hai superato. Sotto, i grammi al minuto di grassi e di carboidrati, nei colori delle due lancette.
- **Temperatura muscolare**: quadricipite a 3–4 cm di profondità, da 35 a 41 °C. Nei primi 4 minuti di esercizio la didascalia mostra quanto è attivo il metabolismo aerobico (*Aerobico 62%*), poi torna *Temp. muscolo*. Il primo arco, fino a 37,5 °C, è il muscolo ancora freddo; il rosso parte da 40 °C. Continua a muoversi in pausa e a sessione finita, così vedi il muscolo che si raffredda, e se ti sei scaldato con la fascia collegata prima di avviare la sessione parte già da lì.
- **% FCmax**: la FC in percentuale della FCmax dell'atleta, con la fascia rossa dall'inizio di Z5. La scritta dice se la FCmax è stimata.
- **VO2max**: il numero grande è il VO2 del momento in ml/kg/min, stimato dalla FC con %FCR = %VO2R (Swain e Leutholtz, 1997): sale e scende con la FC e arriva al massimo insieme alla FCmax. Accanto, *max* è il VO2max dell'atleta, dove comincia la zona rossa: misurato, oppure stimato da FC a riposo, peso, altezza, età, sesso e attività (vedi *VO2max misurato o stimato*). Il massimo non cambia mentre ti alleni, cambia quando cambiano i dati del profilo, per esempio la FC a riposo. Sotto, la percentuale del VO2max. La relazione vale a ritmo costante: all'inizio e nei cambi di ritmo la FC è in ritardo, quindi anche il VO2.

Glicogeno, grassi e carboidrati richiedono peso ed età: se manca un dato, un pulsante porta al campo da compilare. Come sono calcolati è spiegato in *Substrati energetici* e *Temperatura muscolare*.

A tutto schermo, se c'è spazio, i riquadri con FC media e massima, TRIMP di Edwards, tempo in Z4–Z5, kcal (RMSSD se nel profilo mancano peso o età) e batteria della fascia. Con due o più fasce si apre il quadrante toccato: un altro tocco le mostra tutte.

## Memoria della H10

La Polar H10 può registrare da sola, senza telefono vicino. Quando ne colleghi una, in **Live** sotto la sessione compare la scheda **Memoria della fascia**.

**Allenarsi senza telefono.** Scegli atleta e tipo di allenamento, poi tocca **Registra nella fascia**: da quel momento puoi chiudere l'app e allontanarti. Al ritorno ricollega la fascia e tocca **Ferma e scarica**: l'allenamento entra nello Storico con zone, carico e tutte le analisi. Puoi scegliere tra:

- **FC ogni secondo**: gli stessi valori che vedi in diretta.
- **Intervalli RR**: battito per battito, quindi anche HRV e soglie da DFA α1. La FC di ogni secondo è la media dei battiti degli ultimi 5 s.

Con più H10 un solo pulsante le avvia e le scarica tutte, ognuna per il suo atleta. Le fasce avviate insieme finiscono nella stessa sessione, anche se le scarichi in momenti diversi.

**Copia di sicurezza.** Con l'interruttore acceso, ogni sessione avviata dal telefono viene registrata anche dalla fascia. Allo Stop PalmHR la scarica e riempie i secondi persi perché il telefono era lontano, il segnale disturbato o Android aveva chiuso l'app. I valori ricevuti in diretta non cambiano. Se allo Stop la fascia non è collegata, il recupero parte da solo appena torna; se la sessione si era interrotta sul telefono, PalmHR chiede se aggiungere anche quello che la fascia ha registrato dopo. Se nel frattempo hai eliminato la sessione dallo Storico, la copia viene scartata e la memoria della fascia si libera.

**Polar Flow.** Polar non permette ad altre app di inviare allenamenti a Flow, quindi quelli scaricati qui restano in PalmHR. Per averli in entrambe le app avvia e ferma la registrazione da Flow; prima di sincronizzarla tocca **Controlla la memoria** e poi **Copia nello Storico**. PalmHR non cancella mai una registrazione fatta con un'altra app, salvo che tu lo chieda e confermi.

Da sapere:

- La fascia tiene una registrazione alla volta. ECG e accelerometro nella memoria non ci stanno.
- La prima volta Android può chiedere di associare la fascia: accetta, PalmHR prosegue da sola. Se l'avevi abbinata prima della versione 1.14, PalmHR ti propone **Abbina di nuovo**: Chrome deve autorizzare anche la memoria.
- Se il collegamento alla memoria non riesce, vedi *Se la fascia non apre ECG, accelerometro o memoria*.
- Avvia e scarica con lo stesso telefono: dal firmware 4.0.4 la H10 fa leggere una registrazione solo a chi l'ha avviata. Il firmware 4.2.0 corregge un difetto della registrazione in memoria: se la tua fascia ne ha uno tra 4.0.4 e 4.2.0 la scheda ti consiglia di aggiornarla con Polar Flow.
- Scarica con la fascia ancora indossata: staccata dall'elastico chiude il collegamento dopo 45 s. Un'ora di FC pesa circa 5 KB.
- La memoria della fascia si libera solo quando lo Storico ha confermato di aver salvato. Se il collegamento cade a metà la registrazione resta lì e si riprova.
- Se nello Storico c'è già una sessione dello stesso atleta negli stessi minuti, PalmHR chiede se completare quella o salvarne una seconda, così il carico non conta due volte.

I comandi seguono la documentazione pubblica di Polar (Polar BLE SDK) e i messaggi sono stati confrontati byte per byte con le sue definizioni ufficiali. Per ora la funzione è stata provata su una fascia simulata: la prima volta fai una prova di qualche minuto prima di affidarle un allenamento.

## Polar Lab: ECG e altri sensori

La scheda **Lab** è sempre in basso: senza una fascia Polar mostra **Collega una fascia Polar**, e mentre i sensori si aprono dice che cosa sta aspettando. Quando la fascia trasmette i dati grezzi compaiono anche, in Live, i pulsanti **ECG** (o **Sensori**) e, con la H10, **Movimento**. Le altre marche danno solo la FC.

- **Polar H10**: ECG a 130 Hz e accelerometro a 25, 50, 100 o 200 Hz, tradotto in diretta in movimento (vedi sotto). È l'unica fascia Polar che trasmette l'ECG: la H9 invia solo FC e RR.
- **Verity Sense e OH1**: accelerometro, PPG e intervalli PPI; la Verity Sense anche giroscopio e magnetometro. Niente ECG.

L'ECG scorre su una griglia come la carta standard (quadrato grande = 0,2 s), con finestra di 3, 6 o 10″, segnale **Filtrato** (0,5–40 Hz) o **Grezzo**, picchi R riconosciuti e intervalli RR in ms; in giallo i battiti da controllare. Sotto il tracciato:

| Valore | Che cos'è |
|---|---|
| FC dall'ECG | dagli ultimi 8 s |
| RMSSD (60″) | senza battiti disturbati o fuori posto |
| Respiro, da fermo | atti al minuto, da come ogni respiro cambia l'ampiezza del QRS e il ritmo del cuore. Compare dopo circa 35 s, solo da fermo, sotto 110 bpm e con il segnale pulito. Aiuta a leggere la HRV: se cambia il respiro, cambia anche la RMSSD |
| Segnale pulito | quota di battiti utilizzabili nell'ultimo minuto. Sotto il 90% stringi la fascia e inumidisci gli elettrodi prima di fidarti della HRV |

### Complesso QRS

La media degli ultimi battiti puliti, fino a 30, allineati sul picco R: il rumore si riduce e la forma resta. **Solo QRS** lo mostra da vicino, **Battito intero** aggiunge P e T. In sottofondo ci sono i singoli battiti, nel colore della fascia l'ultimo.

- **Durata QRS**: dall'inizio della Q alla fine della S. A riposo di solito è sotto 120 ms.
- **PQ, QT e QTc** (Fridericia): solo sotto 100 bpm, perché più in alto P e T si fondono.
- **Ampiezza di R e S**: cambia con la posizione della fascia, quindi confronta solo sedute con la fascia nello stesso punto.
- **Quando far controllare un atleta**: QRS da 140 ms, PQ da 400 ms, QTc da 470 ms negli uomini e 480 nelle donne (Drezner et al., 2013; Sharma et al., 2017). Quei limiti valgono per l'ECG a 12 derivazioni letto da un medico.
- Il tratto ST non c'è: con una sola derivazione sul torace non è interpretabile.

### Battiti da controllare

Ogni battito viene confrontato con il battito medio dell'atleta. PalmHR conta quelli **anticipati** (almeno il 20% prima del previsto, con la forma di sempre), quelli **di forma diversa** e quelli **disturbati**, che non valuta e lascia fuori da RMSSD e battito medio. Degli ultimi 30 battiti segnalati resta il tracciato: tocca l'ora per rivederlo. I conteggi ripartono con **Azzera** o quando scolleghi la fascia.

**Quanto è affidabile l'analisi dell'ECG.** Le prove usano registrazioni pubbliche portate a 130 Hz come la H10, con lo stesso codice dell'app.

- **Durate**: 94 persone del database LUDB, con i confini segnati a mano da cardiologi, diverse da quelle usate per regolare il calcolo. Errore mediano 6 ms per QRS, PQ e QT; entro 20 ms il 90% dei QRS, il 96% dei PQ e il 93% dei QT.
- **Sotto sforzo**: in 20 giovani con una fascia al torace (GUDB) il QRS passa in media da seduti alla corsa di 5 ms.
- **Battiti**: sul database MIT-BIH segnala 80 extrasistoli ventricolari su 100 e, per errore, 6 battiti normali su 10 000. Quelle sopraventricolari isolate le trova più di rado; la fibrillazione atriale non la riconosce.
- **Respiro**: 6 persone a riposo, entro 3 atti al minuto nel 92% dei valori mostrati. In corsa la stima non era credibile e non compare.

Non c'è ancora un confronto tra la H10 e un ECG clinico sulla stessa persona. Un disturbo può somigliare a un'extrasistole, e battiti isolati capitano anche a persone sane: se si ripetono, aumentano sotto sforzo o ci sono sintomi, ferma l'atleta e fallo vedere a un medico.

### Se la fascia non apre ECG, accelerometro o memoria

Con i firmware recenti la H10 ha la **Modalità sicura** accesa di serie: dà i dati protetti solo a un telefono associato.

1. Quando Android chiede di associare la fascia, accetta. PalmHR aspetta fino a 40 s e poi riprova da sola qualche volta; nel Lab e nella scheda della memoria c'è anche **Riprova**.
2. Chiudi Polar Flow e Polar Beat se sono aperti.
3. Dal firmware 4.3.2 puoi spegnerla: **Polar Flow › Dispositivi › Polar H10 › Modalità sicura**. Da spenta la connessione non è crittografata.

Se la fascia accetta il comando ma non manda dati, PalmHR riavvia il flusso fino a tre volte e poi te lo dice.

### Movimento: l'accelerometro tradotto in diretta

Tocca **Movimento** sulla fascia in Live, oppure accendi **Accelerometro** nella scheda Lab (con tre o più fasce collegate si passa da lì). Vale per la Polar H10, che sta sul torace; sul braccio (Verity Sense, OH1) resta il segnale grezzo. Con **Grezzo** vedi i tre assi in mG e scegli la frequenza di campionamento; quella di partenza è 100 Hz.

| Valore | Che cos'è |
|---|---|
| Attività | Fermo, Cammino, Corsa, Salti o Movimento senza un passo regolare (bici, esercizi, cambi di direzione), con il tempo trascorso. Un cambio si vede dopo 2–4 s |
| Cadenza | passi al minuto, dall'autocorrelazione dell'accelerazione verticale (Moe-Nilssen e Helbostad, 2004) |
| Impatto per passo | accelerazione massima al torace a ogni appoggio, in g; da fermi vale 1. Non è la forza a terra |
| Simmetria | impatto del lato più leggero diviso per quello del più pesante negli ultimi 20 s, con i due valori accanto. L'ordine dei lati resta lo stesso se la fascia è indossata nello stesso verso: per sapere quale è il destro, fai appoggiare forte il piede destro per una decina di passi |
| Oscillazione verticale | quanto sale e scende il busto a ogni passo, in cm, per doppia integrazione |
| Carico | somma delle variazioni di accelerazione sui tre assi divisa per 100, come il PlayerLoad (Boyd et al., 2011), in unità arbitrarie; *picco 1′* è il minuto più pesante. I valori di un GPS tra le scapole sono diversi: confronta solo dati della stessa fascia |
| Impatti oltre 5 g | quanti colpi al torace hanno superato i 5 g |
| Salti | numero, altezza dal tempo di volo (g · t² / 8; Bosco et al., 1983), ultimo, migliore e media. Atterrare a ginocchia piegate aumenta l'altezza |
| Busto | inclinazione rispetto alla postura del cammino, o a quella segnata con **Segna busto dritto** |

Quando l'atleta si ferma restano a video le medie dell'ultimo tratto di corsa o di cammino, oppure gli ultimi salti. Il grafico mostra tutta la seduta in due fasce con lo stesso tempo: sopra la FC, sotto il carico al minuto con il colore dell'attività. **Tratti di corsa** elenca da sola ogni ripetuta di almeno 20 s con durata, cadenza, impatto, simmetria, carico e FC media. Dopo 2 minuti di corsa (o di cammino) una riga confronta gli ultimi 30 s con il primo minuto. Il confronto vale tra tratti alla stessa velocità: se cambia la velocità cambiano anche cadenza e impatto. **Azzera** fa ripartire i totali; uscendo dal Lab l'accelerometro si ferma e i totali restano fino a quando scolleghi la fascia.

**Quanto è affidabile.** I calcoli sono stati provati sulle registrazioni pubbliche mHealth (Banos et al., 2014): 10 volontari, un altro sensore al torace a 50 Hz e uno alla caviglia come riferimento.

- Cammino e corsa riconosciuti nel 100% dei secondi, saltelli nel 96%, fermi (in piedi, seduti, sdraiati) nel 100%. Le scale finiscono in Cammino (84%), bici e squat in Altro movimento (91 e 98%).
- Cadenza: errore medio assoluto 0,7–0,8 passi al minuto. Passi: 0,5% o meno in media, 1,2% nel caso peggiore.
- Simmetria su tratti di un minuto: 92–99%; tra due finestre da 20 s dello stesso tratto l'errore tipico è di circa 2 punti.

Le soglie sono state scelte su quelle stesse registrazioni, quindi su altre persone il riconoscimento può essere un po' meno preciso. Quel sensore satura poco sopra i 2 g per asse: impatti, carico, oscillazione e altezza dei salti sono stati controllati solo su segnali simulati a risposta nota, e vanno presi come stime. Non c'è ancora una verifica con una H10 contro strumenti di laboratorio. Il respiro non si ricava dall'accelerometro, perché sulle stesse registrazioni la stima non era affidabile: da fermi lo trovi sotto l'ECG. La fascia deve essere ben stretta.

### Movimento nella sessione

Accendi **Live › Durante le sessioni › Movimento**: l'accelerometro della H10 parte con la sessione e si ferma con lei, e ogni secondo di FC ha accanto attività, passi, cadenza, impatti e carico. La scheda della fascia mostra in diretta che cosa fa l'atleta. In **Grafici › Movimento** trovi FC e carico sullo stesso tempo, i minuti di corsa, cammino e sosta, e:

| Valore | Che cos'è |
|---|---|
| Carico meccanico | somma del carico di tutta la sessione, come nel Lab; *al minuto* permette di confrontare sedute di durata diversa |
| Esterno:interno | carico al minuto diviso per la % media di FC di riserva, per 100. Nei calciatori il rapporto tra PlayerLoad e % media di FC di riserva è quello più legato ai test di resistenza (r 0,54–0,69), ma sotto l'11–13% le differenze sono rumore (Schimpchen et al., 2023) e con la fatica può salire senza un miglioramento (Akubat et al., 2018). Compare dopo 10 minuti, con una FC media sopra il 30% della riserva |
| HRex | FC media degli ultimi 30 s entro i primi 4 minuti del primo tratto di corsa di almeno 3 minuti, in % della FCmax. Con la stessa corsa a velocità fissa nel riscaldamento è un test submassimale: tra due prove uguali varia di circa 1,6 punti (Shushan et al., 2023) |
| Tratti di corsa | ogni ripetuta di almeno 20 s con durata, cadenza e FC finale |
| HRR60 | di quanto scende la FC nel minuto dopo lo stop vero, riconosciuto dall'accelerometro e non dal picco di FC. C'è scritto se il recupero è stato da fermo o in cammino, perché in movimento la FC scende più piano (Barak et al., 2011): confronta solo quelli dello stesso tipo |

Passi, carico, HRex ed Esterno:interno entrano anche nello Storico, negli **Indicatori nel tempo** e nel CSV della sessione. Sui 20 tratti di corsa delle registrazioni mHealth la fine riconosciuta cade entro 2,3 s dallo stop visibile nel segnale grezzo in 19 casi e a 5,3 s nell'altro, l'inizio entro 1,1 s.

L'accelerometro consuma di più la batteria della fascia. Se Android chiude l'app durante una sessione la fascia continua a trasmettere: al collegamento successivo PalmHR la spegne da sola.

### Registrare ed esportare

**Registra** salva i dati grezzi di tutti i sensori accesi, anche se cambi scheda; poi **Esporta CSV** crea un file per sensore con ora del telefono, tempo in ms e valori grezzi, un campione per riga. Con la H10 e l'accelerometro acceso c'è anche il file **Movimento**, una riga al secondo con attività, cadenza, passi, carico, impatti dei due lati, simmetria, oscillazione, inclinazione, salti e FC; l'attività è quella mostrata in quel momento, quindi segue il movimento di 2–4 s, mentre passi e salti sono nel secondo in cui avvengono. Con l'ECG acceso c'è anche il file **Battiti**, una riga per battito: ora, RR, tipo (regolare, anticipato, di forma diversa, disturbato), ampiezza, somiglianza con il battito medio e durate di QRS, PQ, QT e QTc in quel momento. La registrazione resta in memoria finché non ne avvii un'altra o chiudi l'app. Se la fascia esce di portata i flussi ripartono da soli e i campioni persi sono indicati. I flussi si fermano quando esci dal Lab, salvo durante una registrazione, perché consumano la batteria della fascia.

Se la fascia era stata abbinata prima della versione 1.4, la prima volta scollegala e ricollegala con **Cerca un'altra**: Chrome deve autorizzare i dati grezzi.

Serve a controllare la qualità del segnale, gli artefatti e gli RR. Non è un dispositivo medico e non va usato per diagnosi.

I formati dei dati seguono la documentazione pubblica di Polar (Polar BLE SDK). La demo simula ECG (con un'extrasistole ogni 47 battiti), accelerometro e memoria di una H10 (un giro di 60 s: fermo, cammino, corsa, cammino, tre salti) e i sensori di una Verity Sense.

## Atleti e tipi di allenamento

Nella scheda **Live**, sotto il timer, scegli l'**Atleta** e il tipo di **Allenamento**. Con **Impostazioni › Stesso atleta su tutte le fasce** disattivato compare un atleta per ogni fascia collegata (**Atleta A** … **Atleta G**), e il nome dell'atleta compare anche sulla scheda della fascia. Se all'avvio due fasce sono sullo stesso atleta, l'app lo segnala: va bene per confrontare due fasce sulla stessa persona. I tipi pronti sono Allenamento, Partita, Tecnico-tattico, Small-sided games, HIIT / intermittente, Ripetute, Corsa continua, Forza, Prevenzione, Riatletizzazione, Recupero, Test incrementale e Test submassimale; **＋ Nuovo tipo…** ne aggiunge altri.

**＋ Nuovo atleta…** aggiunge una persona all'elenco. La finestra chiede il nome e, se vuoi, età, peso, altezza e sesso, da cui stima FCmax e VO2max. FCmax, FC a riposo, zone e tutti gli altri dati si impostano in **Impostazioni › Profilo dell’atleta**, dove scegli l'atleta da modificare, ne crei uno nuovo o lo elimini; cambiare il profilo non cambia gli atleti assegnati alle fasce. Ogni atleta ha il suo profilo, e zone e carico di una sessione usano quello dell'atleta associato. Due atleti non possono avere lo stesso nome.

### FCmax misurata o stimata dall'età

Nel profilo, **FC massima** può essere **Misurata** (la inserisci tu) o **Stimata dall’età**: si calcola da sola e si aggiorna se cambi l'età. Un atleta creato con l'età parte già dalla stima. Formule disponibili:

| Formula | FCmax | Note |
|---|---|---|
| Tanaka et al., 2001 (predefinita) | 208 − 0,7 × età | adulti sani, uomini e donne; la meno lontana dal vero anche sotto i 18 anni (Cicone et al., 2019) |
| Nes et al., 2013 (HUNT) | 211 − 0,64 × età | 3320 adulti sani; errore standard 10,8 bpm |
| Gellish et al., 2007 | 207 − 0,7 × età | dati longitudinali |
| Gulati et al., 2010 | 206 − 0,88 × età | solo donne |
| Classica | 220 − età | sotto i 18 anni sovrastima di circa 12 bpm |

È una stima: sul singolo atleta l'errore è di circa 11 bpm, quindi appena hai una FCmax misurata usa quella. Nella scheda Zone la FCmax stimata è indicata come tale, e se durante la sessione la FC la supera (media su 5″) compare un avviso con il valore raggiunto.

### VO2max misurato o stimato

Nel profilo, **VO2max** può essere **Misurato** (da un test) o **Stimato**. La stima predefinita, dai 18 anni, usa **FC a riposo, peso, altezza, età, sesso e attività aerobica**. È il modello della NASA in Jurca et al. (2005, [10.1016/j.amepre.2005.06.004](https://doi.org/10.1016/j.amepre.2005.06.004)):

VO2max = 3,5 × (18,07 + 2,77 se uomo − 0,10 × età − 0,17 × BMI − 0,03 × FC a riposo + attività)

| Attività aerobica nel profilo | Valore |
|---|---|
| Quasi nessuna | 0 |
| Leggera, 5 giorni o più a settimana | 0,32 |
| 20–60 minuti a settimana | 1,06 |
| 1–3 ore a settimana | 1,76 |
| Oltre 3 ore a settimana (di partenza) | 3,03 |

È stato ricavato su persone tra 20 e 70 anni con un test massimale; l'errore standard è di 1,45 MET, circa 5 ml/kg/min. Dieci battiti in meno a riposo valgono circa 1 ml/kg/min in più: conta di più quanto ti alleni. Misura la FC a riposo da sdraiato, appena sveglio; dopo un test HRV a riposo PalmHR propone di usare quella appena misurata.

Le altre formule, da scegliere in **Stima da**:

| Dati | Formula | Note |
|---|---|---|
| Peso, altezza, età, sesso, dai 18 anni | 45,2 − 0,35 × età − 10,9 × sesso (1 uomo, 2 donna) − 0,15 × peso in libbre + 0,68 × altezza in pollici − 0,46 | registro FRIEND, sul nastro (de Souza e Silva et al., 2018): 10.881 persone sane tra 20 e 85 anni, R² = 0,62, errore standard 6,6 ml/kg/min |
| 12–17 anni, maschi | (−0,297 × altezza² + 105,9 × altezza + 36,6 × peso − 8660) ÷ peso | cm e kg; cicloergometro, ragazzi sani non agonisti (Blanchard et al., 2018). Sotto i 18 anni prende il posto delle due formule per adulti |
| 12–17 anni, femmine | (−0,244 × altezza² + 86,8 × altezza + 14,7 × peso − 6424) ÷ peso | come sopra |
| FCmax e FC a riposo | 15,3 × FCmax ÷ FC a riposo, 14,5 nelle donne | Uth et al. (2004); ha senso solo con una FC a riposo misurata bene |

Sotto i 12 anni non c'è una stima da peso e altezza. Sono valori medi di gruppi: sul singolo atleta l'errore è di 5–7 ml/kg/min e chi è molto allenato può stare più in alto. Appena hai un VO2max misurato, usa quello. Il valore del profilo serve anche per i substrati energetici; se per la stima scelta manca un dato, lì si usa quella di Uth.

Durante la registrazione le due scelte valgono per la sessione in corso, quindi puoi correggerle senza fermarla. Prima dell'avvio e dopo **Stop** valgono per la prossima sessione: quella appena terminata compare sopra, con **Modifica** per cambiarne atleta o tipo.

Se elimini un atleta, le sue sessioni e i suoi test restano nello Storico sotto il suo nome. Aggiornando dalla 1.2, i profili A e B diventano i primi due atleti dell'elenco e le sessioni già archiviate restano sotto il nome con cui erano state registrate.

## Segnale delle fasce

Ogni scheda ha le tacche del segnale, come sul telefono, con la percentuale dei pacchetti di dati arrivati negli ultimi 30″; ci sono anche nei riquadri del display. Le tacche diventano gialle o rosse quando la ricezione cala.

La scheda **Segnale delle fasce** mostra per ogni fascia gli ultimi 10′ a blocchi di 10″: verde da 93% in su, giallo 80–93%, arancione sotto 80%, rosso senza dati, grigio scuro se la fascia non era collegata. Sotto, un suggerimento quando una fascia riceve male (avvicina il telefono, evita che il corpo copra la fascia, controlla la batteria).

Chrome su Android non fornisce l'intensità radio (RSSI, in dBm) di una fascia collegata, salvo con funzioni sperimentali attivate in chrome://flags: per questo il segnale è misurato dai pacchetti arrivati rispetto a quelli attesi al ritmo abituale della fascia. Quando Chrome fornisce i dBm, compaiono accanto alle tacche.

## Registrazione a schermo spento

Con **Impostazioni › Registra anche a schermo spento** (attiva di serie), durante la sessione l'app riproduce una traccia audio inudibile: Android la tratta come un lettore musicale e non sospende la pagina. Compare la notifica PalmHR con la FC aggiornata ogni 5 secondi, da cui puoi anche mettere in pausa e riprendere. I campioni a 1 Hz vengono ricostruiti dalle notifiche delle fasce, quindi anche se Android rallenta i timer i secondi non vanno persi. Quando riaccendi lo schermo l'app dice quanta parte del tempo è stata registrata.

Se Android chiude comunque la pagina, la sessione non va persa: riaprendo PalmHR compare come **Interrotta**. Entro 4 ore, appena la fascia torna, PalmHR chiede se continuarla o iniziarne una nuova (o tocca **Continua sessione**): i secondi tra la chiusura e la ripresa restano segnati come dati mancanti. Una sessione di più di 4 ore prima resta visibile finché non colleghi una fascia: a quel punto va nello **Storico** e la scheda Live riparte da zero.

- Con una Polar H10 accendi la **Copia di sicurezza** (vedi *Memoria della H10*): la fascia registra per conto suo e i secondi persi si recuperano allo Stop.
- Per la massima affidabilità: Impostazioni di Android › App › Chrome › Batteria › «Senza restrizioni».
- Se avvii musica, video o una chiamata da un'altra app, Android interrompe la traccia e a schermo spento possono mancare dati. In quel caso tieni lo schermo acceso.

## Schede

- **Live**: atleti e tipo di allenamento della sessione; le fasce collegate con FC, zona, % FCmax o % FCR, batteria, segnale e HRV (RMSSD sugli ultimi 60 s e α1 della DFA sugli ultimi 2′, se la fascia trasmette gli RR). Durante la registrazione **⚑ Nuovo giro** (anche dal display) divide l'allenamento in esercizi; l'inizio di ogni giro compare sul grafico. Sessione con avvio, pausa e stop; riepilogo rapido per fascia con FC media, massima, TRIMP e tempo in Z4–Z5; segnale delle fasce negli ultimi 10′; grafico della FC con le soglie delle zone (finestra 1′, 5′, 10′, 30′ o tutta la sessione; tocca e trascina per leggere i valori). Con più fasce scegli **Linee** o **Zone**: la seconda è una mappa con una riga per atleta, colorata secondo la zona. Con atleti diversi le linee si possono leggere in bpm o in **% FCmax**, che li rende confrontabili; da tre in su, toccando un nome nella legenda quell'atleta resta in evidenza e gli altri si attenuano. Con una Polar H10 anche la memoria della fascia e gli interruttori **Movimento** e **Copia di sicurezza**.
- **Grafici**, divisa in sezioni; con più fasce scegli in alto quale analizzare (pulsanti fino a 3 fasce, menu a tendina da 4 a 8):
  - **Intensità**: curva dei picchi di FC, giri ed esercizi (carico, FC media e % FCmax di ciascuno; tocca il nome per rinominarlo), zone minuto per minuto, distribuzione della FC a classi di 5 bpm, recupero della FC dopo i picchi (curve sovrapposte o andamento nella sessione).
  - **Carico**: carico interno cumulativo diviso per zona, con il metodo scelto toccando i riquadri (Edwards, Stagno, Banister), e RPE della sessione per il carico sRPE.
  - **HRV**: intervalli RR battito per battito colorati per zona oppure RMSSD su 60″, DFA α1 nel tempo e in funzione della FC con le soglie HRVT1 e HRVT2, diagramma di Poincaré con SD1 e SD2.
  - **Movimento** (con una H10): FC e carico meccanico sullo stesso tempo, tratti di corsa con il recupero dallo stop vero, HRex e rapporto esterno:interno.
  - **Energia**: substrati energetici.
  - **Confronto** (con più fasce): con atleti diversi, gli atleti in ordine secondo una misura a scelta (TRIMP di Edwards, Stagno o Banister, FC media, picchi di 1′ e 5′, tempo oltre il 90% della FCmax o in Z4–Z5, HRR60) con media, deviazione standard e chi si scosta di più di 1 DS; la mappa delle zone di tutti nel tempo; curve dei picchi (in bpm o % FCmax), carico cumulativo e distribuzioni di tutte le fasce (con più di due fasce, a linee); con due fasce sulla stessa persona anche la differenza nel tempo e Bland–Altman con bias, limiti di concordanza, CCC di Lin, MAPE, errore tipico e bias proporzionale. Con più coppie possibili scegli quale confrontare: la prima fascia della coppia è il riferimento.

  Ogni grafico ha in alto i suoi indicatori principali. Tieni premuto e scorri su un grafico per leggere i valori.
- **Zone**: con più di due fasce una tabella di tutte le fasce (media, massima, TRIMP, Z4–Z5, dati validi), poi il dettaglio della fascia scelta; tempi e percentuali in Z1–Z5 (più *sotto Z1*), FC media/max/min, dati validi, intensità media, picchi della media su 1′ e 5′, tempo in Z4–Z5 e sopra il 90% della FCmax, TRIMP di Edwards, Stagno e Banister, sRPE, calorie stimate (Keytel), grammi di carboidrati (glicogeno), grassi e proteine, RER medio stimato, RMSSD della sessione, recupero medio dopo i picchi, soglie stimate da DFA α1, concordanza tra le fasce sulla stessa persona. **Tabella atleti (CSV)** (con atleti diversi: una riga per atleta con durata, dati validi, FC, picchi, minuti per zona, TRIMP, RPE e recuperi, pronta per Excel in italiano), **Esporta CSV** (con il giro di ogni secondo e, se registrato, il movimento), **Esporta RR** (per Kubios), **Esporta TCX** (TrainingPeaks, Golden Cheetah, Strava, un giro per esercizio), **Condividi**, **Copia riepilogo**.
- **Storico**: per ogni atleta, sessioni archiviate (si salvano da sole con Stop) da riaprire, modificare o eliminare, filtro per tipo di allenamento, carico nel tempo e per tipo; esportazione e importazione dell'archivio in un file .json.
- **HRV**: test HRV in stile Kubios, a riposo o ortostatico, con parametri, risultati, valutazione e storico (vedi *Test HRV in stile Kubios*).
- **Impostazioni** (icona ⚙ in alto a destra): FCmax, FC a riposo, modello delle zone (% FCmax, Karvonen, soglie in bpm), sesso, età, peso, altezza e VO2max (per le stime, le calorie, i substrati e il TRIMP di Banister), FATmax e crossover point da test (facoltativi), alimentazione (carboidrati e grassi giornalieri, carboidrati nelle 4 h prima e durante) di ogni atleta dell'elenco, stesso atleta su tutte le fasce o un atleta per fascia, registrazione a schermo spento, schermo acceso durante la sessione, carattere.

## Substrati energetici (stima)

La scheda **Grafici › Energia** stima quanti grammi di carboidrati, glicogeno muscolare, grassi e proteine sono stati ossidati, con l'andamento nel tempo (kcal/min, g/min o totale), FATmax e crossover point. Servono peso ed età; un VO2max misurato e l'alimentazione sono facoltativi ma rendono la stima più aderente.

1. Energia dalla FC: equazioni di Keytel et al. (2005), con il VO2max se misurato.
2. Intensità: %FCR = %VO2R (Swain e Leutholtz, 1997); VO2max del profilo, misurato o stimato.
3. Quota dei grassi in base all'intensità: 0,674 · [1 − (x / 85,3)^2,5], con x = % VO2max, per un uomo di 26,5 anni con VO2max 53,6. La curva ha un massimo (FATmax) ed è calibrata sui valori normativi di FATmax e della massima ossidazione di grassi (Maunder et al., 2018, *Front Physiol*) e sull'intensità a cui i grassi si azzerano, 86% del VO2max (Achten e Jeukendrup, 2003, *Int J Sports Med*).
4. Durata, sesso, età, VO2max e alimentazione spostano il RER con i coefficienti del modello II di Rothschild et al. (2022, *Sports Medicine*). La parte sull'intensità di quel modello non è usata, perché è una retta e non può avere un FATmax.
5. RER convertito in quote di energia di carboidrati e grassi secondo Gan et al. (2025), coerente con la tabella di Péronnet e Massicotte.
6. Proteine: 5% dell'energia (in letteratura 1–6%). Grammi: 4,1 kcal/g per carboidrati e proteine, 9,4 kcal/g per i grassi.
7. Glicogeno muscolare: 76% dei carboidrati dal 44% del VO2max in su, in proporzione tra riposo e 44%. In van Loon et al. (2001, *J Physiol*) la quota era 75–77% tra 44 e 72% del VO2max; il resto è glucosio del sangue. I carboidrati presi durante l'esercizio non lo cambiano (Areta e Hopkins, 2018, *Sports Med*).

**FATmax** è la FC a cui l'ossidazione di grassi in g/min è massima; il **crossover point** (Brooks e Mercier, 1994, *J Appl Physiol*) è la FC oltre la quale i carboidrati danno più energia dei grassi. Restano fermi nei primi 10 minuti, poi salgono piano con la durata, perché a pari intensità si bruciano via via più grassi. Pasti e carboidrati li abbassano.

**Valori misurati.** In Impostazioni › *FATmax e crossover point da test* puoi inserire le due FC di un test incrementale con analisi dei gas (anche una sola): la curva passa da quei punti. Coppie impossibili, con un crossover così alto che lì si brucerebbero più grassi che a FATmax, vengono rifiutate.

Confronto con gli studi (stima dell'app → valore pubblicato):

| Gruppo | FATmax, % VO2max | Grassi al massimo, g/min |
|---|---|---|
| Uomini allenati (Maunder 2018) | 52 → 56 ± 8 | 0,56 → 0,53 ± 0,16 |
| Uomini attivi (Maunder 2018) | 51 → 51 ± 8 | 0,42 → 0,46 ± 0,14 |
| Donne attive (Maunder 2018) | 53 → 50 ± 10 | 0,35 → 0,35 ± 0,12 |
| Atleti, uomini (Randell 2017) | 51 → 49 ± 15 (uomini e donne) | 0,52 → 0,61 |
| Atlete (Randell 2017) | 54 → 49 ± 15 (uomini e donne) | 0,44 → 0,50 |

Le prime tre righe sono quelle usate per la calibrazione; peso e VO2max dei gruppi, dove l'articolo non li riporta, sono ipotesi. Rispetto alle misure con traccianti e biopsie di van Loon et al. (2001) su ciclisti ben allenati, il glicogeno stimato è più basso del 14–30%.

È una stima, non una misura. FATmax varia molto tra atleti simili (deviazione standard 8–15% del VO2max, cioè circa 10–20 bpm) e i fattori considerati spiegano circa il 39% della variabilità del RER. I dati vengono soprattutto dal ciclismo a intensità costante: nei primi minuti, negli sprint e nei cambi di ritmo la stima vale meno, e il glicogeno trasformato in lattato non è contato.

## Temperatura muscolare (stima)

Un modello a due compartimenti, muscolo che lavora e nucleo del corpo, aggiornato ogni secondo dalla FC.

- **Primi 4 minuti.** Il metabolismo aerobico si attiva con una costante di tempo di 52 s, cioè è al 99% dopo 4 minuti. Finché non è completo l'energia viene in parte da fosfocreatina e glicolisi, che a pari lavoro producono meno calore: il calore prodotto parte da meno della metà e cresce con l'attivazione. Così il modello dà un aumento di 2,07 volte tra i primi 5 e i 180 secondi e metà dell'aumento in 37 s; González-Alonso et al. (2000, *J Physiol*) hanno misurato 2,07 volte e 38 s.
- **Equilibrio.** Il sangue porta il calore dal muscolo al nucleo, la pelle ne disperde il resto. A regime il muscolo resta circa 0,8 °C sopra il nucleo, come in Saltin et al. (1968, *J Appl Physiol*): 0,65–0,95 °C, senza differenze tra intensità.
- **Recupero.** Da fermi la FC resta alta per un po' senza che il muscolo lavori: dopo uno sforzo la soglia oltre la quale la FC vale come lavoro muscolare si alza e torna giù in circa 20 minuti. Le pause della sessione contano come riposo.
- **Segnale perso.** Per un minuto vale l'ultimo battito, poi la stima resta ferma finché il segnale non torna.

| Situazione | Stima | Misurata |
|---|---|---|
| Riposo | 36,0 °C | 36,0 °C (Mohr 2004) |
| Dopo 17,6′ di riscaldamento a 157 bpm | 39,3 °C | 39,7 °C (Marshall 2015) |
| Poi 12,5′ seduti | −1,5 °C | −1,4 °C (Marshall 2015) |
| Prima della partita | 39,1 °C | 39,4 °C (Mohr 2004) |
| Fine primo tempo | 39,5 °C | 39,4 e 39,7 °C (Mohr 2004 e 2012) |
| Dopo l'intervallo passivo | 37,7 °C | 37,4 °C (Mohr 2004) |
| Fine partita | 39,4 °C | 39,2 °C (Mohr 2004 e 2012) |

Su 11 confronti lo scarto medio è 0,2 °C, il massimo 0,4. Sono gli stessi dati usati per la calibrazione, con profili di FC in parte ipotizzati dove l'articolo non li riporta, quindi non è una validazione indipendente. In uno studio non usato (Raccuglia et al., 2016), con il muscolo freddo in partenza (34,7 °C) e una FC ipotizzata, la stima dopo 15 minuti di riscaldamento è troppo alta di circa 1,5 °C. L'app non conosce temperatura dell'aria, umidità e abbigliamento: con 43 °C Mohr et al. (2012) hanno misurato circa 1 °C in più nel muscolo.

## Analisi da sport scientist

**Curva dei picchi di FC.** Per ogni durata, da 5″ a tutta la sessione, la media più alta della FC (almeno l'80% di dati validi nella finestra): il profilo dei momenti più impegnativi, come i *most demanding passages* dei dati GPS. Riquadri: picchi su 1′, 5′ e 10′ e tempo sopra il 90% della FCmax.

**Recupero della FC dopo i picchi.** Picchi in Z4–Z5 seguiti da un calo di almeno 8 bpm in 30″ (FC lisciata su 5″); il recupero dura finché la FC non risale di oltre 5 bpm dal minimo, al massimo 2′. HRR30 e HRR60: calo in bpm dopo 30″ e 60″; T30: costante di tempo del calo nei primi 30″ (Imai et al., 1994). La vista *Nella sessione* mostra HRR60 di ogni recupero con la retta di tendenza: un calo nel corso della sessione indica un recupero più lento. Confronta recuperi simili, perché dipendono dall'intensità del picco e da cosa fa l'atleta subito dopo (Buchheit et al., 2007).

**Carico interno.** Edwards (1993): minuti in zona × numero della zona. Stagno et al. (2007), per gli sport di squadra: minuti in cinque fasce di % FCmax (65–71, 72–78, 79–85, 86–92, 93–100) × 1,25 · 1,71 · 2,54 · 3,61 · 5,16. Banister (1991): minuti × frazione di FC di riserva × 0,64 · e^(b·frazione), b = 1,92 uomini, 1,67 donne. sRPE (Foster et al., 2001): RPE CR-10 della sessione × minuti, da raccogliere circa 30′ dopo la fine. Il grafico mostra quanto carico arriva da ogni zona del profilo.

**DFA α1 e soglie.** α1 della *detrended fluctuation analysis* (Peng et al., 1995) sugli intervalli RR: scatole di 4–16 battiti, finestre di 2′ ricalcolate ogni 5″, trend rimosso con *smoothness priors* (λ = 500; Tarvainen et al., 2002). Battiti persi o in più (RR lontano oltre il 20% dalla mediana di 11 battiti) sono corretti per interpolazione; le finestre con più del 5% di artefatti sono escluse, perché già con l'1–3% α1 è distorto (Rogers et al., 2021, *Sensors*). α1 ≈ 0,75 indica la prima soglia (HRVT1; Rogers et al., 2021, *Front Physiol*) e α1 ≈ 0,50 la seconda (HRVT2; Rogers et al., 2021, *J Funct Morphol Kinesiol*): le soglie in bpm vengono dalla retta α1–FC sul tratto di discesa (α1 tra 0,4 e 1,1), solo con una relazione chiaramente negativa (r ≤ −0,6), e valgono in un test incrementale continuo, non in una partita. La vista *Nel tempo* dà anche la distribuzione dell'intensità secondo α1 (sotto HRVT1, tra le soglie, sopra HRVT2). Serve una fascia toracica che trasmetta gli RR (es. Polar H10); il metodo è ancora discusso (es. Cassirame et al., 2025).

**Diagramma di Poincaré.** Coppie di battiti consecutivi senza artefatti, colorate per zona; ellisse con semiassi SD1 (variabilità battito-battito, legata al tono vagale) e SD2 (variabilità più lenta) secondo Brennan et al. (2001). Vista della sessione intera o degli ultimi 5′.

## Storico e monitoraggio nel tempo

Ogni sessione terminata finisce nello **Storico** con i suoi indicatori, l'atleta e il tipo di allenamento. In alto scegli l'atleta e, se vuoi, un tipo di allenamento: il filtro vale per l'elenco delle sessioni e per gli indicatori nel tempo, così confronti sessioni simili. Carico giornaliero, ACWR, forma e fatica e settimane contano sempre tutte le sessioni dell'atleta, perché il carico che sostiene è uno solo. Il carico si misura a scelta con Edwards, Stagno, Banister o sRPE:

- **Carico giornaliero** con medie mobili esponenziali a 7 giorni (acuto) e 28 giorni (cronico), λ = 2/(N+1) (Williams et al., 2017), partendo dal giorno della prima sessione.
- **ACWR** = acuto ÷ cronico, con la fascia 0,8–1,3 e la soglia 1,5 (Gabbett, 2016). È un indicatore molto discusso come predittore di infortunio (Impellizzeri et al., 2020): usalo per descrivere le variazioni di carico. Il tratto grigio indica meno di 4 settimane di dati.
- **Forma e fatica**: fitness e fatica come medie esponenziali a 42 e 7 giorni, forma = fitness − fatica del giorno prima.
- **Settimane**: carico, monotonia (media ÷ DS dei 7 carichi giornalieri) e strain (carico × monotonia) secondo Foster (1998).
- **Carico per tipo di allenamento**: numero di sessioni, carico e quota del totale di ogni tipo nelle ultime 4 settimane.
- **Indicatori nel tempo**: HRR60 medio, picco su 5′, HRVT1 da DFA α1, intensità media e, con il movimento, HRex e rapporto esterno:interno di ogni sessione, con la tendenza.

**Modifica** su una sessione cambia l'atleta di ogni fascia e il tipo di allenamento. Se cambi atleta, zone e carico si ricalcolano con il profilo del nuovo atleta; se cambi solo il tipo, resta il profilo salvato con la sessione.

**Elimina** toglie la sessione dallo Storico e dal calcolo del carico. Se è quella aperta in quel momento si chiude anche in Live, Grafici e Zone. Una sessione eliminata non torna da sola, nemmeno dalla copia di sicurezza della fascia: ricompare solo se importi un archivio che la contiene.

Le sessioni restano nella memoria del browser di quel telefono: **Esporta archivio** crea una copia di sicurezza in .json, **Importa archivio** la ricarica (anche su un altro telefono). Dalla prima sessione archiviata l'app chiede a Chrome di non cancellarle quando il telefono ha poco spazio; Chrome può non concederlo, e cancellando i dati del sito si perdono comunque. Riaprendo una sessione, le zone usano il profilo attuale dell'atleta associato, o quello salvato con la sessione se l'atleta è stato eliminato.

## Test HRV in stile Kubios

Scheda **HRV**. Con una fascia che trasmette gli intervalli RR (es. Polar H10; sulla scheda Live compare «Connesso · RR»):

1. **Parametri**: atleta, fascia, posizione (supino, seduto, in piedi), durata (1′, 2′, 3′, 5′, 10′), stabilizzazione prima della misura (0″–2′), correzione degli artefatti (automatica, oppure a soglia da molto bassa 450 ms a molto forte 50 ms, come in Kubios, o nessuna) e detrending (smoothness priors, λ = 500). Le scelte restano per i test successivi.
2. **Test**: schermo acceso, tempo, FC, RMSSD in diretta, battiti registrati e corretti, tachogramma degli ultimi battiti. Dopo almeno 1′ di misura puoi terminare prima.
3. **Risultati**: valutazione, RMSSD, lnRMSSD, FC media, SDNN; scale di PNS index, SNS index e indice di stress con le fasce normali; tachogramma con i battiti corretti; misure nel tempo (RR medio, SDNN, FC media, DS, minima e massima, RMSSD, NN50, pNN50, indice triangolare, TINN), in frequenza (spettro di Welch con picchi e potenze VLF, LF, HF in ms² e %, ln, unità normalizzate, LF/HF, potenza totale, respirazione stimata dal picco HF) e non lineari (Poincaré con SD1, SD2 e SD2/SD1, ApEn, SampEn, DFA α1 e α2). Avvisi sulla qualità: durata breve, oltre il 5% di battiti corretti, FC non stabile. Se la FC media è diversa dalla FC a riposo del profilo, un tocco la aggiorna, e con lei il VO2max stimato, le zone Karvonen e il TRIMP di Banister. Con i sensori che ricavano gli RR dalla media, senza misurare ogni battito, il test non si salva e PalmHR lo dice.
4. **Valutazione**: lnRMSSD rispetto alla tua linea di base (media di 7 giorni e suo CV; fascia normale = media ± 0,5 DS delle 4 settimane precedenti, con il primo test di ogni giorno nella stessa posizione) e PNS e SNS index rispetto ai valori normali di popolazione. Sono indicazioni per l'allenamento, non una diagnosi.
5. **Storico dei test**: per atleta e posizione, con media di 7 giorni, CV e stato rispetto alla norma; andamento di lnRMSSD (con fascia normale), RMSSD, FC, PNS, SNS e indice di stress; ogni test si riapre, si **Rianalizza** con altri parametri (gli RR registrati restano), si elimina. **Esporta RR (Kubios)** salva gli intervalli in un file di testo da aprire con Kubios HRV, **Esporta risultati** tutti i parametri in CSV, **Esporta tutti i test** lo storico in CSV.

### Test ortostatico

Scegli **Test › Ortostatico**. Un minuto di stabilizzazione e due di misura da sdraiato, poi un suono: ti alzi e resti in piedi per lo stesso tempo. Con la H10 l'accelerometro riconosce l'alzata e da lì partono i tempi in piedi; se ti alzi prima del segnale il test ricomincia. Con le altre fasce tocchi **Sono in piedi**, oppure passano 10 s.

- **6′** (1 + 2 per posizione) bastano per FC e RMSSD, **10′** (1 + 4) servono per le analisi in frequenza (Bourdillon et al., 2017).
- **Risultati**: FC, RMSSD e lnRMSSD nelle due posizioni, picco della FC nel primo minuto in piedi (media di 5 battiti), differenza tra le due FC e grafico della FC con lo zero sull'alzata. Sotto restano tutte le analisi in stile Kubios della parte da sdraiato.
- **Lettura**: confronto con la tua media delle 4 settimane precedenti ± 1 DS, da almeno 5 test. In 57 fondisti d'élite seguiti per 4 anni, nei periodi di fatica la FC era più alta di 6 bpm da sdraiati e di 9 in piedi, con HRV più bassa in entrambe le posizioni (Schmitt et al., 2013): quando i quattro indicatori si spostano così PalmHR segnala un possibile affaticamento. Non è una diagnosi. Se alzandoti hai giramenti di testa, siediti e parlane col medico.
- L'alzata si riconosce da quanto ruota la gravità rispetto a prima (oltre 45°): nei 10 volontari mHealth da sdraiati a in piedi la rotazione era di 80–98°, e da sdraiati la direzione non cambiava di più di 5°.

Metodi: correzione e detrending come in Kubios (Tarvainen et al., 2002); misure nel tempo e bande di frequenza secondo la Task Force (1996), spettro di Welch su RR interpolati a 4 Hz con spline cubica (finestre di 300″ sovrapposte al 50%, Hann); Poincaré secondo Brennan et al. (2001); ApEn e SampEn con m = 2 e r = 0,2 DS (Pincus, 1991; Richman e Moorman, 2000); DFA secondo Peng et al. (1995). PNS index = media dei punteggi z di RR medio, RMSSD e SD1 (in % di SD1 + SD2); SNS index = media dei punteggi z di FC media, indice di stress e SD2 (%), rispetto ai valori normali di popolazione a riposo (Nunan et al., 2010); indice di stress = radice dell'indice di Baevsky. Riproducono l'impostazione di Kubios: i valori possono differire leggermente dal software. Prontezza secondo Plews et al. (2013), Vesterinen et al. (2016) ed Esco e Flatt (2014). I test fatti con le versioni precedenti restano nello storico con i soli RMSSD, SDNN e FC.

## Concordanza tra fasce sulla stessa persona

Per una coppia di fasce sulla stessa persona (con «stesso atleta» tutte le coppie, altrimenti le fasce con lo stesso atleta), sui secondi in cui entrambe hanno un dato: bias e limiti di concordanza (Bland e Altman, 1986), errore medio assoluto, MAPE rispetto alla fascia di riferimento, errore tipico (DS delle differenze ÷ √2, Hopkins, 2000), r di Pearson, CCC di Lin (1989) con le categorie di McBride (2005) e bias proporzionale (pendenza della differenza sulla media, linea tratteggiata nel Bland–Altman). Gli intervalli di confidenza trattano i secondi come indipendenti, quindi sono più stretti del reale.

## Consumo

- Le parti che non si vedono non si ridisegnano: contagiri fermi nelle altre schede o fuori dallo schermo, grafici del Lab solo quando sono in vista, schede ferme mentre un grafico o il display le copre a tutto schermo.
- Durante una sessione i grafici si aggiornano ogni secondo (dopo 15′ ogni 2 s, dopo un'ora ogni 5) e solo quelli vicini allo schermo: gli altri si rifanno appena ci arrivi scorrendo.
- Le lancette ridisegnano solo la zona che attraversano, a 60 fotogrammi al secondo nelle corse ampie e 30 per un battito in più o in meno. L'ECG ridisegna solo la striscia intorno al pennino; accelerometro, PPG, giroscopio e magnetometro aggiungono la parte nuova del tracciato e fanno scorrere il resto. La loro scala verticale si allarga subito se il segnale esce e si stringe solo quando avanza spazio, così i numeri a sinistra stanno fermi.
- Aprendo una scheda si vede subito la scheda, poi i grafici uno dopo l'altro, a partire da quelli sullo schermo.
- DFA α1 si calcola man mano durante la sessione, una fascia al secondo: aprendo **Grafici › HRV** o fermando la sessione i conti sono già fatti.

## Schermo intero

Ogni grafico ha il pulsante **⤢**: si apre a schermo intero e ruota in orizzontale, con gli indicatori a sinistra e il grafico a destra. Il pulsante **⤢** nella scheda Sessione apre il **display**: un riquadro per fascia con FC a caratteri grandi, zona, segnale, media, massima e TRIMP, da leggere a distanza durante l'allenamento (con due fasce sulla stessa persona anche la differenza tra le due). Con **Contagiri** mostra i quadranti (vedi *Contagiri*). Si esce con lo stesso pulsante o con il tasto Indietro.

## Carattere

L'app usa **PalmHR Condensed**, un carattere condensato simile a Juventus Fans, derivato da Saira Extra Condensed (SIL Open Font License 1.1, testo in `OFL-font.txt`). Juventus Fans è il carattere proprietario di Juventus e non può essere distribuito con l'app pubblicata: se ne hai una copia (TTF, OTF, WOFF o WOFF2) caricala da **Impostazioni › Carattere**. Il file resta solo su quel telefono; **Font incluso** torna al carattere predefinito.

## Uso

1. **Live**: tocca una casella e Chrome mostra l'elenco delle fasce (inumidisci gli elettrodi e indossala). Per altre fasce tocca le altre caselle. La volta successiva l'app propone di ricollegare l'ultima fascia usata.
2. Scegli atleta e tipo di allenamento, poi **Avvia sessione**. Pausa e Riprendi escludono il tempo di pausa; **⚑ Nuovo giro** segna l'inizio di un nuovo esercizio. Puoi spegnere lo schermo con il tasto di accensione: la registrazione continua (vedi *Registrazione a schermo spento*).
3. Alla fine, **Stop**: la sessione va nello Storico dell'atleta, e grafici e tempi in zona restano consultabili ed esportabili. Inserisci l'RPE in **Grafici › Carico** circa 30′ dopo.

La sessione viene salvata sul telefono ogni 30 secondi, in forma compatta: con 8 fasce lo spazio del browser basta per circa 10 ore, circa 6 con il movimento acceso su tutte. Se chiudi la pagina per errore, la ritrovi riaprendola e puoi continuarla. I secondi senza dato (fascia scollegata, senza contatto o app sospesa) risultano come dati mancanti e non entrano nei tempi in zona.

## Pubblicarla altrove

La cartella funziona su qualsiasi hosting statico in https, per esempio GitHub Pages (repository pubblico, *Settings › Pages*, branch e cartella con questi file) o Netlify Drop (trascina la cartella su app.netlify.com/drop).

## File

| file | contenuto |
|---|---|
| `index.html` | l'app completa, carattere incluso (funziona anche da sola) |
| `manifest.webmanifest`, `sw.js` | installazione come app, apertura dalla copia sul telefono e uso offline |
| `version.json` | versione pubblicata |
| `icon-*.png` | icone |
| `OFL-font.txt` | licenza del carattere incluso |

CSV a 1 Hz: `tempo_s;data_ora;fc_A_bpm;fc_B_bpm;…;zona_A;zona_B;…;giro`, una colonna di FC e una di zona per fascia, dalla A fino all'ultima fascia con dati (almeno A e B; cella vuota = dato assente; zona 0 = sotto Z1). CSV RR: `sensore;data_ora;rr_ms`. TCX: FC al secondo, un giro per esercizio, un file per atleta.

Riferimenti degli indicatori: FCmax dall'età secondo Tanaka et al. (2001), Gellish et al. (2007), Gulati et al. (2010), Nes et al. (2013) e, sotto i 18 anni, Cicone et al. (2019); VO2max da FC a riposo, peso, altezza, età, sesso e attività secondo Jurca et al. (2005), da peso, altezza ed età secondo de Souza e Silva et al. (2018) e, tra 12 e 17 anni, Blanchard et al. (2018, con la correzione del 2019); TRIMP di Edwards (1993), Banister (1991) e Stagno et al. (2007); sRPE di Foster et al. (2001); spesa energetica dalla FC secondo Keytel et al. (2005), stima indicativa; RMSSD con esclusione di RR fuori 300–2000 ms e variazioni tra battiti oltre il 20%; recupero della FC secondo Imai et al. (1994); DFA α1 secondo Peng et al. (1995) e Rogers et al. (2021); Poincaré secondo Brennan et al. (2001); carico nel tempo secondo Williams et al. (2017), Gabbett (2016), Impellizzeri et al. (2020) e Foster (1998); prontezza secondo Plews et al. (2013), Vesterinen et al. (2016) ed Esco e Flatt (2014); concordanza secondo Bland e Altman (1986), Lin (1989), McBride (2005) e Hopkins (2000); movimento nella sessione secondo Schimpchen et al. (2023, [10.5114/biolsport.2023.124850](https://doi.org/10.5114/biolsport.2023.124850)), Akubat et al. (2018, [10.3390/sports6020044](https://doi.org/10.3390/sports6020044)), Shushan et al. (2023, [10.1186/s40798-023-00564-w](https://doi.org/10.1186/s40798-023-00564-w)) e Barak et al. (2011, *J Sports Sci Med* 10(2):369–375); test ortostatico secondo Bourdillon et al. (2017, [10.3389/fnins.2017.00456](https://doi.org/10.3389/fnins.2017.00456)) e Schmitt et al. (2013, [10.1371/journal.pone.0071588](https://doi.org/10.1371/journal.pone.0071588)).
