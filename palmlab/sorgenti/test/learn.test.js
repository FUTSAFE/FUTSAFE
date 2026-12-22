/* formati del tappeto: testo, pacchetti senza byte di tipo, contatore in testa */
const load = require('./load.js'); const PL = load(['core.js', 'vbt.js', 'ble.js', 'jump.js', 'demo.js']); const J = PL.J || PL.Jump || PL;
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'KO   ') + m); if (!c) bad++; };
const enc = s => Uint8Array.from(Buffer.from(s, 'latin1'));
const H = [28.4, 33.9, 41.2, 36.6], tf = h => Math.round(PL.J.tfFromH(h / 100) * 1000);
const cases = {
  'testo ms e cm': (h, i) => enc(`T=${tf(h)},H=${h.toFixed(1)}\r\n`),
  'testo secondi': (h, i) => enc(`${(tf(h) / 1000).toFixed(3)};${i + 1}\n`),
  'solo valore u16le': (h, i) => Uint8Array.of(tf(h) & 255, tf(h) >> 8),
  'contatore in testa': (h, i) => Uint8Array.of(i + 1, 0xA5, tf(h) & 255, tf(h) >> 8, 0),
  'altezza mm u16be': (h, i) => { const v = Math.round(h * 10); return Uint8Array.of(0xA5, 0x01, v >> 8, v & 255, i); }
};
for (const [name, f] of Object.entries(cases)) {
  const r = PL.J.learn(H.slice(0, 3).map((h, i) => ({ ref: { h }, pkts: [f(h, i)] })));
  if (!r.ok) { ok(false, name + ': formato non trovato (' + r.why + ')'); continue; }
  const d = PL.J.decodeMat(f(H[3], 3), r.map), h2 = d ? PL.J.hFromTf(d.tf) * 100 : NaN;
  ok(Math.abs(h2 - H[3]) < 0.5, `${name}: quarto salto ${H[3]} → ${h2.toFixed(1)} cm, tipo ${r.map.type}, ${r.map.main.d} pos ${r.map.main.o} scala ${r.map.main.scale}`);
}
/* un pacchetto binario non deve essere scambiato per testo */
ok(!PL.J.isText(Uint8Array.of(0x5a, 1, 0x0b, 0x02, 0, 0, 3)), 'pacchetto binario riconosciuto come binario');
const p = PL.parseUuids('ffe0, 0000fff0-0000-1000-8000-00805f9b34fb 1812 6E400001B5A3F393E0A9E50E24DCCA9E xyz');
ok(p.ok.length === 3 && p.bad.length === 2, 'UUID: 3 validi, bloccato 1812 e scartato xyz → ' + p.ok.map(PL.U.shortUuid).join(' '));
console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI');
