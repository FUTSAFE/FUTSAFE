// Percorsi pronti: punti di passaggio [lon, lat]. La strada la calcola BRouter sulle mappe OpenStreetMap.
export const PRESETS = [
  { gruppo: 'Torino' },
  { key: 'superga', name: 'Superga', da: 'da Sassi', km: 4.9, pts: [[7.7311, 45.0803], [7.7673, 45.0803]] },
  { key: 'maddalena', name: 'Colle della Maddalena', da: 'da Torino', km: 7, pts: [[7.6975, 45.0617], [7.7217, 45.0309]] },
  { key: 'po', name: 'Lungo il Po', da: 'Valentino – Vallere e ritorno', km: 10, pts: [[7.6867, 45.0530], [7.6690, 45.0150]], loop: true, profile: 'trekking' },
  { gruppo: 'Salite celebri', celebre: true },
  { key: 'finestre', name: 'Colle delle Finestre', da: 'da Susa', km: 19, celebre: true, pts: [[7.0466, 45.1372], [7.0533, 45.0722]], profile: 'trekking' },
  { key: 'stelvio', name: 'Passo dello Stelvio', da: 'da Prato', km: 25, celebre: true, pts: [[10.5915, 46.6185], [10.4533, 46.5287]] },
  { key: 'mortirolo', name: 'Mortirolo', da: 'da Mazzo', km: 12, celebre: true, pts: [[10.2573, 46.2607], [10.2978, 46.2490]] },
  { key: 'ghisallo', name: 'Ghisallo', da: 'da Bellagio', km: 11, celebre: true, pts: [[9.2590, 45.9847], [9.2674, 45.9236]] },
  { key: 'alpe', name: 'Alpe d\'Huez', da: 'da Bourg-d\'Oisans', km: 14, celebre: true, pts: [[6.0385, 45.0625], [6.0685, 45.0920]] },
  { key: 'ventoux', name: 'Mont Ventoux', da: 'da Bédoin', km: 21, celebre: true, pts: [[5.1802, 44.1245], [5.2785, 44.1738]] },
  { gruppo: 'Giri da corsa' },
  { key: 'sella', name: 'Sellaronda', da: 'quattro passi da Corvara', km: 52, pts: [[11.8735, 46.5497], [11.8080, 46.5497], [11.7573, 46.5088], [11.8143, 46.4878]], loop: true },
  { key: 'poggio', name: 'Finale della Sanremo', da: 'Cipressa e Poggio', km: 24, pts: [[7.9640, 43.8547], [7.9310, 43.8520], [7.8110, 43.8310], [7.7757, 43.8163]] },
  { key: 'roma', name: 'Roma, Fori e Appia Antica', da: 'anello dal Colosseo', km: 12, pts: [[12.4930, 41.8896], [12.5190, 41.8560], [12.5060, 41.8720]], loop: true, profile: 'trekking' },
];
