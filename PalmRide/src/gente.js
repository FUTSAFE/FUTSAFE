// Persone a figura intera: calciatori, arbitro, addetti, meccanici, commissari. Una geometria sola, ripetuta dalla scheda grafica; la corsa si calcola nei vertici.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { nera, Ripeti, SCHIACCIA } from './ripeti.js';

const ANCA = 0.93, GINOCCHIO = 0.49, SPALLA = 1.43, GOMITO = 1.155;
// Parti: 0 busto e testa, 1–2 coscia e gamba sinistra, 3–4 destra, 5–6 braccio e avambraccio sinistro, 7–8 destro. Tinte: 0 pelle, 1 maglia, 2 calzoncini, 3 calzettoni, 4 scarpe, 5 capelli.
export function figura(ombra = false) {
  const P = [], S = [], I = [];
  const pezzo = (parte, lati, giri, sopra = true) => { // anelli dal basso in alto: [y, x, z, raggio x, raggio z, tinta]
    const L = ombra ? Math.min(4, lati) : lati, R = ombra ? [giri[0], giri[giri.length - 1]] : giri; let o = P.length / 3;
    R.forEach(([y, cx, cz, rx, rz, t], j) => {
      const doppio = j && R[j - 1][5] !== t && j < R.length - 1; for (let q = 0; q < (doppio ? 2 : 1); q++) for (let k = 0; k < L; k++) { const a = (k + 0.5) / L * 2 * Math.PI; P.push(cx + Math.sin(a) * rx, y, cz + Math.cos(a) * rz); S.push(parte, doppio && !q ? R[j - 1][5] : t, 0, 0); } // al cambio di tinta l'anello si raddoppia: bordo netto
      if (j) for (let k = 0; k < L; k++) { const a = o - L + k, b = o - L + (k + 1) % L; I.push(a, b, a + L, b, b + L, a + L); } o += (doppio ? 2 : 1) * L;
    });
    if (ombra || !sopra) return; const cima = P.length / 3, [y, cx, cz, , , t] = R[R.length - 1]; P.push(cx, y + 0.012, cz); S.push(parte, t, 0, 0); for (let k = 0; k < L; k++) I.push(cima - L + k, cima - L + (k + 1) % L, cima);
  };
  pezzo(0, 6, [[0.86, 0, 0, 0.165, 0.120, 2], [1.02, 0, 0, 0.160, 0.115, 1], [1.38, 0, 0, 0.205, 0.120, 1], [1.48, 0, -0.005, 0.085, 0.070, 1]]);
  pezzo(0, 6, [[1.45, 0, 0, 0.054, 0.056, 0], [1.555, 0, 0.004, 0.050, 0.055, 0], [1.585, 0, 0.022, 0.066, 0.084, 0], [1.705, 0, 0.014, 0.084, 0.104, 5], [1.785, 0, -0.002, 0.056, 0.070, 5]]);
  for (const [e, p] of [[-1, 1], [1, 3]]) {
    const x = e * 0.095; pezzo(p, 5, [[0.47, x, 0.004, 0.058, 0.062, 0], [0.64, x, 0, 0.098, 0.102, 2], [0.93, x * 0.95, 0, 0.104, 0.114, 2]]);
    pezzo(p + 1, 5, [[0.07, x, -0.012, 0.040, 0.044, 3], [0.32, x, -0.016, 0.056, 0.064, 3], [0.50, x, 0.002, 0.058, 0.062, 0]], false); pezzo(p + 1, 4, [[0.0, x, 0.050, 0.060, 0.175, 4], [0.10, x, 0.010, 0.050, 0.110, 4]]);
    const s = e * 0.215; pezzo(p + 4, 4, [[1.14, s * 1.07, 0, 0.044, 0.048, 0], [1.25, s * 1.04, 0, 0.064, 0.068, 1], [1.40, s * 0.94, 0, 0.064, 0.070, 1], [1.475, s * 0.80, 0, 0.040, 0.052, 1]]); pezzo(p + 5, 4, [[0.84, s * 1.10, 0.005, 0.030, 0.040, 0], [1.155, s * 1.07, 0, 0.044, 0.048, 0]], false);
  }
  const n = P.length / 3, N = new Float32Array(n * 3); for (let q = 0; q < I.length; q += 3) { const [a, b, c] = [I[q] * 3, I[q + 1] * 3, I[q + 2] * 3], u = [0, 1, 2].map(i => P[b + i] - P[a + i]), v = [0, 1, 2].map(i => P[c + i] - P[a + i]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const k of [a, b, c]) for (let i = 0; i < 3; i++) N[k + i] += x[i]; }
  const M = new Int8Array(n * 4); for (let i = 0; i < n; i++) { const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1; for (let k = 0; k < 3; k++) M[i * 4 + k] = N[i * 3 + k] / l * 127; } return { P: Float32Array.from(P), N: M, S: Uint8Array.from(S), I: Uint16Array.from(I) };
}
// iA: posizione e direzione. iB: fase della corsa, ampiezza (0 fermo … 1 corsa), braccia alzate, divisa + seme (la parte decimale sceglie pelle, capelli e statura).
const POSA = `in vec4 aP, iA, iB; const float AN=${ANCA}, GI=${GINOCCHIO}, SP=${SPALLA}, GO=${GOMITO};
vec3 gira(vec3 p, float y, float s, float c){ p.y-=y; return vec3(p.x, y+p.y*c-p.z*s, p.y*s+p.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5); float a=iB.y, g=iB.z, f=iB.x+((L==3||L==4||L==7||L==8)?3.14159:0.), s, c;
 if(L>0&&L<5){ float t=-(.10+.72*sin(f))*a; if(L==2||L==4){ float k=(.20+1.15*max(0.,cos(f)))*a; s=sin(k); c=cos(k); p=gira(p,GI,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,AN,s,c); n=gira(n,0.,s,c); }
 else if(L>4){ float t=mix(.75*sin(f)*a,-2.9,g), k=mix(-1.45*a-.12,-.2,g); if(L==6||L==8){ s=sin(k); c=cos(k); p=gira(p,GO,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,SP,s,c); n=gira(n,0.,s,c); }
 if(L==0||L>4){ s=sin(.16*a); c=cos(.16*a); p=gira(p,AN,s,c); n=gira(n,0.,s,c); } p.y+=abs(cos(iB.x))*.045*a+max(0.,sin(iB.x*1.3))*.22*step(.5,g); p*=.95+.09*fract(iB.w*3.);
 s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`;
