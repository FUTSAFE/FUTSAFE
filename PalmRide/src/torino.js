// Giro dei tre stadi: strade, sezioni dei corsi e luoghi veri di Torino.
// Le linee vengono da OpenStreetMap; larghezze e distanze dall'asse le misura tools/tre-stadi.mjs, alberi e arredo si vedono nelle foto dal satellite.
import { decodePolyline, haversine } from './geo.js';
import { LINEE } from './torino-linee.js';

// Una sezione per tipo di strada. Metri dall'asse della carreggiata su cui si pedala: positivi a destra.
// w: larghezza. corsie: quante, tutte nello stesso verso (0: doppio senso con la riga in mezzo).
// strisce: [da, a, tipo, corsie]. M marciapiede, B banchina alberata, V aiuola, S spartitraffico, A carreggiata, U corsia dei bus, P sosta (a pettine se è larga), C ciclabile sopra un marciapiede o un'aiuola, G tram nell'erba, F rampa del sottopasso tra due muretti (bocca: dove finisce sottoterra, all'inizio o alla fine).
// Le carreggiate A si spostano di quanto dice SCARTI, le banchine in mezzo si adattano; i marciapiedi più esterni arrivano fino ai palazzi veri.
// filari: [distanza, passo, altezza, 1 se vicino a chi pedala]. auto: [distanza, verso (0: a pettine), quanto è pieno]. lampioni: [distanza, passo, braccio]. gente: [da, a, quanta].
export const VIALI = [null,
  { nome: 'via Filadelfia', w: 7.4, corsie: 0, strisce: [[-12.2, -8.7, 'M'], [-8.7, -3.7, 'P'], [3.7, 5.7, 'P'], [5.7, 9.6, 'M'], [5.95, 8.05, 'C']], auto: [[-6.2, 0, 0.85], [4.75, 1, 0.6]], lampioni: [[8.5, 32, -1]], gente: [[6, 8.8, 1], [-10.4, -9, 0.9]] },
  { nome: 'piazzale San Gabriele di Gorizia', w: 8.4, corsie: 2, strisce: [[-15, -6.4, 'V'], [-6.4, -4.2, 'P'], [4.2, 6.4, 'P'], [6.4, 12, 'M'], [7.4, 9.8, 'C']], filari: [[-8.6, 7.5, 13, 1], [-13, 8, 14, 0]], auto: [[5.35, 1, 0.6], [-5.25, 1, 0.5]], lampioni: [[6.9, 30, -1]], gente: [[6.9, 9.6, 0.9], [-7.9, -6.8, 0.7]] },
  { nome: 'corso Agnelli', w: 5.8, corsie: 1, strisce: [[2.9, 9.4, 'M'], [6.5, 8.8, 'C'], [-13.4, -2.9, 'B'], [-16.7, -13.4, 'G'], [-18.2, -16.7, 'S'], [-25.2, -18.2, 'A', 0], [-26.1, -25.2, 'S'], [-29.4, -26.1, 'G'], [-37.2, -29.4, 'B'], [-42.6, -37.2, 'A', 1], [-46, -42.6, 'M']], filari: [[-11.3, 8.5, 17, 1], [-31.4, 8.5, 17, 0]], auto: [[-6.2, 1, 0.75], [-41.4, -1, 0.8]], lampioni: [[3.6, 32, -1]], gente: [[3.4, 5.6, 1], [-4.6, -3.4, 0.8]] },
  { nome: 'corso Sebastopoli, mercato', w: 6.2, corsie: 1, strisce: [[3.1, 5.2, 'P'], [5.2, 8.4, 'M'], [-22.4, -3.6, 'B'], [-28.4, -22.4, 'A', 1], [-33, -28.4, 'M']], filari: [[-6.4, 8, 14, 1], [-19.6, 8, 14, 0]], banchi: [-9.9, -13.1, -16.3], auto: [[4.15, 1, 0.5], [-27.3, -1, 0.8]], lampioni: [[5.6, 32, -1]], gente: [[5.7, 7.4, 1], [-5.4, -4.1, 0.9]] },
  { nome: 'corso Sebastopoli', w: 7, corsie: 2, strisce: [[3.5, 5.6, 'P'], [5.6, 9, 'M'], [-17.7, -3.5, 'V'], [-12.1, -9.5, 'C'], [-24.7, -17.7, 'A', 2], [-26.8, -24.7, 'P'], [-30.5, -26.8, 'M']], filari: [[-5.2, 8.5, 15, 1], [-8.4, 8.5, 14, 1], [-13.3, 8.5, 14, 0], [-16.2, 8.5, 15, 0]], auto: [[4.6, 1, 0.65], [-25.75, -1, 0.7]], lampioni: [[6, 32, -1]], gente: [[6.1, 7.9, 1], [-4.9, -4, 0.8]] },
  { nome: 'corso Siracusa e corso Trapani', w: 9.6, corsie: 3, strisce: [[-5.8, -4.8, 'S'], [-15.4, -5.8, 'A', 3], [-22.3, -15.4, 'B'], [-27.3, -22.3, 'A', 1], [-31.5, -27.3, 'M'], [4.8, 12.5, 'B'], [12.5, 17.6, 'A', 1], [17.6, 22, 'M']], filari: [[6.5, 8.5, 16, 1], [11.3, 8.5, 16, 1], [-17, 8.5, 16, 0], [-21, 8.5, 15, 0]], auto: [[8.9, 1, 0.7], [16.5, 1, 0.85], [-19, -1, 0.7], [-26.3, -1, 0.85]], lampioni: [[5.4, 34, -1], [-15.9, 34, 1]], gente: [[5.2, 7.8, 1], [-5.6, -5, 0.85]] },
  { nome: 'ponte sulla ferrovia', w: 9.6, corsie: 3, strisce: [[-5.8, -4.8, 'S'], [-15.4, -5.8, 'A', 3], [-19, -15.4, 'M'], [4.8, 8.6, 'M']], muri: [-19.2, 8.8], gente: [[5.4, 7.8, 0.8], [-5.6, -5, 0.5]] },
  { nome: 'controviale di corso Trapani', w: 5, corsie: 1, bocca: [0, 1], strisce: [[2.5, 4.5, 'P'], [4.5, 8, 'M'], [-8.9, -2.5, 'B'], [-12.6, -8.9, 'U'], [-13.6, -12.6, 'S'], [-21.9, -13.6, 'F'], [-22.9, -21.9, 'S'], [-31.3, -22.9, 'F'], [-32.5, -31.3, 'S'], [-36.2, -32.5, 'U'], [-39.9, -36.2, 'B'], [-44.9, -39.9, 'A', 1], [-47.5, -44.9, 'M']], filari: [[-5.7, 8.5, 15, 1], [-38, 8.5, 15, 0]], auto: [[3.5, 1, 0.75], [-43.9, -1, 0.7]], lampioni: [[4.9, 30, -1]], gente: [[5, 6.8, 1], [-3.9, -2.9, 0.7]] },
  { nome: 'piazza Rivoli', w: 8.4, corsie: 2, strisce: [[-20, -4.2, 'V'], [4.2, 8.6, 'M']], filari: [[-8, 8, 12, 1], [-16, 9, 13, 0]], gente: [[4.8, 7.4, 1], [-6, -4.8, 1]] },
  { nome: 'controviale di corso Lecce', w: 5, corsie: 1, bocca: [1, 0], strisce: [[2.5, 8.4, 'M'], [2.9, 5.4, 'C'], [-7.5, -2.5, 'B'], [-11.3, -7.5, 'U'], [-12.3, -11.3, 'S'], [-20.1, -12.3, 'F'], [-21.1, -20.1, 'S'], [-28.9, -21.1, 'F'], [-30.8, -28.9, 'S'], [-34.6, -30.8, 'U'], [-38.2, -34.6, 'B'], [-43.3, -38.2, 'A', 1], [-48.6, -43.3, 'M'], [-45.8, -43.6, 'C']], filari: [[-5, 8, 14, 1], [-36.4, 8, 14, 0]], auto: [[-42.3, -1, 0.7]], lampioni: [[5.8, 30, -1]], gente: [[5.4, 7.2, 1], [-3.9, -2.9, 0.7]] },
  { nome: 'corso Lecce', w: 7, corsie: 2, strisce: [[-5.2, -3.5, 'S'], [-12.2, -5.2, 'A', 2], [-22.3, -12.2, 'B'], [-26.9, -22.3, 'A', 1], [-29.5, -26.9, 'C'], [-33, -29.5, 'M'], [3.5, 12.6, 'B'], [12.6, 17.6, 'A', 1], [17.6, 18.7, 'M'], [18.7, 21.2, 'C'], [21.2, 24.6, 'M']], filari: [[6.7, 8, 14, 1], [11.1, 8, 14, 1], [-16.6, 8, 14, 0], [-20.8, 8, 14, 0]], auto: [[8.9, 1, 0.6], [16.6, 1, 0.8], [-18.7, -1, 0.6], [-25.9, -1, 0.6]], lampioni: [[4.2, 34, -1], [-12.8, 34, 1]], gente: [[4, 6, 1], [-4.9, -3.9, 0.7]] },
  { nome: 'corso Potenza', w: 9.6, corsie: 3, strisce: [[-7.9, -4.8, 'V'], [-17.5, -7.9, 'A', 3], [-24.8, -17.5, 'B'], [-29.8, -24.8, 'A', 1], [-34, -29.8, 'M'], [4.8, 11.4, 'B'], [11.4, 16.2, 'A', 1], [16.2, 18.7, 'C'], [18.7, 22.5, 'M']], filari: [[7, 8, 15, 1], [-6.35, 8, 12, 1], [-19.5, 8, 15, 0], [-23.4, 8, 15, 0]], auto: [[9.6, 1, 0.65], [-21.4, -1, 0.65], [-28.8, -1, 0.8]], lampioni: [[5.4, 34, -1], [-18, 34, 1]], gente: [[5.2, 7.6, 1], [-7.4, -5.2, 0.7]] },
  { nome: 'ponte sulla Dora', w: 9.6, corsie: 3, strisce: [[-7.9, -4.8, 'S'], [-17.5, -7.9, 'A', 3], [-22, -17.5, 'M'], [4.8, 9.5, 'M']], muri: [-22.2, 9.7], gente: [[5.4, 8.6, 1], [-7.2, -5.2, 0.6]] },
  { nome: 'corso Potenza nord', w: 9.6, corsie: 3, strisce: [[-7, -4.8, 'V'], [-16.6, -7, 'A', 3], [-23.2, -16.6, 'B'], [-28.2, -23.2, 'A', 1], [-30.9, -28.5, 'C'], [-34, -30.9, 'M'], [4.8, 11.8, 'B'], [11.8, 16.8, 'A', 1], [16.8, 19.3, 'C'], [19.3, 23, 'M']], filari: [[6.5, 8, 14, 1], [10.7, 8, 13, 1], [-18.2, 8, 14, 0], [-22, 8, 13, 0]], auto: [[8.7, 1, 0.55], [15.7, 1, 0.8], [-20.1, -1, 0.6], [-27.2, -1, 0.8]], lampioni: [[5.4, 34, -1], [-17.1, 34, 1]], gente: [[5.2, 7.6, 1], [-6.6, -5.2, 0.7]] },
  { nome: 'largo Grosseto', w: 7, corsie: 2, bocca: [0, 1], strisce: [[3.5, 7.6, 'M'], [-6.2, -3.5, 'V'], [-13.8, -6.2, 'F']], lampioni: [[4.1, 30, -1]], gente: [[4.2, 6.8, 1], [-4.8, -3.9, 0.7]] },
  { nome: 'corso Grosseto', w: 7, corsie: 2, strisce: [[-12.7, -3.5, 'V'], [-9.2, -7, 'C'], [-19.7, -12.7, 'A', 2], [-26, -19.7, 'V'], [-31.2, -26, 'A', 1], [-35, -31.2, 'M'], [3.5, 8.9, 'V'], [8.9, 13.9, 'A', 1], [13.9, 17.8, 'M']], auto: [[12.9, 1, 0.8], [-30.2, -1, 0.8]], lampioni: [[4.1, 34, -1], [-20.2, 34, 1]], gente: [[4, 6, 1], [-5, -3.9, 0.7]] },
  { nome: 'corso Grosseto alberato', w: 7, corsie: 2, strisce: [[-12.7, -3.5, 'V'], [-19.7, -12.7, 'A', 2], [-26, -19.7, 'B'], [-31.2, -26, 'A', 1], [-35, -31.2, 'M'], [3.5, 8.9, 'B'], [8.9, 13.9, 'A', 1], [13.9, 17.8, 'M']], filari: [[6.3, 8, 15, 1], [-5.4, 8.5, 13, 1], [-21.4, 8, 15, 0], [-24.8, 8, 15, 0]], auto: [[12.9, 1, 0.7], [-30.2, -1, 0.7]], lampioni: [[4.1, 34, -1], [-20.2, 34, 1]], gente: [[4, 6, 1], [-5, -3.9, 0.7]] },
  { nome: 'corso Grosseto, rampa del sottopasso', w: 7.8, corsie: 2, bocca: [0, 1], strisce: [[3.9, 8, 'M'], [-6.6, -3.9, 'S'], [-17.6, -6.6, 'F'], [-19, -17.6, 'S'], [-28.4, -19, 'F'], [-37.2, -29.4, 'A', 2], [-45.5, -37.2, 'B']], filari: [[-39.4, 8, 15, 0], [-43.6, 8, 15, 0]], lampioni: [[4.5, 32, -1]], gente: [[4.6, 7.2, 1], [-6, -4.4, 0.7]] },
  { nome: 'corso Grosseto, sopra il sottopasso', w: 7.8, corsie: 2, strisce: [[3.9, 8, 'M'], [-7.4, -3.9, 'V'], [-34.6, -31, 'V'], [-42.6, -34.6, 'A', 2], [-46, -42.6, 'M']], filari: [[-5.8, 12, 8, 1]], auto: [[-11.6, 0, 0.75], [-18.4, 0, 0.7], [-27.4, 0, 0.6]], lampioni: [[4.5, 32, -1]], gente: [[4.6, 7.2, 1], [-5.2, -4.3, 0.7]] },
  { nome: 'corso Grosseto, stadio', w: 9.6, corsie: 3, strisce: [[4.8, 10, 'V'], [-8.3, -4.8, 'B'], [-16.4, -8.3, 'A', 2], [-20.4, -16.4, 'V'], [-28, -20.4, 'A', 2], [-34, -28, 'B'], [-42, -34, 'A', 2], [-46, -42, 'M']], filari: [[-6.5, 8, 11, 1], [-31.4, 8, 11, 0]], lampioni: [[5.6, 32, -1]], gente: [[5.3, 8, 1], [-6, -5.2, 0.6]] },
  { nome: 'corso Gaetano Scirea', w: 7, corsie: 2, strisce: [[3.5, 11, 'V'], [-12, -3.5, 'V']], lampioni: [[4.6, 32, -1]], gente: [[4.1, 6.4, 1], [-5.8, -4, 0.9]] },
  { nome: 'viale dello stadio', w: 6.4, corsie: 0, strisce: [[3.2, 6.4, 'M'], [-6.4, -3.2, 'M']], larga: [-18, 18], auto: [[9.6, 0, 0.8], [15, 0, 0.8], [-9.6, 0, 0.8], [-15, 0, 0.8]], lampioni: [[6, 30, -1]], gente: [[3.6, 6, 1], [-6, -3.6, 1]] },
  { nome: 'corso Lecce alla Pellerina', w: 7, corsie: 2, strisce: [[-8.7, -3.5, 'V'], [-15.7, -8.7, 'A', 2], [-22.9, -15.7, 'B'], [-28, -22.9, 'A', 1], [-34, -28, 'M'], [-31.4, -29, 'C'], [3.5, 11.4, 'B'], [11.4, 16.5, 'A', 1], [16.5, 24.6, 'M'], [19.6, 22.1, 'C']], filari: [[6, 8, 14, 1], [9.6, 8, 14, 1], [-6.1, 10, 8, 1], [-17.6, 8, 16, 0], [-21.3, 8, 16, 0]], auto: [[15.4, 1, 0.12], [-19.4, -1, 0.4]], lampioni: [[17.2, 30, -1], [-16.3, 34, 1]], gente: [[4, 6, 1], [-5.2, -3.9, 0.7]] },
  { nome: 'via Filadelfia, tra Olimpico e palazzetto', w: 9.6, corsie: 0, strisce: [[-13.6, -10, 'M'], [-10, -4.8, 'P'], [4.8, 6.9, 'P'], [6.9, 10.8, 'M'], [7.3, 9.9, 'C']], auto: [[-7.35, 0, 0.9], [5.9, 1, 0.8]], lampioni: [[10.3, 32, -1]], gente: [[7.4, 9.8, 1], [-11.6, -10.4, 0.9]] },
];
for (const v of VIALI) if (v) { const s = v.strisce; v.L = v.larga?.[0] ?? Math.min(-v.w / 2, ...s.map(q => q[0])); v.D = v.larga?.[1] ?? Math.max(v.w / 2, ...s.map(q => q[1])); v.nodi = [1, -1].map(e => [[e * v.w / 2, -1], ...s.filter(q => q[2] === 'A').map((q, g) => [q, g]).filter(([q]) => q[0] * e > 0).sort((a, b) => e * (a[0][0] - b[0][0])).flatMap(([q, g]) => (e > 0 ? [[q[0], g], [q[1], g]] : [[q[1], g], [q[0], g]]))]); }

