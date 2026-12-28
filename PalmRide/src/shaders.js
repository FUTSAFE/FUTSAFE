// Pezzi GLSL comuni. Tutto lavora direttamente nello spazio dei colori dello schermo: meno calcoli per pixel.
// Luce, foschia e sfumature si calcolano ai vertici. Nei pixel restano le texture e poche somme, in mezza precisione:
// le GPU dei tablet la eseguono al doppio della velocità. Le coordinate restano sempre in precisione piena.
export const GLSL = {
  lightDecl: `uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }`,
  // Nel vertice: fog(posizione vista) prepara vFog (rgb: colore già pesato, a: quanto resta dell'oggetto) e dà la distanza.
  fogDecl: `uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`,
};
const HEAD = 'precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;\nin vec4 vFog; out vec4 o;\n';

// Suolo: la tela dipinta dal worker (che porta già la grana larga, schiarita di 1/1,2) e la grana fine vicino alla strada.
export const groundVert = `in vec4 aTint; uniform float uC; uniform vec2 uOff; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`;
export const groundFrag = HEAD + `in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`;

export const objVert = `in vec4 aCol; in vec2 aUv; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5&&vLay<21.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`;
// Le foglie (strato 21) si stendono in metri, dal lato verso cui guarda ogni triangolo: niente cuciture e niente coordinate da calcolare.
export const objFrag = HEAD + `in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5&&vLay<21.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`;

// Pubblico degli stadi: strisce verticali con la sagoma ritagliata. aCol.a è l'angolo attorno al campo: serve a saltare a gruppi e alla ola.
export const follaVert = `in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`;
export const follaFrag = HEAD + `in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }`;

// Asfalto e segnaletica calcolati per pixel: restano nitidi a ogni distanza.
export const roadVert = `in vec4 aRoad; uniform float uC; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`;
export const roadFrag = HEAD + `in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
float band(highp float d, highp float h, highp float aa){ return clamp((h-abs(d))/aa+.5,0.,1.)*min(1.,2.*h/aa); }
void main(){ highp float x=vA.x, s=vA.y, w=vA.z, ax=abs(x), aa=max(fwidth(x),.004); int k=vLook&7; bool mk=(vLook&8)!=0, tun=(vLook&16)!=0;
 float n=texture(uNoise,vQ.xy).r; vec2 g=texture(uNoise,vQ.zw).rg; float p=0., d=(n-.5)*vN;
 vec3 c=vec3(.468,.474,.490)*((.90+.20*g.g)*(1.+d*.42)); float track=band(ax-w*.42,.32,.5); c*=1.-.06*track;
 if((vLook&64)!=0){ // corsi di città: 0 carreggiata a più corsie, 1 terra battuta, 2 erba, 3 corsia dei bus, 4 binari del tram nell'erba, 5 sosta (con il segno 8 a pettine), 6 rampa del sottopasso
  if(k==0){ highp float nc=max(1.,floor(2.*w/3.15)), l=2.*w/nc, q=(x+w)/l; if(mk){ if(q>.4&&q<nc-.4) p=band((q-floor(q+.5))*l,.06,aa)*step(fract(s/7.5),.42); if(nc>1.5) p=max(p,band(ax-(w-.22),.06,aa)); } }
  else if(k==1){ c=mix(vec3(.575,.530,.455),vec3(.500,.480,.330),smoothstep(.52,.80,g.r)*.6)*((.78+.40*g.g)*(1.+d*.6)); }
  else if(k==3){ c=mix(c*1.03,vec3(.88,.68,.14)*(.86+.18*n),band(ax-(w-.2),.09,aa)*.85); }
  else if(k==5){ c*=.97; highp float e=fwidth(s); if(mk) p=band((fract(s/2.6)-.5)*2.6,.05,e)*step(x,2.*w-.3); else p=max(band(x-.10,.05,aa),band((fract(s/5.7)-.5)*5.7,.05,e)*step(x,1.95)); }
  else if(k==6){ c*=.66; p=band(x,.06,aa)*step(fract(s/7.5),.42)*.6; }
  else { c=vec3(.435,.560,.265)*((.74+.50*g.g)*(1.+d*.7)); if(k==4){ highp float b=ax-.7225; c=mix(c,vec3(.56,.55,.52)*(.9+.2*n),band(b,.17,aa)); c=mix(c,vec3(.70,.71,.73),band(b,.035,aa)); } }
 } else if(k==0){ if((vLook&32)!=0) c*=1.04-(.10+.12*g.r)*smoothstep(3.7,.9,ax); if(mk){ p=band(ax-(w-.24),.065,aa); if(w>2.75&&w<4.35) p=max(p,band(x,.06,aa)*step(fract(s/7.5),.42)); } }
 else if(k==1){ if(mk && w>3.3) p=band(x,.06,aa)*step(fract(s/7.5),.42); c=mix(c,vec3(.66,.645,.61),band(ax-w,.16,aa)); }
 else if(k==2){ c*=.96; c=mix(c,vec3(.56,.52,.40),smoothstep(w-.75,w,ax+(g.r-.5)*.9)*.75); }
 else if(k==3){ c=vec3(.735,.655,.505)*((.82+.30*g.g)*(1.+d*.5)); c=mix(c,vec3(.52,.58,.32),band(x,.34,.4)*.55*step(1.2,w)); c*=1.+.07*track; }
 else if(k==4){ highp vec2 q=vec2(x,s)/.13; q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); float j=smoothstep(.36,.5,max(f.x,f.y)); c=vec3(.50,.475,.455)*(.86+.28*g.g); highp float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); c*=mix(1.,(.84+.32*h)*(1.-.42*j),clamp(1.4-e*1.6,0.,1.)); }
 else if(k==6){ if(tun) c=vec3(.90,.90,.87)*(.84+.2*n); else { highp float j=abs(fract(s)-.5), e=fwidth(s); c=vec3(.735,.725,.700)*((.88+.24*g.g)*(1.+d*.4)); c*=1.-.30*smoothstep(.485-e,.5,j)*clamp(1.2-e*5.,0.,1.); } }
 else if(k==7){ highp vec2 q=vec2(x/.60,s/.90); q.y+=.5*mod(floor(q.x),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); highp float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); float v=clamp(1.3-e*2.2,0.,1.); c=((vLook&32)!=0?vec3(.790,.765,.715):vec3(.665,.650,.625))*((.88+.24*g.g)*(1.+d*.45))*mix(1.,.93+.14*h,v); c*=1.-.24*smoothstep(.475-e,.5,max(f.x,f.y))*v; }
 else { c=((vLook&32)!=0?vec3(.165,.330,.640):vec3(.60,.355,.300))*((.90+.18*g.g)*(1.+d*.3)); if(mk) p=band(ax-(w-.14),.05,aa); }
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`;

