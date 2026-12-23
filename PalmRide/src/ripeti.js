// Copie di una stessa forma disegnate in un colpo solo. A ogni fotogramma si tengono quelle davanti alla telecamera; l'ombra la fanno solo le più vicine.
import * as THREE from 'three';

const attr = (a, n, norm) => new THREE.BufferAttribute(a, n, norm);
export class Ripeti {
  // corpo e ombra: { attributi: [[nome, dati, misura, normalizzato]], indici, materiale }. raggio: oltre non si disegna. vicino: fin dove arriva l'ombra.
  constructor(world, quanti, corpo, ombra, centro, { raggio = 420, vicino = 60 } = {}) {
    this.w = world; this.max = quanti; this.raggio2 = raggio * raggio; this.vicino2 = vicino * vicino; this.o = centro; this.gruppo = new THREE.Group(); this.gruppo.position.set(centro.x, centro.y, centro.z); this.parti = [corpo, ombra].map((f, i) => {
      const g = new THREE.InstancedBufferGeometry(); for (const [nome, d, n, norm] of f.attributi) g.setAttribute(nome, attr(d, n, norm)); g.setIndex(attr(f.indici, 1)); const D = i ? this.parti0.D : [new Float32Array(quanti * 4), new Float32Array(quanti * 4)], A = i ? this.parti0.A : D.map(a => { const x = new THREE.InstancedBufferAttribute(a, 4); x.setUsage(THREE.DynamicDrawUsage); return x; });
      g.setAttribute('iA', A[0]); g.setAttribute('iB', A[1]); g.instanceCount = 0; const m = new THREE.Mesh(g, f.materiale); m.frustumCulled = false; m.renderOrder = i ? 5 : 0; this.gruppo.add(m); const r = { g, m, D, A }; if (!i) this.parti0 = r; return r;
    }); world.scene.add(this.gruppo); this.gruppo.updateMatrixWorld(true); this.gruppo.matrixAutoUpdate = false; this.vicine = []; this.lontane = [];
  }
  inizia() { const c = this.w.camera, e = c.matrixWorld.elements; this.vicine.length = this.lontane.length = 0; this.cx = c.position.x - this.o.x; this.cy = c.position.y - this.o.y; this.cz = c.position.z - this.o.z; const l = Math.hypot(e[8], e[10]) || 1; this.dx = -e[8] / l; this.dz = -e[10] / l; }
  metti(x, y, z, dir, b0, b1, b2, b3, ombra = true) {
    const a = x - this.cx, b = z - this.cz, q = a * a + b * b, d = a * this.dx + b * this.dz; if (q > this.raggio2 || d < -4 || (q > 200 && d * d < q * 0.27)) return; // dietro o fuori dallo sguardo
    (ombra && q < this.vicino2 ? this.vicine : this.lontane).push(x, y, z, dir, b0, b1, b2, b3);
  }
  fine() {
    const [A, B] = this.parti0.D, n = Math.min(this.max, (this.vicine.length + this.lontane.length) / 8), nv = Math.min(n, this.vicine.length / 8); let k = 0; for (const l of [this.vicine, this.lontane]) for (let i = 0; i < l.length && k < n; i += 8, k++) for (let j = 0; j < 4; j++) { A[k * 4 + j] = l[i + j]; B[k * 4 + j] = l[i + 4 + j]; }
    this.parti[0].g.instanceCount = n; this.parti[1].g.instanceCount = nv; this.parti[0].m.visible = n > 0; this.parti[1].m.visible = nv > 0; if (n) for (const a of this.parti0.A) a.needsUpdate = true;
  }
  dispose() { this.w.scene.remove(this.gruppo); for (const { g, m } of this.parti) { g.dispose(); m.material.dispose(); } }
}
export const nera = (world, vertici, k = 1) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vertici, fragmentShader: `precision mediump float; uniform float uK2; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK2*${k.toFixed(2)}); }`, side: THREE.DoubleSide, uniforms: { uSun: world.light.uSun, uK2: world.shadowK }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp });
// Nel vertice: l'ombra è la figura schiacciata a terra dal sole. iA.y è la quota dei piedi.
export const SCHIACCIA = 'uniform vec3 uSun; void main(){ vec3 p=position, n=normal; posa(p,n); float d=max(0.,p.y-iA.y); vec4 w=modelMatrix*vec4(p,1.); w.xyz-=uSun*(d/max(uSun.y,.12)); w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }';
