// Il ciclista: una sola geometria condivisa, animata con matrici d'osso e colorata con una tavolozza.
import * as THREE from 'three';
import { GLSL } from './shaders.js';
import { add, AX_A, AX_P, B, BB, CRANK, cross, dot, FOREARM, HAND, HIP, mul, NB, norm, RW, SHIN, SHOULDER, SPINE, sub, THIGH, UPARM } from './world/corpo.js';

// Due finezze della stessa forma, [vicino, lontano]. Arrivano dal worker (vedi World.trame) prima di creare il primo ciclista.
const GEO = [];
export function forme(list) {
  list.forEach((d, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(d.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.N, 4, true)); g.setAttribute('aBone', new THREE.BufferAttribute(d.S, 4)); g.setIndex(new THREE.BufferAttribute(d.I, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.6); GEO[i] = g; });
}
export const riderGeometry = (lontano = 0) => GEO[lontano];

const VERT = `
in vec2 aBone; uniform mat4 uB[${NB}]; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`;
const FRAG = `
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; uniform float uGhost; ${GLSL.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 col=col*vFog.a+vFog.rgb; o=vec4(mix(col,vec3(.75,.9,1.),uGhost*.55),1.-uGhost*.55); }`;
const SHV = `in vec2 aBone; uniform mat4 uB[${NB}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`;
const SHF = `precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }`;