// I due viaggi tra uno stadio e l'altro. pezzi: [linea, sezione, metri senza sezione all'inizio e alla fine, da e a che metro della linea], perché agli angoli comanda la mappa.
// sposta: [metri, scarto a destra]. Le strade di OpenStreetMap e i palazzi vengono da rilievi diversi: dove la facciata finirebbe sulla carreggiata si torna in mezzo ai palazzi.
// quote: [metri, quota], dal modello del terreno senza palazzi e chiome: si scende e si risale il gradino della Dora.
const VIAGGI = [
  { pezzi: [['filadelfia', 1, 18, 8], ['gorizia', 2, 10, 24], ['filadelfia2', 24, 12, 66]], sposta: [[0, 0], [235, 0], [268, -1.2], [300, -1.2], [330, 0]], quote: [[0, 244.6], [316, 245], [810, 245.3]] },
  {
    pezzi: [['agnelli', 3, 40, 16], ['sebastopoli', 4, 22, 0], ['sebastopoli2', 5, 0, 24], ['siracusa', 6, 22, 0], ['ferrovia', 7, 0, 0], ['trapani', 6, 0, 4], ['rivoli', 8, 26, 6], ['rotonda', 9, 6, 3], ['rivoli2', 10, 14, 40], ['lecce', 11, 6, 0, 0, 800], ['lecce', 23, 0, 0, 800], ['potenza', 12, 0, 0], ['dora', 13, 0, 0], ['potenza2', 14, 0, 10], ['largo', 15, 30, 40], ['grosseto', 16, 22, 0], ['grosseto2', 17, 0, 0], ['rampa', 18, 0, 0], ['sosta', 19, 0, 0], ['grosseto3', 20, 0, 26], ['scirea', 21, 24, 20], ['accesso', 22, 14, 20]],
    quote: [[0, 246], [280, 248], [620, 251], [1060, 254.5], [1607, 258.3], [1995, 259.3], [2372, 260.4], [2630, 262], [3030, 263.6], [3610, 265.6], [3875, 266.3], [4040, 265.8], [4330, 264.6], [4700, 262.8], [5220, 262.2], [5355, 261.2], [5610, 258.8], [5830, 253.8], [6090, 245], [6170, 243], [6410, 240.6], [6568, 239.6], [6690, 240.2], [6890, 242], [7130, 248], [7345, 249.6], [7770, 249.4], [8390, 249.6], [8760, 251], [9430, 253], [9820, 255.3], [10290, 257.8], [10590, 259.3], [10783, 259.5]],
    sposta: [[0, 0], [280, -0.6], [300, -1.2], [380, -1.5], [440, -3], [547, -2.8], [600, -1.6], [660, -0.6], [697, -0.4], [950, -0.2], [1010, 0.7], [1045, 0.7], [1085, 0], [1125, 0.4], [1190, 1.1], [1265, 1.1], [1310, 1.6], [1360, 1.9], [1420, 3], [1455, 2.8], [1495, 1], [1545, 0.6], [1585, 0],
      [2990, 0], [3050, -1.5], [3185, -1.5], [3230, 0], [4310, 0], [4345, -1.2], [4401, -1.9], [4432, -1.7], [4537, -1.4], [4590, -2.3], [4632, -2], [4669, 0], [4735, 0], [4775, -0.9], [4926, -1.2], [4975, -0.3], [5000, 0], [6200, 0], [6250, -0.7], [6430, -0.7], [6480, 0]],
  },
];
// Quanto ogni carreggiata parallela sta più a destra o più a sinistra del disegno della sezione: per ogni pezzo e ogni striscia A, coppie [metri dal suo inizio, scarto]. Misurato sulla mappa.
const SCARTI = [[], [
  [[[56, -1.5], [72, -0.6], [88, -0.3], [248, 0.4]], [[56, -3], [72, -1.7], [248, 0.1]]],
  [[[24, -2.4], [184, -2], [344, -0.4], [408, -0.3]]],
  [[[8, -4.4], [24, -4.1], [40, -3.1], [88, -1.2], [104, -0.9], [264, -0.5], [376, -0.8], [472, 0.5], [568, 1], [760, -0.8], [872, -2.7]]],
  [[[24, -2], [200, -2], [232, -0.6], [408, -0.6], [712, 0]], [[104, -2.3], [232, -0.5], [408, -0.2], [584, -1.2], [696, -0.7], [712, 0.3]], [[40, 0.5], [56, 1.2], [216, 1], [232, 1.5], [280, 1.7], [552, 0.4], [680, 0.1], [712, -0.4]]],
  [[[8, -0.1], [24, -0.2]]],
  [[[8, 0.1], [56, -0.2], [296, -0.2], [312, 0.2], [456, 0.5], [648, -0.3], [712, 0.2], [984, 0.1], [1448, 0.6], [1528, -0.3], [1592, 0], [1624, 0], [1656, -0.4], [1912, -0.2]], [[8, 0.3], [264, 0.3], [472, -1.4], [488, -1.7], [520, -3.5], [536, -3.9], [648, -3.9], [664, -1], [776, -0.2], [984, -1.7], [1064, -0.9], [1160, -1.3], [1256, -0.2], [1352, -0.5], [1496, -0.1], [1640, -1.1], [1912, 1.7]], [[8, -1], [88, -0.1], [232, 0.6], [456, -0.1], [472, 0.8], [488, 1.2], [648, 1], [664, 1.8], [680, 1.8], [968, -0.5], [1304, -1.7], [1448, -1.7], [1464, -1.6], [1480, -0.9], [1512, -0.2], [1640, 0.1], [1912, 1.5]]],
  [[[56, 1.2], [152, -1.8], [232, -0.8], [328, -1.8], [344, -1.8], [360, -1.1]]],
  null,
  [[[24, -0.1], [232, -0.2], [248, -0.1], [264, 1.2]]],
  [[[8, 0.3], [168, 0.5], [600, -0.7], [680, 1], [696, 1], [792, -0.2]], [[8, 0.7], [168, 0.7], [328, -1.3], [408, -1.4], [488, 0.2], [600, 0.4], [696, 1.1], [792, 1]], [[8, 0.7], [184, 2.1], [328, -0.3], [616, 1], [696, 0.9], [792, -0.1]]],
  [[[8, 2.7], [40, 0.4], [56, 0.1], [312, -0.2]], [[8, 1.4], [40, -0.2], [56, -0.4], [248, 0.2], [312, -0.5]], [[8, 0.5], [24, -0.5], [40, -1], [264, 0.9], [312, 0.4]]],
  [[[8, 0.3], [72, -0.2], [392, 0.5]], [[8, 1.1], [72, 0], [184, 0], [280, 0.3], [312, 1.1], [392, 1.5]], [[8, 0.4], [56, 0.1], [392, 0]]],
  [[[8, 0.5], [40, 0.5]]],
  [[[8, -0.5], [136, -0.2], [424, -0.3], [520, 0.5], [632, 0.6], [696, 2], [728, 1.8], [776, -0.5], [1112, 0.5], [1160, 0.2], [1448, 0.3]], [[8, 0.5], [72, -0.3], [104, -0.3], [280, 1], [360, -0.7], [392, -1], [584, 0.9], [712, 0.4], [792, -0.8], [936, -1.3], [1128, -1], [1176, -1.3], [1368, -1], [1448, -0.4]], [[8, -0.6], [56, -2], [88, -2], [216, 0.4], [280, -0.1], [360, 0.5], [520, 0.2], [648, -0.6], [712, 1.4], [744, 1.2], [776, 0.5], [936, 0.9], [1128, 2.7], [1368, 2], [1448, 2.1]]],
  null,
  [[[24, -2.1], [40, 0.3], [56, 1.8], [72, 2.4], [88, 2.4], [136, 0.5], [152, 0.3], [264, -0.5], [328, -0.4]], [[88, 2.4], [104, 0.8], [136, 0.4], [184, 0.7], [328, -1]], [[40, 0.6], [56, -0.2], [88, -0.8], [232, -0.3], [328, -0.6]]],
  [[[8, -0.2], [120, 0.3], [152, 0.7], [168, 1.9], [184, 2.5], [296, 2.9], [344, 2.6]], [[8, -1.1], [120, -1], [312, 2], [344, 1.8]], [[8, -0.6], [120, 0], [152, 0.5], [312, 1.9], [328, 1.9], [344, 1.2]]],
  [[[8, 4.1], [24, 2.5], [72, 0.2], [88, 0.1], [104, -0.6], [120, -2], [184, -4.1], [216, -4.5]]],
  [[[8, 0.5], [104, -0.2], [184, -1.5], [216, -1.1], [264, -1.3], [312, -0.8], [344, 0.5], [360, 0.7], [472, 0.5], [520, -0.3], [552, -0.4]]],
  [[[8, -2.4], [56, -2.3], [232, -0.3], [376, -0.4]], [[8, -0.7], [72, -0.7], [248, 0.4], [280, 0.2], [376, -1.3]], [[8, -1.1], [72, -1.2], [232, -0.3], [376, -0.9]]],
  null,
  null,
]];
export const lineare = (T, s) => { if (T.length < 2) return T[0]?.[1] ?? 0; let i = 0; while (i < T.length - 2 && T[i + 1][0] <= s) i++; const a = T[i], b = T[i + 1]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))); };
const K = 111195, taglia = (P, da, a) => { const out = []; let d = 0; for (let i = 0; i < P.length; i++) { const l = i ? haversine(P[i - 1][1], P[i - 1][0], P[i][1], P[i][0]) : 0, p = m => { const f = (m - d) / l; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; }; if (i && d < da && d + l > da) out.push(p(da)); if (i && d < a && d + l > a) out.push(p(a)); d += l; if (d >= da && d <= a) out.push(P[i]); } return out; };
// Un viaggio nel formato delle altre strade: punti con la quota ogni 25 metri al più, e tratti con larghezza e sezione.
export function viaggio(k) {
  const { pezzi, quote, sposta } = VIAGGI[k], Q = [], fine = [], ways = []; let d = 0; // punti: lon, lat, metri
  for (const [nome, , , , da = 0, a = 1e9] of pezzi) {
    const P = taglia(decodePolyline(LINEE[nome], 6), da, a); if (!Q.length) Q.push([...P[0], 0]);
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = haversine(a[1], a[0], b[1], b[0]), n = Math.max(1, Math.ceil(l / 25)); for (let j = 1; j <= n; j++) { const f = j / n; Q.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, d + l * f]); } d += l; } fine.push(Q.length - 1);
  }
  const points = Q.map(([lon, lat, m], i) => { const e = lineare(sposta, m), a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], c = Math.cos(lat * Math.PI / 180), x = (b[0] - a[0]) * c, y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [lon + e * y / l / K / c, lat - e * x / l / K, lineare(quote, m)]; });
  let i = 1, m = 0; pezzi.forEach(([nome, v, m0, m1], n) => { for (; i <= fine[n]; i++) m += haversine(points[i - 1][1], points[i - 1][0], points[i][1], points[i][0]); ways.push({ to: m, cls: 'residential', surface: 'asphalt', w: VIALI[v].w, viale: v, m: [m0, m1], bridge: nome === 'dora', scarti: SCARTI[k]?.[n] || undefined }); });
  return { points, ways, eleFrom: 'router' };
}

