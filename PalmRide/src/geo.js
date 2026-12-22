// Proiezioni e distanze. Il mondo 3D usa metri di Mercatore scalati alla latitudine
// di partenza: le tile diventano semplici trasformazioni lineari.
export const R = 6378137;
export const CIRC = 2 * Math.PI * R;
const D2R = Math.PI / 180;

export const mercX = lon => R * lon * D2R;
export const mercY = lat => R * Math.log(Math.tan(Math.PI / 4 + lat * D2R / 2));
export const lonOf = mx => mx / R / D2R;
export const latOf = my => (2 * Math.atan(Math.exp(my / R)) - Math.PI / 2) / D2R;

export function haversine(lat1, lon1, lat2, lon2) {
  const a = Math.sin((lat2 - lat1) * D2R / 2), b = Math.sin((lon2 - lon1) * D2R / 2);
  const h = a * a + Math.cos(lat1 * D2R) * Math.cos(lat2 * D2R) * b * b;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
}

// Sistema locale: x verso est, z verso sud, y in alto.
export function makeFrame(lon0, lat0) {
  const mx0 = mercX(lon0), my0 = mercY(lat0), k = Math.cos(lat0 * D2R);
  return {
    lon0, lat0, mx0, my0, k,
    x: lon => (mercX(lon) - mx0) * k,
    z: lat => -(mercY(lat) - my0) * k,
    lon: x => lonOf(x / k + mx0),
    lat: z => latOf(-z / k + my0),
  };
}

// Tile XYZ → mondo: angolo nord-ovest e lato in metri del mondo.
export function tileRect(frame, z, tx, ty) {
  const size = CIRC / 2 ** z;
  return {
    x: (tx * size - CIRC / 2 - frame.mx0) * frame.k,
    z: -(CIRC / 2 - ty * size - frame.my0) * frame.k,
    size: size * frame.k,
  };
}
export function tileAt(frame, z, x, zz) {
  const size = CIRC / 2 ** z;
  return [
    (x / frame.k + frame.mx0 + CIRC / 2) / size,
    (CIRC / 2 - (-zz / frame.k + frame.my0)) / size,
  ];
}
export const lonLatToTile = (lon, lat, z) => {
  const n = 2 ** z;
  return [(lon + 180) / 360 * n, (1 - Math.log(Math.tan(lat * D2R) + 1 / Math.cos(lat * D2R)) / Math.PI) / 2 * n];
};

// Polyline codificata (formato Google, usata da Strava).
export function decodePolyline(str, precision = 5) {
  const out = [], f = 10 ** precision;
  let i = 0, lat = 0, lon = 0;
  while (i < str.length) {
    for (let k = 0; k < 2; k++) {
      let shift = 0, res = 0, b;
      do { b = str.charCodeAt(i++) - 63; res |= (b & 31) << shift; shift += 5; } while (b >= 32);
      const d = res & 1 ? ~(res >> 1) : res >> 1;
      if (k) lon += d; else lat += d;
    }
    out.push([lon / f, lat / f]);
  }
  return out;
}