export class Rider {
  constructor(shared, look, { ghost = false } = {}) {
    this.group = new THREE.Group(); this.bones = new Float32Array(NB * 16); this.u = { ...shared.light, uB: { value: this.bones }, uPal: { value: [] }, uPat: { value: 0 }, uBib: { value: null }, uGhost: { value: ghost ? 1 : 0 } };
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, uniforms: this.u, side: THREE.DoubleSide, transparent: ghost });
    this.mesh = new THREE.Mesh(riderGeometry(), this.mat); this.group.add(this.mesh);
    this.su = { uB: this.u.uB, uSun: shared.light.uSun, uPlane: { value: new THREE.Vector4(0, 1, 0, 0) }, uK: shared.shadowK };
    this.shadow = new THREE.Mesh(riderGeometry(1), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SHV, fragmentShader: SHF, uniforms: this.su, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp }));
    this.shadow.frustumCulled = false; this.shadow.renderOrder = 5; this.shadow.visible = !ghost; this.group.add(this.shadow);
    this.phase = Math.random() * 6; this.roll = 0; this.wheel = 0; this.stand = 0; this.size = 1; this.setLook(look); this.pose(0, 0, 0);
  }
  setLook(k) {
    const c = h => new THREE.Vector3(...hexRgb(h)); this.look = k;
    this.u.uPal.value = [c(k.pelle), c(k.maglia), c(k.maglia2), c(k.pantaloni), c(k.casco), c(k.scarpe), c(k.calze), c(k.telaio), new THREE.Vector3(0.12, 0.125, 0.135), new THREE.Vector3(0.62, 0.64, 0.67), c(k.occhiali || '#1d232b'), c(k.capelli), c(k.cerchi || '#26282c'), new THREE.Vector3(1, 1, 1), ...contrasto(k)];
    this.u.uPat.value = k.motivo | 0; this.size = 0.94 + 0.12 * (k.altezza ?? 0.5); this.build = 0.92 + 0.20 * (k.corporatura ?? 0.4);
    this.u.uBib.value?.dispose(); this.u.uBib.value = bibTexture(k.numero ?? '', k.nome || '');
  }
  lontano(si) { const g = riderGeometry(si ? 1 : 0); if (this.mesh.geometry !== g) this.mesh.geometry = g; }
  // dt: secondi, v: m/s, cad: rpm, stand: 0 seduto … 1 in piedi
  pose(dt, v, cad, stand = 0, lean = 0) {
    this.phase = (this.phase + cad / 60 * 2 * Math.PI * dt) % (2 * Math.PI); this.wheel = (this.wheel + v / RW * dt) % (2 * Math.PI); this.stand += (stand - this.stand) * Math.min(1, dt * 2.5);
    const m = this.bones, ph = this.phase, st = this.stand, bl = this.build, sway = Math.sin(ph) * (0.012 + 0.05 * st) * Math.min(1, cad / 50), bob = Math.abs(Math.sin(ph)) * 0.012 * st;
    const I = (b, o, X, Y, Z) => { const k = b * 16; m[k] = X[0]; m[k + 1] = X[1]; m[k + 2] = X[2]; m[k + 3] = 0; m[k + 4] = Y[0]; m[k + 5] = Y[1]; m[k + 6] = Y[2]; m[k + 7] = 0; m[k + 8] = Z[0]; m[k + 9] = Z[1]; m[k + 10] = Z[2]; m[k + 11] = 0; m[k + 12] = o[0]; m[k + 13] = o[1]; m[k + 14] = o[2]; m[k + 15] = 1; };
    const tilt = -Math.sin(ph) * 0.14 * st, ct = Math.cos(tilt), stt = Math.sin(tilt), R = p => [p[0] * ct - p[1] * stt, p[0] * stt + p[1] * ct, p[2]], ex = R([1, 0, 0]), ey = R([0, 1, 0]), ez = [0, 0, 1]; // in piedi la bici oscilla sotto il ciclista
    I(B.telaio, [0, 0, 0], ex, ey, ez);
    const rotX = (o, a, b) => { const c = Math.cos(a), s = Math.sin(a); I(b, R(o), ex, [ey[0] * c, ey[1] * c, s], [-ey[0] * s, -ey[1] * s, c]); };
    rotX(AX_A, -this.wheel, B.ruotaA); rotX(AX_P, -this.wheel, B.ruotaP); rotX(BB, -ph, B.guarnitura);
    // Bacino e busto
    const hipY = HIP[1] + st * 0.085 + bob, hipZ = HIP[2] - st * 0.20, spine = SPINE + st * 0.16 + Math.min(0.12, v * 0.0) , hx = sway * 0.6, up = [0, Math.sin(spine), -Math.cos(spine)], dep = [0, Math.cos(spine), Math.sin(spine)];
    const hide = (...l) => { for (const k of l) m.fill(0, k * 16, k * 16 + 15); }; const roll = sway * 0.9, X = [Math.cos(roll), Math.sin(roll), 0], Y = norm(sub(up, mul(X, dot(up, X)))), Z = cross(X, Y), hip = [hx, hipY, hipZ];
    I(B.busto, hip, mul(X, bl), Y, mul(Z, bl));
    const world = p => add(hip, add(add(mul(X, p[0] * bl), mul(Y, p[1])), mul(Z, p[2] * bl)));
    // Testa: guarda la strada
    const neck = world([0, 0.588, -0.018]), nod = 0.16 + st * 0.05, c = Math.cos(nod), s = Math.sin(nod); I(B.testa, neck, [1, 0, 0], [0, c, -s], [0, s, c]);
    // Gambe
    for (const [side, th, sh, ft, off] of [[-1, B.cosciaS, B.gambaS, B.piedeS, Math.PI], [1, B.cosciaD, B.gambaD, B.piedeD, 0]]) {
      const a = ph + off, ped = R([side * 0.105, BB[1] - Math.cos(a) * CRANK, Math.sin(a) * CRANK]); // a=0: pedale in basso
      const ank = 0.16 - 0.26 * Math.cos(a - 0.5) * 0.5 - st * 0.05, fc = Math.cos(ank), fs = Math.sin(ank); // caviglia: punta giù in salita del pedale
      const heel = add(ped, [0, 0.088 * fc + 0.098 * fs, 0.098 * fc - 0.088 * fs]); I(ft, heel, [1, 0, 0], [0, fc, -fs], [0, fs, fc]);
      const h = add(hip, [side * HIP[0] * (0.7 + 0.3 * bl), -0.012, 0.004]), k = ik(h, heel, THIGH * 1.0, SHIN, [side * 0.05, 0.25, -1]);
      bone(I, th, h, k, bl); bone(I, sh, k, heel, 0.55 + 0.45 * bl);
    }
    for (const [side, ua, fa] of [[-1, B.braccioS, B.avambrS], [1, B.braccioD, B.avambrD]]) {
      const sho = world([side * SHOULDER[0], SHOULDER[1] - 0.03, SHOULDER[2] + 0.004]), hand = R([side * HAND[0], HAND[1], HAND[2]]), k = ik(sho, hand, UPARM, FOREARM, [side * 0.75, -0.55, 0.25]); bone(I, ua, sho, k, 0.6 + 0.4 * bl); bone(I, fa, k, hand, 1);
    }
    if (this.firstPerson) hide(B.busto, B.testa, B.braccioS, B.braccioD); // visuale dal manubrio: restano mani, bici e gambe
  }
  place(x, y, z, tx, tz, grade, lean) {
    const g = this.group; g.position.set(x, y, z); g.rotation.set(Math.atan(grade), Math.atan2(-tx, -tz), lean, 'YXZ'); g.scale.setScalar(this.size);
    const l = Math.hypot(1, grade), nx = -tx * grade / l, ny = 1 / l, nz = -tz * grade / l; this.su.uPlane.value.set(nx, ny, nz, nx * x + ny * y + nz * z);
  }
  dispose() { this.mat.dispose(); this.shadow.material.dispose(); this.u.uBib.value?.dispose(); }
}
function ik(a, b, l1, l2, pole) {
  let d = sub(b, a), L = Math.hypot(...d); const u = mul(d, 1 / L); L = Math.min(L, (l1 + l2) * 0.9995);
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = norm(sub(pole, mul(u, dot(pole, u))));
  return add(a, add(mul(u, x), mul(p, h)));
}
function bone(I, b, a, e, w) { const Y = norm(sub(a, e)); let X = norm(sub([1, 0, 0], mul(Y, Y[0]))); const Z = cross(X, Y); I(b, a, mul(X, w), Y, mul(Z, w)); }
export const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

