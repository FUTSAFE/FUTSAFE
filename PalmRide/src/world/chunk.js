// Costruisce una cella del mondo (1/8 di tile z14, circa 200 m di lato):
// terreno, suolo dipinto dalle mappe, case, alberi, strada del percorso.
import { F_STADIO } from '../stadi.js';
import { dipingi, ombra, stadio } from './stadio.js';
import earcut from 'earcut';
import { polygons, ringArea } from '../mvt.js';
import { tileRect } from '../geo.js';
import { roadLook, ROAD, F_BRIDGE, F_TUNNEL } from '../route.js';
import { CIRCUITI, F_BOX, F_PIANO, F_PISTA } from '../circuiti.js';
import { Mesher, TREES, plant } from './mesher.js';
import { arredo, corso, luoghi, persone, strisce } from './viale.js';
import { VIALI } from '../torino.js';
import { FILARI, GUARDIE, PIAZZE, PONTE, ROVINE } from '../roma.js';
import { argini, filari as alberate, monumenti, mura, suolo, TEVERE } from './roma.js';
import { FILARI_TO } from '../torino-giri.js';
import { FILARI_SR } from '../sanremo.js';
import { cabina, calca, dipingiCosta, folla, gallerie, inGalleria, INTONACI, LIGURE, pianta as verdeCosta, porti, rimbosca, TRONCO, VERDI_SR } from './sanremo.js';
import { fiume, quotaRampa, specchio, sponde } from './torino.js';
import { alza, avvicina, bordi, chioma, margine, passeggio, rive } from './bosco.js';
import { hash2, rng, vnoise, clamp, smooth, mix, hex } from './noise.js';

export const SUB = 8;
const EXT = 4096, CELL = EXT / SUB;
export const WANTED = new Set(['landcover', 'landuse', 'water', 'waterway', 'transportation', 'transportation_name', 'building']);

const ROADW = { motorway: 10.5, trunk: 8.6, primary: 8.2, secondary: 7.2, tertiary: 6.4, minor: 5.6, service: 3.8, busway: 6, raceway: 9, track: 2.8, path: 1.9 };
const RANK = { path: 0, track: 1, service: 2, busway: 3, minor: 4, raceway: 4, tertiary: 5, secondary: 6, primary: 7, trunk: 8, motorway: 9 };

const INK = {
  prato: '#8fb35a', erba: '#86b254', parco: '#7cb052', bosco: '#5c7f3d', arbusti: '#8aa257', roccia: '#a59d92', ghiaccio: '#eef4f8', sabbia: '#e2d2a0', palude: '#7f9f68',
  campi: ['#c9bd74', '#a8bd66', '#b9b069', '#94b158', '#d3c583', '#9fb060'], frutteto: '#93b35c', vigna: '#a3a85e',
  abitato: '#a8b283', giardini: '#96b065', centro: '#b6b4a7', commercio: '#b7b1a5', industria: '#aca79d', scuola: '#c3b79f', ospedale: '#cbbdaf', cimitero: '#a7b58d', ferrovia: '#968d80', campo: '#62a851', gioco: '#d0b98a', stadio: '#9dbb84',
  acqua: '#4d90b8', tevere: '#71866d', po: '#6f8a78', riva: '#a39a80', banchina: '#b3aa98', lungopo: '#8a8b8c', selciato: '#a8a294', asfalto: '#73757a', asfaltoGrande: '#6c6e74', marciapiede: '#aeaba3', ciglio: '#a39e7c', sterrato: '#c2ad86', sentiero: '#c9b48c', piazza: '#c8bfae',
};
const VERDI_TO = { prato: '#93a765', erba: '#8aa35d', parco: '#84a05a', bosco: '#59693f', arbusti: '#859758', giardini: '#8fa268', abitato: '#a9ab96' }; // attorno a Torino
const WALLS = ['#ecdcb8', '#e9cba0', '#dcab7d', '#efe6d3', '#dcc8a8', '#e6bfa4', '#f3ebda', '#cfbd9f', '#e3ddcf', '#e7d08f', '#d9b7a0'].map(hex);
const ROMANE = ['#e6ad68', '#dfa062', '#ebc297', '#eccb9c', '#f0dcb8', '#e4b783', '#dc9a6e', '#f1e2c6', '#e8caa2', '#dcab87', '#e9b27a', '#d9906a'].map(hex), BLOCKS = ['#f0dfba', '#e9c98f', '#e6c096', '#efe2cc', '#e2d3b8', '#dcdcd2', '#ece6d9', '#e2c0a4', '#f1ebdf', '#dcc7a4', '#d9b48e', '#e6d2ae'].map(hex); // intonaci: giallo Torino, ocra, crema, rosa, grigio chiaro
const SHEDS = ['#c9ccca', '#b9bfc1', '#d6d2c6', '#a9b4b8'].map(hex);
const TILES = ['#b85c3e', '#a9523a', '#c36d49', '#9d4c37', '#b7684c', '#ad5a44'].map(hex);
const FLATS = ['#aaa59b', '#9b978f', '#b8b2a7', '#8f8c86'].map(hex);
const LEAF = ['#5f8f3c', '#6f9d43', '#54833a', '#7da84b', '#668f3a'].map(hex);
const FIR = ['#33603d', '#3b6c45', '#2d5537', '#447449'].map(hex);
const BARK = hex('#6b5541'), WHITE = [243, 243, 240], BLACK = [32, 33, 35], STEEL = [186, 191, 195], STONE = [176, 170, 159], CONCRETE = [168, 166, 160], ZOCCOLO = [158, 152, 142];

