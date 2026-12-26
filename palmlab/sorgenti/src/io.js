/* PalmLab · dati: archivio locale (IndexedDB + localStorage), esportazioni, importazione FightTech, carattere. */
(function (G) {
  'use strict';
  const PL = G.PL, U = PL.U;

  /* ---------- archivio ----------
     Due raccolte: «sessions» (i numeri di ogni seduta) e «kv» (bozza, carattere, le curve con chiave «c:» + seduta
     e, con chiave «o:» + seduta, la versione registrata delle sedute corrette a mano).
     Le curve sono il 90% del peso e servono solo quando si apre una seduta: si leggono in quel momento.
     Numeri e curve di una seduta si scrivono sempre nella stessa transazione: o tutto o niente. */
  const DB = PL.DB = { db: null, mem: new Map(), ok: true, old: new Set() };
  let opening = null;
  DB.open = () => DB.db ? Promise.resolve(DB.db) : !DB.ok ? Promise.resolve(null) : opening || (opening = new Promise(res => {
    const fail = () => { DB.ok = false; opening = null; res(null); };
    try {
      const rq = indexedDB.open('palmlab', 1);
      rq.onupgradeneeded = () => { const d = rq.result; if (!d.objectStoreNames.contains('sessions')) d.createObjectStore('sessions', { keyPath: 'id' }); if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv', { keyPath: 'k' }); };
      rq.onsuccess = () => { const d = DB.db = rq.result; opening = null; d.onclose = () => { DB.db = null; }; d.onversionchange = () => { DB.db = null; d.close(); }; res(d); };
      rq.onerror = fail;
    } catch (e) { fail(); }
  }));
  /* senza IndexedDB si lavora in memoria, con le stesse chiamate */
  const mem = n => {
    const keys = () => [...DB.mem.keys()].filter(k => k.startsWith(n + ':')), r = x => ({ result: x });
    return { put: o => { DB.mem.set(n + ':' + (o.id || o.k), o); return r(); }, get: k => r(DB.mem.get(n + ':' + k)), getAll: () => r(keys().map(k => DB.mem.get(k))), delete: k => { DB.mem.delete(n + ':' + k); return r(); }, clear: () => { keys().forEach(k => DB.mem.delete(k)); return r(); } };
  };
  const run = (d, mode, fn, o) => new Promise((res, rej) => {
    const t = d.transaction(['sessions', 'kv'], mode, o); let rq;
    t.oncomplete = () => res(rq && rq.result); t.onabort = () => rej(t.error || new Error('scrittura interrotta'));
    try { rq = fn(t.objectStore('sessions'), t.objectStore('kv')); } catch (e) { rej(e); try { t.abort(); } catch (e2) { } }
  });
  const tx = async (mode, fn, o) => {
    let d = await DB.open(); if (!d) { const rq = fn(mem('sessions'), mem('kv')); return rq && rq.result; }
    /* Chrome può chiudere la connessione quando manca spazio: si riapre e si riprova una volta */
    try { return await run(d, mode, fn, o); } catch (e) { if (!e || e.name !== 'InvalidStateError') throw e; DB.db = null; d = await DB.open(); if (!d) throw e; return run(d, mode, fn, o); }
  };
  const of = (store, S, K) => store === 'sessions' ? S : K;
  DB.put = (store, obj) => tx('readwrite', (S, K) => of(store, S, K).put(obj));
  DB.get = (store, key) => tx('readonly', (S, K) => of(store, S, K).get(key));
  DB.all = store => tx('readonly', (S, K) => of(store, S, K).getAll());
  DB.del = (store, key) => tx('readwrite', (S, K) => of(store, S, K).delete(key));
  DB.clear = store => tx('readwrite', (S, K) => of(store, S, K).clear());

  /* curva: [ripetizione, campioni prima dell'inizio, velocità (mm/s), posizione (mm)], a 100 Hz */
  const CK = id => 'c:' + id, i16 = a => a instanceof Int16Array ? a : Int16Array.from(a, x => U.clamp(x, -32768, 32767));
  DB.split = s => {
    if (!s.sets || !s.sets.some(x => x.reps.some(r => r.curve))) return { s, c: null };
    const c = {};
    const sets = s.sets.map(x => {
      const a = [], reps = x.reps.map(r => { if (!r.curve) return r; const { curve, ...q } = r; a.push([r.i, curve.o, i16(curve.v), i16(curve.p)]); return q; });
      if (a.length) c[x.id] = a;
      return { ...x, reps };
    });
    return { s: { ...s, sets }, c };
  };
  DB.join = (s, c) => !c ? s : { ...s, sets: s.sets.map(x => { const m = new Map((c[x.id] || []).map(q => [q[0], q])); return m.size ? { ...x, reps: x.reps.map(r => { const q = m.get(r.i); return q && !r.curve ? { ...r, curve: { o: q[1], v: Array.from(q[2]), p: Array.from(q[3]) } } : r; }) } : x; }) };
  /* la stessa seduta con le curve scritte come elenchi di numeri, per i file .json */
  DB.plain = s => { const { s: a, c } = DB.split(s); return DB.join(a, c); };
  /* sedute salvate prima della 1.7, con le curve dentro: si dividono una alla volta, quando il telefono è libero */
  DB.upgrade = id => tx('readwrite', (S, K) => {
    const rq = S.get(id), go = () => { const { s, c } = rq.result ? DB.split(rq.result) : {}; if (c) { K.put({ k: CK(id), c }); S.put(s); } };
    if ('onsuccess' in rq) rq.onsuccess = go; else go();
  }).then(() => { DB.old.delete(id); });
  /* salva una o più sedute e restituisce le copie senza curve da tenere in memoria */
  DB.saveSessions = async list => {
    for (const s of list) if (DB.old.has(s.id)) await DB.upgrade(s.id);
    const parts = list.map(DB.split);
    await tx('readwrite', (S, K) => { for (const { s, c } of parts) { if (c) K.put({ k: CK(s.id), c }); S.put(s); } }, { durability: 'strict' });
    return parts.map(x => PL.archive(x.s));
  };
  DB.saveSession = async s => (await DB.saveSessions([s]))[0];
  DB.delSession = id => tx('readwrite', (S, K) => { K.delete(CK(id)); K.delete(OK(id)); return S.delete(id); }).then(() => { DB.old.delete(id); });
  /* correzioni a mano: la prima volta la seduta com'era registrata si mette da parte (chiave «o:» + seduta), con le sue curve.
     Le curve sono legate al numero della ripetizione: si riscrivono sempre insieme ai numeri, e se non ce ne sono più si cancellano */
  const OK = id => 'o:' + id, put = (S, K, { s, c }) => { if (c) K.put({ k: CK(s.id), c }); else K.delete(CK(s.id)); S.put(s); };
  DB.full = async s => structuredClone(DB.join(s, await DB.curves(s.id)));
  DB.original = async id => (await DB.get('kv', OK(id))) || null;
  DB.saveFixed = async (full, before) => {
    const n = DB.split(full), o = before && DB.split(before);
    await tx('readwrite', (S, K) => { if (o) K.put({ k: OK(full.id), s: o.s, c: o.c }); put(S, K, n); }, { durability: 'strict' });
    DB.old.delete(full.id); return PL.archive(n.s);
  };
  DB.restore = async id => {
    const o = await DB.original(id); if (!o) throw new Error('la versione registrata non c’è più');
    await tx('readwrite', (S, K) => { K.delete(OK(id)); put(S, K, o); }, { durability: 'strict' }); return PL.archive(o.s);
  };
  /* sedute di un backup: sostituiscono in tutto quelle con lo stesso identificativo, curve e versione registrata comprese */
  DB.putBackup = async (list, originals) => {
    const parts = list.map(DB.split), first = new Map((originals || []).filter(o => o && o.id && Array.isArray(o.sets)).map(o => [o.id, DB.split(o)]));
    await tx('readwrite', (S, K) => { for (const n of parts) { const id = n.s.id, o = n.s.fixed && first.get(id); put(S, K, n); if (o) K.put({ k: OK(id), s: o.s, c: o.c }); else if (!n.s.fixed) K.delete(OK(id)); } }, { durability: 'strict' });
    return parts.map(n => { DB.old.delete(n.s.id); return PL.archive(n.s); });
  };
  DB.curves = async id => { const r = await DB.get('kv', CK(id)); if (r) return r.c; const s = await DB.get('sessions', id); return s ? DB.split(s).c : null; };
  /* tutte le sedute, a blocchi: tra un blocco e l'altro l'app risponde ai tocchi */
  DB.load = async (each, size = 60) => {
    if (!(await DB.open())) { each((await DB.all('sessions')).map(s => PL.archive(DB.split(s).s))); return; }
    for (let last = null; ;) {
      const a = await tx('readonly', S => S.getAll(last == null ? null : IDBKeyRange.lowerBound(last, true), size));
      if (a.length) last = a[a.length - 1].id;
      each(a.map(x => { const { s, c } = DB.split(x); if (c) DB.old.add(s.id); return PL.archive(s); }));
      if (a.length < size) return;
    }
  };

  const LS = PL.LS = {
    get(k, d) { try { const v = localStorage.getItem('palmlab.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('palmlab.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };

  /* ---------- file da scaricare ---------- */
  PL.download = (name, data, type) => {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  /* CSV per Excel italiano: punto e virgola, virgola decimale, BOM */
  const cell = v => {
    if (v == null || (typeof v === 'number' && !isFinite(v))) return '';
    if (typeof v === 'number') return String(+v.toFixed(4)).replace('.', ',');
    const s = String(v); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  PL.csv = (head, rows) => '\ufeff' + [head, ...rows].map(r => r.map(cell).join(';')).join('\r\n');
  /* backup leggibile anche dalle versioni precedenti: le curve tornano dentro le ripetizioni. A pezzi, per non tenere tutto in memoria.
     «originals»: com'erano registrate le sedute corrette a mano */
  PL.backupBlob = async (head, sessions) => {
    const parts = [JSON.stringify(head).slice(0, -1) + ',"sessions":['], first = [];
    for (let i = 0; i < sessions.length; i++) parts.push((i ? ',' : '') + JSON.stringify(DB.join(sessions[i], sessions[i].sets ? await DB.curves(sessions[i].id) : null)));
    for (const s of sessions) { const o = s.fixed && await DB.original(s.id); if (o) first.push((first.length ? ',' : '') + JSON.stringify(DB.join(o.s, o.c))); }
    parts.push(first.length ? '],"originals":[' : '', ...first, ']}'); return new Blob(parts, { type: 'application/json' });
  };

  PL.exportVbtCSV = (sessions, names) => {
    const head = ['Data', 'Ora', 'Atleta', 'Esercizio', 'Serie', 'Carico kg', 'Massa sistema kg', 'Rip', 'MV m/s', 'MPV m/s', 'PV m/s', 'TTPV s', 'ROM mm', 'Concentrica s', 'Fase propulsiva %', 'Eccentrica s', 'Pausa s', 'MV eccentrica m/s', 'VL %', 'Potenza media W', 'Potenza media propulsiva W', 'Potenza di picco W', 'Forza media propulsiva N', 'Lavoro J', 'Parziale', 'Esclusa', 'Origine', '1RM stimato dalla serie kg', 'Metodo 1RM', 'Chiusura automatica', 'Ripetizioni previste', 'Recupero prima della serie s', 'Valutazione', 'Lato'];
    const rows = [];
    for (const ss of sessions) { const rmOf = names.rm ? names.rm(ss) : () => null; for (const set of ss.sets || []) {
      const vl = PL.liveVL(set, {}); const m = PL.massOf(set), rm = rmOf(set), rest = PL.restBefore(ss.sets, set);
      for (const r of set.reps) {
        const p = PL.repPower(r, set), t = set.startedAt || ss.startedAt;
        rows.push([U.date(t), U.time(t), names.ath(set.athleteId), names.ex(set.exerciseId), set.n, set.load, m, r.i, r.mv, r.mpv, r.pv, r.ttpv, r.rom, r.dur, U.isNum(r.propFrac) ? r.propFrac * 100 : null, r.tEcc, r.pause, r.mvEcc, vl[r.i] != null ? vl[r.i] * 100 : null, p.mp, p.mpp, p.pp, p.mpf, p.w, r.partial ? 'sì' : '', r.excl ? (r.hole ? 'sì, dati persi' : 'sì') : '', r.man ? (r.mv > 0 ? 'a mano' : 'a mano, senza velocità') : ss.source || 'live', rm ? rm.kg : null, rm ? names.rmKey[rm.key] : '', r.after ? 'ripetizione dopo la chiusura' : set.closed && set.closed.rep === r.i ? (set.closed.by === 'v' ? 'chiusa: ' + set.closed.metric.toUpperCase() + ' sotto ' + U.n(set.closed.lim, 2) + ' m/s' : 'chiusa: VL oltre ' + Math.round(set.closed.lim * 100) + '%') : '', set.goal || null, U.isNum(rest) ? Math.round(rest) : null, set.vt ? (PL.T.KINDS[set.vt.k] || {}).name || set.vt.k : '', set.vt && set.vt.side ? PL.J.SIDES[set.vt.side] : '']);
      }
    } }
    return PL.csv(head, rows);
  };
  PL.exportJumpCSV = (sessions, names) => {
    const head = ['Data', 'Ora', 'Atleta', 'Test', 'Salto', 'Origine', 'Tempo di volo ms', 'Contatto ms', 'Altezza di salto cm', 'Altezza di volo cm', 'RSI m/s', 'Profondità contromovimento cm', 'Tempo al decollo s', 'mRSI', 'Rigidità kN/m', 'Potenza di picco W', 'Rialzo cm', 'Carico kg', 'Escluso', 'Gamba', 'Corsa della spinta cm', 'Prova a tempo s', 'Prova', 'Nella media della prova', 'Volo / contatto', 'Rimbalzi al secondo', 'Velocità di stacco m/s'];
    const rows = [], J = PL.J;
    for (const ss of sessions) {
      /* rimbalzi: numero della prova e se il rimbalzo entra nella sua media */
      const no = new Map(); for (const t of new Set((ss.jumps || []).map(j => j.test))) if (J.isRun(t)) J.runs(ss.jumps.filter(j => j.test === t)).forEach((q, k) => { const r = J.run(q, t); q.forEach(j => no.set(j, [k + 1, r && r.on.has(j) ? 'sì' : 'no'])); });
      (ss.jumps || []).forEach((j, i) => {
        const t = j.t || ss.startedAt, [set, use] = no.get(j) || [null, ''];
        rows.push([U.date(t), U.time(t), names.ath(ss.athleteId), (PL.J.TESTS[j.test] || {}).name || j.test, i + 1, j.src, j.tf * 1000, U.isNum(j.tc) ? j.tc * 1000 : null, j.h * 100, PL.J.flight(j) * 100, j.rsi, U.isNum(j.cmDepth) ? j.cmDepth * 100 : null, j.ttt, U.isNum(j.ttt) ? PL.J.flight(j) / j.ttt : null, U.isNum(j.k) ? j.k / 1000 : null, j.pp, j.boxH, j.load, j.excl ? 'sì' : '', j.side ? PL.J.SIDES[j.side] : '', U.isNum(j.hpo) ? j.hpo * 100 : null, j.dur > 0 ? j.dur : null, set, use, j.tc > 0 ? j.tf / j.tc : null, set && j.tc > 0 ? 1 / (j.tf + j.tc) : null, J.vto(j)]);
      });
    }
    return PL.csv(head, rows);
  };

  /* ---------- lettura .xlsx senza librerie (ZIP + DecompressionStream) ---------- */
  async function inflateRaw(u8) {
    const ds = new DecompressionStream('deflate-raw');
    return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(ds)).arrayBuffer());
  }
  async function unzip(buf, want) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let e = -1; for (let i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('il file non è un .xlsx valido');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
    const out = new Map(), td = new TextDecoder();
    for (let k = 0; k < n; k++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      const name = td.decode(u8.subarray(p + 46, p + 46 + nl));
      p += 46 + nl + xl + cl;
      if (!want(name)) continue;
      const ds = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true);
      const raw = u8.subarray(ds, ds + csize);
      out.set(name, method === 0 ? raw : await inflateRaw(raw));
    }
    return out;
  }
  const colIdx = ref => { let c = 0; for (const ch of ref.replace(/\d+/g, '')) c = c * 26 + (ch.charCodeAt(0) - 64); return c - 1; };
  PL.readXlsx = async (buf) => {
    const files = await unzip(buf, nm => /^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|worksheets\/sheet\d+\.xml)$/.test(nm));
    const td = new TextDecoder(), xml = nm => files.has(nm) ? new DOMParser().parseFromString(td.decode(files.get(nm)), 'application/xml') : null;
    const wb = xml('xl/workbook.xml'), rels = xml('xl/_rels/workbook.xml.rels'), ssx = xml('xl/sharedStrings.xml');
    const shared = ssx ? [...ssx.getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
    const relMap = {}; if (rels) for (const r of rels.getElementsByTagName('Relationship')) relMap[r.getAttribute('Id')] = r.getAttribute('Target');
    const sheets = wb ? [...wb.getElementsByTagName('sheet')].map(s => ({ name: s.getAttribute('name'), target: 'xl/' + (relMap[s.getAttribute('r:id')] || '').replace(/^\/?xl\//, '') })) : [];
    const pick = sheets.find(s => /^all$/i.test(s.name)) || sheets[0];
    const doc = pick && xml(pick.target) || xml('xl/worksheets/sheet1.xml');
    if (!doc) throw new Error('foglio non trovato');
    const rows = [];
    for (const r of doc.getElementsByTagName('row')) {
      const ri = +r.getAttribute('r') - 1, row = [];
      for (const c of r.getElementsByTagName('c')) {
        const ref = c.getAttribute('r'), t = c.getAttribute('t'), vEl = c.getElementsByTagName('v')[0];
        let v = vEl ? vEl.textContent : null;
        if (t === 's') v = shared[+v]; else if (t === 'inlineStr') v = [...c.getElementsByTagName('t')].map(x => x.textContent).join(''); else if (t === 'b') v = v === '1'; else if (t !== 'str' && v != null && v !== '' && !isNaN(+v)) v = +v;
        row[colIdx(ref)] = v;
      }
      rows[ri] = row;
    }
    return { sheet: pick ? pick.name : '', rows: rows.filter(Boolean) };
  };

  /* ---------- importazione dell'export FightTech (foglio «All») ----------
     Una riga di intestazione per serie (contiene anche la rip. 1), poi una riga per ripetizione.
     Le colonne si individuano dalla colonna del carico («110KG»): data −6, nome −5, durata −4, esercizio −3,
     serie −2, rip. previste −1, poi MV, PV, TTPV, MPV, potenza media, di picco, distanza, forza di picco, 1RM,
     lavoro, e dopo una colonna i valori eccentrici. */
  const KG = /^\s*\d+(?:[.,]\d+)?\s*kg\s*$/i;
  const num = v => typeof v === 'number' ? v : U.parseNum(String(v == null ? '' : v).replace(/kg/i, ''));
  const toDate = v => {
    if (typeof v === 'number' && v > 20000 && v < 90000) { const ms = Math.round((v - 25569) * 86400000); const d = new Date(ms); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()).getTime(); }
    if (typeof v === 'string') {
      let m = v.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (m) return new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime();
      m = v.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)).getTime();
    }
    return NaN;
  };
  /* ---------- esportazione dei salti di FightTech ----------
     Stesso foglio «All», altre colonne: data, nome, durata, esercizio, carico («0KG»), serie, salti previsti, altezza totale, altezza di volo, potenza, forza,
     contatto, tempo di volo, RSI, rigidità. Una riga per salto; la prima di ogni serie porta anche l'intestazione.
     Si riconosce dai numeri e non dai titoli, che cambiano con la lingua: solo qui, a 4 e 8 colonne dal carico, altezza = g·t²/8.
     off: centimetri che FightTech aggiunge. L'altezza totale ha in più la compensazione di FightTech (di serie 6 cm): si parte dal tempo di volo, come per i salti fatti con PalmLab.
     Restituisce null se il file non è di salti, altrimenti [{ t, name, drill, set, load, off, jumps: [{ tf, tc }] }] (secondi) */
  PL.parseFightTechJumps = rows => {
    const isKg = v => typeof v === 'string' && KG.test(v), cols = [...new Set(rows.flatMap(r => r.map((v, c) => isKg(v) ? c : -1)))].filter(c => c >= 0).sort((a, b) => a - b);
    for (const L of cols) {
      const q = rows.map(r => [num(r[L + 4]), num(r[L + 8])]).filter(([h, t]) => h > 0 && t > 0), good = q.filter(([h, t]) => t > 40 && t < 2000 && Math.abs(h - PL.g * t * t / 8e4) < 0.35 + 0.01 * h).length;
      if (good < 1 || good < q.length * 0.9 || q.length < rows.filter(r => isKg(r[L])).length * 0.8) continue;
      const out = []; let cur = null;
      for (const r of rows) {
        if (isKg(r[L])) { const t = toDate(r[L - 4]); cur = { t: isFinite(t) ? t : cur ? cur.t : NaN, name: String(r[L - 3] == null ? '' : r[L - 3]).trim(), drill: String(r[L - 1] == null ? '' : r[L - 1]).trim() || 'Senza nome', set: num(r[L + 1]), load: num(r[L]) || 0, off: NaN, jumps: [] }; if (isFinite(cur.t)) out.push(cur); }
        const tf = num(r[L + 8]), tc = num(r[L + 7]); if (cur && tf > 40 && tf < 2000) { const d = num(r[L + 3]) - num(r[L + 4]); if (isFinite(d) && !isFinite(cur.off)) cur.off = Math.round(d * 10) / 10; } if (cur && tf > 40 && tf < 2000) cur.jumps.push({ tf: tf / 1000, tc: tc > 0 ? tc / 1000 : NaN });
      }
      const res = out.filter(s => s.jumps.length); if (!res.length) throw new Error('nei salti di FightTech non trovo le date'); return res;
    }
    return null;
  };
  PL.parseFightTech = (rows) => {
    const counts = {};
    rows.forEach(r => r.forEach((v, c) => { if (typeof v === 'string' && KG.test(v)) counts[c] = (counts[c] || 0) + 1; }));
    const cols = Object.keys(counts).map(Number).sort((a, b) => a - b);
    let L = -1;
    for (const c of cols) {
      const data = rows.filter(r => typeof r[c] === 'string' && KG.test(r[c]));
      const mvOk = data.filter(r => { const v = num(r[c + 1]); return v > 0.02 && v < 3.5; }).length;
      const dOk = data.filter(r => { const v = num(r[c + 7]); return v > 10 && v < 3000; }).length;
      if (mvOk >= data.length * 0.8 && dOk >= data.length * 0.6) { L = c; break; }
    }
    if (L < 0) throw new Error('formato FightTech non riconosciuto: non trovo la colonna del carico (es. «110KG») seguita dalle velocità');
    if (!rows.some(r => typeof r[L] === 'string' && KG.test(r[L]) && isFinite(toDate(r[L - 6])))) throw new Error('formato FightTech non riconosciuto: non trovo le date delle serie');
    const sets = []; let cur = null;
    for (const r of rows) {
      const mv = num(r[L + 1]);
      const head = typeof r[L] === 'string' && KG.test(r[L]);
      if (head) {
        const t = toDate(r[L - 6]);
        cur = { t: isFinite(t) ? t : (cur ? cur.t : Date.now()), name: r[L - 5] != null ? String(r[L - 5]).trim() : '', drill: r[L - 3] != null ? String(r[L - 3]).trim() : 'Esercizio', setNo: r[L - 2], target: r[L - 1], load: num(r[L]), reps: [] };
        sets.push(cur);
      }
      if (!cur || !(mv > 0.02 && mv < 3.5)) continue;
      const g = k => num(r[L + k]);
      cur.reps.push({ mv, pv: g(2), ttpv: g(3) / 1000, mpv: g(4), mp: g(5), pp: g(6), rom: g(7), pf: g(8), e1rm: g(9), w: g(10), mvEcc: g(12), pvEcc: g(13), romEcc: g(16) });
    }
    return sets.filter(s => s.reps.length);
  };

  /* ---------- carattere scelto dall'utente (es. Juventus Fans Bold) ---------- */
  PL.Font = {
    name: '',
    async apply(buf, name) {
      const face = new FontFace('PalmUser', buf, { weight: '100 900', style: 'normal' });
      await face.load(); document.fonts.add(face);
      document.documentElement.classList.add('ufont'); PL.Font.name = name || 'carattere personale';
      return true;
    },
    async boot() { try { const r = await DB.get('kv', 'font'), has = !!(r && r.buf); if (has) await PL.Font.apply(r.buf, r.name); LS.set('font', has ? 1 : 0); return has; } catch (e) { return false; } },
    /* «font» in localStorage dice all'avvio se vale la pena aspettare il carattere prima di disegnare */
    async set(file) { const buf = await file.arrayBuffer(); await PL.Font.apply(buf.slice(0), file.name); await DB.put('kv', { k: 'font', name: file.name, buf }); LS.set('font', 1); },
    async clear() { await DB.del('kv', 'font'); LS.set('font', 0); document.fonts.forEach(f => { if (f.family === 'PalmUser' || f.family === '"PalmUser"') document.fonts.delete(f); }); document.documentElement.classList.remove('ufont'); PL.Font.name = ''; }
  };

  /* ---------- audio dell'utente per l'inizio e la fine della serie, in ogni tema (calls.js): restano su questo telefono, come il carattere ----------
     Si tengono i primi otto secondi utili, un canale, a 16 bit, portati a volume pieno. Le chiavi sono «tema:inizio o fine», per esempio boxe:start */
  const SND = PL.MySound = {
    of: {}, MAX: 8,
    take(key, r) { if (r && r.buf) SND.of[key] = { name: r.name, rate: r.rate, pcm: new Int16Array(r.buf) }; else delete SND.of[key]; },
    async boot() { for (const q of Object.keys(PL.Calls.THEMES)) for (const k of ['start', 'end']) try { SND.take(q + ':' + k, await DB.get('kv', 'snd:' + q + ':' + k)); } catch (e) { } return Object.keys(SND.of).length > 0; },
    /* prima la durata, senza decodificare: un file lungo riempirebbe la memoria del telefono */
    secs: file => new Promise(ok => { const a = document.createElement('audio'), u = URL.createObjectURL(file), end = s => { clearTimeout(t); URL.revokeObjectURL(u); a.removeAttribute('src'); ok(s); }, t = setTimeout(() => end(NaN), 4000); a.preload = 'metadata'; a.onloadedmetadata = () => end(a.duration); a.onerror = () => end(NaN); a.src = u; }),
    async set(key, file, ac) {
      const s = await SND.secs(file); if (s > 240 || (!(s > 0) && file.size > 6e6) || file.size > 60e6) throw new Error('long');
      const b = await ac.decodeAudioData(await file.arrayBuffer()), sr = b.sampleRate, ch = Array.from({ length: Math.min(2, b.numberOfChannels) }, (_, i) => b.getChannelData(i)), at = i => ch.length > 1 ? (ch[0][i] + ch[1][i]) / 2 : ch[0][i];
      let top = 0; for (let i = 0; i < b.length; i++) top = Math.max(top, Math.abs(at(i))); if (!(top > 0.003)) throw new Error('mute');
      /* si parte dal primo suono vero, venti millisecondi prima */
      let i0 = 0; while (Math.abs(at(i0)) < top * 0.04) i0++; i0 = Math.max(0, i0 - Math.round(sr * 0.02));
      const n = Math.min(b.length - i0, SND.MAX * sr), pcm = new Int16Array(n); let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(at(i0 + i)));
      const cut = n < b.length - i0, fade = cut ? sr * 0.4 : 0, g = 30000 / peak; for (let i = 0; i < n; i++) pcm[i] = at(i0 + i) * g * (fade ? Math.min(1, (n - i) / fade) : 1);
      const r = { k: 'snd:' + key, name: file.name || 'audio', rate: sr, buf: pcm.buffer }; await DB.put('kv', r); SND.take(key, r); return { secs: n / sr, cut };
    },
    async clear(key) { await DB.del('kv', 'snd:' + key); SND.take(key); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