// Colore delle lettere che si legge su tutti e due i colori della maglia, con il bordo opposto.
function contrasto(k) {
  const lum = ([r, g, b]) => 0.2126 * r ** 2.2 + 0.7152 * g ** 2.2 + 0.0722 * b ** 2.2, su = [k.maglia, ...(k.motivo ? [k.maglia2] : [])].map(h => lum(hexRgb(h))), voto = h => { const l = lum(hexRgb(h)); return Math.min(...su.map(m => (Math.max(l, m) + 0.05) / (Math.min(l, m) + 0.05))); };
  const c = ['#ffffff', '#111214', '#ffd21a', '#c8102e'].sort((a, b) => voto(b) - voto(a))[0], scuro = lum(hexRgb(c)) < 0.4; return [c, scuro ? '#ffffff' : '#111214'].map(h => new THREE.Vector3(...hexRgb(h)));
}
// Un'immagine per il numero (in basso) e il nome (in alto).
function bibTexture(num, nome) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (nome) { g.font = '700 84px "Barlow Condensed", sans-serif'; g.save(); g.translate(128, 44); g.scale(Math.min(1.5, 236 / g.measureText(nome).width), 1); g.strokeStyle = '#0f0'; g.lineWidth = 13; g.strokeText(nome, 0, 0); g.fillStyle = '#f00'; g.fillText(nome, 0, 0); g.restore(); }
  g.save(); g.translate(0, 116); g.scale(1.25, 1.25); g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 134, 112); g.fillStyle = '#111'; g.font = '700 92px "Barlow Condensed", sans-serif'; g.fillText(String(num).slice(0, 3), 64, 60, 116); g.fillStyle = '#9a9a96'; for (const [x, y] of [[8, 8], [120, 8], [8, 104], [120, 104]]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t;
}
// Nome da scrivere sulla maglia: quello scelto nel garage, altrimenti il nome dell'atleta.
export const conNome = (look, atleta) => ({ ...look, nome: (look.nome ?? atleta.nome ?? '').trim().toUpperCase().slice(0, 14) });
