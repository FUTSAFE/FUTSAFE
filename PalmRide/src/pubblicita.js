// Cartelloni pubblicitari: gli stessi annunci in formati diversi. Il disegno si adatta alle proporzioni dello spazio.
import { F } from './props.js';

export const ANNUNCI = [
  { righe: ['DAVIDE PALMIERI', 'SPORT SCIENTIST'], sotto: 'IL N°1 PER LA TUA PREPARAZIONE ATLETICA', corto: ['DAVIDE PALMIERI', 'SPORT SCIENTIST'], fondo: '#0a2342', testo: '#ffffff', forte: '#ffd21a', segno: 'battito' },
  { righe: ['IL N°1 PER LA TUA', 'PREPARAZIONE ATLETICA'], sotto: 'DAVIDE PALMIERI, SPORT SCIENTIST', corto: ['IL N°1 PER LA TUA', 'PREPARAZIONE ATLETICA'], fondo: '#d6322b', testo: '#ffffff', forte: '#ffffff', segno: 'battito' },
  { righe: ['AUTORIMESSA', 'DUE TORRI'], sotto: 'PORTA NUOVA', corto: ['AUTORIMESSA DUE TORRI', 'PORTA NUOVA'], fondo: '#ffcc00', testo: '#17181b', forte: '#17181b', segno: 'P' },
  { righe: ['AUTORIMESSA', 'MONTEVIDEO'], sotto: '', corto: ['AUTORIMESSA', 'MONTEVIDEO'], fondo: '#0b57a4', testo: '#ffffff', forte: '#ffffff', segno: 'P' },
];
function riga(g, t, x, y, w, corpo, col, max = 1.15) { g.font = F(700, corpo); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; const k = Math.min(max, w / g.measureText(t).width); g.save(); g.translate(x, y + corpo * 0.05); g.scale(k, 1); g.fillText(t, 0, 0); g.restore(); }
function parcheggio(g, a, x, y, l) { const blu = a.fondo === '#0b57a4'; g.fillStyle = blu ? '#fff' : '#0b57a4'; g.beginPath(); g.roundRect(x, y, l, l, l * 0.14); g.fill(); riga(g, 'P', x + l / 2, y + l / 2, l, l * 0.92, blu ? '#0b57a4' : '#fff'); }
function battito(g, x, y, w, h, col) { g.strokeStyle = col; g.lineWidth = Math.max(2, h * 0.10); g.lineJoin = g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); for (const [a, b] of [[0.34, 0], [0.40, -0.22], [0.46, 0], [0.50, 0.24], [0.55, -1], [0.60, 0.52], [0.65, 0], [0.74, -0.26], [0.82, 0], [1, 0]]) g.lineTo(x + w * a, y + h * 0.6 * b); g.stroke(); }
// Disegna l'annuncio n nel rettangolo indicato: striscia (bordo campo), poster (largo il doppio), transenna o manifesto verticale.
export function annuncio(g, n, x, y, w, h) {
  const a = ANNUNCI[((n % 4) + 4) % 4], P = a.segno === 'P', k = w / h; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = a.fondo; g.fillRect(x, y, w, h);
  if (k > 4) { const l = P ? h * 0.74 : 0, m = h * 0.13; if (P) { parcheggio(g, a, x + m * 2, y + m, l); parcheggio(g, a, x + w - m * 2 - l, y + m, l); } const o = l + m * 4, L = w - 2 * o, t = a.corto.join(' '); if (n % 4 === 0) { riga(g, a.corto[0], x + w * 0.27, y + h / 2, w * 0.47, h * 0.86, a.testo); riga(g, a.corto[1], x + w * 0.76, y + h / 2, w * 0.42, h * 0.86, a.forte); } else riga(g, t, x + w / 2, y + h / 2, L, h * 0.86, a.testo); }
  else if (k < 1) { // manifesto verticale
    if (P) { parcheggio(g, a, x + w * 0.29, y + h * 0.09, w * 0.42); riga(g, a.righe[0], x + w / 2, y + h * 0.50, w * 0.88, h * 0.155, a.testo, 1); riga(g, a.righe[1], x + w / 2, y + h * 0.65, w * 0.88, h * 0.17, a.testo, 1); g.fillStyle = a.testo; g.fillRect(x, y + h * 0.80, w, h * 0.20); riga(g, a.sotto || 'P', x + w / 2, y + h * 0.90, w * 0.84, h * 0.13, a.fondo, 1); }
    else { battito(g, x + w * 0.08, y + h * 0.22, w * 0.84, h * 0.17, a.forte); const r = n % 4 ? ['IL N°1', 'PER LA TUA', 'PREPARAZIONE', 'ATLETICA'] : ['DAVIDE', 'PALMIERI', 'SPORT', 'SCIENTIST']; r.forEach((t, i) => riga(g, t, x + w / 2, y + h * (0.42 + i * 0.125), w * 0.86, h * 0.135, i > 1 ? a.forte : a.testo, 1)); g.fillStyle = a.testo; g.fillRect(x, y + h * 0.875, w, h * 0.125); riga(g, a.sotto, x + w / 2, y + h * 0.9375, w * 0.92, h * 0.07, a.fondo, 1); }
  } else { // poster e transenna
    const b = a.sotto ? h * 0.23 : 0, H = h - b, l = P ? Math.min(H * 0.70, w * 0.27) : 0, x0 = P ? x + w * 0.05 + l : x, W = x + w - x0; if (P) parcheggio(g, a, x + w * 0.045, y + (H - l) / 2, l); else { g.globalAlpha = 0.30; battito(g, x, y + H * 0.60, w, H * 0.72, a.forte); g.globalAlpha = 1; }
    riga(g, a.righe[0], x0 + W / 2, y + H * 0.29, W * 0.90, H * 0.44, a.testo); riga(g, a.righe[1], x0 + W / 2, y + H * 0.72, W * 0.90, H * 0.44, a.forte); if (b) { g.fillStyle = a.testo; g.fillRect(x, y + H, w, b); riga(g, a.sotto, x + w / 2, y + H + b / 2, w * 0.93, b * 0.78, a.fondo === '#ffcc00' ? '#ffcc00' : a.fondo); }
  }
  g.restore();
}
// Immagine per la strada, 1024 × 1024: quattro poster, quattro manifesti, quattro transenne. Zone in pixel: x, y, larghezza, altezza.
export const ZONE = { poster: n => [(n % 2) * 512, Math.floor(n / 2) * 256, 512, 256], manifesto: n => [n * 256, 512, 256, 384], transenna: n => [n * 256, 900, 256, 100] };
export const disegnaAnnunci = g => { for (const z of Object.values(ZONE)) for (let n = 0; n < 4; n++) annuncio(g, n, ...z(n)); };
export const uvAnnuncio = (forma, n) => { const [x, y, w, h] = ZONE[forma](((n % 4) + 4) % 4), e = 1.5; return [(x + e) / 1024, 1 - (y + h - e) / 1024, (x + w - e) / 1024, 1 - (y + e) / 1024]; };
