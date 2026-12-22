// Pezzi GLSL comuni. Tutto lavora direttamente nello spazio dei colori dello schermo: meno calcoli per pixel.
export const GLSL = {
  lightDecl: `uniform vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }`,
  fogDecl: `uniform vec3 uFog, uFogSun; uniform vec2 uFogK;
vec3 fog(vec3 c, float d, vec3 dir){ float f=uFogK.x*(1.-exp(-d*uFogK.y)); vec3 k=mix(uFog,uFogSun,pow(max(dot(normalize(dir),uSun),0.),6.)*.75); return mix(c,k,f); }`,
};
const HEAD = 'precision highp float; precision highp sampler2DArray;\n';

export const groundVert = `in vec4 aTint; uniform float uC; uniform vec2 uOff; ${GLSL.lightDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vF; out vec3 vD;
void main(){ vUv=position.xz/uC; vW=position.xz+uOff; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vF=length(mv.xyz); vD=(vec4(mv.xyz,0.)*viewMatrix).xyz; gl_Position=projectionMatrix*mv; }`;
export const groundFrag = HEAD + `in vec2 vUv; in vec2 vW; in vec4 vT; in vec3 vL; in float vF; in vec3 vD; uniform sampler2D uMap, uNoise; uniform vec3 uSun; ${GLSL.fogDecl} out vec4 o;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=mix(m.rgb,vT.rgb*m.a,vT.a); vec4 a=texture(uNoise,vW/6.), b=texture(uNoise,vW/72.);
 float near=exp(-vF*.018); c*=mix(1.,.62+.76*a.r,.62*near+.12)*(.80+.40*b.g); o=vec4(fog(c*vL,vF,vD),1.); }`;

export const objVert = `in vec4 aCol; in vec2 aUv; ${GLSL.lightDecl} out vec3 vC; out vec2 vUv; flat out float vLay; out float vF; out vec3 vD;
void main(){ vC=aCol.rgb*light(normalize(normal)); vLay=floor(aCol.a*255.+.5); vUv=aUv; vec4 mv=modelViewMatrix*vec4(position,1.); vF=length(mv.xyz); vD=(vec4(mv.xyz,0.)*viewMatrix).xyz; gl_Position=projectionMatrix*mv; }`;
export const objFrag = HEAD + `in vec3 vC; in vec2 vUv; flat in float vLay; in float vF; in vec3 vD; uniform sampler2DArray uFac; uniform vec3 uSun; uniform float uNight; ${GLSL.fogDecl} out vec4 o;
void main(){ vec3 c=vC; if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv,vLay-1.)); c*=t.rgb; if(uNight>0.){ vec2 q=floor(vUv); float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); c+=vec3(1.,.72,.36)*(1.-t.a)*step(.52,h)*uNight; } } o=vec4(fog(c,vF,vD),1.); }`;

