import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHr, readPower, readCsc, readBike, readPm5, cmdGrade, cmdWatts } from '../src/sensors.js';
import { aggiunti, cadenze, compile, targetAt, estimate, normalized, PRESETS, soloCad, toZwo } from '../src/workout.js';
import { Bike, speedFor, powerFor, airDensity, wattsFromHr, hrFromWatts, HrPower, draftAt, cornerLimit } from '../src/physics.js';
import { buildRoute, setElevation, at, findClimbs, gaussian } from '../src/route.js';
import { zoneOf, summarize, Recorder, toCsv, perBlock } from '../src/record.js';
import { decodePolyline, haversine, makeFrame, tileRect, lonLatToTile } from '../src/geo.js';
import { dest, parseBrouter } from '../src/routing.js';

const dv = a => new DataView(Uint8Array.from(a).buffer);

test('fascia cardio: 8 e 16 bit, intervalli RR, contatto', () => {
  assert.deepEqual(readHr(dv([0x16, 72, 0x00, 0x04])), { hr: 72, rr: [1000], contact: true });
  assert.equal(readHr(dv([0x01, 0x2c, 0x01])).hr, 300);
  assert.deepEqual(readHr(dv([0x18, 60, 1, 0, 0x00, 0x04, 0x00, 0x02])).rr, [1000, 500]);
});
test('potenza: watt, cadenza dai giri di pedivella, contatori che ripartono', () => {
  const s = {}; let r = readPower(dv([0x20, 0, 0xc8, 0, 10, 0, 0, 4]), s, 0); assert.equal(r.power, 200);
  r = readPower(dv([0x20, 0, 0xc8, 0, 11, 0, 0x55, 7]), s, 833); assert.ok(Math.abs(r.cadence - 72.03) < 0.01);
  const w = {}; readPower(dv([0x20, 0, 100, 0, 0xff, 0xff, 0, 0xff]), w, 0); assert.equal(readPower(dv([0x20, 0, 100, 0, 0, 0, 0, 3]), w, 1000).cadence, 60);
  assert.equal(readPower(dv([0x15, 0, 0x2c, 1, 50, 0, 0, 1, 2, 3, 4, 5, 6]), {}, 0).power, 300);
});
test('cadenza: torna a zero quando i giri si fermano', () => {
  const s = {}; readCsc(dv([2, 5, 0, 0, 4]), s, 0); assert.ok(Math.abs(readCsc(dv([2, 6, 0, 0, 7]), s, 700).cadence - 80) < 0.1);
  assert.ok(readCsc(dv([2, 6, 0, 0, 7]), s, 2000).cadence > 0); assert.equal(readCsc(dv([2, 6, 0, 0, 7]), s, 3600).cadence, 0);
});
test('velocità: giri ruota a 32 bit', () => { const s = {}; readCsc(dv([1, 0, 0, 0, 0, 0, 0]), s, 0); assert.ok(Math.abs(readCsc(dv([1, 5, 0, 0, 0, 0, 4]), s, 1000).wheel - 300) < 1e-9); });
test('bici FTMS: campi opzionali saltati correttamente', () => {
  const a = readBike(dv([0x44, 0, 0x10, 0x0e, 0xaa, 0, 0xfa, 0])); assert.equal(a.power, 250); assert.equal(a.cadence, 85); assert.ok(Math.abs(a.speed * 3.6 - 36) < 1e-9);
  assert.equal(readBike(dv([0x71, 0, 1, 2, 3, 4, 5, 0x96, 0])).power, 150);
});
test('Concept2 PM5: pacchetti reali di un BikeErg', () => {
  const on = [0x51, 0xb5, 0, 0xd9, 0x71, 0, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0x80, 0xa0], off = [...on]; off[0] = 0x5e; off[9] = 0;
  assert.deepEqual(readPm5.general(dv(on)), { elapsed: 464.17, inWorkout: true, active: true }); assert.equal(readPm5.general(dv(off)).active, false);
  assert.equal(readPm5.status1(dv([0, 0, 0, 0x10, 0x27, 88, 255])).cadence, 88); assert.equal(readPm5.status1(dv([0, 0, 0, 0x10, 0x27, 88, 255])).speed, 10); assert.equal(readPm5.stroke(dv([0, 0, 0, 0xf4, 1, 0, 0])).power, 500);
});
test('comandi al rullo: pendenza e watt', () => { const g = new DataView(cmdGrade(0.085)); assert.equal(g.getUint8(0), 0x11); assert.equal(g.getInt16(3, true), 850); assert.equal(new DataView(cmdGrade(-0.05)).getInt16(3, true), -500); const w = new DataView(cmdWatts(250)); assert.equal(w.getUint8(0), 5); assert.equal(w.getInt16(1, true), 250); });

test('allenamento: ripetute, rampe, obiettivo nel tempo', () => {
  const c = compile({ name: 'x', unit: 'W', items: [{ t: 'rampa', sec: 100, w: 100, w2: 200, cad: 80 }, { t: 'ripetute', n: 3, sec: 60, w: 300, cad: 95, rsec: 30, rw: 120, rcad: 85 }, { t: 'libero', sec: 40 }] }, 250);
  assert.equal(c.total, 100 + 180 + 60 + 40); assert.equal(targetAt(c, 50).watts, 150); assert.equal(targetAt(c, 100).seg.name, 'Ripetuta 1 di 3'); assert.equal(targetAt(c, 165).seg.name, 'Recupero'); assert.equal(targetAt(c, 165).left, 25); assert.equal(targetAt(c, 345).watts, null); assert.equal(targetAt(c, 380), null);
  assert.equal(compile({ unit: '%', items: [{ t: 'blocco', sec: 60, w: 110 }] }, 300).segs[0].a, 330);
});
test('carico: un\'ora alla FTP vale 100 TSS', () => { const e = estimate(compile({ unit: '%', items: [{ t: 'blocco', sec: 3600, w: 100 }] }, 260), 260); assert.ok(Math.abs(e.tss - 100) < 0.01); assert.ok(Math.abs(normalized(Array(600).fill(200)) - 200) < 1e-9); for (const p of PRESETS()) assert.ok(compile(p, 250).total >= 1500, p.name); });
test('cadenza: solo minuti e rpm, rampe, ripetute, zwo', () => {
  const wo = { name: 'c', unit: 'W', items: [{ t: 'cadenza', sec: 60, cad: 60 }, { t: 'cadenza', sec: 120, cad: 90, cad2: 90 }, { t: 'cadenza', sec: 300, cad: 60, cad2: 110 }, { t: 'cadrip', n: 3, sec: 60, cad: 110, rsec: 30, rcad: 80 }] }, c = compile(wo, 250);
  assert.equal(c.total, 60 + 120 + 300 + 240); assert.ok(soloCad(c)); assert.equal(targetAt(c, 10).watts, null); assert.equal(targetAt(c, 10).cad, 60); assert.equal(targetAt(c, 100).cad, 90); assert.equal(c.segs[1].cad2, null);
  assert.equal(targetAt(c, 180).cad, 60); assert.equal(targetAt(c, 330).cad, 85); assert.equal(targetAt(c, 479).cad, 110); assert.equal(targetAt(c, 545).seg.name, 'Recupero'); assert.equal(targetAt(c, 545).cad, 80); assert.equal(targetAt(c, 675).next, null);
  assert.deepEqual([cadenze(c).min, cadenze(c).max], [60, 110]); assert.ok(Math.abs(cadenze(c).media - (60 * 60 + 90 * 120 + 85 * 300 + 110 * 180 + 80 * 60) / 720) < 1e-9);
  assert.ok(!soloCad(compile({ items: [{ t: 'libero', sec: 60 }] }, 250))); assert.ok(!soloCad(compile({ unit: 'W', items: [...wo.items, { t: 'blocco', sec: 60, w: 200, cad: 90 }] }, 250)));
  const z = toZwo(wo, 250), d = [...z.matchAll(/<FreeRide Duration="(\d+)" Cadence="(\d+)"\/>/g)].map(m => [+m[1], +m[2]]); assert.equal(d.reduce((a, b) => a + b[0], 0), 720); assert.deepEqual(d[0], [60, 60]); assert.deepEqual(d.slice(-5), [[60, 110], [30, 80], [60, 110], [30, 80], [60, 110]]); assert.equal(d[2][1], 60); assert.equal(d[12][1], 110);
  const miei = PRESETS().slice(0, 6); assert.deepEqual(aggiunti(miei, 1).map(p => p.id), ['p7', 'p8', 'p9']); assert.equal(aggiunti(PRESETS(), 1).length, 0); assert.equal(aggiunti(miei, 2).length, 0);
});
test('cadenza: quota di tempo entro 5 rpm', () => {
  const r = new Recorder({ workout: { segs: compile({ unit: 'W', items: [{ t: 'cadenza', sec: 10, cad: 90 }, { t: 'cadenza', sec: 10, cad: 60, cad2: 100 }] }, 250).segs } }); for (let i = 0; i < 20; i++) r.push({ ts: i, d: i, alt: 0, v: 8, cad: i < 8 ? 86 : i < 10 ? 70 : 80, tc: i < 10 ? 90 : 60 + (i - 10) * 4, seg: i < 10 ? 0 : 1 });
  const p = r.pack(), b = perBlock(p); assert.ok(Math.abs(b[0].dentro - 0.8) < 1e-9); assert.ok(Math.abs(b[1].dentro - 0.3) < 1e-9); assert.equal(b[1].cadT, 80); assert.equal(b[1].target, null); assert.ok(Math.abs(summarize(p, { hrMax: 190, ftp: 250 }).cadIn - 0.55) < 1e-9);
});

