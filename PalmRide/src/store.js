// Impostazioni in localStorage, uscite e percorsi in IndexedDB. Tutto resta sul dispositivo.
export const DEFAULTS = {
  atleta: { nome: '', kg: 75, cm: 175, hrMax: 190, hrRest: 55, hrThr: 168, ftp: 220, fatto: false },
  look: { pelle: '#d9a07a', capelli: '#3a2a1e', maglia: '#ffffff', maglia2: '#111111', motivo: 2, pantaloni: '#15171a', casco: '#f2f2f0', scarpe: '#f4f4f2', calze: '#ffffff', occhiali: '#1d232b', telaio: '#0b57a4', cerchi: '#26282c', corporatura: 0.4, altezza: 0.5, numero: '10' },
  corsa: { luce: 'mattina', compagni: 4, qualita: 'auto', ritmo: 'auto', riquadri: 'piccoli', fantasma: true, allenamento: null, camera: 0, fps: false },
  sensori: { rullo: 'kurt', ruota: 2105, pendenza: 50, erg: true, fonte: {} },
  strava: { id: '', secret: '', token: null, auto: true, fit: false },
  allenamenti: null,
};
const KEY = 'palmride.';
const cache = {};
export const settings = {
  get(k) {
    if (cache[k] !== undefined) return cache[k];
    let v = null; try { v = JSON.parse(localStorage.getItem(KEY + k)); } catch { v = null; }
    const d = DEFAULTS[k]; return (cache[k] = d && typeof d === 'object' && !Array.isArray(d) ? { ...structuredClone(d), ...(v || {}) } : v ?? structuredClone(d ?? null));
  },
  set(k, v) { cache[k] = v; try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch { return false; } },
  patch(k, o) { return this.set(k, { ...this.get(k), ...o }); },
};

let dbp = null;
const db = () => (dbp ||= new Promise((ok, no) => {
  const r = indexedDB.open('palmride', 1);
  r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('uscite', { keyPath: 'id' }); d.createObjectStore('percorsi', { keyPath: 'key' }); d.createObjectStore('varie'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
}));
const run = async (name, mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(name, mode), q = fn(t.objectStore(name)); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error || q?.error); }); };
export const data = {
  put: (s, v, k) => run(s, 'readwrite', o => (k === undefined ? o.put(v) : o.put(v, k))),
  get: (s, k) => run(s, 'readonly', o => o.get(k)),
  del: (s, k) => run(s, 'readwrite', o => o.delete(k)),
  all: s => run(s, 'readonly', o => o.getAll()),
};
