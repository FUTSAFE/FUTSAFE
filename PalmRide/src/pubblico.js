// La gente ai lati della strada: applaude, salta, filma, sventola bandiere e alza cartelli con il nome di chi pedala.
// Le persone arrivano dalle celle del mondo (world/viale.js). Qui diventano due forme ripetute dalla scheda grafica, una fine da vicino e una semplice da lontano: i gesti si calcolano nei vertici.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { figura } from './gente.js';
import { nera, SCHIACCIA } from './ripeti.js';
import { canvasTex, tempo } from './props.js';
import { cuore, disegniTifo, nomeTifo, pennello, riga, telaArchi } from './tifo.js';

// iA: posizione e verso. iB: gesto, seme, colori (0 di tutti, 1 granata, 2 bianconeri). uMe: dov'è il ciclista. Più è vicino, più la gente si scalda e si gira a guardarlo.
const CORPO = `in vec4 iA; in vec3 iB; uniform highp float uTempo; uniform highp vec3 uMe;
float qui(){ return distance(iA.xz,uMe.xz); } float caldo(){ return smoothstep(75.,15.,qui()); }
float salto(int G, float e){ float a=G==1?.17:G==6?.08:G==2||G==3?.055:.03; return a*abs(sin(uTempo*(4.6+1.5*fract(iB.y*7.))+iB.y*37.7))*e; }
float taglia(int G){ float r=iB.y; return fract(r*91.)<.09&&G!=3&&G!=4?.66:.94+.10*fract(r*53.); }
vec2 giro(){ vec2 d=uMe.xz-iA.xz; float a=mod(atan(d.x,d.y)-iA.w+3.14159,6.28319)-3.14159, b=iA.w+clamp(a,-1.25,1.25)*smoothstep(48.,14.,qui()); return vec2(sin(b),cos(b)); }
`;
const POSA = `in vec4 aP; ${CORPO} const float SP=1.43, GO=1.155;
void gx(inout vec3 p, inout vec3 n, float y, float a){ float s=sin(a), c=cos(a); p.y-=y; p=vec3(p.x,y+p.y*c-p.z*s,p.y*s+p.z*c); n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5), G=int(iB.x+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(), q=G>2&&G<6?1.:mix(.10+.55*step(.72,fract(r*5.)),1.,e), sg=p.x>0.?1.:-1.;
 if(L>4){ bool su=L>6; float w=clamp((GO-p.y)/.31,0.,1.)*((L==6||L==8)?1.:0.), t=-.08, k=-.22, o=0., m=0.;
  if(G==0){ t=-.92; k=-1.05; m=.135+.075*sin(T*(11.+3.*fract(r*9.))+f); } else if(G==1){ t=-2.72+.22*sin(T*7.+f); k=-.25; o=.20; }
  else if(G==2){ if(su){ t=-2.60; k=-.20; o=.10+.34*sin(T*8.5+f); } } else if(G==3){ t=-2.62; k=-.20; o=.13; }
  else if(G==4){ if(su){ t=-2.35+.12*sin(T*2.6+f); k=-.30; o=.22*sin(T*3.1+f); } } else if(G==5){ t=-1.22; k=-.95; m=.115; }
  else { if(su){ t=-1.75-.55*sin(T*9.+f); k=-1.15; } else { t=-.55; k=-1.25; m=.05; } }
  p.x-=sg*m*w*q; gx(p,n,GO,L==6||L==8?mix(-.18,k,q):0.); gx(p,n,SP,mix(-.04,t,q)); float a=sg*o*q, s=sin(a), c=cos(a), x0=sg*.19, dx=p.x-x0, dy=p.y-SP; p.x=x0+dx*c+dy*s; p.y=SP+dy*c-dx*s;
 } else if(L==0) p.x+=.018*sin(T*1.9+f)*max(0.,p.y-.9);
 float kk=taglia(G); p*=kk; p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); }`;
