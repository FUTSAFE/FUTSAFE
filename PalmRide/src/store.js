// Impostazioni in localStorage, uscite e percorsi in IndexedDB. Tutto resta sul dispositivo.
export const DEFAULTS = {
  atleta: { nome: '', kg: 75, cm: 175, hrMax: 190, hrRest: 55, hrThr: 168, ftp: 220, fatto: false, anonimo: false },
  look: { pelle: '#d9a07a', capelli: '#3a2a1e', maglia: '#ffffff', maglia2: '#111111', motivo: 2, pantaloni: '#15171a', casco: '#f2f2f0', scarpe: '#f4f4f2', calze: '#ffffff', occhiali: '#1d232b', telaio: '#0b57a4', cerchi: '#26282c', corporatura: 0.4, altezza: 0.5, numero: '10' },
  corsa: { luce: 'mattina', compagni: 4, qualita: 'auto', ritmo: 'auto', riquadri: 'piccoli', allenamento: null, camera: 0, fps: false, tifo: true, metronomo: false },
  sensori: { rullo: 'kurt', ruota: 2105, pendenza: 50, erg: true, fonte: {} },
  strava: { id: '', secret: '', token: null, auto: true, fit: false, stimati: false },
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
// Riepiloghi leggeri di uscite e percorsi: gli elenchi non rileggono ogni volta campioni al secondo e tracce intere.
const SUNTO = { uscite: r => ({ id: r.id, meta: r.meta, sum: r.sum }), percorsi: r => ({ key: r.key, name: r.name, da: r.da, km: r.km, when: r.when, via: r.via }) };
const indici = {}, segna = (s, k, v) => { if (!indici[s]) return; v === null ? indici[s].delete(k) : indici[s].set(k, SUNTO[s](v)); conserva(s); };
const conserva = s => { clearTimeout(conserva[s]); conserva[s] = setTimeout(() => run('varie', 'readwrite', o => o.put([...indici[s]], 'indice-' + s)).catch(() => {}), 300); };
async function indice(s) {
  const chiavi = await run(s, 'readonly', o => o.getAllKeys()), ci = new Set(chiavi); if (!indici[s]) { const v = await run('varie', 'readonly', o => o.get('indice-' + s)).catch(() => null); indici[s] ||= new Map(v || []); }
  const m = indici[s]; let nuovo = false; for (const k of chiavi) if (!m.has(k)) { const r = await run(s, 'readonly', o => o.get(k)); if (r) { m.set(k, SUNTO[s](r)); nuovo = true; } }
  for (const k of [...m.keys()]) if (!ci.has(k)) { m.delete(k); nuovo = true; } if (nuovo) conserva(s); return [...m.values()];
}
export const data = {
  put: async (s, v, k) => { const r = await run(s, 'readwrite', o => (k === undefined ? o.put(v) : o.put(v, k))); if (SUNTO[s]) { if (!indici[s]) await indice(s).catch(() => {}); segna(s, v.id ?? v.key, v); } return r; },
  get: (s, k) => run(s, 'readonly', o => o.get(k)),
  del: async (s, k) => { const r = await run(s, 'readwrite', o => o.delete(k)); if (SUNTO[s]) { if (!indici[s]) await indice(s).catch(() => {}); segna(s, k, null); } return r; },
  all: s => run(s, 'readonly', o => o.getAll()),
  indice,
};
