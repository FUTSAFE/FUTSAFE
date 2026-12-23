// Circuiti da gran premio sulle strade vere. Linea: polilinea codificata a sei decimali, in senso di gara, dal traguardo.
// Tracciato: strade OpenStreetMap © contributors e, nelle parti di porto, il disegno libero "f1-circuits" di Tomislav Bacinger (licenza MIT).
import { decodePolyline, haversine } from './geo.js';

export const F_PISTA = 8, F_PIANO = 16, F_BOX = 32; // pista da gran premio; terreno piano ai lati, dove stanno tribune e banchina; ancora più largo per i box
export const CIRCUITI = {
  montecarlo: {
    nome: 'Monte Carlo',
    linea: 'szjlrAmt}cM}[lB{Q?mMc@_NeAmI{BkHkCwDcAaDa@uFNwCDyAcA{@mDiAgLKyJQuHwAaZgBkUqFwc@}AuL{BsQiBmTmA__@uAgKuAqFeM}g@uAaJiAwKgAqLeAqTgAwQm@gEoA_GsAiEcDgHyC{E}FiGsDkB}C_@mEDcGv@iExAeHtDgB`AcDbH}DvGuAfC{A|BqEbCsDf@aDw@}EoCs@s@mEqEeNiNkNgNaIuIca@eb@qC}Cw@wEb@aFjBiEnCaC~Bo@lHUrCu@jBmAzN{MzDiBjA{@v@aBJkAU_CgAuB_Bo@aBVkCdDaCvDwLdM}BdAmABaBi@aAaAo@aBoA_Gs@_Io@eD_C_Hw@mF[{Dd@{DfA}B`DmBfDi@z_@bAzP~@tPlCfPxEtO~G~NfJbNhLfFlFpLfO|K~QfJ|RtFlOdGdTjNrh@`F|[vBpStAjT`C`[~@rM`BnAtADbBZ`Bz@p@dE`@vG_CtHGhDhFblA~Bhe@~Bfb@`@vHXnEnBtCnIjFdIfEdI~CfFdArKhArTDjDItBeApBkCbDuHhCoErCyAtEc@~l@_J`GyApA[lBFvAxAbBdEdAdEbBl@pEe@|MaFfJmEzGqErJgJhIcMhCkI|BsJz@yDjA}AhFkBzBr@fAfDlChVn@~KBpGYrFsAxCeA|AcDBcCb@aDfAuJbLeJrHkGnF{N|Fek@pPgMxCgNjBgUjC',
    // [metri dal traguardo, quota]: rilievi di BRouter ripuliti da muri e terrazze; in galleria vale la strada, non la collina sopra.
    quote: [[0, 4], [100, 4.1], [160, 4.8], [200, 5.8], [235, 6.8], [285, 8], [320, 9], [350, 11], [400, 14.4], [440, 18.4], [470, 21.4], [515, 25.4], [560, 30.2], [600, 34.2], [630, 36.7], [660, 38.1], [700, 38.6], [745, 39.3], [785, 39.9], [820, 41], [850, 41.9], [885, 42.5], [930, 42.7], [975, 40.6], [1010, 37.9], [1035, 35.7], [1080, 32], [1110, 29.6], [1140, 26.9], [1165, 24.4], [1200, 22], [1235, 20.4], [1265, 19.5], [1290, 18], [1330, 16.4], [1360, 14.3], [1385, 12.1], [1410, 10], [1443, 8.1], [1470, 7.2], [1550, 7.6], [1943, 6.6], [2000, 5], [2060, 3.3], [2100, 2.7], [2160, 2.4], [2280, 2.1], [2404, 2], [2500, 1.7], [2600, 1.5], [2800, 1.5], [2880, 1.8], [2920, 2.3], [2960, 3.6], [3000, 4.6], [3040, 4.8], [3100, 4.3], [3200, 4]],
    larga: [[0, 11], [205, 11], [245, 10], [700, 9.5], [1100, 9], [1240, 9], [1262, 10.5], [1292, 10.5], [1315, 9], [1540, 10], [2060, 10], [2110, 9], [2400, 9.5], [2560, 9], [2880, 9], [2900, 10], [2950, 9], [3030, 9], [3090, 11]],
    galleria: [1552, 1944],
    curve: [[222, 'Sainte-Dévote'], [460, 'Beau Rivage'], [775, 'Massenet'], [883, 'Casino'], [1148, 'Mirabeau'], [1277, 'Tornante del Grand Hotel'], [1347, 'Mirabeau basso'], [1443, 'Portier'], [1750, 'Tunnel'], [2100, 'Nouvelle Chicane'], [2404, 'Tabac'], [2575, 'Piscina'], [2710, 'Piscina, uscita'], [2905, 'La Rascasse'], [3016, 'Antony Noghès']],
    // Tribune: da, a (metri), lato (1 destra, -1 sinistra), distanza dal bordo pista, file.
    tribune: [[3112, 3292, 1, 2.2, 9], [2428, 2536, 1, 2.2, 8], [2790, 2876, -1, 2.2, 7]],
    barche: [[2172, 2392, -1, 11], [2600, 2690, -1, 13]], // da, a, lato, distanza dal bordo pista
    box: [16, 176, 1], // da, a, lato
    palme: true,
  },
};
const lineare = (T, s, L) => { let i = 0; while (i < T.length - 1 && T[i + 1][0] <= s) i++; const a = T[i], b = T[i + 1] || [L, T[0][1]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0] || 1))); };
// Sorgente del percorso nel formato delle altre strade: punti con quota e tratti con larghezza e galleria.
export function circuito(key) {
  const C = CIRCUITI[key], P = decodePolyline(C.linea, 6), d = [0]; for (let i = 1; i < P.length; i++) d.push(d[i - 1] + haversine(P[i - 1][1], P[i - 1][0], P[i][1], P[i][0]));
  const L = d[d.length - 1], ways = []; for (let s = 0; s < L; s += 5) { const m = s + 2.5; ways.push({ to: Math.min(L, s + 5), cls: 'pista', surface: 'asphalt', w: lineare(C.larga, m, L), tunnel: m > C.galleria[0] && m < C.galleria[1] }); }
  const points = [[...P[0], lineare(C.quote, 0, L)]]; for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil((d[i] - d[i - 1]) / 12)); for (let k = 1; k <= n; k++) { const f = k / n; points.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f, lineare(C.quote, d[i - 1] + (d[i] - d[i - 1]) * f, L)]); } }
  return { points, ways, eleFrom: 'fisso', circuito: key };
}
