// Impacchetta tutto in un solo index.html: libreria 3D, mappa, caratteri e worker compresi.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), out = resolve(root, 'dist'), dev = process.argv.includes('--dev');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json')));
const common = { bundle: true, minify: !dev, target: ['chrome100', 'safari16.4', 'firefox110'], format: 'iife', legalComments: 'none', write: false, absWorkingDir: root };

const worker = {
  name: 'worker',
  setup(b) {
    b.onResolve({ filter: /^worker:/ }, a => ({ path: resolve(a.resolveDir, a.path.slice(7)), namespace: 'worker' }));
    b.onLoad({ filter: /.*/, namespace: 'worker' }, async a => { const r = await build({ ...common, entryPoints: [a.path] }); return { contents: r.outputFiles[0].text, loader: 'text' }; });
  },
};
const js = (await build({ ...common, entryPoints: ['src/main.js'], plugins: [worker], define: { __VERSION__: JSON.stringify(pkg.version) } })).outputFiles[0].text;
let css = readFileSync(resolve(root, 'src/style.css'), 'utf8');
const leaflet = readFileSync(resolve(root, 'node_modules/leaflet/dist/leaflet.css'), 'utf8').replace(/url\(images\/[^)]*\)/g, 'none');
css = css.replace(/url\("@fontsource\/([^"]+)"\)/g, (_, p) => `url(data:font/woff2;base64,${readFileSync(resolve(root, 'node_modules/@fontsource', p)).toString('base64')})`);
const min = async s => (await build({ stdin: { contents: s, loader: 'css' }, minify: true, write: false })).outputFiles[0].text;
let html = readFileSync(resolve(root, 'src/index.html'), 'utf8');
html = html.replace('<!--css-->', () => `<style>${dev ? leaflet + css : await_(css)}</style>`).replace('<!--js-->', () => `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`).replaceAll('__VERSION__', pkg.version);
function await_() { return '/*css*/'; }
if (!dev) html = html.replace('/*css*/', (await min(leaflet + css)).replace(/\$/g, '$$$$'));
mkdirSync(out, { recursive: true }); writeFileSync(resolve(out, 'index.html'), html);
const assets = resolve(root, 'src/assets');
for (const f of existsSync(assets) ? readdirSync(assets) : []) if (/\.(png|webmanifest|txt)$/.test(f)) copyFileSync(resolve(assets, f), resolve(out, f));
if (existsSync(resolve(root, 'src/sw.js'))) writeFileSync(resolve(out, 'sw.js'), readFileSync(resolve(root, 'src/sw.js'), 'utf8').replaceAll('__VERSION__', pkg.version));
console.log(`dist/index.html ${(html.length / 1024).toFixed(0)} KB (js ${(js.length / 1024).toFixed(0)} KB)`);