const VERT = `${POSA} ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vL; out highp float vR; flat out vec3 vC; flat out float vT;
const vec3 PE[6]=vec3[6](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.90,.70,.56),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[6]=vec3[6](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.66,.53,.32),vec3(.60,.58,.56)),
 MA[12]=vec3[12](vec3(.93,.93,.92),vec3(.80,.12,.16),vec3(.10,.34,.62),vec3(.97,.79,.12),vec3(.16,.55,.36),vec3(.15,.16,.18),vec3(.55,.75,.88),vec3(.94,.55,.18),vec3(.88,.38,.58),vec3(.46,.48,.52),vec3(.90,.86,.76),vec3(.36,.25,.50)), PA[6]=vec3[6](vec3(.17,.23,.36),vec3(.14,.15,.17),vec3(.30,.38,.52),vec3(.62,.55,.43),vec3(.35,.36,.38),vec3(.80,.77,.70));
void main(){ int L=int(aP.x+.5), t=int(aP.y+.5), z=int(iB.z+.5); float r=iB.y; vec3 p=position, n=normal; vR=position.x; posa(p,n); bool sua=fract(r*3.7)<.70; vec3 m=z==1&&sua?vec3(.50,.10,.17):z==2&&sua?vec3(.95):MA[int(fract(r*17.3)*11.99)], b=PA[int(fract(r*23.1)*5.99)]; vT=t==1&&z==2&&sua?1.:0.;
 if(t==0) t=L>0&&L<5?(fract(r*8.1)<.62?2:0):(L>4&&fract(r*6.7)<.22?1:0); else if(t==3&&fract(r*8.1)<.62) t=2;
 vC=t==0?PE[int(fract(r*11.9)*5.99)]:t==1?m:t==2?b:t==3?vec3(.92):t==4?mix(vec3(.90),vec3(.13,.13,.15),step(.45,fract(r*29.))):fract(r*41.)<.22?(z==1?vec3(.50,.10,.17):MA[int(fract(r*43.7)*11.99)]):CA[int(fract(r*13.)*5.99)];
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
const FRAG = `precision mediump float; in vec3 vL; in highp float vR; flat in vec3 vC; flat in float vT; in vec4 vFog; out vec4 o; void main(){ vec3 c=vC; if(vT>.5) c=mix(c,vec3(.10,.10,.11),step(.5,fract(vR*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`;

// ---- Cartelli e bandiere: un'immagine sola, venti cartelli da 256 × 160 e quattro stoffe ----
const TINTE = [['#ffffff', '#c8102e'], ['#ffe14a', '#1b1d1f'], ['#ffd6e6', '#b3122a'], ['#d9f1ff', '#14509a'], ['#d8b98a', '#2a1c12'], ['#e4f5d8', '#1d6b34'], ['#ffffff', '#14509a'], ['#ff8a3c', '#ffffff']];
export const SCRITTE = N => N ? [
  ['FORZA', N], ['VAI', N + '!'], ['DAI DAI', 'DAI!'], [N, '♥'], ['NON', 'MOLLARE'], ['SPINGI', N], ['GRANDE', N], ['SU SU', 'SU!'], ['PIÙ', 'WATT!'], ['CHE', 'GAMBE!'],
  ['TORINO', 'È CON TE'], ['TUTTI CON', N], ['SEI', 'UN TRENO'], ['ANCORA!', 'ANCORA!'], ['HAI GIÀ', 'VINTO'], ['DOPO', 'SI MANGIA!'], ['VO2 MAX', N], ['FACCI', 'SOGNARE'], ['W ' + N, null], [N, 'N° 1'],
] : [
  ['FORZA!', null], ['VAI', 'COSÌ!'], ['DAI DAI', 'DAI!'], ['SEI', 'FORTE'], ['NON', 'MOLLARE'], ['SPINGI!', null], ['GRANDE!', null], ['SU SU', 'SU!'], ['PIÙ', 'WATT!'], ['CHE', 'GAMBE!'],
  ['TORINO', 'È CON TE'], ['TUTTI', 'CON TE'], ['SEI', 'UN TRENO'], ['ANCORA!', 'ANCORA!'], ['HAI GIÀ', 'VINTO'], ['DOPO', 'SI MANGIA!'], ['VO2 MAX', '!!!'], ['FACCI', 'SOGNARE'], ['ALÉ', 'ALÉ ALÉ'], ['N° 1', null],
];
export function disegnaCartelli(N, riviera = false) {
  return canvasTex(1024, 1024, g => {
    g.fillStyle = '#8d929a'; g.fillRect(0, 0, 1024, 1024);
    SCRITTE(N).map(r => (riviera && r[0] === 'TORINO' ? ['LA RIVIERA', r[1]] : r)).forEach(([a, b], i) => {
      const x = (i % 4) * 256, y = Math.floor(i / 4) * 160, [fondo, col] = TINTE[(i * 3 + (i >> 2)) % TINTE.length]; g.save(); g.beginPath(); g.rect(x, y, 256, 160); g.clip(); g.translate(x, y); g.fillStyle = fondo; g.fillRect(0, 0, 256, 160); if (i % 3 === 1) { g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(9, 9, 238, 142); }
      if (b === '♥') { pennello(g, a, 128, 54, 226, 82, col, i + 3); g.fillStyle = '#d3122e'; for (const d of [-46, 0, 46]) cuore(g, 128 + d, 121, 19); } else if (b) { pennello(g, a, 128, 46, 222, 68, col, i + 3); pennello(g, b, 128, 114, 228, 78, col, i + 23); } else pennello(g, a, 128, 84, 226, 112, col, i + 3); g.restore();
    });
    const stoffa = (k, fn) => { g.save(); g.beginPath(); g.rect(k * 256, 800, 256, 160); g.clip(); g.translate(k * 256, 800); fn(); g.restore(); };
    stoffa(0, () => ['#0a8a4e', '#f7f6f2', '#c8102e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 85.4, 0, 86, 160); })); stoffa(1, () => { g.fillStyle = '#7f1a2b'; g.fillRect(0, 0, 256, 160); riga(g, N || 'FORZA', 128, 84, 220, 96, '#f3ead8', 1.3); });
    stoffa(2, () => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#17181b' : '#f4f5f6'; g.fillRect(i * 32, 0, 33, 160); } }); stoffa(3, () => { g.fillStyle = '#0b57a4'; g.fillRect(0, 0, 256, 160); riga(g, N || 'VAI!', 128, 84, 220, 96, '#ffd21a', 1.3); });
  }, 8);
}
// Forma: parte 0 cartello, 1 asta della bandiera, 2 stoffa. La parte che non serve si schiaccia in un punto.
function forma() {
  const P = [], U = [], K = [], I = [], quad = (q, u, k, due) => { const o = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...q[i]); U.push(...u[i]); K.push(k); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); if (due) I.push(o, o + 2, o + 1, o, o + 3, o + 2); }, U1 = [[0, 0], [1, 0], [1, 1], [0, 1]];
  quad([[-0.52, 0, 0], [0.52, 0, 0], [0.52, 0.65, 0], [-0.52, 0.65, 0]], U1, 0, false); quad([[0.52, 0, -0.01], [-0.52, 0, -0.01], [-0.52, 0.65, -0.01], [0.52, 0.65, -0.01]], [[2, 0], [2, 0], [2, 0], [2, 0]], 0, false);
  quad([[-0.014, -0.35, 0], [0.014, -0.35, 0], [0.014, 1.62, 0], [-0.014, 1.62, 0]], [[2, 0], [2, 0], [2, 0], [2, 0]], 1, true); for (let i = 0; i < 6; i++) { const a = i / 6, b = (i + 1) / 6; quad([[a * 1.05, 0.92, 0], [b * 1.05, 0.92, 0], [b * 1.05, 1.60, 0], [a * 1.05, 1.60, 0]], [[a, 0], [b, 0], [b, 1], [a, 1]], 2, true); }
  return { P: Float32Array.from(P), U: Float32Array.from(U), K: Float32Array.from(K), I: Uint16Array.from(I) };
}
const VCART = `in vec2 aU; in float aK; ${CORPO} ${GLSL.lightDecl} ${GLSL.fogDecl} out highp vec2 vU; out vec3 vL; flat out float vV;
void main(){ int G=int(iB.x+.5), k=int(aK+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(); vec3 p=position, n=vec3(0.,0.,1.); vU=aU; vV=step(1.5,aU.x);
 if(G==3){ if(k>0) p=vec3(0.); else { float a=.10*(fract(r*19.)-.5)+.05*sin(T*2.6+f)*e, s=sin(a), c=cos(a), q=.90+.28*fract(r*31.); p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)*q+vec3(0.,1.90+.05*sin(T*5.+f)*e,.27); float i=floor(fract(r*97.)*19.99); vU=vec2((mod(i,4.)+.008+aU.x*.984)*.25,1.-(floor(i*.25)+.99-aU.y*.98)*.15625); } if(position.z<0.) n.z=-1.; }
 else { if(k<1) p=vec3(0.); else { if(k==2){ p.z+=.13*p.x*sin(T*6.2-p.x*5.5+f); p.y-=.10*p.x*p.x; n=normalize(vec3(-.6*cos(T*6.2-p.x*5.5+f)*p.x,.15,1.)); } float a=.20*sin(T*3.1+f)-.10, s=sin(a), c=cos(a); p=vec3(p.x*c+p.y*s,p.y*c-p.x*s,p.z)+vec3(.27,1.93,.16); float i=iB.z>1.5?(r<.5?2.:0.):iB.z>.5?(r<.5?1.:0.):(fract(r*7.)<.5?0.:3.); vU=vec2((i+.01+aU.x*.98)*.25,.21875-.15625+(.01+aU.y*.98)*.15625); } }
 p*=taglia(G); p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); vL=mix(vec3(1.),light(normalize(mat3(modelMatrix)*n)),.62); vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
const FCART = `precision mediump float; in highp vec2 vU; in vec3 vL; flat in float vV; in vec4 vFog; uniform sampler2D uMap; out vec4 o; void main(){ vec3 c=vV>.5?vec3(.66,.55,.40):texture(uMap,vU).rgb; o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`;

let fine = null, semplice = null, cart = null, pronta = null;
// Il disegno dei cartelli dipende solo dal nome: si prepara nel menu e resta buono per tutte le uscite.
export function cartelli(world, nome, riviera = false) { const N = nomeTifo(nome); if (pronta?.N === N && pronta.riviera === riviera) return pronta.t; pronta?.t.dispose(); pronta = { N, riviera, t: disegnaCartelli(N, riviera) }; world.renderer.initTexture(pronta.t); return pronta.t; }
// Tutto quello che incita per nome lungo un percorso, pronto prima di partire.
export function preparaTifo(world, route, nome) { const { N } = disegniTifo(world, nome); if (route.E) { cartelli(world, nome); telaArchi(world, N); } if (route.costa) cartelli(world, nome, true); }
const VICINI = 100, LONTANI = 240, CARTELLI = 90, AVANTI = 185;
export class Pubblico {
  constructor(world, nome, vuoto = false, riviera = false) { // vuoto: solo per preparare i programmi grafici
    this.w = world; this.gruppo = new THREE.Group(); this.gruppo.matrixAutoUpdate = false; this.me = { value: new THREE.Vector3() }; this.vicini = 0; fine ||= figura(); semplice ||= figura(true); cart ||= forma(); const u = { ...world.light, uTempo: tempo, uMe: this.me }, mk = (v, f, x = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: v, fragmentShader: f, uniforms: { ...u, ...x } });
    const corpo = mk(VERT, FRAG), ombra = nera(world, POSA + SCHIACCIA); ombra.uniforms.uTempo = tempo; ombra.uniforms.uMe = this.me; const f = (g, n, mat, att, A) => this.parte(g, n, mat, att, A), S = q => [['position', q.P, 3], ['normal', q.N, 4, true], ['aP', q.S, 4]];
    this.a = f(fine, VICINI, corpo, S(fine)); this.o = f(semplice, VICINI, ombra, S(semplice), this.a); this.o.m.renderOrder = 5; this.b = f(semplice, LONTANI, corpo, S(semplice)); this.c = f(cart, CARTELLI, mk(VCART, FCART, { uMap: { value: vuoto ? canvasTex(4, 4, () => {}) : cartelli(world, nome, riviera) } }), [['position', cart.P, 3], ['aU', cart.U, 2], ['aK', cart.K, 1]]);
    if (!vuoto) world.scene.add(this.gruppo);
  }
  parte(forma, n, mat, attributi, stessi) {
    const g = new THREE.InstancedBufferGeometry(); for (const [k, d, q, norm] of attributi) g.setAttribute(k, new THREE.BufferAttribute(d, q, norm)); g.setIndex(new THREE.BufferAttribute(forma.I, 1));
    const A = stessi?.A || [4, 3].map(q => { const x = new THREE.InstancedBufferAttribute(new Float32Array(n * q), q); x.setUsage(THREE.DynamicDrawUsage); return x; }); g.setAttribute('iA', A[0]); g.setAttribute('iB', A[1]); g.instanceCount = 0; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.gruppo.add(m); return { g, m, A, max: n, n: 0 };
  }
  metti(q, x, y, z, d, gesto, seme, tinta) { if (q.n >= q.max) return; const i = q.n++, a = q.A[0].array, b = q.A[1].array; a[i * 4] = x; a[i * 4 + 1] = y; a[i * 4 + 2] = z; a[i * 4 + 3] = d; b[i * 3] = gesto; b[i * 3 + 1] = seme; b[i * 3 + 2] = tinta; }
  // p: dove si trova il ciclista. dietro: metri da tenere alle spalle, di più se la telecamera guarda indietro.
  aggiorna(p, dietro = 14) {
    const o = this.gruppo.position, w = this.w; if (this.s === undefined || Math.abs(p.s - this.s) > 5 || w.arrivi !== this.visti || dietro !== this.dietro || p.dir !== this.dir) {
      this.s = p.s; this.visti = w.arrivi; this.dietro = dietro; this.dir = p.dir; o.set(p.x, 0, p.z); this.gruppo.updateMatrix(); this.gruppo.updateMatrixWorld(true); let vicini = 0, lontani = 0, tieni = 1; for (const q of [this.a, this.b, this.c]) q.n = 0;
      for (const giro of [0, 1]) { // prima si conta, poi si riempie: se in fondo c'è troppa gente se ne tiene una parte, sempre la stessa
        for (const c of w.cells.values()) { const q = c.persone; if (!q) continue; for (let i = 0; i < q.length; i += 8) {
          const d = (q[i + 7] - p.s) * p.dir; if (d < -dietro || d > AVANTI) continue; const l = Math.abs(d), v = l < 30; if (!giro) { if (l < 24) vicini++; if (!v) lontani++; continue; } if (!v && q[i + 5] * 7.7 % 1 > tieni) continue;
          const x = c.ox + q[i] - p.x, z = c.oz + q[i + 2] - p.z, g = q[i + 4]; this.metti(v && this.a.n < VICINI ? this.a : this.b, x, q[i + 1], z, q[i + 3], g, q[i + 5], q[i + 6]); if ((g === 3 || g === 4) && l < 150) this.metti(this.c, x, q[i + 1], z, q[i + 3], g, q[i + 5], q[i + 6]);
        } } tieni = Math.min(1, LONTANI / Math.max(1, lontani));
      }
      for (const q of [this.a, this.b, this.c]) { q.g.instanceCount = q.n; q.m.visible = q.n > 0; for (const A of q.A) { A.clearUpdateRanges(); A.addUpdateRange(0, q.n * A.itemSize); A.needsUpdate = true; } } this.o.g.instanceCount = this.a.n; this.o.m.visible = this.a.n > 0; this.vicini = vicini;
    }
    this.me.value.set(p.x - o.x, p.y, p.z - o.z);
  }
  dispose() { this.w.scene.remove(this.gruppo); for (const q of [this.a, this.o, this.b, this.c]) { q.g.dispose(); q.m.material.dispose(); } }
}
