// Luci del giorno e visuali: solo dati, usati anche dal menu prima che si carichi la grafica 3D.
export const LIGHTS = {
  mattina: { name: 'Mattina', el: 34, az: 118, sun: ['#ffe6bd', 0.56], sky: ['#e3ebf7', 0.80], gnd: ['#c9c2ad', 0.60], fog: '#bcd3e8', fogSun: '#f6ead3', top: '#3f7fc4', hor: '#c9deec', disc: '#fff3d6', cloud: 0.02, shadow: 0.42, night: 0, haze: [0.80, 1 / 8600] },
  giorno: { name: 'Mezzogiorno', el: 56, az: 188, sun: ['#fff5e3', 0.50], sky: ['#ebf1f9', 0.82], gnd: ['#c8c4b4', 0.64], fog: '#c2d8ea', fogSun: '#eef0ea', top: '#2f74c0', hor: '#bfd8ea', disc: '#fffaf0', cloud: -0.02, shadow: 0.44, night: 0, haze: [0.80, 1 / 9000] },
  sera: { name: 'Tramonto', el: 13, az: 262, sun: ['#ffab60', 0.78], sky: ['#c9c8e2', 0.70], gnd: ['#b09a98', 0.54], fog: '#d9bfae', fogSun: '#ffc78a', top: '#46619e', hor: '#f0bd8f', disc: '#ffd9a0', cloud: 0.07, shadow: 0.34, night: 0.35, haze: [0.86, 1 / 6400] },
};
export function sunVector(name) { const l = LIGHTS[name] || LIGHTS.mattina, e = l.el * Math.PI / 180, a = l.az * Math.PI / 180; return { x: Math.sin(a) * Math.cos(e), y: Math.sin(e), z: -Math.cos(a) * Math.cos(e), cot: Math.min(3.2, 1 / Math.tan(e)) }; }
export const CAMERAS = ['Dietro', 'Dall\'alto', 'Dal manubrio', 'Di fianco', 'Di fronte'];