// ---- Indice della tile: a ogni cella le geometrie che la toccano ----
export function indexTile(layers) {
  const cells = Array.from({ length: SUB * SUB }, () => ({ area: [], water: [], stream: [], road: [], rail: [], tram: [], house: [], name: [] }));
  const spread = (box, pad, fn) => {
    const x0 = Math.max(0, Math.floor((box[0] - pad) / CELL)), x1 = Math.min(SUB - 1, Math.floor((box[2] + pad) / CELL));
    const y0 = Math.max(0, Math.floor((box[1] - pad) / CELL)), y1 = Math.min(SUB - 1, Math.floor((box[3] + pad) / CELL));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) fn(cells[y * SUB + x]);
  };
  const each = (name, fn) => { const l = layers[name]; if (!l) return; const k = EXT / l.extent; for (const f of l.features) { if (k !== 1) f.geom = f.geom.map(g => g.map(v => v * k)); fn(f); } };
  const poly = (f, pad, fn) => { for (const p of polygons(f.geom)) { const b = bbox(p[0]); spread(b, pad, fn(p, b)); } };
  const line = (f, pad, fn) => { for (const g of f.geom) if (g.length >= 4) { const b = bbox(g); spread(b, pad, fn(g, b)); } };

  const areas = [];
  each('landuse', f => { if (f.type === 3) for (const p of polygons(f.geom)) areas.push({ p, kind: f.props.class, sub: '', use: 1, b: bbox(p[0]) }); });
  each('landcover', f => { if (f.type === 3) for (const p of polygons(f.geom)) areas.push({ p, kind: f.props.class, sub: f.props.subclass || '', use: 0, b: bbox(p[0]) }); });
  for (const a of areas) { a.size = (a.b[2] - a.b[0]) * (a.b[3] - a.b[1]); a.seed = hash2(a.b[0] + a.b[2], a.b[1] + a.b[3], 7); }
  areas.sort((a, b) => b.size - a.size);
  for (const a of areas) spread(a.b, a.kind === 'wood' ? 110 : 2, c => c.area.push(a));
  each('water', f => { if (f.type === 3 && f.props.class !== 'swimming_pool') poly(f, 64, p => c => c.water.push(p)); });
  each('waterway', f => { if (f.type === 2) line(f, 8, g => c => c.stream.push({ g, kind: f.props.class, tunnel: f.props.brunnel === 'tunnel' })); });
  each('transportation', f => {
    const p = f.props, cls = p.class.replace('_construction', '');
    if (cls === 'rail' || cls === 'transit') { if (f.type === 2 && p.brunnel !== 'tunnel') line(f, 14, g => c => (cls === 'transit' ? c.tram : c.rail).push(g)); return; }
    if (cls === 'pier' || cls === 'ferry' || cls === 'aerialway' || p.subclass === 'corridor') return;
    if (f.type === 3) { poly(f, 2, q => c => c.area.push({ p: q, kind: 'piazza', sub: '', use: 1, seed: 0 })); return; }
    const kind = cls.replace('_link', ''), foot = kind === 'path';
    const r = { kind, cls: foot && /cycleway|pedestrian|living_street/.test(p.subclass || '') ? p.subclass : cls, sub: p.subclass || '', rank: RANK[kind] ?? 2, w: ROADW[kind] || 4, rough: p.surface === 'unpaved' || kind === 'track', tunnel: p.brunnel === 'tunnel', bridge: p.brunnel === 'bridge' };
    if (kind === 'path' && p.subclass === 'cycleway') r.w = 2.6; if (kind === 'path' && p.subclass === 'pedestrian') r.w = 4.5;
    line(f, 20, g => c => c.road.push({ g, r }));
  });
  each('transportation_name', f => { const n = f.props.name || f.props['name:latin'] || ''; if (f.type === 2 && (n || f.props.ref)) line(f, 12, g => c => c.name.push({ g, name: n, ref: f.props.ref || '' })); });
  each('building', f => {
    if (f.type !== 3 || f.props.hide_3d) return;
    for (const p of polygons(f.geom)) {
      const b = bbox(p[0]), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      const o = { p, b, h: +f.props.render_height || 5, h0: +f.props.render_min_height || 0, home: Math.floor(cy / CELL) * SUB + Math.floor(cx / CELL), inside: cx >= 0 && cy >= 0 && cx < EXT && cy < EXT };
      spread(b, 60, c => c.house.push(o));
    }
  });
  for (const c of cells) { const l = c.area.filter(a => LAVORO[a.kind]); if (l.length) for (const h of c.house) if (cells[h.home] === c) h.aree = l; }
  for (const c of cells) for (const a of c.house) { // corpi di fabbrica sovrapposti: niente muri doppi che sfarfallano
    if (a.checked) continue; a.checked = true; const mx = (a.b[0] + a.b[2]) / 2, my = (a.b[1] + a.b[3]) / 2, sa = (a.b[2] - a.b[0]) * (a.b[3] - a.b[1]);
    for (const b of c.house) {
      if (b === a || mx < b.b[0] || mx > b.b[2] || my < b.b[1] || my > b.b[3] || (b.b[2] - b.b[0]) * (b.b[3] - b.b[1]) <= sa) continue;
      if (!insideRing(b.p[0], mx, my)) continue;
      if (a.h <= b.h + 0.2 && b.h0 <= a.h0 + 0.2) { a.gone = true; break; }
      a.p = a.p.map(r => r.map((v, i) => (i % 2 ? my + (v - my) * 0.992 : mx + (v - mx) * 0.992))); a.seed = b.seed ||= hash2(b.b[0], b.b[1], 6); break;
    }
  }
  return cells;
}
// Distanza di un punto da una spezzata, in unità di tile.
function vicinoA(g, x, y) { let b = 1e18; for (let i = 0; i + 3 < g.length; i += 2) { const dx = g[i + 2] - g[i], dy = g[i + 3] - g[i + 1], t = clamp(((x - g[i]) * dx + (y - g[i + 1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); b = Math.min(b, (g[i] + dx * t - x) ** 2 + (g[i + 1] + dy * t - y) ** 2); } return Math.sqrt(b); }
// Davanti ai Murazzi l'acqua arriva fino alla banchina, dovunque la mappa metta la riva.
function specchioDavanti(PO, d, ox, oz, C) { const F = PO.fondale; if (!F.some(([x, z]) => x > ox - 40 && x < ox + C + 40 && z > oz - 40 && z < oz + C + 40)) return d; return (x, z) => (inside(F, x + ox, z + oz) ? 0 : d ? d(x, z) : 1e3); }
function insideRing(p, x, y) { let r = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) r = !r; return r; }
function bbox(r) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (let i = 0; i < r.length; i += 2) { const x = r[i], y = r[i + 1]; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
  return [a, b, c, d];
}

// ---- Cella ----
export function buildChunk(W, cx, cy, tile, demWin) {
  const { frame, route: R, sun, detail } = W; R.k4 = Math.max(1, Math.round(4 / R.ds)); // campioni in circa quattro metri: arredo e controlli ragionano in metri
  const sx = cx & 7, sy = cy & 7, tr = tileRect(frame, 14, cx >> 3, cy >> 3), C = tr.size / SUB;
  const ox = tr.x + sx * C, oz = tr.z + sy * C, k = tr.size / EXT; // metri per unità di tile
  const cell = tile ? tile[sy * SUB + sx] : null, u0 = sx * CELL, v0 = sy * CELL;
  const X = u => (u - u0) * k, Zt = v => (v - v0) * k; // da tile a metri locali della cella

  // Campioni del percorso vicini alla cella
  const near = [], mine = [];
  let dist = 1e9;
  for (const i of W.nearby(ox - 64, oz - 64, ox + C + 64, oz + C + 64)) {
    near.push(i);
    const x = R.X[i] - ox, z = R.Z[i] - oz;
    if (x >= 0 && z >= 0 && x < C && z < C) mine.push(i);
    dist = Math.min(dist, Math.hypot(Math.max(0, -x, x - C), Math.max(0, -z, z - C)));
  }
  if (dist > 60) dist = Math.min(dist, W.distance(ox + C / 2, oz + C / 2) - C * 0.7);
  if (cell && !R.known) matchWays(R, near, cell, X, Zt, ox, oz);
  const viale = R.E && dist < 60 ? corso(R, near, cell, X, Zt, ox, oz, C) : null; if (viale && dist < 48) dist = Math.min(dist, 12); // la fascia di un corso arriva ben oltre la carreggiata

  const SD = W.stadi.filter(S => S.y !== null && S.bordo(ox + C / 2, oz + C / 2) < C * 0.75 + 60); // stadi che toccano la cella

  // Attorno a un circuito: spianate alla loro quota vera, altezze dei palazzi, niente case dove stanno tribune e box.
  const CI = R.circuito ? CIRCUITI[R.circuito] : null; if (CI && !W.zone) { W.zone = CI.zone.map(q => { const p = q.p.map(([lon, lat]) => [frame.x(lon), frame.z(lat)]), a = p.map(v => v[0]), b = p.map(v => v[1]); return { ...q, p, b: [Math.min(...a), Math.min(...b), Math.max(...a), Math.max(...b)] }; }); W.alte = CI.case.map(([lon, lat, h]) => [frame.x(lon), frame.z(lat), h]); }
  const ZN = (CI ? W.zone : []).filter(q => q.b[0] < ox + C + 12 && q.b[2] > ox - 12 && q.b[1] < oz + C + 12 && q.b[3] > oz - 12);
  if (CI && cell) for (const h of cell.house) if (h.visto !== W) {
    h.visto = W; const t = W.alte.find(([x, z]) => { const u = (x - ox) / k + u0, v = (z - oz) / k + v0; return u > h.b[0] && u < h.b[2] && v > h.b[1] && v < h.b[3] && insideRing(h.p[0], u, v); }); if (t) h.tall = t[2];
    const cx = X((h.b[0] + h.b[2]) / 2) + ox, cz = Zt((h.b[1] + h.b[3]) / 2) + oz; if (W.zone.some(q => q.v && inside(q.p, cx, cz))) h.gone = true;
  }

  // Roma: le zone archeologiche tra i Fori e il Palatino, e il Tevere (non le fontane, che la mappa segna come acqua).
  const RM = !!R.roma; if (W.monumenti.length && cell) { W.rovine ||= ROVINE.map(p => p.map(([lon, lat]) => [frame.x(lon), frame.z(lat)])); for (const h of cell.house) if (h.rudere === undefined) { const cx = X((h.b[0] + h.b[2]) / 2) + ox, cz = Zt((h.b[1] + h.b[3]) / 2) + oz; h.rudere = h.h < 9 && W.rovine.some(p => inside(p, cx, cz)); } }
  const PO = W.po, fiumi = RM && cell ? cell.water.filter(p => Math.abs(ringArea(p[0])) * k * k > 4000 || p[0].some(v => v < 0 || v > EXT)) : PO && cell ? fiume(PO, cell, X, Zt, ox, oz) : [], PI = PO ? PO.piane.filter(q => q.b[0] < ox + C + 12 && q.b[2] > ox - 12 && q.b[1] < oz + C + 12 && q.b[3] > oz - 12) : []; // Torino: il Po ai suoi livelli veri, i Murazzi piatti

  const CO = !!R.costa, collina = CO || R.torino === 'superga' || R.torino === 'maddalena', scarto = collina ? alza(W, ox, oz, C) : null;
  // --- Terreno ---
  const n = fiumi.length && dist < 330 ? (dist < 100 ? 44 : 32) : PI.length ? 40 : collina && dist < 26 ? CO ? 40 : 46 : dist < 26 ? (detail > 1 ? 48 : 40) : dist < 90 ? 24 : dist < 300 ? 14 : 9;
  const st = C / n, m = n + 3, HG = new Float32Array(m * m), nc = near.length;
  const nx = new Float32Array(nc), nz = new Float32Array(nc);
  for (let i = 0; i < nc; i++) { nx[i] = R.X[near[i]] - ox; nz[i] = R.Z[near[i]] - oz; }
  // Nel giro dei tre stadi la città attorno alla strada è piatta davvero: il rilievo, che risente ancora dei palazzi, torna piano e lontano dalla strada.
  const piatta = R.V || RM, largo = piatta ? 140 : 60, vic = piatta ? W.nearby(ox - largo, oz - largo, ox + C + largo, oz + C + largo) : near, vx = piatta ? Float32Array.from(vic, i => R.X[i] - ox) : nx, vz = piatta ? Float32Array.from(vic, i => R.Z[i] - oz) : nz, vn = vic.length;
  const MN = W.monumenti.flatMap(o => o.spiana).filter(q => q[0] > ox - q[2] - 40 && q[0] < ox + C + q[2] + 40 && q[1] > oz - q[2] - 40 && q[1] < oz + C + q[2] + 40);
  const rampa = PI.length ? quotaRampa(R, near) : null, cut = new Uint8Array(m * m), bagnato = PO ? specchioDavanti(PO, fiumi.length ? acque({ water: fiumi }, C / k, u0, v0, C) : null, ox, oz, C) : RM ? (fiumi.length ? acque({ water: fiumi }, C / k, u0, v0, C) : null) : cell?.water.length && demWin?.acqua ? acque(cell, C / k, u0, v0, C) : null; // dove c'è acqua il terreno è piatto e basso, non segue le rive
  const ground = (x, z, mark) => {
    let base = demWin ? demWin(x + ox, z + oz) + (scarto ? scarto(x, z) : 0) : null, acqua = false, riva = 1, rigida = false; if (PO) { const r = bagnato ? bagnato(x, z) : 1e3; if (r < 60) { const L = PO.livello(x + ox, z + oz)[0]; if (r < 3) { base = L - 1.5; acqua = true; riva = 0; } else { base = clamp(base ?? L + 3, L + 0.5 + r * 0.05, L + 2 + r * 0.5); riva = smooth(4, 20, r); } } } else if (RM) { if (bagnato && bagnato(x, z) < 4) { base = TEVERE; acqua = true; riva = 0; } } else if (base != null && bagnato) { const r = bagnato(x, z); riva = smooth(8, 26, r); if (r < 26) { const a = demWin.acqua(x + ox, z + oz); if (!r) { base = Math.min(base, a); acqua = true; } else if (a < 2.5) base = Math.min(base, a + 1.2 + r * 0.2); } } // moli e spiagge stanno bassi sul mare; oltre, la scogliera
    if (!acqua) for (const [a, b, r, y] of MN) { const f = smooth(38, 0, Math.hypot(x + ox - a, z + oz - b) - r); if (f > 0) base = base == null ? y : base + (y - base) * f; }
    for (const q of ZN) if (inside(q.p, x + ox, z + oz)) { base = q.y; acqua = false; riva = 1; }
    if (!acqua) for (const q of PI) if (inside(q.p, x + ox, z + oz)) { base = q.c === 'banchina' ? rampa(x + ox, z + oz) - 0.13 : q.y; riva = 1; rigida = true; }
    for (const S of SD) { const f = smooth(48, 0, S.bordo(x + ox, z + oz)); if (f > 0) base = base == null ? S.y - 0.13 : base + (S.y - 0.13 - base) * f; }
    let bd = largo * largo, bi = -1;
    for (let i = 0; i < vn; i++) { const dx = vx[i] - x, dz = vz[i] - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } }
    if (bi < 0) return base ?? W.fallbackHeight(x + ox, z + oz);
    const i = vic[bi], [hr, d] = projectOn(R, i, x + ox, z + oz), f = R.F[i]; let half = (R.W[i] || 6) / 2 + (f & F_BOX ? 14 : f & F_PIANO ? 11 : f & F_PISTA ? 3.5 : 2);
    if (R.E) { const a = Math.max(0, i - 1), b = Math.min(R.n - 1, i + 1); half = ((R.X[b] - R.X[a]) * (z + oz - R.Z[i]) - (R.Z[b] - R.Z[a]) * (x + ox - R.X[i]) > 0 ? R.dx : R.sx)[i]; }
    if (base == null) base = hr; if (PO && acqua) half = Math.min(half, (R.W[i] || 6) / 2 + 0.6); else if (collina) half = (R.W[i] || 6) / 2 + 2; // in collina la strada è tagliata nel pendio
    if (f & F_TUNNEL) { if (mark !== undefined && d < half + 1.5) cut[mark] = 2; return d < 14 ? Math.max(base, hr + 7.4) : base; }
    if (f & F_BRIDGE) return d < half + 3 ? Math.min(base, hr - 1.5) : base;
    if (mark !== undefined && d < half + 1.5) cut[mark] = 1;
    const y = hr - (collina ? 0.17 : 0.13); if (d <= half) return y; if (rigida) return y + (base - y) * smooth(0, 2.2, d - half);
    const salto = acqua ? (PO ? 1.6 : 3) : PO && !collina ? clamp(Math.abs(base - y) * 2.6 + 8, 10, 56) : collina ? clamp(Math.abs(base - y) * 1.1 + 4.5, 6, 38) : clamp(Math.abs(base - y) * 1.7 + 7, 9, 52); if (piatta) return y + (base - y) * smooth(0, 1, (d - half - 26 * riva) / (salto + (clamp(largo - half - 32, 9, 70) - salto) * riva));
    return y + (base - y) * smooth(0, 1, (d - half) / salto); // il fiume accanto alla strada resta in basso, come sotto i Murazzi
  };
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) HG[j * m + i] = ground((i - 1) * st, (j - 1) * st, j * m + i);
  const surf = (x, z) => {
    const u = clamp(x / st + 1, 0, m - 1.001), v = clamp(z / st + 1, 0, m - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, p = j * m + i;
    return f + g < 1 ? HG[p] + (HG[p + 1] - HG[p]) * f + (HG[p + m] - HG[p]) * g : HG[p + m + 1] + (HG[p + m] - HG[p + m + 1]) * (1 - f) + (HG[p + 1] - HG[p + m + 1]) * (1 - g);
  };
  const nv = (n + 1) * (n + 1) + 4 * (n + 1), GP = new Float32Array(nv * 3), GN = new Int8Array(nv * 4), GC = new Uint8Array(nv * 4), GI = [];
  const snowline = 2950 - Math.max(0, Math.abs(frame.lat0) - 46) * 90;
  let q = 0;
  const put = (x, y, z, a, b, c, col, t) => { GP[q * 3] = x; GP[q * 3 + 1] = y; GP[q * 3 + 2] = z; GN[q * 4] = a * 127; GN[q * 4 + 1] = b * 127; GN[q * 4 + 2] = c * 127; GC[q * 4] = col[0]; GC[q * 4 + 1] = col[1]; GC[q * 4 + 2] = col[2]; GC[q * 4 + 3] = t * 255; return q++; };
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const p = (j + 1) * m + i + 1, y = HG[p];
    const a = (HG[p - 1] - HG[p + 1]) / (2 * st), c = (HG[p - m] - HG[p + m]) / (2 * st), l = Math.hypot(a, 1, c);
    let [col, t] = surfaceTint(y, 1 / l, i * st + ox, j * st + oz, snowline); if ((CI || RM) && y > 1) { const v = smooth(0.988, 0.94, 1 / l) * 0.9; if (v > t) { const g = 0.86 + 0.26 * vnoise((i * st + ox) / 7, (j * st + oz) / 7, 9); col = [104 * g, 128 * g, 76 * g]; t = v; } } // i pendii attorno alla città sono macchia, non selciato
    put(i * st, y, j * st, a / l, 1 / l, c / l, col, t);
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const p = (j + 1) * m + i + 1, kinds = cut[p] | cut[p + 1] | cut[p + m] | cut[p + m + 1];
    if (kinds === 3) { let b = 1e9, w = 6; const x = (i + 0.5) * st, z = (j + 0.5) * st; for (let k = 0; k < nc; k++) { const d = (nx[k] - x) ** 2 + (nz[k] - z) ** 2; if (d < b) { b = d; w = R.W[near[k]] || 6; } } if (Math.sqrt(b) < w / 2 + 3.8) continue; } // bocca della galleria: il buco sta tutto dietro il portale
    const a = j * (n + 1) + i, b = a + n + 1; GI.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const drop = n > 30 ? 4 : n > 12 ? 9 : 22; // gonna laterale: nasconde le fessure tra celle con dettaglio diverso
  const rim = (list, rev) => { const s = []; for (const a of list) s.push(put(GP[a * 3], GP[a * 3 + 1] - (cut[(Math.floor(a / (n + 1)) + 1) * m + a % (n + 1) + 1] === 2 ? 1.2 : drop), GP[a * 3 + 2], GN[a * 4] / 127, GN[a * 4 + 1] / 127, GN[a * 4 + 2] / 127, [GC[a * 4], GC[a * 4 + 1], GC[a * 4 + 2]], GC[a * 4 + 3] / 255)); for (let i = 0; i < list.length - 1; i++) { const a = list[i], b = list[i + 1], c = s[i], d = s[i + 1]; rev ? GI.push(a, c, b, b, c, d) : GI.push(a, b, c, b, d, c); } };
  const seq = Array.from({ length: n + 1 }, (_, i) => i);
  rim(seq, false); rim(seq.map(i => n * (n + 1) + i), true); rim(seq.map(i => i * (n + 1)), true); rim(seq.map(i => i * (n + 1) + n), false);

  // --- Maschera di ciò che cresce e ciò che è occupato ---
  const RV = !!R.torino || CO, oltre = RV ? 48 : 0, M = oltre ? 138 : 96, mask = cell ? paintMask(W, cell, M, k, u0, v0, C, SD, ox, oz, oltre) : null; if (CO && mask && dist < 900) rimbosca(mask, M, { C, W, ox, oz, oltre, surf, bagnato, case_: cell.house.filter(h => !h.gone).map(h => [X(h.b[0]), Zt(h.b[1]), X(h.b[2]), Zt(h.b[3])]) }); const ciglio = RV && mask && nc ? avvicina(mask, M, C, R, near, ox, oz, oltre) : []; // a Torino la maschera va un po' oltre la cella: boschi e ombre continuano da una all'altra
  const maskAt = (x, z) => { if (!mask) return [0, 0, 0]; const i = clamp(Math.floor((x + oltre) / (C + 2 * oltre) * M), 0, M - 1), j = clamp(Math.floor((z + oltre) / (C + 2 * oltre) * M), 0, M - 1), p = (j * M + i) * 4; return [mask[p], mask[p + 1], mask[p + 2]]; };
  const roadDist = (x, z) => { let b = 1e9, bi = -1; for (let i = 0; i < nc; i++) { const d = (nx[i] - x) ** 2 + (nz[i] - z) ** 2; if (d < b) { b = d; bi = i; } } return bi < 0 ? 999 : Math.sqrt(b) - (R.W[near[bi]] || 6) / 2; };

  const mesh = new Mesher(dist < 60 ? 9000 : 3000), shade = [], via = mine.length ? strada(R, mine, cell, X, Zt, ox, oz, Math.max(cell ? cell.house.length : 0, RM ? 30 : 0)) : null, tifo = cell && W.tifo.size ? piazza(W, R, mine, near, cell, X, Zt, surf, ox, oz) : null;
  const town = Math.max(cell ? cell.house.length : 0, RM ? 30 : 0); let cover = 0; if (cell) for (const h of cell.house) if (h.home === sy * SUB + sx) cover += Math.abs(ringArea(h.p[0])) / (CELL * CELL); // quota di suolo edificato
  if (cell && SD.length) for (const h of cell.house) { const hx = X((h.b[0] + h.b[2]) / 2) + ox, hz = Zt((h.b[1] + h.b[3]) / 2) + oz; if (SD.some(S => S.bordo(hx, hz) < 4)) h.gone = true; }
  if (R.E) luoghi(mesh, W, ox, oz, C, surf, cell, X, Zt); if (W.monumenti.length) monumenti(mesh, W, ox, oz, C, cell, X, Zt, surf); if (RM) { mura(mesh, W, R, ox, oz, C, W.nearby(ox - 170, oz - 170, ox + C + 170, oz + C + 170)); if (RM && bagnato && dist < 420) argini(mesh, W, R, fiumi, cell.road, X, Zt, ox, oz, C, surf, near, bagnato, EXT); }
  const ponti_ = PO ? PO.ponti.flatMap(p => { const L = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]), r = p.w / 2 + 6.5, n = Math.max(1, Math.round(L / (r * 0.7))); return Array.from({ length: n + 1 }, (_, i) => [p.a[0] + (p.b[0] - p.a[0]) * i / n - ox, p.a[1] + (p.b[1] - p.a[1]) * i / n - oz, r * r]); }).filter(q => q[0] > -40 && q[1] > -40 && q[0] < C + 40 && q[1] < C + 40) : [], sottoPonte = (x, z) => ponti_.some(q => (q[0] - x) ** 2 + (q[1] - z) ** 2 < q[2]); // sotto i ponti niente alberi né lampioni
  const radure = [...ponti_, ...(PO ? [-90, 0, 90].map(u => [...PO.piazza.M(u, 0), 68]).map(([a, b, r]) => [a - ox, b - oz, r * r]) : []), ...(tifo?.evita || []), ...[...(CO ? near.filter(i => i % R.k4 === 0 && inGalleria(R, i, 6)).map(i => [R.X[i], R.Z[i], (R.W[i] || 6) / 2 + 3.4]) : []), ...W.monumenti.flatMap(o => [...o.via, ...o.spiana.map(q => [q[0], q[1], q[2] * 0.9])])].map(([a, b, r]) => [a - ox, b - oz, r * r])];
  const dentroC = i => { const x = R.X[i] - ox, z = R.Z[i] - oz; return x >= 0 && z >= 0 && x < C && z < C; }; if (R.roma && mine.length) { const muri = cell ? cell.house.filter(h => !h.gone).map(h => h.p[0]) : []; alberate(mesh, W, R, mine, ox, oz, surf, (x, z) => { const u = x / k + u0, v = z / k + v0; return !(cell?.water || []).some(p => insideRing(p[0], u, v)) && !muri.some(r => insideRing(r, u, v)); }, shade, { FILARI, GUARDIE, PONTE, CANCELLO: true, dist, ombre: near.filter(i => !dentroC(i)) }); }
  if (PO) { mesh.suolo = surf; sponde(mesh, W, R, ox, oz, C, near, dist); }
  if (RV && mine.length) { const muri = cell ? cell.house.filter(h => !h.gone).map(h => h.p[0]) : [], altre = cell ? cell.road.filter(o => o.r.rank > 1 && !o.r.tunnel) : []; alberate(mesh, W, R, mine, ox, oz, surf, (x, z) => { const u = x / k + u0, v = z / k + v0; return !sottoPonte(x, z) && !(bagnato && bagnato(x, z) < 2.5) && !muri.some(r => insideRing(r, u, v)) && !altre.some(o => vicinoA(o.g, u, v) * k < o.r.w / 2 + 0.6) && !near.some(i => Math.hypot(R.X[i] - ox - x, R.Z[i] - oz - z) < (R.W[i] || 6) / 2 + 0.9); }, shade, { FILARI: CO ? FILARI_SR : FILARI_TO[R.torino], dist, ombre: near.filter(i => !dentroC(i)) }); }
  const gente = SD.length && dist < 60 ? new Mesher(6000) : null; for (const S of SD) stadio(mesh, gente, S, ox, oz, C, R, near, dist, sun);
  if (cell) for (const h of cell.house) if (!h.gone && h.inside && h.home === sy * SUB + sx) { const s = h.rudere && W.monumenti.length ? rudere(mesh, h, X, Zt, surf, ox, oz, dist, R, near) : house(mesh, h, X, Zt, surf, ox, oz, dist, R, near, W, town); if (s) h.top = s; }
  if (R.torino && mask && dist < 900) { chioma(mesh, { C, ox, oz, dist, surf, maskAt, roadDist, evita: radure, collina }); if (dist < 40) margine(mesh, W, { C, ox, oz, cx, cy, surf, maskAt, roadDist, evita: radure, shade, libero: (x, z) => !(bagnato && bagnato(x, z) < 2) }); if (bagnato && dist < 420) rive(mesh, { C, ox, oz, cx, cy, dist, surf, maskAt, roadDist, evita: radure, shade, bagnato, vuoto: (x, z) => PI.some(q => inside(q.p, x + ox, z + oz)) || PO.ponti.some(p => { const dx = p.b[0] - p.a[0], dz = p.b[1] - p.a[1], t = clamp(((x + ox - p.a[0]) * dx + (z + oz - p.a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(p.a[0] + dx * t - x - ox, p.a[1] + dz * t - z - oz) < p.w / 2 + 3; }) }); if (mine.length && !collina) passeggio(mesh, R, mine, ox, oz, surf, (x, z) => !sottoPonte(x, z) && !(bagnato && bagnato(x, z) < 1.5) && !near.some(i => Math.hypot(R.X[i] - ox - x, R.Z[i] - oz - z) < (R.W[i] || 6) / 2 + 0.6), R.torino === 'po-sud' ? [[890, 1220], [1250, 2330], [2490, 3170], [3950, 5900]] : [[275, 1000], [1230, 3030]]); if (mine.length && via) bordi(mesh, W, R, mine, ox, oz, surf, via, bagnato, collina, maskAt, C, radure); }
  if (CO && mask && dist < 900) { chioma(mesh, { C, ox, oz, dist, surf, maskAt, roadDist, evita: radure, collina: dist >= 170, quota: 14, tinta: [0.90, 0.88, 0.94] }); if (dist < 40) margine(mesh, W, { C, ox, oz, cx, cy, surf, maskAt, roadDist, evita: radure, shade, libero: (x, z) => !(bagnato && bagnato(x, z) < 2) }); if (mine.length && via) { bordi(mesh, W, R, mine, ox, oz, surf, via, bagnato, true, maskAt, C, radure, { town, salta: i => inGalleria(R, i, 3) || calca(R, i) > 0.2 }); gallerie(mesh, R, mine, ox, oz, shade); cabina(mesh, R, mine, ox, oz, surf); } porti(mesh, W, ox, oz, C, dist); }
  trees(mesh, W, { C, ox, oz, dist, surf, maskAt, roadDist, town, cx, cy, shade, evita: radure, dentro: viale?.dentro, collina, sun });
  const muriSR = CO && mine.length && cell ? cell.house.filter(h => !h.gone).map(h => h.p[0]) : [], vieSR = CO && mine.length && cell && calca(R, mine[mine.length >> 1]) + calca(R, mine[0]) + calca(R, mine[mine.length - 1]) > 0 ? cell.road.filter(o => o.r.rank > 1 && !o.r.tunnel).flatMap(({ g, r }) => { const l = []; for (let p = 0; p + 3 < g.length; p += 2) l.push([X(g[p]), Zt(g[p + 1]), X(g[p + 2]) - X(g[p]), Zt(g[p + 3]) - Zt(g[p + 1]), r.w / 2 + 0.25]); return l; }) : [], sgombro = (i, x, z) => { // la strada su cui si pedala sulla mappa è spesso disegnata più larga: quella non conta, le altre sì
    const [tx, tz] = direzione(R, i), px = R.X[i] - ox, pz = R.Z[i] - oz, d = (s, a, b) => { const t = clamp(((a - s[0]) * s[2] + (b - s[1]) * s[3]) / (s[2] * s[2] + s[3] * s[3] || 1), 0, 1); return Math.hypot(s[0] + s[2] * t - a, s[1] + s[3] * t - b); };
    return !vieSR.some(s => d(s, x, z) < s[4] && !(Math.abs(s[2] * tz - s[3] * tx) < 0.35 * Math.hypot(s[2], s[3]) && d(s, px, pz) < 3.4)) && !near.some(j => Math.abs(j - i) > 6 * R.k4 && Math.hypot(R.X[j] - ox - x, R.Z[j] - oz - z) < (R.W[j] || 6) / 2 + 0.45); }, gentili = CO && mine.length && via ? folla(mesh, R, mine, ox, oz, surf, { via, evita: tifo?.evita || [], shade, libero: (i, x, z) => { const u = x / k + u0, v = z / k + v0; return sgombro(i, x, z) && !inGalleria(R, i, 6) && !(bagnato && bagnato(x, z) < 1.5) && !muriSR.some(r => insideRing(r, u, v)); } }) : null;
  const vuoti = (tifo?.evita || []).filter(e => e[2] > 9); if (viale) arredo(viale, mesh, shade, vuoti); // sotto le chiome alte i cartelloni si vedono: basta liberare il posto
  if (via && !RM && !RV) filari(mesh, R, mine, via, cell, X, Zt, ox, oz, surf, shade, tifo?.evita || []);
  const T = dist < 26 ? (SD.some(S => S.bordo(ox + C / 2, oz + C / 2) < C * 0.7) && near.some(i => R.F[i] & F_STADIO) ? 1024 : 512) : dist < 260 ? 256 : 128;
  const bitmap = paintGround(W, cell, T, k, u0, v0, C, { town, cover, shade, teli: tifo?.ombre || [], alt: surf(C / 2, C / 2), sun, R, near, ox, oz, stadi: SD, C, viale, zone: CI && ZN, piane: PI, fiumi, ciglio, lontana: dist >= 900, dist, bagnato, surf, maskAt });
  const acqua = PO && bagnato && dist < 900 ? specchio(PO, ox, oz, C, bagnato) : null;
  const road = mine.length || viale ? ribbon(W, R, mine, ox, oz, via, mesh, surf, town, C, viale) : null;
  const names = cell && mine.length ? streetNames(R, mine, cell, X, Zt, ox, oz) : null;

  return {
    ox, oz, C, dist, tris: GI.length / 3 + mesh.ni / 3,
    ground: { P: GP, N: GN, C: GC, I: nv < 65536 ? Uint16Array.from(GI) : Uint32Array.from(GI) }, bitmap, objects: mesh.done(), folla: gente?.done(), acqua, road, names, posti: tifo?.posti, persone: CO ? gentili : viale && persone(viale, vuoti),
  };
}

function projectOn(R, i, x, z) {
  let bd = Math.hypot(R.X[i] - x, R.Z[i] - z), h = R.H[i];
  for (const j of [i - 1, i + 1]) {
    if (j < 0 || j >= R.n) continue;
    const ax = R.X[i], az = R.Z[i], dx = R.X[j] - ax, dz = R.Z[j] - az, l = dx * dx + dz * dz; if (!l || l > 400) continue;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / l, 0, 1), d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d < bd - 1e-9) { bd = d; h = R.H[i] + (R.H[j] - R.H[i]) * t; }
  }
  return [h, bd];
}