const VERT = `${POSA} ${GLSL.lightDecl} ${GLSL.fogDecl} uniform vec3 uK[32]; uniform float uM[8]; out vec3 vL; out highp vec2 vR; flat out vec3 vC, vD; flat out float vT;
const vec3 PE[5]=vec3[5](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[5]=vec3[5](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.62,.48,.28));
void main(){ int t=int(aP.y+.5), k=int(iB.w); float r=fract(iB.w); vec3 p=position, n=normal; vR=vec2(position.x,position.y); posa(p,n); float m=uM[k]; bool tu=m>3.5; if(tu) m-=4.; vT=t==1?m:0.; vD=uK[k*4+1];
 vC=t==0?PE[int(r*4.99)]:t==5?CA[int(fract(r*13.)*4.99)]:t==1?uK[k*4]:t==2?uK[k*4+2]:t==3?uK[k*4+3]:vec3(.09,.09,.10)+(tu?0.:step(.6,fract(r*29.)))*vec3(.75,.78,.70); if(tu){ if(t==0&&aP.x>.5) vC=aP.x<4.5?uK[k*4+2]:uK[k*4]; else if(t==5) vC=vD; }
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
// Motivo della maglia: 0 tinta unita, 1 strisce verticali, 2 fascia orizzontale (gilet ad alta visibilità). Con 4 in più è una tuta: maniche e gambe lunghe, berretto.
const FRAG = `precision mediump float; in vec3 vL; in highp vec2 vR; flat in vec3 vC, vD; flat in float vT; in vec4 vFog; out vec4 o;
void main(){ vec3 c=vC; if(vT>1.5) c=mix(c,vD,step(abs(vR.y-1.17),.035)); else if(vT>.5) c=mix(c,vD,step(.5,fract(vR.x*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`;

let forma = null, scura = null; const hex = h => new THREE.Vector3(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)), dati = f => ({ attributi: [['position', f.P, 3], ['normal', f.N, 4, true], ['aP', f.S, 4]], indici: f.I });
export class Gente extends Ripeti {
  // divise: fino a otto, [maglia, seconda tinta, calzoncini, calzettoni, motivo]. centro: { x, y, z } da cui si contano le posizioni.
  constructor(world, quanti, divise, centro, o) {
    forma ||= figura(); scura ||= figura(true); const K = [], M = new Float32Array(8); for (let i = 0; i < 8; i++) { const d = divise[Math.min(i, divise.length - 1)]; K.push(hex(d[0]), hex(d[1]), hex(d[2]), hex(d[3])); M[i] = d[4] || 0; }
    super(world, quanti, { ...dati(forma), materiale: new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...world.light, uK: { value: K }, uM: { value: M } } }) }, { ...dati(scura), materiale: nera(world, POSA + SCHIACCIA) }, centro, o);
  }
  uno(x, y, z, dir, fase = 0, corsa = 0, gesto = 0, divisa = 0, seme = 0) { this.metti(x, y, z, dir, fase, corsa, gesto, divisa + Math.min(0.99, seme)); }
}
