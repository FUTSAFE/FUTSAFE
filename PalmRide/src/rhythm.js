// Ritmo dei fotogrammi: 30, 60 o 144 al secondo, in base alla GPU, allo schermo e alla scelta di chi pedala.
export const RATES = [30, 60, 144];
const SCREENS = [50, 60, 72, 75, 90, 100, 120, 144, 165, 240];
// Classe della GPU: 0 base (il Tab S5e ha una Adreno 615), 1 media, 2 alta. RATES[classe] è il ritmo automatico.
export function gpuTier(name) {
  const n = String(name || ''), a = +(n.match(/Adreno\D*(\d{3})/i)?.[1] || 0), m = n.match(/Mali-G(\d{2,3})/i)?.[1];
  if (a) return a < 640 ? 0 : a < 730 ? 1 : 2;
  if (m) return m.length > 2 ? (+m >= 710 ? 2 : 1) : +m >= 77 || +m === 57 || +m === 68 ? 1 : 0;
  if (/Immortalis|Xclipse|Apple (M\d|A1[5-9])|RTX|GTX 1[06]|Radeon (RX|Pro)/i.test(n)) return 2;
  return /Mali|PowerVR|SwiftShader|llvmpipe/i.test(n) ? 0 : 1;
}
// Frequenza dello schermo dagli intervalli (ms) tra i fotogrammi di una pagina a riposo.
export function screenHz(gaps) {
  const g = gaps.filter(d => d > 2).sort((a, b) => a - b); if (g.length < 20) return 60;
  const hz = 1000 / g[g.length >> 1]; return SCREENS.reduce((a, b) => (Math.abs(b - hz) < Math.abs(a - hz) ? b : a));
}
// Decide a ogni aggiornamento dello schermo se disegnare: tiene il ritmo anche se lo schermo è più veloce.
export class Rhythm {
  constructor() { this.hz = 60; this.goal = 60; this.next = 0; }
  set(rate) { this.goal = Math.min(rate, this.hz); this.next = 0; }
  due(t) {
    if (this.goal >= this.hz - 1) return true; const gap = 1000 / this.goal;
    if (t < this.next - 500 / this.hz) return false; this.next = (t > this.next + gap ? t : this.next) + gap; return true;
  }
}
