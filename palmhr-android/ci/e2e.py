"""Prove su emulatore Android. Uso: e2e.py <apk> <trasporto bumble> <cartella risultati> <completa | aggiornamenti | base | pulsanti | firmata>
completa: con una fascia Polar H10 virtuale; aggiornamenti: interfaccia scaricata da un server locale; base: demo, senza Bluetooth; firmata: l'APK da distribuire, dove gli strumenti per sviluppatori sono chiusi."""
import asyncio, hashlib, http.server, json, os, re, subprocess, sys, time, traceback, threading, urllib.request
import websocket
from bumble.transport import open_transport
from strap import Strap

PKG = 'io.github.futsafe.palmhr'
APK, TRANSPORT, OUT, PART = sys.argv[1:5]
os.makedirs(OUT, exist_ok=True)
good, bad = [], []


def check(c, what):
    (good if c else bad).append(what)
    print(('OK    ' if c else 'ERRORE ') + what, flush=True)


def adb(*a, t=90):
    try: return subprocess.run(['adb', *a], capture_output=True, text=True, timeout=t).stdout.strip()
    except subprocess.TimeoutExpired: print('   (adb non risponde: ' + ' '.join(a)[:60] + ')', flush=True); return ''
def sh(cmd, t=90): return adb('shell', cmd, t=t)
def shot(n):
    try: b = subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True, timeout=60).stdout
    except subprocess.TimeoutExpired: return
    with open(f'{OUT}/{n}.png', 'wb') as f: f.write(b)


def until(f, t=30, every=.5):
    end = time.time() + t
    while time.time() < end:
        try:
            v = f()
            if v: return v
        except Exception as e: last = e
        time.sleep(every)
    return None