// Dove la gente si accalca dietro le transenne: [lon, lat, raggio in metri, colori]. Colori: 0 di tutti, 1 granata, 2 bianconeri.
export const FOLLE = [
  [7.6577, 45.03765, 120, 1], [7.6512, 45.0399, 120, 1], [7.6490, 45.0427, 130, 1], [7.6496, 45.0438, 60, 1], [7.6455, 45.0452, 110, 0], [7.6346, 45.0490, 70, 0], [7.6350, 45.0582, 80, 0], [7.6386, 45.0690, 70, 0],
  [7.6434, 45.0752, 120, 0], [7.6516, 45.0873, 70, 0], [7.6539, 45.0908, 60, 0], [7.6581, 45.0970, 90, 0], [7.6632, 45.1052, 70, 0], [7.6480, 45.1064, 60, 0], [7.6386, 45.1070, 90, 2], [7.6384, 45.1089, 170, 2],
];
// Gli archi di tela dei quartieri attraversati: [lon, lat, scritta con il nome, scritta senza].
export const ARCHI = [
  [7.6560, 45.0382, '{N}, FILADELFIA È CON TE', 'FILADELFIA È CON TE'], [7.6440, 45.0457, 'SANTA RITA SPINGE {N}', 'SANTA RITA SPINGE'], [7.6351, 45.0592, 'SAN PAOLO C\'È! VAI {N}', 'SAN PAOLO C\'È!'], [7.6374, 45.0662, 'POZZO STRADA TIFA {N}', 'POZZO STRADA TIFA'],
  [7.6479, 45.0818, 'PARELLA E CAMPIDOGLIO CON {N}', 'PARELLA E CAMPIDOGLIO'], [7.6572, 45.0957, 'LUCENTO DICE: DAI {N}!', 'LUCENTO DICE: DAI!'], [7.6562, 45.1058, 'MADONNA DI CAMPAGNA PER {N}', 'MADONNA DI CAMPAGNA'], [7.6424, 45.1067, '{N}, LO STADIO TI ASPETTA', 'LO STADIO TI ASPETTA'],
];
// Edifici che si riconoscono: posizione, tipo, misure.
export const LUOGHI = [
  { tipo: 'arena', lon: 7.65223, lat: 45.04155, nome: 'Inalpi Arena' }, { tipo: 'palazzetto', lon: 7.63242, lat: 45.05768, r: 55, nome: 'Palazzetto Gianni Asti' }, { tipo: 'chiesa', lon: 7.64694, lat: 45.04600, nome: 'Santa Rita da Cascia' },
];