const ROCK = [150, 143, 133], SNOW = [240, 245, 250], ALPINE = [150, 154, 98];
export function surfaceTint(y, ny, x, z, snowline) {
  const wob = (vnoise(x / 90, z / 90, 3) - 0.5) * 2, rock = smooth(0.80, 0.66, ny + wob * 0.03) * 0.92, alp = smooth(1950, 2450, y + wob * 160) * 0.62, snow = smooth(snowline - 120, snowline + 160, y + wob * 180) * smooth(0.62, 0.78, ny);
  let col = ALPINE, t = alp;
  if (rock > t) { const s = 0.88 + 0.2 * vnoise(x / 14, y / 9, 5); col = [ROCK[0] * s, ROCK[1] * s, ROCK[2] * s]; t = rock; }
  if (snow > 0.02) { col = snow > t ? SNOW : col; t = Math.max(t, snow); }
  return [col, t];
}

// ---- Percorsi senza informazioni sulla strada (GPX, Strava): si leggono dalla strada OSM più vicina ----
function matchWays(R, near, cell, X, Zt, ox, oz) {
  let last = null;
  for (const i of near) {
    if (R.W[i]) { last = R.W[i]; continue; }
    const x = R.X[i] - ox, z = R.Z[i] - oz, j = Math.min(R.n - 1, i + 1), h = Math.max(0, i - 1), tx = R.X[j] - R.X[h], tz = R.Z[j] - R.Z[h], tl = Math.hypot(tx, tz) || 1;
    let best = null, bd = 14;
    for (const { g, r } of cell.road) for (let p = 0; p + 3 < g.length; p += 2) {
      const ax = X(g[p]), az = Zt(g[p + 1]), dx = X(g[p + 2]) - ax, dz = Zt(g[p + 3]) - az, l = Math.hypot(dx, dz); if (!l) continue;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / l / l, 0, 1), d = Math.hypot(ax + dx * t - x, az + dz * t - z) + (r.kind === 'path' ? 3 : 0);
      if (d < bd && Math.abs(dx * tx + dz * tz) / l / tl > 0.8) { bd = d; best = r; }
    }
    const [w, look] = best ? roadLook(best.cls === 'minor' ? 'residential' : best.cls, best.rough ? 'unpaved' : '', false) : [last || 6, ROAD.extra];
    R.W[i] = last ? clamp(w, last - 0.35, last + 0.35) : w; R.T[i] = look; last = R.W[i];
  }
}

// ---- Suolo: le mappe dipinte su una tela, una per cella ----
const canvases = new Map();
// Si dipinge con la CPU di questo worker: la GPU resta tutta per i fotogrammi.
const canvas = (name, s) => { let c = canvases.get(name + s); if (!c) { c = new OffscreenCanvas(s, s); c.ctx = c.getContext('2d', { willReadFrequently: true, alpha: true }); canvases.set(name + s, c); } return c; };
const trace = (g, r) => { g.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) g.lineTo(r[i], r[i + 1]); };
// Raggruppa gli elementi con la stessa chiave, nell'ordine in cui compaiono: un tracciato solo costa meno di tanti.
const fasci = (list, chiave) => { const m = new Map(); for (const o of list) { const k = chiave(o); (m.get(k) || m.set(k, []).get(k)).push(o); } return m; };
// Un anello sempre nello stesso verso: così tante case in un tracciato solo si sommano invece di cancellarsi dove si toccano.
const anello = (g, r, su) => { if (ringArea(r) > 0 === su) return trace(g, r); const n = r.length; g.moveTo(r[n - 2], r[n - 1]); for (let i = n - 4; i >= 0; i -= 2) g.lineTo(r[i], r[i + 1]); };
const pianta = (g, h) => h.p.forEach((r, i) => anello(g, r, i === 0));
const fillPoly = (g, p) => { g.beginPath(); for (const r of p) trace(g, r); g.fill('evenodd'); };

// Metri dalla riva (0 in acqua), con un margine attorno alla cella: le celle vicine danno la stessa risposta.
function acque(cell, E, u0, v0, C) { // E: lato della cella in unità di tile
  const M = 72, b = 0.125, c = canvas('h', M), g = c.ctx, s = M / (E * (1 + 2 * b)); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, M, M); g.setTransform(s, 0, 0, s, (-u0 + E * b) * s, (-v0 + E * b) * s); g.fillStyle = '#000'; for (const p of cell.water) fillPoly(g, p);
  const d = g.getImageData(0, 0, M, M).data, p = C * (1 + 2 * b) / M, D = new Float32Array(M * M); for (let i = 0; i < M * M; i++) D[i] = d[i * 4 + 3] > 127 ? 0 : 1e3; // D: metri dalla riva, 0 in acqua
  const q = p * 1.414, giu = (i, k, v) => { if (D[k] + v < D[i]) D[i] = D[k] + v; };
  for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const i = y * M + x; if (x) giu(i, i - 1, p); if (y) { giu(i, i - M, p); if (x) giu(i, i - M - 1, q); if (x < M - 1) giu(i, i - M + 1, q); } }
  for (let y = M - 1; y >= 0; y--) for (let x = M - 1; x >= 0; x--) { const i = y * M + x; if (x < M - 1) giu(i, i + 1, p); if (y < M - 1) { giu(i, i + M, p); if (x < M - 1) giu(i, i + M + 1, q); if (x) giu(i, i + M - 1, q); } }
  return (x, z) => { const i = Math.floor((x / C + b) / (1 + 2 * b) * M), j = Math.floor((z / C + b) / (1 + 2 * b) * M); return i >= 0 && j >= 0 && i < M && j < M ? D[j * M + i] : 1e3; };
}
function paintMask(W, cell, M, k, u0, v0, C, SD, ox, oz, oltre = 0) {
  const c = canvas('m', M), g = c.ctx, s = M / ((C + 2 * oltre) / k); u0 -= oltre / k; v0 -= oltre / k;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, M, M); g.setTransform(s, 0, 0, s, -u0 * s, -v0 * s);
  if (W.route.torino || W.route.costa) { g.lineJoin = 'round'; g.strokeStyle = '#ff0000'; g.lineWidth = 17 / k; g.beginPath(); for (const a of cell.area) if (a.kind === 'wood') trace(g, a.p[0]); g.stroke(); } // il bosco arriva fino al ciglio: la mappa lascia un vuoto lungo le strade
  let orto = !W.giardini; const case_ = v => v === 'residential' || v === 'suburb' || v === 'neighbourhood', giardini = () => { orto = true; g.fillStyle = '#005a00'; g.beginPath(); W.giardini.forEach(([x, z], n) => { const a = (x - ox) / k + u0 + oltre / k, b = (z - oz) / k + v0 + oltre / k; n ? g.lineTo(a, b) : g.moveTo(a, b); }); g.fill(); };
  for (const a of W.giardini ? [...cell.area].sort((a, b) => case_(b.kind) - case_(a.kind)) : cell.area) {
    let f = null; const v = a.kind; if (!orto && !case_(v)) giardini();
    if (v === 'wood') f = '#ff0000';
    else if (v === 'grass') f = a.sub === 'scrub' || a.sub === 'heath' ? '#8c0000' : a.sub === 'park' || a.sub === 'garden' ? '#005a00' : '#002800';
    else if (v === 'farmland') f = a.sub === 'orchard' || a.sub === 'plant_nursery' ? '#003c50' : a.sub === 'vineyard' ? '#003ca0' : '#001400';
    else if (v === 'residential' || v === 'suburb' || v === 'neighbourhood') f = '#00b400';
    else if (v === 'commercial' || v === 'industrial' || v === 'retail' || v === 'school' || v === 'hospital' || v === 'university' || v === 'college') f = '#007800';
    else if (v === 'pitch' || v === 'railway' || v === 'rock' || v === 'ice' || v === 'sand' || v === 'track' || v === 'stadium' || v === 'piazza' || v === 'playground') f = '#0000ff';
    else if (v === 'cemetery') f = '#004600';
    if (!f) continue; g.fillStyle = f; fillPoly(g, a.p);
  }
  if (!orto) giardini(); if (W.route.torino) { g.lineJoin = 'round'; for (const h of cell.house) { const a = Math.abs(ringArea(h.p[0])) * k * k; g.strokeStyle = a > 420 ? '#000082' : '#0000ff'; g.lineWidth = (a > 420 ? 34 : 6) / k; g.beginPath(); trace(g, h.p[0]); g.stroke(); } }
  g.fillStyle = '#0000ff'; for (const p of cell.water) fillPoly(g, p); g.beginPath(); for (const h of cell.house) pianta(g, h); g.fill();
  g.strokeStyle = '#0000ff'; g.lineJoin = 'round'; g.lineCap = 'round';
  for (const [w, l] of fasci(cell.road.filter(o => !o.r.tunnel), ({ r }) => r.w + (r.rank < 2 ? 1.5 : 3.4))) { g.lineWidth = w / k; g.beginPath(); for (const o of l) trace(g, o.g); g.stroke(); }
  g.lineWidth = 7 / k; for (const l of [...cell.rail, ...cell.tram]) { g.beginPath(); trace(g, l); g.stroke(); }
  g.lineWidth = 5 / k; for (const l of cell.stream) { if (l.tunnel) continue; g.beginPath(); trace(g, l.g); g.stroke(); }
  g.fillStyle = '#0000ff'; for (const S of SD) { const q = M / C * S.k; g.setTransform(S.ux * q, S.uz * q, S.vx * q, S.vz * q, (S.x - ox) * M / C, (S.z - oz) * M / C); g.beginPath(); g.roundRect(-S.area[0] - 5, -S.area[1] - 5, 2 * S.area[0] + 10, 2 * S.area[1] + 10, S.area[2]); g.fill(); }
  return g.getImageData(0, 0, M, M).data;
}

