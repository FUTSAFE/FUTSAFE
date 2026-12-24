/* PalmLab · registrazione Bluetooth di Android (btsnoop, anche dentro lo .zip della segnalazione di bug).
   Serve quando le barre si collegano ma non mandano dati: dal traffico di FightTech si ricavano il ricevitore a cui si collega,
   il canale e i comandi che gli manda. È lo stesso metodo con cui è stato ricavato il protocollo dell'encoder. Tutto in locale. */
(function (G) {
  'use strict';
  const PL = G.PL, U = PL.U, N = PL.Snoop = {};
  const u16 = (b, o) => b[o] | b[o + 1] << 8, u32 = (b, o) => (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
  const rev = b => Array.from(b).reverse().map(x => x.toString(16).padStart(2, '0')).join('');
  const uuid = b => { const h = rev(b); return b.length === 2 ? '0000' + h + '-0000-1000-8000-00805f9b34fb' : [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-'); };
  const isLog = b => b.length > 16 && String.fromCharCode(...b.subarray(0, 7)) === 'btsnoop';

  /* ---------- file: registro semplice oppure .zip, anche annidato ---------- */
  const bytes = async blob => new Uint8Array(await blob.arrayBuffer());
  async function unzip(blob, depth, out) {
    const tail = await bytes(blob.slice(Math.max(0, blob.size - 65557)));
    let e = tail.length - 22; while (e >= 0 && u32(tail, e) !== 0x06054b50) e--;
    if (e < 0) throw new Error('il file .zip è incompleto');
    const size = u32(tail, e + 12), off = u32(tail, e + 16), cd = await bytes(blob.slice(off, off + size));
    for (let o = 0; o + 46 <= cd.length && u32(cd, o) === 0x02014b50;) {
      const n = u16(cd, o + 28), name = new TextDecoder().decode(cd.subarray(o + 46, o + 46 + n)), method = u16(cd, o + 10), cs = u32(cd, o + 20), lo = u32(cd, o + 42);
      o += 46 + n + u16(cd, o + 30) + u16(cd, o + 32);
      const zip = /\.zip$/i.test(name);
      if (!cs || !(zip ? depth < 2 : /snoop|\.cfa(\.|$)|(^|[/_])hci[^/]*\.(log|bin)/i.test(name)) || (method && method !== 8)) continue;
      const lh = await bytes(blob.slice(lo, lo + 30)), a = lo + 30 + u16(lh, 26) + u16(lh, 28);
      let part = blob.slice(a, a + cs);
      if (method === 8) part = await new Response(part.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
      if (zip) await unzip(part, depth + 1, out).catch(() => { }); else { const b = await bytes(part); if (isLog(b)) out.push(b); }
    }
    return out;
  }
  N.open = async blob => {
    const h = await bytes(blob.slice(0, 20));
    if (isLog(h)) return [await bytes(blob)];
    if (h[0] === 0x50 && h[1] === 0x4b) return unzip(blob, 0, []);
    return [];
  };

  /* ---------- da HCI a scritture e notifiche ATT, una voce per ogni collegamento ---------- */
  N.parse = b => {
    const be = o => (b[o] << 24 | b[o + 1] << 16 | b[o + 2] << 8 | b[o + 3]) >>> 0, h4 = be(12) !== 1001;
    const open = new Map(), all = [], names = new Map(), frag = new Map(); let cut = 0;
    const conn = (h, addr) => { const c = { addr: addr || '', name: '', svcs: [], ch: {}, tx: [], rx: [], t0: 0 }; open.set(h, c); all.push(c); return c; };
    const adv = (addr, d) => { for (let i = 0; i + 1 < d.length && d[i];) { const n = d[i], t = d[i + 1]; if (t === 8 || t === 9) names.set(addr, new TextDecoder().decode(d.subarray(i + 2, i + 1 + n)).replace(/\0+$/, '')); i += n + 1; } };
    const att = (c, a, t) => {
      const op = a[0], h = u16(a, 1), v = a.slice(3);
      if (op === 0x12 || op === 0x52) c.tx.push({ t, h, u8: v, req: op === 0x12 });
      else if (op === 0x1b || op === 0x1d) c.rx.push({ t, h, u8: v });
      else if (op === 0x08) c.want = uuid(a.subarray(5));
      else if (op === 0x0a) c.rd = h;
      else if (op === 0x06) c.find = uuid(a.subarray(7));
      else if (op === 0x07) { if (c.find && !c.svcs.includes(c.find)) c.svcs.push(c.find); }
      else if (op === 0x0b) { if (c.ch[c.rd] && /^00002a00/.test(c.ch[c.rd].uuid)) c.name = new TextDecoder().decode(a.subarray(1)); }
      else if (op === 0x11) for (let o = 2; o + a[1] <= a.length && a[1] > 4; o += a[1]) { const u = uuid(a.subarray(o + 4, o + a[1])); if (!c.svcs.includes(u)) c.svcs.push(u); }
      else if (op === 0x09 && /^00002803/.test(c.want || '')) for (let o = 2; o + a[1] <= a.length && a[1] > 5; o += a[1]) c.ch[u16(a, o + 3)] = { uuid: uuid(a.subarray(o + 5, o + a[1])), props: a[o + 2] };
      else if (op === 0x09 && /^00002a00/.test(c.want || '')) c.name = new TextDecoder().decode(a.subarray(4));
    };
    for (let o = 16; o + 24 <= b.length;) {
      const len = be(o), inc = be(o + 4), fl = be(o + 8), t = Math.round((be(o + 16) * 4294967296 + be(o + 20)) / 1000 - 62168256000000);
      let d = b.subarray(o + 24, o + 24 + inc); o += 24 + inc;
      const type = h4 ? d[0] : fl & 2 ? 4 : 2; if (h4) d = d.subarray(1);
      if (type === 4 && d[0] === 0x05) open.delete(u16(d, 3));
      else if (type === 4 && d[0] === 0x3e) {
        const s = d[2], p = d.subarray(3);
        if ((s === 0x01 || s === 0x0a || s === 0x29) && p[0] === 0) conn(u16(p, 1), rev(p.subarray(5, 11)));
        else if (s === 0x02) for (let k = 0, i = 1; k < p[0] && i + 9 <= p.length; k++) { adv(rev(p.subarray(i + 2, i + 8)), p.subarray(i + 9, i + 9 + p[i + 8])); i += 10 + p[i + 8]; }
        else if (s === 0x0d) for (let k = 0, i = 1; k < p[0] && i + 24 <= p.length; k++) { adv(rev(p.subarray(i + 3, i + 9)), p.subarray(i + 24, i + 24 + p[i + 23])); i += 24 + p[i + 23]; }
      } else if (type === 2 && d.length >= 4) {
        const w = u16(d, 0), h = w & 0xfff, key = h * 2 + (fl & 1), pl = d.subarray(4);
        let f;
        if ((w >> 12 & 3) !== 1) f = { need: u16(pl, 0) + 4, b: Array.from(pl) }; else { f = frag.get(key); if (!f) continue; for (const x of pl) f.b.push(x); }
        if (f.b.length < f.need) { if (inc < len) { frag.delete(key); if (u16(f.b, 2) === 4) cut++; } else frag.set(key, f); continue; }
        frag.delete(key);
        if (u16(f.b, 2) !== 4 || f.need < 5) continue;
        const c = open.get(h) || conn(h); c.t0 = c.t0 || t; att(c, Uint8Array.from(f.b.slice(4, f.need)), t);
      }
    }
    for (const c of all) c.name = names.get(c.addr) || c.name.replace(/\0+$/, '');
    return { conns: all.filter(c => c.tx.length || c.rx.length), cut };
  };

  /* ---------- lettura ---------- */
  const std = /^0000(1800|1801|180a|180f)-0000-1000-8000-00805f9b34fb$/;
  /* scritture vere e proprie, senza quelle che accendono le notifiche (01 00 su un descrittore) */
  const cmds = c => c.tx.filter(p => !(p.req && p.u8.length === 2 && p.u8[1] === 0 && p.u8[0] < 3 && !c.ch[p.h]));
  /* come PalmLab: entro 400 ms da un comando è una risposta, dopo è un dato; 21 xx xx xx è la batteria */
  const data = c => { const w = cmds(c); return c.rx.filter(r => !(r.u8[0] === 0x21 && r.u8.length === 4) && !w.some(p => r.t >= p.t && r.t - p.t < 400)); };
  N.sum = c => {
    const w = cmds(c), dt = data(c), pre = dt.length ? w.filter(p => p.t < dt[0].t) : w, seq = [];
    for (const p of pre) if (!seq.length || U.hex(seq[seq.length - 1].u8, 99) !== U.hex(p.u8, 99)) seq.push(p);
    const last = seq[seq.length - 1], tx = last && c.ch[last.h] ? c.ch[last.h].uuid : null;
    return { name: c.name || 'Senza nome', enc: /^\$ENC/i.test(c.name) || c.rx.some(r => r.u8[0] === 0x33 && r.u8.length === 82), cmds: seq.slice(-8).map(p => Array.from(p.u8)), tx, svcs: c.svcs.filter(u => !std.test(u)), nTx: w.length, data: dt, conn: c };
  };
  /* un elemento per dispositivo: fra più collegamenti vale quello con più dati; prima i più probabili */
  N.read = async file => {
    const logs = await N.open(file), by = new Map(); let cut = 0;
    for (const l of logs) { const r = N.parse(l); cut += r.cut; r.conns.forEach((c, i) => { const s = N.sum(c), k = c.addr || c.name || l.length + '/' + i, was = by.get(k); if (!was || s.data.length > was.data.length || (s.data.length === was.data.length && s.nTx > was.nTx)) by.set(k, s); }); }
    const rank = s => (s.enc ? -100 : 0) + (/gt01|jump|^\$/i.test(s.name) ? 20 : 0) + (s.svcs.includes(PL.NUS) ? 10 : 0) + (s.data.length ? 5 : 0) + (s.nTx ? 2 : 0);
    return { logs: logs.length, cut, devs: [...by.values()].sort((a, b) => rank(b) - rank(a)) };
  };
  N.text = s => {
    const c = s.conn, ev = c.tx.map(p => Object.assign({ d: 'app >' }, p)).concat(c.rx.map(p => Object.assign({ d: '    <' }, p))).sort((a, b) => a.t - b.t), t0 = ev.length ? ev[0].t : 0;
    return ['PalmLab, traffico Bluetooth di FightTech con ' + s.name, 'Servizi: ' + (c.svcs.join(', ') || 'non letti'), 'Caratteristiche: ' + (Object.entries(c.ch).map(([h, x]) => h + '=' + x.uuid + ' (' + x.props + ')').join(', ') || 'non lette'), 'Comandi prima dei dati: ' + (s.cmds.map(x => U.hex(Uint8Array.from(x), 99)).join(' | ') || 'nessuno'), '']
      .concat(ev.map(p => ((p.t - t0) / 1000).toFixed(3).padStart(9) + ' ' + p.d + ' ' + String(p.h).padStart(3) + '  ' + U.hex(p.u8, 999))).join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
