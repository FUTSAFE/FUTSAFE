# Ramo gh-pages: il sito pubblicato

Ogni cartella è un'app pubblicata su https://futsafe.github.io/FUTSAFE/. Gli indirizzi non vanno cambiati: sono installati sui telefoni.

Davide Palmieri ha chiesto (30 dicembre 2026) che le app si possano usare solo da chi ha il link e le ha installate.

- Prima di ogni push su questo ramo esegui `python3 blocco/applica.py` e includi nel commit i file che cambia. Una pagina ricostruita dai sorgenti non ha il blocco.
- La pagina pubblicata differisce da quella costruita solo per il pezzo tra `<!-- blocco accessi: inizio -->` e `<!-- blocco accessi: fine -->`.
- Il blocco agisce solo su futsafe.github.io: le prove in locale funzionano senza installare niente.
- `taurinense/` è escluso: i giocatori entrano dal browser con nome e PIN.
- Non scrivere qui codici di accesso o dati personali: questi file sono raggiungibili dal sito.

Se il repository diventa privato:

- `taurinense/servizio/Avvio.gs` scarica `Codice.gs` da raw.githubusercontent.com solo quando cambia versione. Da privato quell'indirizzo non risponde: per aggiornare usa https://futsafe.github.io/FUTSAFE/taurinense/servizio/Codice.gs, con lo stesso controllo SHA-256.
- In PalmRide il link alla guida punta a github.com: va spostato su https://futsafe.github.io/FUTSAFE/palmride/LEGGIMI.md alla prossima versione.