function paintGround(W, cell, T, k, u0, v0, C, o) {
  const c = canvas('g', T), g = c.ctx, s = T / (C / k), px = 1 / s; // px: un pixel in unità di tile
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const CO = !!o.R.costa, TO = !!o.R.torino || CO, C_ = CO ? { ...INK, ...VERDI_SR } : TO ? { ...INK, ...VERDI_TO } : INK, centro = o.R.roma ? INK.selciato : INK.centro; g.fillStyle = o.zone || o.R.roma ? centro : C_.prato; g.fillRect(0, 0, T, T); g.setTransform(s, 0, 0, s, -u0 * s, -v0 * s);
  g.lineJoin = 'round'; g.lineCap = 'round';
  if (cell) {
    const case_ = v => v === 'residential' || v === 'suburb' || v === 'neighbourhood', aloni = () => { const C2 = cell.house.map(h => [(h.b[0] + h.b[2]) / 2, (h.b[1] + h.b[3]) / 2]), fitto = h => { const x = (h.b[0] + h.b[2]) / 2, y = (h.b[1] + h.b[3]) / 2; let n = 0; for (const q of C2) if (Math.hypot(q[0] - x, q[1] - y) * k < 75) n++; return n > 4; }; for (const [r, l] of fasci(cell.house.filter(h => !h.gone), h => { const a = Math.abs(ringArea(h.p[0])) * k * k; return a > 420 && fitto(h) ? CO && o.town < 30 ? 6 : 19 : a > 160 ? CO && o.town < 30 ? 4 : 8.5 : CO ? 2.2 : 3.5; })) { g.strokeStyle = r > 8 ? centro : '#b1a98f'; g.lineWidth = 2 * r / k; g.beginPath(); for (const h of l) trace(g, h.p[0]); g.stroke(); } }; // a Torino la mappa non colora gli isolati: attorno ai palazzi c'è selciato, attorno alle ville ghiaia
    let fatti = !TO, orto = !W.giardini; const giardini = () => { orto = true; g.fillStyle = '#92a964'; g.beginPath(); W.giardini.forEach(([x, z], n) => { const a = (x - o.ox) / k + u0, b = (z - o.oz) / k + v0; n ? g.lineTo(a, b) : g.moveTo(a, b); }); g.fill(); }; for (const a of TO || W.giardini ? [...cell.area].sort((a, b) => case_(b.kind) - case_(a.kind)) : cell.area) {
      let f = null; const v = a.kind, u = a.sub; if (!fatti && !case_(v)) { fatti = true; aloni(); } if (!orto && !case_(v)) giardini();
      if (v === 'wood') f = C_.bosco;
      else if (v === 'grass') f = u === 'scrub' || u === 'heath' ? C_.arbusti : u === 'park' || u === 'garden' || u === 'village_green' ? C_.parco : u === 'meadow' || u === 'grassland' ? C_.prato : C_.erba;
      else if (v === 'farmland') f = u === 'orchard' ? INK.frutteto : u === 'vineyard' ? INK.vigna : INK.campi[Math.floor(a.seed * INK.campi.length)];
      else if (v === 'residential') f = o.cover > 0.27 || o.zone || o.R.roma ? centro : o.cover > 0.17 ? C_.abitato : C_.giardini;
      else f = { rock: INK.roccia, ice: INK.ghiaccio, sand: INK.sabbia, wetland: INK.palude, commercial: INK.commercio, retail: INK.commercio, industrial: INK.industria, school: INK.scuola, university: INK.scuola, college: INK.scuola, kindergarten: INK.scuola, hospital: INK.ospedale, cemetery: INK.cimitero, railway: INK.ferrovia, pitch: INK.campo, playground: INK.gioco, stadium: INK.stadio, track: INK.gioco, piazza: INK.piazza, quarry: INK.roccia, military: INK.erba }[v];
      if (!f) continue;
      g.fillStyle = f; fillPoly(g, a.p);
      if (v === 'farmland' && T > 200) rows(g, a, k, u0, v0, u === 'vineyard' ? 2.6 : u === 'orchard' ? 5 : 3.4, u === 'vineyard' ? 0.30 : 0.10, u === 'vineyard' ? '#56702f' : '#5d5a2a');
      if (v === 'pitch' && T > 200) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(px, 0.25 / k); g.beginPath(); trace(g, a.p[0]); g.stroke(); }
    }
    if (!fatti) aloni(); if (!orto) giardini(); if (CO && o.dist < 260) { const f = dipingiCosta(canvas, { N: T > 400 ? T / 2 : T > 200 ? T / 2 : T / 2, C, ox: o.ox, oz: o.oz, surf: o.surf, maskAt: o.maskAt, bagnato: o.bagnato, dist: o.dist }); if (f) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(f, 0, 0, T, T); g.restore(); } } if (W.po) { const V = W.po.piazza, q = (r, c) => { g.fillStyle = c; g.beginPath(); r.forEach(([u, w], n) => { const [x, z] = V.M(u, w), X = (x - o.ox) / k + u0, Z = (z - o.oz) / k + v0; n ? g.lineTo(X, Z) : g.moveTo(X, Z); }); g.fill(); }, R4 = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]]; if (Math.hypot(V.x - o.ox - C / 2, V.z - o.oz - C / 2) < 320) { q(R4(-V.a - 6, V.a + 10, -V.b - 8, V.b + 8), '#b2a894'); q(R4(V.a + 10, V.a + 42, -V.b - 60, V.b + 60), '#9b9890'); q(R4(V.a + 16, V.a + 30, -V.b - 90, V.b + 90), '#7d7e82'); for (const s of [-1, 1]) for (let a = -V.a; a < V.a; a += 18) q(R4(a, a + 0.9, s * 16, s * 44), '#c9c0ad'); for (const w of [-44, -16, 15.2, 43.2]) q(R4(-V.a, V.a, w, w + 0.8), '#c9c0ad'); } } // piazza Vittorio, lastricata
    g.fillStyle = o.R.roma ? INK.tevere : INK.acqua; for (const p of cell.water) fillPoly(g, p);
    if (W.po && o.fiumi.length) { g.strokeStyle = INK.riva; g.lineWidth = 9 / k; g.beginPath(); for (const p of o.fiumi) for (const r of p) trace(g, r); g.stroke(); g.fillStyle = o.lontana ? INK.po : '#8d8770'; for (const p of o.fiumi) fillPoly(g, p); if (o.near.length) { g.strokeStyle = INK.riva; g.lineWidth = 11 / k; for (const i of o.near) { g.beginPath(); g.arc((o.R.X[i] - o.ox) / k + u0, (o.R.Z[i] - o.oz) / k + v0, 5.5 / k, 0, 7); g.fillStyle = INK.riva; g.fill(); } } }
    if (o.R.roma && o.fiumi.length) { g.save(); g.beginPath(); for (const p of o.fiumi) for (const r of p) trace(g, r); g.clip('evenodd'); g.strokeStyle = '#a9a18c'; g.lineWidth = 9 / k; g.beginPath(); for (const p of o.fiumi) for (const r of p) trace(g, r); g.stroke(); g.restore(); } // la scarpata di pietra sotto i muraglioni
    g.strokeStyle = INK.acqua; for (const l of cell.stream) { if (l.tunnel) continue; g.lineWidth = (l.kind === 'river' ? 7 : l.kind === 'canal' ? 5 : 2.2) / k; g.beginPath(); trace(g, l.g); g.stroke(); }
    if (cell.rail.length) { // binari: massicciata e traversine (da lontano un filo unico)
      g.beginPath(); for (const l of cell.rail) trace(g, l); g.strokeStyle = '#8f8578'; g.lineWidth = 4.4 / k; g.stroke(); g.lineWidth = 1.9 / k; g.lineCap = 'butt'; if (T > 400) { g.strokeStyle = '#6a615a'; g.setLineDash([0.5 / k, 0.7 / k]); } else g.strokeStyle = '#80766b'; g.stroke(); g.setLineDash([]); g.lineCap = 'round';
    }
    if (o.R.V) for (const i of o.near) if (o.R.V[i] && !o.R.E[i] && i % o.R.k4 === 0) { g.fillStyle = INK.marciapiede; g.beginPath(); g.arc((o.R.X[i] - o.ox) / k + u0, (o.R.Z[i] - o.oz) / k + v0, ((o.R.W[i] || 6) / 2 + 9) / k, 0, 7); g.fill(); } // agli angoli tra due corsi c'è selciato, non prato
    if (cell.tram.length) { g.strokeStyle = '#8f9480'; g.lineWidth = 3 / k; g.beginPath(); for (const l of cell.tram) trace(g, l); g.stroke(); } // la sede del tram, dove corre fuori dalle strade
    // Strade: prima i bordi, poi il fondo, dalla più piccola alla più grande.
    const urban = o.town > 10 || !!o.R.V || !!W.po && Math.hypot(W.po.piazza.x - o.ox - C / 2, W.po.piazza.z - o.oz - C / 2) < 640, roads = [...(o.viale ? o.viale.strade : cell.road)].filter(r => !r.r.tunnel && !(o.R.roma && r.r.pensile)).sort((a, b) => a.r.rank - b.r.rank);
    for (const [k0, l] of fasci(roads.filter(o => o.r.rank > 1), ({ r }) => `${r.rough || !urban ? INK.ciglio : INK.marciapiede}|${r.w + (urban && r.rank > 2 ? 3.4 : 1.3)}`)) { const [col, w] = k0.split('|'); g.strokeStyle = col; g.lineWidth = w / k; g.beginPath(); for (const o of l) trace(g, o.g); g.stroke(); }
    if (o.viale) { g.fillStyle = INK.asfalto; for (const t of o.viale.tratti) { const v = VIALI[t.v], q = [...t.passi.map(i => o.viale.P(i, v.L)), ...t.passi.map(i => o.viale.P(i, v.D)).reverse()]; g.beginPath(); q.forEach(([x, z], n) => (n ? g.lineTo(x / k + u0, z / k + v0) : g.moveTo(x / k + u0, z / k + v0))); g.fill(); } } // il fondo dei corsi: le strisce in rilievo si posano sopra
    const fondo = r => (r.rough ? INK.sterrato : r.kind === 'path' ? (r.sub === 'pedestrian' || r.sub === 'footway' ? INK.piazza : r.sub === 'cycleway' ? (o.R.torino ? '#8d8a86' : '#a8695a') : INK.sentiero) : r.rank > 5 ? INK.asfaltoGrande : INK.asfalto);
    for (const [k0, l] of fasci(roads, ({ r }) => `${r.rank}|${fondo(r)}|${r.w}`)) {
      const [rank, col, w] = k0.split('|'); g.strokeStyle = col; g.lineWidth = Math.max(px, w / k); g.beginPath(); for (const o of l) trace(g, o.g); g.stroke();
      if (T > 400 && rank >= 5) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(px * 0.7, 0.14 / k); g.setLineDash([3 / k, 4.5 / k]); g.lineCap = 'butt'; g.stroke(); g.setLineDash([]); g.lineCap = 'round'; }
    }
    if (cell.tram.length && T > 400) { // due rotaie sottili, non una massicciata
      g.strokeStyle = 'rgba(214,218,222,.62)'; g.lineWidth = Math.max(px * 0.75, 0.12 / k); g.beginPath(); for (const l of cell.tram) for (const e of [-0.72 / k, 0.72 / k]) for (let i = 0; i + 3 < l.length; i += 2) { const dx = l[i + 2] - l[i], dy = l[i + 3] - l[i + 1], q = Math.hypot(dx, dy) || 1, nx = -dy / q * e, ny = dx / q * e; g.moveTo(l[i] + nx, l[i + 1] + ny); g.lineTo(l[i + 2] + nx, l[i + 3] + ny); } g.stroke();
    }
    g.fillStyle = 'rgba(70,64,56,.55)'; g.beginPath(); for (const h of cell.house) if (!h.gone) pianta(g, h); g.fill();
  }
  const base = () => { g.setTransform(s, 0, 0, s, -u0 * s, -v0 * s); g.lineJoin = 'round'; g.lineCap = 'round'; }, poi = S => S.key === 'roma'; for (const S of o.stadi) if (!poi(S)) dipingi(g, S, o.ox, o.oz, T / C); base();
  if (W.monumenti.length) suolo(g, W, (x, z) => [(x - o.ox) / k + u0, (z - o.oz) / k + v0], k); for (const S of o.stadi) if (poi(S)) { dipingi(g, S, o.ox, o.oz, T / C); base(); } // l'Olimpico di Roma sopra il piazzale del monumento
  for (const q of [...(o.zone || []), ...o.piane]) { g.fillStyle = INK[q.c]; g.beginPath(); q.p.forEach(([x, z], n) => (n ? g.lineTo((x - o.ox) / k + u0, (z - o.oz) / k + v0) : g.moveTo((x - o.ox) / k + u0, (z - o.oz) / k + v0))); g.fill(); }
  if (o.ciglio.length) { g.fillStyle = '#66754a'; g.beginPath(); for (let i = 0; i < o.ciglio.length; i += 2) { const x = o.ciglio[i] / k + u0, z = o.ciglio[i + 1] / k + v0; g.moveTo(x + 2.5 / k, z); g.arc(x, z, 2.5 / k, 0, 7); } g.fill(); } // terra del bosco fino al ciglio
  // Bordo e sottofondo della strada del percorso, sulla curva già arrotondata.
  if (o.near.length) {
    const R = o.R, seg = [];
    for (let i = 0; i < o.near.length; i++) if (i && o.near[i] === o.near[i - 1] + 1 && !((R.F[o.near[i]] ^ R.F[o.near[i - 1]]) & F_STADIO) && R.E?.[o.near[i]] === R.E?.[o.near[i - 1]] && !(R.roma && inPiazza(R.O[o.near[i]]) !== inPiazza(R.O[o.near[i - 1]]))) seg[seg.length - 1].push(o.near[i]); else seg.push([o.near[i]]);
    const tx = i => (R.X[i] - o.ox) / k + u0, tz = i => (R.Z[i] - o.oz) / k + v0;
    for (const p of seg) if (p.length > 1) {
      if (R.F[p[0]] & (F_BRIDGE | F_TUNNEL | F_STADIO) || R.E?.[p[0]]) continue;
      const w = R.W[p[p.length >> 1]] || 6, look = R.T[p[p.length >> 1]], citta = o.town >= 25 || !!R.V?.[p[0]] || !!W.po && Math.hypot(W.po.piazza.x - o.ox - C / 2, W.po.piazza.z - o.oz - C / 2) < 640, largo = R.roma && inPiazza(R.O[p[p.length >> 1]]);
      for (const [extra, col] of largo ? [] : [[citta ? 3.2 : 1.8, citta && look !== ROAD.sterrato ? INK.marciapiede : INK.ciglio], [0.5, look === ROAD.sterrato ? INK.sterrato : INK.asfalto]]) {
        g.strokeStyle = col; g.lineWidth = (w + extra) / k; g.beginPath(); p.forEach((i, n) => (n ? g.lineTo(tx(i), tz(i)) : g.moveTo(tx(i), tz(i)))); g.stroke();
      }
    }
  }
  // Grana larga del terreno (72 m di periodo), stesa una volta qui invece che a ogni pixel di ogni fotogramma.
  const gr = W.grana[T > 400 ? 0 : T > 200 ? 1 : 2], kp = T / C, off = v => -(((v % 72) + 72) % 72) * kp, pat = g.createPattern(gr, 'repeat'), sc = 72 / gr.width * kp;
  g.setTransform(1, 0, 0, 1, 0, 0); pat.setTransform(new DOMMatrix([sc, 0, 0, sc, off(o.ox), off(o.oz)])); g.globalCompositeOperation = 'multiply'; g.imageSmoothingEnabled = false; g.fillStyle = pat; g.fillRect(0, 0, T, T); g.globalCompositeOperation = 'source-over';
  // Ombre: tolgono opacità. Con l'alfa premoltiplicata il suolo si scurisce da solo e la strada può leggere l'ombra dal canale alfa.
  // Un tracciato solo, tutto nello stesso verso: dove due ombre si coprono non si sommano. Gli stadi passano da una tela a parte.
  const { dx, dz, cot } = o.sun, parte = o.stadi.length > 0, q = parte ? canvas('s', T).ctx : g;
  if (parte) q.clearRect(0, 0, T, T); else { q.globalCompositeOperation = 'destination-out'; q.globalAlpha = o.sun.shadow; } q.setTransform(s, 0, 0, s, -u0 * s, -v0 * s); q.fillStyle = '#000'; q.beginPath();
  if (cell && T > 128) for (const h of cell.house) {
    if (h.gone || h.h0 > 2) continue; const alta = h.tall || statura(h, Math.abs(ringArea(h.p[0])) * k * k, seme(h, (h.p[0][0] - u0) * k + o.ox, (h.p[0][1] - v0) * k + o.oz)), L = Math.min(38, alta * cot) / k, a = dx * L, b = dz * L, B = h.b;
    if (B[2] + Math.max(0, a) < u0 || B[0] + Math.min(0, a) > u0 + CELL || B[3] + Math.max(0, b) < v0 || B[1] + Math.min(0, b) > v0 + CELL) continue; const r = h.p[0], n = r.length; let area = 0;
    for (let i = 0; i + 3 < n; i += 2) area += r[i] * r[i + 3] - r[i + 2] * r[i + 1]; // bastano i muri opposti al sole e la pianta spostata: il resto sta sotto la casa
    for (let i = 0; i + 3 < n; i += 2) { const x = r[i], y = r[i + 1], X = r[i + 2], Y = r[i + 3], c = (X - x) * b - (Y - y) * a; if (c * area >= 0) continue; q.moveTo(x, y); if (c > 0) { q.lineTo(X, Y); q.lineTo(X + a, Y + b); q.lineTo(x + a, y + b); } else { q.lineTo(x + a, y + b); q.lineTo(X + a, Y + b); q.lineTo(X, Y); } }
    if (area > 0) { q.moveTo(r[0] + a, r[1] + b); for (let i = 2; i < n; i += 2) q.lineTo(r[i] + a, r[i + 1] + b); } else { q.moveTo(r[n - 2] + a, r[n - 1] + b); for (let i = n - 4; i >= 0; i -= 2) q.lineTo(r[i] + a, r[i + 1] + b); }
  }
  const ang = Math.atan2(dz, dx), ca = Math.cos(ang), sa = Math.sin(ang);
  for (const t of o.shade) { const L = t.h * cot * 0.5, x = (t.x + dx * L) / k + u0, y = (t.z + dz * L) / k + v0, R = (t.macchia ? t.r * 1.2 : Math.max(t.r, t.h * cot * 0.42)) / k; q.moveTo(x + ca * R, y + sa * R); q.ellipse(x, y, R, t.r / k, ang, 0, 2 * Math.PI); }
  for (const [ax, az, bx, bz, h0, h1] of o.teli) { // cartelloni e striscioni: la sagoma spostata dal sole, sempre nello stesso verso delle altre ombre
    const l0 = h0 * cot, l1 = h1 * cot + 0.35, p = [[ax + dx * l0, az + dz * l0], [bx + dx * l0, bz + dz * l0], [bx + dx * l1, bz + dz * l1], [ax + dx * l1, az + dz * l1]].map(([x, z]) => [x / k + u0, z / k + v0]); if ((p[1][0] - p[0][0]) * (p[2][1] - p[1][1]) - (p[2][0] - p[1][0]) * (p[1][1] - p[0][1]) < 0) p.reverse(); q.moveTo(...p[0]); for (let i = 1; i < 4; i++) q.lineTo(...p[i]); q.closePath();
  }
  q.fill();
  if (parte) { for (const S of o.stadi) ombra(q, S, o.ox, o.oz, T / C, o.sun); q.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = o.sun.shadow * 0.82; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(canvas('s', T), 0, 0); }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  return c.transferToImageBitmap();
}