// Asfalto e segnaletica calcolati per pixel: restano nitidi a ogni distanza.
export const roadVert = `in vec4 aRoad; uniform float uC; ${GLSL.lightDecl} out vec4 vA; flat out int vLook; out vec2 vUv; out vec3 vL; out float vF; out vec3 vD;
void main(){ vA=aRoad; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vF=length(mv.xyz); vD=(vec4(mv.xyz,0.)*viewMatrix).xyz; gl_Position=projectionMatrix*mv; }`;
export const roadFrag = HEAD + `in vec4 vA; flat in int vLook; in vec2 vUv; in vec3 vL; in float vF; in vec3 vD; uniform sampler2D uMap, uNoise; uniform vec3 uSun; ${GLSL.fogDecl} out vec4 o;
float band(float d, float h, float aa){ return clamp((h-abs(d))/aa+.5,0.,1.)*min(1.,2.*h/aa); }
void main(){ float x=vA.x, s=vA.y, w=vA.z; int k=vLook&7; bool mk=(vLook&8)!=0, tun=(vLook&16)!=0; float ax=abs(x), aa=max(fwidth(x),.004);
 vec4 n=texture(uNoise,vec2(x,s)/2.6), g=texture(uNoise,vec2(x*1.7,s)/31.); float near=exp(-vF*.03);
 vec3 c=vec3(.468,.474,.490)*(.90+.20*g.g)*(1.+(n.r-.5)*.42*near); float track=band(ax-w*.42,.32,.5); c*=1.-.06*track; vec3 paint=vec3(.93,.93,.90)*(.86+.18*n.g); float p=0.;
 if(k==0){ if(mk){ p=band(ax-(w-.24),.065,aa); if(w>2.75) p=max(p,band(x,.06,aa)*step(fract(s/7.5),.42)); } }
 else if(k==1){ if(mk && w>3.3) p=band(x,.06,aa)*step(fract(s/7.5),.42); c=mix(c,vec3(.66,.645,.61),band(ax-w,.16,aa)); }
 else if(k==2){ c*=.96; c=mix(c,vec3(.56,.52,.40),smoothstep(w-.75,w,ax+(g.r-.5)*.9)*.75); }
 else if(k==3){ c=vec3(.735,.655,.505)*(.82+.30*g.g)*(1.+(n.r-.5)*.5*near); c=mix(c,vec3(.52,.58,.32),band(x,.34,.4)*.55*step(1.2,w)); c*=1.+.07*track; }
 else if(k==4){ vec2 q=vec2(x,s)/.13; q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); float j=smoothstep(.36,.5,max(f.x,f.y)); c=vec3(.50,.475,.455)*(.86+.28*g.g); float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); c*=mix(1.,(.84+.32*h)*(1.-.42*j),clamp(1.4-e*1.6,0.,1.)); }
 else { c=vec3(.60,.355,.300)*(.90+.18*g.g)*(1.+(n.r-.5)*.3*near); if(mk) p=band(ax-(w-.14),.05,aa); }
 c=mix(c,paint,p*(.80+.2*n.r)); c*=tun?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(fog(c,vF,vD),1.); }`;

export const farVert = `in vec4 aTint; ${GLSL.lightDecl} out vec3 vC; out float vF; out vec3 vD; out vec2 vW; uniform vec2 uOff;
void main(){ vC=aTint.rgb*light(normalize(normal))*.97; vW=position.xz+uOff; vec4 mv=modelViewMatrix*vec4(position,1.); vF=length(mv.xyz); vD=(vec4(mv.xyz,0.)*viewMatrix).xyz; gl_Position=projectionMatrix*mv; }`;
export const farFrag = HEAD + `in vec3 vC; in float vF; in vec3 vD; in vec2 vW; uniform sampler2D uNoise; uniform vec3 uSun; ${GLSL.fogDecl} out vec4 o;
void main(){ float n=texture(uNoise,vW/900.).g, m=texture(uNoise,vW/160.).r; vec3 c=vC*(.82+.24*n+.14*m*exp(-vF*.0004)); o=vec4(fog(c,vF,vD),1.); }`;

export const skyVert = `out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`;
export const skyFrag = HEAD + `in vec3 vD; uniform vec3 uTop, uHor, uSun, uDisc, uFog, uFogSun; uniform sampler2D uNoise; uniform float uT, uCloud; out vec4 o;
void main(){ vec3 d=normalize(vD); float h=max(d.y,0.), s=max(dot(d,uSun),0.); vec3 c=mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)); c=mix(c,mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 if(d.y>.015){ vec2 u=d.xz/(d.y+.16); float a=texture(uNoise,u*.11+uT).b*.62+texture(uNoise,u*.37-uT*.6).g*.38; float k=smoothstep(.55,.80,a+uCloud)*smoothstep(.015,.16,d.y)*.78; c=mix(c,mix(vec3(.97),uDisc,.28)*(.90+.10*a),k); }
 c+=uDisc*(pow(s,900.)*1.1+pow(s,28.)*.16); o=vec4(c,1.); }`;
