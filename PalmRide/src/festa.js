// Coriandoli e fumogeni. Il movimento si calcola nei vertici: un disegno solo per effetto, e niente lavoro quando non si vedono.
import * as THREE from 'three';
import { GLSL } from './shaders.js';

const v3 = h => new THREE.Vector3(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
function foglietti(n, extra) { // quadrati ripetuti; iR: quattro numeri a caso per ognuno
  const g = new THREE.InstancedBufferGeometry(), R = new Float32Array(n * 4); for (let i = 0; i < R.length; i++) { const x = Math.sin(i * 78.233 + 1.7) * 43758.5453; R[i] = x - Math.floor(x); }
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iR', new THREE.InstancedBufferAttribute(R, 4)); if (extra) g.setAttribute('iA', new THREE.InstancedBufferAttribute(extra, 3)); g.instanceCount = n; return g;
}
export class Coriandoli {
  constructor(world) {
    this.w = world; this.u = { uT: { value: 0 }, uC: { value: [v3('#ffffff'), v3('#ffffff'), v3('#ffffff')] } };
    this.mesh = new THREE.Mesh(foglietti(420), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: this.u, vertexShader: `in vec4 iR; uniform highp float uT; uniform vec3 uC[3]; flat out vec3 vC;
void main(){ float f=iR.w*6.283, y=4.+15.*iR.y-uT*(1.7+1.1*iR.w), g=step(y,.04), a=mix(uT*(2.5+6.*iR.w)+f,0.,g), b=mix(uT*(1.5+4.*iR.x),0.,g)+f, s=sin(a), c=cos(a); y=max(y,.04); vec3 q=vec3(position.x*.055,position.y*.10*s,position.y*.10*c); vC=uC[int(iR.w*2.99)]*(.70+.30*abs(c)); s=sin(b); c=cos(b); q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q+vec3((iR.x-.5)*42.+sin(uT*1.3+f)*.7*(1.-g),y,(iR.z-.5)*42.+cos(uT*1.1+f)*.7*(1.-g)),1.); }`, fragmentShader: 'precision mediump float; flat in vec3 vC; out vec4 o; void main(){ o=vec4(vC,1.); }' })); this.mesh.frustumCulled = false; this.mesh.visible = false; world.scene.add(this.mesh);
  }
  lancia(x, y, z, colori, now) { this.mesh.position.set(x, y, z); colori.forEach((c, i) => this.u.uC.value[i].copy(v3(c))); this.da = now; this.mesh.visible = true; }
  aggiorna(now) { if (!this.mesh.visible) return; const t = Math.max(0, (now - this.da) / 1000); this.u.uT.value = t; if (t > 14) this.mesh.visible = false; }
  dispose() { this.w.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
// Fumo che sale dai punti dati, rispetto al centro { x, y, z }. Ogni punto manda su dodici nuvolette.
export class Fumo {
  constructor(world, centro, punti, colore) {
    const N = 12, A = new Float32Array(punti.length * N * 3); punti.forEach((p, i) => { for (let j = 0; j < N; j++) A.set(p, (i * N + j) * 3); }); this.w = world; this.fine = 0; this.u = { ...world.light, uT: { value: 0 }, uA: { value: 0 }, uC: { value: v3(colore) } };
    this.mesh = new THREE.Mesh(foglietti(punti.length * N, A), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: this.u, vertexShader: `in vec4 iR; in vec3 iA; uniform highp float uT; uniform float uA; uniform vec3 uC; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec2 vU; out vec4 vC;
void main(){ float l=fract(uT*(.085+.035*iR.x)+iR.y), r=mix(.7,6.4,sqrt(l)); vec4 mv=modelViewMatrix*vec4(iA+vec3(l*l*9.+(iR.z-.5)*3.*l,l*15.,l*l*3.+(iR.w-.5)*3.*l),1.); mv.xy+=position.xy*r; fog(mv.xyz); vU=position.xy; vC=vec4(uC*(uSky*.55+uSunCol*.42+.12)*vFog.a+vFog.rgb,uA*smoothstep(0.,.10,l)*(1.-l)*.95); gl_Position=projectionMatrix*mv; }`, fragmentShader: 'precision mediump float; in vec2 vU; in vec4 vC; out vec4 o; void main(){ float d=1.-dot(vU,vU); if(d<=0.) discard; o=vec4(vC.rgb,vC.a*d*d); }' })); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 8; this.mesh.position.set(centro.x, centro.y, centro.z); world.scene.add(this.mesh);
  }
  accendi(sec, now) { if (now > this.fine) this.da = now; this.fine = now + sec * 1000; }
  aggiorna(now, qui) { const vivo = qui && now < this.fine + 3000 && now >= this.da; this.mesh.visible = !!vivo; if (vivo) { this.u.uT.value = now / 1000 % 1000; this.u.uA.value = Math.min(1, (now - this.da) / 2500, Math.max(0, (this.fine + 3000 - now) / 5000)); } }
  dispose() { this.w.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