function rows(g, a, k, u0, v0, gap, alpha, col) { // solchi e filari, solo nella parte del campo che cade nella cella
  const b = [Math.max(a.b[0], u0), Math.max(a.b[1], v0), Math.min(a.b[2], u0 + CELL), Math.min(a.b[3], v0 + CELL)]; if (b[2] <= b[0] || b[3] <= b[1]) return;
  const ang = a.seed * Math.PI, c = Math.cos(ang), s = Math.sin(ang), d = gap / k, r = Math.hypot(b[2] - b[0], b[3] - b[1]) / 2, m = (b[0] + b[2]) / 2, n = (b[1] + b[3]) / 2, f = Math.round((n * c - m * s) / d) * d - (n * c - m * s), cx = m - s * f, cy = n + c * f; // righe allineate da una cella all'altra
  g.save(); g.beginPath(); for (const p of a.p) trace(g, p); g.clip('evenodd'); g.globalAlpha = alpha; g.strokeStyle = col; g.lineWidth = d * 0.45; g.beginPath();
  for (let t = -Math.ceil(r / d) * d; t < r; t += d) { g.moveTo(cx - s * t - c * r, cy + c * t - s * r); g.lineTo(cx - s * t + c * r, cy + c * t + s * r); }
  g.stroke(); g.restore();
}

