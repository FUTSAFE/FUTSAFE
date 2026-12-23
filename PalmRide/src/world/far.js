// Montagne e pianura fino all'orizzonte: una rete radiale attorno al ciclista, più fitta vicino.
import { surfaceTint } from './chunk.js';
import { vnoise, smooth, clamp, hex, mix } from './noise.js';

const GRASS = hex('#8aad5a'), FIELD = [hex('#c2b873'), hex('#9fb863'), hex('#b3ad6b')], WOOD = hex('#4f7440'), FIRS = hex('#3f6343'), WATER = hex('#5b9abf'), TOWN = hex('#b3ada0');
export const RIN = 330, ROUT = 32000, SECT = 224;

export function buildFar(frame, cx, cz, near, mid, far) {
  const radii = [RIN]; while (radii[radii.length - 1] < ROUT) radii.push(radii[radii.length - 1] * 1.105 + 6);
  const nr = radii.length, nv = nr * (SECT + 1), P = new Float32Array(nv * 3), N = new Int8Array(nv * 4), C = new Uint8Array(nv * 4), I = new Uint16Array((nr - 1) * SECT * 6);
  const snow = 2950 - Math.max(0, Math.abs(frame.lat0) - 46) * 90, treeline = 2150 - Math.max(0, Math.abs(frame.lat0) - 44) * 25;
  const height = (x, z, r) => (r < 1900 && near ? near(x, z) : r < 2600 && near && mid ? mix(near(x, z), mid(x, z), smooth(1900, 2600, r)) : r < 8000 && mid ? mid(x, z) : r < 9600 && mid ? mix(mid(x, z), far(x, z), smooth(8000, 9600, r)) : far(x, z));
  let q = 0;
  for (let j = 0; j < nr; j++) {
    const r = radii[j], e = Math.max(18, r * 0.03), sink = 13 * smooth(1500, 700, r);
    for (let i = 0; i <= SECT; i++) {
      const a = (i % SECT) / SECT * 2 * Math.PI, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, y = height(x, z, r);
      const gx = (height(x - e, z, r) - height(x + e, z, r)) / (2 * e), gz = (height(x, z - e, r) - height(x, z + e, r)) / (2 * e), l = Math.hypot(gx, 1, gz), ny = 1 / l;
      P[q * 3] = x - cx; P[q * 3 + 1] = y - sink - r * r / 14900000; P[q * 3 + 2] = z - cz;
      N[q * 4] = gx / l * 127; N[q * 4 + 1] = ny * 127; N[q * 4 + 2] = gz / l * 127;
      const n1 = vnoise(x / 210, z / 210, 21), n2 = vnoise(x / 900, z / 900, 22), slope = Math.sqrt(1 - ny * ny) / ny;
      let c;
      if ((r > 9000 || !mid ? far : r > 1200 || !near ? mid : near).flat(x, z)) c = WATER;
      else {
        const f = FIELD[Math.floor(vnoise(x / 130, z / 130, 23) * 2.99)], flat = [mix(GRASS[0], f[0], n1 * 0.7), mix(GRASS[1], f[1], n1 * 0.7), mix(GRASS[2], f[2], n1 * 0.7)];
        const w = clamp(smooth(0.10, 0.26, slope + (n1 - 0.5) * 0.16) * 0.92 + smooth(0.62, 0.8, n2) * 0.5, 0, 0.95) * smooth(treeline + 90, treeline - 160, y + (n2 - 0.5) * 200), cold = smooth(700, 1400, y), t = [mix(WOOD[0], FIRS[0], cold), mix(WOOD[1], FIRS[1], cold), mix(WOOD[2], FIRS[2], cold)], k = 0.92 + n1 * 0.16;
        c = [mix(flat[0], t[0], w) * k, mix(flat[1], t[1], w) * k, mix(flat[2], t[2], w) * k];
        const [tint, m] = surfaceTint(y, Math.max(0.3, ny - 0.03 - smooth(1500, 2300, y) * 0.10), x, z, snow); c = [mix(c[0], tint[0], m), mix(c[1], tint[1], m), mix(c[2], tint[2], m)];
      }
      C[q * 4] = c[0]; C[q * 4 + 1] = c[1]; C[q * 4 + 2] = c[2]; C[q * 4 + 3] = 255; q++;
    }
  }
  let t = 0;
  for (let j = 0; j < nr - 1; j++) for (let i = 0; i < SECT; i++) { const a = j * (SECT + 1) + i, b = a + SECT + 1; I[t++] = a; I[t++] = a + 1; I[t++] = b; I[t++] = a + 1; I[t++] = b + 1; I[t++] = b; }
  return { x: cx, z: cz, P, N, C, I };
}
