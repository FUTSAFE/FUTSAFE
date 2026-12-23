// Garage: colori, maglia e corporatura, con il ciclista in 3D da girare con il dito.
import * as THREE from 'three';
import { conNome, Rider } from '../rider.js';
import { settings } from '../store.js';
import { $, el, esc } from './fmt.js';

const P = {
  pelle: ['Pelle', ['#f5d3b3', '#e8b48c', '#d9a07a', '#b97c55', '#8a5638', '#5d3a28']], capelli: ['Capelli', ['#1d1713', '#3a2a1e', '#7a4d28', '#c9a066', '#a8452a', '#a9a9a6']],
  maglia: ['Maglia', ['#ffffff', '#111111', '#c8102e', '#0b57a4', '#1e9e8a', '#007a4b', '#f2c200', '#ef8fb0', '#7a4fb0'], 1], maglia2: ['Secondo colore', ['#111111', '#ffffff', '#c8102e', '#0b57a4', '#1e9e8a', '#007a4b', '#f2c200', '#ef8fb0', '#7a4fb0'], 1],
  pantaloni: ['Pantaloncini', ['#15171a', '#ffffff', '#0f2f5c', '#5a1420', '#24483a'], 1], casco: ['Casco', ['#f2f2f0', '#15171a', '#c8102e', '#0b57a4', '#f2c200', '#1e9e8a'], 1], scarpe: ['Scarpe', ['#f4f4f2', '#15171a', '#c8102e', '#f2c200'], 1], calze: ['Calze', ['#ffffff', '#15171a', '#c8102e', '#0b57a4', '#f2c200'], 1],
  occhiali: ['Occhiali', ['#1d232b', '#a03a1e', '#1f5f8a', '#2c7a4b']], telaio: ['Telaio', ['#0b57a4', '#15171a', '#f2f2f0', '#c8102e', '#1e9e8a', '#f2c200', '#7a4fb0', '#8d9399'], 1], cerchi: ['Cerchi', ['#26282c', '#b9bec3', '#c8102e', '#0b57a4'], 1],
};
const M = ['Tinta unita', 'Fascia', 'Righe', 'Metà e metà', 'Banda obliqua', 'Pois', 'Spalle a contrasto'];
const MS = (a, b) => [`<rect width="50" height="50" fill="${a}"/>`, `<rect width="50" height="50" fill="${a}"/><rect y="18" width="50" height="14" fill="${b}"/>`, `<rect width="50" height="50" fill="${a}"/>${[4, 18, 32, 46].map(x => `<rect x="${x}" width="7" height="50" fill="${b}"/>`).join('')}`, `<rect width="25" height="50" fill="${a}"/><rect x="25" width="25" height="50" fill="${b}"/>`, `<rect width="50" height="50" fill="${a}"/><path d="M0 34L50 2V20L0 52z" fill="${b}"/>`, `<rect width="50" height="50" fill="${a}"/>${[[12, 12], [38, 12], [25, 25], [12, 38], [38, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${b}"/>`).join('')}`, `<rect width="50" height="50" fill="${a}"/><rect width="50" height="20" fill="${b}"/>`];
let ctx, G = null, raf = 0, on = false; const vestito = () => conNome(settings.get('look'), settings.get('atleta'));
export function init(c) { ctx = c; }
function controls() {
  const k = settings.get('look'), a = settings.get('atleta'), box = $('#garage'); box.innerHTML = ''; const set = o => { settings.patch('look', o); G?.r.setLook(vestito()); controls(); };
  const row = (n, inner) => { const e = el(`<div class="tinta"><span>${n}</span><div></div></div>`); e.lastChild.append(...inner); box.append(e); return e; };
  const name = el(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${esc(a.nome)}" aria-label="Nome" autocomplete="off">`); name.onchange = () => { settings.patch('atleta', { nome: name.value.trim(), anonimo: !name.value.trim() }); set({}); }; row('Nome', [name]).querySelector('div').append(el('<small class="tenue">Lo trovi sui cartelloni, sull\'asfalto e sulla schiena della maglia.</small>'));
  const dorso = el(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${esc(k.nome ?? a.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`); dorso.onchange = () => { const v = dorso.value.trim(); set({ nome: v.toUpperCase() === (a.nome || '').toUpperCase() ? null : v }); }; row('Nome sulla maglia', [dorso]);
  const num = el(`<input type="text" maxlength="3" inputmode="numeric" value="${esc(k.numero)}" aria-label="Numero" style="width:96px">`); num.onchange = () => set({ numero: num.value.replace(/\D/g, '') }); row('Numero', [num]);
  const mot = el('<div class="motivi"></div>'); MS(k.maglia, k.maglia2).forEach((s, i) => { const b = el(`<button type="button" aria-label="${M[i]}" title="${M[i]}" aria-pressed="${k.motivo === i}"><svg viewBox="0 0 50 50">${s}</svg></button>`); b.onclick = () => set({ motivo: i }); mot.append(b); }); row('Disegno maglia', [mot]);
  for (const [q, [label, cols, free]] of Object.entries(P)) { const c = el('<div class="campioni"></div>'); for (const h of cols) { const b = el(`<button type="button" style="--t:${h}" aria-label="${label} ${h}" aria-pressed="${k[q] === h}"></button>`); b.onclick = () => set({ [q]: h }); c.append(b); } if (free) { const i = el(`<input type="color" value="${k[q]}" aria-label="${label}, altro colore">`); i.onchange = () => set({ [q]: i.value }); c.append(i); } row(label, [c]); }
  for (const [q, label] of [['corporatura', 'Corporatura'], ['altezza', 'Statura']]) { const i = el(`<input type="range" min="0" max="1" step="0.05" value="${k[q]}" aria-label="${label}">`); i.oninput = () => { settings.patch('look', { [q]: +i.value }); G?.r.setLook(vestito()); }; row(label, [i]); }
}
export function show() {
  controls(); const w = ctx.world(); on = true; $('#menu').classList.add('vetro'); $('#gl').classList.remove('spento');
  if (!G) { // piccolo studio: pavimento, fondale e luce
    const s = new THREE.Scene(), r = new Rider(w.shared, vestito()); s.add(r.group); const U = { uA: { value: new THREE.Vector3(0.80, 0.83, 0.85) }, uB: { value: new THREE.Vector3(0.62, 0.66, 0.69) } };
    const fl = new THREE.Mesh(new THREE.CircleGeometry(40, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: U, vertexShader: 'out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }' })); s.add(fl);
    G = { s, r, cam: new THREE.PerspectiveCamera(34, 1, 0.1, 80), a: 0.75, h: 0.32, va: 0.25 }; const v = $('#vetrina'); let last = null; v.onpointerdown = e => { last = [e.clientX, e.clientY]; v.setPointerCapture(e.pointerId); G.va = 0; }; v.onpointermove = e => { if (!last) return; G.a -= (e.clientX - last[0]) * 0.009; G.h = Math.max(0.05, Math.min(1.2, G.h + (e.clientY - last[1]) * 0.005)); last = [e.clientX, e.clientY]; }; v.onpointerup = v.onpointercancel = () => { last = null; };
  }
  G.r.setLook(vestito()); G.light = w.lightName; w.setLight('giorno'); let t0 = performance.now(); const loop = now => { if (!on) return; raf = requestAnimationFrame(loop); if (now - t0 < 30) return; const dt = Math.min(0.05, (now - t0) / 1000); t0 = now; render(w, dt); }; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
export function render(w, dt) {
  const R = w.renderer, b = $('#vetrina').getBoundingClientRect(), H = innerHeight; G.a += G.va * dt; G.r.pose(dt, 7, 74); G.r.place(0, 0, 0, 0, -1, 0, 0); const d = 4.5, c = G.cam; c.aspect = b.width / b.height; c.fov = c.aspect < 0.9 ? 46 : 34; c.position.set(Math.sin(G.a) * d * Math.cos(G.h), 0.85 + Math.sin(G.h) * d, Math.cos(G.a) * d * Math.cos(G.h)); c.lookAt(0, 0.84, 0); c.updateProjectionMatrix();
  R.setScissorTest(false); R.setClearColor(0xccd4d9, 1); R.setViewport(b.left, H - b.bottom, b.width, b.height); R.clear(true, true, true); R.render(G.s, c); R.setViewport(0, 0, innerWidth, innerHeight);
}
export function hide() { if (!on) return; on = false; cancelAnimationFrame(raf); $('#menu').classList.remove('vetro'); $('#gl').classList.add('spento'); ctx.world().setLight(settings.get('corsa').luce); }