// ---- Case ----
// Altezza in metri; se la mappa non la dice si stima dalla pianta. Vale la stessa da ogni cella: le ombre continuano oltre il confine.
function statura(h, area, s) { return (h.tall ||= Math.max(2.4, h.h !== 5 && h.h !== 4 ? h.h : area > 900 ? 7 + s * 5 : area > 260 ? 8 + Math.floor(s * 3) * 3 : area < 45 ? 3 : 5.6 + s * 1.6)); }
const seme = (h, x, z) => h.seed ?? hash2(x * 2, z * 2, 1);
function house(m, h, X, Zt, surf, ox, oz, dist, R, near, W, town) {
  const o = h.p[0], pts = []; for (let i = 0; i < o.length - 2; i += 2) pts.push([X(o[i]), Zt(o[i + 1])]);
  let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; } area = Math.abs(area / 2);
  if (area < (dist > 150 ? 60 : 12)) { h.gone = true; return 0; }
  const wx = pts[0][0] + ox, wz = pts[0][1] + oz, s1 = seme(h, wx, wz), s2 = hash2(wx * 2, wz * 2, 2), s3 = hash2(wx * 2, wz * 2, 3);
  // Il percorso non può attraversare una casa: se succede è un sottopasso o un'imprecisione, e la casa si toglie.
  const bx = [X(h.b[0]), Zt(h.b[1]), X(h.b[2]), Zt(h.b[3])]; let sopra = -1e9;
  if (R.roma && !h.passo) { const v = (h.parte || 0) < 3 ? varco(h, pts, bx, area, X, Zt, R, near, ox, oz) : null; if (v) { let y = 0; for (const q of v) y = Math.max(y, house(m, q, X, Zt, surf, ox, oz, dist, R, near, W, town) || 0); if (!v.length && !h.parte) h.gone = true; return y; } }
  else if (!R.roma) for (const i of near) {
    const x = R.X[i] - ox, z = R.Z[i] - oz, pad = (R.W[i] || 6) / 2 + 0.3; if (R.F[i] & F_BOX && i) { const a = R.X[i + 1] - R.X[i - 1], b = R.Z[i + 1] - R.Z[i - 1], l = Math.hypot(a, b) || 1; if ([15, 20].some(e => { const X = x - b / l * e, Z = z + a / l * e; return X > bx[0] - 3 && X < bx[2] + 3 && Z > bx[1] - 3 && Z < bx[3] + 3 && (inside(pts, X, Z) || edgeDist(pts, X, Z) < 2.6); })) { h.gone = true; return 0; } } // a destra ci sono i box
    if (x < bx[0] - pad || x > bx[2] + pad || z < bx[1] - pad || z > bx[3] + pad) continue;
    if (inside(pts, x, z) || edgeDist(pts, x, z) < pad * 0.72) { if (R.F[i] & F_TUNNEL) { sopra = Math.max(sopra, R.H[i] + 6.4); continue; } h.gone = true; return 0; } // sopra una galleria il palazzo resta, a partire dal tetto del tunnel
  }
  const foro = W.foro && area > 60 && inside(W.foro, wx, wz); if (foro && !h.tall && (h.h === 5 || h.h === 4)) h.tall = area > 700 ? 17 : area > 220 ? 12 : 6; const ht = statura(h, area, s1);
  let lo = 1e9, sum = 0; for (const p of pts) { const y = surf(p[0], p[1]); lo = Math.min(lo, y); sum += y; } const mid = sum / pts.length, g0 = Math.min(mid, lo + 2.5);
  const y0 = h.passo ? h.passo : Math.max(sopra, h.h0 > 1.5 ? g0 + h.h0 : lo - 0.8), y1 = sopra > -1e8 ? Math.max(g0 + ht, y0 + 9) : g0 + ht;
  const grande = area > 1100 && ht < 14, shed = grande && capannone(h, town, !!R.costa), block = ht > 15.5 || grande && !shed, glass = ht > 52 && s2 > 0.72; // le torri di vetro sono poche: quasi tutte sono condomini con i balconi
  const wall = glass ? [150, 172, 186] : shed ? SHEDS[Math.floor(s1 * SHEDS.length)] : R.roma ? ROMANE[Math.floor(s1 * ROMANE.length)] : R.costa && ht < 24 ? INTONACI[Math.floor(s1 * INTONACI.length)] : block ? BLOCKS[Math.floor(s1 * BLOCKS.length)] : WALLS[Math.floor(s1 * WALLS.length)];
  const layer = area < 45 ? 0 : glass ? 4 : shed ? 3 : R.costa && ht < 24 && s3 < (block ? 0.6 : 0.8) ? LIGURE : block && R.roma && ht < 30 ? (s3 > 0.6 ? 5 : s3 > 0.22 ? 1 : 17) : block ? (ht > 30 ? (s3 > 0.45 ? 18 : 2) : s3 > 0.62 ? 18 : s3 > 0.22 ? 17 : 2) : s3 > 0.62 ? 5 : 1, fl = Math.max(1, Math.round(ht / 3.1)), jit = 0.94 + s2 * 0.1, col = [Math.min(255, wall[0] * jit), Math.min(255, wall[1] * jit), Math.min(255, wall[2] * jit)];
  const vb = (y0 - g0) / ht * fl;
  // Lungo la strada del percorso i muri hanno un piano terra con negozi o bugnato e un cornicione sotto il tetto.
  const lungo = (dist < 60 || W.po && Math.hypot(W.po.piazza.x - wx, W.po.piazza.z - wz) < 210) && area > 70 && ht > 7 && !shed && !h.passo && sopra < -1e8, sul = lungo ? near.filter((i, k) => k % (2 * R.k4) === 0 && !(R.F[i] & F_STADIO)).map(i => [R.X[i] - ox, R.Z[i] - oz]) : [], bassa = ht > 11 ? 4.2 : 3.3, citta = town > 30;
  for (const ring of h.p) for (let i = 0; i + 3 < ring.length; i += 2) {
    const ax = X(ring[i]), az = Zt(ring[i + 1]), bx2 = X(ring[i + 2]), bz = Zt(ring[i + 3]), dx = bx2 - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < 0.25) continue;
    const n = [dz / L, 0, -dx / L], c = L < 2 ? 0 : Math.max(1, Math.round(L / 3)); let da = y0, v0 = vb, v1 = fl;
    if (foro) { // Foro Italico: muri rossi, zoccolo e cornicione di marmo
      const kk = Math.max(1, Math.round(L / 4.2)), pn = Math.max(1, Math.round(ht / 5.4)), f = (a, b, e, t) => { const tx = dx / L * e, tz = dz / L * e, A = [ax - tx + n[0] * e, az - tz + n[2] * e], B = [bx2 + tx + n[0] * e, bz + tz + n[2] * e]; m.quad([B[0], a, B[1]], [A[0], a, A[1]], [A[0], b, A[1]], [B[0], b, B[1]], n, t); m.quad([B[0], b, B[1]], [A[0], b, A[1]], [ax, b, az], [bx2, b, bz], [0, 1, 0], t); if (a > g0 + 2) m.quad([bx2, a, bz], [ax, a, az], [A[0], a, A[1]], [B[0], a, B[1]], [0, -1, 0], t); };
      m.quad([bx2, y0, bz], [ax, y0, az], [ax, y1, az], [bx2, y1, bz], n, L > 2.6 ? [255, 252, 248] : [168, 86, 64], L > 2.6 ? 30 : 0, [kk, (y0 - g0) / ht * pn, 0, (y0 - g0) / ht * pn, 0, pn, kk, pn]); if (dist < 420) { f(y0, g0 + 1.3, 0.12, [226, 219, 205]); f(y1 - 0.9, y1 + 0.25, 0.42, [238, 232, 220]); } continue;
    }
    if (lungo && L > 2.4) {
      const mx = (ax + bx2) / 2, mz = (az + bz) / 2; let q = 1e9; for (const p of sul) { const X = p[0] - mx, Z = p[1] - mz; if (X * n[0] + Z * n[2] > 0) q = Math.min(q, X * X + Z * Z); } const portici = W.po && ht > 9 && W.po.portici(mx + ox, mz + oz, n[0], n[2]); if (portici) q = 0; // solo i muri rivolti verso la strada
      if (q < 34 * 34) {
        const h = g0 + (portici ? 6.2 : bassa), negozi = !portici && citta && (layer !== 1 || block && R.roma) && hash2(mx + ox, mz + oz, 8) < 0.62, Q = f => surf(ax + dx * f + n[0] * 0.3, az + dz * f + n[2] * 0.3), pezzi = Math.abs(Q(0) - Q(1)) > 0.9 ? Math.max(1, Math.round(L / 12)) : 1; da = h; v0 = 0; v1 = Math.max(1, Math.round((ht - bassa) / 3.1));
        for (let e = 0; e < pezzi; e++) {
          const f0 = e / pezzi, f1 = (e + 1) / pezzi, giu = Math.min(Q(f0), Q(f1)), A = y => [ax + dx * f0, y, az + dz * f0], B = y => [ax + dx * f1, y, az + dz * f1], piede = Math.min(y0, giu - 0.5), alto = h - giu, z = clamp(giu + Math.max(0.06, alto - 5.2), piede, h - 2.4), kk = Math.max(1, Math.round(L / pezzi / 6)); // z: dove finisce lo zoccolo
          m.quad(B(piede), A(piede), A(z), B(z), n, ZOCCOLO); const ka = Math.max(1, Math.round(L / pezzi / 4.4)); m.quad(B(portici ? piede : z), A(portici ? piede : z), A(h), B(h), n, negozi ? [240, 236, 228] : portici ? [232, 214, 178] : col, portici ? 24 : negozi ? 19 : 20, portici ? [ka, 0, 0, 0, 0, 1, ka, 1] : [kk, 0, 0, 0, 0, 1, kk, 1]);
        }
        const e = 0.38, tx = dx / L * e, tz = dz / L * e, A = [ax - tx + n[0] * e, 0, az - tz + n[2] * e], B = [bx2 + tx + n[0] * e, 0, bz + tz + n[2] * e], P = (p, y) => [p[0], y, p[2]], cc = col.map(v => Math.min(255, v * 1.05)), u = y1 - 0.42, s = y1 + 0.06; m.quad(P(B, u), P(A, u), P(A, s), P(B, s), n, cc); m.quad([bx2, u, bz], [ax, u, az], P(A, u), P(B, u), [0, -1, 0], cc); if (block) m.quad(P(B, s), P(A, s), [ax, s, az], [bx2, s, bz], [0, 1, 0], cc);
      }
    }
    m.quad([bx2, da, bz], [ax, da, az], [ax, y1, az], [bx2, y1, bz], n, col, c ? layer : 0, [c, v0, 0, v0, 0, v1, c, v1]);
  }
  if (h.passo) { const v = [], q = []; h.p.forEach((r, j) => { if (j) q.push(v.length / 2); for (let i = 0; i < r.length - 2; i += 2) v.push(X(r[i]), Zt(r[i + 1])); }); const T = earcut(v, q), b = m.nv; m.room(v.length / 2, T.length); for (let i = 0; i < v.length; i += 2) m.v(v[i], y0, v[i + 1], 0, -1, 0, [150, 138, 122]); for (let i = 0; i < T.length; i += 3) { const [d, e, f] = [T[i], T[i + 1], T[i + 2]], su = (v[e * 2 + 1] - v[d * 2 + 1]) * (v[f * 2] - v[d * 2]) - (v[e * 2] - v[d * 2]) * (v[f * 2 + 1] - v[d * 2 + 1]); su > 0 ? m.t(b + d, b + f, b + e) : m.t(b + d, b + e, b + f); } } // il soffitto del passaggio
  const small = !block && !shed && ht < 16, box = small && pts.length <= 12 && area < 620 ? obb(pts) : null;
  if (box && !foro && area / (box.a * box.b) > 0.87 && dist < 420) { pitched(m, box, y1, TILES[Math.floor(s3 * TILES.length)], col, s2); return y1; }
  const verts = [], holes = []; h.p.forEach((r, j) => { if (j) holes.push(verts.length / 2); for (let i = 0; i < r.length - 2; i += 2) verts.push(X(r[i]), Zt(r[i + 1])); });
  const tri = earcut(verts, holes), rc = foro ? [198, 192, 182] : small || (R.roma || R.costa) && !shed && s2 < 0.7 ? TILES[Math.floor(s3 * TILES.length)] : FLATS[Math.floor(s3 * FLATS.length)], base = m.nv, N = verts.length / 2;
  m.room(N, tri.length); for (let i = 0; i < N; i++) m.v(verts[i * 2], y1, verts[i * 2 + 1], 0, 1, 0, rc);
  for (let i = 0; i < tri.length; i += 3) {
    const [a, b, c] = [tri[i], tri[i + 1], tri[i + 2]], up = (verts[b * 2 + 1] - verts[a * 2 + 1]) * (verts[c * 2] - verts[a * 2]) - (verts[b * 2] - verts[a * 2]) * (verts[c * 2 + 1] - verts[a * 2 + 1]);
    up > 0 ? m.t(base + a, base + b, base + c) : m.t(base + a, base + c, base + b);
  }
  return y1;
}
// Dove la strada passa sotto un palazzo (o lo sfiora) il palazzo si taglia: due ali e, se ci sono tutt'e due, sopra la testa il passaggio coperto. null: non lo tocca; []: si toglie tutto.
export function varco(h, pts, bx, area, X, Zt, R, near, ox, oz) {
  let gruppo = [], chiuso = false, tocca = null; for (const i of near) { const x = R.X[i] - ox, z = R.Z[i] - oz, w = (R.W[i] || 6) / 2; if (R.F[i] & F_TUNNEL || x < bx[0] - w - 1 || x > bx[2] + w + 1 || z < bx[1] - w - 1 || z > bx[3] + w + 1) continue; if (inside(pts, x, z)) { if (gruppo.length && i - gruppo[gruppo.length - 1] > 2) chiuso = true; if (!chiuso) gruppo.push(i); } else { const d = edgeDist(pts, x, z); if (d < (w + 0.3) * 0.72 && (!tocca || d < tocca[1])) tocca = [i, d]; } }
  if (!gruppo.length && !tocca) return null; const a = gruppo.length ? gruppo[0] : tocca[0], b = gruppo.length ? gruppo[gruppo.length - 1] : tocca[0], i0 = Math.max(0, a - 1), i1 = Math.min(R.n - 1, b + 1), dx = R.X[i1] - R.X[i0], dz = R.Z[i1] - R.Z[i0], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, cx = (R.X[a] + R.X[b]) / 2 - ox, cz = (R.Z[a] + R.Z[b]) / 2 - oz;
  let s0 = 0, y = -1e9; for (let i = a; i <= b; i++) { s0 = Math.max(s0, Math.abs((R.X[i] - ox - cx) * nx + (R.Z[i] - oz - cz) * nz)); y = Math.max(y, R.H[i]); } if (s0 > 3.5 || (b - a) * R.ds > 110) return [];
  const k = X(1) - X(0), u0 = -X(0) / k, v0 = -Zt(0) / k, w = (R.W[a] || 6) / 2 + 0.7 + s0, alta = statura(h, area, seme(h, pts[0][0] + ox, pts[0][1] + oz));
  const taglia = (P, mx, mz, d) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], f = (p[0] - cx) * mx + (p[1] - cz) * mz - d, g = (q[0] - cx) * mx + (q[1] - cz) * mz - d; if (f >= 0) o.push(p); if (f >= 0 !== g >= 0) { const t = f / (f - g); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return o; };
  const parte = (tagli, extra) => { const anelli = h.p.map(r => { let P = []; for (let i = 0; i < r.length - 2; i += 2) P.push([X(r[i]), Zt(r[i + 1])]); for (const t of tagli) P = taglia(P, ...t); return P; }).filter((P, i) => P.length > 2 || !i); if (anelli[0].length < 3) return null; let A = 0; anelli[0].forEach((p, i) => { const q = anelli[0][(i + 1) % anelli[0].length]; A += p[0] * q[1] - q[0] * p[1]; }); if (Math.abs(A / 2) < 45) return null; const x = anelli[0].map(p => p[0]), z = anelli[0].map(p => p[1]); return { ...h, tall: alta, seed: seme(h, pts[0][0] + ox, pts[0][1] + oz), p: anelli.map(P => [...P, P[0]].flatMap(p => [p[0] / k + u0, p[1] / k + v0])), b: [Math.min(...x) / k + u0, Math.min(...z) / k + v0, Math.max(...x) / k + u0, Math.max(...z) / k + v0], parte: (h.parte || 0) + 1, ...extra }; };
  const out = [parte([[nx, nz, w]], {}), parte([[-nx, -nz, w]], {})]; if (gruppo.length > 1 && alta > 9 && out[0] && out[1]) out.push(parte([[nx, nz, -w - 0.05], [-nx, -nz, -w - 0.05]], { passo: y + 6.2 })); return out.filter(Boolean);
}
// Zone archeologiche: muri di mattoni rotti a varie altezze, senza tetto. Si vedono da tutt'e due i lati.
function rudere(m, h, X, Zt, surf, ox, oz, dist, R, near) {
  const o = h.p[0], pts = []; for (let i = 0; i < o.length - 2; i += 2) pts.push([X(o[i]), Zt(o[i + 1])]); let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; } area = Math.abs(area / 2);
  if (area < (dist > 150 ? 90 : 8) || near.some(i => { const x = R.X[i] - ox, z = R.Z[i] - oz; return inside(pts, x, z) || edgeDist(pts, x, z) < (R.W[i] || 6) / 2 + 1; })) { h.gone = true; return 0; }
  const s = seme(h, pts[0][0] + ox, pts[0][1] + oz), alto = Math.min(9.5, 1.4 + Math.sqrt(area) * (0.12 + 0.26 * s)), col = [[222, 172, 138], [212, 160, 126], [226, 200, 168]][Math.floor(s * 3)]; h.tall = alto * 0.6;
  for (const r of h.p) for (let i = 0; i + 3 < r.length; i += 2) {
    const ax = X(r[i]), az = Zt(r[i + 1]), dx = X(r[i + 2]) - ax, dz = Zt(r[i + 3]) - az, L = Math.hypot(dx, dz); if (L < 0.3) continue; const n = Math.max(1, Math.round(L / 6)), N = [dz / L, 0, -dx / L], cima = (x, z) => alto * (0.3 + 0.7 * hash2(Math.round((x + ox) * 4), Math.round((z + oz) * 4), 6));
    for (let j = 0; j < n; j++) { const x0 = ax + dx * j / n, z0 = az + dz * j / n, x1 = ax + dx * (j + 1) / n, z1 = az + dz * (j + 1) / n, y0 = surf(x0, z0), y1 = surf(x1, z1), h0 = cima(x0, z0), h1 = cima(x1, z1), arco = L / n > 4 && Math.min(h0, h1) > 3.4 ? 24 : 27, uv = arco === 24 ? [1, 0, 0, 0, 0, 1, 1, 1] : [L / n / 4, 0, 0, 0, 0, h0 / 4, L / n / 4, h1 / 4]; m.quad([x1, y1 - 1, z1], [x0, y0 - 1, z0], [x0, y0 + h0, z0], [x1, y1 + h1, z1], N, col, arco, uv); m.quad([x0, y0 - 1, z0], [x1, y1 - 1, z1], [x1, y1 + h1, z1], [x0, y0 + h0, z0], N.map(v => -v), col.map(v => v * 0.88), arco, uv); }
  }
  return 0;
}
// Un edificio largo e basso è un capannone solo se sta in una zona industriale o commerciale, o fuori città: altrimenti è una scuola, un albergo, un ministero.
const LAVORO = { industrial: 2, railway: 2, military: 2, commercial: 1, retail: 1 };
function capannone(h, town, costa) { const x = (h.b[0] + h.b[2]) / 2, y = (h.b[1] + h.b[3]) / 2, z = h.zona ??= (h.aree || []).reduce((v, a) => (LAVORO[a.kind] > v && x > a.b[0] && x < a.b[2] && y > a.b[1] && y < a.b[3] && insideRing(a.p[0], x, y) ? LAVORO[a.kind] : v), 0); return z === 2 || !costa && town < (z ? 60 : 25); }
function inside(p, x, z) { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; }
function edgeDist(p, x, z) { let b = 1e9; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const dx = p[i][0] - p[j][0], dz = p[i][1] - p[j][1], l = dx * dx + dz * dz || 1, t = clamp(((x - p[j][0]) * dx + (z - p[j][1]) * dz) / l, 0, 1); b = Math.min(b, Math.hypot(p[j][0] + dx * t - x, p[j][1] + dz * t - z)); } return b; }
function obb(p) { // rettangolo orientato di area minima
  let best = null;
  for (let i = 0; i < p.length; i++) {
    const q = p[(i + 1) % p.length], dx = q[0] - p[i][0], dz = q[1] - p[i][1], l = Math.hypot(dx, dz); if (l < 1.5) continue;
    const ux = dx / l, uz = dz / l; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const v of p) { const a = v[0] * ux + v[1] * uz, b = -v[0] * uz + v[1] * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
    const S = (a1 - a0) * (b1 - b0); if (!best || S < best.S) best = { S, ux, uz, a0, a1, b0, b1 };
  }
  if (!best) return null;
  let { ux, uz, a0, a1, b0, b1 } = best; if (a1 - a0 < b1 - b0) { [ux, uz, a0, a1, b0, b1] = [-uz, ux, b0, b1, -a1, -a0]; }
  return { ux, uz, a0, a1, b0, b1, a: a1 - a0, b: b1 - b0 };
}
function pitched(m, o, y, col, wall, s) {
  const e = 0.45, rise = Math.min(4.6, o.b / 2 * 0.62), hip = s > 0.55 && o.a > o.b * 1.15, c = (o.b0 + o.b1) / 2, dy = -e * rise / (o.b / 2);
  const P = (a, b, h) => [a * o.ux - b * o.uz, y + h, a * o.uz + b * o.ux], a0 = o.a0 - e, a1 = o.a1 + e, b0 = o.b0 - e, b1 = o.b1 + e, in0 = hip ? o.b / 2 : 0;
  const mid = P((a0 + a1) / 2, c, -1), A = P(a0, b0, dy), B = P(a1, b0, dy), Cc = P(a1, b1, dy), D = P(a0, b1, dy), r0 = P(a0 + in0, c, rise), r1 = P(a1 - in0, c, rise), dark = col.map(v => v * 0.93);
  m.tri(A, B, r1, col, 0, true, mid); m.tri(A, r1, r0, col, 0, true, mid); m.tri(D, Cc, r1, dark, 0, true, mid); m.tri(D, r1, r0, dark, 0, true, mid);
  if (hip) { m.tri(A, D, r0, col, 0, true, mid); m.tri(B, Cc, r1, dark, 0, true, mid); }
  else { for (const [a, s] of [[o.a0, -1], [o.a1, 1]]) { // timpano, prolungato sotto la gronda per chiudere ogni fessura
      m.tri(P(a, o.b0, 0), P(a, o.b1, 0), P(a, c, rise), wall, 0, false, mid); const p = P(a, o.b0, -0.9), q = P(a, o.b1, -0.9), r = P(a, o.b1, 0), t = P(a, o.b0, 0), n = [o.ux * s, 0, o.uz * s];
      s > 0 ? m.quad(q, p, t, r, n, wall) : m.quad(p, q, r, t, n, wall);
    } }
}