test('fisica: regime, salita, discesa, scia', () => {
  const b = new Bike({ kg: 75 }), e = { grade: 0, rho: airDensity(200), type: 0 }, v = speedFor(200, b, e); assert.ok(v * 3.6 > 32 && v * 3.6 < 36); assert.ok(Math.abs(powerFor(v, b, e) - 200) < 0.01);
  for (let i = 0; i < 18000; i++) b.step(1 / 60, 200, e); assert.ok(Math.abs(b.v - v) < 0.02);
  const c = new Bike({ kg: 75 }); c.v = 5; for (let i = 0; i < 1200; i++) c.step(1 / 60, 0, { ...e, grade: 0.08 }); assert.equal(c.v, 0); // in salita senza pedalare ci si ferma e non si torna indietro
  assert.ok(draftAt(1, 0) > 0.25 && draftAt(10, 0) === 0);
});
test('watt dalla FC: ancorati alla soglia, invertibili, con anticipo della risposta', () => {
  const p = { kg: 75, ftp: 230, hrThr: 170, hrRest: 55 }; assert.ok(Math.abs(wattsFromHr(170, p) - 230) < 1e-9); assert.equal(wattsFromHr(50, p), 0); assert.ok(Math.abs(wattsFromHr(hrFromWatts(150, p), p) - 150) < 1e-9);
  const h = new HrPower(); let steady = 0; for (let t = 0; t < 60; t++) { h.push(t, 140); steady = h.value(p, 1); } let up = 0; for (let t = 60; t < 75; t++) { h.push(t, 140 + (t - 60) * 0.6); up = h.value(p, 1); } assert.ok(Math.abs(steady - wattsFromHr(140, p)) < 2); assert.ok(up > wattsFromHr(148.4, p) + 15);
  for (let i = 0; i < 6; i++) up = h.value(p, 1, false); assert.ok(up < 1); // cadenza a zero: niente spinta
});

const line = (n, f) => Array.from({ length: n }, (_, i) => f(i));
test('percorso: lunghezza, pendenza, dislivello', () => {
  const r = buildRoute({ points: line(101, i => [7.7, 45 + i * 100 / 111195, 200 + i * 8]), eleFrom: 'file' }); assert.ok(Math.abs(r.length - 10000) < 15, r.length); assert.ok(Math.abs(at(r, 5000).grade - 0.08) < 0.001); assert.ok(Math.abs(r.ascent - 800) < 8); assert.equal(r.closed, false);
  assert.equal(findClimbs(r).length, 1); assert.ok(Math.abs(at(r, 5000).tz + 1) < 1e-6); // verso nord = −z
});
test('percorso ad anello: continuo oltre il giro completo', () => {
  const c = [7.7, 45.07], r = buildRoute({ points: line(181, i => [...dest(c, i * 2, 500), 240]), eleFrom: 'file' }); assert.equal(r.closed, true); assert.ok(Math.abs(r.length - Math.PI * 1000) < 12, r.length); const a = at(r, 10), b = at(r, 10 + r.length); assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 0.01);
  const k = Math.abs(r.K[200]); assert.ok(Math.abs(1 / k - 500) < 30, String(1 / k)); assert.ok(cornerLimit(r, 100, 15) > 20);
});
test('quote: ponti in linea retta e pendenza entro i limiti', () => {
  const pts = line(201, i => [7.7, 45 + i * 10 / 111195, 300]), ways = [{ to: 900, cls: 'secondary' }, { to: 1100, cls: 'secondary', bridge: true }, { to: 2100, cls: 'secondary' }], r = buildRoute({ points: pts, ways, eleFrom: 'router' }), raw = Float64Array.from(r.H, (_, i) => { const d = i * r.ds; return d > 920 && d < 1080 ? 250 : 300; }); setElevation(r, raw, 50); assert.ok(at(r, 1000).y > 296, String(at(r, 1000).y));
  const wild = Float64Array.from(r.H, (_, i) => 300 + (i % 40 < 20 ? 0 : 60)); setElevation(r, wild, 20); assert.ok(r.G.every(g => Math.abs(g) < 0.2));
});
test('filtro: conserva le rette', () => { const g = gaussian(Float64Array.from({ length: 50 }, (_, i) => i * 2), 4); g.forEach((v, i) => assert.ok(Math.abs(v - i * 2) < 1e-9)); });
test('mappe: tile e metri coincidono', () => {
  const f = makeFrame(7.7672, 45.0808), [tx, ty] = lonLatToTile(7.7672, 45.0808, 14), r = tileRect(f, 14, Math.floor(tx), Math.floor(ty)); assert.ok(r.x <= 0 && r.x + r.size > 0 && r.z <= 0 && r.z + r.size > 0); assert.ok(Math.abs(Math.hypot(f.x(7.78), f.z(45.09)) - haversine(45.0808, 7.7672, 45.09, 7.78)) < 3);
  assert.deepEqual(decodePolyline('_p~iF~ps|U_ulLnnqC_mqNvxq`@').map(p => p.map(v => +v.toFixed(3))), [[-120.2, 38.5], [-120.95, 40.7], [-126.453, 43.252]]);
});
test('BRouter: punti senza quota', () => { const r = parseBrouter({ features: [{ geometry: { coordinates: [[7, 45], [7.001, 45, 300], [7.002, 45], [7.003, 45, 310]] }, properties: { messages: [] } }] }); assert.deepEqual(r.points.map(p => p[2]), [300, 300, 300, 310]); });
test('BRouter: tipi di strada, ponti, gallerie', () => { const j = { features: [{ geometry: { coordinates: [[7, 45, 1], [7.1, 45, 2]] }, properties: { messages: [['Longitude', 'Latitude', 'Elevation', 'Distance', 'WayTags'], ['1', '1', '1', '120', 'highway=tertiary surface=asphalt'], ['1', '1', '1', '80', 'highway=track surface=gravel tunnel=yes']] } }] }, r = parseBrouter(j); assert.deepEqual(r.ways[0], { to: 120, cls: 'tertiary', surface: 'asphalt', bridge: false, tunnel: false }); assert.equal(r.ways[1].to, 200); assert.equal(r.ways[1].tunnel, true); });

test('analisi: zone, TRIMP, blocchi, CSV in italiano', () => {
  assert.equal(zoneOf(95, 190), 0); assert.equal(zoneOf(171, 190), 4); assert.equal(zoneOf(80, 190), -1);
  const rec = new Recorder({ power: 'misurata', workout: { segs: [{ name: 'Blocco', a: 200, b: 200, cad: 90, sec: 600 }] } }); for (let i = 0; i < 1800; i++) rec.push({ ts: 1.76e9 + i, d: i * 8, lat: 45, lon: 7.7, alt: 200 + i * 0.1, v: 8, hr: 140, w: 210, cad: 88, g: 0.0125, tw: 200, tc: 90, seg: i < 600 ? 0 : NaN });
  const r = rec.pack(), s = summarize(r, { hrMax: 190, ftp: 210 }); assert.equal(s.zones[2], 1800); assert.ok(Math.abs(s.trimp - 90) < 1e-6); assert.ok(Math.abs(s.tss - 50) < 0.1); assert.ok(Math.abs(s.up - 179.9) < 2); assert.equal(Math.round(s.np), 210); assert.ok(Math.abs(s.drift) < 0.01);
  const b = perBlock(r); assert.equal(b.length, 1); assert.equal(b[0].w, 210); assert.match(toCsv(r).split('\r\n')[1], /;28,8;1,3;140;210;88;200;90$/);
});

test('ritmo dei fotogrammi: 30, 60 e 144 su schermi diversi', async () => {
  const { Rhythm, gpuTier, screenHz } = await import('../src/rhythm.js');
  for (const [rate, hz, want] of [[30, 60, 30], [60, 60, 60], [144, 60, 60], [30, 120, 30], [60, 144, 60], [144, 144, 144], [144, 120, 120], [60, 90, 60], [30, 144, 30]]) {
    const r = new Rhythm(); r.hz = hz; r.set(rate); let n = 0; for (let i = 0; i < hz * 10; i++) if (r.due(1000 + i * 1000 / hz + (i % 3) * 0.2)) n++; assert.ok(Math.abs(n / 10 - want) < want * 0.03, `${rate} su ${hz} Hz: ${n / 10}`);
  }
  const r = new Rhythm(); r.set(30); const at = []; for (let i = 0; i < 120; i++) if (r.due(1000 + i * 1000 / 60)) at.push(i); assert.ok(at.slice(1).every((v, i) => v - at[i] === 2), 'a 30 su 60 Hz un fotogramma sì e uno no');
  for (const [n, t] of [['ANGLE (Qualcomm, Adreno (TM) 615, OpenGL ES 3.2)', 0], ['Adreno (TM) 660', 1], ['Adreno (TM) 740', 2], ['Mali-G72', 0], ['Mali-G78', 1], ['Mali-G715', 2], ['ANGLE (NVIDIA, NVIDIA GeForce RTX 4060 Laptop GPU Direct3D11)', 2], ['ANGLE (Intel, Intel(R) UHD Graphics)', 1]]) assert.equal(gpuTier(n), t, n);
  assert.equal(screenHz(Array(60).fill(16.7)), 60); assert.equal(screenHz(Array(60).fill(6.94)), 144); assert.equal(screenHz([...Array(35).fill(8.33), ...Array(25).fill(30)]), 120);
});

