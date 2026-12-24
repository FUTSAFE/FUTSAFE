/* Bluetooth: collegamento, errori a metà, sensore che sparisce e torna, flusso che si ferma. Sensori finti, stesse chiamate di Web Bluetooth. */
const load = require('./load'); let bad = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALLITO ') + m); if (!c) bad++; };
const err = (n, m) => Object.assign(new Error(m), { name: n }), wait = ms => new Promise(r => setTimeout(r, ms)), NUS = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
class Char extends EventTarget {
  constructor(uuid, props, log) { super(); this.uuid = uuid; this.properties = props; this.log = log; }
  async startNotifications() { return this; }
  async writeValueWithoutResponse(d) { this.log.push(d[0]); if (this.dev && !this.dev.gatt.connected) throw err('NetworkError', 'GATT Server is disconnected'); }
  tell(bytes) { const u = Uint8Array.from(bytes); const e = new Event('characteristicvaluechanged'); this.value = new DataView(u.buffer); this.dispatchEvent(e); }
}
/* o.fail: errore nella ricerca dei servizi; o.down: quante volte rifiuta il collegamento */
const sensor = (name, o = {}) => {
  const d = new EventTarget(), log = []; d.name = name; d.id = name; d.log = log; d.o = o; d.links = 0;
  const rx = new Char('6e400002-b5a3-f393-e0a9-e50e24dcca9e', { writeWithoutResponse: true }, log), tx = d.tx = new Char('6e400003-b5a3-f393-e0a9-e50e24dcca9e', { notify: true }, log); rx.dev = d;
  const svc = { uuid: NUS, getCharacteristic: async u => u === rx.uuid ? rx : tx, getCharacteristics: async () => [rx, tx] };
  d.gatt = { connected: false,
    async connect() { if (d.o.down > 0) { d.o.down--; throw err('NetworkError', 'Connection attempt failed.'); } d.links++; this.connected = true; return { getPrimaryService: async () => { if (d.o.fail) throw d.o.fail; return svc; }, getPrimaryServices: async () => { if (d.o.fail) throw d.o.fail; return [svc]; } }; },
    disconnect() { if (!this.connected) return; this.connected = false; setTimeout(() => d.dispatchEvent(new Event('gattserverdisconnected'))); } };
  /* il sensore si spegne o esce dal raggio */
  d.drop = () => { d.gatt.connected = false; d.dispatchEvent(new Event('gattserverdisconnected')); };
  return d;
};
(async () => {
  let next = null; const nav = { bluetooth: { requestDevice: async () => { if (!next) throw err('NotFoundError', 'User cancelled the requestDevice() chooser.'); return next; } } };
  const PL = load(['core.js', 'ble.js'], { navigator: nav }), Q = PL.QDevice;
  const mk = () => { const q = new Q('encoder'); q.log = []; q.addEventListener('state', e => q.log.push(e.detail)); return q; };
  /* 1. lista chiusa senza scegliere: si riconosce, e non si confonde con un errore del sensore che ha lo stesso nome */
  let q = mk(), e = await q.connect().catch(x => x); ok(e.name === 'NotFoundError' && e.picker === true && q.state === 'off', 'lista chiusa senza scegliere');
  /* 2. collegamento riuscito a metà: il sensore va liberato, altrimenti non compare più nella lista */
  const s2 = next = sensor('$ENCODE-2', { fail: err('NotFoundError', 'No Services matching UUID found in Device.') }); e = await q.connect().catch(x => x); await wait(20);
  ok(e instanceof Error && !e.picker, 'servizio mancante: errore, non «lista chiusa»'); ok(!s2.gatt.connected, 'collegamento liberato dopo l’errore'); ok(!q.want && q.state !== 'retry', 'nessun tentativo a vuoto');
  await wait(700); ok(s2.links === 1, 'non si ricollega da solo a un sensore rifiutato');
  s2.o.fail = null; await q.connect(); ok(q.state === 'on' && s2.log.includes(0x30), 'al secondo tentativo funziona, e il flusso parte');
  /* 3. dati */
  let n = 0; q.addEventListener('samples', x => { n += x.detail.length; }); s2.tx.tell([0x33, 0, 10, 0, 5, 0, 20, 0, 246, 255]); ok(n === 2, 'campioni letti'); s2.tx.tell([0x21, 0, 0x86, 1]); ok(q.volts === 3.9, 'batteria letta');
  /* 4. il sensore sparisce: si riprova da soli, anche se le prime volte non risponde */
  s2.log.length = 0; s2.o.down = 1; s2.drop(); await wait(20); ok(q.state === 'retry', 'scollegato: si riprova'); await wait(1900); ok(q.state === 'on' && s2.log.includes(0x30), 'ricollegato, e il flusso riparte');
  /* 5. cade di nuovo mentre si sta ricollegando: non resta appeso */
  s2.drop(); await wait(560); s2.drop(); await wait(2600); ok(q.state === 'on' && s2.gatt.connected, 'doppia caduta: si ricollega');
  /* 6. scollegato a mano: basta, niente tentativi */
  const k = s2.links; await q.disconnect(); await wait(700); ok(q.state === 'off' && s2.links === k && s2.log.includes(0x31), 'scollegato a mano: resta scollegato');
  /* 7. ricollegare un sensore spento: si rinuncia entro il tempo dato */
  s2.gatt.connect = () => new Promise(() => {}); const t0 = Date.now(); e = await q.again(300).catch(x => x); ok(/non risponde/.test(e && e.message) && Date.now() - t0 < 600 && q.state === 'off', 'sensore spento: si rinuncia');
  ok(/Queling/.test(PL.btWhy(err('NotFoundError', 'No Services matching UUID found'))) && /FightTech/.test(PL.btWhy(err('NetworkError', 'GATT Server is disconnected.'))) && PL.btWhy(err('X', 'boh')) === 'boh', 'errori spiegati in italiano');
  /* 8. barre: stessi casi con più ricevitori */
  const M = new PL.MatSet(), b = next = sensor('VBTJUMP-1', { fail: err('NetworkError', 'GATT Server is disconnected.') }); e = await M.connect().catch(x => x); await wait(20); ok(e instanceof Error && !b.gatt.connected && M.state === 'off', 'barre: collegamento liberato dopo l’errore');
  b.o.fail = null; ok(await M.connect() === true && M.state === 'on', 'barre collegate'); let p = null; M.addEventListener('packet', x => { p = x.detail; }); b.tx.tell([0x10, 0x08, 0x02, 0xb7, 0x05]); ok(p && p.u8[0] === 0x10 && p.dev === 'VBTJUMP-1', 'pacchetto del salto con il ricevitore');
  await M.disconnect(); next = null; e = await M.connect().catch(x => x); ok(e.picker === true, 'barre: lista chiusa');
  console.log(bad ? bad + ' TEST FALLITI' : 'TUTTI I TEST SUPERATI'); process.exit(bad ? 1 : 0);
})();