// ---- Alberi ----
function trees(m, W, o) {
  const { C, ox, oz, dist, surf, maskAt, roadDist, town, cx, cy, shade, evita, dentro, collina, sun } = o, r = rng(cx * 73856093 ^ cy * 19349663), lat = Math.abs(W.frame.lat0);
  const treeline = lat < 50 ? 2150 - Math.max(0, lat - 44) * 25 : Math.max(500, 2000 - (lat - 50) * 90);
  const g = dist < 26 ? 7 : dist < 110 ? 9.5 : dist < 320 ? 14 : 22, n = Math.floor(C / g), cap = (dist < 26 ? 230 : dist < 110 ? 190 : dist < 320 ? 130 : 70) * (W.route.costa ? 0.72 : 1) * W.detail / 2 + 20;
  const list = [], pista = W.route.F[0] & F_PISTA, CO = !!W.route.costa, TO = !!W.route.torino || CO;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = r(), b = r(), p = r(), q = r(); let x = (i + a) * C / n, z = (j + b) * C / n;
    const [wood, green, busy] = maskAt(x, z); if (busy > 170 || (TO && wood > 200)) continue;
    const orchard = busy > 60 && busy < 110; if (orchard) { x = (i + 0.5) * C / n; z = (j + 0.5) * C / n; }
    let prob = wood > 200 ? 0.93 : wood > 90 ? 0.4 : orchard ? 0.9 : busy > 120 ? 0 : green > 150 ? 0.17 : green > 100 ? 0.08 : green > 70 ? 0.24 : green > 30 ? 0.06 : green > 10 ? 0.012 : 0.05;
    if (W.route.roma && wood < 90 && green < 10) prob *= 0.2; if (collina && wood < 90 && (green < 10 || green > 170) && busy < 20) { if (dist >= (CO ? 170 : 40)) continue; prob = CO ? (green > 170 ? 0.16 : dist < 60 ? 0.42 : 0.27) : 0.40; } if (wood < 90 && !orchard) prob *= 0.45 + 1.4 * vnoise((x + ox) / 55, (z + oz) / 55, 11) ** 1.5 * (g / 9); // in collina: i giardini delle ville
    if (p > prob) continue;
    const rd = dist < 26 ? roadDist(x, z) : 99; if (rd < (pista ? 19 : 2.4) || dentro?.(x, z, 2) || (W.route.V && rd < 9 && dist < 26)) continue;
    const y = surf(x, z); if (y > treeline - 40 || evita.some(e => (e[0] - x) ** 2 + (e[1] - z) ** 2 < e[2])) continue;
    list.push({ x, z, y, q, wood, orchard, green, rd, scrub: wood > 90 && wood < 200, w: r() });
  }
  const keep = Math.min(1, cap / Math.max(1, list.length)), med = lat < 44.5;
  // Un'ombra che passa in un'altra cella si taglierebbe sul confine: se lì finisce sulla strada, la pianta non si mette.
  const taglio = (x, z, h) => { const L = Math.min(38, h * sun.cot); for (let k = 1; k < 7; k++) { const X = x + sun.dx * L * k / 6, Z = z + sun.dz * L * k / 6; if ((X < 0 || Z < 0 || X >= C || Z >= C) && roadDist(X, Z) < h * 0.24 + 0.5) return true; } return false; };
  for (const t of list) {
    if (keep < 1 && t.w > keep * (t.rd < 40 ? 1.6 : 1)) continue;
    const near = t.rd < [0, 6, 10, 20][W.detail] ? 0 : t.rd < 85 ? 1 : 2, s = 0.75 + t.q * 0.6, edge = smooth(treeline - 40, treeline - 450, t.y);
    let kind = 'latifoglia', h = (t.wood > 200 ? 13 : 9) * s, wide = 0.95, leaf = LEAF[Math.floor(t.w * 977) % LEAF.length];
    const cold = smooth(750, 1450, t.y + (lat - 45) * 60);
    if (t.scrub || (t.y > treeline - 260 && t.q < 0.5)) { kind = 'cespuglio'; h = 1.7 * s; wide = 1; }
    else if (t.orchard) { h = 4 * s; wide = 1.1; }
    else if (hash2(t.x * 9, t.z * 9, 4) < cold) { kind = 'conifera'; h = 16 * s; wide = 1; leaf = FIR[Math.floor(t.w * 977) % FIR.length]; }
    else if (med && t.y < 650) { const v = hash2(t.x * 9, t.z * 9, 5); if (v < 0.16) { kind = 'cipresso'; h = 13 * s; wide = 1; leaf = [54, 88, 52]; } else if (v < 0.30) { kind = 'pino'; h = 13 * s; wide = 1; leaf = [86, 128, 66]; } else if (v < 0.35 && t.y < 90) { kind = 'palma'; h = 9 * s; wide = 1; leaf = [98, 140, 62]; } }
    const sr = CO && !t.scrub && t.y < 650 ? t.orchard ? ['ulivo', 4 + 1.6 * t.q, 1.28, [140, 152, 116]] : verdeCosta(hash2(t.x * 9, t.z * 9, 6), t.w, t.green > 170 || town > 24, t.y) : null; if (sr) { [kind, h, wide, leaf] = sr; if (kind === 'ulivo') { if (t.rd < 40 && sun && taglio(t.x, t.z, h)) continue; plant(m, t.rd < 15 ? TREES.ripa[0] : t.rd < 46 ? TREES.ripa[1] : TREES.bosco[2], t.x, t.y - 0.2, t.z, h * (t.rd < 46 ? 1 : 1.25), wide * (t.rd < 46 ? 1.1 : 1.55), t.q * 6.283, leaf, TRONCO); if (dist < 260) shade.push({ x: t.x, z: t.z, h, r: h * 0.36 }); continue; } }
    h *= 0.45 + 0.55 * edge; if (t.rd < 40 && sun && taglio(t.x, t.z, h * (TO ? 1.25 : 1))) continue; if (dist >= 110) { h *= 1.06; wide *= dist < 320 ? 1.25 : 1.5; }
    if (TO && kind === 'latifoglia' && near < 2) plant(m, t.rd > 24 ? TREES.bosco[2] : TREES[t.q < 0.35 ? 'parco' : t.q < 0.7 ? 'ripa' : 'bosco'][t.rd < 7.5 ? 0 : 1], t.x, t.y - 0.15, t.z, h * 1.25, wide * 1.04, t.q * 6.283, [leaf[0] * 1.06, leaf[1] * 0.94, leaf[2] * 1.02], BARK); else plant(m, TREES[kind][TO && dist < 320 && kind === 'latifoglia' ? 1 : CO && dist < 40 && t.rd < 40 ? 0 : near], t.x, t.y - 0.15, t.z, h, wide, t.q * 6.283, leaf, BARK);
    if (dist < 260) shade.push({ x: t.x, z: t.z, h, r: h * wide * (kind === 'latifoglia' ? 0.29 : kind === 'pino' ? 0.32 : kind === 'conifera' ? 0.17 : kind === 'cespuglio' ? 0.5 : kind === 'palma' ? 0.26 : 0.09) });
  }
}

// ---- Posti per il tifo ----
// Un cartellone sta a destra o a sinistra della strada, dove non ci sono case, acqua, altre strade o dirupi. Se manca lo spazio: transenne a filo del bordo, oppure uno striscione sopra la strada.
function piazza(W, R, mine, near, cell, X, Zt, surf, ox, oz) {
  const posti = [], evita = [], ombre = [];
  for (const i of mine) {
    const t = W.tifo.get(i); if (!t || R.F[i] || i < 2 || i > R.n - 3) continue;
    const px = R.X[i] - ox, pz = R.Z[i] - oz, ux = R.X[i + 1] - R.X[i - 1], uz = R.Z[i + 1] - R.Z[i - 1], l = Math.hypot(ux, uz) || 1, tx = ux / l, tz = uz / l, w = (R.W[i] || 6) / 2, P = (lat, av) => [px - tz * lat + tx * av, pz + tx * lat + tz * av];
    const vicino = b => X(b[0]) < px + 16 && X(b[2]) > px - 16 && Zt(b[1]) < pz + 16 && Zt(b[3]) > pz - 16, muri = cell.house.filter(h => vicino(h.b)).map(h => h.p), acqua = cell.water, vie = [];
    for (const { g, r } of cell.road) if (!r.tunnel && r.kind !== 'path') for (let p = 0; p + 3 < g.length; p += 2) {
      const ax = X(g[p]), az = Zt(g[p + 1]), dx = X(g[p + 2]) - ax, dz = Zt(g[p + 3]) - az, q = Math.hypot(dx, dz); if (q < 0.5) continue; const f = clamp(((px - ax) * dx + (pz - az) * dz) / q / q, 0, 1); if (Math.hypot(ax + dx * f - px, az + dz * f - pz) > 14) continue;
      let mia = false; if (Math.abs(dx * tx + dz * tz) / q > 0.8) for (let j = Math.max(0, i - 6 * R.k4); j <= Math.min(R.n - 1, i + 6 * R.k4) && !mia; j++) { const c = clamp(((R.X[j] - ox - ax) * dx + (R.Z[j] - oz - az) * dz) / q / q, 0, 1); mia = Math.hypot(ax + dx * c - R.X[j] + ox, az + dz * c - R.Z[j] + oz) < 3.2; } if (!mia) vie.push([ax, az, dx, dz, q, r.w / 2 + 0.35]);
    }
    const dentro = (p, x, z) => { let c = false; for (const r of p) for (let a = 0, b = r.length - 2; a < r.length; b = a, a += 2) { const xa = X(r[a]), za = Zt(r[a + 1]), xb = X(r[b]), zb = Zt(r[b + 1]); if ((za > z) !== (zb > z) && x < (xb - xa) * (z - za) / (zb - za) + xa) c = !c; } return c; };
    const altra = (x, z) => near.some(j => Math.abs(j - i) > 14 * R.k4 && Math.hypot(R.X[j] - ox - x, R.Z[j] - oz - z) < (R.W[j] || 6) / 2 + 0.5); // un altro passaggio del percorso: tornanti, ritorni
    const libero = (lat, av, strade) => lat.every(a => av.every(b => { const [x, z] = P(a, b), y = surf(x, z) - R.H[i]; return y > -1.5 && y < 1.2 && !muri.some(p => dentro(p, x, z)) && !acqua.some(p => dentro(p, x, z)) && !altra(x, z) && !(strade && vie.some(([ax, az, dx, dz, q, h]) => { const f = clamp(((x - ax) * dx + (z - az) * dz) / q / q, 0, 1); return Math.hypot(ax + dx * f - x, az + dz * f - z) < h; })); }));
    const largo = s => libero([0.5, 1.2, 1.9, 2.6, 3.3, 4, 4.6].map(e => s * (w + e)), [-1.1, 0, 1.1], true), stretto = s => libero([0.35, 0.7, 1.05].map(e => s * (w + e)), [-3.6, -1.8, 0, 1.8, 3.6], true), sopra = () => libero([-w - 1.2, -w - 0.8, w + 0.8, w + 1.2], [-0.2, 0.2], false);
    const s = t.lato, tifo = () => t.v % 6 === 5 && sopra() ? [s, 2] : largo(s) ? [s, 0] : largo(-s) ? [-s, 0] : t.v % 2 && sopra() ? [s, 2] : stretto(s) ? [s, 1] : stretto(-s) ? [-s, 1] : sopra() ? [s, 2] : null, maxi = s => libero([1.2, 2.5, 3.8, 5.1, 6.4, 7.8].map(e => s * (w + e)), [-2, 0, 2], true), palina = s => libero([0.4, 1, 1.6, 2.2].map(e => s * (w + e)), [-0.6, 0.6], true);
    const scelta = t.arco !== undefined ? [1, 2] : t.pub === undefined ? tifo() : maxi(s) ? [s, 3] : maxi(-s) ? [-s, 3] : largo(s) ? [s, 0] : largo(-s) ? [-s, 0] : palina(s) ? [s, 4] : palina(-s) ? [-s, 4] : stretto(s) ? [s, 1] : stretto(-s) ? [-s, 1] : null; if (!scelta) continue;
    const [lato, forma] = scelta, c = P(lato * (w + [2.4, 0.55, 0.55, 4.6, 1.5][forma]), 0); posti.push([t.v, lato, forma, forma === 2 ? R.H[i] : Math.min(surf(...c), R.H[i] + 0.5)]);
    const [a, b, h0, h1] = forma === 2 ? [P(-w - 1, 0), P(w + 1, 0), 4.75, 5.85] : forma === 1 ? [P(lato * (w + 0.55), -3.5), P(lato * (w + 0.55), 3.5), 0.1, 1.06] : forma === 3 ? [P(lato * (w + 1.6), 0), P(lato * (w + 7.6), 0), 2.1, 5.1] : forma === 4 ? [P(lato * (w + 0.8), 0), P(lato * (w + 2.2), 0), 0, 2.5] : t.pub !== undefined ? [P(lato * (w + 0.8), 0), P(lato * (w + 4), 0), 0.8, 2.4] : [P(lato * (w + 0.8), 0), P(lato * (w + 4), 0), t.v % 5 === 0 || t.v % 5 === 3 ? 0.7 : 0, t.v % 5 === 2 ? 3.4 : 2.05]; ombre.push([...a, ...b, h0, h1]);
    for (const e of [-1, 1]) for (const [av, raggio] of [[0, 3.4], [7, 2.8], [14, 2.4]]) evita.push([...P(lato * (w + 2.2), av * e), raggio * raggio]); // niente alberi davanti
  }
  return { posti, evita, ombre };
}

// ---- Strada del percorso e arredo ----
const direzione = (R, i) => { const a = Math.max(0, i - 1), b = Math.min(R.n - 1, i + 1), x = R.X[b] - R.X[a], z = R.Z[b] - R.Z[a], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
// Ciò che c'è attorno alla strada del percorso: mark(i) dice se lì non passa un incrocio, largo(i, lato) quanti metri di marciapiede ci stanno.
const inPiazza = s => PIAZZE.some(([a, b]) => s >= a && s < b); // piazze e giardini di Roma: niente marciapiede
function strada(R, mine, cell, X, Zt, ox, oz, town) {
  const segs = [], tutte = [], k = R.k4; // strade che incrociano, tutte le strade
  if (cell) for (const { g, r } of cell.road) if (!r.tunnel && !r.bridge) for (let p = 0; p + 3 < g.length; p += 2) { const q = [X(g[p]), Zt(g[p + 1]), X(g[p + 2]), Zt(g[p + 3]), r.w / 2, r.rank]; if (r.rank >= 2) { segs.push(q); tutte.push(q); } else if (r.sub === 'cycleway') tutte.push(q); }
  const lontano = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], l = dx * dx + dz * dz || 1, t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / l, 0, 1); return Math.hypot(s[0] + dx * t - x, s[1] + dz * t - z); };
  const marks = new Map(), spazi = new Map(), mark = i => {
    let v = marks.get(i); if (v !== undefined) return v; v = 1;
    const x = R.X[i] - ox, z = R.Z[i] - oz, [tx, tz] = direzione(R, i), w = (R.W[i] || 6) / 2;
    for (const s of segs) { const dx = s[2] - s[0], dz = s[3] - s[1], l = Math.hypot(dx, dz); if (l < 1 || Math.abs(dx * tz - dz * tx) / l < 0.5) continue; if (lontano(s, x, z) < w + s[4] + 0.5) { v = 0; break; } }
    marks.set(i, v); return v;
  };
  const citta = i => town >= 25 && !R.F[i] && !R.E?.[i] && R.T[i] !== ROAD.sterrato && i > 1 && i < R.n - 2 && !(R.roma && inPiazza(R.O[i]));
  const largo = (i, lato) => {
    const c = i * 2 + (lato > 0 ? 1 : 0); let v = spazi.get(c); if (v !== undefined) return v; v = 0;
    if (citta(i) && mark(i) && mark(Math.max(0, i - k)) && mark(Math.min(R.n - 1, i + k))) {
      const x = R.X[i] - ox, z = R.Z[i] - oz, [tx, tz] = direzione(R, i), w = (R.W[i] || 6) / 2, vicine = tutte.filter(s => { if (lontano(s, x, z) > w + 3.4 + s[4]) return false; const dx = s[2] - s[0], dz = s[3] - s[1], l = Math.hypot(dx, dz) || 1; if (Math.abs(dx * tx + dz * tz) / l < 0.8) return true; for (let j = Math.max(0, i - 6 * k); j <= Math.min(R.n - 1, i + 6 * k); j += k) if (lontano(s, R.X[j] - ox, R.Z[j] - oz) < 2.6) return false; return true; }); // la strada su cui si pedala non conta
      for (const e of [0.5, 1.1, 1.7, 2.3, 2.9]) { const o = lato * (w + e), px = x - tz * o, pz = z + tx * o; if (vicine.some(s => lontano(s, px, pz) < s[4] + 0.2)) break; v = e - 0.1; }
    }
    spazi.set(c, v); return v;
  };
  // Un palo o un tronco in (x, z), vicino al campione i, non deve finire su un'altra strada o su un altro passaggio del percorso.
  const libero = (i, x, z) => !tutte.some(s => lontano(s, x, z) < s[4] + 0.35) && !mine.some(j => Math.abs(j - i) > 2 * k && Math.hypot(R.X[j] - ox - x, R.Z[j] - oz - z) < (R.W[j] || 6) / 2 + 0.45);
  return { mark, largo, citta, libero };
}
// Alberi in filare sul marciapiede, dove tra strada e case c'è abbastanza posto: i corsi alberati.
function filari(m, R, mine, via, cell, X, Zt, ox, oz, surf, shade, evita) {
  if (!cell) return; const k = R.k4;
  for (const i of mine) {
    if (i % (4 * k) !== 2 * k || !via.citta(i) || R.dup[i]) continue; const x = R.X[i] - ox, z = R.Z[i] - oz, [tx, tz] = direzione(R, i), w = (R.W[i] || 6) / 2;
    for (const s of [-1, 1]) {
      if (via.largo(i, s) < 1.5) continue; const o = s * (w + 1.05), px = x - tz * o, pz = z + tx * o, y = surf(px, pz); if (Math.abs(y - R.H[i]) > 0.9 || !via.libero(i, px, pz) || evita.some(e => (e[0] - px) ** 2 + (e[1] - pz) ** 2 < e[2])) continue;
      if (cell.house.some(h => { if (h.gone || X(h.b[0]) > px + 3 || X(h.b[2]) < px - 3 || Zt(h.b[1]) > pz + 3 || Zt(h.b[3]) < pz - 3) return false; const p = []; for (let j = 0; j < h.p[0].length - 2; j += 2) p.push([X(h.p[0][j]), Zt(h.p[0][j + 1])]); return inside(p, px, pz) || edgeDist(p, px, pz) < 2.9; })) continue;
      const q = hash2(px + ox, pz + oz, 12), h = 8.4 + 2.8 * q, b = R.H[i] + 0.14; plant(m, TREES.viale[0], px, b, pz, h, 1, q * 6.28, LEAF[Math.floor(q * 977) % LEAF.length], BARK); shade.push({ x: px, z: pz, h, r: h * 0.22 });
      m.quad([px - 0.6, b + 0.02, pz + 0.6], [px + 0.6, b + 0.02, pz + 0.6], [px + 0.6, b + 0.02, pz - 0.6], [px - 0.6, b + 0.02, pz - 0.6], [0, 1, 0], [128, 108, 80]);
    }
  }
}
function ribbon(W, R, mine, ox, oz, via, m, surf, town, C, viale) {
  const P = [], N = [], A = [], I = []; let nv = 0;
  const T = i => direzione(R, i), mark = via?.mark;
  const runs = []; for (const i of mine) { const l = runs[runs.length - 1]; if (l && i === l[1] + 1) l[1] = i; else runs.push([i, i]); }
  for (const [a, b0] of runs) {
    const b = Math.min(R.n - 1, b0 + 1), giro = Math.floor(a * R.ds / 6045) * 6045; if (b <= a) continue;
    let prev = -1;
    for (let i = a; i <= b; i++) {
      if (R.dup[i] && (i === a || R.dup[i - 1]) && (i === b || R.dup[i + 1])) { prev = -1; continue; }
      const [tx, tz] = T(i), w = (R.W[i] || 6) / 2, x = R.X[i] - ox, y = R.H[i] + R.lift[i], z = R.Z[i] - oz, g = R.G[i], l = Math.hypot(1, g), look = (R.E?.[i] && VIALI[R.V[i]].corsie ? 64 : R.T[i]) + (mark(i) || R.F[i] & F_PISTA ? 8 : 0) + (R.F[i] & F_TUNNEL ? 16 : 0) + (R.F[i] & F_PISTA || R.F[i] & F_STADIO && R.roma || R.T[i] === ROAD.lastre && R.roma ? 32 : 0); // 32: asfalto da gara, gommato al centro; in uno stadio la pista azzurra di Roma
      for (const [o, d] of [[-w - 0.3, -0.35], [-w, 0], [w, 0], [w + 0.3, -0.35]]) { P.push(x - tz * o, y + d, z + tx * o); N.push(-tx * g / l * 127, 127 / l, -tz * g / l * 127, 0); A.push(o, i * R.ds - giro, w, look); }
      if (prev >= 0) for (let c = 0; c < 3; c++) { const p = prev + c, q = nv + c; I.push(p, p + 1, q, p + 1, q + 1, q); }
      prev = nv; nv += 4;
    }
    marciapiede(R, a, b, via, ox, oz, giro, P, N, A, I); nv = P.length / 3;
    furniture(W, R, a, b, T, ox, oz, m, surf, town, via);
  }
  if (viale) { strisce(viale, P, N, A, I); nv = P.length / 3; }
  return nv ? { P: Float32Array.from(P), N: Int8Array.from(N), A: Float32Array.from(A), I: Uint16Array.from(I) } : null;
}

