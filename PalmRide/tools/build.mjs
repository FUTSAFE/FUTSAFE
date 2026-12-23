// Impacchetta PalmRide: index.html (pagina, stile, caratteri) e due file di codice, il menu e la grafica 3D.
// uso: node tools/build.mjs [--dev] [--out cartella]
import { build } from 'esbuild';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const arg = process.argv, root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), dev = arg.includes('--dev'), out = resolve(root, arg.includes('--out') ? arg[arg.indexOf('--out') + 1] : 'dist');
const { version } = JSON.parse(readFileSync(resolve(root, 'package.json')));
const common = { bundle: true, minify: !dev, target: ['chrome100', 'safari16.4', 'firefox110'], legalComments: 'none', absWorkingDir: root };
mkdirSync(out, { recursive: true }); for (const f of readdirSync(out)) if (/^(app|mondo|chunk)-.*\.js$/.test(f)) rmSync(resolve(out, f));

const worker = { // il worker delle mappe viaggia come testo dentro il codice del menu
  name: 'worker',
  setup(b) {
    b.onResolve({ filter: /^worker:/ }, a => ({ path: resolve(a.resolveDir, a.path.slice(7)), namespace: 'worker' }));
    b.onLoad({ filter: /.*/, namespace: 'worker' }, async a => { const r = await build({ ...common, format: 'iife', write: false, entryPoints: [a.path] }); return { contents: r.outputFiles[0].text, loader: 'text' }; });
  },
};
const js = await build({ ...common, format: 'esm', splitting: true, metafile: true, entryPoints: { app: 'src/main.js' }, outdir: out, entryNames: `[name]-${version}`, chunkNames: '[name]-[hash]', plugins: [worker], define: { __VERSION__: JSON.stringify(version) } });
const nomi = []; for (const [f, o] of Object.entries(js.metafile.outputs)) nomi.push([basename(f), o.bytes]);

const leaflet = readFileSync(resolve(root, 'node_modules/leaflet/dist/leaflet.css'), 'utf8').replace(/url\(images\/[^)]*\)/g, 'none');
let css = leaflet + readFileSync(resolve(root, 'src/style.css'), 'utf8').replace(/url\("@fontsource\/([^"]+)"\)/g, (_, p) => `url(data:font/woff2;base64,${readFileSync(resolve(root, 'node_modules/@fontsource', p)).toString('base64')})`);
if (!dev) css = (await build({ stdin: { contents: css, loader: 'css' }, minify: true, write: false })).outputFiles[0].text;
const app = `app-${version}.js`, altri = nomi.map(n => n[0]).filter(n => n !== app && js.metafile.outputs[Object.keys(js.metafile.outputs).find(k => k.endsWith(app))].imports.some(i => i.path.endsWith(n) && i.kind === 'import-statement'));
const html = readFileSync(resolve(root, 'src/index.html'), 'utf8').replace('<!--css-->', () => `${altri.map(n => `<link rel="modulepreload" href="${n}">\n`).join('')}<style>${css}</style>`).replace('<!--js-->', () => `<script type="module" src="${app}"></script>`).replaceAll('__VERSION__', version);
writeFileSync(resolve(out, 'index.html'), html);

const assets = resolve(root, 'src/assets'); for (const f of existsSync(assets) ? readdirSync(assets) : []) if (/\.(png|webmanifest|txt)$/.test(f)) copyFileSync(resolve(assets, f), resolve(out, f));
const files = ['index.html', ...nomi.map(n => n[0]), 'manifest.webmanifest', 'palmride-192.png', 'palmride-512.png', 'palmride-maskable-512.png', 'palmride-180.png'];
writeFileSync(resolve(out, 'sw.js'), readFileSync(resolve(root, 'src/sw.js'), 'utf8').replaceAll('__VERSION__', version).replace('__FILES__', JSON.stringify(files)));
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB, ` + nomi.map(([n, b]) => `${n} ${(b / 1024).toFixed(0)} KB`).join(', '));
