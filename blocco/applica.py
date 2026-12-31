#!/usr/bin/env python3
"""Mette il blocco degli accessi nelle pagine pubblicate (ramo gh-pages). Va eseguito dopo ogni aggiornamento di un'app, prima del push:

    python3 blocco/applica.py               inserisce o rinnova il blocco
    python3 blocco/applica.py --controlla   non scrive niente: esce con 1 se manca o è vecchio
    python3 blocco/applica.py --codice      legge un nuovo codice da tastiera (o da stdin), ne salva solo l'impronta e rinnova il blocco

Si può ripetere quante volte si vuole: toglie il blocco precedente e rimette quello attuale. Impostazioni in blocco/blocco.json.
Non tocca il sito taurinense/, che ha già l'accesso con nome e PIN."""
import getpass, hashlib, json, pathlib, re, secrets, sys

QUI = pathlib.Path(__file__).resolve().parent; RADICE = QUI.parent
INIZIO, FINE = '<!-- blocco accessi: inizio -->', '<!-- blocco accessi: fine -->'
ROBOT = '<meta name="robots" content="noindex,nofollow,noarchive">'
APP = {
    'palmhr': {'nome': 'PalmHR', 'icona': 'icon-192.png', 'touch': 'icon-192.png'},
    'palmlab': {'nome': 'PalmLab', 'icona': 'palmlab-192.png', 'touch': 'palmlab-180.png'},
    'palmride': {'nome': 'PalmRide', 'icona': 'palmride-192.png', 'touch': 'palmride-180.png'},
}


def senza(pagina):
    return re.sub(r'\n?' + re.escape(INIZIO) + r'.*?' + re.escape(FINE), '', pagina, flags=re.S)


def con(pagina, dentro):
    pagina, n = re.subn(r'(<meta charset="?utf-8"?\s*/?>)', lambda m: m.group(1) + '\n' + INIZIO + dentro + FINE, senza(pagina), count=1, flags=re.I)
    if n != 1 or pagina.index(INIZIO) > 1000: raise SystemExit('Non trovo dove inserire il blocco: manca <meta charset="utf-8"> in cima alla pagina')
    if re.search(r'<script|<link|http-equiv', pagina[:pagina.index(INIZIO)], re.I): raise SystemExit('Prima del blocco c\'è altro codice: va messo più in basso')
    return pagina


def nuovo_codice():
    """Stessa pulizia che fa la pagina: contano solo lettere e cifre, maiuscole o minuscole è lo stesso"""
    cod = re.sub(r'[^A-Z0-9]', '', (getpass.getpass('Nuovo codice: ') if sys.stdin.isatty() else sys.stdin.read()).upper())
    if len(cod) < 6: raise SystemExit('Codice troppo corto: almeno 6 tra lettere e cifre')
    sale, giri = secrets.token_hex(16), 1000000
    (QUI / 'blocco.json').write_text(json.dumps({'modo': 'codice', 'sale': sale, 'giri': giri, 'impronta': hashlib.pbkdf2_hmac('sha256', cod.encode(), sale.encode(), giri).hex()}, indent=1) + '\n', encoding='utf-8')


def main(scrivi=True):
    imp = json.loads((QUI / 'blocco.json').read_text(encoding='utf-8')); js = (QUI / 'blocco.js').read_text(encoding='utf-8').strip(); cambiati = []
    if imp['modo'] not in ('installa', 'codice') or (imp['modo'] == 'codice' and not re.fullmatch(r'[0-9a-f]{64}', imp.get('impronta', ''))): raise SystemExit('blocco.json non valido')

    def salva(f, nuovo):
        dati = nuovo.encode('utf-8')
        if f.read_bytes() == dati: return
        cambiati.append(str(f.relative_to(RADICE)))
        if scrivi: f.write_bytes(dati)

    for cart, dati in APP.items():
        f = RADICE / cart / 'index.html'
        if not f.exists(): continue
        c = {'id': cart, **dati, 'modo': imp['modo']}
        if imp['modo'] == 'codice': c.update(sale=imp['sale'], giri=imp['giri'], impronta=imp['impronta'])
        nuova = con(f.read_bytes().decode('utf-8'), ROBOT + '\n<script>\n' + js.replace('__CONFIG__', json.dumps(c, ensure_ascii=False)) + '\n</script>'); salva(f, nuova)
        v = f.with_name('version.json')
        if v.exists(): salva(v, re.sub(r'("sha256":\s*")[0-9a-f]{64}"', lambda m: m.group(1) + hashlib.sha256(nuova.encode('utf-8')).hexdigest() + '"', v.read_text(encoding='utf-8')))
        if cart in ('palmlab', 'palmride'):                                    # la copia offline si rinnova solo se cambia sw.js: la firma in fondo lo fa cambiare insieme al blocco
            w = f.with_name('sw.js'); firma = hashlib.sha256((js + json.dumps(c, sort_keys=True)).encode('utf-8')).hexdigest()[:8]
            salva(w, re.sub(r'\n*/\* blocco [0-9a-f]{8} \*/\s*$', '', w.read_text(encoding='utf-8')).rstrip('\n') + f'\n/* blocco {firma} */\n')
    d = RADICE / 'dualhr' / 'index.html'                                       # solo un rimando a PalmHR: basta tenerlo fuori dai motori di ricerca
    if d.exists(): salva(d, con(d.read_bytes().decode('utf-8'), ROBOT))
    print(('Da aggiornare: ' if not scrivi else 'Aggiornati: ') + ', '.join(cambiati) if cambiati else 'Blocco già a posto')
    return bool(cambiati)


if __name__ == '__main__':
    if '--codice' in sys.argv[1:]: nuovo_codice()
    c = '--controlla' in sys.argv[1:]; m = main(not c); sys.exit(1 if c and m else 0)
