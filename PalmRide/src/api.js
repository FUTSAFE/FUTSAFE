// Canale con il worker delle mappe: una chiamata, una promessa.
import source from 'worker:./world/worker.js';
export function makeWorker() {
  const w = new Worker(URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))), wait = new Map(); let id = 0;
  w.onmessage = ({ data }) => { const p = wait.get(data.id); if (!p) return; if (data.progress && !('done' in data)) { p.tick?.(data); return; } wait.delete(data.id); p.ok(data); };
  const call = (t, args = {}, transfer = [], tick = null) => new Promise(ok => { const n = ++id; wait.set(n, { ok, tick }); w.postMessage({ ...args, id: n, t }, transfer); });
  call.worker = w; return call;
}
