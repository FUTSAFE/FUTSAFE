// Lettore minimo di Mapbox Vector Tile (protobuf), con solo ciò che serve al mondo 3D.
// Ogni geometria è una lista di anelli o linee: Int16Array [x0,y0,x1,y1,…] in unità della tile.
const td = new TextDecoder();

class Pbf {
  constructor(buf, pos = 0, end = buf.length) { this.b = buf; this.p = pos; this.e = end; }
  varint() {
    const b = this.b; let r = 0, s = 0, c;
    do { c = b[this.p++]; if (s < 28) r |= (c & 127) << s; else r += (c & 127) * 2 ** s; s += 7; } while (c >= 128);
    return r >>> 0 === r || r > 0 ? r : r >>> 0;
  }
  big() { // interi a 64 bit: la precisione oltre 2^53 non serve
    const b = this.b; let r = 0, m = 1, c;
    do { c = b[this.p++]; r += (c & 127) * m; m *= 128; } while (c >= 128);
    return r;
  }
  skip(wire) {
    if (wire === 0) { while (this.b[this.p++] >= 128); }
    else if (wire === 1) this.p += 8;
    else if (wire === 2) { const n = this.varint(); this.p += n; }
    else if (wire === 5) this.p += 4;
    else throw new Error('tile non valida');
  }
}

function readValue(pbf, end, dv) {
  let v = null;
  while (pbf.p < end) {
    const t = pbf.varint(), f = t >> 3;
    if (f === 1) { const n = pbf.varint(); v = td.decode(pbf.b.subarray(pbf.p, pbf.p + n)); pbf.p += n; }
    else if (f === 2) { v = dv.getFloat32(pbf.p, true); pbf.p += 4; }
    else if (f === 3) { v = dv.getFloat64(pbf.p, true); pbf.p += 8; }
    else if (f === 4 || f === 5) { v = pbf.big(); if (f === 4 && v > 2 ** 63) v -= 2 ** 64; }
    else if (f === 6) { const n = pbf.big(); v = n % 2 ? -(n + 1) / 2 : n / 2; }
    else if (f === 7) v = pbf.varint() === 1;
    else pbf.skip(t & 7);
  }
  return v;
}

function readGeometry(pbf, end, type) {
  const parts = []; let cur = null, x = 0, y = 0, cmd = 0, len = 0;
  while (pbf.p < end) {
    if (!len) { const c = pbf.varint(); cmd = c & 7; len = c >> 3; }
    len--;
    if (cmd === 1 || cmd === 2) {
      const a = pbf.varint(), b = pbf.varint();
      x += (a >> 1) ^ -(a & 1); y += (b >> 1) ^ -(b & 1);
      if (cmd === 1 && (type !== 1 || !cur)) { cur = []; parts.push(cur); }
      cur.push(x, y);
    } else if (cmd === 7) { if (cur) cur.push(cur[0], cur[1]); }
  }
  return parts;
}

// wanted: insieme dei nomi di livello da leggere (null = tutti).
export function decodeTile(buf, wanted = null) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const root = new Pbf(b), layers = {};
  while (root.p < root.e) {
    const tag = root.varint();
    if (tag >> 3 !== 3) { root.skip(tag & 7); continue; }
    const len = root.varint(), end = root.p + len, l = new Pbf(b, root.p, end);
    root.p = end;
    let name = '', extent = 4096; const feats = [], keys = [], vals = [];
    while (l.p < end) {
      const t = l.varint(), f = t >> 3;
      if (f === 1) { const n = l.varint(); name = td.decode(b.subarray(l.p, l.p + n)); l.p += n; }
      else if (f === 2) { const n = l.varint(); feats.push(l.p, l.p + n); l.p += n; }
      else if (f === 3) { const n = l.varint(); keys.push(td.decode(b.subarray(l.p, l.p + n))); l.p += n; }
      else if (f === 4) { const n = l.varint(); vals.push(readValue(l, l.p + n, dv)); }
      else if (f === 5) extent = l.varint();
      else l.skip(t & 7);
    }
    if (wanted && !wanted.has(name)) continue;
    const out = [];
    for (let i = 0; i < feats.length; i += 2) {
      const p = new Pbf(b, feats[i], feats[i + 1]), props = {}; let type = 0, geom = null;
      while (p.p < p.e) {
        const t = p.varint(), f = t >> 3;
        if (f === 2) { const e = p.varint() + p.p; while (p.p < e) { const k = p.varint(), v = p.varint(); props[keys[k]] = vals[v]; } }
        else if (f === 3) type = p.varint();
        else if (f === 4) { const n = p.varint(); geom = [p.p, p.p + n]; p.p += n; }
        else p.skip(t & 7);
      }
      if (geom) { p.p = geom[0]; out.push({ type, props, geom: readGeometry(p, geom[1], type) }); }
    }
    layers[name] = { extent, features: out };
  }
  return layers;
}

export function ringArea(r) {
  let a = 0;
  for (let i = 0, n = r.length - 2; i < n; i += 2) a += r[i] * r[i + 3] - r[i + 2] * r[i + 1];
  return a / 2;
}

// Raggruppa gli anelli di un poligono MVT: [ [esterno, buco, buco…], … ]
export function polygons(geom) {
  const out = []; let cur = null, sign = 0;
  for (const r of geom) {
    if (r.length < 8) continue;
    const a = ringArea(r); if (!a) continue;
    if (!sign) sign = Math.sign(a);
    if (Math.sign(a) === sign) { cur = [r]; out.push(cur); } else if (cur) cur.push(r);
  }
  return out;
}
