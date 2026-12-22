"""Fascia Polar H10 virtuale (Google Bumble): frequenza cardiaca con RR, batteria, ECG e accelerometro, con i formati della fascia vera."""
import asyncio, math, struct, time
from bumble.core import AdvertisingData, UUID
from bumble.device import Device, DeviceConfiguration
from bumble.gatt import Characteristic, CharacteristicValue, Service
from bumble.hci import Address

P, A = Characteristic.Properties, Characteristic.Permissions
PMD = 'FB005C80-02E7-F387-1CAD-8ACD2D8DF0C8'


class Strap:
    def __init__(self, source, sink, name='Polar H10 VIRTUALE', address='C4:5E:00:00:00:11', bpm=142):
        self.bpm, self.name, self.beats, self.phase = bpm, name, [], 0.0
        self.sent, self.cmds, self.streams, self.connections, self.skip = 0, [], {}, 0, False
        self.hr = Characteristic(UUID.from_16_bits(0x2A37), P.NOTIFY, A(0), b'')
        self.bat = Characteristic(UUID.from_16_bits(0x2A19), P.READ | P.NOTIFY, A.READABLE, bytes([82]))
        self.cp = Characteristic(UUID(PMD.replace('5C80', '5C81')), P.READ | P.WRITE | P.INDICATE, A.READABLE | A.WRITEABLE,
                                 CharacteristicValue(read=lambda c: bytes([0x0F, 0x05, 0x00]), write=self.command))
        self.data = Characteristic(UUID(PMD.replace('5C80', '5C82')), P.NOTIFY, A(0), b'')
        # stesso annuncio della fascia vera: servizio FC nel pacchetto, nome nella risposta alla ricerca
        self.device = Device.from_config_with_hci(DeviceConfiguration(name=name, address=Address(address), advertising_interval_min=100, advertising_interval_max=100), source, sink)
        self.device.add_services([Service(UUID.from_16_bits(0x180D), [self.hr]), Service(UUID.from_16_bits(0x180F), [self.bat]), Service(UUID(PMD), [self.cp, self.data])])
        self.adv = bytes(AdvertisingData([(AdvertisingData.FLAGS, bytes([6])), (AdvertisingData.COMPLETE_LIST_OF_16_BIT_SERVICE_CLASS_UUIDS, struct.pack('<H', 0x180D))]))
        self.scan = bytes(AdvertisingData([(AdvertisingData.COMPLETE_LOCAL_NAME, name.encode())]))
        self.connection, self.off = None, False
        self.device.on('connection', self.on_connection)

    async def start(self):
        await self.device.power_on()
        await self.advertise()
        self.loop = asyncio.create_task(self.run())

    async def advertise(self):
        await self.device.start_advertising(advertising_data=self.adv, scan_response_data=self.scan, auto_restart=False)

    def on_connection(self, c):
        print('  fascia: collegata', flush=True)
        self.connection = c
        self.connections += 1
        c.on('disconnection', lambda reason: self.on_disconnection(reason))

    def on_disconnection(self, reason):
        print('  fascia: scollegata', reason, flush=True)
        self.connection = None
        for t in self.streams.values(): t.cancel()
        self.streams = {}
        if not self.off: asyncio.create_task(self.advertise())

    async def drop(self, seconds):
        """Fuori portata per qualche secondo."""
        self.off = True
        if self.connection: await self.connection.disconnect()
        elif self.device.is_advertising: await self.device.stop_advertising()
        await asyncio.sleep(seconds)
        self.off = False
        await self.advertise()

    async def run(self):
        """Una notifica al secondo con FC e intervalli RR dei battiti compresi."""
        left, nxt = 0.0, time.monotonic()
        while True:
            nxt += 1
            await asyncio.sleep(max(0, nxt - time.monotonic()))
            rr, left = [], left - 1000
            while left < 0:
                v = 60000 / self.bpm + 12 * math.sin(self.phase); self.phase += 1.1
                rr.append(round(v * 1.024)); left += v
            if self.connection and not self.skip:
                await self.device.notify_subscribers(self.hr, struct.pack('<BB', 0x16, self.bpm) + b''.join(struct.pack('<H', r) for r in rr))
                self.sent += 1

    def command(self, connection, value):
        op, kind = value[0], value[1] if len(value) > 1 else 0
        self.cmds.append(bytes(value).hex(' '))
        r = bytes([0xF0, op, kind, 0, 0])
        if op == 1: r += bytes.fromhex('00018200 01010e00' if kind == 0 else '00041900320064 00c800 01011000 0203020004000800')
        if op == 2:
            if kind in self.streams: r = bytes([0xF0, op, kind, 6, 0])
            else: self.streams[kind] = asyncio.create_task(self.stream(kind, 130 if kind == 0 else struct.unpack('<H', value[4:6])[0]))
        if op == 3 and kind in self.streams: self.streams.pop(kind).cancel()
        asyncio.create_task(self.device.indicate_subscribers(self.cp, r))

    async def stream(self, kind, fs):
        n, k, t0, base = (73 if kind == 0 else 36), 0, time.monotonic(), 800_000_000_000_000_000
        while True:
            rr = 60 / self.bpm
            if kind == 0:
                body = b''
                for j in range(n):
                    ph = ((k + j) / fs + rr / 2) % rr - rr / 2
                    v = round(1100 * math.exp(-ph * ph / 2 / .0105 ** 2) + 200 * math.exp(-((ph - .2) ** 2) / 2 / .035 ** 2))
                    body += v.to_bytes(3, 'little', signed=True)
            else: body = b''.join(struct.pack('<hhh', -980, 40, round(300 * math.sin(2 * math.pi * 2.8 * (k + j) / fs))) for j in range(n))
            k += n
            await asyncio.sleep(max(0, t0 + k / fs - time.monotonic()))
            await self.device.notify_subscribers(self.data, struct.pack('<BQB', kind, base + round(k / fs * 1e9), 0 if kind == 0 else 1) + body)
