# DualHR – web app installabile

Frequenza cardiaca da due fasce Bluetooth in contemporanea (es. Polar + Bryton), grafico live e tempi in Z1–Z5. Funziona con Chrome su Android.

## Perché serve un indirizzo https

Il Bluetooth dal browser (Web Bluetooth) funziona solo se la pagina è aperta da un indirizzo `https://` in Chrome. Non funziona aprendo il file dall'anteprima di altre app né su iPhone/iPad. Basta pubblicare questa cartella una volta, gratis.

### Opzione 1 – GitHub Pages (link permanente)

1. Su github.com: **New repository** → nome `dualhr` → **Public** → Create.
2. **uploading an existing file** → carica tutti i file di questa cartella → **Commit changes**.
3. **Settings › Pages** → Source: *Deploy from a branch* → Branch `main`, cartella `/ (root)` → **Save**.
4. Dopo 1–2 minuti l'app è su `https://<tuo-utente>.github.io/dualhr/`.

### Opzione 2 – Netlify Drop

Da PC apri app.netlify.com/drop e trascina la cartella `DualHR`. Ricevi subito un link `https://….netlify.app`; per tenerlo nel tempo crea l'account gratuito e conferma il sito.

## Installarla sul telefono

Apri il link con **Chrome** → menu **⋮** → **Installa app** (o *Aggiungi a schermata Home*). Si apre a schermo intero con la sua icona e funziona anche offline (il Bluetooth va comunque acceso).

## Uso

1. **Live › Connetti** sul sensore A: Chrome mostra l'elenco delle fasce (inumidisci gli elettrodi e indossala). Ripeti per il sensore B. Alla volta successiva propone di ricollegare l'ultima fascia.
2. **Avvia sessione**. Pausa e Riprendi escludono il tempo di pausa. Durante la sessione lo schermo resta acceso: tieni Chrome in primo piano.
3. **Zone**: tempi e % in Z1–Z5 (più *sotto Z1*) per ciascuna fascia, FC media/max/min, concordanza A − B. **Esporta CSV**, **Esporta RR** (per Kubios), **Condividi**.
4. **Impostazioni**: FCmax, FC a riposo, modello (% FCmax, Karvonen, soglie in bpm), un profilo o due atleti.

La sessione viene salvata sul telefono ogni 30 secondi: se chiudi la pagina per errore, la ritrovi riaprendola. Se la pagina resta sospesa (schermo spento, altra app in primo piano), quei secondi risultano come dati mancanti e non entrano nei tempi in zona.

## File

| file | contenuto |
|---|---|
| `index.html` | l'app completa (funziona anche da sola) |
| `manifest.webmanifest`, `sw.js` | installazione come app e uso offline |
| `icon-*.png` | icone |

CSV a 1 Hz: `tempo_s;data_ora;fc_A_bpm;fc_B_bpm;zona_A;zona_B` (cella vuota = dato assente; zona 0 = sotto Z1). CSV RR: `sensore;data_ora;rr_ms`.
