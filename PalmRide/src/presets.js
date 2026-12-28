// Percorsi pronti: punti di passaggio [lon, lat]. La strada la calcola BRouter sulle mappe OpenStreetMap; stadi, circuiti, salite e ciclabili di Torino, giro dei tre stadi, giri di Roma e Alassio-Sanremo hanno la loro.
// Dove il calcolo sceglierebbe sentieri o scorciatoie, i punti in più stanno sui tornanti della strada vera e il profilo 'car-eco' resta sull'asfalto.
export const PRESETS = [
  { gruppo: 'Torino' },
  { key: 'superga', name: 'Superga', da: 'da Sassi alla Basilica', km: 4.9, torino: 'superga' },
  { key: 'maddalena', name: 'Colle della Maddalena', da: 'dalla Gran Madre al Faro della Vittoria', km: 7, torino: 'maddalena' },
  { key: 'po-sud', name: 'Ciclabile del Po, sud', da: 'da Piazza Vittorio a Moncalieri', km: 8.5, torino: 'po-sud' },
  { key: 'po-nord', name: 'Ciclabile del Po, nord', da: 'da Piazza Vittorio a San Mauro', km: 9, torino: 'po-nord' },
  { gruppo: 'Stadi di Torino' },
  { key: 'tre-stadi', name: 'Giro dei tre stadi', da: 'Filadelfia, Olimpico, Allianz', km: 13.5, tappe: [
    { stadio: 'filadelfia', a: 'S', giri: 1.25 }, { torino: 0, v: 1 }, { stadio: 'olimpico', da: 'S', a: 'W', giri: 1.75 }, { torino: 1, v: 1 }, { stadio: 'allianz', da: 'W', giri: 1.5 }] }, // le strade sono in torino.js; v cambia quando cambiano
  { key: 'olimpico', name: 'Stadio Olimpico', da: 'giro di pista, Grande Torino', km: 0.4, stadio: 'olimpico' },
  { key: 'allianz', name: 'Allianz Stadium', da: 'giro di campo', km: 0.4, stadio: 'allianz' },
  { key: 'filadelfia', name: 'Stadio Filadelfia', da: 'giro di campo', km: 0.4, stadio: 'filadelfia' },
  { gruppo: 'Circuiti' },
  { key: 'montecarlo', name: 'Monte Carlo F1', da: 'il giro del Gran Premio', km: 3.3, circuito: 'montecarlo' },
  { gruppo: 'Roma' },
  { key: 'vaticano-olimpico', name: 'Dal Vaticano all\'Olimpico', da: 'Foro Italico e pista, fino alla Curva Sud', km: 7.3, roma: 'olimpico' },
  { key: 'giro-roma', name: 'Vaticano, Olimpico e Fori', da: 'anello da San Pietro', km: 18.8, roma: true }, // la strada e i monumenti sono in roma.js
  { key: 'roma', name: 'Roma, Fori e Appia Antica', da: 'anello dal Colosseo', km: 12, pts: [[12.4930, 41.8896], [12.5190, 41.8560], [12.5060, 41.8720]], loop: true, profile: 'trekking' },
  { gruppo: 'Salite celebri', celebre: true },
  { key: 'finestre', name: 'Colle delle Finestre', da: 'da Susa', km: 18, celebre: true, pts: [[7.0590, 45.1345], [7.0655, 45.1305], [7.0677, 45.1234], [7.06195, 45.1106], [7.06275, 45.1099], [7.06264, 45.1092], [7.05335, 45.07205]], profile: 'trekking' },
  { key: 'stelvio', name: 'Passo dello Stelvio', da: 'da Prato', km: 25, celebre: true, pts: [[10.5915, 46.6185], [10.4533, 46.5287]], profile: 'car-eco' },
  { key: 'mortirolo', name: 'Mortirolo', da: 'da Mazzo', km: 12, celebre: true, pts: [[10.2543, 46.2580], [10.25779, 46.25095], [10.26254, 46.25369], [10.26471, 46.25533], [10.26712, 46.25882], [10.2978, 46.2490]], profile: 'car-eco' },
  { key: 'ghisallo', name: 'Ghisallo', da: 'da Bellagio', km: 11, celebre: true, pts: [[9.2590, 45.9847], [9.2674, 45.9236]] },
  { key: 'alpe', name: 'Alpe d\'Huez', da: 'da Bourg-d\'Oisans', km: 14, celebre: true, pts: [[6.0385, 45.0625], [6.0685, 45.0920]] },
  { key: 'ventoux', name: 'Mont Ventoux', da: 'da Bédoin', km: 21, celebre: true, pts: [[5.1802, 44.1245], [5.2785, 44.1738]], profile: 'car-eco' },
  { gruppo: 'Giri da corsa' },
  { key: 'alassio-sanremo', name: 'Da Alassio a Sanremo', da: 'i tre Capi, Cipressa, Poggio e via Roma', km: 57.7, costa: 'sanremo' }, // la strada e i luoghi sono in sanremo.js
  { key: 'sella', name: 'Sellaronda', da: 'quattro passi da Corvara', km: 52, pts: [[11.8735, 46.5497], [11.8080, 46.5497], [11.7573, 46.5088], [11.8143, 46.4878]], loop: true },
  { key: 'poggio', name: 'Finale della Sanremo', da: 'Cipressa e Poggio', km: 28, profile: 'car-eco', pts: [[7.9667, 43.8576], [7.9568, 43.85725], [7.9500, 43.85777], [7.95475, 43.85279], [7.95034, 43.85234], [7.94419, 43.85663], [7.94133, 43.85656], [7.92762, 43.8500], [7.93517, 43.84938], [7.92968, 43.84737], [7.8311, 43.81664], [7.82346, 43.82051], [7.82957, 43.8180], [7.83043, 43.82043], [7.80955, 43.82871], [7.7769, 43.81632]] },
];
