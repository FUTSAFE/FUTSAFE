// Carica i sorgenti PalmLab in Node (senza DOM)
const fs = require('fs'), vm = require('vm'), path = require('path');
module.exports = function load(files, extra) {
  const ctx = Object.assign({ console, Date, Math, setTimeout, clearTimeout, setInterval, clearInterval, Intl, Float64Array, Uint8Array, DataView, Map, Set, WeakMap, WeakSet, Promise, EventTarget, CustomEvent: class extends Event { constructor(t, o) { super(t); this.detail = o && o.detail; } } }, extra);
  ctx.globalThis = ctx; vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8'), ctx, { filename: f });
  return ctx.PL;
};