class Page:
    """La pagina dentro l'app, comandata dagli strumenti per sviluppatori della WebView (solo nella versione di prova)."""
    ws, n = None, 0

    def open(self):
        pid = sh(f'pidof {PKG}').split()[0]
        adb('forward', 'tcp:9333', f'localabstract:webview_devtools_remote_{pid}')
        l = json.load(urllib.request.urlopen('http://127.0.0.1:9333/json', timeout=10))
        self.ws = websocket.create_connection(next(x for x in l if x.get('type') == 'page')['webSocketDebuggerUrl'], timeout=25, suppress_origin=True)
        return True

    def js(self, e):
        self.n += 1
        self.ws.send(json.dumps({'id': self.n, 'method': 'Runtime.evaluate', 'params': {'expression': e, 'returnByValue': True, 'awaitPromise': True, 'userGesture': True}}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get('id') == self.n:
                r = m.get('result', {})
                if 'exceptionDetails' in r: raise RuntimeError(r['exceptionDetails'].get('exception', {}).get('description', 'js'))
                return r.get('result', {}).get('value')

    def click(self, q): return self.js(f"document.querySelector({json.dumps(q)}).click()")
    def text(self, q): return self.js(f"document.querySelector({json.dumps(q)}).textContent")


page = Page()


def ui():
    """Elementi dell'interfaccia di sistema: testo, id e centro."""
    x = sh('uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; cat /sdcard/ui.xml')
    out = []
    for m in re.finditer(r'<node [^>]*>', x):
        a = dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(0)))
        b = list(map(int, re.findall(r'\d+', a.get('bounds', ''))))
        if len(b) == 4: out.append((a.get('text', ''), a.get('resource-id', ''), (b[0] + b[2]) // 2, (b[1] + b[3]) // 2))
    return out


def tap(what, t=25):
    e = until(lambda: next((q for q in ui() if re.search(what, q[0]) or re.search(what, q[1])), None), t, 1)
    if e: sh(f'input tap {e[2]} {e[3]}')
    return e


def note():
    """Titolo e testo della notifica dell'app, vuoti se non c'è."""
    d = sh('dumpsys notification --noredact')
    i = d.find(f'pkg={PKG}')
    if i < 0: return '', ''
    part = d[i:i + 6000]
    g = lambda k: (re.search(k + r'=\w+ \((.*?)\)\n', part) or [None, ''])[1]
    return g('android.title'), g('android.text')


def seconds(title):
    m = re.search(r'(?:(\d+):)?(\d\d):(\d\d)', title)
    return int(m[1] or 0) * 3600 + int(m[2]) * 60 + int(m[3]) if m else -1


def foreground(): return 'isForeground=true' in sh(f'dumpsys activity services {PKG}')
def tasks(): return len(re.findall(r'Recent #\d+.*' + re.escape(PKG), sh('dumpsys activity recents')))
def launch(): sh(f'am start -W -n {PKG}/.MainActivity')


def swipe_away():
    """Chiude l'app dalle recenti con il gesto dell'utente; se il lanciatore non collabora, con il comando equivalente."""
    w, h = map(int, re.findall(r'(\d+)x(\d+)', sh('wm size'))[-1])
    for k in range(3):
        sh('input keyevent KEYCODE_APP_SWITCH'); time.sleep(3)
        if k == 0: shot('recenti')
        sh(f'input swipe {w // 2} {h * 6 // 10} {w // 2} {h // 20} {(160, 300, 90)[k]}'); time.sleep(2.5)
        if not tasks(): sh('input keyevent KEYCODE_HOME'); return 'con il gesto'
        sh('input keyevent KEYCODE_HOME'); time.sleep(1)
    m = re.search(r'Recent #\d+: Task\{\w+ #(\d+)[^\n]*' + re.escape(PKG), sh('dumpsys activity recents'))
    if m: sh(f'am stack remove {m[1]}'); time.sleep(1.5)
    return 'con il comando' if not tasks() else 'non riuscita'


def start():
    check('Success' in adb('install', '-r', APK, t=240), 'installazione')
    launch()


def flow(strap, call):
    start()
    check(until(page.open, 60), 'pagina raggiungibile')
    check(until(lambda: page.js("typeof palmBack") == 'function', 40), 'interfaccia avviata')
    print('  ', page.js('navigator.userAgent')); print('  ', page.js('PalmNative.info()'))
    shot('01_avvio')
    # collegamento: permesso, scelta della fascia
    page.click('#act0')
    check(tap('permission_allow_button$|^Allow$'), 'richiesta del permesso «Dispositivi nelle vicinanze»')
    e = until(lambda: next((q for q in ui() if 'Polar H10 VIRTUALE' in q[0]), None), 40, 1)
    shot('02_scelta')
    check(e, 'la fascia compare nell’elenco')
    if e: sh(f'input tap {e[2]} {e[3]}')
    check(until(lambda: page.text('#st0') == 'Connesso · RR', 40), 'fascia collegata: ' + str(page.text('#st0')))
    check(until(lambda: 'batteria 82%' in page.text('#nm0'), 15), 'batteria letta: ' + str(page.text('#nm0')))
    check(until(lambda: 'dBm' in page.js("document.getElementById('sig0').title"), 15), 'intensità radio: ' + str(page.js("document.getElementById('sig0').title")))
    shot('03_live')
    page.click('#viewSeg [data-v=tach]'); time.sleep(2.5); shot('04_contagiri'); page.click('#viewSeg [data-v=num]')
    # sessione
    page.click('#b1')
    tap('permission_allow_button$|^Allow$', 12)
    check(until(foreground, 15), 'servizio in primo piano attivo')
    check(until(lambda: seconds(note()[0]) >= 3 and 'bpm' in note()[1], 25), 'notifica con tempo e FC: ' + ' | '.join(note()))
    pid = sh(f'pidof {PKG}')
    # tasto Indietro: in secondo piano, senza chiudersi
    sh('input keyevent KEYCODE_BACK'); time.sleep(2)
    check(PKG not in (re.search(r'(?:topResumedActivity|mResumedActivity)[^\n]*', sh('dumpsys activity activities')) or [''])[0], 'Indietro porta l’app in secondo piano')
    launch(); time.sleep(2)
    # chiusa dalle recenti
    how = swipe_away()
    check(tasks() == 0, 'app chiusa dalle recenti (' + how + ')')
    sh('input keyevent KEYCODE_HOME')
    a = seconds(note()[0]); time.sleep(15); t, x = note(); b = seconds(t)
    check(12 <= b - a <= 20 and 'bpm' in x, f'ad app chiusa la registrazione avanza: {a} → {b} s, {x}')
    check(sh(f'pidof {PKG}') == pid and foreground(), 'processo e servizio sempre gli stessi')
    sh('cmd statusbar expand-notifications'); time.sleep(2.5); shot('05_notifica')
    if tap('^Pausa$', 10):
        check(until(lambda: note()[0].startswith('In pausa'), 8), 'pausa dalla notifica: ' + note()[0]); tap('^Riprendi$', 10)
        check(until(lambda: note()[0].startswith('Registrazione'), 8), 'ripresa dalla notifica: ' + note()[0])
    else: check(False, 'pulsante Pausa nella notifica')
    sh('cmd statusbar collapse')
    # schermo spento e risparmio energetico profondo, con la fascia che si perde per 12 secondi
    sh('dumpsys battery unplug'); sh('input keyevent KEYCODE_SLEEP'); time.sleep(3); print('  ', sh('dumpsys deviceidle force-idle'))
    a, n0 = seconds(note()[0]), strap.connections
    time.sleep(35); call(strap.drop(12)); ok = until(lambda: strap.connections > n0, 60); time.sleep(40)
    t, x = note(); b = seconds(t)
    check(ok, 'fascia ricollegata da sola a schermo spento e app chiusa'); check(b - a >= 80 and 'bpm' in x, f'a schermo spento in Doze la registrazione avanza: {a} → {b} s, {x}')
    print('  ', 'doze:', sh('dumpsys deviceidle get deep')); sh('dumpsys deviceidle unforce'); sh('dumpsys battery reset'); sh('input keyevent KEYCODE_WAKEUP'); sh('wm dismiss-keyguard'); time.sleep(2)
    # riapertura: la stessa pagina, con la sessione in corso
    launch(); time.sleep(3)
    check(page.text('#st0') == 'Connesso · RR' and page.text('#b1') == 'Pausa' and abs(seconds(page.text('#timer')) - seconds(note()[0])) <= 3, 'riaperta: sessione ancora in corso, ' + page.text('#timer'))
    print('  ', 'messaggio:', page.text('#toast'), '| finestra:', page.js("document.getElementById('dlg').open ? document.getElementById('dlgM').textContent : 'nessuna'"))
    shot('06_riaperta')
    # ECG
    page.click('#ecg0'); time.sleep(8)
    k = page.text('#k-lecg'); check(re.match(r'14[0-4]bpm', k or ''), 'ECG in diretta: ' + str(k)); check(strap.cmds[:2] == ['01 00', '02 00 00 01 82 00 01 01 0e 00'], 'comandi alla fascia: ' + str(strap.cmds[:2])); shot('07_ecg')
    page.click('#t-live'); time.sleep(1); check(until(lambda: '03 00' in strap.cmds, 8), 'uscendo dal Lab l’ECG si ferma')
    if page.js("document.getElementById('dlg').open"): print('   avviso al rientro:', page.text('#dlgM')); page.js('palmBack()')
    page.click('#dispOpen'); time.sleep(3); shot('08_display'); print('   avviso di sistema sullo schermo intero:', bool(tap('^Got it$', 8))); time.sleep(1.5); shot('08_display_b')
    sh('input keyevent KEYCODE_BACK'); time.sleep(1.5)
    check(page.js("document.getElementById('disp').hidden"), 'il tasto Indietro chiude il display')
    # stop ed esportazione
    page.click('#b2'); page.click('#dlgA button:last-child'); time.sleep(2)
    check(not foreground() and note()[0] == '', 'con Stop servizio e notifica spariscono')
    page.click('#t-zone'); page.click('#xCsv'); time.sleep(3)
    f = sh('ls /sdcard/Download/PalmHR/').split('\n')[-1]; csv = sh(f'cat "/sdcard/Download/PalmHR/{f}"').splitlines()
    head = csv[0].split(';'); c = next((i for i, x in enumerate(head) if x.startswith('fc_A')), -1); v = [int(r.split(';')[c] or 0) for r in csv[1:] if r]
    miss = [i for i, x in enumerate(v) if x <= 0]
    check(len(v) > 120 and 8 <= len(miss) <= 20, f'CSV in Download: {f}, {len(v)} secondi, {len(miss)} senza dato (la fascia è mancata 12 s)')
    check(all(130 <= x <= 155 for x in v if x > 0), 'valori di FC corretti'); print('   secondi senza dato:', miss)
    shot('09_zone')
    # chiusura senza sessione: non resta niente in esecuzione
    swipe_away(); time.sleep(2); check(until(lambda: strap.connection is None, 12), 'chiusa senza sessione: la fascia viene scollegata')
    launch(); check(until(page.open, 40) and until(lambda: page.js("typeof palmBack") == 'function', 30), 'nuova apertura')
    page.click('#t-hist'); time.sleep(2); check(page.js("document.querySelectorAll('#hList .hi').length") == 1, 'la sessione è nello Storico'); shot('10_storico')


def end():
    sys.stdout.flush()
    print('--- registro dell’app'); print(adb('logcat', '-d', '-v', 'time', 'PalmHR:V', 'AndroidRuntime:E', 'BtGatt.GattService:W', '*:S')[-6000:])
    print(f'\nEmulatore: superati {len(good)}, falliti {len(bad)}'); [print('  -', b) for b in bad]
    sys.stdout.flush(); os._exit(1 if bad else 0)


class Site(http.server.SimpleHTTPRequestHandler):
    files = {}
    def do_GET(self):
        b = self.files.get(self.path.split('?')[0])
        self.send_response(200 if b else 404); self.end_headers(); self.wfile.write(b or b'')
    def log_message(self, *a): print('   server:', self.path, flush=True)


def updates():
    """Interfaccia nuova scaricata e applicata; una rotta viene scartata; una con l'impronta sbagliata non si usa."""
    www = '../app/src/main/assets/www/'
    html = open(www + 'index.html', encoding='utf-8').read(); own = json.load(open(www + 'version.json'))['build']
    def publish(build, body, sha=None):
        b = body.encode(); Site.files = {'/index.html': b, '/version.json': json.dumps({'v': f'prova {build}', 'build': build, 'bridge': 1, 'sha256': sha or hashlib.sha256(b).hexdigest()}).encode()}
    def reopen():
        sh(f'am force-stop {PKG}'); time.sleep(1); sh(f'am start -W -n {PKG}/.MainActivity --es base http://10.0.2.2:8099/')
        return until(page.open, 40) and until(lambda: page.js("typeof palmBack") == 'function', 30)
    title = lambda: page.js('document.title')
    srv = http.server.ThreadingHTTPServer(('0.0.0.0', 8099), Site); threading.Thread(target=srv.serve_forever, daemon=True).start()
    new = html.replace('<title>PalmHR', '<title>NUOVA PalmHR', 1); assert new != html
    adb('install', '-r', APK, t=240)
    publish(own + 1, new); check(reopen() and not title().startswith('NUOVA'), 'prima apertura: interfaccia inclusa')
    page.js("localStorage.setItem('prova','42')")
    check(until(lambda: 'già sul telefono' in page.text('#dlgM') and page.js("document.getElementById('dlg').open"), 40), 'avviso di versione nuova: ' + page.text('#dlgM')); time.sleep(4); shot('u1_avviso')
    page.click('#dlgA button:last-child'); time.sleep(3); until(page.open, 20)
    check(until(lambda: title().startswith('NUOVA'), 20), 'applicata: ' + str(title())); check(page.js("localStorage.getItem('prova')") == '42', 'i dati restano')
    check(reopen() and title().startswith('NUOVA'), 'resta anche alla riapertura')
    publish(own + 2, '<html><title>NUOVA rotta</title><body>rotta</body></html>'); check(reopen(), 'versione rotta pubblicata'); time.sleep(8)
    check(reopen() and not title().startswith('NUOVA'), 'versione rotta scartata, si torna a quella inclusa: ' + str(title())); time.sleep(6)
    check(reopen() and not title().startswith('NUOVA') and page.js("localStorage.getItem('prova')") == '42', 'e non si riprova con la stessa')
    publish(own + 3, new, 'f' * 64); reopen(); time.sleep(8); check(reopen() and not title().startswith('NUOVA'), 'impronta sbagliata: non si usa')
    publish(own + 4, new); reopen(); time.sleep(8)                     # chiusa subito due volte: la versione buona non va scartata
    for _ in range(2): sh(f'am force-stop {PKG}'); sh(f'am start -n {PKG}/.MainActivity'); time.sleep(.6)
    check(reopen() and title().startswith('NUOVA'), 'dopo una rotta, quella successiva si applica anche se l’app è stata chiusa subito')


def base():
    """Senza Bluetooth: con una WebView troppo vecchia spiega cosa fare, altrimenti demo registrata ad app chiusa ed esportata."""
    start(); until(page.open, 60); time.sleep(6)
    ver = page.js('navigator.userAgent'); print('  ', ver); shot('b1')
    if page.js('typeof window.palmBack') != 'function':
        check(any('Android System WebView' in q[0] for q in ui()), 'WebView troppo vecchia: l’app dice di aggiornarla'); return
    check(True, 'interfaccia avviata'); page.click('#act0'); time.sleep(3)
    print('   ricerca senza Bluetooth:', page.text('#dlgM'), [q[0] for q in ui() if q[0]][:6]); tap('permission_deny_button|^Deny$', 6); time.sleep(1); shot('b2')
    if page.js("document.getElementById('dlg').open"): page.js('palmBack()')
    page.click('#demoStart'); time.sleep(3); page.click('#b1'); time.sleep(4); check(foreground() and 'bpm' in note()[1], 'demo registrata: ' + ' | '.join(note()))
    how = swipe_away(); a = seconds(note()[0]); time.sleep(15); b = seconds(note()[0]); check(tasks() == 0 and 12 <= b - a <= 20, f'ad app chiusa ({how}) avanza: {a} → {b} s')
    launch(); time.sleep(3); shot('b3'); page.click('#b2'); page.click('#dlgA button:last-child'); time.sleep(2); check(not foreground(), 'fermata con Stop')
    page.click('#t-zone'); page.click('#xCsv'); tap('permission_allow_button$|^Allow$', 6); time.sleep(3); check('.csv' in sh('ls /sdcard/Download/PalmHR/'), 'CSV in Download: ' + sh('ls /sdcard/Download/PalmHR/'))


def buttons():
    """Pulsanti della notifica: quante volte rispondono al primo tocco, e che cosa registra il sistema."""
    start(); until(page.open, 60); until(lambda: page.js('typeof palmBack') == 'function', 30)
    page.click('#demoStart'); time.sleep(3); page.click('#b1'); tap('permission_allow_button$|^Allow$', 12); time.sleep(4)
    for phase in ('app in secondo piano', 'app chiusa dalle recenti'):
        if phase[4] == 'c': launch(); time.sleep(2); print('   ', 'chiusa', swipe_away())
        z = phase[4]; sh('input keyevent KEYCODE_HOME'); time.sleep(1); sh('cmd statusbar expand-notifications'); time.sleep(3); shot(z + '0'); n = 0
        for k in range(12):
            e = next((q for q in ui() if re.search('^(Pausa|Riprendi)$', q[0])), None); before = note()[0]
            if not e: print('   ', k, 'pulsante non trovato'); shot(f'{z}{k + 1}'); time.sleep(1); continue
            t = sh('date +%T.%N')[:12]; sh(f'input tap {e[2]} {e[3]}' if k % 2 == 0 else f'input swipe {e[2]} {e[3]} {e[2]} {e[3]} 90')
            want = 'In pausa' if e[0] == 'Pausa' else 'Registrazione'
            ok = bool(until(lambda: note()[0].startswith(want), 5, .3)); n += ok
            print('   ', k, t, 'tocco' if k % 2 == 0 else 'pressione 90 ms', e, before, '→', note()[0], 'OK' if ok else 'NON RISPONDE', flush=True)
            if not ok: shot(f'{z}{k + 1}')
            time.sleep(1.3)
        check(n == 12, f'{phase}: i pulsanti della notifica rispondono {n} volte su 12 al primo tocco')
        sh('cmd statusbar collapse'); time.sleep(1)
    print('--- eventi'); print('\n'.join(l for l in adb('logcat', '-b', 'events', '-d', '-v', 'time').splitlines() if re.search('notification_action|notification_clicked|notification_panel', l))[-5000:])
    print('--- sistema'); print('\n'.join(l for l in adb('logcat', '-d', '-v', 'time').splitlines() if re.search('palmhr|PendingIntent', l, re.I) and not re.search('chromium|cr_|AppsFilter|NotificationListener|ImeTracker|WindowManager|AiAi', l))[-5000:])


def signed():
    start(); time.sleep(8); shot('f1_avvio')
    t = until(lambda: [q[0] for q in ui() if q[0]] if any('Avvia sessione' in q[0] for q in ui()) else None, 40, 2) or []
    check(t, 'interfaccia avviata nella versione firmata: ' + ', '.join(t[:9]))
    d = sh(f'dumpsys package {PKG}'); print('  ', re.findall(r'versionName=\S+|versionCode=\d+|flags=\[[^\]]*\]', d)[:4]); check('DEBUGGABLE' not in d, 'non è una versione di prova')
    check('Success' in adb('install', '-r', APK, t=240), 'si installa sopra se stessa, come un aggiornamento')
    launch(); tap('^Prova la demo$|Prova la demo', 25); time.sleep(4); shot('f2_demo'); check(any('Demo' in q[0] for q in ui()), 'demo avviata')


async def main():
    if PART != 'completa':
        try: await asyncio.to_thread({'aggiornamenti': updates, 'base': base, 'firmata': signed, 'pulsanti': buttons}[PART])
        except Exception: traceback.print_exc(); bad.append('prova interrotta'); shot('errore')
        end()
    async with await open_transport(TRANSPORT) as tr:
        strap = Strap(tr.source, tr.sink)
        await strap.start()
        loop = asyncio.get_running_loop()
        try: await asyncio.to_thread(flow, strap, lambda c: asyncio.run_coroutine_threadsafe(c, loop).result(60))
        except Exception: traceback.print_exc(); bad.append('prova interrotta'); shot('errore')
    end()

asyncio.run(main())