// Il fiume: due trame di increspature che scorrono, riflesso del cielo più forte di striscio, rive scure riflesse e luccichio del sole.
export const acquaVert = `uniform highp float uT; ${GLSL.lightDecl} ${GLSL.fogDecl} out highp vec3 vP; out highp vec4 vU; out float vD, vS;
void main(){ highp vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz-cameraPosition; vU=vec4(w.xz/19.+uT*vec2(.011,-.016),w.zx/7.3+uT*vec2(-.021,.017)); vec4 mv=viewMatrix*w; vD=fog(mv.xyz); vS=exp(-vD*.006); gl_Position=projectionMatrix*mv; }`;
export const acquaFrag = HEAD + `uniform highp float uVicino; in highp vec3 vP; in highp vec4 vU; in float vD, vS; uniform mediump vec3 uSun, uSunCol, uSky; uniform vec3 uHor, uTop, uDisc; uniform sampler2D uNoise;
void main(){ if(uVicino>0.&&length(vP.xz)<uVicino) discard; vec4 a=texture(uNoise,vU.xy), b=texture(uNoise,vU.zw); vec2 k=(vec2(a.r+b.g,a.g+b.r)-1.)*(.05+.34*vS); highp vec3 v=normalize(vP), n=normalize(vec3(k.x,1.,k.y)), r=reflect(v,n); float f=.03+.97*pow(1.-clamp(-dot(v,n),0.,1.),4.2), h=clamp(r.y,0.,1.);
 vec3 cielo=mix(mix(uHor*vec3(.52,.60,.50),uHor,smoothstep(.02,.20,h+(a.b-.5)*.16)),uTop,smoothstep(.12,.75,h)), fondo=vec3(.235,.335,.270)*(uSky*.95+uSunCol*.30)*(.86+.28*a.b);
 vec3 c=mix(fondo,cielo,clamp(f*.92,0.,.9)); highp float s=max(dot(r,uSun),0.); s*=s; s*=s; s*=s; c+=uDisc*(s*s*s*s*.55+s*s*s*s*s*s*s*s*1.3); o=vec4(c*vFog.a+vFog.rgb,1.); }`;

// uCitta: seno e coseno dell'orientamento degli isolati, e quanto l'aria è limpida oltre i 14 km (solo dove si vedono le Alpi).
export const farVert = `in vec4 aTint; ${GLSL.lightDecl} ${GLSL.fogDecl} out vec3 vC, vL; out highp vec4 vW; out highp vec2 vK; out float vN, vU; uniform vec2 uOff; uniform vec3 uCitta;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vK=vec2(w.x*uCitta.y-w.y*uCitta.x,w.x*uCitta.x+w.y*uCitta.y)/88.; vec4 mv=modelViewMatrix*vec4(position,1.); highp float d=length(mv.xyz), l=max(0.,d-9000.)*uCitta.z; vN=.14*exp(-fog(mv.xyz*((d-l)/d))*.0004); vU=1.-aTint.a; vL=light(normalize(normal))*(.97*vFog.a); vC=aTint.rgb*vL; gl_Position=projectionMatrix*mv; }`;
// La città: isolati con i tetti, le strade tra uno e l'altro e i cortili; da molto lontano si fondono in una tinta sola.
export const farFrag = HEAD + `in vec3 vC, vL; in highp vec4 vW; in highp vec2 vK; in float vN, vU; uniform sampler2D uNoise;
void main(){ vec3 c=vC; if(vU>.02){ highp vec2 g=floor(vK), f=abs(fract(vK)-.5); highp float h=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453), a=fwidth(vK.x)+fwidth(vK.y); float m=max(f.x,f.y), z=clamp(a*.75-.35,0.,1.); vec3 t=mix(vec3(.635,.405,.325),vec3(.655,.640,.610),step(.58,h))*(.80+.42*fract(h*7.31)); t=mix(t,vec3(.47,.475,.48),smoothstep(.385-a*.2,.42+a*.2,m)); t=mix(t,vec3(.40,.47,.32),(1.-smoothstep(.12,.18,m))*.75*step(.3,fract(h*3.7))); vec2 n=texture(uNoise,vW.zw*.37).rg; t=mix(t,mix(vec3(.60,.50,.44),vec3(.72,.70,.67),smoothstep(.35,.68,n.g))*(.86+.28*n.r),z); c=mix(c,t*vL,vU*(.55+.45*smoothstep(.2,.6,vU))); }
 o=vec4(c*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`;

// Cielo: la sfumatura sta nei vertici di una cupola fitta all'orizzonte; nei pixel restano nuvole e disco del sole.
export const skyVert = `uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`;
export const skyFrag = `precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;