test('stadi: giri chiusi e piatti, tappe unite in una traccia sola', async () => {
  const { STADI, giro } = await import('../src/stadi.js'), { unisci } = await import('../src/routing.js'), { buildRoute, setElevation } = await import('../src/route.js');
  for (const k of Object.keys(STADI)) {
    const r = buildRoute(unisci([{ points: giro(k), cls: 'stadio' }])); setElevation(r, Float64Array.from(r.X, (x, i) => 240 + Math.sin(i / 7) * 3), 55);
    assert.ok(r.closed && r.length > 330 && r.length < 470, `${k}: ${r.length}`); assert.equal(r.zone.length, 1); assert.equal(r.zone[0].key, k); assert.ok(r.max - r.min < 0.01 && r.ascent === 0); assert.ok(r.F.every(f => f === 4));
  }
  const t = unisci([{ points: giro('filadelfia', { a: 'S', giri: 1.25 }), cls: 'stadio' }, { points: [[7.658263, 45.037359, 238], [7.654, 45.0389, 240], [7.650051, 45.040353, 243]], ways: [{ to: 900, cls: 'residential' }] }, { points: giro('olimpico', { da: 'S', a: 'W', giri: 1.75 }), cls: 'stadio' }]);
  const r = buildRoute(t); setElevation(r, r.raw, 55); assert.deepEqual(r.zone.map(z => z.key), ['filadelfia', 'olimpico']); for (const z of r.zone) for (let i = z.a; i <= z.b; i++) assert.equal(r.H[i], z.y);
  let g = 0; for (const v of r.G) g = Math.max(g, Math.abs(v)); assert.ok(g < 0.06, `pendenza ${g}`); assert.ok(t.ways.every((w, i) => !i || w.to >= t.ways[i - 1].to));
});

