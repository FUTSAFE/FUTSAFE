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

// Regola nitidezza, ritmo e distanza visibile dai tempi misurati. Non tocca la pagina: si prova anche senza tablet.
// Se i fotogrammi mancano scende di nitidezza; se la nitidezza non c'entra la rimette e alleggerisce il resto.
// Con il ritmo automatico, quando c'è margine prova il ritmo superiore per qualche secondo e lo tiene solo se regge.
export class Regia {
  constructor() { this.avvia({}); }
  // rate: 'auto' o fotogrammi scelti; memo: ritmo automatico trovato l'ultima volta; tentativi: quante prove di salita restano; fissa: nitidezza bloccata
  avvia({ rate = 'auto', tier = 0, hz = 60, min = 0.55, max = 1, scale = 1, memo = 0, tentativi = 2, fissa = false }) {
    const auto = rate === 'auto', base = auto ? memo || RATES[tier] : +rate, goal = Math.min(base, hz);
    return Object.assign(this, { auto, hz, min, max, fissa, goal, tentativi: auto ? tentativi : 0, top: Math.min(auto ? Math.max(60, RATES[tier]) : +rate, hz), sale: auto && goal > RATES[tier], scale: Math.max(min, Math.min(max, scale)), ceil: max, buona: 0, corta: false, prova: null, taglio: null, tagliato: false, vano: 0, verifica: null, conta: false, salta: 2, lenti: 0, buoni: 0, dopo: 99, attesa: 40, t: 0, n: 0, ms: 0, fps: 0, lavoro: 0, esito: 0 });
  }
  // dt: secondi dal fotogramma precedente; ms: lavoro del codice nel fotogramma; carica: il paesaggio sta ancora arrivando. Vero se qualcosa cambia.
  passo(dt, ms = 0, carica = false) {
    this.t += dt; this.n++; this.ms += ms; if (this.t < 1.5) return false;
    this.fps = this.n / this.t; this.lavoro = this.ms / this.n; this.t = this.n = this.ms = 0; if (carica) return false; if (this.salta > 0) { this.salta--; return false; } // i primi secondi non fanno testo
    const { goal, scale, corta } = this; this.giudica(this.fps); return goal !== this.goal || scale !== this.scale || corta !== this.corta;
  }
  giudica(fps) {
    const g = this.goal; this.dopo++;
    if (fps < g * 0.86) return this.lento(fps, g);
    if (fps <= g * 0.965) { this.buoni = this.lenti = 0; if (this.prova && ++this.prova.giri > 3) this.ritira(fps); return; }
    this.buoni++; this.lenti = 0; this.taglio = null; if (this.buoni > 1) this.buona = this.scale; if (this.scale > this.max - 0.01) this.tagliato = false;
    if (this.prova) { if (this.buoni > 1) { this.prova = null; this.sale = true; this.esito = g; } return; }
    const su = RATES.find(r => r > g && r <= this.top) || (g < this.top ? this.top : 0);
    if (su && this.tentativi > 0 && !this.tagliato && this.buoni >= 4 && this.dopo > 60 && this.lavoro < 1000 / su * 0.5) { this.tentativi--; this.dopo = 0; this.prova = { goal: g, scale: this.scale, ceil: this.ceil, giri: 0 }; this.goal = su; this.buoni = this.buona = 0; return; }
    if (this.fissa) return;
    if (this.buoni > 7 && this.ceil - this.scale > 0.01) { this.scale = Math.min(this.ceil, this.scale * 1.07); this.buoni = 0; } else if (this.buoni > this.attesa && this.ceil < this.max) { this.ceil = Math.min(this.max, this.ceil * 1.08); this.buoni = 7; this.attesa *= 2; } // ogni tanto riprova, sempre più di rado
  }
  lento(fps, g) {
    this.buoni = 0; if (this.prova) return this.ritira(fps); if (this.fissa || (++this.lenti < 2 && fps > g * 0.6)) return; // un intoppo solo non basta
    if (this.verifica) { const v = this.verifica; this.verifica = null; if (fps < v.fps * 0.88) { this.scale = this.ceil = v.scale; this.conta = true; this.vano = 0; return; } } // rimessa la nitidezza va peggio: contava, si torna giù
    if (this.buona && this.buona < this.scale - 0.005) { this.scale = this.ceil = this.buona; this.tagliato = true; return; } // l'ultimo passo in su era di troppo
    const giu = this.auto && g > 30, fondo = giu && this.sale ? Math.max(this.min, 0.7) : this.min, k = this.taglio; // meglio 30 nitidi che 60 sfocati
    if (k) { k.vani = fps < k.fps * 1.05 ? k.vani + 1 : 0; k.fps = Math.max(k.fps, fps); }
    if (k?.vani > 1 && !this.conta) { this.verifica = { fps: Math.max(fps, k.fps), scale: this.scale }; this.scale = this.ceil = k.da; this.taglio = null; this.vano = 40; if (giu) this.scendi(); else this.corta = true; return; } // due tagli senza effetto: il limite non è la grafica
    if (this.vano > 0) { this.vano--; this.corta = true; return; }
    if (this.scale > fondo + 0.01) { this.taglio ||= { fps, da: this.scale, vani: 0 }; this.ceil = Math.min(this.ceil, this.scale * 0.96); this.scale = Math.max(fondo, this.scale * (fps < g * 0.65 ? 0.8 : 0.9)); this.tagliato = true; this.buona = 0; return; }
    if (giu && fps < g * 0.8) this.scendi(); else this.corta = true;
  }
  // La prova al ritmo superiore non regge: se ci è andata vicino ritenta con meno pixel, altrimenti torna indietro.
  ritira(fps) {
    const p = this.prova; if (!this.fissa && !p.ridotta && p.scale > 0.8 && fps > this.goal * 0.6) { p.ridotta = true; p.giri = 0; this.scale = Math.max(this.min, 0.75); this.ceil = p.scale * 0.95; return; }
    this.goal = this.esito = p.goal; this.scale = p.scale; this.ceil = p.ceil; this.prova = null; this.buona = 0;
  }
  scendi() { this.goal = this.esito = this.goal > 60 ? 60 : 30; this.ceil = this.max; this.scale = Math.min(this.max, this.scale * 1.35); this.taglio = this.verifica = null; this.sale = false; this.tentativi = this.buona = 0; }
}
