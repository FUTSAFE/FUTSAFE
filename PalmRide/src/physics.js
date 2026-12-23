// Fisica della bici su strada (modello di Martin et al., 1998): potenza ↔ velocità.
import { CRR } from './route.js';

export const G = 9.80665;
export const airDensity = (alt, t = 18) => 101325 * Math.exp(-alt * 0.0341632 / (t + 273.15)) / (287.05 * (t + 273.15));
// Superficie corporea di Du Bois, usata per scalare il CdA in posizione sulle leve (0,324 m² a 175 cm e 75 kg).
export const cdaFor = (cm, kg) => 0.324 * (0.007184 * cm ** 0.725 * kg ** 0.425) / 1.90;

export const ETA = 0.976; // rendimento della trasmissione

export class Bike {
  constructor({ kg = 75, bikeKg = 8, cda = 0.324 } = {}) { this.kg = kg; this.bikeKg = bikeKg; this.cda = cda; this.v = 0; this.s = 0; }
  get mass() { return this.kg + this.bikeKg; }
  // Forza resistente alla velocità v.
  drag(v, env) {
    const g = env.grade || 0, c = 1 / Math.sqrt(1 + g * g), W = this.mass * G;
    const crr = CRR[env.type] ?? CRR[0];
    return W * g * c + (v > 0.01 ? W * crr * c : 0) + 0.5 * env.rho * this.cda * (1 - (env.draft || 0)) * v * v;
  }
  // Avanza di dt secondi. env: { grade, rho, type, draft, vmax }
  step(dt, watts, env) {
    const n = Math.max(1, Math.ceil(dt / 0.05)), h = dt / n, m = this.mass + 0.9; // inerzia delle ruote
    for (let i = 0; i < n; i++) {
      const v = this.v, drive = Math.min(watts * ETA / Math.max(v, 1.2), m * 3.2);
      let a = (drive - this.drag(v, env)) / m;
      if (env.vmax && v > env.vmax) a = Math.min(a, Math.max(-3.2, -(v - env.vmax) * 1.6)); // freni
      let u = v + a * h; if (u < 0 || (u < 0.12 && watts < 5 && a <= 0)) u = 0;
      this.s += (v + u) / 2 * h; this.v = u;
    }
    return this.v;
  }
}

// Potenza necessaria a velocità costante.
export function powerFor(v, bike, env) { return bike.drag(v, env) * v / ETA; }
export function speedFor(watts, bike, env) { // bisezione
  let a = 0, b = 40; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; powerFor(m, bike, env) < watts ? (a = m) : (b = m); } return a;
}

// Velocità massima prudente guardando le curve più avanti: accelerazione laterale 4,2 m/s², frenata 2,6 m/s².
export function cornerLimit(route, s, v, dir = 1) {
  const look = Math.min(140, 12 + v * v / 5.2), ds = route.ds; let lim = 27.8; // 100 km/h
  for (let d = 0; d < look; d += ds) {
    let i = Math.round((s + dir * d) / ds); if (route.closed) { const m = route.n - 1; i = ((i % m) + m) % m; } else i = Math.max(0, Math.min(route.n - 1, i));
    const k = Math.abs(route.K[i]); if (k < 0.004) continue;
    const vc = Math.max(3.2, Math.sqrt(4.2 / k)), here = Math.sqrt(vc * vc + 2 * 2.6 * d); if (here < lim) lim = here;
  }
  return lim;
}

// Scia: riduzione dell'area frontale dietro un altro ciclista (circa −30% a ruota, nulla oltre 9 m).
export function draftAt(gap, side) { if (gap < 0.3 || gap > 9 || Math.abs(side) > 1.2) return 0; return 0.31 * Math.exp(-Math.max(0, gap - 0.8) / 3.2) * (1 - Math.abs(side) / 1.2); }

// ---- Watt stimati dalla frequenza cardiaca ----
// %FC di riserva ≈ %VO2 di riserva (Swain e Leutholtz, 1997); VO2 al cicloergometro = 10,8·W/kg + 7 (ACSM).
// La retta è ancorata alla soglia dell'atleta: FC di soglia ↔ FTP.
export function wattsFromHr(hr, p) {
  const f = (hr - p.hrRest) / Math.max(20, p.hrThr - p.hrRest);
  return Math.max(0, p.kg / 10.8 * (f * (10.8 * p.ftp / p.kg + 3.5) - 3.5));
}
export function hrFromWatts(w, p) { return p.hrRest + (p.hrThr - p.hrRest) * (10.8 * w / p.kg + 3.5) / (10.8 * p.ftp / p.kg + 3.5); }

// La FC segue lo sforzo in ritardo: si stima il valore verso cui sta andando con la sua pendenza su 15 s.
export class HrPower {
  constructor(tau = 25) { this.tau = tau; this.buf = []; this.w = 0; }
  push(t, hr) { this.buf.push([t, hr]); while (this.buf.length && t - this.buf[0][0] > 15) this.buf.shift(); }
  value(p, dt, pedalling = true) {
    const b = this.buf; if (!b.length) return 0;
    let slope = 0;
    if (b.length > 4 && b[b.length - 1][0] - b[0][0] > 6) {
      let n = b.length, st = 0, sh = 0, stt = 0, sth = 0; for (const [t, h] of b) { st += t; sh += h; stt += t * t; sth += t * h; }
      const d = n * stt - st * st; if (d > 1e-6) slope = (n * sth - st * sh) / d;
    }
    const hr = b[b.length - 1][1], lead = Math.max(-22, Math.min(22, slope * this.tau));
    const target = pedalling ? Math.min(wattsFromHr(hr + lead, p), p.ftp * 1.7) : 0;
    this.w += (target - this.w) * Math.min(1, dt / (pedalling ? 2.5 : 0.6));
    return this.w;
  }
}

// Watt stimati dalla velocità della ruota su un rullo non smart: polinomi pubblicati, raccolti dal progetto GoldenCheetah.
const poly = (c, k = 3.6) => v => { const x = v * k; return Math.max(0, c.reduceRight((a, b) => a * x + b, 0)); }, MPH = 3.6 * 0.621371;
export const TRAINERS = {
  kurt: { name: 'A fluido (Kurt Kinetic Road Machine)', f: poly([0, 5.24482, 0, 0.019168], MPH) },
  fluid2: { name: 'A fluido (CycleOps Fluid 2)', f: poly([0, 8.9788, 0.0137, 0.0115], MPH) },
  qubo: { name: 'A fluido (Elite Qubo Power Fluid)', f: poly([0, 4.31746, -0.0259259, 0.00941799]) },
  muin: { name: 'A trazione diretta (Elite Turbo Muin)', f: poly([0, 3.01523, -0.120455, 0.0173917]) },
  crono: { name: 'Magnetico (Elite Crono Mag)', f: poly([0, 7.3476, -0.00278841, 0.000522334]) },
  tacx: { name: 'Magnetico (Tacx T1820, livello 4)', f: poly([0, 6.78, -0.00148787, 0.00085059]) },
  arion: { name: 'Rulli liberi (Elite Arion, livello 0)', f: v => 3.335794 * (v * 3.6) ** 1.21711 },
};
