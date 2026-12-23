// Una partita che si gioca da sola mentre si pedala attorno al campo: passaggi, contrasti, tiri, parate e gol. Solo calcoli: il disegno sta in arena.js.
// Coordinate in metri dal centro del campo: u verso la porta che la squadra 0 attacca, v di traverso.
const MODULI = [[[-49.5, 0], [-30, -22], [-35, -8], [-35, 8], [-30, 22], [-13, -13], [-19, 0], [-13, 13], [7, -21], [11, 0], [7, 21]], [[-49.5, 0], [-31, -21], [-36, -7], [-36, 7], [-31, 21], [-11, -23], [-16, -7], [-16, 7], [-11, 23], [6, -7], [4, 8]]];
const lim = (v, a, b) => (v < a ? a : v > b ? b : v), dist = (a, b) => Math.hypot(a.u - b.u, a.v - b.v);

export class Partita {
  constructor(caso = Math.random) {
    this.r = caso; this.G = []; for (const s of [0, 1]) MODULI[s].forEach(([u, v], n) => this.G.push({ s, n, bu: u, bv: v, u: 0, v: 0, vu: 0, vv: 0, dir: 0, fase: caso() * 6, gesto: 0 })); this.arbitro = { u: 4, v: 6, vu: 0, vv: 0, dir: 0, fase: 0 };
    this.palla = { u: 0, v: 0, h: 0 }; this.gol = [0, 0]; this.t = 0; this.inizio(0, true);
  }
  squadra(s) { return s ? this.G.slice(11) : this.G.slice(0, 11); }
  verso(s) { return s ? -1 : 1; }
  // Dove dovrebbe stare un giocatore: il suo posto nel modulo, spostato verso la palla.
  posto(g) {
    const d = this.verso(g.s), p = this.palla; if (this.stato === 'centro') return [Math.min(-1.5, g.bu * 0.82 + (g.n > 7 ? -9 : 0)) * d, g.bv]; if (!g.n) return [d * -lim(50.5 - Math.max(0, p.u * d) * 0.16, 41, 50.5), lim(p.v * 0.16, -3, 3)];
    const avanti = this.s === g.s ? 7 : -4; return [lim((g.bu + avanti) * 0.86 * d + p.u * 0.52, -50, 50), lim(g.bv * 0.84 + p.v * 0.34, -32.5, 32.5)];
  }
  inizio(s, subito = false) { this.stato = 'centro'; this.attesa = subito ? 1.5 : 7; this.s = s; this.c = this.G[s * 11 + 9]; this.volo = null; Object.assign(this.palla, { u: 0, v: 0, h: 0 }); if (subito) for (const g of this.G) [g.u, g.v] = this.posto(g); }
  // Passaggio, lancio o tiro: la palla vola fino a (u, v) e poi succede qualcosa.
  calcia(u, v, vel, alto, poi) { const p = this.palla, L = Math.hypot(u - p.u, v - p.v); this.volo = { u0: p.u, v0: p.v, u, v, t: 0, d: Math.max(0.15, L / vel), alto, poi, h1: poi.h || 0 }; this.c = null; }
  passa() {
    const c = this.c, d = this.verso(c.s), A = this.squadra(1 - c.s); let best = null; for (const g of this.squadra(c.s)) { if (g === c) continue; const L = dist(g, c); if (L < 5 || L > 42 || (!g.n && (c.u * d > -20 || this.r() < 0.6))) continue; const libero = Math.min(9, ...A.map(a => dist(a, g))), voto = (g.u - c.u) * d * 0.09 + libero * 0.34 - Math.abs(L - 16) * 0.05 + this.r() * 2.4; if (!best || voto > best[0]) best = [voto, g, L]; }
    if (!best) return; const [, g, L] = best, t = L / 15, u = lim(g.u + g.vu * t * 0.7, -51, 51), v = lim(g.v + g.vv * t * 0.7, -33, 33), sbaglia = this.r() < 0.10 + L * 0.004;
    if (sbaglia) { const e = this.r() * 6.28, a = lim(u + Math.cos(e) * 5, -51, 51), b = lim(v + Math.sin(e) * 5, -33, 33), k = this.G.filter(q => q.s !== c.s).reduce((m, q) => (Math.hypot(q.u - a, q.v - b) < Math.hypot(m.u - a, m.v - b) ? q : m)); this.calcia(a, b, 14, L > 24 ? 3.5 : 0.1, { a: k }); } else this.calcia(u, v, L > 24 ? 17 : 15, L > 24 ? 4 : 0.1, { a: g });
  }
  tira() {
    const c = this.c, d = this.verso(c.s), x = this.r(), v = (this.r() - 0.5) * 6.4, L = Math.hypot(52.5 * d - c.u, c.v), k = 0.34 - L * 0.007; this.tiri = (this.tiri || 0) + 1;
    if (x < k) this.calcia(d * 53.6, v, 25, 0.4, { gol: c, h: 0.2 + this.r() * 1.7 }); else if (x < 0.74) this.calcia(d * 50.8, lim(v, -3, 3), 24, 0.3, { a: this.G[(1 - c.s) * 11], para: true, h: 0.9 }); else this.calcia(d * 55.4, (v > 0 ? 1 : -1) * (4.4 + this.r() * 5), 24, 1, { fuori: 1 - c.s, h: this.r() * 2.5 });
  }
  passo(dt) {
    this.t += dt; const p = this.palla; let evento = null;
    if (this.volo) { const v = this.volo; v.t += dt / v.d; const f = Math.min(1, v.t); p.u = v.u0 + (v.u - v.u0) * f; p.v = v.v0 + (v.v - v.v0) * f; p.h = 4 * v.alto * f * (1 - f) + v.h1 * f; if (f === 1) { this.volo = null; const q = v.poi; if (q.gol) { this.gol[q.gol.s]++; this.festa = q.gol; this.stato = 'gol'; this.attesa = 7; evento = 'gol'; } else if (q.fuori !== undefined) { this.stato = 'rinvio'; this.attesa = 2.6; this.s = q.fuori; } else { this.c = q.a; this.s = q.a.s; this.pensa = q.para ? 1.6 : 0.5 + this.r() * 1.5; this.stato = 'gioco'; if (!q.para) p.h = 0; } } }
    if (this.stato === 'gol' && (this.attesa -= dt) < 0) this.inizio(1 - this.festa.s); else if (this.stato === 'centro' && (this.attesa -= dt) < 0) { this.stato = 'gioco'; this.pensa = 0.1; } else if (this.stato === 'rinvio' && (this.attesa -= dt) < 0) { this.stato = 'gioco'; this.c = this.G[this.s * 11]; Object.assign(p, { u: -47 * this.verso(this.s), v: this.c.v * 0.5, h: 0 }); this.c.u = p.u - this.verso(this.s) * 0.6; this.c.v = p.v; this.pensa = 0.4; }
    const c = this.c, d = c ? this.verso(c.s) : 0; if (c && this.stato === 'gioco') { this.pensa -= dt; const porta = Math.hypot(52.5 * d - c.u, c.v * 1.3); if (this.pensa < 0) { if (c.n && porta < 27 && this.r() < 0.62) this.tira(); else this.passa(); if (this.c) this.pensa = 0.5; } }
    // chi pressa: i due avversari più vicini alla palla
    const dif = 1 - this.s, vicini = this.stato === 'gioco' ? this.squadra(dif).filter(g => g.n).sort((a, b) => (a.u - p.u) ** 2 + (a.v - p.v) ** 2 - (b.u - p.u) ** 2 - (b.v - p.v) ** 2).slice(0, 2) : [];
    for (const g of this.G) {
      let [tu, tv] = this.posto(g), vel = 0, gesto = 0; const a = this.volo?.poi.a;
      if (this.stato === 'gol') { if (g.s === this.festa.s && g.n) { const e = this.verso(g.s); tu = e * 46 + (g.n % 4) * 1.3 - 2; tv = (this.festa.v < 0 ? -1 : 1) * 28 + (g.n % 3) * 1.5; vel = 6.2; gesto = 1; } else { tu = g.u * 0.7; tv = g.v; vel = 1.6; } }
      else if (g === c && this.stato === 'gioco') { tu = g.u + d * 9; tv = lim(g.v + Math.sin(this.t * 0.9 + g.n) * 5 + (Math.abs(g.u) > 38 ? -g.v * 0.25 : 0), -31, 31); vel = g.n ? 5.4 : 0.4; }
      else if (g === a) { tu = this.volo.u; tv = this.volo.v; vel = 7; } else if (vicini[0] === g) { tu = p.u - (d || 0) * -1.2; tv = p.v; vel = 6.6; } else if (vicini[1] === g) { tu = p.u + (d || 0) * 4; tv = p.v + 2; vel = 5.4; } else { const m = Math.hypot(tu - g.u, tv - g.v); vel = m < 0.8 ? 0 : m < 5 ? 1.8 : this.stato === 'centro' ? 3.6 : 4.8; }
      this.muovi(g, tu, tv, vel, dt); g.gesto += (gesto - g.gesto) * Math.min(1, dt * 5);
    }
    for (let i = 0; i < 22; i++) for (let j = i + 1; j < 22; j++) { const a = this.G[i], b = this.G[j], x = a.u - b.u, y = a.v - b.v, m = x * x + y * y; if (m < 0.8 && m > 1e-6) { const l = Math.sqrt(m), k = (0.9 - l) * 0.5; a.u += x / l * k; a.v += y / l * k; b.u -= x / l * k; b.v -= y / l * k; } } // non si attraversano
    if (c && this.stato === 'gioco' && this.c === c) { p.h = c.n || this.pensa < 0.4 ? 0 : 0.95; const l = Math.hypot(c.vu, c.vv) || 1, k = 0.55 + 0.25 * Math.abs(Math.sin(c.fase)); p.u = c.u + c.vu / l * k; p.v = c.v + c.vv / l * k; for (const q of vicini) if (dist(q, p) < 1.1 && this.r() < dt * 0.9) { this.c = q; this.s = q.s; this.pensa = 0.6 + this.r(); break; } }
    const A = this.arbitro, m = Math.hypot(p.u - A.u, p.v - A.v); this.muovi(A, p.u * 0.8 - 6, p.v * 0.6 + 8, m > 16 ? 5 : m > 9 ? 2.6 : 0.8, dt); return evento;
  }
  muovi(g, tu, tv, vel, dt) {
    const x = tu - g.u, y = tv - g.v, m = Math.hypot(x, y), v = m < 0.4 ? 0 : Math.min(vel, m * 1.6), k = Math.min(1, dt * 3.2); g.vu += ((m ? x / m * v : 0) - g.vu) * k; g.vv += ((m ? y / m * v : 0) - g.vv) * k; g.u += g.vu * dt; g.v += g.vv * dt;
    const s = Math.hypot(g.vu, g.vv), p = this.palla, w = s > 0.7 ? Math.atan2(g.vv, g.vu) : Math.atan2(p.v - g.v, p.u - g.u); let e = w - g.dir; e -= Math.round(e / 6.2832) * 6.2832; g.dir += e * Math.min(1, dt * 7); g.corsa = lim(s / 5.6, 0, 1.1); g.fase = (g.fase + dt * (s > 0.2 ? 5.5 + s * 1.05 : 0)) % (2 * Math.PI * 10);
  }
}
