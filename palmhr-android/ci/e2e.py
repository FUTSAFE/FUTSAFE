"""Prova completa su emulatore Android con una fascia Polar H10 virtuale. Uso: e2e.py <apk> <trasporto bumble> <cartella risultati>"""
import asyncio, json, os, re, subprocess, sys, time, traceback, urllib.request
import websocket
from bumble.transport import open_transport
from strap import Strap

PKG = 'io.github.futsafe.palmhr'
APK, TRANSPORT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
good, bad = [], []


def check(c, what):
    (good if c else bad).append(what)
    print(('OK    ' if c else 'ERRORE ') + what, flush=True)


def adb(*a, t=90): return subprocess.run(['adb', *a], capture_output=True, text=True, timeout=t).stdout.strip()
def sh(cmd, t=90): return adb('shell', cmd, t=t)
def shot(n):
    with open(f'{OUT}/{n}.png', 'wb') as f: f.write(subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True, timeout=60).stdout)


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
    sh('input keyevent KEYCODE_APP_SWITCH'); time.sleep(2.5); shot('recenti')
    sh(f'input swipe {w // 2} {h // 2} {w // 2} {h // 20} 220'); time.sleep(2)
    if not tasks(): return 'con il gesto'
    m = re.search(r'Recent #\d+: Task\{\w+ #(\d+)[^\n]*' + re.escape(PKG), sh('dumpsys activity recents'))
    if m: sh(f'am stack remove {m[1]}'); time.sleep(1.5)
    return 'con il comando' if not tasks() else 'non riuscita'


def flow(strap, call):
    check('Success' in adb('install', '-r', APK, t=240), 'installazione')
    launch()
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
    shot('06_riaperta')
    # ECG
    page.click('#ecg0'); time.sleep(8)
    k = page.text('#k-lecg'); check(re.match(r'14[0-4]bpm', k or ''), 'ECG in diretta: ' + str(k)); check(strap.cmds[:2] == ['01 00', '02 00 00 01 82 00 01 01 0e 00'], 'comandi alla fascia: ' + str(strap.cmds[:2])); shot('07_ecg')
    page.click('#t-live'); time.sleep(1); check(until(lambda: '03 00' in strap.cmds, 8), 'uscendo dal Lab l’ECG si ferma')
    page.click('#dispOpen'); time.sleep(3); shot('08_display'); page.js('palmBack()'); time.sleep(1)
    # stop ed esportazione
    page.click('#b2'); page.click('#dlgA button:last-child'); time.sleep(2)
    check(not foreground() and note()[0] == '', 'con Stop servizio e notifica spariscono')
    page.click('#t-zone'); page.click('#xCsv'); time.sleep(3)
    f = sh('ls /sdcard/Download/PalmHR/').split('\n')[-1]; csv = sh(f'cat "/sdcard/Download/PalmHR/{f}"').splitlines()
    head = csv[0].split(';'); c = next((i for i, x in enumerate(head) if x.startswith('fc_A')), -1); v = [int(r.split(';')[c] or 0) for r in csv[1:] if r]
    miss = [i for i, x in enumerate(v) if x <= 0]
    check(len(v) > 200 and len(miss) <= 26, f'CSV in Download: {f}, {len(v)} secondi, {len(miss)} senza dato (la fascia è mancata 12 s)')
    check(all(130 <= x <= 155 for x in v if x > 0), 'valori di FC corretti'); print('   secondi senza dato:', miss)
    shot('09_zone')
    # chiusura senza sessione: non resta niente in esecuzione
    swipe_away(); time.sleep(2); check(until(lambda: strap.connection is None, 12), 'chiusa senza sessione: la fascia viene scollegata')
    launch(); check(until(page.open, 40) and until(lambda: page.js("typeof palmBack") == 'function', 30), 'nuova apertura')
    page.click('#t-hist'); time.sleep(2); check(page.js("document.querySelectorAll('#hList .hi').length") == 1, 'la sessione è nello Storico'); shot('10_storico')


async def main():
    async with await open_transport(TRANSPORT) as tr:
        strap = Strap(tr.source, tr.sink)
        await strap.start()
        loop = asyncio.get_running_loop()
        try: await asyncio.to_thread(flow, strap, lambda c: asyncio.run_coroutine_threadsafe(c, loop).result(60))
        except Exception: traceback.print_exc(); bad.append('prova interrotta'); shot('errore')
    print('--- registro dell’app'); print(adb('logcat', '-d', '-v', 'time', 'PalmHR:V', 'AndroidRuntime:E', 'BtGatt.GattService:W', '*:S')[-7000:])
    print(f'\nEmulatore: superati {len(good)}, falliti {len(bad)}'); [print('  -', b) for b in bad]
    os._exit(1 if bad else 0)

asyncio.run(main())