// Cordolo e lastre ai lati della strada, in rilievo e nitidi. Agli incroci si interrompono con uno scivolo; dove attraversa una strada vera ci sono le strisce.
function marciapiede(R, a, b, via, ox, oz, giro, P, N, A, I) {
  const k = R.k4, q = []; for (let i = a; i <= b; i++) if (i === a || i === b || i % k === 0 || Math.abs(R.K?.[i] || 0) > 0.03) q.push(i);
  for (const s of [-1, 1]) {
    let prev = -1; for (let j = 0; j < q.length; j++) {
      const i = q[j], L = R.dup[i] ? 0 : via.largo(i, s); if (!L) { prev = -1; continue; } const fine = !(j && via.largo(q[j - 1], s)) && i !== a || !(j < q.length - 1 && via.largo(q[j + 1], s)) && i !== b, u = fine ? 0.05 : 1, [tx, tz] = direzione(R, i), w = (R.W[i] || 6) / 2, x = R.X[i] - ox, y = R.H[i], z = R.Z[i] - oz, g = R.G[i], l = Math.hypot(1, g), su = [-tx * g / l * 127, 127 / l, -tz * g / l * 127], dentro = [tz * s * 110, 60, -tx * s * 110], fuori = dentro.map((v, c) => (c === 1 ? v : -v)), D = i * R.ds - giro, o0 = P.length / 3;
      for (const [o, h, n, look] of [[0, -0.03, dentro, 6], [0.03, 0.125, dentro, 6], [0.03, 0.125, su, 6], [Math.min(0.30, L), 0.135, su, 6], [Math.min(0.30, L), 0.135, su, 7], [L, 0.15, su, 7], [L, 0.15, fuori, 6], [L + 0.05, -0.32, fuori, 6]]) { const e = s * (w + o); P.push(x - tz * e, y + (h > 0 ? h * u : h), z + tx * e); N.push(...n, 0); A.push(o, D, L, look); }
      if (prev >= 0) for (const c of [0, 2, 4, 6]) { const p = prev + c, r = o0 + c; s > 0 ? I.push(p, p + 1, r, p + 1, r + 1, r) : I.push(p, r, p + 1, p + 1, r, r + 1); } prev = o0;
    }
  }
  for (let i = Math.max(a, 2); i < b && i < R.n - 3; i++) if (via.citta(i) && !R.dup[i] && via.mark(i) !== via.mark(i + 1)) { // strisce pedonali
    const j = via.mark(i) ? i : i + 1, e = via.mark(i) ? -1 : 1, s0 = 0.4, s1 = 3.1, w = (R.W[j] || 6) / 2; if (w < 2.4) continue; const [tx, tz] = direzione(R, j), x = R.X[j] - ox, z = R.Z[j] - oz, y = R.H[j] + R.lift[j] + 0.014, g = R.G[j];
    for (let c = -w + 0.45; c < w - 0.6; c += 1) { const o0 = P.length / 3; for (const [o, d] of [[c, e * s0], [c + 0.5, e * s0], [c + 0.5, e * s1], [c, e * s1]]) { P.push(x - tz * o + tx * d, y + g * d, z + tx * o + tz * d); N.push(0, 127, 0, 0); A.push(o, d, w, 22); } e > 0 ? I.push(o0, o0 + 1, o0 + 2, o0, o0 + 2, o0 + 3) : I.push(o0, o0 + 2, o0 + 1, o0, o0 + 3, o0 + 2); }
  }
}
function furniture(W, R, a, b, T, ox, oz, m, surf, town, via) {
  const mark = via.mark;
  const at = (i, o, y) => { const [tx, tz] = T(i); return [R.X[i] - ox - tz * o, y, R.Z[i] - oz + tx * o]; };
  const strip = (i, o, y0, y1, col, both = true) => { // striscia verticale tra i campioni i e i+1
    const p = at(i, o, R.H[i] + y0), q = at(i + 1, o, R.H[i + 1] + y0), r = at(i + 1, o, R.H[i + 1] + y1), s = at(i, o, R.H[i] + y1), [tx, tz] = T(i), k = Math.sign(o);
    const n = [tz * k, 0.25, -tx * k], w = [-tz * k, 0.25, tx * k];
    if (k > 0) { m.quad(q, p, s, r, n, col); if (both) m.quad(p, q, r, s, w, col); } else { m.quad(p, q, r, s, n, col); if (both) m.quad(q, p, s, r, w, col); }
  };
  for (let i = a; i < b; i++) {
    const w = (R.W[i] || 6) / 2, f = R.F[i], look = R.T[i], [tx, tz] = T(i), rural = !R.roma && !via.citta(i) && (town < 12 || look === ROAD.extra || look === ROAD.stretta);
    if (R.dup[i] || f & F_STADIO || R.E?.[i]) continue;
    if (f & F_PISTA) continue; // galleria, barriere e arredo del circuito stanno in gp.js
    if (f & F_TUNNEL) { const prima = !(R.F[i - 1] & F_TUNNEL); if (prima || i % R.k4 === 0) { let j = i + 1; while (j % R.k4 && R.F[j] & F_TUNNEL) j++; tunnel(m, R, i, j, at, w, prima, !(R.F[j] & F_TUNNEL)); } continue; }
    if (f & F_BRIDGE && !R.torino) {
      for (const s of [-1, 1]) { strip(i, s * (w + 0.35), -1.1, 0.95, CONCRETE); }
      const u0 = at(i, -w - 0.35, R.H[i] - 1.1), u1 = at(i, w + 0.35, R.H[i] - 1.1), v0 = at(i + 1, -w - 0.35, R.H[i + 1] - 1.1), v1 = at(i + 1, w + 0.35, R.H[i + 1] - 1.1); m.quad(u0, u1, v1, v0, [0, -1, 0], CONCRETE.map(v => v * 0.7));
      if (!R.roma && i % (7 * R.k4) === 0) { const p = at(i, 0, 0), y = surf(p[0], p[2]), h = R.H[i] - 1 - y; if (h > 3) m.box(p[0], y - 1, p[2], tx, tz, w * 0.7, 0.7, h + 1, CONCRETE.map(v => v * 0.92)); }
      continue;
    }
    if (f & F_BRIDGE) continue; // i ponti di Torino, in torino.js
    for (const s of [-1, 1]) {
      const p = at(i, s * (w + 7), 0), fall = R.H[i] - surf(p[0], p[2]);
      if (R.torino || R.costa) break; const rail = fall > 1.7;
      if (rail && rural && mark(i)) {
        strip(i, s * (w + 0.75), 0.46, 0.78, STEEL);
        const c = at(i, s * (w + 0.82), 0); if (i % R.k4 === 0) m.box(c[0], R.H[i] - 0.5, c[2], tx, tz, 0.05, 0.07, 1.2, [150, 154, 158]);
      } else if (rural && i % (12 * R.k4) === 0 && mark(i) && look !== ROAD.ciclabile) { // delineatori di margine
        const c = at(i, s * (w + 0.7), 0), y = Math.min(R.H[i], surf(c[0], c[2]) + 0.1); m.box(c[0], y - 0.3, c[2], tx, tz, 0.07, 0.05, 1.02, WHITE); m.box(c[0], y + 0.72, c[2], tx, tz, 0.075, 0.055, 0.2, BLACK, WHITE);
      }
    }
    if (!rural && i % (8 * R.k4) === 0 && !(R.roma && inPiazza(R.O[i]))) { // lampioni
      const s = [(i / 8 / R.k4) % 2 ? 1 : -1, (i / 8 / R.k4) % 2 ? -1 : 1].find(s => { const c = at(i, s * (w + 1.5), 0); return via.libero(i, c[0], c[2]); }); if (!s) continue; const c = at(i, s * (w + 1.5), 0), y = surf(c[0], c[2]), px = -tz * -s, pz = tx * -s; if (R.H[i] - y > 1.5) continue;
      m.box(c[0], y - 0.2, c[2], tx, tz, 0.055, 0.055, 7.1, [104, 110, 114]); m.box(c[0] + px * 0.62, y + 6.82, c[2] + pz * 0.62, px, pz, 0.035, 0.62, 0.06, [104, 110, 114]); m.box(c[0] + px * 1.35, y + 6.76, c[2] + pz * 1.35, px, pz, 0.10, 0.30, 0.10, [214, 216, 212], [120, 126, 130]);
    }
  }
}
function tunnel(m, R, i, e, at, w, first, last) { // dal campione i al campione e
  const S = 9, rad = w + 1.3, arc = (j, k) => { const a = Math.PI * k / S; return at(j, Math.cos(a) * rad, R.H[j] - 0.3 + Math.sin(a) * 5.6); }, muro = [150, 146, 138], volta = [112, 109, 104];
  for (let k = 0; k < S; k++) { const p = arc(i, k), q = arc(i, k + 1), r = arc(e, k + 1), s = arc(e, k), lamp = k === 4 && i % (3 * R.k4) !== 0; m.quad(p, q, r, s, [0, -0.4, 0], lamp ? [255, 236, 190] : k < 2 || k > S - 3 ? muro : volta); }
  for (const s of [-1, 1]) { const y = j => R.H[j] - 0.06, a = at(i, s * (w - 0.1), y(i)), b = at(i, s * (rad + 0.1), y(i)), c = at(e, s * (rad + 0.1), y(e)), d = at(e, s * (w - 0.1), y(e)); s > 0 ? m.quad(a, b, c, d, [0, 0.2, 0], [120, 118, 114]) : m.quad(b, a, d, c, [0, 0.2, 0], [120, 118, 114]); } // banchina: niente fessure tra asfalto e parete
  for (const [on, j, d] of [[first, i, -1], [last, e, 1]]) if (on) {
    const O = [w + 7.8, 8.2]; const out = k => { const a = Math.PI * k / S, c = Math.cos(a), s = Math.sin(a), f = Math.min(O[0] / Math.max(1e-6, Math.abs(c)), O[1] / Math.max(1e-6, s), (O[0] + O[1] - 4) / (Math.abs(c) + s)); // angoli smussati, dentro la roccia
      return at(j, c * f, R.H[j] - 0.3 + s * f); };
    const [tx, tz] = [R.X[Math.min(R.n - 1, j + 1)] - R.X[Math.max(0, j - 1)], R.Z[Math.min(R.n - 1, j + 1)] - R.Z[Math.max(0, j - 1)]], l = Math.hypot(tx, tz) || 1, n = [tx / l * d, 0.1, tz / l * d];
    for (let k = 0; k < S; k++) { const p = arc(j, k), q = arc(j, k + 1), r = out(k + 1), s = out(k); d < 0 ? m.quad(p, s, r, q, n, STONE) : m.quad(q, r, s, p, n, STONE); }
  }
}

function streetNames(R, mine, cell, X, Zt, ox, oz) {
  const out = [];
  for (const i of mine) {
    if (i % (3 * R.k4) || R.F[i] & F_STADIO) continue;
    const x = R.X[i] - ox, z = R.Z[i] - oz, j = Math.min(R.n - 1, i + 1), h = Math.max(0, i - 1), tx = R.X[j] - R.X[h], tz = R.Z[j] - R.Z[h], tl = Math.hypot(tx, tz) || 1; let bd = 11, best = null;
    for (const c of cell.name) for (let p = 0; p + 3 < c.g.length; p += 2) {
      const ax = X(c.g[p]), az = Zt(c.g[p + 1]), dx = X(c.g[p + 2]) - ax, dz = Zt(c.g[p + 3]) - az, l = Math.hypot(dx, dz); if (!l || Math.abs(dx * tx + dz * tz) / l / tl < 0.8) continue;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / l / l, 0, 1), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d < bd) { bd = d; best = c; }
    }
    if (best) { const last = out[out.length - 1]; if (last && last.name === best.name && i - last.to < 20 * R.k4) last.to = i; else out.push({ from: i, to: i, name: best.name, ref: best.ref }); }
  }
  return out.length ? out : null;
}