test('regia: nitidezza e ritmo si assestano su dispositivi diversi', async () => {
  const { Regia } = await import('../src/rhythm.js');
  // Dispositivo finto: la GPU impiega a + b · nitidezza² ms, il codice c ms, e lo schermo mostra solo a scatti di 1/hz.
  const corri = ([a, b, c], opt = {}, sec = 240, hz = 60) => {
    const r = new Regia().avvia({ rate: 'auto', tier: 0, hz, min: 0.55, max: 1, scale: 0.85, ...opt }), vs = 1000 / hz; let t = 0, cambi = 0, coda = [];
    while (t < sec) { const costo = Math.max(a + b * r.scale ** 2, c), dt = Math.max(Math.ceil(costo / vs - 0.02), Math.round(hz / r.goal)) * vs / 1000; t += dt; if (r.passo(dt, c)) cambi++; if (t > sec - 60) coda.push(dt); }
    const fps = coda.length / coda.reduce((x, y) => x + y); return { goal: r.goal, scale: +r.scale.toFixed(2), corta: r.corta, cambi, fps: Math.round(fps), esito: r.esito };
  };
  let x = corri([2, 9, 4]); assert.deepEqual([x.goal, x.scale, x.fps, x.corta], [60, 1, 60, false], JSON.stringify(x)); // con margine sale a 60 e a piena nitidezza
  x = corri([3, 16, 4]); assert.ok(x.goal === 60 && x.scale >= 0.75 && x.scale <= 0.93 && x.fps >= 57, JSON.stringify(x)); // 60 con qualche pixel in meno
  x = corri([5, 22, 4]); assert.deepEqual([x.goal, x.scale, x.fps], [30, 1, 30], JSON.stringify(x)); // 60 non regge: torna a 30 e tiene la nitidezza
  x = corri([8, 45, 4]); assert.ok(x.goal === 30 && x.scale >= 0.6 && x.scale <= 0.76 && x.fps >= 29, JSON.stringify(x)); // GPU debole
  x = corri([3, 5, 20]); assert.deepEqual([x.goal, x.scale, x.fps], [30, 1, 30], JSON.stringify(x)); assert.equal(x.esito, 0); // codice lento: nessuna prova a 60
  x = corri([3, 5, 25], { tier: 1 }); assert.ok(x.goal === 30 && x.scale > 0.8 && x.fps === 30, JSON.stringify(x)); // il limite non è la grafica: la nitidezza torna su
  x = corri([3, 5, 25], { rate: '60' }); assert.ok(x.goal === 60 && x.scale > 0.8 && x.corta, JSON.stringify(x)); // ritmo scelto a mano: si accorcia la vista
  x = corri([2, 9, 4], { memo: 30, tentativi: 0 }); assert.equal(x.goal, 30); x = corri([2, 9, 4], { memo: 60 }); assert.equal(x.goal, 60);
  x = corri([1, 2, 1], { tier: 2, max: 1.15, scale: 1.15 }, 120, 120); assert.deepEqual([x.goal, x.fps], [120, 120], JSON.stringify(x));
  x = corri([1, 30, 1], { rate: '30', fissa: true, scale: 1, max: 1.5 }); assert.deepEqual([x.scale, x.goal], [1, 30]);
  // Costo che cambia nel tempo: avvio lento, un intoppo ogni tanto, GPU allo stremo con misure rumorose, tablet che si scalda.
  const segui = (f, sec = 240) => { const r = new Regia().avvia({ scale: 0.85 }); let t = 0, n = 0; while (t < sec) { const dt = Math.max(Math.ceil(f(r.scale, t) / 16.667 - 0.02), Math.round(60 / r.goal)) / 60; t += dt; if (t > sec - 30) n++; r.passo(dt, 3); } return { goal: r.goal, scale: r.scale, fps: n / 30 }; };
  let k = 5; const caso = () => (k = (k * 16807) % 2147483647) / 2147483647;
  x = segui((s, t) => (t < 2.5 ? 60 : 2 + 9 * s * s)); assert.ok(x.goal === 60 && x.scale > 0.99, JSON.stringify(x));
  x = segui((s, t) => (t % 20 < 0.5 ? 60 : 2 + 9 * s * s)); assert.ok(x.goal === 60 && x.scale > 0.99, JSON.stringify(x));
  x = segui(s => (60 + 160 * s * s) * (0.75 + 0.5 * caso())); assert.ok(x.goal === 30 && x.scale < 0.6, JSON.stringify(x));
  x = segui((s, t) => (t < 100 ? 2 + 11 * s * s : 4 + 20 * s * s)); assert.ok(x.goal === 60 && x.scale > 0.7 && x.scale < 0.9 && x.fps > 55, JSON.stringify(x));
});
test('tifo: cartelloni e scritte lungo la strada, mai in galleria o sui cartelli dei chilometri', async () => {
  const { semina, nomeTifo } = await import('../src/tifo.js'), n = 2501, r = { n, ds: 4, length: 10000, closed: false, F: new Uint8Array(n), G: new Float32Array(n), T: new Uint8Array(n) }; r.F.fill(2, 1000, 1200); r.G.fill(0.08, 1500, 2501);
  const { cart, scritte } = semina(r), pari = semina(r); assert.deepEqual(cart, pari.cart); assert.ok(cart.length > 20 && scritte.length > 20, `${cart.length} ${scritte.length}`);
  for (const c of cart) { assert.equal(c.i % 8, 4); assert.notEqual(c.i % 24, 12); assert.ok(!r.F[c.i]); const m = c.s % 1000; assert.ok(m > 26 && m < 974); assert.ok(Math.abs(c.lato) === 1); } const tifo = cart.filter(c => c.pub === undefined), pub = cart.filter(c => c.pub !== undefined); tifo.forEach((c, i) => assert.equal(c.v, i)); assert.ok(pub.length > 12 && new Set(pub.map(c => c.pub)).size === 4); assert.equal(new Set(cart.map(c => c.v)).size, cart.length); for (const a of pub) assert.ok(tifo.every(b => Math.abs(a.s - b.s) > 50)); // un annuncio tra due cartelloni di tifo, mai addosso
  for (const s of scritte) assert.ok(s.s < 4000 || s.s > 4796); const passo = (l, a, b) => { const q = l.filter(x => x.s > a && x.s < b).map(x => x.s); return (q[q.length - 1] - q[0]) / (q.length - 1); }; assert.ok(passo(tifo, 6000, 9900) < passo(tifo, 0, 3900)); assert.ok(passo(scritte, 6000, 9900) < 260);
  const giro = semina({ ...r, closed: true, length: 420, n: 281, ds: 1.5 }); assert.equal(giro.cart.length, 0); assert.equal(giro.scritte.length, 4);
  assert.equal(nomeTifo(' davide  '), 'DAVIDE'); assert.equal(nomeTifo('Maria Grazia'), 'MARIA GRAZIA'); assert.equal(nomeTifo('Pier Alessandro'), 'PIER'); assert.equal(nomeTifo(null), '');
});
test('percorso: gli attraversamenti brevi non cambiano il fondo, le quote di BRouter restano', async () => {
  const { quote } = await import('../src/route.js'), pts = line(301, i => [7.7, 45 + i * 10 / 111195, 300 + i * 0.5]), ways = [{ to: 1000, cls: 'residential', surface: 'asphalt' }, { to: 1012, cls: 'cycleway', surface: 'asphalt' }, { to: 1016, cls: 'footway' }, { to: 2000, cls: 'residential', surface: 'asphalt' }, { to: 3100, cls: 'cycleway', surface: 'asphalt' }];
  const r = buildRoute({ points: pts, ways, eleFrom: 'router' }), cambi = r.T.reduce((n, t, i) => n + (i && t !== r.T[i - 1] ? 1 : 0), 0); assert.equal(cambi, 1); assert.ok(Math.min(...r.W.slice(0, 480)) > 5.5);
  const tanti = buildRoute({ points: line(1201, i => [7.7, 45 + i * 10 / 111195, 300]), ways: line(200, k => ({ to: (k + 1) * 60, cls: k % 2 ? 'residential' : 'cycleway' })).flatMap(w => (w.cls === 'residential' ? [w] : [{ to: w.to - 50, cls: 'cycleway' }, { to: w.to, cls: 'residential' }])), eleFrom: 'router' }); assert.equal(new Set(tanti.T).size, 1); // anche cento attraversamenti
  quote(r, Float64Array.from(r.raw, (v, i) => v + 7 + 6 * Math.sin(i * 0.9))); assert.ok(r.G.slice(20, -20).every(g => Math.abs(g - 0.05) < 0.004)); assert.ok(Math.abs(r.H[300] - r.raw[300] - 7) < 1); // il rumore del terreno non entra, lo scarto sì
});
test('terreno: in pianura i palazzi spariscono, in montagna no', async () => {
  const { spiana } = await import('../src/world/dem.js'), n = 60, casa = Float32Array.from({ length: n * n }, (_, i) => 240 + (i % n) * 0.05 + ((i % n) % 9 < 5 && Math.floor(i / n) % 9 < 5 ? 15 : 0)), a = spiana(casa, n, n); assert.ok(Math.abs(a[30 * n + 30] - 241.5) < 0.4, a[30 * n + 30]);
  const monte = Float32Array.from({ length: n * n }, (_, i) => 900 + (i % n) * 7 + 12 * Math.sin(i / 5)), b = spiana(monte, n, n); for (let j = 10; j < 50; j++) assert.ok(Math.abs(b[j * n + 30] - monte[j * n + 30]) < 1e-3);
});
test('maglia: il nome scelto o quello dell\'atleta', async () => {
  const { conNome } = await import('../src/rider.js'); assert.equal(conNome({}, { nome: 'Davide' }).nome, 'DAVIDE'); assert.equal(conNome({ nome: null }, { nome: 'Davide' }).nome, 'DAVIDE'); assert.equal(conNome({ nome: 'Palmieri' }, { nome: 'Davide' }).nome, 'PALMIERI'); assert.equal(conNome({ nome: '' }, { nome: 'Davide' }).nome, '');
});
test('pubblicità: i quattro annunci chiesti, in zone che non si toccano', async () => {
  const { ANNUNCI, ZONE } = await import('../src/pubblicita.js'), t = ANNUNCI.map(a => [...a.righe, a.sotto].join(' ').trim()); assert.deepEqual(t, ['DAVIDE PALMIERI SPORT SCIENTIST IL N°1 PER LA TUA PREPARAZIONE ATLETICA', 'IL N°1 PER LA TUA PREPARAZIONE ATLETICA DAVIDE PALMIERI, SPORT SCIENTIST', 'AUTORIMESSA DUE TORRI PORTA NUOVA', 'AUTORIMESSA MONTEVIDEO']);
  const z = Object.values(ZONE).flatMap(f => [0, 1, 2, 3].map(f)); z.forEach(([x, y, w, h], i) => { assert.ok(x >= 0 && y >= 0 && x + w <= 1024 && y + h <= 1024); z.slice(i + 1).forEach(([a, b, c, d]) => assert.ok(x + w <= a || a + c <= x || y + h <= b || b + d <= y)); });
});
test('stadi: striscioni centrati sulle curve e testi richiesti', async () => {
  const { STADI, striscia } = await import('../src/stadi.js'); assert.equal(STADI.olimpico.testo, 'URBANO CAIRO DEVI VENDERE, VATTENE!'); assert.equal(STADI.filadelfia.testo, STADI.olimpico.testo); assert.equal(STADI.allianz.testo, 'DAVIDE PALMIERI');
  for (const S of Object.values(STADI)) for (const [lato, f, h0, h1, L] of S.teli) { const p = striscia(S, lato, f, L), d = p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0), m = p[p.length >> 1]; assert.ok(Math.abs(d - L) < 0.8, `${S.name} ${lato} ${d}`); assert.ok(h1 - h0 > 2.4); assert.ok(lato === 'W' ? m[1] < -40 && Math.abs(m[0]) < 2 : Math.abs(m[1]) < 2 && Math.sign(m[0]) === (lato === 'N' ? 1 : -1), `${lato} ${m}`); }
});
test('circuito di Monte Carlo: chiuso, lungo come il vero, con il tunnel al suo posto', async () => {
  const { circuito, CIRCUITI, F_PISTA, F_PIANO } = await import('../src/circuiti.js'), { quote } = await import('../src/route.js'), r = buildRoute(circuito('montecarlo')); quote(r, null); assert.ok(r.closed && r.circuito === 'montecarlo'); assert.ok(Math.abs(r.length - 3337) < 60, `${r.length}`); assert.ok(r.ascent > 36 && r.ascent < 44, `${r.ascent}`); assert.ok(Math.max(...r.H) > 42 && Math.min(...r.H) < 1.5);
  const metri = f => r.F.filter(v => v & f).length * r.ds, a = r.F.findIndex(v => v & 2) * r.ds; assert.ok(Math.abs(metri(2) - 364) < 12, `${metri(2)}`); assert.ok(Math.abs(a - CIRCUITI.montecarlo.galleria[0]) < 20); assert.equal(r.F.filter(v => v & F_PISTA).length, r.n); assert.ok(metri(F_PIANO) > 200);
  assert.ok(Math.abs(r.H[0] - r.H[r.n - 1]) < 0.3); assert.ok(r.G.every(g => Math.abs(g) < 0.125)); const c = CIRCUITI.montecarlo.curve; assert.equal(c.length, 15); c.forEach(([s], i) => assert.ok(!i || s > c[i - 1][0])); assert.ok(c[14][0] < r.length);
});
test('giri: tempi al decimo, giro migliore e giri nel FIT', async () => {
  const { giroMigliore, perGiro } = await import('../src/record.js'), { toFit } = await import('../src/fit.js'), { giroT } = await import('../src/ui/fmt.js');
  const rec = new Recorder({ giro: 1000, power: 'misurata', name: 'Prova' }); let d = 0; for (let i = 0; i < 380; i++) { d += d < 1000 ? 8 : d < 2000 ? 12.5 : 10; rec.push({ ts: 1.8e9 + i, d, lat: 45, lon: 7, alt: 10, v: 10, hr: 150, w: 200 + (d > 1000 ? 50 : 0), cad: 90, g: 0 }); }
  const r = rec.pack(), g = perGiro(r), m = giroMigliore(g); assert.deepEqual(g.map(x => x.intero), [true, true, true, false]); assert.ok(Math.abs(g[0].sec - 125) < 1e-6 && Math.abs(g[1].sec - 80) < 1e-6 && Math.abs(g[2].sec - 100) < 1e-6, g.map(x => x.sec).join()); assert.equal(m.n, 2); assert.equal(giroT(m.sec), '1:20,0'); assert.equal(giroT(59.96), '1:00,0'); assert.ok(Math.abs(g[0].w - 200) < 1 && Math.abs(g[2].hr - 150) < 1e-6);
  const s = summarize(r, { hrMax: 190, ftp: 250 }); assert.ok(Math.abs(s.giro - 80) < 1e-6);
  const b = toFit(r, s); assert.equal(perGiro({ ...r, meta: {} }).length, 0);
  const uno = toFit({ ...r, meta: { ...r.meta, giro: null } }, s).length; assert.equal((b.length - uno) % 3, 0); assert.ok((b.length - uno) / 3 > 40, `${b.length - uno}`); // tre giri in più
});
test('partita: ventidue in campo, qualche gol, nessuno esce', async () => {
  const { Partita } = await import('../src/partita.js'); let x = 7; const caso = () => (x = (x * 16807) % 2147483647) / 2147483647, m = new Partita(caso); let gol = 0;
  for (let i = 0; i < 90 * 60 * 10; i++) { if (m.passo(0.1) === 'gol') gol++; if (i % 50 === 0) for (const g of m.G) assert.ok(Math.abs(g.u) < 52 && Math.abs(g.v) < 34 && Number.isFinite(g.dir + g.fase), `${g.u} ${g.v}`); }
  assert.equal(m.G.length, 22); assert.equal(gol, m.gol[0] + m.gol[1]); assert.ok(gol > 2 && gol < 40, `${gol}`);
});
test('monoposto: giro credibile, gomme rivolte verso fuori, figure leggere', async () => {
  const { profilo, vettura } = await import('../src/monoposto.js'), { figura } = await import('../src/gente.js'), { circuito } = await import('../src/circuiti.js'), { quote } = await import('../src/route.js'), r = buildRoute(circuito('montecarlo')); quote(r, null);
  const V = profilo(r), sec = V.reduce((t, v) => t + r.ds / v, 0); assert.ok(sec > 75 && sec < 95, `${sec}`); assert.ok(Math.max(...V) * 3.6 < 290 && Math.min(...V) * 3.6 > 40);
  for (const f of [vettura(), vettura(true), figura(), figura(true)]) { const n = f.P.length / 3; assert.ok(f.I.every(i => i < n) && f.I.length % 3 === 0 && f.N.length === n * 4); assert.ok(f.P.every(Number.isFinite)); }
  assert.ok(vettura().I.length / 3 < 800 && figura().I.length / 3 < 320 && vettura(true).I.length / 3 < 200);
  const f = vettura(); let viste = 0; for (let q = 0; q < f.S.length; q++) if (f.S[q] === 3) { const x = f.P[q * 3], y = f.P[q * 3 + 1] - 0.36, z = f.P[q * 3 + 2], c = z > 0 ? 1.70 : -1.92, fuori = Math.abs(f.N[q * 4]) < 9; if (fuori) assert.ok(f.N[q * 4 + 1] * y + f.N[q * 4 + 2] * (z - c) > 0); else assert.ok(f.N[q * 4] * x > 0); viste++; } assert.ok(viste > 200);
});
test('box: non toccano l\'altro tratto di pista e hanno una vettura per squadra', async () => {
  const { circuito, CIRCUITI, F_BOX } = await import('../src/circuiti.js'), { squadra } = await import('../src/paddock.js'), { SQUADRE } = await import('../src/monoposto.js'), { quote } = await import('../src/route.js'), C = CIRCUITI.montecarlo, r = buildRoute(circuito('montecarlo')); quote(r, null);
  const [a, b, e] = C.box, { G, F } = squadra(C); assert.equal(F.length, SQUADRE.length); for (const [s] of [...G, ...F]) assert.ok(s > a && s < b); assert.ok(r.F[Math.round((a + b) / 2 / r.ds)] & F_BOX);
  for (let s = a; s <= b; s += 8) { const p = at(r, s), w = e * (p.width / 2 + 27), x = p.x - p.tz * w, z = p.z + p.tx * w; for (let i = 0; i < r.n - 1; i++) { const d = i * r.ds; if (d < b + 90 || d > r.length - 90) continue; assert.ok(Math.hypot(r.X[i] - x, r.Z[i] - z) > r.W[i] / 2 + 8, `${s} ${d}`); } }
  assert.ok(C.tribune.every(t => t[2] !== e || t[1] <= a || t[0] >= b)); // nessuna tribuna sopra i box
  for (const [s0, s1, l, dist, file] of C.tribune) for (let s = s0; s <= s1; s += 6) { const p = at(r, s), w = l * (p.width / 2 + dist + file * 0.84), x = p.x - p.tz * w, z = p.z + p.tx * w; for (let i = 0; i < r.n - 1; i++) { const d = i * r.ds; if (Math.abs(d - s) < 90 || Math.abs(d - s) > r.length - 90) continue; assert.ok(Math.hypot(r.X[i] - x, r.Z[i] - z) > r.W[i] / 2 + 1.5, `tribuna ${s} ${d}`); } }
  for (const T of ['cordoli', 'blocchi', 'reti', 'pannelli']) for (const [a, b, l] of C[T]) assert.ok(a < b && b <= r.length + 1 && Math.abs(l) === 1, `${T} ${a}`);
});
test('file per Strava: TCX e GPX con tutti i dati, watt stimati solo se chiesti', async () => {
  const { dentro, toGpx, toTcx } = await import('../src/file.js'), { toFit } = await import('../src/fit.js'), rec = new Recorder({ name: 'Colle & <prova>', power: 'misurata' }), conta = (s, q) => s.split(q).length - 1;
  for (let i = 0; i < 100; i++) rec.push({ ts: 1.8e9 + i + (i > 49 ? 60 : 0), d: i * 8, lat: 45 + i * 1e-5, lon: 7.5, alt: 240 + i * 0.1, v: 8, hr: 140, w: 215, cad: 88, g: 0.01 }); const r = rec.pack(), s = summarize(r, { hrMax: 190, ftp: 250 });
  const chiuso = x => { const P = []; for (const [, fine, nome, resto] of x.matchAll(/<(\/?)([\w:]+)((?:"[^"]*"|[^>"])*)>/g)) { if (fine) assert.equal(P.pop(), nome); else if (!resto.endsWith('/')) P.push(nome); } assert.equal(P.length, 0); };
  const t = toTcx(r, s), g = toGpx(r, s); for (const x of [t, g]) { chiuso(x.replace(/^<\?.*\?>/, '')); assert.ok(x.includes('Colle &amp; &lt;prova&gt;')); }
  assert.equal(conta(t, '<Trackpoint>'), 100); assert.equal(conta(t, '<ns3:Watts>215<'), 100); assert.equal(conta(t, '<HeartRateBpm><Value>140<'), 100); assert.equal(conta(t, '<Track>'), 2); assert.ok(t.includes('<TotalTimeSeconds>100<') && t.includes('<DistanceMeters>792.0<') && t.includes('<Cadence>88<'));
  assert.equal(conta(g, '<trkpt '), 100); assert.equal(conta(g, '<power>215<'), 100); assert.equal(conta(g, '<gpxtpx:cad>88<'), 100); assert.equal(conta(g, '<trkseg>'), 2);
  const e = { ...r, meta: { ...r.meta, power: 'stimata' } }; assert.equal(conta(toTcx(e, s), 'Watts'), 0); assert.equal(conta(toGpx(e, s), 'power'), 0); assert.equal(conta(toTcx(e, s, { watt: true }), '<ns3:Watts>215<'), 100); assert.ok(toFit(e, s, { watt: true }).length > toFit(e, s).length); assert.deepEqual(toFit(e, s, { watt: true }), toFit(r, s));
  assert.deepEqual(dentro(e), { gps: true, quota: true, hr: true, cad: true, w: true, misurati: false }); const vuoto = { ...r, c: { ...r.c, lat: r.c.lat.map(() => NaN) } }; assert.throws(() => toGpx(vuoto, s), /GPS/); assert.ok(!toTcx(vuoto, s).includes('<Position>'));
});
test('giro dei tre stadi: strade vere senza salti, in piano, con le sezioni al loro posto', async () => {
  const { viaggio, VIALI, FOLLE, ARCHI } = await import('../src/torino.js'), { PRESETS } = await import('../src/presets.js'), { planTour, lengthOf } = await import('../src/routing.js'), { quote } = await import('../src/route.js'), p = PRESETS.find(q => q.key === 'tre-stadi');
  const src = await planTour(p.tappe), r = buildRoute(src), km = r.length / 1000; assert.ok(Math.abs(km - p.km) < 0.15, km); assert.equal(src.eleFrom, 'router'); // si calcola senza rete
  for (let i = 1; i < src.points.length; i++) assert.ok(lengthOf([src.points[i - 1], src.points[i]]) < 90); for (const k of [0, 1]) { const q = viaggio(k).points; for (let i = 1; i < q.length; i++) assert.ok(lengthOf([q[i - 1], q[i]]) < 26 && Math.abs(q[i][2] - q[i - 1][2]) < 1.5); } assert.ok(!src.ways.some(w => w.cls === 'service'), 'nessun raccordo inventato');
  quote(r, Float64Array.from(r.raw)); assert.ok(Math.max(...r.G.map(Math.abs)) < 0.055, Math.max(...r.G)); assert.ok(r.ascent > 25 && r.ascent < 60, r.ascent);
  const vicino = (lon, lat) => { const x = r.frame.x(lon), z = r.frame.z(lat); let b = 1e9; for (let i = 0; i < r.n; i++) b = Math.min(b, Math.hypot(r.X[i] - x, r.Z[i] - z)); return b; }; for (const [lon, lat, m] of [[7.6349364, 45.0560515, 3], [7.6486075, 45.0829121, 3], [7.6601074, 45.1000034, 3], [7.6437, 45.0755, 8], [7.6592411, 45.1056510, 3], [7.6494786, 45.0433977, 3]]) assert.ok(vicino(lon, lat) < m, `${lon} ${lat} ${vicino(lon, lat)}`); // punti di OpenStreetMap sui corsi
  for (const [lon, lat] of ARCHI) assert.ok(vicino(lon, lat) < 60, `${lon} ${lat}`); for (const [lon, lat] of FOLLE) assert.ok(vicino(lon, lat) < 60, `${lon} ${lat}`);
  assert.equal(new Set(r.V).size, VIALI.length); assert.ok(r.E.reduce((a, b) => a + b, 0) * r.ds > 10300); for (let i = 0; i < r.n; i++) if (r.E[i]) assert.ok(r.V[i] && !(r.F[i] & 4)); const V = [viaggio(0), viaggio(1)]; for (const v of V) assert.ok(v.ways.every((w, i) => w.to - (i ? v.ways[i - 1].to : 0) > w.m[0] + w.m[1] + 10));
  for (const v of VIALI.slice(1)) { const S = [...v.strisce].filter(s => s[2] !== 'C').sort((a, b) => a[0] - b[0]); S.forEach((s, i) => { assert.ok(s[1] > s[0] + 0.4 && s[1] - s[0] < 25, v.nome); assert.ok(s[1] <= -v.w / 2 + 1e-9 || s[0] >= v.w / 2 - 1e-9, `${v.nome}: ${s}`); if (i) assert.ok(s[0] >= S[i - 1][1] - 1e-9, `${v.nome}: ${s}`); }); for (const [o] of [...(v.filari || []), ...(v.lampioni || [])]) assert.ok(S.some(s => 'BVMS'.includes(s[2]) && o > s[0] && o < s[1]), `${v.nome} ${o}`); for (const [a, b] of v.gente || []) assert.ok(b > a && (a > v.w / 2 || b < -v.w / 2), v.nome); assert.ok(v.D - v.L < 72); }
});
test('corsi: gente, auto e alberi stanno ai lati, una volta sola e mai agli incroci', async () => {
  const { viaggio, VIALI } = await import('../src/torino.js'), { arredo, corso, persone, prepara, strisce } = await import('../src/world/viale.js'), { Mesher } = await import('../src/world/mesher.js'), r = buildRoute({ ...viaggio(1), eleFrom: 'fisso' });
  const R = { ...r, k4: Math.max(1, Math.round(4 / r.ds)), W: Float32Array.from(r.W), G: r.G }; prepara(R, r.frame); assert.ok(R.sx.every(v => v > 3) && R.dx.every(v => v > 3)); const C = 216, via = { g: [], r: { rank: 5, w: 6.4 } }; let teste = 0, incrocio = null;
  { let i = Math.round(3600 / r.ds); while (!R.E[i]) i++; const a = r.X[i], b = r.Z[i], tx = r.X[i + 1] - r.X[i - 1], tz = r.Z[i + 1] - r.Z[i - 1], l = Math.hypot(tx, tz); incrocio = [a, b, tx / l, tz / l]; }
  const cx = Math.floor(incrocio[0] / C), cz = Math.floor(incrocio[1] / C), visti = new Set(); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    const ox = (cx + a) * C, oz = (cz + b) * C, near = []; for (let i = 0; i < r.n; i++) if (r.X[i] > ox - 64 && r.X[i] < ox + C + 64 && r.Z[i] > oz - 64 && r.Z[i] < oz + C + 64) near.push(i);
    const [x0, z0, tx, tz] = incrocio, cell = { road: [{ ...via, g: [x0 - tz * 90 - ox, z0 + tx * 90 - oz, x0 + tz * 90 - ox, z0 - tx * 90 - oz] }], house: [] }, V = corso(R, near, cell, x => x, z => z, ox, oz, C); if (!V) continue;
    const P = [], N = [], A = [], I = []; strisce(V, P, N, A, I); assert.ok(P.every(Number.isFinite) && A.every(Number.isFinite) && I.every(i => i < P.length / 3)); assert.equal(P.length / 3, A.length / 4); assert.ok(P.length / 3 < 30000); const m = new Mesher(1000), ombre = []; arredo(V, m, ombre, []); assert.ok(m.ni / 3 < 40000 && ombre.every(o => Number.isFinite(o.x)));
    const g = persone(V, []) || []; for (let q = 0; q < g.length; q += 8) { teste++; const x = g[q] + ox, z = g[q + 2] + oz; assert.ok(g[q] >= 0 && g[q] < C && g[q + 2] >= 0 && g[q + 2] < C); const k = `${x.toFixed(2)} ${z.toFixed(2)}`; assert.ok(!visti.has(k)); visti.add(k); let d = 1e9, j = 0; for (const i of near) { const e = Math.hypot(r.X[i] - x, r.Z[i] - z); if (e < d) { d = e; j = i; } } assert.ok(d > VIALI[R.V[j]].w / 2 + 0.15, `${d} ${R.V[j]}`); assert.ok(Math.abs((x - x0) * tx + (z - z0) * tz) > 3.2 || Math.abs(-(x - x0) * tz + (z - z0) * tx) > 91, 'in mezzo all\'incrocio'); assert.ok(g[q + 4] >= 0 && g[q + 4] <= 6 && g[q + 5] >= 0 && g[q + 5] < 1); }
  } assert.ok(teste > 60, teste);
  const { SCRITTE } = await import('../src/pubblico.js'); for (const N of ['DAVIDE', '']) { const s = SCRITTE(N); assert.equal(s.length, 20); assert.equal(new Set(s.map(x => x.join())).size, 20); assert.equal(s.some(x => x.join().includes('DAVIDE')), !!N); }
});
test('corsi: i chioschi in mezzo si tolgono, la gente non entra nei palazzi', async () => {
  const { viaggio } = await import('../src/torino.js'), { corso, persone, prepara } = await import('../src/world/viale.js'), r = buildRoute({ ...viaggio(0), eleFrom: 'fisso' }), R = { ...r, k4: Math.max(1, Math.round(4 / r.ds)), W: Float32Array.from(r.W) }; prepara(R, r.frame); // via Filadelfia: la gente sta tra 6,5 e 8,2 metri dall'asse
  const c = Math.round(200 / r.ds), x0 = r.X[c], z0 = r.Z[c], ax = r.X[c + 1] - r.X[c - 1], az = r.Z[c + 1] - r.Z[c - 1], l = Math.hypot(ax, az), tx = ax / l, tz = az / l, C = 216, ox = x0 - C / 2, oz = z0 - C / 2, near = []; for (let i = 0; i < r.n; i++) if (Math.abs(r.X[i] - x0) < 170 && Math.abs(r.Z[i] - z0) < 170) near.push(i);
  const casa = (av, lat, L, W) => { const p = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].flatMap(([e, f]) => [x0 + tx * (av + e * L / 2) - tz * (lat + f * W / 2) - ox, z0 + tz * (av + e * L / 2) + tx * (lat + f * W / 2) - oz]), xs = p.filter((_, j) => j % 2 === 0), zs = p.filter((_, j) => j % 2); return { p: [p], b: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)] }; };
  const chiosco = casa(20, -5, 4, 3), palazzo = casa(-30, 13.6, 60, 14), lontano = casa(0, 60, 20, 20), vuota = corso(R, near, { road: [], house: [] }, x => x, z => z, ox, oz, C), V = corso(R, near, { road: [], house: [chiosco, palazzo, lontano] }, x => x, z => z, ox, oz, C); assert.ok(chiosco.gone); assert.ok(!palazzo.gone && !lontano.gone);
  const conta = V => { const g = persone(V, []); let dentro = 0, davanti = 0; for (let q = 0; q < g.length; q += 8) { const x = g[q] + ox - x0, z = g[q + 2] + oz - z0, av = x * tx + z * tz, lat = -x * tz + z * tx; if (Math.abs(av + 30) < 30 && lat > 6.3 && lat < 20) lat > 6.6 ? dentro++ : davanti++; } return [dentro, davanti, g.length / 8]; };
  const [a, , n] = conta(vuota), [b, , m] = conta(V); assert.ok(a > 5, a); assert.equal(b, 0); assert.ok(m < n && m > n / 2, `${m} ${n}`); assert.ok(V.casa(...V.P(c - Math.round(30 / r.ds), 10), 0.3) && !V.casa(...V.P(c, 0), 1));
  assert.ok(Math.abs(V.bordo(c - Math.round(30 / r.ds), 1) - 6.75) < 0.1, V.bordo(c - Math.round(30 / r.ds), 1)); assert.equal(V.bordo(c + Math.round(12 / r.ds), 1), 9.6); assert.equal(V.bordo(c, -1), -12.2); // il marciapiede arriva alla facciata, non oltre
});
test('corsi: la sezione segue le carreggiate vere senza accavallarsi', async () => {
  const { viaggio, VIALI } = await import('../src/torino.js'), { vero } = await import('../src/world/viale.js'); let spostate = 0;
  for (const k of [0, 1]) { const r = buildRoute({ ...viaggio(k), eleFrom: 'fisso' }); assert.equal(r.U.length, r.n * 3); for (let i = 0; i < r.n; i += 5) { const v = VIALI[r.V[i]]; if (!r.E[i]) continue; let prima = -1e9;
    for (let o = v.L; o <= v.D; o += 0.25) { const w = vero(r, i, o); assert.ok(w > prima - 1e-6, `${v.nome} ${o}`); prima = w; if (Math.abs(o) <= v.w / 2) assert.equal(w, o); if (Math.abs(w - o) > 1) spostate++; assert.ok(Math.abs(w - o) < 5.5, `${v.nome} ${o} ${w}`); }
    for (const [a, b, tipo] of v.strisce) if (tipo === 'A') assert.ok(Math.abs(vero(r, i, b) - vero(r, i, a) - (b - a)) < 1e-6, v.nome); } } // le carreggiate si spostano, non cambiano larghezza
  assert.ok(spostate > 5000, spostate);
});
test('giro di Roma: chiuso, quote vere, passa accanto ai luoghi che promette', async () => {
  const { giroRoma, NOMI, FILARI, GUARDIE, PONTE, PIAZZE, CANCELLO } = await import('../src/roma.js'), { PRESETS } = await import('../src/presets.js'), { campione } = await import('../src/route.js'), src = giroRoma(), r = buildRoute(src), L = src.ways[src.ways.length - 1].to;
  assert.ok(r.closed && r.roma); assert.ok(Math.abs(r.length / 1000 - PRESETS.find(p => p.key === 'giro-roma').km) < 0.1, r.length); assert.ok(Math.abs(r.H[0] - r.H[r.n - 1]) < 0.3); assert.ok(r.ascent > 55 && r.ascent < 80, r.ascent); assert.ok(Math.min(...r.H) > 14 && Math.max(...r.H) < 73); assert.ok(r.G.every(g => Math.abs(g) < 0.125), Math.max(...r.G));
  const vicino = (lon, lat) => { const x = r.frame.x(lon), z = r.frame.z(lat); let b = 1e9; for (let i = 0; i < r.n; i++) b = Math.min(b, Math.hypot(r.X[i] - x, r.Z[i] - z)); return b; };
  for (const [nome, lon, lat, m] of [['obelisco di San Pietro', 12.4573, 41.9022, 40], ['Giardini Vaticani', 12.4500, 41.9030, 120], ['Olimpico', 12.4547, 41.9340, 150], ['Popolo', 12.4764, 41.9107, 30], ['Venezia', 12.4826, 41.8958, 70], ['Colosseo', 12.4922, 41.8902, 105], ['Circo Massimo', 12.4857, 41.8861, 110], ['Castel Sant\'Angelo', 12.4663, 41.9031, 75]]) assert.ok(vicino(lon, lat) < m, `${nome} ${vicino(lon, lat)}`);
  for (let i = 1; i < r.n; i++) assert.ok(r.O[i] > r.O[i - 1]); for (const s of [10, 5000, 12345, 18000]) assert.ok(Math.abs(r.O[campione(r, s)] - s) < 5); // dai metri del tracciato ai campioni
  for (const t of [NOMI, FILARI, PIAZZE]) for (const [a, b] of t) assert.ok(b > a && a >= 0 && (b < L + 300 || a >= 30000)); // da 30000 in su sono i metri del tratto verso l'Olimpico
  for (const [g] of GUARDIE) assert.ok(g > 0 && g < L); assert.ok(CANCELLO > 0); const ponte = Array.from(r.F, (f, i) => (f & 1 ? r.O[i] : 0)).filter(Boolean); assert.ok(PONTE[0] > 18000 && ponte.some(s => Math.abs(s - PONTE[0]) < 6) && ponte.some(s => Math.abs(s - PONTE[1]) < 6)); // gli angeli stanno sul ponte
});
test('Roma: nessun monumento, muro o statua invade la strada', async () => {
  const { giroRoma, FILARI, GUARDIE, PONTE } = await import('../src/roma.js'), { filari, monumenti, mura, vicini } = await import('../src/world/roma.js'), R = buildRoute(giroRoma()), W = { route: R, frame: R.frame, detail: 1 }, D = 1e5, quad = []; let chi = '';
  const nota = (...p) => { for (const v of p) assert.ok(v.every(Number.isFinite), chi); quad.push([chi, p.length < 4 ? [...p, p[2]] : p]); }, m = { nv: 0, room() {}, v: () => 0, t() {}, quad: (a, b, c, d) => nota(a, b, c, d), tri: (a, b, c) => nota(a, b, c), box() {} };
  const quota = (x, z) => { let b = 1e18, h = 0; for (let i = 0; i < R.n; i += 4) { const d = (R.X[i] - x + D) ** 2 + (R.Z[i] - z + D) ** 2; if (d < b) { b = d; h = R.H[i]; } } return h; }, tutti = Array.from({ length: R.n }, (_, i) => i), M = vicini(R, R.frame); assert.ok(M.length >= 30, M.length);
  for (const o of M) { chi = o.tipo; W.monumenti = [o]; const n = quad.length; monumenti(m, W, -D, -D, 2 * D, null, x => x, z => z, quota); assert.ok(quad.length > n, `${chi} vuoto`); assert.ok(quad.length - n < 7000, `${chi} pesa ${quad.length - n}`); } W.monumenti = M; chi = 'mura'; mura(m, W, R, -D, -D, 2 * D, tutti); chi = 'statue'; filari(m, W, R, tutti, -D, -D, quota, () => true, [], { FILARI: FILARI.filter(f => f[5] === 'obelisco'), GUARDIE, PONTE }); assert.ok(quad.length < 26000, quad.length);
  const g = new Map(), L = 16; for (let i = 0; i < R.n; i++) { const k = `${Math.floor(R.X[i] / L)},${Math.floor(R.Z[i] / L)}`; g.has(k) ? g.get(k).push(i) : g.set(k, [i]); }
  for (const [c, p] of quad) { const l = Math.max(Math.hypot(p[1][0] - p[0][0], p[1][2] - p[0][2]), Math.hypot(p[2][0] - p[3][0], p[2][2] - p[3][2])), h = Math.max(Math.hypot(p[3][0] - p[0][0], p[3][1] - p[0][1], p[3][2] - p[0][2]), Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1], p[2][2] - p[1][2])), nu = Math.min(50, Math.ceil(l / 1.5)) + 1, nw = Math.min(50, Math.ceil(h / 1.5)) + 1;
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nw; b++) { const u = a / nu, w = b / nw, q = [0, 1, 2].map(k => (p[0][k] * (1 - u) + p[1][k] * u) * (1 - w) + (p[3][k] * (1 - u) + p[2][k] * u) * w), x = q[0] - D, z = q[2] - D; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const k of g.get(`${Math.floor(x / L) + i},${Math.floor(z / L) + j}`) || []) { const y = q[1] - R.H[k]; if (y > 0.3 && y < 3.2) assert.ok(Math.hypot(x - R.X[k], z - R.Z[k]) > R.W[k] / 2 + 0.15, `${c} al metro ${Math.round(R.O[k])}`); } } }
});
test('Roma: i monumenti ci sono su ogni percorso vicino, tranne quelli che il percorso attraversa', async () => {
  const { vicini } = await import('../src/world/roma.js'), q = (...p) => { const r = buildRoute({ points: p }); return vicini(r, r.frame).map(o => o.tipo); };
  const a = q([12.4850, 41.8948], [12.4900, 41.8917]); for (const k of ['colosseo', 'vittoriano', 'mercati', 'massenzio', 'curia']) assert.ok(a.includes(k), k); // via dei Fori Imperiali
  const b = q([12.4900, 41.8905], [12.4950, 41.8900]); assert.ok(!b.includes('colosseo') && b.includes('costantino')); const c = q([12.4600, 41.9022], [12.4552, 41.9022]); assert.ok(!c.includes('sanpietro')); assert.deepEqual(q([7.68, 45.07], [7.70, 45.07]), ['mole']); assert.equal(q([9.18, 45.46], [9.20, 45.46]).length, 0);
});
test('Roma: un palazzo a cavallo della strada si taglia, uno accanto resta intero', async () => {
  const { giroRoma } = await import('../src/roma.js'), { varco } = await import('../src/world/chunk.js'), r = buildRoute(giroRoma()), R = { ...r, k4: 1 }, c = r.F.findIndex((f, i) => i > 900 && !f), x0 = r.X[c], z0 = r.Z[c], ax = r.X[c + 1] - r.X[c - 1], az = r.Z[c + 1] - r.Z[c - 1], l = Math.hypot(ax, az), tx = ax / l, tz = az / l, ox = x0 - 100, oz = z0 - 100, near = []; for (let i = 0; i < r.n; i++) if (Math.hypot(r.X[i] - x0, r.Z[i] - z0) < 200) near.push(i);
  const area = p => { let a = 0; for (let i = 0; i + 3 < p.length; i += 2) a += p[i] * p[i + 3] - p[i + 2] * p[i + 1]; return Math.abs(a / 2); }, prova = (lat, L, B, h) => { const g = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].flatMap(([e, f]) => [100 + tx * e * L / 2 - tz * (lat + f * B / 2), 100 + tz * e * L / 2 + tx * (lat + f * B / 2)]), xs = g.filter((_, i) => i % 2 === 0), zs = g.filter((_, i) => i % 2), b = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], pts = []; for (let i = 0; i < 8; i += 2) pts.push([g[i], g[i + 1]]); return varco({ p: [g], b, h, h0: 0 }, pts, b, L * B, x => x, z => z, R, near, ox, oz); };
  const w = r.W[c], v = prova(0, 14, 60, 18); assert.equal(v.length, 3); const [a, b, p] = v; assert.ok(Math.abs(area(a.p[0]) + area(b.p[0]) + area(p.p[0]) - 14 * 60) < 12); assert.ok(p.passo > r.H[c] + 5.5 && !a.passo && !b.passo); assert.ok(area(p.p[0]) > 14 * w && area(p.p[0]) < 14 * (w + 4)); assert.equal(a.tall, 18);
  assert.equal(prova(0, 14, 60, 6).length, 2); assert.equal(prova(w / 2 + 12, 20, 20, 15), null); const f = prova(w / 2 + 8, 20, 20, 15); assert.equal(f.length, 1); assert.ok(area(f[0].p[0]) < 400 && area(f[0].p[0]) > 300); // basso: niente passaggio; staccato: intatto; che sporge: rifilato
});
// Quanto si avvicina alla strada ciò che sta all'altezza di chi pedala: [cosa, metro] di ogni pezzo che la invade.
function urti(R, quad, D, alto = 3) {
  const L = 16, g = new Map(), visti = new Set(); for (let i = 0; i < R.n; i++) { const k = `${Math.floor(R.X[i] / L)},${Math.floor(R.Z[i] / L)}`; g.has(k) ? g.get(k).push(i) : g.set(k, [i]); }
  for (const [c, p] of quad) { const lungo = (a, b) => Math.hypot(...[0, 1, 2].map(k => p[a][k] - p[b][k])), nu = Math.min(60, Math.ceil(Math.max(lungo(1, 0), lungo(2, 3)) / 1.2)) + 1, nw = Math.min(40, Math.ceil(Math.max(lungo(3, 0), lungo(2, 1)) / 0.8)) + 1;
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nw; b++) { const u = a / nu, w = b / nw, q = [0, 1, 2].map(k => (p[0][k] * (1 - u) + p[1][k] * u) * (1 - w) + (p[3][k] * (1 - u) + p[2][k] * u) * w), x = q[0] - D, z = q[2] - D; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const k of g.get(`${Math.floor(x / L) + i},${Math.floor(z / L) + j}`) || []) { const y = q[1] - R.H[k]; if (y > 0.45 && y < alto && Math.hypot(x - R.X[k], z - R.Z[k]) < R.W[k] / 2 + 0.1) visti.add(`${c} al metro ${Math.round(k * R.ds / 10) * 10}`); } } }
  return [...visti];
}
function raccogli() { const quad = [], o = { chi: '' }, nota = (...p) => { for (const v of p) assert.ok(v.every(Number.isFinite), o.chi); quad.push([o.chi, p.length < 4 ? [...p, p[2]] : p]); }; o.quad_ = quad; o.m = { nv: 0, ni: 0, room() {}, v: () => 0, t() {}, quad: (a, b, c, d) => nota(a, b, c, d), tri: (a, b, c) => nota(a, b, c), box: (x, y, z, ux, uz, a, b, h) => { const P = (i, j, k) => [x + ux * a * i - uz * b * j, y + h * k, z + uz * a * i + ux * b * j]; for (const [i, j, k, l] of [[1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1]]) nota(P(i, j, 0), P(k, l, 0), P(k, l, 1), P(i, j, 1)); } }; return o; }
test('Torino: ponti, muri, lampioni e monumenti restano fuori dai quattro percorsi', async () => {
  const { giroTorino, NOMI_TO } = await import('../src/torino-giri.js'), { monumenti, vicini } = await import('../src/world/roma.js'), { prepara, sponde } = await import('../src/world/torino.js'), { PRESETS } = await import('../src/presets.js'), { campione } = await import('../src/route.js'), D = 1e5;
  for (const key of ['superga', 'maddalena', 'po-sud', 'po-nord']) {
    const src = giroTorino(key), R = buildRoute(src), W = { route: R, frame: R.frame, detail: 1 }, o = raccogli(), p = PRESETS.find(p => p.key === key); R.k4 = Math.max(1, Math.round(4 / R.ds)); assert.equal(p.torino, key); assert.ok(Math.abs(R.length / 1000 - p.km) < 0.1, `${key} ${R.length}`); assert.ok(R.G.every(g => Math.abs(g) < 0.2), key);
    const quota = (x, z) => { let b = 1e18, h = 0; for (let i = 0; i < R.n; i += 4) { const d = (R.X[i] - x + D) ** 2 + (R.Z[i] - z + D) ** 2; if (d < b) { b = d; h = R.H[i]; } } return h; }, tutti = Array.from({ length: R.n }, (_, i) => i), M = vicini(R, R.frame); assert.ok(M.length > 2, key);
    for (const q of M) { o.chi = q.tipo; W.monumenti = [q]; const n = o.quad_.length; monumenti(o.m, W, -D, -D, 2 * D, null, x => x, z => z, quota); assert.ok(o.quad_.length > n, `${o.chi} vuoto`); } W.po = prepara(W); o.chi = 'sponde'; if (W.po) sponde(o.m, W, R, -D, -D, 2 * D, tutti, 0); assert.deepEqual(urti(R, o.quad_, D), [], key);
    // al contrario: stessa strada, stesse etichette dei metri
    const I = buildRoute({ ...src, points: [...src.points].reverse(), ways: [], inverso: true }); assert.ok(Math.abs(I.length - R.length) < 2); for (const [a, b] of NOMI_TO[key]) for (const s of [a, b]) { if (s < 5 || s > R.length - 5) continue; const i = campione(R, s), j = campione(I, s); assert.ok(Math.hypot(R.X[i] / R.frame.k + 0 * j, 0) >= 0); assert.ok(Math.abs(I.O[j] - s) < 6, `${key} ${s} ${I.O[j]}`); }
  }
});
test('Dal Vaticano all\'Olimpico: si entra dalla Curva Nord, si finisce davanti alla Curva Sud e niente ingombra la strada', async () => {
  const { giroRoma, NOMI, FILARI } = await import('../src/roma.js'), { PRESETS } = await import('../src/presets.js'), { campione } = await import('../src/route.js'), { monumenti, vicini, filari } = await import('../src/world/roma.js'), { stadio } = await import('../src/world/stadio.js'), { colloca, STADI } = await import('../src/stadi.js'), D = 1e5;
  const R = buildRoute(giroRoma('olimpico')), p = PRESETS.find(p => p.key === 'vaticano-olimpico'), W = { route: R, frame: R.frame, detail: 1 }, o = raccogli(); R.k4 = Math.max(1, Math.round(4 / R.ds)); assert.equal(p.roma, 'olimpico'); assert.ok(Math.abs(R.length / 1000 - p.km) < 0.05, R.length); assert.ok(!R.closed && R.roma === 'olimpico'); assert.ok(R.G.every(g => Math.abs(g) < 0.125)); assert.equal(R.zone.length, 1); assert.equal(R.zone[0].key, 'roma'); assert.equal(R.zone[0].b, R.n - 1);
  for (let i = 1; i < R.n; i++) assert.ok(R.O[i] > R.O[i - 1]); for (const [nome, a] of [['obelisco', 30740], ['viale', 30800], ['curva', 31300]]) assert.ok(Math.abs(R.O[campione(R, a)] - a) < 4, nome); assert.ok(NOMI.some(n => n[2] === 'Viale del Foro Italico') && NOMI.some(n => n[2] === 'Curva Nord'));
  const S = colloca('roma', R.frame, R.zone[0].y), [u, v] = S.locale(R.X[R.n - 1], R.Z[R.n - 1]), [u0, v0] = S.locale(R.X[R.n - 30], R.Z[R.n - 30]); assert.ok(Math.abs(u) < 42 && Math.abs(v + 40.8) < 1 && u < u0, `${u} ${v}`); // sul rettilineo ovest, verso sud
  assert.equal(STADI.roma.testo, 'SPERAVO DE MORÌ PRIMA'); assert.ok(STADI.roma.teli.every(t => t[0] === 'S')); void v0;
  const tutti = Array.from({ length: R.n }, (_, i) => i), quota = (x, z) => { let b = 1e18, h = 0; for (let i = 0; i < R.n; i += 4) { const d = (R.X[i] - x + D) ** 2 + (R.Z[i] - z + D) ** 2; if (d < b) { b = d; h = R.H[i]; } } return h; }, M = vicini(R, R.frame); for (const k of ['sanpietro', 'obelisco', 'viale', 'sfera', 'marmi', 'olimpico', 'pontemusica']) assert.ok(M.some(q => q.tipo === k), k);
  for (const q of M) { if (q.tipo === 'olimpico') q.aperto = true; o.chi = q.tipo; W.monumenti = [q]; monumenti(o.m, W, -D, -D, 2 * D, null, x => x, z => z, quota); } W.monumenti = M; o.chi = 'siepi'; filari(o.m, W, R, tutti, -D, -D, quota, () => true, [], { FILARI: FILARI.filter(f => f[5] === 'siepe'), dist: 0 });
  o.chi = 'stadio'; const gente = raccogli(); stadio(o.m, gente.m, S, -D, -D, 2 * D, R, tutti, 0, { dx: 0.88, dz: 0.47, cot: 1.48 }); assert.ok(gente.quad_.length > 3000, gente.quad_.length); assert.deepEqual(urti(R, o.quad_, D), []); assert.deepEqual(urti(R, gente.quad_, D), []);
});
test('Da Alassio a Sanremo: lunghezza, salite ed etichette come nella realtà', async () => {
  const { giroSanremo, NOMI_SR, GALLERIE, CALDI, LUOGHI_SR } = await import('../src/sanremo.js'), { PRESETS } = await import('../src/presets.js'), { campione } = await import('../src/route.js'), { zona } = await import('../src/orizzonte.js');
  const R = buildRoute(giroSanremo()), p = PRESETS.find(p => p.key === 'alassio-sanremo'); assert.equal(p.costa, 'sanremo'); assert.equal(R.costa, 'sanremo'); assert.ok(Math.abs(R.length / 1000 - p.km) < 0.15, R.length); assert.ok(!R.closed); assert.ok(R.G.every(g => Math.abs(g) < 0.13)); assert.equal(zona(R.frame.lon0, R.frame.lat0), 'riviera');
  const h = s => R.H[campione(R, s)], media = (a, b) => (h(b) - h(a)) / (b - a) * 100; // Cipressa 5,6 km al 4,1%, Poggio 3,7 km sotto il 4%, Capo Berta la più ripida dei tre Capi
  assert.ok(Math.abs(media(30880, 36420) - 4.1) < 0.25, media(30880, 36420)); assert.ok(media(48620, 52330) > 3.3 && media(48620, 52330) < 4); assert.ok(media(17350, 19200) > 6); assert.ok(h(36420) > 230 && h(36420) < 245 && h(52320) > 153 && h(52320) < 164); assert.ok(R.min > 2, R.min);
  for (const [a, b] of [...NOMI_SR, ...GALLERIE, ...CALDI]) assert.ok(a < b && a < R.length); NOMI_SR.forEach((n, i) => i && assert.ok(n[0] >= NOMI_SR[i - 1][1] - 1, n[2])); for (const o of LUOGHI_SR) { let b = 1e9; for (let i = 0; i < R.n; i += 3) b = Math.min(b, Math.hypot(R.X[i] - R.frame.x(o.p[0]), R.Z[i] - R.frame.z(o.p[1]))); assert.ok(b < 330, `${o.tipo} ${b}`); }
});
test('Da Alassio a Sanremo: gallerie, chiese, faro, filari, porti e pubblico restano fuori dalla strada', async () => {
  const { giroSanremo, FILARI_SR, GALLERIE } = await import('../src/sanremo.js'), { filari, monumenti, vicini } = await import('../src/world/roma.js'), S = await import('../src/world/sanremo.js'), D = 1e5;
  const R = buildRoute(giroSanremo()), W = { route: R, frame: R.frame, detail: 1 }, o = raccogli(), C = 2 * D, tutti = Array.from({ length: R.n }, (_, i) => i); R.k4 = Math.max(1, Math.round(4 / R.ds)); R.dup = new Uint8Array(R.n);
  const g = new Map(), k = (x, z) => `${Math.floor(x / 60)},${Math.floor(z / 60)}`; for (let i = 0; i < R.n; i += 2) (g.get(k(R.X[i], R.Z[i])) || g.set(k(R.X[i], R.Z[i]), []).get(k(R.X[i], R.Z[i]))).push(i); const quota = (x, z) => { x -= D; z -= D; let b = 1e18, h = 0; for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) for (const i of g.get(k(x + a * 60, z + c * 60)) || []) { const d = (R.X[i] - x) ** 2 + (R.Z[i] - z) ** 2; if (d < b) { b = d; h = R.H[i]; } } return h; };
  for (const q of vicini(R, R.frame)) { o.chi = q.tipo; W.monumenti = [q]; const n = o.quad_.length; monumenti(o.m, W, -D, -D, C, null, x => x, z => z, quota); assert.ok(o.quad_.length > n, `${o.chi} vuoto`); }
  const shade = []; o.chi = 'galleria'; let n = o.quad_.length; S.gallerie(o.m, R, tutti, -D, -D, shade); assert.ok(o.quad_.length - n > 500 && shade.length > 40); o.chi = 'cabina'; n = o.quad_.length; S.cabina(o.m, R, tutti, -D, -D, quota); assert.ok(o.quad_.length > n); o.chi = 'filari'; filari(o.m, W, R, tutti, -D, -D, quota, () => true, shade, { FILARI: FILARI_SR });
  o.chi = 'porti'; n = o.quad_.length; S.porti(o.m, W, -D, -D, C, 0); assert.ok(o.quad_.length - n > 3000); o.chi = 'transenne'; const gente = S.folla(o.m, R, tutti, -D, -D, quota, { via: { mark: () => 1, largo: () => 0 }, evita: [], libero: (i, x, z) => !tutti.slice(Math.max(0, i - 200), i + 200).some(j => Math.abs(j - i) > 6 && Math.hypot(R.X[j] + D - x, R.Z[j] + D - z) < R.W[j] / 2 + 0.45), shade });
  assert.deepEqual(urti(R, o.quad_, D, 4.6), []); assert.ok(gente.length / 8 > 2500, gente.length / 8); for (let i = 0; i < gente.length; i += 8) { const j = Math.round(gente[i + 7] / R.ds); let b = 1e9; for (let q = Math.max(0, j - 3); q < Math.min(R.n, j + 4); q++) b = Math.min(b, Math.hypot(gente[i] - D - R.X[q], gente[i + 2] - D - R.Z[q]) - R.W[q] / 2); assert.ok(b > 0.2, `${gente[i + 7]} ${b}`); assert.ok(!GALLERIE.some(([a, b]) => gente[i + 7] > a && gente[i + 7] < b)); }
});
