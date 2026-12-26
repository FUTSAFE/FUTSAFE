"""Costruisce PalmLab in dist/palmlab: pagina, script compresso, service worker, manifest, icone, sorgenti.
Uso: build.py [--leggibile]   Serve esbuild (npm i esbuild) in $ESBUILD o nel PATH; senza, lo script resta leggibile."""
import base64, hashlib, json, os, pathlib, re, shutil, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent; SRC = R/'src'; OUT = R/'dist'/'palmlab'; OUT.mkdir(parents=True, exist_ok=True)
ORDER = ['core.js', 'vbt.js', 'drop.js', 'ble.js', 'snoop.js', 'jump.js', 'jumpstat.js', 'test.js', 'demo.js', 'calls.js', 'charts.js', 'io.js', 'fix.js', 'ready.js', 'app.js', 'views.js', 'extra.js', 'dropview.js', 'jumpview.js', 'readyview.js', 'fixview.js', 'testview.js', 'main.js']
ICONS = ['palmlab-48.png', 'palmlab-180.png', 'palmlab-192.png', 'palmlab-512.png', 'palmlab-maskable-512.png']
esb = os.environ.get('ESBUILD') or shutil.which('esbuild'); plain = '--leggibile' in sys.argv or not esb
def mini(txt, kind):
    if plain: return txt
    return subprocess.run([esb, '--minify', '--charset=utf8', '--target=chrome100', '--loader=' + kind, '--log-level=error'], input=txt, capture_output=True, text=True, check=True).stdout.strip()
faces = ''.join("@font-face{font-family:'PalmTeko';font-style:normal;font-weight:%d;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, base64.b64encode((SRC/'fonts'/f'teko-{w}.woff2').read_bytes()).decode()) for w in (500, 600))
page = (SRC/'index.src.html').read_text(); ver = re.search(r"VERSION: '([\d.]+)'", (SRC/'app.js').read_text()).group(1)
js = mini('\n'.join((SRC/f).read_text() for f in ORDER), 'js')
for f in sorted((SRC/'suoni').glob('*.mp3')): assert js.count(f'@{f.stem}@') == 1, f; js = js.replace(f'@{f.stem}@', base64.b64encode(f.read_bytes()).decode())
css = '\n'.join(re.findall(r'<style>(.*?)</style>', page, re.S)); page = re.sub(r'<style>.*?</style>\n?', '', page, flags=re.S); css = mini(css, 'css')
head = mini((SRC/'size.js').read_text(), 'js').strip()  # grandezza sul telefono: prima che si disegni la pagina, dopo gli stili
swt = (SRC/'sw.src.js').read_text(); build = ver + '-' + hashlib.sha256((js + css + page + faces + swt + head).encode()).hexdigest()[:8]
js = js.replace('@BUILD@', build); name = f'palmlab-{build}.js'
for old in OUT.glob('palmlab-*.js'): old.unlink()
(OUT/name).write_text(js)
# se il server ha già la pagina ma non ancora lo script (o viceversa) si riprova da soli, al massimo quattro volte
RETRY = "try{var n=+sessionStorage.plRetry||0;if(n<4){sessionStorage.plRetry=n+1;setTimeout(function(){location.reload()},4000)}}catch(e){}document.addEventListener('DOMContentLoaded',function(){var t=document.getElementById('toast');t.textContent='PalmLab si sta aggiornando: riprovo tra pochi secondi';t.hidden=false})"
page = page.replace('</head>', f'<style>{faces}{css}</style>\n<script>{head}</script>\n<script defer src="{name}" onerror="{RETRY}"></script>\n</head>').replace('<!--@SCRIPTS-->\n', '').replace('<html lang="it">', f'<html lang="it" data-build="{build}">')
(OUT/'index.html').write_text(page)
for f in ICONS: shutil.copy(R/'icon'/'out'/f, OUT/f)
shutil.copy(SRC/'fonts'/'OFL.txt', OUT/'OFL-Teko.txt'); shutil.copy(SRC/'LEGGIMI.md', OUT/'LEGGIMI.md')
ico = lambda f, s, p: {"src": f, "sizes": f"{s}x{s}", "type": "image/png", "purpose": p}
man = {"name": "PalmLab", "short_name": "PalmLab", "description": "Velocità del bilanciere con l'encoder Queling VBT01 e test di salto con le barre a infrarossi Queling GT01.", "lang": "it", "dir": "ltr", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any", "background_color": "#000000", "theme_color": "#000000", "categories": ["sports", "fitness"], "launch_handler": {"client_mode": ["focus-existing", "auto"]},
       "icons": [ico('palmlab-192.png', 192, 'any'), ico('palmlab-512.png', 512, 'any'), ico('palmlab-maskable-512.png', 512, 'maskable')],
       "shortcuts": [{"name": n, "url": './#' + h, "icons": [ico('palmlab-192.png', 192, 'any')]} for n, h in (('Live', 'live'), ('Salti', 'jump'), ('Readiness', 'ready'), ('Storico', 'history'))]}
(OUT/'manifest.webmanifest').write_text(json.dumps(man, ensure_ascii=False, indent=1))
(OUT/'sw.js').write_text(swt.replace('@BUILD@', build).replace('@FILES@', json.dumps([name, 'manifest.webmanifest'] + ICONS)))
print(build, '| pagina', round((OUT/'index.html').stat().st_size/1024), 'KB, script', round((OUT/name).stat().st_size/1024), 'KB', '(leggibile)' if plain else '(compresso)')
