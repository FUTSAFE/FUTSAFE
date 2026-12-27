import{A as cl,B as fa,D as hl,F as Bs,I as da,J as ul,K as Jn,N as At,O as fl,R as dl,S as pl,T as ml,b as Zh,ca as gl,e as sl,g as rl,h as al,i as ni,ia as xl,ja as pa,k as ua,ka as ma,l as ol,la as ga,ma as xa,na as vl,oa as va,s as Os,t as gi,v as Le,y as Zn,z as ll}from"./chunk-XL2IMG3Y.js";var Xt=c=>c-Math.floor(c),Ma=(c,t,e)=>Math.max(t,Math.min(e,c)),_a=(c,t,e)=>c+(t-c)*e,_l=(c,t,e)=>{let i=Ma((e-c)/(t-c),0,1);return i*i*(3-2*i)},ue=Math.sin,Kn=Math.cos,ya=1.43,yl=1.155,Jh=[[.93,.75,.62],[.85,.64,.49],[.9,.7,.56],[.72,.51,.37],[.49,.33,.23],[.95,.8,.69]],Kh=[[.13,.1,.08],[.22,.15,.1],[.4,.27,.17],[.1,.09,.09],[.66,.53,.32],[.6,.58,.56]],Ml=[[.93,.93,.92],[.8,.12,.16],[.1,.34,.62],[.97,.79,.12],[.16,.55,.36],[.15,.16,.18],[.55,.75,.88],[.94,.55,.18],[.88,.38,.58],[.46,.48,.52],[.9,.86,.76],[.36,.25,.5]],jh=[[.17,.23,.36],[.14,.15,.17],[.3,.38,.52],[.62,.55,.43],[.35,.36,.38],[.8,.77,.7]];function Sl(c){let t=c.geometry,e=t.attributes,i=c.material.uniforms,n=i.uMe?.value,s=i.uTempo?.value||0,r=t.instanceCount,o=e.position.count,l=t.index.array;if(!n||!r||i.uK||!i.uSky)return[];let a=e.position.array,h=e.normal?.array,u=e.normal?.itemSize||3,f=h instanceof Int8Array?1/127:1,d=e.aP?.array,p=e.aU?.array,m=e.aK?.array,g=e.iA.array,x=e.iB.array,v={position:new Float32Array(r*o*3),normal:new Float32Array(r*o*3),aC:new Float32Array(r*o*4),aUv:new Float32Array(r*o*2)},_=[];for(let b=0;b<r;b++){let I=g[b*4],O=g[b*4+1],B=g[b*4+2],Y=g[b*4+3],X=Math.round(x[b*3]),w=x[b*3+1],A=Math.round(x[b*3+2]),E=w*37.7,M=Math.hypot(I-n.x,B-n.z),R=_l(0,1,(75-M)/60),V=Xt(w*91)<.09&&X!==3&&X!==4?.66:.94+.1*Xt(w*53),N=(X===1?.17:X===6?.08:X===2||X===3?.055:.03)*Math.abs(ue(s*(4.6+1.5*Xt(w*7))+E))*R,k=n.x-I,D=n.z-B,L=((Math.atan2(k,D)-Y+3.14159)%6.28319+6.28319)%6.28319-3.14159,U=Y+Ma(L,-1.25,1.25)*_l(0,1,(48-M)/34),W=ue(U),Z=Kn(U);for(let $=0;$<o;$++){let F=[a[$*3],a[$*3+1],a[$*3+2]],P=h?[h[$*u]*f,h[$*u+1]*f,h[$*u+2]*f]:[0,0,1],q=[1,1,1],z=0,J=[0,0],H=b*o+$,Q=(G,lt)=>{let at=ue(lt),pt=Kn(lt),bt=F[1]-G;F=[F[0],G+bt*pt-F[2]*at,bt*at+F[2]*pt],P=[P[0],P[1]*pt-P[2]*at,P[1]*at+P[2]*pt]};if(d){let G=Math.round(d[$*4]),lt=Math.round(d[$*4+1]),at=X>2&&X<6?1:_a(.1+.55*(Xt(w*5)>=.72?1:0),1,R),pt=F[0]>0?1:-1;if(G>4){let pi=G>6,ha=Ma((yl-F[1])/.31,0,1)*(G===6||G===8?1:0),ne=-.08,pe=-.22,rn=0,ti=0;X===0?(ne=-.92,pe=-1.05,ti=.135+.075*ue(s*(11+3*Xt(w*9))+E)):X===1?(ne=-2.72+.22*ue(s*7+E),pe=-.25,rn=.2):X===2?pi&&(ne=-2.6,pe=-.2,rn=.1+.34*ue(s*8.5+E)):X===3?(ne=-2.62,pe=-.2,rn=.13):X===4?pi&&(ne=-2.35+.12*ue(s*2.6+E),pe=-.3,rn=.22*ue(s*3.1+E)):X===5?(ne=-1.22,pe=-.95,ti=.115):pi?(ne=-1.75-.55*ue(s*9+E),pe=-1.15):(ne=-.55,pe=-1.25,ti=.05),F[0]-=pt*ti*ha*at,Q(yl,G===6||G===8?_a(-.18,pe,at):0),Q(ya,_a(-.04,ne,at));let Fi=pt*rn*at,qn=ue(Fi),Xn=Kn(Fi),an=pt*.19,Ds=F[0]-an,ei=F[1]-ya;F[0]=an+Ds*Xn+ei*qn,F[1]=ya+ei*Xn-Ds*qn}let bt=Xt(w*3.7)<.7,Tt=A===1&&bt?[.5,.1,.17]:A===2&&bt?[.95,.95,.95]:Ml[Math.floor(Xt(w*17.3)*11.99)],yt=jh[Math.floor(Xt(w*23.1)*5.99)],Rt=lt;Rt===0?Rt=G>0&&G<5?Xt(w*8.1)<.62?2:0:G>4&&Xt(w*6.7)<.22?1:0:Rt===3&&Xt(w*8.1)<.62&&(Rt=2),q=Rt===0?Jh[Math.floor(Xt(w*11.9)*5.99)]:Rt===1?Tt:Rt===2?yt:Rt===3?[.92,.92,.92]:Rt===4?Xt(w*29)>=.45?[.13,.13,.15]:[.9,.9,.9]:Xt(w*41)<.22?A===1?[.5,.1,.17]:Ml[Math.floor(Xt(w*43.7)*11.99)]:Kh[Math.floor(Xt(w*13)*5.99)]}else{let G=Math.round(m[$]),lt=p[$*2],at=p[$*2+1],pt=F[2];if(z=lt>1.5?0:1,P=[0,0,1],z||(q=[.66,.55,.4]),X===3){if(G>0)F=[0,0,0];else{let bt=.1*(Xt(w*19)-.5)+.05*ue(s*2.6+E)*R,Tt=ue(bt),yt=Kn(bt),Rt=.9+.28*Xt(w*31);F=[(F[0]*yt-F[1]*Tt)*Rt,(F[0]*Tt+F[1]*yt)*Rt+1.9+.05*ue(s*5+E)*R,F[2]*Rt+.27];let pi=Math.floor(Xt(w*97)*19.99);J=[(pi%4+.008+lt*.984)*.25,1-(Math.floor(pi/4)+.99-at*.98)*.15625]}pt<0&&(P[2]=-1)}else if(G<1)F=[0,0,0];else{G===2&&(F[2]+=.13*F[0]*ue(s*6.2-F[0]*5.5+E),F[1]-=.1*F[0]*F[0]);let bt=.2*ue(s*3.1+E)-.1,Tt=ue(bt),yt=Kn(bt);F=[F[0]*yt+F[1]*Tt+.27,F[1]*yt-F[0]*Tt+1.93,F[2]+.16],J=[((A>1.5?w<.5?2:0:A>.5?w<.5?1:0:Xt(w*7)<.5?0:3)+.01+lt*.98)*.25,.0625+(.01+at*.98)*.15625]}}F=F.map(G=>G*V),F[1]+=N,v.position.set([F[0]*Z+F[2]*W+I,F[1]+O,F[2]*Z-F[0]*W+B],H*3),v.normal.set([P[0]*Z+P[2]*W,P[1],P[2]*Z-P[0]*W],H*3),v.aC.set([...q,z],H*4),v.aUv.set(J,H*2)}for(let $ of l)_.push(b*o+$)}let y={};for(let[b,I]of Object.entries({position:3,normal:3,aC:4,aUv:2}))y[b]={array:v[b],itemSize:I,count:r*o};let S=c.material.uniforms;return[{visible:!0,matrixWorld:c.matrixWorld,material:{side:2,transparent:!1,uniforms:{...S,uLit:{value:d?1:.62}}},geometry:{attributes:y,index:{array:Uint32Array.from(_),count:_.length}}}]}var Zl=1;var Jl=3,Zi=0,In=1,Gt=2;var Kl=1;var jl=100;var Ql=204,tc=205;var Xa=0,Ya=1,$a=2,gr=3,Za=4,Ja=5,Ka=6,ja=7,ho=0,ec=1,ic=2;var uo=1,fo=2,po=3,mo=4,go=5,xo=6,vo=7;var _o=300;var nc=302;var Xi=1e3,Mi=1001,Qa=1002,rs=1003;var ms=1006;var gs=1008;var sc=1009;var rc=1015;var Br=1023;var as=2300,xr=2301,dr=2302,to=2303,eo=2400,io=2401,no=2402;var Ji="",De="srgb",os="srgb-linear",so="linear",pr="srgb";var mr=7680;var xs=7682;var vs=514;var ac=519;var yo=35044,_s=35048;var Ft="300 es",Si=2e3,vr=2001;function Qh(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}var tu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tu.Float16Array=Float16Array);function eu(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function ro(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var bl={},Tn=null;function ao(...c){let t="THREE."+c.shift();Tn?Tn("log",t,...c):console.log(t,...c)}function oc(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function $t(...c){c=oc(c);let t="THREE."+c.shift();if(Tn)Tn("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function Pt(...c){c=oc(c);let t="THREE."+c.shift();if(Tn)Tn("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function bi(...c){let t=c.join(" ");t in bl||(bl[t]=!0,$t(...c))}var iu={[Xa]:Xa,[$a]:Ka,[Za]:Za,[gr]:Ja,[Ya]:Ya,[Ka]:$a,[ja]:ja,[Ja]:gr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sa=Math.PI/180,oo=180/Math.PI;function Ki(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fe[c&255]+fe[c>>8&255]+fe[c>>16&255]+fe[c>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[i&255]+fe[i>>8&255]+fe[i>>16&255]+fe[i>>24&255]).toLowerCase()}function xt(c,t,e){return Math.max(t,Math.min(e,c))}function nu(c,t){return(c%t+t)%t}function ba(c,t,e){return(1-e)*c+e*t}function zr(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lc(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function cc(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],a=i[n+1],h=i[n+2],u=i[n+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(u!==m||l!==f||a!==d||h!==p){let g=l*f+a*d+h*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let x=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);x=Math.sin(x*v)/_,o=Math.sin(o*v)/_,l=l*x+f*o,a=a*x+d*o,h=h*x+p*o,u=u*x+m*o}else{l=l*x+f*o,a=a*x+d*o,h=h*x+p*o,u=u*x+m*o;let v=1/Math.sqrt(l*l+a*a+h*h+u*u);l*=v,a*=v,h*=v,u*=v}}t[e]=l,t[e+1]=a,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let o=i[n],l=i[n+1],a=i[n+2],h=i[n+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+h*u+l*d-a*f,t[e+1]=l*p+h*f+a*u-o*d,t[e+2]=a*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,a=o(i/2),h=o(n/2),u=o(s/2),f=l(i/2),d=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*u+a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u+f*d*p;break;case"YZX":this._x=f*h*u+a*d*p,this._y=a*d*u+f*h*p,this._z=a*h*p-f*d*u,this._w=a*h*u-f*d*p;break;case"XZY":this._x=f*h*u-a*d*p,this._y=a*d*u-f*h*p,this._z=a*h*p+f*d*u,this._w=a*h*u+f*d*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-a)*d,this._z=(r-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+a)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-a)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(r-n)/d,this._x=(s+a)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,a=e._z,h=e._w;return this._x=i*h+r*o+n*a-s*l,this._y=n*h+r*l+s*o-i*a,this._z=s*h+r*a+i*l-n*o,this._w=r*h-i*o-n*l-s*a,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){let a=Math.acos(o),h=Math.sin(a);l=Math.sin(l*a)/h,e=Math.sin(e*a)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,a=2*(r*n-o*i),h=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+l*a+r*u-o*h,this.y=i+l*h+o*a-s*u,this.z=n+l*u+s*h-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ea.copy(this).projectOnVector(t),this.sub(Ea)}reflect(t){return this.sub(Ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new C,El=new Ze,ft=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,r,o,l,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,a)}set(t,e,i,n,s,r,o,l,a){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],a=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=n[0],g=n[3],x=n[6],v=n[1],_=n[4],y=n[7],S=n[2],b=n[5],I=n[8];return s[0]=r*m+o*v+l*S,s[3]=r*g+o*_+l*b,s[6]=r*x+o*y+l*I,s[1]=a*m+h*v+u*S,s[4]=a*g+h*_+u*b,s[7]=a*x+h*y+u*I,s[2]=f*m+d*v+p*S,s[5]=f*g+d*_+p*b,s[8]=f*x+d*y+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],a=t[7],h=t[8];return e*r*h-e*o*a-i*s*h+i*o*l+n*s*a-n*r*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],a=t[7],h=t[8],u=h*r-o*a,f=o*l-h*s,d=a*s-r*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(n*a-h*i)*m,t[2]=(o*i-n*r)*m,t[3]=f*m,t[4]=(h*e-n*l)*m,t[5]=(n*s-o*e)*m,t[6]=d*m,t[7]=(i*l-a*e)*m,t[8]=(r*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){let l=Math.cos(s),a=Math.sin(s);return this.set(i*l,i*a,-i*(l*r+a*o)+r+t,-n*a,n*l,-n*(-a*r+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new ft,Al=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function su(){let c={enabled:!0,workingColorSpace:os,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===pr&&(n.r=ci(n.r),n.g=ci(n.g),n.b=ci(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pr&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?so:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return c.define({[os]:{primaries:t,whitePoint:i,transfer:so,toXYZ:Al,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:Al,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),c}var ye=su();function ci(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function An(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var hn,_r=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hn===void 0&&(hn=ro("canvas")),hn.width=t.width,hn.height=t.height;let n=hn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=hn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=ci(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ci(e[i]/255)*255):e[i]=ci(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ru=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(Ta(n[r].image)):s.push(Ta(n[r]))}else s=Ta(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ta(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?_r.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var au=0,wa=new C,Ue=class c extends Ei{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,i=Mi,n=Mi,s=ms,r=gs,o=Br,l=sc,a=c.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Ki(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_o)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=_o;Ue.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,a=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(a+1)/2,y=(d+1)/2,S=(x+1)/2,b=(h+f)/4,I=(u+m)/4,O=(p+g)/4;return _>y&&_>S?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=b/i,s=I/i):y>S?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=O/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=I/s,n=O/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((a+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xt(this.x,t.x,e.x),this.y=xt(this.y,t.y,e.y),this.z=xt(this.z,t.z,e.z),this.w=xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xt(this.x,t,e),this.y=xt(this.y,t,e),this.z=xt(this.z,t,e),this.w=xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ls=class extends Ue{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=rs,this.minFilter=rs,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var te=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,r,o,l,a,h,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,a,h,u,f,d,p,m,g)}set(t,e,i,n,s,r,o,l,a,h,u,f,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=s,x[5]=r,x[9]=o,x[13]=l,x[2]=a,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/un.setFromMatrixColumn(t,0).length(),s=1/un.setFromMatrixColumn(t,1).length(),r=1/un.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),a=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*h,d=r*u,p=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=a,e[1]=d+p*a,e[5]=f-m*a,e[9]=-o*l,e[2]=m-f*a,e[6]=p+d*a,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=a*h,m=a*u;e[0]=f+m*o,e[4]=p*o-d,e[8]=r*a,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=m+f*o,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=a*h,m=a*u;e[0]=f-m*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=m-f*o,e[2]=-r*a,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,d=r*u,p=o*h,m=o*u;e[0]=l*h,e[4]=p*a-d,e[8]=f*a+m,e[1]=l*u,e[5]=m*a+f,e[9]=d*a-p,e[2]=-a,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*a,p=o*l,m=o*a;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-a*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*l,d=r*a,p=o*l,m=o*a;e[0]=l*h,e[4]=-u,e[8]=a*h,e[1]=f*u+m,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,lu)}lookAt(t,e,i){let n=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),xi.crossVectors(i,Ae),xi.lengthSq()===0&&(Math.abs(i.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),xi.crossVectors(i,Ae)),xi.normalize(),zs.crossVectors(Ae,xi),n[0]=xi.x,n[4]=zs.x,n[8]=Ae.x,n[1]=xi.y,n[5]=zs.y,n[9]=Ae.y,n[2]=xi.z,n[6]=zs.z,n[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],a=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],g=i[10],x=i[14],v=i[3],_=i[7],y=i[11],S=i[15],b=n[0],I=n[4],O=n[8],B=n[12],Y=n[1],X=n[5],w=n[9],A=n[13],E=n[2],M=n[6],R=n[10],V=n[14],N=n[3],k=n[7],D=n[11],L=n[15];return s[0]=r*b+o*Y+l*E+a*N,s[4]=r*I+o*X+l*M+a*k,s[8]=r*O+o*w+l*R+a*D,s[12]=r*B+o*A+l*V+a*L,s[1]=h*b+u*Y+f*E+d*N,s[5]=h*I+u*X+f*M+d*k,s[9]=h*O+u*w+f*R+d*D,s[13]=h*B+u*A+f*V+d*L,s[2]=p*b+m*Y+g*E+x*N,s[6]=p*I+m*X+g*M+x*k,s[10]=p*O+m*w+g*R+x*D,s[14]=p*B+m*A+g*V+x*L,s[3]=v*b+_*Y+y*E+S*N,s[7]=v*I+_*X+y*M+S*k,s[11]=v*O+_*w+y*R+S*D,s[15]=v*B+_*A+y*V+S*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],a=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15],v=l*d-a*f,_=o*d-a*u,y=o*f-l*u,S=r*d-a*h,b=r*f-l*h,I=r*u-o*h;return e*(m*v-g*_+x*y)-i*(p*v-g*S+x*b)+n*(p*_-m*S+x*I)-s*(p*y-m*b+g*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],o=t[9],l=t[2],a=t[6],h=t[10];return e*(r*h-o*a)-i*(s*h-o*l)+n*(s*a-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],a=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],v=e*o-i*r,_=e*l-n*r,y=e*a-s*r,S=i*l-n*o,b=i*a-s*o,I=n*a-s*l,O=h*m-u*p,B=h*g-f*p,Y=h*x-d*p,X=u*g-f*m,w=u*x-d*m,A=f*x-d*g,E=v*A-_*w+y*X+S*Y-b*B+I*O;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return t[0]=(o*A-l*w+a*X)*M,t[1]=(n*w-i*A-s*X)*M,t[2]=(m*I-g*b+x*S)*M,t[3]=(f*b-u*I-d*S)*M,t[4]=(l*Y-r*A-a*B)*M,t[5]=(e*A-n*Y+s*B)*M,t[6]=(g*y-p*I-x*_)*M,t[7]=(h*I-f*y+d*_)*M,t[8]=(r*w-o*Y+a*O)*M,t[9]=(i*Y-e*w-s*O)*M,t[10]=(p*b-m*y+x*v)*M,t[11]=(u*y-h*b-d*v)*M,t[12]=(o*B-r*X-l*O)*M,t[13]=(e*X-i*B+n*O)*M,t[14]=(m*_-p*S-g*v)*M,t[15]=(h*S-u*_+f*v)*M,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,a=s*r,h=s*o;return this.set(a*r+i,a*o-n*l,a*l+n*o,0,a*o+n*l,h*o+i,h*l-n*r,0,a*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,a=s+s,h=r+r,u=o+o,f=s*a,d=s*h,p=s*u,m=r*h,g=r*u,x=o*u,v=l*a,_=l*h,y=l*u,S=i.x,b=i.y,I=i.z;return n[0]=(1-(m+x))*S,n[1]=(d+y)*S,n[2]=(p-_)*S,n[3]=0,n[4]=(d-y)*b,n[5]=(1-(f+x))*b,n[6]=(g+v)*b,n[7]=0,n[8]=(p+_)*I,n[9]=(g-v)*I,n[10]=(1-(f+m))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=un.set(n[0],n[1],n[2]).length(),o=un.set(n[4],n[5],n[6]).length(),l=un.set(n[8],n[9],n[10]).length();s<0&&(r=-r),Ge.copy(this);let a=1/r,h=1/o,u=1/l;return Ge.elements[0]*=a,Ge.elements[1]*=a,Ge.elements[2]*=a,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=u,Ge.elements[9]*=u,Ge.elements[10]*=u,e.setFromRotationMatrix(Ge),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,r,o=Si,l=!1){let a=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(o===Si)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===vr)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Si,l=!1){let a=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(o===Si)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===vr)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=p,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},un=new C,Ge=new te,ou=new C(0,0,0),lu=new C(1,1,1),xi=new C,zs=new C,Ae=new C,wl=new te,Rl=new Ze,Ai=class c{constructor(t=0,e=0,i=0,n=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],a=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cu=0,Cl=new C,fn=new Ze,si=new te,ks=new C,jn=new C,hu=new C,uu=new Ze,Il=new C(1,0,0),Pl=new C(0,1,0),Ll=new C(0,0,1),Nl={type:"added"},fu={type:"removed"},dn={type:"childadded",child:null},Ra={type:"childremoved",child:null},Ca=!0,Ia=!0,Je=class c extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new C,e=new Ai,i=new Ze,n=new C(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new te},normalMatrix:{value:new ft}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ca,this.matrixWorldAutoUpdate=Ia,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fn.setFromAxisAngle(t,e),this.quaternion.multiply(fn),this}rotateOnWorldAxis(t,e){return fn.setFromAxisAngle(t,e),this.quaternion.premultiply(fn),this}rotateX(t){return this.rotateOnAxis(Il,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Il,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ks.copy(t):ks.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(jn,ks,this.up):si.lookAt(ks,jn,this.up),this.quaternion.setFromRotationMatrix(si),n&&(si.extractRotation(n.matrixWorld),fn.setFromRotationMatrix(si),this.quaternion.premultiply(fn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),dn.child=t,this.dispatchEvent(dn),dn.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fu),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),dn.child=t,this.dispatchEvent(dn),dn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let a=0,h=l.length;a<h;a++){let u=l[a];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,a=this.material.length;l<a;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=r(t.geometries),l=r(t.materials),a=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),a.length>0&&(i.textures=a),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){let l=[];for(let a in o){let h=o[a];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia=t}};Je.DEFAULT_UP=new C(0,1,0);var Re=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}};var hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},He={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Pa(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=nu(t,1),e=xt(e,0,1),i=xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Pa(r,s,t+1/3),this.g=Pa(r,s,t),this.b=Pa(r,s,t-1/3)}return ye.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=hc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ye.workingToColorSpace(de.copy(this),t),Math.round(xt(de.r*255,0,255))*65536+Math.round(xt(de.g*255,0,255))*256+Math.round(xt(de.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(de.copy(this),e);let i=de.r,n=de.g,s=de.b,r=Math.max(i,n,s),o=Math.min(i,n,s),l,a,h=(o+r)/2;if(o===r)l=0,a=0;else{let u=r-o;switch(a=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=a,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(de.copy(this),e),t.r=de.r,t.g=de.g,t.b=de.b,t}getStyle(t=De){ye.workingToColorSpace(de.copy(this),t);let e=de.r,i=de.g,n=de.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(He),this.setHSL(He.h+t,He.s+e,He.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(He),t.getHSL(Gi),He.s===0&&(He.h=Gi.h),Gi.s===0&&(Gi.h=He.h);let i=ba(He.h,Gi.h,e),n=ba(He.s,Gi.s,e),s=ba(He.l,Gi.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},de=new Ot;Ot.NAMES=hc;var Ti=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ve=new C,ri=new C,La=new C,ai=new C,pn=new C,mn=new C,Dl=new C,Na=new C,Da=new C,Ua=new C,Fa=new we,Oa=new we,Ba=new we,wn=class c{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ve.subVectors(t,e),n.cross(Ve);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ve.subVectors(n,e),ri.subVectors(i,e),La.subVectors(t,e);let r=Ve.dot(Ve),o=Ve.dot(ri),l=Ve.dot(La),a=ri.dot(ri),h=ri.dot(La),u=r*a-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(a*l-o*h)*f,p=(r*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(r,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Fa.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Fa.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,i),Ba.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Fa,s.x),r.addScaledVector(Oa,s.y),r.addScaledVector(Ba,s.z),r}static isFrontFacing(t,e,i,n){return Ve.subVectors(i,e),ri.subVectors(t,e),Ve.cross(ri).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ve.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ve.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return c.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,o;pn.subVectors(n,i),mn.subVectors(s,i),Na.subVectors(t,i);let l=pn.dot(Na),a=mn.dot(Na);if(l<=0&&a<=0)return e.copy(i);Da.subVectors(t,n);let h=pn.dot(Da),u=mn.dot(Da);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*a;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(pn,r);Ua.subVectors(t,s);let d=pn.dot(Ua),p=mn.dot(Ua);if(p>=0&&d<=p)return e.copy(s);let m=d*a-l*p;if(m<=0&&a>=0&&p<=0)return o=a/(a-p),e.copy(i).addScaledVector(mn,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Dl.subVectors(s,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Dl,o);let x=1/(g+m+f);return r=m*x,o=f*x,e.copy(i).addScaledVector(pn,r).addScaledVector(mn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(We.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(We.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=We.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,We):We.fromBufferAttribute(s,r),We.applyMatrix4(t.matrixWorld),this.expandByPoint(We);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gs.copy(i.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,We),We.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qn),Hs.subVectors(this.max,Qn),gn.subVectors(t.a,Qn),xn.subVectors(t.b,Qn),vn.subVectors(t.c,Qn),!za(du,gn,xn,vn,Hs)))return!1;vi.subVectors(xn,gn),_i.subVectors(vn,xn),Hi.subVectors(gn,vn);let e=[0,-vi.z,vi.y,0,-_i.z,_i.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,_i.z,0,-_i.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-_i.y,_i.x,0,-Hi.y,Hi.x,0];return za(e,gn,xn,vn,Hs)?(Vs.crossVectors(vi,_i),e=[Vs.x,Vs.y,Vs.z],za(e,gn,xn,vn,Hs)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,We).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(We).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new C,new C,new C,new C,new C,new C,new C,new C],We=new C,Gs=new wi,gn=new C,xn=new C,vn=new C,vi=new C,_i=new C,Hi=new C,Qn=new C,Hs=new C,Vs=new C,Vi=new C,du=[1,0,0,0,1,0,0,0,1];function za(c,t,e,i,n){for(let s=0,r=c.length-3;s<=r;s+=3){Vi.fromArray(c,s);let o=n.x*Math.abs(Vi.x)+n.y*Math.abs(Vi.y)+n.z*Math.abs(Vi.z),l=t.dot(Vi),a=e.dot(Vi),h=i.dot(Vi);if(Math.max(-Math.max(l,a,h),Math.min(l,a,h))>o)return!1}return!0}var Yt=new C,Ws=new gt,pu=0,ct=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yo,this.updateRanges=[],this.gpuType=rc,this.version=0,this._normalizationScale=t!==void 0?zr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix3(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Yt.fromBufferAttribute(this,e),Yt.applyMatrix4(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yt.fromBufferAttribute(this,e),Yt.applyNormalMatrix(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yt.fromBufferAttribute(this,e),Yt.transformDirection(t),this.setXYZ(e,Yt.x,Yt.y,Yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cc(t,this.array)}};var Sr=class extends ct{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends ct{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends ct{constructor(t,e,i){super(new Float32Array(t),e,i)}},mu=new wi,ts=new C,ka=new C,Ke=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mu.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ts,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(ka)),this.expandByPoint(ts.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gu=0,Ne=new te,Ga=new Je,_n=new C,Te=new wi,es=new wi,Xe=new C,qs=new C,Xs=new C,kt=class c extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,i){return Ne.makeTranslation(t,e,i),this.applyMatrix4(Ne),this}scale(t,e,i){return Ne.makeScale(t,e,i),this.applyMatrix4(Ne),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_n).negate(),this.translate(_n.x,_n.y,_n.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Te.setFromBufferAttribute(s),this.morphTargetsRelative?(qs.addVectors(this.boundingBox.min,Te.min),Xs.addVectors(this.boundingBox.max,Te.max),this.boundingBox.expandByPoint(qs),this.boundingBox.expandByPoint(Xs)):(this.boundingBox.expandByPoint(Te.min),this.boundingBox.expandByPoint(Te.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Te.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(qs.addVectors(Te.min,es.min),Xs.addVectors(Te.max,es.max),Te.expandByPoint(qs),Te.expandByPoint(Xs)):(Te.expandByPoint(es.min),Te.expandByPoint(es.max))}Te.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Xe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Xe));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],l=this.morphTargetsRelative;for(let a=0,h=o.count;a<h;a++)Xe.fromBufferAttribute(o,a),l&&(_n.fromBufferAttribute(t,a),Xe.add(_n)),n=Math.max(n,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],a=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new C,l[B]=new C;let h=new C,u=new C,f=new C,d=new gt,p=new gt,m=new gt,g=new C,x=new C;function v(B,Y,X){a[B]=a[Y]=a[X]=1,h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,Y),f.fromBufferAttribute(i,X),d.fromBufferAttribute(s,B),p.fromBufferAttribute(s,Y),m.fromBufferAttribute(s,X),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(w),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(w),o[B].add(g),o[Y].add(g),o[X].add(g),l[B].add(x),l[Y].add(x),l[X].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,Y=_.length;B<Y;++B){let X=_[B],w=X.start,A=X.count;for(let E=w,M=Math.min(t.count,w+A);E<M;E+=3)v(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new C,S=new C,b=new C,I=new C;function O(B){b.fromBufferAttribute(n,B),I.copy(b);let Y=o[B];y.copy(Y),y.sub(b.multiplyScalar(b.dot(Y))).normalize(),y.lengthSq()===0&&(Math.abs(I.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(I,y).normalize()),S.crossVectors(I,Y);let w=S.dot(l[B])<0?-1:1;r.setXYZW(B,y.x,y.y,y.z,w)}for(let B=0,Y=i.count;B<Y;++B)a[B]&&O(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ct(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new C,s=new C,r=new C,o=new C,l=new C,a=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),a.fromBufferAttribute(i,g),o.add(h),l.add(h),a.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,a.x,a.y,a.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,l){let a=o.array,h=o.itemSize,u=o.normalized,f=new a.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*h;for(let x=0;x<h;x++)f[p++]=a[d++]}return new ct(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],a=t(l,i);e.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let l=[],a=s[o];for(let h=0,u=a.length;h<u;h++){let f=a[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let a=r[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let a=i[l];t.data.attributes[l]=a.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let a in n){let h=n[a];this.setAttribute(a,h.clone(e))}let s=t.morphAttributes;for(let a in s){let h=[],u=s[a];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let a=0,h=r.length;a<h;a++){let u=r[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ul(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=Ki()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}var ge=new C,cs=class c{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?zr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ct(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cc(t,this.data.array)}},Ha=new C,xu=new C,vu=new ft,$e=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ha.subVectors(i,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vu.getNormalMatrix(t),n=this.coplanarPoint(Ha).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_u=0,Rn=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Kl,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=tc,this.blendEquation=jl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $e().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cn=class extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yn,is=new C,Mn=new C,Sn=new C,bn=new gt,ns=new gt,uc=new te,Ys=new C,ss=new C,$s=new C,Fl=new gt,Va=new gt,Ol=new gt,hs=class extends Je{constructor(t=new Cn){if(super(),this.isSprite=!0,this.type="Sprite",yn===void 0){yn=new kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Er(e,5);yn.setIndex([0,1,2,0,2,3]),yn.setAttribute("position",new cs(i,3,0,!1)),yn.setAttribute("uv",new cs(i,2,3,!1))}this.geometry=yn,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mn.setFromMatrixScale(this.matrixWorld),uc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mn.multiplyScalar(-Sn.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let r=this.center;Zs(Ys.set(-.5,-.5,0),Sn,r,Mn,n,s),Zs(ss.set(.5,-.5,0),Sn,r,Mn,n,s),Zs($s.set(.5,.5,0),Sn,r,Mn,n,s),Fl.set(0,0),Va.set(1,0),Ol.set(1,1);let o=t.ray.intersectTriangle(Ys,ss,$s,!1,is);if(o===null&&(Zs(ss.set(-.5,.5,0),Sn,r,Mn,n,s),Va.set(0,1),o=t.ray.intersectTriangle(Ys,$s,ss,!1,is),o===null))return;let l=t.ray.origin.distanceTo(is);l<t.near||l>t.far||e.push({distance:l,point:is.clone(),uv:wn.getInterpolation(is,Ys,ss,$s,Fl,Va,Ol,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Zs(c,t,e,i,n,s){bn.subVectors(c,e).addScalar(.5).multiply(i),n!==void 0?(ns.x=s*bn.x-n*bn.y,ns.y=n*bn.x+s*bn.y):ns.copy(bn),c.copy(t),c.x+=ns.x,c.y+=ns.y,c.applyMatrix4(uc)}var li=new C,Wa=new C,Js=new C,Ks=new C,Ar=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wa.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),Ks.copy(this.origin).sub(Wa);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Js),o=Ks.dot(this.direction),l=-Ks.dot(Js),a=Ks.lengthSq(),h=Math.abs(1-r*r),u,f,d,p;if(h>0)if(u=r*l-o,f=r*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+a}else f=s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+a;else f=-s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+a;else f<=-p?(u=Math.max(0,-(-r*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+a):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+a):(u=Math.max(0,-(r*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+a);else f=r>0?-s:s,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wa).addScaledVector(Js,f),d}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let i=li.dot(this.direction),n=li.dot(li)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(i=(t.min.x-f.x)*a,n=(t.max.x-f.x)*a):(i=(t.max.x-f.x)*a,n=(t.min.x-f.x)*a),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,n,s){let r=this.origin,o=this.direction,l=o.x,a=o.y,h=o.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,m=e.y-r.y,g=e.z-r.z,x=i.x-r.x,v=i.y-r.y,_=i.z-r.z,y=Math.abs(l),S=Math.abs(a),b=Math.abs(h),I,O,B,Y,X,w,A,E,M,R,V,N;if(y>=S&&y>=b?(B=l,w=u,M=p,N=x,l>=0?(I=a,O=h,Y=f,X=d,A=m,E=g,R=v,V=_):(I=h,O=a,Y=d,X=f,A=g,E=m,R=_,V=v)):S>=b?(B=a,w=f,M=m,N=v,a>=0?(I=h,O=l,Y=d,X=u,A=g,E=p,R=_,V=x):(I=l,O=h,Y=u,X=d,A=p,E=g,R=x,V=_)):(B=h,w=d,M=g,N=_,h>=0?(I=l,O=a,Y=u,X=f,A=p,E=m,R=x,V=v):(I=a,O=l,Y=f,X=u,A=m,E=p,R=v,V=x)),B===0)return null;let k=I/B,D=O/B,L=1/B,U=Y-k*w,W=X-D*w,Z=A-k*M,$=E-D*M,F=R-k*N,P=V-D*N,q=F*$-P*Z,z=U*P-W*F,J=Z*W-$*U;if(n){if(q<0||z<0||J<0)return null}else if((q<0||z<0||J<0)&&(q>0||z>0||J>0))return null;let H=q+z+J;if(H===0)return null;let Q=L*(q*w+z*M+J*N);return(H>0?Q<0:Q>0)?null:this.at(Q/H,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bl=new te,Wi=new Ar,js=new Ke,zl=new C,Qs=new C,tr=new C,er=new C,kl=new C,Gl=new C,Hl=new C,ir=new gt,nr=new gt,sr=new gt,qa=new we,rr=new we,Vl=new C,ar=new C,Ut=class extends Je{constructor(t=new kt,e=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],r=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){rr.setScalar(0);for(let a=0,h=r.length;a<h;a++){let u=l[a];u!==0&&(qa.fromBufferAttribute(r[a],e),o?rr.addScaledVector(qa,u):rr.addScaledVector(qa.sub(i),u))}i.add(rr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(s),Wi.copy(t.ray).recast(t.near),!(js.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(js,zl)===null||Wi.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Bl.copy(s).invert(),Wi.copy(t.ray).applyMatrix4(Bl),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,a=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let b=o.getX(y),I=o.getX(y+1),O=o.getX(y+2);n=or(this,x,t,i,a,h,u,b,I,O),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);n=or(this,r,t,i,a,h,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let b=y,I=y+1,O=y+2;n=or(this,x,t,i,a,h,u,b,I,O),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=g,_=g+1,y=g+2;n=or(this,r,t,i,a,h,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function yu(c,t,e,i,n,s,r,o){let l;if(t.side===In?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===Zi,o),l===null)return null;ar.copy(o),ar.applyMatrix4(c.matrixWorld);let a=e.ray.origin.distanceTo(ar);return a<e.near||a>e.far?null:{distance:a,point:ar.clone(),object:c}}function or(c,t,e,i,n,s,r,o,l,a){c.getVertexAttribute("position",o,Qs),c.getVertexAttribute("position",l,tr),c.getVertexAttribute("position",a,er);let h=yu(c,t,e,i,Qs,tr,er,Vl);if(h){let u=new C;wn.getBarycoord(Vl,Qs,tr,er,u),n&&(c.getVertexAttribute("uv",o,ir),c.getVertexAttribute("uv",l,nr),c.getVertexAttribute("uv",a,sr),h.uv=new gt().addScaledVector(ir,u.x).addScaledVector(nr,u.y).addScaledVector(sr,u.z)),s&&(c.getVertexAttribute("uv1",o,ir),c.getVertexAttribute("uv1",l,nr),c.getVertexAttribute("uv1",a,sr),h.uv1=new gt().addScaledVector(ir,u.x).addScaledVector(nr,u.y).addScaledVector(sr,u.z)),r&&(c.getVertexAttribute("normal",o,kl),c.getVertexAttribute("normal",l,Gl),c.getVertexAttribute("normal",a,Hl),h.normal=new C().addScaledVector(kl,u.x).addScaledVector(Gl,u.y).addScaledVector(Hl,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c:a,normal:new C,materialIndex:0};wn.getNormal(Qs,tr,er,f.normal),h.face=f,h.barycoord=u}return h}var us=class extends Ue{constructor(t=null,e=1,i=1,n,s,r,o,l,a=rs,h=rs,u,f){super(null,r,o,l,a,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class extends ct{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var qi=new Ke,Mu=new gt(.5,.5),lr=new C,fs=class{constructor(t=new $e,e=new $e,i=new $e,n=new $e,s=new $e,r=new $e){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],a=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],_=s[13],y=s[14],S=s[15];if(n[0].setComponents(a-r,d-h,x-p,S-v).normalize(),n[1].setComponents(a+r,d+h,x+p,S+v).normalize(),n[2].setComponents(a+o,d+u,x+m,S+_).normalize(),n[3].setComponents(a-o,d-u,x-m,S-_).normalize(),i)n[4].setComponents(l,f,g,y).normalize(),n[5].setComponents(a-l,d-f,x-g,S-y).normalize();else if(n[4].setComponents(a-l,d-f,x-g,S-y).normalize(),e===Si)n[5].setComponents(a+l,d+f,x+g,S+y).normalize();else if(e===vr)n[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Mu.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(lr.x=n.normal.x>0?t.max.x:t.min.x,lr.y=n.normal.y>0?t.max.y:t.min.y,lr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yi=class extends Ue{constructor(t,e,i,n,s,r,o,l,a){super(t,e,i,n,s,r,o,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class c extends kt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],o=[],l=[],a=new C,h=new gt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;a.x=t*Math.cos(d),a.y=t*Math.sin(d),r.push(a.x,a.y,a.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function Mo(c){let t={};for(let e in c){t[e]={};for(let i in c[e]){let n=c[e][i];if(Wl(n))n.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Wl(n[0])){let s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function xe(c){let t={};for(let e=0;e<c.length;e++){let i=Mo(c[e]);for(let n in i)t[n]=i[n]}return t}function Wl(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Su(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(n.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new we().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new te().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};function En(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function cr(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var Ri=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eo,endingEnd:eo}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],l=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case io:s=t,o=2*e-i;break;case no:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case io:r=t,l=2*i-e;break;case no:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}let a=(i-e)*.5,h=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,a=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let S=0;S!==o;++S)s[S]=x*r[h+S]+v*r[a+S]+_*r[l+S]+y*r[u+S];return s}},Rr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,a=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)s[f]=r[a+f]*u+r[l+f]*h;return s}},Cr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ir=class extends Ri{interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,a=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),m=1-p;for(let g=0;g!==o;++g)s[g]=r[a+g]*m+r[l+g]*p;return s}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let m=r[a+p],g=r[l+p],x=d*f+p*2,v=u[x],_=u[x+1],y=t*f+p*2,S=h[y],b=h[y+1],I=Tu(i,e,v,S,n);s[p]=fc(I,m,_,b,g)}return s}};function fc(c,t,e,i,n){let s=1-c;return s*s*s*t+3*s*s*c*e+3*s*c*c*i+c*c*c*n}function Au(c,t,e,i,n){let s=1-c;return 3*s*s*(e-t)+6*s*c*(i-e)+3*c*c*(n-i)}function Tu(c,t,e,i,n){let s=(c-t)/(n-t);for(let r=0;r<8;r++){let o=fc(s,t,e,i,n)-c;if(Math.abs(o)<1e-10)break;let l=Au(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ce=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=En(e,this.TimeBufferType),this.values=En(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:En(t.times,Array),values:En(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),cr(t.settings)&&(i.settings={inTangents:En(t.settings.inTangents,Array),outTangents:En(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ir(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case as:e=this.InterpolantFactoryMethodDiscrete;break;case xr:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break;case to:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return to}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;cr(this.settings)&&(ql(this.settings.inTangents,t),ql(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;cr(this.settings)&&(Xl(this.settings.inTangents,t),Xl(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(n!==void 0&&eu(n))for(let o=0,l=n.length;o!==l;++o){let a=n[o];if(isNaN(a)){Pt("KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===dr,s=t.length-1,r=1;for(let o=1;o<s;++o){let l=!1,a=t[o],h=t[o+1];if(a!==h&&(o!==1||a!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let u=o*i,f=r*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*i,l=r*i,a=0;a!==i;++a)e[l+a]=e[o+a];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,cr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ql(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]+=t}function Xl(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]*=t}Ce.prototype.ValueTypeName="";Ce.prototype.TimeBufferType=Float32Array;Ce.prototype.ValueBufferType=Float32Array;Ce.prototype.DefaultInterpolation=xr;var Ci=class extends Ce{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=as;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Ce{constructor(t,e,i,n){super(t,e,i,n)}};Pr.prototype.ValueTypeName="color";var Lr=class extends Ce{constructor(t,e,i,n){super(t,e,i,n)}};Lr.prototype.ValueTypeName="number";var Nr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),a=t*o;for(let h=a+o;a!==h;a+=4)Ze.slerpFlat(s,0,r,a-o,r,a,l);return s}},ps=class extends Ce{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Nr(this.times,this.values,this.getValueSize(),t)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Ce{constructor(t,e,i){super(t,e,i)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=as;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends Ce{constructor(t,e,i,n){super(t,e,i,n)}};Dr.prototype.ValueTypeName="vector";var Ur=class{constructor(t,e,i){let n=this,s=!1,r=0,o=0,l,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],p=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dc=new Ur,Fr=class{constructor(t){this.manager=t!==void 0?t:dc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new C,ur=new Ze,Ye=new C,Or=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hr,ur,Ye),Ye.x===1&&Ye.y===1&&Ye.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,Ye.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(hr,ur,Ye),Ye.x===1&&Ye.y===1&&Ye.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,Ye.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},yi=new C,Yl=new gt,$l=new gt,$i=class extends Or{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Yl,$l),e.subVectors($l,Yl)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,a=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/a,n*=r.width/l,i*=r.height/a}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hi=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var So="\\[\\]\\.:\\/",wu=new RegExp("["+So+"]","g"),bo="[^"+So+"]",Ru="[^"+So.replace("\\.","")+"]",Cu=/((?:WC+[\/:])*)/.source.replace("WC",bo),Iu=/(WCOD+)?/.source.replace("WCOD",Ru),Pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bo),Lu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bo),Nu=new RegExp("^"+Cu+Iu+Pu+Lu+"$"),Du=["material","materials","bones","map"],fr=["__proto__","constructor","prototype"],lo=class{constructor(t,e,i){let n=i||Dt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Dt=class c{constructor(t,e,i){this.path=e,this.parsedPath=i||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,i):new c(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wu,"")}static parseTrackName(t){let e=Nu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Du.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(fr.includes(i)||fr.includes(e.objectIndex)||fr.includes(n)||fr.includes(s)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let a=e.objectIndex;switch(i){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(a!==void 0){if(t[a]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let r=t[n];if(r===void 0){let a=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+a+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(r[s]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=lo;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N0=new Float32Array(1);var co=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$u=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,af=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Df=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,td=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Md=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ed=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Id=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$d=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ip=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,np=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ap=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,up=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:Uu,alphahash_pars_fragment:Fu,alphamap_fragment:Ou,alphamap_pars_fragment:Bu,alphatest_fragment:zu,alphatest_pars_fragment:ku,aomap_fragment:Gu,aomap_pars_fragment:Hu,batching_pars_vertex:Vu,batching_vertex:Wu,begin_vertex:qu,beginnormal_vertex:Xu,bsdfs:Yu,iridescence_fragment:$u,bumpmap_pars_fragment:Zu,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Ku,clipping_planes_pars_vertex:ju,clipping_planes_vertex:Qu,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:ff,envmap_fragment:df,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:wf,envmap_vertex:xf,fog_vertex:vf,fog_pars_vertex:_f,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Af,lights_pars_begin:Tf,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:If,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Nf,lights_fragment_begin:Df,lights_fragment_maps:Uf,lights_fragment_end:Ff,lightprobes_pars_fragment:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:qf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Kf,morphtarget_vertex:jf,normal_fragment_begin:Qf,normal_fragment_maps:td,normal_pars_fragment:ed,normal_pars_vertex:id,normal_vertex:nd,normalmap_pars_fragment:sd,clearcoat_normal_fragment_begin:rd,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:od,iridescence_pars_fragment:ld,opaque_fragment:cd,packing:hd,premultiplied_alpha_fragment:ud,project_vertex:fd,dithering_fragment:dd,dithering_pars_fragment:pd,roughnessmap_fragment:md,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:xd,shadowmap_pars_vertex:vd,shadowmap_vertex:_d,shadowmask_pars_fragment:yd,skinbase_vertex:Md,skinning_pars_vertex:Sd,skinning_vertex:bd,skinnormal_vertex:Ed,specularmap_fragment:Ad,specularmap_pars_fragment:Td,tonemapping_fragment:wd,tonemapping_pars_fragment:Rd,transmission_fragment:Cd,transmission_pars_fragment:Id,uv_pars_fragment:Pd,uv_pars_vertex:Ld,uv_vertex:Nd,worldpos_vertex:Dd,background_vert:Ud,background_frag:Fd,backgroundCube_vert:Od,backgroundCube_frag:Bd,cube_vert:zd,cube_frag:kd,depth_vert:Gd,depth_frag:Hd,distance_vert:Vd,distance_frag:Wd,equirect_vert:qd,equirect_frag:Xd,linedashed_vert:Yd,linedashed_frag:$d,meshbasic_vert:Zd,meshbasic_frag:Jd,meshlambert_vert:Kd,meshlambert_frag:jd,meshmatcap_vert:Qd,meshmatcap_frag:tp,meshnormal_vert:ep,meshnormal_frag:ip,meshphong_vert:np,meshphong_frag:sp,meshphysical_vert:rp,meshphysical_frag:ap,meshtoon_vert:op,meshtoon_frag:lp,points_vert:cp,points_frag:hp,shadow_vert:up,shadow_frag:fp,sprite_vert:dp,sprite_frag:pp};var K={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},pc={basic:{uniforms:xe([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:xe([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:xe([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:xe([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:xe([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Ot(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:xe([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:xe([K.points,K.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:xe([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:xe([K.common,K.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:xe([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:xe([K.sprite,K.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:xe([K.common,K.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:xe([K.lights,K.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};pc.physical={uniforms:xe([pc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var mp=new ft;mp.set(-1,0,0,0,1,0,0,0,1);var w_={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};var R_=new Float32Array(16),C_=new Float32Array(9),I_=new Float32Array(4);var P_={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[mo]:"ACESFilmic",[xo]:"AgX",[vo]:"Neutral",[go]:"Custom"};var L_={[Zl]:"SHADOWMAP_TYPE_PCF",[Jl]:"SHADOWMAP_TYPE_VSM"};var N_={[nc]:"ENVMAP_MODE_REFRACTION"};var D_={[ho]:"ENVMAP_BLENDING_MULTIPLY",[ec]:"ENVMAP_BLENDING_MIX",[ic]:"ENVMAP_BLENDING_ADD"};var gp=new ft;gp.set(-1,0,0,0,1,0,0,0,1);var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Eo=class{constructor(c,t,e,i,n){this.L=[[c,t,e]],this.flip=i;let[s,r,o]=this.L[0];for(;r>1&&o>1;){let l=r>>1,a=o>>1,h=new Uint8ClampedArray(l*a*4);for(let u=0;u<a;u++)for(let f=0;f<l;f++)for(let d=0;d<4;d++){let p=(u*2*r+f*2)*4+d;h[(u*l+f)*4+d]=(s[p]+s[p+4]+s[p+r*4]+s[p+r*4+4])/4}this.L.push([s=h,r=l,o=a])}}get(c,t,e,i,n){let[s,r,o]=this.L[Math.max(0,Math.min(this.L.length-1,Math.round(e)))];this.flip&&(t=1-t),n&&(c-=Math.floor(c),t-=Math.floor(t));let l=c*r-.5,a=t*o-.5,h=Math.floor(l),u=Math.floor(a),f=l-h,d=a-u,p=n?(I,O)=>(I%O+O)%O:(I,O)=>I<0?0:I>=O?O-1:I,m=p(h,r),g=p(h+1,r),x=p(u,o)*r,v=p(u+1,o)*r,_=(x+m)*4,y=(x+g)*4,S=(v+m)*4,b=(v+g)*4;for(let I=0;I<4;I++)i[I]=((s[_+I]*(1-f)+s[y+I]*f)*(1-d)+(s[S+I]*(1-f)+s[b+I]*f)*d)/255}},mc=new WeakMap,To=document.createElement("canvas"),Ao=To.getContext("2d",{willReadFrequently:!0});function ys(c){if(!c||!c.image)return null;let t=c.image,e=mc.get(t);if(e&&e.v===c.version)return e.t;let i;if(t.depth){i=[];let n=t.width*t.height*4;for(let s=0;s<t.depth;s++)i.push(new Eo(t.data.subarray(s*n,(s+1)*n),t.width,t.height,!1))}else if(t.data)i=new Eo(t.data,t.width,t.height,!1);else{To.width=t.width,To.height=t.height,Ao.clearRect(0,0,t.width,t.height),Ao.drawImage(t,0,0);let n=Ao.getImageData(0,0,t.width,t.height).data;if(c.premultiplyAlpha)for(let s=0;s<n.length;s+=4){let r=n[s+3]/255;n[s]*=r,n[s+1]*=r,n[s+2]*=r}i=new Eo(n,t.width,t.height,c.flipY)}return mc.set(t,{t:i,v:c.version}),i}var xp={getExtension:()=>({UNMASKED_RENDERER_WEBGL:1}),getParameter:()=>"Adreno (TM) 615",isContextLost:()=>!1,getProgramParameter:()=>!0,LINK_STATUS:1},Ms=(c,t,e)=>(e=Math.max(0,Math.min(1,(e-c)/(t-c))),e*e*(3-2*e)),Bt=(c,t,e)=>c+(t-c)*e,gc=class{constructor({canvas:c}){this.domElement=this.canvas=c,this.info={autoReset:!1,programs:[],render:{calls:0,triangles:0},reset(){this.render.calls=this.render.triangles=0}},this.debug={},this.shadowMap={},this.pr=1}getContext(){return xp}setOpaqueSort(){}getPixelRatio(){return this.pr}getViewport(c){return c}setViewport(){}setScissorTest(){}setClearColor(){}clear(){}initTexture(){}async compileAsync(){}setDrawingBufferSize(c,t,e){this.pr=e,this.canvas.width=Math.floor(c*e),this.canvas.height=Math.floor(t*e)}render(c,t){c.updateMatrixWorld(),t.updateMatrixWorld();let e=new fs().setFromProjectionMatrix(new te().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),i=[],n=s=>{if(s.visible){s.isMesh&&s.geometry?.index&&(!s.frustumCulled||e.intersectsObject(s))&&(i.push(s),this.info.render.calls++,this.info.render.triangles+=s.geometry.index.count/3);for(let r of s.children)n(r)}};n(c),window.SCATTA&&i.length>3&&(window.SCATTA=!1,this.disegna(i,t))}disegna(c,t){let e=this.canvas.width,i=this.canvas.height,n=this.canvas.getContext("2d"),s=n.createImageData(e,i),r=new Float32Array(e*i*3),o=new Float32Array(e*i),l=new Uint8Array(e*i),a=t.matrixWorldInverse.elements,h=t.projectionMatrix.elements,u=t.near;this.conta={},c.sort((d,p)=>(d.material.transparent?1:0)-(p.material.transparent?1:0)||d.renderOrder-p.renderOrder);let f=c.find(d=>d.material.side===In);for(let d of c)d!==f&&this.maglia(d,{W:e,H:i,col:r,Z:o,stamp:l,V:a,P:h,near:u});f&&this.cielo(f,t,{W:e,H:i,col:r,Z:o});for(let d=0;d<e*i;d++)s.data[d*4]=r[d*3]*255,s.data[d*4+1]=r[d*3+1]*255,s.data[d*4+2]=r[d*3+2]*255,s.data[d*4+3]=255;n.putImageData(s,0,0)}cielo(c,t,{W:e,H:i,col:n,Z:s}){let r=c.material.uniforms,o=r.uSun.value,l=r.uTop.value,a=r.uHor.value,h=r.uFog.value,u=r.uFogSun.value,f=r.uDisc.value,d=t.matrixWorld.elements,p=t.projectionMatrix.elements,m=ys(r.uNoise.value),g=[0,0,0,0],x=[0,0,0,0],v=r.uCloud.value;for(let _=0;_<i;_++)for(let y=0;y<e;y++){let S=_*e+y;if(s[S])continue;let b=((y+.5)/e*2-1)/p[0],I=(1-(_+.5)/i*2)/p[5],O=d[0]*b+d[4]*I-d[8],B=d[1]*b+d[5]*I-d[9],Y=d[2]*b+d[6]*I-d[10],X=Math.hypot(O,B,Y);O/=X,B/=X,Y/=X;let w=Math.max(B,0),A=Math.max(O*o.x+B*o.y+Y*o.z,0),E=Math.exp(-w*13),M=Ms(0,.62,w)**.72,R=A**6*.75,V=[0,1,2].map(D=>{let L=["x","y","z"][D];return Bt(Bt(a[L],l[L],M),Bt(h[L],u[L],R),E)}),N=Ms(.015,.16,B)*.78;if(N>0){let D=Math.max(B,-.05)+.16;m.get(O/D*.11,Y/D*.11,0,g,!0),m.get(O/D*.37,Y/D*.37,1,x,!0);let L=g[2]*.62+x[1]*.38,U=Ms(.55,.8,L+v)*N;for(let W=0;W<3;W++)V[W]=Bt(V[W],.96*(.9+.1*L),U)}let k=Math.exp(900*(A-1))*1.1+A**28*.16;n[S*3]=V[0]+f.x*k,n[S*3+1]=V[1]+f.y*k,n[S*3+2]=V[2]+f.z*k}}maglia(c,t){if(c.geometry.attributes.iA){for(let T of Sl(c))this.maglia(T,t);this.conta.istanze=(this.conta.istanze||0)+c.geometry.instanceCount;return}let e=c.material,i=e.uniforms,n=c.geometry,s=n.attributes,r=c.isSprite?null:s.aCol?i.uFesta?"folla":"obj":s.aRoad?"road":s.aBone?i.uK?"ombra":"rider":s.aC?"kit":s.aTint?i.uOff&&!i.uMap?"far":"ground":null;if(!r){this.conta["? "+Object.keys(s)]=1;return}let{W:o,H:l,col:a,Z:h,stamp:u,V:f,P:d,near:p}=t,m=new te().copy(c.matrixWorld).elements,g=s.position.count,x=s.position.array,v=s.normal?.array,_=v instanceof Int8Array?1/127:1,y=s.normal?.itemSize||3,S=n.index.array,b=i.uSun?.value,I=i.uSunCol?.value,O=i.uSky?.value,B=i.uGnd?.value,Y=i.uFog?.value,X=i.uFogSun?.value,w=i.uFogK?.value,A=(T,it,nt,st,tt)=>{let dt=it*.5+.5,ot=Math.max(T*b.x+it*b.y+nt*b.z,0);st[tt]=Bt(B.x,O.x,dt)+I.x*ot,st[tt+1]=Bt(B.y,O.y,dt)+I.y*ot,st[tt+2]=Bt(B.z,O.z,dt)+I.z*ot},E={obj:9,folla:8,kit:9,far:11,ground:16,road:16,rider:12,ombra:0}[r],M=new Float32Array(g*E),R=new Float32Array(g*3),V=[0,0,0],N=i.uB?.value,k=i.uLit?.value??1,D=i.uC?.value,L=i.uOff?.value,U=i.uTempo?.value||0,W=(s.aCol||s.aC||s.aTint)?.array,Z=(s.aUv||s.uv)?.array,$=s.aRoad?.array,F=s.aBone?.array;for(let T=0;T<g;T++){let it=x[T*3],nt=x[T*3+1],st=x[T*3+2],tt=v?v[T*y]*_:0,dt=v?v[T*y+1]*_:1,ot=v?v[T*y+2]*_:0;if(N){let et=F[T*2*(s.aBone.itemSize/2)]*16,ut=N,oe=ut[et]*it+ut[et+4]*nt+ut[et+8]*st+ut[et+12],ln=ut[et+1]*it+ut[et+5]*nt+ut[et+9]*st+ut[et+13],cn=ut[et+2]*it+ut[et+6]*nt+ut[et+10]*st+ut[et+14],Yn=ut[et]*tt+ut[et+4]*dt+ut[et+8]*ot,$n=ut[et+1]*tt+ut[et+5]*dt+ut[et+9]*ot,ki=ut[et+2]*tt+ut[et+6]*dt+ut[et+10]*ot;it=oe,nt=ln,st=cn,tt=Yn,dt=$n,ot=ki}r==="folla"&&(nt+=Math.abs(Math.sin(U*4.6+(W[T*4+3]/255*7+nt*.37)%1*6.283))*i.uFesta.value.z);let Et=m[0]*it+m[4]*nt+m[8]*st+m[12],Mt=m[1]*it+m[5]*nt+m[9]*st+m[13],St=m[2]*it+m[6]*nt+m[10]*st+m[14];if(r==="ombra"){let et=i.uPlane.value,ut=et.x*Et+et.y*Mt+et.z*St-et.w,oe=Math.max(ut,0)/Math.max(et.x*b.x+et.y*b.y+et.z*b.z,.12);Et+=-b.x*oe+et.x*.015,Mt+=-b.y*oe+et.y*.015,St+=-b.z*oe+et.z*.015}let Ct=f[0]*Et+f[4]*Mt+f[8]*St+f[12],wt=f[1]*Et+f[5]*Mt+f[9]*St+f[13],re=f[2]*Et+f[6]*Mt+f[10]*St+f[14];if(R[T*3]=Ct,R[T*3+1]=wt,R[T*3+2]=re,!E)continue;let zt=Math.hypot(Ct,wt,re),_e=f[0]*Ct+f[1]*wt+f[2]*re,Qt=f[4]*Ct+f[5]*wt+f[6]*re,ht=f[8]*Ct+f[9]*wt+f[10]*re,mt=Math.max((_e*b.x+Qt*b.y+ht*b.z)/Math.max(zt,.01),0);mt*=mt;let Ee=w.x*(1-Math.exp(-zt*w.y)),ce=mt*mt*mt*.75,ae=Bt(Y.x,X.x,ce)*Ee,rt=Bt(Y.y,X.y,ce)*Ee,Ht=Bt(Y.z,X.z,ce)*Ee,It=1-Ee,j=T*E,Oi=m[0]*tt+m[4]*dt+m[8]*ot,Bi=m[1]*tt+m[5]*dt+m[9]*ot,zi=m[2]*tt+m[6]*dt+m[10]*ot,he=Math.hypot(Oi,Bi,zi)||1;if(A(Oi/he,Bi/he,zi/he,V,0),r==="obj"||r==="folla")M[j]=W[T*4]/255*V[0]*It,M[j+1]=W[T*4+1]/255*V[1]*It,M[j+2]=W[T*4+2]/255*V[2]*It,M[j+3]=Z[T*2],M[j+4]=Z[T*2+1],M[j+5]=ae,M[j+6]=rt,M[j+7]=Ht,r==="obj"&&(M[j+8]=W[T*4+3]);else if(r==="kit"){for(let ut=0;ut<3;ut++)M[j+ut]=W[T*4+ut]*Bt(1,V[ut],k)*It;M[j+3]=Z[T*2],M[j+4]=Z[T*2+1],M[j+5]=ae,M[j+6]=rt,M[j+7]=Ht;let et=Math.floor(W[T*4+3]+.001);M[j+8]=et===1||et>3.5?1:0;for(let ut=0;ut<3;ut++)M[j+ut]/=1}else if(r==="far"){for(let oe=0;oe<3;oe++)M[j+oe]=W[T*4+oe]/255*V[oe]*.97*It;let et=it+L.x,ut=st+L.y;M[j+3]=et/900,M[j+4]=ut/900,M[j+5]=et/160,M[j+6]=ut/160,M[j+7]=.14*Math.exp(-zt*4e-4),M[j+8]=ae,M[j+9]=rt,M[j+10]=Ht}else if(r==="ground"){M[j]=it/D,M[j+1]=st/D,M[j+2]=(it+L.x)/6,M[j+3]=(st+L.y)/6;for(let et=0;et<4;et++)M[j+4+et]=W[T*4+et]/255;for(let et=0;et<3;et++)M[j+8+et]=V[et]*It;M[j+11]=.62*Math.exp(-zt*.018)+.12,M[j+12]=ae,M[j+13]=rt,M[j+14]=Ht}else if(r==="road"){let et=T*4;M[j]=$[et],M[j+1]=$[et+1],M[j+2]=$[et+2],M[j+3]=$[et+3],M[j+4]=it/D,M[j+5]=st/D;for(let ut=0;ut<3;ut++)M[j+6+ut]=V[ut];M[j+9]=Math.exp(-zt*.03),M[j+10]=ae,M[j+11]=rt,M[j+12]=Ht,M[j+13]=It}else if(r==="rider"){let et=F[T*2*(s.aBone.itemSize/2)];M[j]=Oi/he,M[j+1]=Bi/he,M[j+2]=zi/he,M[j+3]=x[T*3]+(et>=12&&et<=15?et<14?-10:10:0),M[j+4]=x[T*3+1],M[j+5]=x[T*3+2],M[j+6]=F[T*2*(s.aBone.itemSize/2)+1],M[j+7]=ae,M[j+8]=rt,M[j+9]=Ht,M[j+10]=It,M[j+11]=et}}let P=i.uMap?.value?ys(i.uMap.value):null,q=i.uNoise?.value?ys(i.uNoise.value):null,z=i.uFac?.value?ys(i.uFac.value):null,J=i.uBib?.value?ys(i.uBib.value):null,H=[0,0,0,0],Q=[0,0,0,0],G=[0,0,0,1],lt=i.uPal?.value,at=i.uPat?.value,pt=i.uA?.value>.5||e.transparent,bt=e.polygonOffset?1.0012:1,Tt=Math.log2,yt=(T,it,nt)=>Math.max(0,Math.min(1,(it-Math.abs(T))/nt+.5))*Math.min(1,2*it/nt),Rt=T=>T-Math.floor(T),pi={obj:(T,it)=>{let nt=T[0],st=T[1],tt=T[2],dt=Math.round(T[8]);return dt>0&&(z[dt-1].get(T[3],T[4],Tt(it*256),H,!0),nt*=H[0],st*=H[1],tt*=H[2]),G[0]=nt+T[5],G[1]=st+T[6],G[2]=tt+T[7],1},folla:(T,it)=>(P.get(T[3],T[4],Tt(it*1024),H,!0),H[3]<.42?0:(G[0]=H[0]/H[3]*T[0]+T[5],G[1]=H[1]/H[3]*T[1]+T[6],G[2]=H[2]/H[3]*T[2]+T[7],1)),kit:(T,it)=>(T[8]>.5&&P?P.get(T[3],T[4],Tt(it*Math.min(P.L[0][1],P.L[0][2]*1.5)),H,!1):H[0]=H[1]=H[2]=H[3]=1,pt&&H[3]<.04?0:(G[0]=T[0]*H[0]+T[5],G[1]=T[1]*H[1]+T[6],G[2]=T[2]*H[2]+T[7],G[3]=pt?H[3]:1,1)),far:T=>{q.get(T[3],T[4],0,H,!0),q.get(T[5],T[6],1,Q,!0);let it=.82+.24*H[1]+T[7]*Q[0];return G[0]=T[0]*it+T[8],G[1]=T[1]*it+T[9],G[2]=T[2]*it+T[10],1},ground:(T,it)=>{P.get(T[0],T[1],Tt(it*P.L[0][1]),H,!1);let nt=H[0]*1.2,st=H[1]*1.2,tt=H[2]*1.2,dt=H[3];if(T[7]>0){q.get(T[2]/12,T[3]/12,0,Q,!0);let Et=dt*(.8+.4*Q[1]);nt=Bt(nt,T[4]*Et,T[7]),st=Bt(st,T[5]*Et,T[7]),tt=Bt(tt,T[6]*Et,T[7])}q.get(T[2],T[3],Tt(it*D/6*256),Q,!0);let ot=Bt(1,.62+.76*Q[0],T[11]);return G[0]=nt*T[8]*ot+T[12],G[1]=st*T[9]*ot+T[13],G[2]=tt*T[10]*ot+T[14],1},road:(T,it)=>{let nt=T[0],st=T[1],tt=T[2],dt=Math.abs(nt),ot=Math.max(it*D,.004),Et=Math.round(T[3]),Mt=Et&7,St=Et&8,Ct=Et&16;q.get(nt/2.6,st/2.6,Tt(it*D/2.6*256),H,!0);let wt=H[0];q.get(nt*1.7/31,st/31,0,H,!0);let re=H[0],zt=H[1],_e=(wt-.5)*T[9],Qt=0,ht=(.9+.2*zt)*(1+_e*.42),mt=[.468*ht,.474*ht,.49*ht],Ee=yt(dt-tt*.42,.32,.5),ce=(rt,Ht)=>{for(let It=0;It<3;It++)mt[It]=Bt(mt[It],rt[It],Ht)},ae=rt=>rt-Math.floor(rt);if(Et&64){if(Mt===0){let rt=Math.max(1,Math.floor(2*tt/3.15)),Ht=2*tt/rt,It=(nt+tt)/Ht;mt=mt.map(j=>j*(1-.06*Ee)),St&&(It>.4&&It<rt-.4&&(Qt=yt((It-Math.floor(It+.5))*Ht,.06,ot)*(ae(st/7.5)<=.42?1:0)),rt>1.5&&(Qt=Math.max(Qt,yt(dt-(tt-.22),.06,ot))))}else if(Mt===1){let rt=Ms(.52,.8,re)*.6;ht=(.78+.4*zt)*(1+_e*.6),mt=[Bt(.575,.5,rt)*ht,Bt(.53,.48,rt)*ht,Bt(.455,.33,rt)*ht]}else if(Mt===3)mt=mt.map(rt=>rt*1.03),ce([.88*(.86+.18*wt),.68*(.86+.18*wt),.14*(.86+.18*wt)],yt(dt-(tt-.2),.09,ot)*.85);else if(Mt===5)mt=mt.map(rt=>rt*.97),Qt=St?nt<2*tt-.3?yt((ae(st/2.6)-.5)*2.6,.05,ot):0:Math.max(yt(nt-.1,.05,ot),nt<1.95?yt((ae(st/5.7)-.5)*5.7,.05,ot):0);else if(Mt===6)mt=mt.map(rt=>rt*.66),Qt=yt(nt,.06,ot)*(ae(st/7.5)<=.42?1:0)*.6;else if(ht=(.74+.5*zt)*(1+_e*.7),mt=[.435*ht,.56*ht,.265*ht],Mt===4){let rt=dt-.7225,Ht=yt(rt,.17,ot),It=yt(rt,.035,ot);ce([.56*(.9+.2*wt),.55*(.9+.2*wt),.52*(.9+.2*wt)],Ht),ce([.7,.71,.73],It)}}else if(mt=mt.map(rt=>rt*(1-.06*Ee)),Mt===0)St&&(Qt=yt(dt-(tt-.24),.065,ot),tt>2.75&&tt<4.35&&(Qt=Math.max(Qt,yt(nt,.06,ot)*(Rt(st/7.5)<=.42?1:0))));else if(Mt===1)St&&tt>3.3&&(Qt=yt(nt,.06,ot)*(Rt(st/7.5)<=.42?1:0)),ce([.66,.645,.61],yt(dt-tt,.16,ot));else if(Mt===2)mt=mt.map(rt=>rt*.96),ce([.56,.52,.4],Ms(tt-.75,tt,dt+(re-.5)*.9)*.75);else if(Mt===3)ht=(.82+.3*zt)*(1+_e*.5),mt=[.735*ht,.655*ht,.505*ht];else if(Mt===4)ht=.86+.28*zt,mt=[.5*ht,.475*ht,.455*ht];else if(Mt===6)ht=Ct?.84+.2*wt:(.88+.24*zt)*(1+_e*.4),mt=Ct?[.9*ht,.9*ht,.87*ht]:[.735*ht,.725*ht,.7*ht],!Ct&&Math.abs(Rt(st)-.5)>.485-ot&&(mt=mt.map(rt=>rt*.78));else if(Mt===7){let rt=nt/.6,Ht=st/.9+.5*(Math.floor(rt)&1),It=Rt(Math.sin(Math.floor(rt)*12.98+Math.floor(Ht)*78.23)*4375.85),j=Math.max(0,Math.min(1,1.3-ot*3.6));ht=(.88+.24*zt)*(1+_e*.45)*Bt(1,.93+.14*It,j),Math.max(Math.abs(Rt(rt)-.5),Math.abs(Rt(Ht)-.5))>.475-ot&&(ht*=1-.24*j),mt=[.665*ht,.65*ht,.625*ht]}else ht=(.9+.18*zt)*(1+_e*.3),mt=[.6*ht,.355*ht,.3*ht],St&&(Qt=yt(dt-(tt-.14),.05,ot));Qt>0&&ce([.93,.93,.9].map(rt=>rt*(.86+.18*wt)),Qt*(.8+.2*wt)),P.get(T[4],T[5],Tt(it*P.L[0][1]),H,!1);for(let rt=0;rt<3;rt++)G[rt]=mt[rt]*(Ct&&Mt!==6?[.62,.6,.55][rt]:T[6+rt]*H[3])*T[13]+T[10+rt];return 1},rider:T=>{let it=Math.round(T[6]),nt=[lt[it].x,lt[it].y,lt[it].z];if(it===1){let tt=Math.abs(T[3])>5,dt=tt?T[3]-Math.sign(T[3])*10:T[3],ot=0;if(at===1&&!tt)ot=Math.abs(T[4]-.3)<.055?1:0;else if(at===2){let Mt=(tt?Math.atan2(dt,T[5])*.9549:Math.atan2(T[3]*.72,T[5])*1.7507)+.25;ot=Math.abs(Rt(Mt)-.5)>.25?1:0}else at===3?ot=T[3]>0?1:0:at===6&&!tt&&(ot=T[4]>.27?1:0);let Et=lt[2];ot&&(nt=[Et.x,Et.y,Et.z]),this.nome&&this.nome(T,i,nt)}it===13&&J&&(J.get(T[3]/.156+.5,(T[4]-.185)/.14,0,H,!1),nt=[H[0],H[1],H[2]]);let st=Math.hypot(T[0],T[1],T[2])||1;A(T[0]/st,T[1]/st,T[2]/st,V,0);for(let tt=0;tt<3;tt++)G[tt]=nt[tt]*V[tt]*T[10]+T[7+tt];return 1},ombra:()=>(G[0]=G[1]=G[2]=0,G[3]=i.uK.value,1)}[r],ha=e.side===Gt,ne={obj:3,folla:3,kit:3,ground:0,road:4}[r]??-1,pe=new Float32Array(E||1),rn=[],ti=d[0]*o/2,Fi=d[5]*l/2,qn=0,Xn=(T,it,nt)=>{let st=-1/T[2],tt=-1/it[2],dt=-1/nt[2],ot=o/2+T[0]*ti*st,Et=l/2-T[1]*Fi*st,Mt=o/2+it[0]*ti*tt,St=l/2-it[1]*Fi*tt,Ct=o/2+nt[0]*ti*dt,wt=l/2-nt[1]*Fi*dt,re=(Mt-ot)*(wt-Et)-(Ct-ot)*(St-Et);if(!re||re>0&&!ha)return;let zt=Math.max(0,Math.ceil(Math.min(ot,Mt,Ct)-.5)),_e=Math.min(o-1,Math.floor(Math.max(ot,Mt,Ct)-.5)),Qt=Math.max(0,Math.ceil(Math.min(Et,St,wt)-.5)),ht=Math.min(l-1,Math.floor(Math.max(Et,St,wt)-.5));if(zt>_e||Qt>ht)return;qn++;let mt=1/re,Ee=(St-wt)*mt,ce=(Ct-Mt)*mt,ae=(wt-Et)*mt,rt=(ot-Ct)*mt,Ht=Ee*st+ae*tt-(Ee+ae)*dt,It=ce*st+rt*tt-(ce+rt)*dt,j=0,Oi=0,Bi=0,zi=0;if(ne>=0){let he=(et,ut,oe)=>ut*T[et]*st+oe*it[et]*tt-(ut+oe)*nt[et]*dt;j=he(3+ne,Ee,ae),Oi=he(3+ne,ce,rt),Bi=he(4+ne,Ee,ae),zi=he(4+ne,ce,rt)}for(let he=Qt;he<=ht;he++)for(let et=zt;et<=_e;et++){let ut=et+.5-Ct,oe=he+.5-wt,ln=ut*Ee+oe*ce,cn=ut*ae+oe*rt,Yn=1-ln-cn;if(ln<0||cn<0||Yn<0)continue;let $n=ln*st+cn*tt+Yn*dt,ki=he*o+et;if($n*bt<=h[ki])continue;let mi=1/$n,Xh=ln*st*mi,Yh=cn*tt*mi,$h=Yn*dt*mi;for(let me=0;me<E;me++)pe[me]=T[3+me]*Xh+it[3+me]*Yh+nt[3+me]*$h;let Us=0;if(ne>=0){let me=pe[ne],Fs=pe[ne+1];Us=Math.max(Math.hypot((j-me*Ht)*mi,(Bi-Fs*Ht)*mi),Math.hypot((Oi-me*It)*mi,(zi-Fs*It)*mi)),r!=="road"&&(Us=Math.min(Us,1.6*Math.sqrt(Math.abs((j-me*Ht)*(zi-Fs*It)-(Oi-me*It)*(Bi-Fs*Ht)))*mi*1.6+1e-9))}if(r==="road"&&(pe[3]=T[6]),G[3]=1,!pi(pe,Us))continue;let ii=ki*3;if(r==="ombra"){if(u[ki])continue;u[ki]=1}if(pt){let me=G[3];a[ii]=Bt(a[ii],G[0],me),a[ii+1]=Bt(a[ii+1],G[1],me),a[ii+2]=Bt(a[ii+2],G[2],me)}else h[ki]=$n,a[ii]=G[0],a[ii+1]=G[1],a[ii+2]=G[2]}},an=T=>{let it=new Float32Array(3+E);it[0]=R[T*3],it[1]=R[T*3+1],it[2]=R[T*3+2];for(let nt=0;nt<E;nt++)it[3+nt]=M[T*E+nt];return it},Ds=(T,it)=>{let nt=(-p-T[2])/(it[2]-T[2]),st=new Float32Array(T.length);for(let tt=0;tt<st.length;tt++)st[tt]=T[tt]+(it[tt]-T[tt])*nt;return st[2]=-p,st};r==="ombra"&&u.fill(0);let ei=o/2/ti*1.02,on=l/2/Fi*1.02;for(let T=0;T<S.length;T+=3){let it=S[T]*3,nt=S[T+1]*3,st=S[T+2]*3,tt=R[it+2],dt=R[nt+2],ot=R[st+2];if(tt>-p&&dt>-p&&ot>-p||R[it]>-tt*ei&&R[nt]>-dt*ei&&R[st]>-ot*ei||R[it]<tt*ei&&R[nt]<dt*ei&&R[st]<ot*ei||R[it+1]>-tt*on&&R[nt+1]>-dt*on&&R[st+1]>-ot*on||R[it+1]<tt*on&&R[nt+1]<dt*on&&R[st+1]<ot*on)continue;let Et=[an(S[T]),an(S[T+1]),an(S[T+2])];if(r==="obj"&&Et[0][11]>20.5&&Et[0][11]<21.5){let St=[0,1,2].map(ht=>x[nt+ht]-x[it+ht]),Ct=[0,1,2].map(ht=>x[st+ht]-x[it+ht]),wt=Math.abs(St[1]*Ct[2]-St[2]*Ct[1]),re=Math.abs(St[2]*Ct[0]-St[0]*Ct[2]),zt=Math.abs(St[0]*Ct[1]-St[1]*Ct[0]),[_e,Qt]=re>Math.max(wt,zt)?[0,2]:wt>zt?[2,1]:[0,1];[it,nt,st].forEach((ht,mt)=>{Et[mt][6]=x[ht+_e]*.45,Et[mt][7]=x[ht+Qt]*.45})}if(tt<=-p&&dt<=-p&&ot<=-p){Xn(...Et);continue}let Mt=[];for(let St=0;St<3;St++){let Ct=Et[St],wt=Et[(St+1)%3],re=Ct[2]<=-p,zt=wt[2]<=-p;re&&Mt.push(Ct),re!==zt&&Mt.push(Ds(Ct,wt))}for(let St=1;St+1<Mt.length;St++)Xn(Mt[0],Mt[St],Mt[St+1])}this.conta[r]=(this.conta[r]||0)+qn}};var _t={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},Ss=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,xc=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${_t.lightDecl} ${_t.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,vc=Ss+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,_c=`in vec4 aCol; in vec2 aUv; ${_t.lightDecl} ${_t.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5&&vLay<21.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,yc=Ss+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5&&vLay<21.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,Mc=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${_t.lightDecl} ${_t.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,Sc=Ss+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",bc=`in vec4 aRoad; uniform float uC; ${_t.lightDecl} ${_t.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,Ec=Ss+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
float band(highp float d, highp float h, highp float aa){ return clamp((h-abs(d))/aa+.5,0.,1.)*min(1.,2.*h/aa); }
void main(){ highp float x=vA.x, s=vA.y, w=vA.z, ax=abs(x), aa=max(fwidth(x),.004); int k=vLook&7; bool mk=(vLook&8)!=0, tun=(vLook&16)!=0;
 float n=texture(uNoise,vQ.xy).r; vec2 g=texture(uNoise,vQ.zw).rg; float p=0., d=(n-.5)*vN;
 vec3 c=vec3(.468,.474,.490)*((.90+.20*g.g)*(1.+d*.42)); float track=band(ax-w*.42,.32,.5); c*=1.-.06*track;
 if((vLook&64)!=0){ // corsi di citt\xE0: 0 carreggiata a pi\xF9 corsie, 1 terra battuta, 2 erba, 3 corsia dei bus, 4 binari del tram nell'erba, 5 sosta (con il segno 8 a pettine), 6 rampa del sottopasso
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
 else if(k==7){ highp vec2 q=vec2(x/.60,s/.90); q.y+=.5*mod(floor(q.x),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); highp float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); float v=clamp(1.3-e*2.2,0.,1.); c=vec3(.665,.650,.625)*((.88+.24*g.g)*(1.+d*.45))*mix(1.,.93+.14*h,v); c*=1.-.24*smoothstep(.475-e,.5,max(f.x,f.y))*v; }
 else { c=vec3(.60,.355,.300)*((.90+.18*g.g)*(1.+d*.3)); if(mk) p=band(ax-(w-.14),.05,aa); }
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,Ac=`in vec4 aTint; ${_t.lightDecl} ${_t.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,Tc=Ss+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,wc=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,Rc=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var Vt={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},kr=16,Gr=.336,wo=[0,.272,0],Cc=[0,Gr,.412],Ic=[0,Gr,-.578],Ro=.172,Hr=[.088,1.045,.168],Pc=.435,Lc=.445,Vr=[.185,.475,0],Nc=.3,Dc=.275,Wr=[.204,.95,-.562],Uc=.88;var Pn=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],ve=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],Co=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],Io=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],bs=c=>ve(c,1/(Math.hypot(...c)||1));var Pi=(c,t)=>[c[0]+t[0],c[1]+t[1],c[2]+t[2]];var Oc=[];function Bc(c){c.forEach((t,e)=>{let i=new kt;i.setAttribute("position",new ct(t.P,3)),i.setAttribute("normal",new ct(t.N,4,!0)),i.setAttribute("aBone",new ct(t.S,4)),i.setIndex(new ct(t.I,1)),i.boundingSphere=new Ke(new C(0,.9,0),1.6),Oc[e]=i})}var Po=(c=0)=>Oc[c],_p=`
in vec2 aBone; uniform mat4 uB[${kr}]; ${_t.lightDecl} ${_t.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,yp=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; ${_t.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 o=vec4(col*vFog.a+vFog.rgb,1.); }`,Mp=`in vec2 aBone; uniform mat4 uB[${kr}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,Sp="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",Li=class{constructor(t,e){this.group=new Re,this.bones=new Float32Array(kr*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null}},this.mat=new Lt({glslVersion:Ft,vertexShader:_p,fragmentShader:yp,uniforms:this.u,side:Gt}),this.mesh=new Ut(Po(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new we(0,1,0,0)},uK:t.shadowK},this.shadow=new Ut(Po(1),new Lt({glslVersion:Ft,vertexShader:Mp,fragmentShader:Sp,uniforms:this.su,transparent:!0,depthWrite:!1,side:Gt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:vs,stencilRef:0,stencilZPass:xs})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new C(...ji(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new C(.12,.125,.135),new C(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new C(1,1,1),...bp(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=Ep(t.numero??"",t.nome||"")}lontano(t){let e=Po(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,n=0,s=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/Gr*t)%(2*Math.PI),this.stand+=(n-this.stand)*Math.min(1,t*2.5);let r=this.bones,o=this.phase,l=this.stand,a=this.build,h=Math.sin(o)*(.012+.05*l)*Math.min(1,i/50),u=Math.abs(Math.sin(o))*.012*l,f=(U,W,Z,$,F)=>{let P=U*16;r[P]=Z[0],r[P+1]=Z[1],r[P+2]=Z[2],r[P+3]=0,r[P+4]=$[0],r[P+5]=$[1],r[P+6]=$[2],r[P+7]=0,r[P+8]=F[0],r[P+9]=F[1],r[P+10]=F[2],r[P+11]=0,r[P+12]=W[0],r[P+13]=W[1],r[P+14]=W[2],r[P+15]=1},d=-Math.sin(o)*.14*l,p=Math.cos(d),m=Math.sin(d),g=U=>[U[0]*p-U[1]*m,U[0]*m+U[1]*p,U[2]],x=g([1,0,0]),v=g([0,1,0]),_=[0,0,1];f(Vt.telaio,[0,0,0],x,v,_);let y=(U,W,Z)=>{let $=Math.cos(W),F=Math.sin(W);f(Z,g(U),x,[v[0]*$,v[1]*$,F],[-v[0]*F,-v[1]*F,$])};y(Ic,-this.wheel,Vt.ruotaA),y(Cc,-this.wheel,Vt.ruotaP),y(wo,-o,Vt.guarnitura);let S=Hr[1]+l*.085+u,b=Hr[2]-l*.2,I=Uc+l*.16+Math.min(.12,e*0),O=h*.6,B=[0,Math.sin(I),-Math.cos(I)],Y=[0,Math.cos(I),Math.sin(I)],X=(...U)=>{for(let W of U)r.fill(0,W*16,W*16+15)},w=h*.9,A=[Math.cos(w),Math.sin(w),0],E=bs(Pn(B,ve(A,Co(B,A)))),M=Io(A,E),R=[O,S,b];f(Vt.busto,R,ve(A,a),E,ve(M,a));let V=U=>Pi(R,Pi(Pi(ve(A,U[0]*a),ve(E,U[1])),ve(M,U[2]*a))),N=V([0,.588,-.018]),k=.16+l*.05,D=Math.cos(k),L=Math.sin(k);f(Vt.testa,N,[1,0,0],[0,D,-L],[0,L,D]);for(let[U,W,Z,$,F]of[[-1,Vt.cosciaS,Vt.gambaS,Vt.piedeS,Math.PI],[1,Vt.cosciaD,Vt.gambaD,Vt.piedeD,0]]){let P=o+F,q=g([U*.105,wo[1]-Math.cos(P)*Ro,Math.sin(P)*Ro]),z=.16-.26*Math.cos(P-.5)*.5-l*.05,J=Math.cos(z),H=Math.sin(z),Q=Pi(q,[0,.088*J+.098*H,.098*J-.088*H]);f($,Q,[1,0,0],[0,J,-H],[0,H,J]);let G=Pi(R,[U*Hr[0]*(.7+.3*a),-.012,.004]),lt=Fc(G,Q,Pc*1,Lc,[U*.05,.25,-1]);qr(f,W,G,lt,a),qr(f,Z,lt,Q,.55+.45*a)}for(let[U,W,Z]of[[-1,Vt.braccioS,Vt.avambrS],[1,Vt.braccioD,Vt.avambrD]]){let $=V([U*Vr[0],Vr[1]-.03,Vr[2]+.004]),F=g([U*Wr[0],Wr[1],Wr[2]]),P=Fc($,F,Nc,Dc,[U*.75,-.55,.25]);qr(f,W,$,P,.6+.4*a),qr(f,Z,P,F,1)}this.firstPerson&&X(Vt.busto,Vt.testa,Vt.braccioS,Vt.braccioD)}place(t,e,i,n,s,r,o){let l=this.group;l.position.set(t,e,i),l.rotation.set(Math.atan(r),Math.atan2(-n,-s),o,"YXZ"),l.scale.setScalar(this.size);let a=Math.hypot(1,r),h=-n*r/a,u=1/a,f=-s*r/a;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function Fc(c,t,e,i,n){let s=Pn(t,c),r=Math.hypot(...s),o=ve(s,1/r);r=Math.min(r,(e+i)*.9995);let l=(e*e-i*i+r*r)/(2*r),a=Math.sqrt(Math.max(0,e*e-l*l)),h=bs(Pn(n,ve(o,Co(n,o))));return Pi(c,Pi(ve(o,l),ve(h,a)))}function qr(c,t,e,i,n){let s=bs(Pn(e,i)),r=bs(Pn([1,0,0],ve(s,s[0]))),o=Io(r,s);c(t,e,ve(r,n),s,ve(o,n))}var ji=c=>{let t=parseInt(c.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function bp(c){let t=([r,o,l])=>.2126*r**2.2+.7152*o**2.2+.0722*l**2.2,e=[c.maglia,...c.motivo?[c.maglia2]:[]].map(r=>t(ji(r))),i=r=>{let o=t(ji(r));return Math.min(...e.map(l=>(Math.max(o,l)+.05)/(Math.min(o,l)+.05)))},n=["#ffffff","#111214","#ffd21a","#c8102e"].sort((r,o)=>i(o)-i(r))[0],s=t(ji(n))<.4;return[n,s?"#ffffff":"#111214"].map(r=>new C(...ji(r)))}function Ep(c,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(c).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[s,r]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(s,r,3,0,7),i.fill();i.restore();let n=new Yi(e);return n.colorSpace=Ji,n.anisotropy=4,n}var Xr=(c,t)=>({...c,nome:(c.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var ui={value:0},Ap=`in vec4 aC; ${_t.lightDecl} uniform float uLit; uniform highp float uTempo; ${_t.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Tp="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",wp=[0,0,1,1],Nt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,n,s,r,o=0,l=wp){let a=this.p.length/3;this.p.push(...t,...e,...i,...n);for(let h=0;h<4;h++)this.n.push(...s),this.c.push(r[0],r[1],r[2],o);this.u.push(l[0],l[1],l[2],l[1],l[2],l[3],l[0],l[3]),this.i.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,i,n,s,r,o){this.quad([t,e,r],[n,e,r],[n,s,r],[t,s,r],[0,0,1],o),this.quad([n,e,i],[t,e,i],[t,s,i],[n,s,i],[0,0,-1],o),this.quad([n,e,r],[n,e,i],[n,s,i],[n,s,r],[1,0,0],o),this.quad([t,e,i],[t,e,r],[t,s,r],[t,s,i],[-1,0,0],o),this.quad([t,s,r],[n,s,r],[n,s,i],[t,s,i],[0,1,0],o)}tubo(t,e,i=7,n=0){let s=this.p.length/3,r=this.i.length,o=null;t.forEach(({p:l,a,b:h=a},u)=>{let f=kc(zc(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));o=kc(o?zc(o,Gc(f,Rp(o,f))):Lo(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=Lo(f,o);for(let p=0;p<i;p++){let m=p/i*2*Math.PI,g=Math.cos(m)*a,x=Math.sin(m)*h;this.p.push(l[0]+o[0]*g+d[0]*x,l[1]+o[1]*g+d[1]*x,l[2]+o[2]*g+d[2]*x),this.n.push(0,0,0),this.c.push(...e,n),this.u.push(0,0)}});for(let l=0;l<t.length-1;l++)for(let a=0;a<i;a++){let h=s+l*i+a,u=s+l*i+(a+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(s,r)}palla(t,e,i,n=0,s=8,r=5,o=Math.PI){let l=this.p.length/3,a=this.i.length;for(let h=0;h<=r;h++)for(let u=0;u<s;u++){let f=o*h/r,d=u/s*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,n),this.u.push(0,0)}for(let h=0;h<r;h++)for(let u=0;u<s;u++){let f=l+h*s+u,d=l+h*s+(u+1)%s;this.i.push(f,d,f+s,d,d+s,f+s)}this.liscia(l,a)}liscia(t,e){let i=this.p,n=this.n;for(let s=e;s<this.i.length;s+=3){let[r,o,l]=[this.i[s]*3,this.i[s+1]*3,this.i[s+2]*3],a=Lo([i[o]-i[r],i[o+1]-i[r+1],i[o+2]-i[r+2]],[i[l]-i[r],i[l+1]-i[r+1],i[l+2]-i[r+2]]);for(let h of[r,o,l])for(let u=0;u<3;u++)n[h+u]+=a[u]}for(let s=t*3;s<n.length;s+=3){let r=Math.hypot(n[s],n[s+1],n[s+2])||1;for(let o=0;o<3;o++)n[s+o]/=r}}mesh(t,e,i={}){let n=new kt;n.setAttribute("position",new ee(this.p,3)),n.setAttribute("normal",new ee(this.n,3)),n.setAttribute("aC",new ee(this.c,4)),n.setAttribute("uv",new ee(this.u,2)),n.setIndex(this.i);let s=new Ut(n,i.mat||new Lt({glslVersion:Ft,vertexShader:Ap,fragmentShader:Tp,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:ui},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??Zi,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(s.renderOrder=6),s}},zc=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],Gc=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],Rp=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],Lo=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],kc=c=>Gc(c,1/(Math.hypot(...c)||1));function Zt(c,t,e,i=4){let n=document.createElement("canvas");n.width=c,n.height=t,e(n.getContext("2d"),c,t);let s=new Yi(n);return s.colorSpace=Ji,s.anisotropy=i,s}var ie=(c,t,e=!0)=>`${c} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,No=c=>{c.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},Fe=(c,t,e=0,i=0)=>(c.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),c.rotation.y=Math.atan2(-t.tx,-t.tz),c);function Do(c,t,e,i,n){let s=At(t,e),r=(s.width||6)/2+.9,o=new Nt,l=[.043,.341,.643],a=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-r-.55:r,d=f+.55;o.box(f,-.8,-.28,d,5.1,.28,a);for(let p=0;p<5;p++)o.box(f-.012,p,-.292,d+.012,p+.5,.292,l)}o.box(-r-.55,5.1,-.3,r+.55,6.45,.3,l),o.quad([-r-.4,5.2,.312],[r+.4,5.2,.312],[r+.4,6.35,.312],[-r-.4,6.35,.312],[0,0,1],[1,1,1],1),o.quad([r+.4,5.2,-.312],[-r-.4,5.2,-.312],[-r-.4,6.35,-.312],[r+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=Zt(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=ie(700,92),u.fillText(i,f/2,n?d*.42:d*.53,f-60),n&&(u.font=ie(600,34),u.fillText(n,f/2,d*.8,f-80))});return Fe(o.mesh(c,h),s)}function Hc(c,t,e,i,n,s=1){let r=At(t,e);s<0&&(r.tx=-r.tx,r.tz=-r.tz);let o=new Nt,l=[.55,.57,.59];o.box(-.035,-.6,-.03,.035,1.55,.03,l),o.box(-.36,1.2,0,.36,1.98,.04,l),o.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let a=n>=.03,h=Zt(192,208,(u,f,d)=>{u.fillStyle=a?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=ie(600,44),u.fillText("km",f/2,40),u.font=ie(700,92),u.fillText(String(i),f/2,100,f-30),u.font=ie(600,44),u.fillText(`${(n*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return Fe(o.mesh(c,h),r,(r.width||6)/2+1.35,0)}function Uo(c,t){let e=Zt(256,72,(n,s,r)=>{n.font=ie(600,40);let o=Math.min(s-8,n.measureText(c).width+(t?n.measureText(" "+t).width*.8:0)+36);n.fillStyle="rgba(38,40,43,.78)",n.beginPath(),n.roundRect((s-o)/2,8,o,52,6),n.fill(),n.fillStyle="#fff",n.textBaseline="middle",n.textAlign="left";let l=(s-o)/2+18;if(n.fillText(c,l,36),t){let a=n.measureText(c+" ").width;n.font=ie(500,32),n.fillStyle="#c4c9ce",n.fillText(t,l+a,37)}}),i=new hs(new Cn({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function Vc(c){let t=()=>{let i=new Nt;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>Zt(4,4,()=>{});return[t().mesh(c,e()),t().mesh(c,e(),{alpha:!0,decal:!0,side:Gt}),Uo("","")]}var Cp=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function Oe(c,t,e,i,n,s,r,o=1.15){c.font=ie(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(o,n/c.measureText(t).width);c.save(),c.translate(e,i+s*.05),c.scale(l,1),c.fillText(t,0,0),c.restore()}function Yr(c,t,e,i,n){let s=t.fondo==="#0b57a4";c.fillStyle=s?"#fff":"#0b57a4",c.beginPath(),c.roundRect(e,i,n,n,n*.14),c.fill(),Oe(c,"P",e+n/2,i+n/2,n,n*.92,s?"#0b57a4":"#fff")}function Wc(c,t,e,i,n,s){c.strokeStyle=s,c.lineWidth=Math.max(2,n*.1),c.lineJoin=c.lineCap="round",c.beginPath(),c.moveTo(t,e);for(let[r,o]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])c.lineTo(t+i*r,e+n*.6*o);c.stroke()}function Ln(c,t,e,i,n,s){let r=Cp[(t%4+4)%4],o=r.segno==="P",l=n/s;if(c.save(),c.beginPath(),c.rect(e,i,n,s),c.clip(),c.fillStyle=r.fondo,c.fillRect(e,i,n,s),l>4){let a=o?s*.74:0,h=s*.13;o&&(Yr(c,r,e+h*2,i+h,a),Yr(c,r,e+n-h*2-a,i+h,a));let u=a+h*4,f=n-2*u,d=r.corto.join(" ");t%4===0?(Oe(c,r.corto[0],e+n*.27,i+s/2,n*.47,s*.86,r.testo),Oe(c,r.corto[1],e+n*.76,i+s/2,n*.42,s*.86,r.forte)):Oe(c,d,e+n/2,i+s/2,f,s*.86,r.testo)}else if(l<1)o?(Yr(c,r,e+n*.29,i+s*.09,n*.42),Oe(c,r.righe[0],e+n/2,i+s*.5,n*.88,s*.155,r.testo,1),Oe(c,r.righe[1],e+n/2,i+s*.65,n*.88,s*.17,r.testo,1),c.fillStyle=r.testo,c.fillRect(e,i+s*.8,n,s*.2),Oe(c,r.sotto||"P",e+n/2,i+s*.9,n*.84,s*.13,r.fondo,1)):(Wc(c,e+n*.08,i+s*.22,n*.84,s*.17,r.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>Oe(c,h,e+n/2,i+s*(.42+u*.125),n*.86,s*.135,u>1?r.forte:r.testo,1)),c.fillStyle=r.testo,c.fillRect(e,i+s*.875,n,s*.125),Oe(c,r.sotto,e+n/2,i+s*.9375,n*.92,s*.07,r.fondo,1));else{let a=r.sotto?s*.23:0,h=s-a,u=o?Math.min(h*.7,n*.27):0,f=o?e+n*.05+u:e,d=e+n-f;o?Yr(c,r,e+n*.045,i+(h-u)/2,u):(c.globalAlpha=.3,Wc(c,e,i+h*.6,n,h*.72,r.forte),c.globalAlpha=1),Oe(c,r.righe[0],f+d/2,i+h*.29,d*.9,h*.44,r.testo),Oe(c,r.righe[1],f+d/2,i+h*.72,d*.9,h*.44,r.forte),a&&(c.fillStyle=r.testo,c.fillRect(e,i+h,n,a),Oe(c,r.sotto,e+n/2,i+h+a/2,n*.93,a*.78,r.fondo==="#ffcc00"?"#ffcc00":r.fondo))}c.restore()}var qc={poster:c=>[c%2*512,Math.floor(c/2)*256,512,256],manifesto:c=>[c*256,512,256,384],transenna:c=>[c*256,900,256,100]},Xc=c=>{for(let t of Object.values(qc))for(let e=0;e<4;e++)Ln(c,e,...t(e))},Nn=(c,t)=>{let[e,i,n,s]=qc[c]((t%4+4)%4),r=1.5;return[(e+r)/1024,1-(i+s-r)/1024,(e+n-r)/1024,1-(i+r)/1024]};var Be=c=>{let t=Math.sin(c*127.1+11.7)*43758.5453;return t-Math.floor(t)},tn=c=>{let t=(c||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function eh(c){let t=Math.max(1,Math.round(4/c.ds)),e=[],i=[],n=c.length,s=c.closed&&n<2500,r=u=>Math.max(0,Math.min(c.n-1,Math.round(u/c.ds))),o=u=>c.G[r(u)]>.035;if(c.circuito){for(let u=60,f=0;u<n-60;u+=270){let d=r(u);c.F[d]&Jn||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(s){for(let u of[.1,.36,.62,.87])i.push({s:n*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<n-60;f++){let d=r(u);!(c.F[d]&Jn)&&c.T[d]!==ul.sterrato&&i.push({s:u,v:f}),u+=c.F[d]&Zn?130:(o(u)?190:330)+Be(f)*90}for(let u=115,f=0;u<n-70;f++){let d=Math.round(r(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*c.ds,m=p%1e3;d<c.n-8*t&&m>26&&m<974&&!(c.F[d]&(Jn|Zn))&&e.push({i:d,s:p,v:e.length,lato:Be(f+50)<.68?1:-1}),u=p+(c.E?150:o(p)?210:340)+Be(f+9)*(c.E?60:110)}if(c.E){let u=e.filter((m,g)=>g%4!==2),f=e.filter((m,g)=>g%4===2).map((m,g)=>({...m,v:1e3+g,pub:g%4})),d=[];da.forEach(([m,g],x)=>{let v=1e9,_=-1,y=c.frame.x(m),S=c.frame.z(g);for(let b=4;b<c.n-4;b++)if(c.E[b]){let I=Math.hypot(c.X[b]-y,c.Z[b]-S);I<v&&(v=I,_=b)}_>=0&&v<60&&d.push({i:_,s:_*c.ds,v:2e3+x,arco:x,lato:1})});let p=m=>d.every(g=>Math.abs(g.s-m.s)>34);return{cart:[...u.filter(p).map((m,g)=>({...m,v:g})),...f.filter(p),...d],scritte:i}}let l=u=>{let f=u*c.ds%1e3;return u>0&&u<c.n-8*t&&f>26&&f<974&&!(c.F[u]&(Jn|Zn))},a=e.slice(),h=0;for(let u=0;u+1<a.length;u++){let f=a[u].i,d=a[u+1].i;if((d-f)*c.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,l(p)&&(e.push({i:p,s:p*c.ds,v:1e3+h,pub:h%4,lato:Be(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var $r="#0b57a4",Yc="#f7c600",Zr="#c8102e",Ni="#1b1d1f",$c="#f3efe4";function se(c,t,e,i,n,s,r,o=1.25){c.font=ie(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(o,n/c.measureText(t).width);c.save(),c.translate(e,i),c.scale(l,1),c.fillText(t,0,0),c.restore()}function Me(c,t,e,i,n,s,r,o=1){c.font=ie(700,s),c.textAlign="left",c.textBaseline="middle";let l=[...t],a=l.map(d=>c.measureText(d).width),h=a.reduce((d,p)=>d+p,0),u=Math.min(1.35,n/h),f=-h/2;c.save(),c.translate(e,i),c.scale(u,1),c.fillStyle=c.strokeStyle=r,c.lineJoin="round",l.forEach((d,p)=>{let m=Be(p*3+o*17),g=Be(p*5+o*31);c.save(),c.translate(f+a[p]/2,(m-.5)*s*.07),c.rotate((g-.5)*.1),c.lineWidth=s*(.02+.035*m),c.globalAlpha=.9+.1*g,c.fillText(d,-a[p]/2,0),c.strokeText(d,-a[p]/2,0),c.restore(),f+=a[p]}),c.restore()}var Es=(c,t,e,i)=>{c.beginPath(),c.moveTo(t,e+i),c.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),c.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),c.fill()},Zc=(c,t,e,i,n)=>{for(let s=0;s<9;s++){let r=t+i*(s+.5)/9,o=c.createLinearGradient(r-i/18,0,r+i/18,0);o.addColorStop(0,"rgba(60,54,44,0)"),o.addColorStop(.5,`rgba(60,54,44,${.06+.07*Be(s)})`),o.addColorStop(1,"rgba(60,54,44,0)"),c.fillStyle=o,c.fillRect(r-i/18,e,i/9,n)}},Jt=1024,ih={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},Qi=c=>{let[t,e,i,n]=ih[c],s=1.5;return[(t+s)/Jt,1-(e+n-s)/Jt,(t+i-s)/Jt,1-(e+s)/Jt]};function Ip(c){return Zt(Jt,Jt,t=>{let e=(r,o)=>{let[l,a,h,u]=ih[r];t.save(),t.beginPath(),t.rect(l,a,h,u),t.clip(),t.translate(l,a),o(h,u),t.restore()},i=(r,o,l)=>{t.fillStyle=r,t.fillRect(0,0,o,l)};e("c0",(r,o)=>{i($r,r,o),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,r-26,o-26,18),t.stroke(),c?(se(t,"FORZA",r/2,58,r-90,62,"#fff"),se(t,c+"!",r/2,139,r-66,132,"#fff",1.5)):se(t,"FORZA!",r/2,o/2+6,r-80,170,"#fff",1.5)}),e("c1",(r,o)=>{i(Yc,r,o),t.fillStyle=Ni;for(let l of[0,r-58]){t.save(),t.beginPath(),t.rect(l,0,58,o),t.clip();for(let a=-80;a<o+60;a+=54)t.beginPath(),t.moveTo(l,a+58),t.lineTo(l+58,a),t.lineTo(l+58,a+27),t.lineTo(l,a+85),t.fill();t.restore()}c?(se(t,"VAI",r/2,60,330,76,Ni),se(t,c,r/2,145,r-142,128,Ni,1.5)):se(t,"VAI COS\xCC",r/2,o/2+6,r-150,170,Ni,1.5)}),e("c2",(r,o)=>{i("#fbfaf6",r,o),["#0a8a4e","#fbfaf6",Zr].forEach((l,a)=>{t.fillStyle=l,t.fillRect(a*r/3,o-30,r/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,o-32,r,2),c?(se(t,`DAI ${c}`,r/2,62,r-44,104,Zr,1.4),se(t,"DAI DAI DAI!",r/2,142,r-60,78,Ni,1.3)):se(t,"DAI DAI DAI!",r/2,o/2-8,r-60,150,Zr,1.5)}),e("c3",(r,o)=>{i("#e6408f",r,o),t.fillStyle="rgba(255,255,255,.16)";for(let l=0;l<12;l++){t.beginPath(),t.moveTo(r/2,o*1.2);let a=Math.PI*(1+l/12),h=a+Math.PI/24;t.lineTo(r/2+Math.cos(a)*600,o*1.2+Math.sin(a)*600),t.lineTo(r/2+Math.cos(h)*600,o*1.2+Math.sin(h)*600),t.fill()}c?(se(t,"GRANDE",r/2,58,r-110,72,"#fff"),se(t,c,r/2,143,r-56,134,"#fff",1.5)):se(t,"SPINGI!",r/2,o/2+6,r-80,170,"#fff",1.5)}),e("l0",(r,o)=>{i($c,r,o),Zc(t,0,0,r,o),c?(Me(t,c,r/2,50,r-40,92,"#14509a",2),Me(t,"NON MOLLARE",r/2,120,r-60,62,"#14509a",5)):Me(t,"NON MOLLARE",r/2,o/2+4,r-40,112,"#14509a",2)}),e("l1",(r,o)=>{i($c,r,o),Zc(t,0,0,r,o),c?(Me(t,"TUTTI CON",r/2-30,42,r-190,60,Ni,7),Me(t,c,r/2,110,r-40,92,"#b3122a",9),t.fillStyle="#b3122a",Es(t,r-62,42,24)):Me(t,"SEI TUTTI NOI",r/2,o/2+4,r-40,108,"#b3122a",9)}),e("arco",(r,o)=>{i("#fbfaf6",r,o),t.fillStyle=$r,t.fillRect(0,0,r,11),t.fillRect(0,o-11,r,11),se(t,c?`${c}, SEI TUTTI NOI!`:"NON SI MOLLA!",r/2,o/2+5,r-60,112,$r,1.4)});let n=c?[["W",c],[c,null],["SPINGI",c],["DAI",c]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],s=[["#ffffff",Zr],["#ffd6e6","#b3122a"],["#ffe14a",Ni],["#d9f1ff","#14509a"]];n.forEach(([r,o],l)=>e("m"+l,(a,h)=>{i(s[l][0],a,h);let u=s[l][1];o?(Me(t,r,a/2,48,a-60,72,u,l+3),Me(t,o,a/2,118,a-26,84,u,l+13)):(Me(t,r,a/2,56,a-26,88,u,l+3),t.fillStyle=u,Es(t,a/2,126,26))})),[[$r,"#fff"],[Yc,Ni]].forEach(([r,o],l)=>e("b"+l,(a,h)=>{i(r,a,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),se(t,c||(l?"VAI!":"FORZA"),a/2+16,h/2+5,a-96,116,o,1.5)}))},4)}var Pp=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],Lp=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],Np=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],Fo=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function Dp(c){return Zt(Jt,Jt,t=>{let e=Jt/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",Pp.forEach((i,n)=>{let s=n?i:c;if(!s)return;let r=n%4*e,o=Math.floor(n/4)*e;if(t.save(),t.beginPath(),t.rect(r+2,o+2,e-4,e-4),t.clip(),t.translate(r+e/2,o+e/2),s==="\u2665")Es(t,0,4,84);else if(s==="^"){t.lineWidth=30;for(let l of[-70,0,70])t.beginPath(),t.moveTo(-84,l+34),t.lineTo(0,l-26),t.lineTo(84,l+34),t.stroke()}else t.font=ie(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(s).width),1.06),t.fillText(s,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*Jt,Math.random()*Jt,1+Math.random()*3,1+Math.random()*7)},8)}var Pe=[1,1,1],Un=[.6,.62,.64],Up=[.62,.5,.36],Fp=(c,t,e,i,n,s,r,o=1)=>{c.quad([t,e,s],[i,e,s],[i,n,s],[t,n,s],[0,0,1],Pe,o,r),c.quad([i,e,s-.03],[t,e,s-.03],[t,n,s-.03],[i,n,s-.03],[0,0,-1],Pe,o,r)};function Bo(c,t,e,i,n,s,r,o,l=9){for(let a=0;a<l;a++){let h=a/l,u=(a+1)/l,f=m=>t+(i-t)*m,d=m=>r[0]+(r[2]-r[0])*m,p=6+o;c.quad([f(h),e,s],[f(u),e,s],[f(u),n,s],[f(h),n,s],[0,0,1],Pe,p,[d(h),r[1],d(u),r[3]]),c.quad([f(u),e,s-.02],[f(h),e,s-.02],[f(h),n,s-.02],[f(u),n,s-.02],[0,0,-1],Pe,p,[d(1-u),r[1],d(1-h),r[3]])}}var jr=c=>[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255),Jc=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(jr),Kc=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(jr),jc=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(jr),Qc=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(jr);function Jr(c,t,e,i,n,s,r=1){let o=n==="lato"?0:2+Math.min(.98,s),l=x=>Be(i*13+x),a=Jc[Math.floor(l(1)*Jc.length)],h=Kc[(i*4+Math.floor(l(2)*3))%Kc.length],u=jc[(i*2+Math.floor(l(3)*2))%jc.length],f=Qc[Math.floor(l(4)*Qc.length)],d=.94+.12*l(5),p=.92+.2*l(6),m=(x,v,_)=>[t+x*p,v*d,e+_],g=(x,v,_)=>c.tubo(x,v,_,o);for(let x of[-1,1])g([{p:m(x*.1,.1,0),a:.052},{p:m(x*.095,.48,.02),a:.062},{p:m(x*.085,.9,0),a:.088}],u,6),g([{p:m(x*.1,.05,-.08),a:.045},{p:m(x*.105,.045,.06),a:.05},{p:m(x*.11,.03,.17),a:.03}],[.9,.9,.88],5);g([{p:m(0,.84,0),a:.175,b:.12},{p:m(0,1.02,0),a:.165,b:.115},{p:m(0,1.24,0),a:.2,b:.125},{p:m(0,1.4,0),a:.205,b:.105},{p:m(0,1.47,0),a:.1,b:.075}],h,8),g([{p:m(0,1.44,0),a:.052},{p:m(0,1.56,.01),a:.05}],a,6),c.palla(m(0,1.645,.015),[.088,.115,.1],a,o),c.palla(m(0,1.668,-.008),[.099,.115,.108],f,o,8,3,Math.PI*.52);for(let x of[-1,1]){let[v,_]=n==="su"?[[x*.33,1.58,.03],[x*(.27+.12*l(7)),1.86,.07]]:n==="cartello"?[[x*.31,1.5,.1],[x*.3,1.8,.13]]:n==="mani"?[[x*.27,1.22,.14],[x*.045,1.38,.3]]:x===r?[[x*.31,1.4,.1],[x*.37,1.64,.12]]:[[x*.25,1.17,.05],[x*.19,1.02,.18]];g([{p:m(x*.185,1.39,0),a:.058},{p:m(...v),a:.045}],h,6),g([{p:m(...v),a:.042},{p:m(..._),a:.033}],a,5),c.palla(m(_[0],_[1]+.035,_[2]),[.042,.05,.036],a,o,5,4)}}var Oo=(c,t,e,i=-.1,n=.035,s=Un)=>c.box(t-n,-.5,i-n,t+n,e,i+n,s),Op={cartellone(c,t,e){let i=Math.min(t*.05,t*3.25),n=i+3.2;Oo(c,i+.35,2.05),Oo(c,n-.35,2.05),c.box(i-.04,.7,-.055,n+.04,2.13,-.012,Un),c.quad([i,.74,.005],[n,.74,.005],[n,2.09,.005],[i,2.09,.005],[0,0,1],Pe,1,Qi("c"+e%4)),c.quad([n,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[n,2.09,-.15],[0,0,-1],Pe,1,Qi("c"+(e+1)%4))},lenzuolo(c,t,e){let i=t*1.65;Jr(c,i-1.6,-.06,e*7+1,"lato",0,1),Jr(c,i+1.6,-.06,e*7+2,"lato",0,-1),Bo(c,i-1.36,.86,i+1.36,1.72,.05,Qi("l"+e%2),.45),e%3&&Jr(c,i+.2,-.75,e*7+3,"su",Be(e))},tifosi(c,t,e){let i=3+e%2;for(let n=0;n<i;n++){let s=t*(.45+n*.78),r=(Be(e*5+n)-.5)*.7,o=Be(e*3+n),l=n===1||n===3&&e%3===0;if(Jr(c,s,r,e*11+n,l?"cartello":Be(e+n*7)<.55?"su":"mani",o),l){let h=r+.16,u=Qi("m"+(e+n)%4),f=4+Math.min(.98,o);c.quad([s-.46,1.74,h],[s+.46,1.74,h],[s+.46,1.74+.6,h],[s-.46,1.74+.6,h],[0,0,1],Pe,f,u),c.quad([s+.46,1.74,h-.012],[s-.46,1.74,h-.012],[s-.46,1.74+.6,h-.012],[s+.46,1.74+.6,h-.012],[0,0,-1],Up,2+Math.min(.98,o))}}},bandiere(c,t,e){for(let i=0;i<2;i++){let n=t*(.7+i*1.7),s=Qi("b"+(e+i)%2);Oo(c,n-.36,3.5,0,.018,[.2,.21,.22]);let o=7,l=a=>.72*(a>.82?Math.sqrt(Math.max(0,1-((a-.82)/.18)**2))*.8+.2:1);for(let a=0;a<o;a++){let h=a/o,u=(a+1)/o,f=m=>.62+2.86*m,d=m=>s[0]+(s[2]-s[0])*m,p=m=>n-.34+l(m);for(let m of[1,-1]){let g=[[n-.34,f(h),m*.006],[p(h),f(h),m*.006],[p(u),f(u),m*.006],[n-.34,f(u),m*.006]],x=m>0?g:[g[1],g[0],g[3],g[2]],v=c.p.length/3;c.quad(...x,[0,0,m],Pe,6.4);let _=(I,O)=>s[3]-(s[3]-s[1])*(m>0?I:1-I),y=l(h)/.72,S=l(u)/.72,b=m>0?[[d(h),_(0)],[d(h),_(y)],[d(u),_(S)],[d(u),_(0)]]:[[d(h),_(y)],[d(h),_(0)],[d(u),_(0)],[d(u),_(S)]];c.u.splice(v*2,8,...b.flat())}}}}},th=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function nh(c,t,e,i,n,s=r=>Qi("c"+(e+r+4)%4)){for(let r=-1;r<=1;r++){let o=r*2.36,l=o-1.14,a=o+1.14,h=s(r);c.box(l,1.02,-.02,a,1.07,.02,Un);for(let u of[l,a-.04])c.box(u,0,-.02,u+.04,1.04,.02,Un),c.box(u,0,-.27,u+.04,.035,.27,Un);Fp(c,l+.05,.14,a-.05,1,.035,h),c.quad([a-.05,.14,-.035],[l+.05,.14,-.035],[l+.05,1,-.035],[a-.05,1,-.035],[0,0,-1],Pe,1,h)}}var zo=[.4,.43,.46],Bp=[.52,.55,.58];function sh(c,t,e,i,n,s){c.quad([t,e,0],[i,e,0],[i,n,0],[t,n,0],[0,0,1],Pe,1,s);let r=.07;c.box(t-r,e-r,-.12,i+r,n+r,-.015,Bp)}function zp(c,t,e){let i=t*3.1,n=[.36,.39,.42];sh(c,i-3,2.1,i+3,5.1,Nn("poster",e));for(let s of[-1.9,1.9])c.box(i+s-.11,-.8,-.34,i+s+.11,5,-.12,n);for(let s of[-2,0,2])c.box(i+s-.02,5.17,-.1,i+s+.02,5.3,.62,n),c.box(i+s-.16,5.22,.5,i+s+.16,5.31,.7,[.9,.9,.86])}function kp(c,t,e){let i=t*1.7;sh(c,i-1.6,.8,i+1.6,2.4,Nn("poster",e));for(let n of[-1.1,1.1])c.box(i+n-.04,-.5,-.2,i+n+.04,2.35,-.12,zo)}function Gp(c,t,e){let i=t*.75,n=Nn("manifesto",e),s=Nn("manifesto",e+1);c.box(i-.68,.42,-.1,i+.68,2.52,.1,zo),c.box(i-.45,-.4,-.08,i+.45,.42,.08,zo),c.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],Pe,1,n),c.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],Pe,1,s)}function Hp(c,t){nh(c,0,0,0,0,e=>Nn("transenna",t+e+4))}var Qe=null;function ko(c,t){let e=tn(t);if(Qe?.N===e)return Qe;Qe?.tc.dispose(),Qe?.tv.dispose(),Qe={N:e,tc:Ip(e),tv:Dp(e),tp:Qe?.tp||Zt(Jt,Jt,Xc,8)};for(let i of[Qe.tc,Qe.tv,Qe.tp])c.renderer.initTexture(i);return Qe}var Dn=null,Vp=[["#7f1a2b","#f3ead8"],["#0b57a4","#ffffff"],["#c8202a","#ffffff"],["#138a56","#ffffff"],["#f7c600","#1b1d1f"],["#0b57a4","#ffd21a"],["#ffffff","#c8202a"],["#17181b","#f4f5f6"]];function Go(c,t){return Dn?.N===t||(Dn?.t.dispose(),Dn={N:t,t:Zt(Jt,Jt,e=>da.forEach(([,,i,n],s)=>{let r=s*128,[o,l]=Vp[s];e.fillStyle=o,e.fillRect(0,r,Jt,128),e.fillStyle=l,e.fillRect(0,r+7,Jt,4),e.fillRect(0,r+117,Jt,4),se(e,t?i.replace("{N}",t):n,Jt/2,r+67,Jt-60,96,l,1.5)}),4)},c.renderer.initTexture(Dn.t)),Dn.t}var Kr=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:n,tc:s,tv:r,tp:o}=ko(t,i);this.N=n;let l=()=>{let f=new Nt;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],Pe,1),f},a=l().mesh(t.light,s,{lit:.74}),h=l().mesh(t.light,r,{alpha:!0,decal:!0,side:Gt});this.mc=a.material,this.mv=h.material;let u=l().mesh(t.light,o,{lit:.72});if(this.mp=u.material,e.E){let f=l().mesh(t.light,Go(t,n),{lit:.72});this.ma=f.material,f.geometry.dispose()}for(let f of[a,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,n=this.w.posti.size;if(i===this.qui&&n===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=n,this.ep=this.w.epoch;let s=this.route.length,r=o=>this.route.closed?Math.min(Math.abs(o),s-Math.abs(o)):Math.abs(o);this.cura("s",this.piano.scritte,130,170,t,e,r,o=>this.scritta(o,e)),this.cura("c",this.piano.cart,330,380,t,e,r,o=>{let l=this.w.posti.get(o.v);return l?this.cartello(o,l,e):null})}cura(t,e,i,n,s,r,o,l){for(let a of e){let h=t+a.v,u=this.vivi.get(h),f=o(a.s-s);if(u&&(f>n||u.dir!==r)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=l(a);d&&(d.dir=r,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let n=this.N?Lp:Np,s=n[e%n.length],r=s.length*4,o=3.3*s.length,l=At(this.route,t).width||6,a=l>5?Math.min(3.1,l*.44):Math.min(3.1,l*.8),h=l>5?1.35:0,u=[],f=new Nt,d=this.route,p=d.length;for(let v=0;v<=r;v++){let _=t+i*o*v/r;_=d.closed?(_%p+p)%p:Math.max(0,Math.min(p,_));let y=At(d,_),S=y.tx*i,b=y.tz*i;for(let I of[-a/2,a/2])u.push([y.x-b*(h+I),y.y+.012+(y.flags&Zn?.04:0),y.z+S*(h+I)])}let m=u[0],g=Fo[e%Fo.length];for(let v=0;v<r;v++){let _=s[v>>2],y=_%4/4,S=1-(Math.floor(_/4)+1)/4,b=v%4/4,I=[y,S+b/4,y+.25,S+(b+.25)/4],O=[u[v*2],u[v*2+1],u[v*2+3],u[v*2+2]].map(B=>[B[0]-m[0],B[1]-m[1],B[2]-m[2]]);f.quad(...O,[0,1,0],_===9?[.86,.16,.24]:_===0||s.length<3?g:Fo[0],1,I)}let x=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return x.position.set(...m),x}cartello({i:t,s:e,v:i,pub:n,arco:s},[r,o,l],a){let h=At(this.route,e),u=new Nt,f=a*r,d=(h.width||6)/2;if(a<0&&(h.tx=-h.tx,h.tz=-h.tz),n!==void 0){let m=Fe((o===1?Hp(u,n):o===3?zp(u,f,n):o===4?Gp(u,f,n):kp(u,f,n),u.mesh(this.w.light,null,{mat:this.mp})),h,f*(d+(o===1?.55:o===3?1.5:.75)),l-h.y);return m.rotation.y-=f*(o===1?Math.PI/2:.2),m}if(s!==void 0){let m=d+.75,g=[.86,.87,.88],x=1-s/8,v=[.002,x-.123,.998,x-.002];for(let _ of[-1,1])u.box(_*m-.11,-.8,-.11,_*m+.11,6.75,.11,g),u.box(_*m-.55,-.1,-.4,_*m+.55,.32,.4,[.3,.32,.35]);return Bo(u,-m+.11,5.05,m-.11,6.6,.08,v,.25,16),Fe(u.mesh(this.w.light,null,{mat:this.ma}),h,0,0)}if(o===2){let m=d+.95;for(let g of[-1,1])u.box(g*m-.05,-.8,-.05,g*m+.05,5.95,.05,Un);return Bo(u,-m+.05,4.75,m-.05,5.85,.06,Qi("arco"),.35,14),Fe(u.mesh(this.w.light,null,{mat:this.mc}),h,0,0)}if(o===1){nh(u,f,i);let m=Fe(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.55),l-h.y);return m.rotation.y-=f*Math.PI/2,m}Op[th[i%th.length]](u,f,i);let p=Fe(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.75),l-h.y);return p.rotation.y-=f*.2,p}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose(),this.ma?.dispose()}};ye.enabled=!1;var Fn=c=>new C(...ji(c)),Ho=(c,t)=>Fn(c).multiplyScalar(t),rh="palmride.nitida.",ah="palmride.ritmo";for(let c of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+c)}catch{}var oh=c=>{try{return localStorage.getItem(c)}catch{return null}},lh=(c,t)=>{try{localStorage.setItem(c,t)}catch{}},Vo=(c,t=1)=>(c.format=Br,c.wrapS=c.wrapT=Xi,c.magFilter=ms,c.minFilter=gs,c.generateMipmaps=!0,c.anisotropy=t,c),Wp=(c,t)=>c.groupOrder-t.groupOrder||c.renderOrder-t.renderOrder||c.z-t.z||c.id-t.id,ch=c=>new Promise(t=>setTimeout(t,c)),Wo=class{constructor(t,e,{quality:i="auto",rate:n="auto",hz:s=60}={}){this.call=e,this.canvas=t;let r=this.renderer=new gc({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});r.outputColorSpace=os,r.autoClear=!1,r.info.autoReset=!1,r.shadowMap.enabled=!1,r.setOpaqueSort(Wp),r.debug.checkShaderErrors=!1,this.scene=new Ti,this.scene.matrixWorldAutoUpdate=!0,this.camera=new $i(56,1.6,.3,46e3),this.noise=Vo(new us(null,256,256)),this.fac=Vo(new ls(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,Bc(f.corpi)});let o=f=>({value:f}),l=()=>new C;this.light={uSun:o(l()),uSunCol:o(l()),uSky:o(l()),uGnd:o(l()),uFog:o(l()),uFogSun:o(l()),uFogK:o(new gt)},this.shadowK=o(.4),this.night=o(0),this.shared={light:this.light,shadowK:this.shadowK};let a=(f,d,p,m={})=>new Lt({glslVersion:Ft,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},...m});this.matObj=a(_c,yc,{uFac:o(this.fac),uNight:this.night}),this.festa=o(new C(0,0,.03)),this.tempo=ui,this.gente=Vo(new Ue,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=Mi,this.matFolla=a(Mc,Sc,{uMap:o(this.gente),uTempo:ui,uFesta:this.festa}),this.matFar=a(Ac,Tc,{uNoise:o(this.noise),uOff:o(new gt)}),this.sky=new Ut(qp(),new Lt({glslVersion:Ft,vertexShader:wc,fragmentShader:Rc,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:o(l()),uHor:o(l()),uDisc:o(l()),uNoise:o(this.noise),uT:o(0),uCloud:o(0)},side:In,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=a,this.U=o,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.arrivi=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=r.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=sl(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new rl,this.rhythm.hz=s,this.regia=new al,this.rate=n,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=ua[t]||ua.mattina,i=ol(t),n=this.light;this.lightName=t,this.sunV=i,n.uSun.value.set(i.x,i.y,i.z),n.uSunCol.value.copy(Ho(...e.sun)),n.uSky.value.copy(Ho(...e.sky)),n.uGnd.value.copy(Ho(...e.gnd)),n.uFog.value.copy(Fn(e.fog)),n.uFogSun.value.copy(Fn(e.fogSun)),n.uFogK.value.set(...e.haze);let s=this.sky.material.uniforms;s.uTop.value.copy(Fn(e.top)),s.uHor.value.copy(Fn(e.hor)),s.uDisc.value.copy(Fn(e.disc)),s.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,n]=(oh(ah)||"").split("@"),s=this.rate==="auto"&&Date.now()-n<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:s,tentativi:s===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let r=+oh(rh+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,r||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,n=this.canvas;(n.width!==Math.floor(t*this.scale)||n.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=eh(t),this.quote=t.H,this.firma=i;let n=++this.epoch,s=t.frame,r=this.sunV,o=h=>Float64Array.from(h),l={n:t.n,ds:t.ds,known:t.known,X:o(t.X),Z:o(t.Z),H:o(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F),V:t.V&&Uint8Array.from(t.V),E:t.E&&Uint8Array.from(t.E),U:t.U&&Float32Array.from(t.U)},a=2*Math.PI*6378137/2**17;return this.C=a*s.k,this.cx0=(s.mx0+Math.PI*6378137)/a,this.cy0=(Math.PI*6378137-s.my0)/a,this.avvio=this.call("world",{epoch:n,lon0:s.lon0,lat0:s.lat0,route:l,sun:{dx:-r.x/Math.hypot(r.x,r.z),dz:-r.z/Math.hypot(r.x,r.z),cot:r.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,n){let s=++this.turno,r=async()=>{for(;s===this.turno&&!n();)await ch(400);return s!==this.turno};await this.trame;let o=`${+!!t.zone.length}${+!!t.circuito}${+!!t.E}`;if((this.provini||={})[o]||(this.provini[o]=i(this,t),await this.renderer.compileAsync(this.provini[o],this.camera)),await r())return!1;this.setLight(e),await this.start(t);let l=At(t,0);this.camera.position.set(l.x-l.tx*5,l.y+2,l.z-l.tz*5),this.camera.lookAt(l.x+l.tx*9,l.y+1,l.z+l.tz*9);let a=!1;for(let h=0;h<2e3;h++){if(await r())return!1;if(this.stream(l.x,l.z,l.tx,l.tz),this.integrate(1),this.fresh.length){if(!a&&this.cells.size>2&&(a=!0,await this.renderer.compileAsync(this.scene,this.camera),s!==this.turno))return!1;this.carica()}if(this.missing===0&&this.orizzonte&&!this.ready.length)return!0;await ch(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new we),i=this.deposito||=new Ti;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let s of t.meshes)this.scene.remove(s),s.geometry.dispose(),s.material!==this.matObj&&s.material!==this.matFolla&&(s.material.uniforms.uMap.value=null,this.liberi[s.renderOrder===10?"suolo":"strada"].push(s.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,n=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);n.length<10?n.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,n){if(!this.route||!this.C)return;let s=Math.ceil(this.radius/this.C)+1,r=Math.floor(t/this.C+this.cx0),o=Math.floor(e/this.C+this.cy0),l=[];for(let f=-s;f<=s;f++)for(let d=-s;d<=s;d++){let p=r+d,m=o+f,[g,x]=this.cellCenter(p,m),v=g-t,_=x-e,y=Math.hypot(v,_);if(y>this.radius+this.C*.4)continue;let S=p+"/"+m;this.cells.has(S)||this.pending.has(S)||l.push([y<this.C?y-1e4:y*(1.25-.55*(v*i+_*n)/(y||1)),p,m,S])}l.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of l){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let m=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:m}).then(g=>{if(m!==this.epoch){g.bitmap?.close?.();return}if(this.volo--,g.error||g.stale){this.pending.delete(p),g.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,g])})}let a=0;for(let f of l)this.pending.has(f[3])||a++;this.missing=a+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,m]=f.split("/"),[g,x]=this.cellCenter(+p,+m);Math.hypot(g-t,x-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240||!this.far&&u-this.farKo>2e4)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+n*120;this.call("far",{x:d,z:p,epoch:f}).then(m=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!m.error&&!m.stale&&!m.fail?this.setFar(m):this.farKo=performance.now())})}}setFar(t){let e=new kt;e.setAttribute("position",new ct(t.P,3)),e.setAttribute("normal",new ct(t.N,4,!0)),e.setAttribute("aTint",new ct(t.C,4,!0)),e.setIndex(new ct(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new Ut(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),hh(this.far)}get orizzonte(){return!!this.far||!!this.farAt&&!this.farBusy}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,n]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?n.bitmap.close?.():this.addCell(i,n)}}tela(t){let e=t.bitmap.width,n=this.liberi.tele.get(e)?.pop();return n?n.source.data=t.bitmap:(n=new Ue(t.bitmap),n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=gs,n.magFilter=ms),n.anisotropy=t.dist<26?4:this.tier?2:1,n.needsUpdate=!0,n}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},n=e.C,s=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let r=1e9,o=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let m=e.ground.P[p];m<r&&(r=m),m>o&&(o=m)}let l=new Ke(new C(n/2,(r+o)/2+8,n/2),Math.hypot(n*.72,(o-r)/2+24)),a=p=>(p%72+72)%72,h=(p,m,g)=>{p.boundingSphere=l;let x=new Ut(p,m);x.position.set(e.ox,0,e.oz),x.renderOrder=g,x.frustumCulled=!1,hh(x),this.scene.add(x),i.meshes.push(x),this.fresh.push(x)},u=new kt;u.setAttribute("position",new ct(e.ground.P,3)),u.setAttribute("normal",new ct(e.ground.N,4,!0)),u.setAttribute("aTint",new ct(e.ground.C,4,!0)),u.setIndex(new ct(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(xc,vc,{uMap:f(null),uNoise:f(this.noise),uC:f(n),uOff:f(new gt)},{side:Gt});if(d.uniforms.uMap.value=s,d.uniforms.uC.value=n,d.uniforms.uOff.value.set(a(e.ox),a(e.oz)),h(u,d,10),e.objects){let p=e.objects,m=new kt;m.setAttribute("position",new ct(p.P,3)),m.setAttribute("normal",new ct(p.N,4,!0)),m.setAttribute("aCol",new ct(p.C,4,!0)),m.setAttribute("aUv",new ct(p.U,2)),m.setIndex(new ct(p.I,1)),h(m,this.matObj,2)}if(e.folla){let p=e.folla,m=new kt;m.setAttribute("position",new ct(p.P,3)),m.setAttribute("normal",new ct(p.N,4,!0)),m.setAttribute("aCol",new ct(p.C,4,!0)),m.setAttribute("aUv",new ct(p.U,2)),m.setIndex(new ct(p.I,1)),h(m,this.matFolla,1)}if(e.road){let p=e.road,m=new kt;m.setAttribute("position",new ct(p.P,3)),m.setAttribute("normal",new ct(p.N,4,!0)),m.setAttribute("aRoad",new ct(p.A,4)),m.setIndex(new ct(p.I,1));let g=this.liberi.strada.pop()||this.mk(bc,Ec,{uMap:f(null),uNoise:f(this.noise),uC:f(n)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});g.uniforms.uMap.value=s,g.uniforms.uC.value=n,h(m,g,4)}if(e.persone&&(i.persone=e.persone,i.ox=e.ox,i.oz=e.oz,this.arrivi++),e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,...m]of e.posti)this.posti.set(p,m);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(lh(ah,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||lh(rh+e.goal,e.scale.toFixed(2))))}};function hh(c){c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1}function qp(){let c=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];c.forEach((s,r)=>{let o=s*Math.PI/180;for(let l=0;l<=t;l++){let a=l/t*2*Math.PI;if(e.push(Math.cos(o)*Math.cos(a)*10,Math.sin(o)*10,Math.cos(o)*Math.sin(a)*10),r&&l){let h=r*(t+1)+l,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let n=new kt;return n.setAttribute("position",new ee(e,3)),n.setIndex(i),n}var uh=(c,t,e)=>new ct(c,t,e),On=class{constructor(t,e,i,n,s,{raggio:r=420,vicino:o=60}={}){this.w=t,this.max=e,this.raggio2=r*r,this.vicino2=o*o,this.o=s,this.gruppo=new Re,this.gruppo.position.set(s.x,s.y,s.z),this.parti=[i,n].map((l,a)=>{let h=new hi;for(let[m,g,x,v]of l.attributi)h.setAttribute(m,uh(g,x,v));h.setIndex(uh(l.indici,1));let u=a?this.parti0.D:[new Float32Array(e*4),new Float32Array(e*4)],f=a?this.parti0.A:u.map(m=>{let g=new je(m,4);return g.setUsage(_s),g});h.setAttribute("iA",f[0]),h.setAttribute("iB",f[1]),h.instanceCount=0;let d=new Ut(h,l.materiale);d.frustumCulled=!1,d.renderOrder=a?5:0,this.gruppo.add(d);let p={g:h,m:d,D:u,A:f};return a||(this.parti0=p),p}),t.scene.add(this.gruppo),this.gruppo.updateMatrixWorld(!0),this.gruppo.matrixAutoUpdate=!1,this.vicine=[],this.lontane=[]}inizia(){let t=this.w.camera,e=t.matrixWorld.elements;this.vicine.length=this.lontane.length=0,this.cx=t.position.x-this.o.x,this.cy=t.position.y-this.o.y,this.cz=t.position.z-this.o.z;let i=Math.hypot(e[8],e[10])||1;this.dx=-e[8]/i,this.dz=-e[10]/i}metti(t,e,i,n,s,r,o,l,a=!0){let h=t-this.cx,u=i-this.cz,f=h*h+u*u,d=h*this.dx+u*this.dz;f>this.raggio2||d<-4||f>200&&d*d<f*.27||(a&&f<this.vicino2?this.vicine:this.lontane).push(t,e,i,n,s,r,o,l)}fine(){let[t,e]=this.parti0.D,i=Math.min(this.max,(this.vicine.length+this.lontane.length)/8),n=Math.min(i,this.vicine.length/8),s=0;for(let r of[this.vicine,this.lontane])for(let o=0;o<r.length&&s<i;o+=8,s++)for(let l=0;l<4;l++)t[s*4+l]=r[o+l],e[s*4+l]=r[o+4+l];if(this.parti[0].g.instanceCount=i,this.parti[1].g.instanceCount=n,this.parti[0].m.visible=i>0,this.parti[1].m.visible=n>0,i)for(let r of this.parti0.A)r.needsUpdate=!0}dispose(){this.w.scene.remove(this.gruppo);for(let{g:t,m:e}of this.parti)t.dispose(),e.material.dispose()}},Bn=(c,t,e=1)=>new Lt({glslVersion:Ft,vertexShader:t,fragmentShader:`precision mediump float; uniform float uK2; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK2*${e.toFixed(2)}); }`,side:Gt,uniforms:{uSun:c.light.uSun,uK2:c.shadowK},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:vs,stencilRef:0,stencilZPass:xs}),zn="uniform vec3 uSun; void main(){ vec3 p=position, n=normal; posa(p,n); float d=max(0.,p.y-iA.y); vec4 w=modelMatrix*vec4(p,1.); w.xyz-=uSun*(d/max(uSun.y,.12)); w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }";var Xp=.93,Yp=.49,$p=1.43,Zp=1.155;function As(c=!1){let t=[],e=[],i=[],n=(l,a,h,u=!0)=>{let f=c?Math.min(4,a):a,d=c?[h[0],h[h.length-1]]:h,p=t.length/3;if(d.forEach(([y,S,b,I,O,B],Y)=>{let X=Y&&d[Y-1][5]!==B&&Y<d.length-1;for(let w=0;w<(X?2:1);w++)for(let A=0;A<f;A++){let E=(A+.5)/f*2*Math.PI;t.push(S+Math.sin(E)*I,y,b+Math.cos(E)*O),e.push(l,X&&!w?d[Y-1][5]:B,0,0)}if(Y)for(let w=0;w<f;w++){let A=p-f+w,E=p-f+(w+1)%f;i.push(A,E,A+f,E,E+f,A+f)}p+=(X?2:1)*f}),c||!u)return;let m=t.length/3,[g,x,v,,,_]=d[d.length-1];t.push(x,g+.012,v),e.push(l,_,0,0);for(let y=0;y<f;y++)i.push(m-f+y,m-f+(y+1)%f,m)};n(0,6,[[.86,0,0,.165,.12,2],[1.02,0,0,.16,.115,1],[1.38,0,0,.205,.12,1],[1.48,0,-.005,.085,.07,1]]),n(0,6,[[1.45,0,0,.054,.056,0],[1.555,0,.004,.05,.055,0],[1.585,0,.022,.066,.084,0],[1.705,0,.014,.084,.104,5],[1.785,0,-.002,.056,.07,5]]);for(let[l,a]of[[-1,1],[1,3]]){let h=l*.095;n(a,5,[[.47,h,.004,.058,.062,0],[.64,h,0,.098,.102,2],[.93,h*.95,0,.104,.114,2]]),n(a+1,5,[[.07,h,-.012,.04,.044,3],[.32,h,-.016,.056,.064,3],[.5,h,.002,.058,.062,0]],!1),n(a+1,4,[[0,h,.05,.06,.175,4],[.1,h,.01,.05,.11,4]]);let u=l*.215;n(a+4,4,[[1.14,u*1.07,0,.044,.048,0],[1.25,u*1.04,0,.064,.068,1],[1.4,u*.94,0,.064,.07,1],[1.475,u*.8,0,.04,.052,1]]),n(a+5,4,[[.84,u*1.1,.005,.03,.04,0],[1.155,u*1.07,0,.044,.048,0]],!1)}let s=t.length/3,r=new Float32Array(s*3);for(let l=0;l<i.length;l+=3){let[a,h,u]=[i[l]*3,i[l+1]*3,i[l+2]*3],f=[0,1,2].map(m=>t[h+m]-t[a+m]),d=[0,1,2].map(m=>t[u+m]-t[a+m]),p=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]];for(let m of[a,h,u])for(let g=0;g<3;g++)r[m+g]+=p[g]}let o=new Int8Array(s*4);for(let l=0;l<s;l++){let a=Math.hypot(r[l*3],r[l*3+1],r[l*3+2])||1;for(let h=0;h<3;h++)o[l*4+h]=r[l*3+h]/a*127}return{P:Float32Array.from(t),N:o,S:Uint8Array.from(e),I:Uint16Array.from(i)}}var mh=`in vec4 aP, iA, iB; const float AN=${Xp}, GI=${Yp}, SP=${$p}, GO=${Zp};
vec3 gira(vec3 p, float y, float s, float c){ p.y-=y; return vec3(p.x, y+p.y*c-p.z*s, p.y*s+p.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5); float a=iB.y, g=iB.z, f=iB.x+((L==3||L==4||L==7||L==8)?3.14159:0.), s, c;
 if(L>0&&L<5){ float t=-(.10+.72*sin(f))*a; if(L==2||L==4){ float k=(.20+1.15*max(0.,cos(f)))*a; s=sin(k); c=cos(k); p=gira(p,GI,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,AN,s,c); n=gira(n,0.,s,c); }
 else if(L>4){ float t=mix(.75*sin(f)*a,-2.9,g), k=mix(-1.45*a-.12,-.2,g); if(L==6||L==8){ s=sin(k); c=cos(k); p=gira(p,GO,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,SP,s,c); n=gira(n,0.,s,c); }
 if(L==0||L>4){ s=sin(.16*a); c=cos(.16*a); p=gira(p,AN,s,c); n=gira(n,0.,s,c); } p.y+=abs(cos(iB.x))*.045*a+max(0.,sin(iB.x*1.3))*.22*step(.5,g); p*=.95+.09*fract(iB.w*3.);
 s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`,Jp=`${mh} ${_t.lightDecl} ${_t.fogDecl} uniform vec3 uK[32]; uniform float uM[8]; out vec3 vL; out highp vec2 vR; flat out vec3 vC, vD; flat out float vT;
const vec3 PE[5]=vec3[5](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[5]=vec3[5](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.62,.48,.28));
void main(){ int t=int(aP.y+.5), k=int(iB.w); float r=fract(iB.w); vec3 p=position, n=normal; vR=vec2(position.x,position.y); posa(p,n); float m=uM[k]; bool tu=m>3.5; if(tu) m-=4.; vT=t==1?m:0.; vD=uK[k*4+1];
 vC=t==0?PE[int(r*4.99)]:t==5?CA[int(fract(r*13.)*4.99)]:t==1?uK[k*4]:t==2?uK[k*4+2]:t==3?uK[k*4+3]:vec3(.09,.09,.10)+(tu?0.:step(.6,fract(r*29.)))*vec3(.75,.78,.70); if(tu){ if(t==0&&aP.x>.5) vC=aP.x<4.5?uK[k*4+2]:uK[k*4]; else if(t==5) vC=vD; }
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Kp=`precision mediump float; in vec3 vL; in highp vec2 vR; flat in vec3 vC, vD; flat in float vT; in vec4 vFog; out vec4 o;
void main(){ vec3 c=vC; if(vT>1.5) c=mix(c,vD,step(abs(vR.y-1.17),.035)); else if(vT>.5) c=mix(c,vD,step(.5,fract(vR.x*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`,fh=null,dh=null,Qr=c=>new C(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255)),ph=c=>({attributi:[["position",c.P,3],["normal",c.N,4,!0],["aP",c.S,4]],indici:c.I}),Di=class extends On{constructor(t,e,i,n,s){fh||=As(),dh||=As(!0);let r=[],o=new Float32Array(8);for(let l=0;l<8;l++){let a=i[Math.min(l,i.length-1)];r.push(Qr(a[0]),Qr(a[1]),Qr(a[2]),Qr(a[3])),o[l]=a[4]||0}super(t,e,{...ph(fh),materiale:new Lt({glslVersion:Ft,vertexShader:Jp,fragmentShader:Kp,uniforms:{...t.light,uK:{value:r},uM:{value:o}}})},{...ph(dh),materiale:Bn(t,mh+zn)},n,s)}uno(t,e,i,n,s=0,r=0,o=0,l=0,a=0){this.metti(t,e,i,n,s,r,o,l+Math.min(.99,a))}};var vh=`in vec4 iA; in vec3 iB; uniform highp float uTempo; uniform highp vec3 uMe;
float qui(){ return distance(iA.xz,uMe.xz); } float caldo(){ return smoothstep(75.,15.,qui()); }
float salto(int G, float e){ float a=G==1?.17:G==6?.08:G==2||G==3?.055:.03; return a*abs(sin(uTempo*(4.6+1.5*fract(iB.y*7.))+iB.y*37.7))*e; }
float taglia(int G){ float r=iB.y; return fract(r*91.)<.09&&G!=3&&G!=4?.66:.94+.10*fract(r*53.); }
vec2 giro(){ vec2 d=uMe.xz-iA.xz; float a=mod(atan(d.x,d.y)-iA.w+3.14159,6.28319)-3.14159, b=iA.w+clamp(a,-1.25,1.25)*smoothstep(48.,14.,qui()); return vec2(sin(b),cos(b)); }
`,_h=`in vec4 aP; ${vh} const float SP=1.43, GO=1.155;
void gx(inout vec3 p, inout vec3 n, float y, float a){ float s=sin(a), c=cos(a); p.y-=y; p=vec3(p.x,y+p.y*c-p.z*s,p.y*s+p.z*c); n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5), G=int(iB.x+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(), q=G>2&&G<6?1.:mix(.10+.55*step(.72,fract(r*5.)),1.,e), sg=p.x>0.?1.:-1.;
 if(L>4){ bool su=L>6; float w=clamp((GO-p.y)/.31,0.,1.)*((L==6||L==8)?1.:0.), t=-.08, k=-.22, o=0., m=0.;
  if(G==0){ t=-.92; k=-1.05; m=.135+.075*sin(T*(11.+3.*fract(r*9.))+f); } else if(G==1){ t=-2.72+.22*sin(T*7.+f); k=-.25; o=.20; }
  else if(G==2){ if(su){ t=-2.60; k=-.20; o=.10+.34*sin(T*8.5+f); } } else if(G==3){ t=-2.62; k=-.20; o=.13; }
  else if(G==4){ if(su){ t=-2.35+.12*sin(T*2.6+f); k=-.30; o=.22*sin(T*3.1+f); } } else if(G==5){ t=-1.22; k=-.95; m=.115; }
  else { if(su){ t=-1.75-.55*sin(T*9.+f); k=-1.15; } else { t=-.55; k=-1.25; m=.05; } }
  p.x-=sg*m*w*q; gx(p,n,GO,L==6||L==8?mix(-.18,k,q):0.); gx(p,n,SP,mix(-.04,t,q)); float a=sg*o*q, s=sin(a), c=cos(a), x0=sg*.19, dx=p.x-x0, dy=p.y-SP; p.x=x0+dx*c+dy*s; p.y=SP+dy*c-dx*s;
 } else if(L==0) p.x+=.018*sin(T*1.9+f)*max(0.,p.y-.9);
 float kk=taglia(G); p*=kk; p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); }`,jp=`${_h} ${_t.lightDecl} ${_t.fogDecl} out vec3 vL; out highp float vR; flat out vec3 vC; flat out float vT;
const vec3 PE[6]=vec3[6](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.90,.70,.56),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[6]=vec3[6](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.66,.53,.32),vec3(.60,.58,.56)),
 MA[12]=vec3[12](vec3(.93,.93,.92),vec3(.80,.12,.16),vec3(.10,.34,.62),vec3(.97,.79,.12),vec3(.16,.55,.36),vec3(.15,.16,.18),vec3(.55,.75,.88),vec3(.94,.55,.18),vec3(.88,.38,.58),vec3(.46,.48,.52),vec3(.90,.86,.76),vec3(.36,.25,.50)), PA[6]=vec3[6](vec3(.17,.23,.36),vec3(.14,.15,.17),vec3(.30,.38,.52),vec3(.62,.55,.43),vec3(.35,.36,.38),vec3(.80,.77,.70));
void main(){ int L=int(aP.x+.5), t=int(aP.y+.5), z=int(iB.z+.5); float r=iB.y; vec3 p=position, n=normal; vR=position.x; posa(p,n); bool sua=fract(r*3.7)<.70; vec3 m=z==1&&sua?vec3(.50,.10,.17):z==2&&sua?vec3(.95):MA[int(fract(r*17.3)*11.99)], b=PA[int(fract(r*23.1)*5.99)]; vT=t==1&&z==2&&sua?1.:0.;
 if(t==0) t=L>0&&L<5?(fract(r*8.1)<.62?2:0):(L>4&&fract(r*6.7)<.22?1:0); else if(t==3&&fract(r*8.1)<.62) t=2;
 vC=t==0?PE[int(fract(r*11.9)*5.99)]:t==1?m:t==2?b:t==3?vec3(.92):t==4?mix(vec3(.90),vec3(.13,.13,.15),step(.45,fract(r*29.))):fract(r*41.)<.22?(z==1?vec3(.50,.10,.17):MA[int(fract(r*43.7)*11.99)]):CA[int(fract(r*13.)*5.99)];
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Qp="precision mediump float; in vec3 vL; in highp float vR; flat in vec3 vC; flat in float vT; in vec4 vFog; out vec4 o; void main(){ vec3 c=vC; if(vT>.5) c=mix(c,vec3(.10,.10,.11),step(.5,fract(vR*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",gh=[["#ffffff","#c8102e"],["#ffe14a","#1b1d1f"],["#ffd6e6","#b3122a"],["#d9f1ff","#14509a"],["#d8b98a","#2a1c12"],["#e4f5d8","#1d6b34"],["#ffffff","#14509a"],["#ff8a3c","#ffffff"]],t0=c=>c?[["FORZA",c],["VAI",c+"!"],["DAI DAI","DAI!"],[c,"\u2665"],["NON","MOLLARE"],["SPINGI",c],["GRANDE",c],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI CON",c],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX",c],["FACCI","SOGNARE"],["W "+c,null],[c,"N\xB0 1"]]:[["FORZA!",null],["VAI","COS\xCC!"],["DAI DAI","DAI!"],["SEI","FORTE"],["NON","MOLLARE"],["SPINGI!",null],["GRANDE!",null],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI","CON TE"],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX","!!!"],["FACCI","SOGNARE"],["AL\xC9","AL\xC9 AL\xC9"],["N\xB0 1",null]];function e0(c){return Zt(1024,1024,t=>{t.fillStyle="#8d929a",t.fillRect(0,0,1024,1024),t0(c).forEach(([i,n],s)=>{let r=s%4*256,o=Math.floor(s/4)*160,[l,a]=gh[(s*3+(s>>2))%gh.length];if(t.save(),t.beginPath(),t.rect(r,o,256,160),t.clip(),t.translate(r,o),t.fillStyle=l,t.fillRect(0,0,256,160),s%3===1&&(t.strokeStyle=a,t.lineWidth=6,t.strokeRect(9,9,238,142)),n==="\u2665"){Me(t,i,128,54,226,82,a,s+3),t.fillStyle="#d3122e";for(let h of[-46,0,46])Es(t,128+h,121,19)}else n?(Me(t,i,128,46,222,68,a,s+3),Me(t,n,128,114,228,78,a,s+23)):Me(t,i,128,84,226,112,a,s+3);t.restore()});let e=(i,n)=>{t.save(),t.beginPath(),t.rect(i*256,800,256,160),t.clip(),t.translate(i*256,800),n(),t.restore()};e(0,()=>["#0a8a4e","#f7f6f2","#c8102e"].forEach((i,n)=>{t.fillStyle=i,t.fillRect(n*85.4,0,86,160)})),e(1,()=>{t.fillStyle="#7f1a2b",t.fillRect(0,0,256,160),se(t,c||"FORZA",128,84,220,96,"#f3ead8",1.3)}),e(2,()=>{for(let i=0;i<8;i++)t.fillStyle=i%2?"#17181b":"#f4f5f6",t.fillRect(i*32,0,33,160)}),e(3,()=>{t.fillStyle="#0b57a4",t.fillRect(0,0,256,160),se(t,c||"VAI!",128,84,220,96,"#ffd21a",1.3)})},8)}function i0(){let c=[],t=[],e=[],i=[],n=(r,o,l,a)=>{let h=c.length/3;for(let u=0;u<4;u++)c.push(...r[u]),t.push(...o[u]),e.push(l);i.push(h,h+1,h+2,h,h+2,h+3),a&&i.push(h,h+2,h+1,h,h+3,h+2)};n([[-.52,0,0],[.52,0,0],[.52,.65,0],[-.52,.65,0]],[[0,0],[1,0],[1,1],[0,1]],0,!1),n([[.52,0,-.01],[-.52,0,-.01],[-.52,.65,-.01],[.52,.65,-.01]],[[2,0],[2,0],[2,0],[2,0]],0,!1),n([[-.014,-.35,0],[.014,-.35,0],[.014,1.62,0],[-.014,1.62,0]],[[2,0],[2,0],[2,0],[2,0]],1,!0);for(let r=0;r<6;r++){let o=r/6,l=(r+1)/6;n([[o*1.05,.92,0],[l*1.05,.92,0],[l*1.05,1.6,0],[o*1.05,1.6,0]],[[o,0],[l,0],[l,1],[o,1]],2,!0)}return{P:Float32Array.from(c),U:Float32Array.from(t),K:Float32Array.from(e),I:Uint16Array.from(i)}}var n0=`in vec2 aU; in float aK; ${vh} ${_t.lightDecl} ${_t.fogDecl} out highp vec2 vU; out vec3 vL; flat out float vV;
void main(){ int G=int(iB.x+.5), k=int(aK+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(); vec3 p=position, n=vec3(0.,0.,1.); vU=aU; vV=step(1.5,aU.x);
 if(G==3){ if(k>0) p=vec3(0.); else { float a=.10*(fract(r*19.)-.5)+.05*sin(T*2.6+f)*e, s=sin(a), c=cos(a), q=.90+.28*fract(r*31.); p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)*q+vec3(0.,1.90+.05*sin(T*5.+f)*e,.27); float i=floor(fract(r*97.)*19.99); vU=vec2((mod(i,4.)+.008+aU.x*.984)*.25,1.-(floor(i*.25)+.99-aU.y*.98)*.15625); } if(position.z<0.) n.z=-1.; }
 else { if(k<1) p=vec3(0.); else { if(k==2){ p.z+=.13*p.x*sin(T*6.2-p.x*5.5+f); p.y-=.10*p.x*p.x; n=normalize(vec3(-.6*cos(T*6.2-p.x*5.5+f)*p.x,.15,1.)); } float a=.20*sin(T*3.1+f)-.10, s=sin(a), c=cos(a); p=vec3(p.x*c+p.y*s,p.y*c-p.x*s,p.z)+vec3(.27,1.93,.16); float i=iB.z>1.5?(r<.5?2.:0.):iB.z>.5?(r<.5?1.:0.):(fract(r*7.)<.5?0.:3.); vU=vec2((i+.01+aU.x*.98)*.25,.21875-.15625+(.01+aU.y*.98)*.15625); } }
 p*=taglia(G); p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); vL=mix(vec3(1.),light(normalize(mat3(modelMatrix)*n)),.62); vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,s0="precision mediump float; in highp vec2 vU; in vec3 vL; flat in float vV; in vec4 vFog; uniform sampler2D uMap; out vec4 o; void main(){ vec3 c=vV>.5?vec3(.66,.55,.40):texture(uMap,vU).rgb; o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",qo=null,Ts=null,ws=null,kn=null;function yh(c,t){let e=tn(t);return kn?.N===e||(kn?.t.dispose(),kn={N:e,t:e0(e)},c.renderer.initTexture(kn.t)),kn.t}function r0(c,t,e){let{N:i}=ko(c,e);t.E&&(yh(c,e),Go(c,i))}var Xo=100,xh=240,a0=90,o0=185,Rs=class{constructor(t,e,i=!1){this.w=t,this.gruppo=new Re,this.gruppo.matrixAutoUpdate=!1,this.me={value:new C},this.vicini=0,qo||=As(),Ts||=As(!0),ws||=i0();let n={...t.light,uTempo:ui,uMe:this.me},s=(h,u,f={})=>new Lt({glslVersion:Ft,vertexShader:h,fragmentShader:u,uniforms:{...n,...f}}),r=s(jp,Qp),o=Bn(t,_h+zn);o.uniforms.uTempo=ui,o.uniforms.uMe=this.me;let l=(h,u,f,d,p)=>this.parte(h,u,f,d,p),a=h=>[["position",h.P,3],["normal",h.N,4,!0],["aP",h.S,4]];this.a=l(qo,Xo,r,a(qo)),this.o=l(Ts,Xo,o,a(Ts),this.a),this.o.m.renderOrder=5,this.b=l(Ts,xh,r,a(Ts)),this.c=l(ws,a0,s(n0,s0,{uMap:{value:i?Zt(4,4,()=>{}):yh(t,e)}}),[["position",ws.P,3],["aU",ws.U,2],["aK",ws.K,1]]),i||t.scene.add(this.gruppo)}parte(t,e,i,n,s){let r=new hi;for(let[a,h,u,f]of n)r.setAttribute(a,new ct(h,u,f));r.setIndex(new ct(t.I,1));let o=s?.A||[4,3].map(a=>{let h=new je(new Float32Array(e*a),a);return h.setUsage(_s),h});r.setAttribute("iA",o[0]),r.setAttribute("iB",o[1]),r.instanceCount=0;let l=new Ut(r,i);return l.frustumCulled=!1,this.gruppo.add(l),{g:r,m:l,A:o,max:e,n:0}}metti(t,e,i,n,s,r,o,l){if(t.n>=t.max)return;let a=t.n++,h=t.A[0].array,u=t.A[1].array;h[a*4]=e,h[a*4+1]=i,h[a*4+2]=n,h[a*4+3]=s,u[a*3]=r,u[a*3+1]=o,u[a*3+2]=l}aggiorna(t,e=14){let i=this.gruppo.position,n=this.w;if(this.s===void 0||Math.abs(t.s-this.s)>5||n.arrivi!==this.visti||e!==this.dietro||t.dir!==this.dir){this.s=t.s,this.visti=n.arrivi,this.dietro=e,this.dir=t.dir,i.set(t.x,0,t.z),this.gruppo.updateMatrix(),this.gruppo.updateMatrixWorld(!0);let s=0,r=0,o=1;for(let l of[this.a,this.b,this.c])l.n=0;for(let l of[0,1]){for(let a of n.cells.values()){let h=a.persone;if(h)for(let u=0;u<h.length;u+=8){let f=(h[u+7]-t.s)*t.dir;if(f<-e||f>o0)continue;let d=Math.abs(f),p=d<30;if(!l){d<24&&s++,p||r++;continue}if(!p&&h[u+5]*7.7%1>o)continue;let m=a.ox+h[u]-t.x,g=a.oz+h[u+2]-t.z,x=h[u+4];this.metti(p&&this.a.n<Xo?this.a:this.b,m,h[u+1],g,h[u+3],x,h[u+5],h[u+6]),(x===3||x===4)&&d<150&&this.metti(this.c,m,h[u+1],g,h[u+3],x,h[u+5],h[u+6])}}o=Math.min(1,xh/Math.max(1,r))}for(let l of[this.a,this.b,this.c]){l.g.instanceCount=l.n,l.m.visible=l.n>0;for(let a of l.A)a.clearUpdateRanges(),a.addUpdateRange(0,l.n*a.itemSize),a.needsUpdate=!0}this.o.g.instanceCount=this.a.n,this.o.m.visible=this.a.n>0,this.vicini=s}this.me.value.set(t.x-i.x,t.y,t.z-i.z)}dispose(){this.w.scene.remove(this.gruppo);for(let t of[this.a,this.o,this.b,this.c])t.g.dispose(),t.m.material.dispose()}};var l0=[[[-49.5,0],[-30,-22],[-35,-8],[-35,8],[-30,22],[-13,-13],[-19,0],[-13,13],[7,-21],[11,0],[7,21]],[[-49.5,0],[-31,-21],[-36,-7],[-36,7],[-31,21],[-11,-23],[-16,-7],[-16,7],[-11,23],[6,-7],[4,8]]],qe=(c,t,e)=>c<t?t:c>e?e:c,Yo=(c,t)=>Math.hypot(c.u-t.u,c.v-t.v),ta=class{constructor(t=Math.random){this.r=t,this.G=[];for(let e of[0,1])l0[e].forEach(([i,n],s)=>this.G.push({s:e,n:s,bu:i,bv:n,u:0,v:0,vu:0,vv:0,dir:0,fase:t()*6,gesto:0}));this.arbitro={u:4,v:6,vu:0,vv:0,dir:0,fase:0},this.palla={u:0,v:0,h:0},this.gol=[0,0],this.t=0,this.inizio(0,!0)}squadra(t){return t?this.G.slice(11):this.G.slice(0,11)}verso(t){return t?-1:1}posto(t){let e=this.verso(t.s),i=this.palla;if(this.stato==="centro")return[Math.min(-1.5,t.bu*.82+(t.n>7?-9:0))*e,t.bv];if(!t.n)return[e*-qe(50.5-Math.max(0,i.u*e)*.16,41,50.5),qe(i.v*.16,-3,3)];let n=this.s===t.s?7:-4;return[qe((t.bu+n)*.86*e+i.u*.52,-50,50),qe(t.bv*.84+i.v*.34,-32.5,32.5)]}inizio(t,e=!1){if(this.stato="centro",this.attesa=e?1.5:7,this.s=t,this.c=this.G[t*11+9],this.volo=null,Object.assign(this.palla,{u:0,v:0,h:0}),e)for(let i of this.G)[i.u,i.v]=this.posto(i)}calcia(t,e,i,n,s){let r=this.palla,o=Math.hypot(t-r.u,e-r.v);this.volo={u0:r.u,v0:r.v,u:t,v:e,t:0,d:Math.max(.15,o/i),alto:n,poi:s,h1:s.h||0},this.c=null}passa(){let t=this.c,e=this.verso(t.s),i=this.squadra(1-t.s),n=null;for(let u of this.squadra(t.s)){if(u===t)continue;let f=Yo(u,t);if(f<5||f>42||!u.n&&(t.u*e>-20||this.r()<.6))continue;let d=Math.min(9,...i.map(m=>Yo(m,u))),p=(u.u-t.u)*e*.09+d*.34-Math.abs(f-16)*.05+this.r()*2.4;(!n||p>n[0])&&(n=[p,u,f])}if(!n)return;let[,s,r]=n,o=r/15,l=qe(s.u+s.vu*o*.7,-51,51),a=qe(s.v+s.vv*o*.7,-33,33);if(this.r()<.1+r*.004){let u=this.r()*6.28,f=qe(l+Math.cos(u)*5,-51,51),d=qe(a+Math.sin(u)*5,-33,33),p=this.G.filter(m=>m.s!==t.s).reduce((m,g)=>Math.hypot(g.u-f,g.v-d)<Math.hypot(m.u-f,m.v-d)?g:m);this.calcia(f,d,14,r>24?3.5:.1,{a:p})}else this.calcia(l,a,r>24?17:15,r>24?4:.1,{a:s})}tira(){let t=this.c,e=this.verso(t.s),i=this.r(),n=(this.r()-.5)*6.4,s=Math.hypot(52.5*e-t.u,t.v),r=.34-s*.007;this.tiri=(this.tiri||0)+1,i<r?this.calcia(e*53.6,n,25,.4,{gol:t,h:.2+this.r()*1.7}):i<.74?this.calcia(e*50.8,qe(n,-3,3),24,.3,{a:this.G[(1-t.s)*11],para:!0,h:.9}):this.calcia(e*55.4,(n>0?1:-1)*(4.4+this.r()*5),24,1,{fuori:1-t.s,h:this.r()*2.5})}passo(t){this.t+=t;let e=this.palla,i=null;if(this.volo){let h=this.volo;h.t+=t/h.d;let u=Math.min(1,h.t);if(e.u=h.u0+(h.u-h.u0)*u,e.v=h.v0+(h.v-h.v0)*u,e.h=4*h.alto*u*(1-u)+h.h1*u,u===1){this.volo=null;let f=h.poi;f.gol?(this.gol[f.gol.s]++,this.festa=f.gol,this.stato="gol",this.attesa=7,i="gol"):f.fuori!==void 0?(this.stato="rinvio",this.attesa=2.6,this.s=f.fuori):(this.c=f.a,this.s=f.a.s,this.pensa=f.para?1.6:.5+this.r()*1.5,this.stato="gioco",f.para||(e.h=0))}}this.stato==="gol"&&(this.attesa-=t)<0?this.inizio(1-this.festa.s):this.stato==="centro"&&(this.attesa-=t)<0?(this.stato="gioco",this.pensa=.1):this.stato==="rinvio"&&(this.attesa-=t)<0&&(this.stato="gioco",this.c=this.G[this.s*11],Object.assign(e,{u:-47*this.verso(this.s),v:this.c.v*.5,h:0}),this.c.u=e.u-this.verso(this.s)*.6,this.c.v=e.v,this.pensa=.4);let n=this.c,s=n?this.verso(n.s):0;if(n&&this.stato==="gioco"){this.pensa-=t;let h=Math.hypot(52.5*s-n.u,n.v*1.3);this.pensa<0&&(n.n&&h<27&&this.r()<.62?this.tira():this.passa(),this.c&&(this.pensa=.5))}let r=1-this.s,o=this.stato==="gioco"?this.squadra(r).filter(h=>h.n).sort((h,u)=>(h.u-e.u)**2+(h.v-e.v)**2-(u.u-e.u)**2-(u.v-e.v)**2).slice(0,2):[];for(let h of this.G){let[u,f]=this.posto(h),d=0,p=0,m=this.volo?.poi.a;if(this.stato==="gol")h.s===this.festa.s&&h.n?(u=this.verso(h.s)*46+h.n%4*1.3-2,f=(this.festa.v<0?-1:1)*28+h.n%3*1.5,d=6.2,p=1):(u=h.u*.7,f=h.v,d=1.6);else if(h===n&&this.stato==="gioco")u=h.u+s*9,f=qe(h.v+Math.sin(this.t*.9+h.n)*5+(Math.abs(h.u)>38?-h.v*.25:0),-31,31),d=h.n?5.4:.4;else if(h===m)u=this.volo.u,f=this.volo.v,d=7;else if(o[0]===h)u=e.u-(s||0)*-1.2,f=e.v,d=6.6;else if(o[1]===h)u=e.u+(s||0)*4,f=e.v+2,d=5.4;else{let g=Math.hypot(u-h.u,f-h.v);d=g<.8?0:g<5?1.8:this.stato==="centro"?3.6:4.8}this.muovi(h,u,f,d,t),h.gesto+=(p-h.gesto)*Math.min(1,t*5)}for(let h=0;h<22;h++)for(let u=h+1;u<22;u++){let f=this.G[h],d=this.G[u],p=f.u-d.u,m=f.v-d.v,g=p*p+m*m;if(g<.8&&g>1e-6){let x=Math.sqrt(g),v=(.9-x)*.5;f.u+=p/x*v,f.v+=m/x*v,d.u-=p/x*v,d.v-=m/x*v}}if(n&&this.stato==="gioco"&&this.c===n){e.h=n.n||this.pensa<.4?0:.95;let h=Math.hypot(n.vu,n.vv)||1,u=.55+.25*Math.abs(Math.sin(n.fase));e.u=n.u+n.vu/h*u,e.v=n.v+n.vv/h*u;for(let f of o)if(Yo(f,e)<1.1&&this.r()<t*.9){this.c=f,this.s=f.s,this.pensa=.6+this.r();break}}let l=this.arbitro,a=Math.hypot(e.u-l.u,e.v-l.v);return this.muovi(l,e.u*.8-6,e.v*.6+8,a>16?5:a>9?2.6:.8,t),i}muovi(t,e,i,n,s){let r=e-t.u,o=i-t.v,l=Math.hypot(r,o),a=l<.4?0:Math.min(n,l*1.6),h=Math.min(1,s*3.2);t.vu+=((l?r/l*a:0)-t.vu)*h,t.vv+=((l?o/l*a:0)-t.vv)*h,t.u+=t.vu*s,t.v+=t.vv*s;let u=Math.hypot(t.vu,t.vv),f=this.palla,p=(u>.7?Math.atan2(t.vv,t.vu):Math.atan2(f.v-t.v,f.u-t.u))-t.dir;p-=Math.round(p/6.2832)*6.2832,t.dir+=p*Math.min(1,s*7),t.corsa=qe(u/5.6,0,1.1),t.fase=(t.fase+s*(u>.2?5.5+u*1.05:0))%(2*Math.PI*10)}};var Cs=c=>new C(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255));function Mh(c,t){let e=new hi,i=new Float32Array(c*4);for(let n=0;n<i.length;n++){let s=Math.sin(n*78.233+1.7)*43758.5453;i[n]=s-Math.floor(s)}return e.setAttribute("position",new ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iR",new je(i,4)),t&&e.setAttribute("iA",new je(t,3)),e.instanceCount=c,e}var Is=class{constructor(t){this.w=t,this.u={uT:{value:0},uC:{value:[Cs("#ffffff"),Cs("#ffffff"),Cs("#ffffff")]}},this.mesh=new Ut(Mh(420),new Lt({glslVersion:Ft,side:Gt,uniforms:this.u,vertexShader:`in vec4 iR; uniform highp float uT; uniform vec3 uC[3]; flat out vec3 vC;
void main(){ float f=iR.w*6.283, y=4.+15.*iR.y-uT*(1.7+1.1*iR.w), g=step(y,.04), a=mix(uT*(2.5+6.*iR.w)+f,0.,g), b=mix(uT*(1.5+4.*iR.x),0.,g)+f, s=sin(a), c=cos(a); y=max(y,.04); vec3 q=vec3(position.x*.055,position.y*.10*s,position.y*.10*c); vC=uC[int(iR.w*2.99)]*(.70+.30*abs(c)); s=sin(b); c=cos(b); q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q+vec3((iR.x-.5)*42.+sin(uT*1.3+f)*.7*(1.-g),y,(iR.z-.5)*42.+cos(uT*1.1+f)*.7*(1.-g)),1.); }`,fragmentShader:"precision mediump float; flat in vec3 vC; out vec4 o; void main(){ o=vec4(vC,1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.scene.add(this.mesh)}lancia(t,e,i,n,s){this.mesh.position.set(t,e,i),n.forEach((r,o)=>this.u.uC.value[o].copy(Cs(r))),this.da=s,this.mesh.visible=!0}aggiorna(t){if(!this.mesh.visible)return;let e=Math.max(0,(t-this.da)/1e3);this.u.uT.value=e,e>14&&(this.mesh.visible=!1)}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Gn=class{constructor(t,e,i,n){let r=new Float32Array(i.length*12*3);i.forEach((o,l)=>{for(let a=0;a<12;a++)r.set(o,(l*12+a)*3)}),this.w=t,this.fine=0,this.u={...t.light,uT:{value:0},uA:{value:0},uC:{value:Cs(n)}},this.mesh=new Ut(Mh(i.length*12,r),new Lt({glslVersion:Ft,transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`in vec4 iR; in vec3 iA; uniform highp float uT; uniform float uA; uniform vec3 uC; ${_t.lightDecl} ${_t.fogDecl} out vec2 vU; out vec4 vC;
void main(){ float l=fract(uT*(.085+.035*iR.x)+iR.y), r=mix(.7,6.4,sqrt(l)); vec4 mv=modelViewMatrix*vec4(iA+vec3(l*l*9.+(iR.z-.5)*3.*l,l*15.,l*l*3.+(iR.w-.5)*3.*l),1.); mv.xy+=position.xy*r; fog(mv.xyz); vU=position.xy; vC=vec4(uC*(uSky*.55+uSunCol*.42+.12)*vFog.a+vFog.rgb,uA*smoothstep(0.,.10,l)*(1.-l)*.95); gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in vec2 vU; in vec4 vC; out vec4 o; void main(){ float d=1.-dot(vU,vU); if(d<=0.) discard; o=vec4(vC.rgb,vC.a*d*d); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.mesh.position.set(e.x,e.y,e.z),t.scene.add(this.mesh)}accendi(t,e){e>this.fine&&(this.da=e),this.fine=e+t*1e3}aggiorna(t,e){let i=e&&t<this.fine+3e3&&t>=this.da;this.mesh.visible=!!i,i&&(this.u.uT.value=t/1e3%1e3,this.u.uA.value=Math.min(1,(t-this.da)/2500,Math.max(0,(this.fine+3e3-t)/5e3)))}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var c0=[1,1,1],Sh=c=>`${Math.floor(c/60)}:${String(Math.floor(c)%60).padStart(2,"0")}`,ea=(c,t=0)=>c.toFixed(t).replace(".",","),ia=[0,1,2,3,4,5,6,7].map(c=>[c%2*896,198+Math.floor(c/2)*78,896,76]),$o=([c,t,e,i])=>[(c+2)/2048,1-(t+i-2)/512,(c+e-2)/2048,1-(t+2)/512];function h0(c,t,e){return Zt(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),m=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${m})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=ie(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let n=[...c.testo],s=n.map(f=>i.measureText(f).width),r=s.reduce((f,d)=>f+d,0),o=(e-56)/r,l=28,a=c.key==="allianz"?"#16171a":"#6f1222";n.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,m=Math.sin(d*7.3+1)*.5;i.save(),i.translate(l+s[d]*o/2,100+p*9),i.rotate(m*.05),i.scale(o,1),i.fillStyle=i.strokeStyle=a,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-s[d]/2,0),i.strokeText(f,-s[d]/2,0),i.restore(),l+=s[d]*o});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];ia.forEach(([f,d,p,m],g)=>{if(g%2)Ln(i,g>>1,f,d,p,m);else{let[x,v,_]=h[g>>1];i.fillStyle=v,i.fillRect(f,d,p,m),i.font=ie(700,74),i.fillStyle=_,i.textAlign="center",i.textBaseline="middle";let y=i.measureText(x).width,S=y<p*.36?2:1;for(let b=0;b<S;b++)i.save(),i.translate(f+p*(b+.5)/S,d+m/2+4),i.scale(Math.min(1.25,(p/S-50)/y),1),i.fillText(x,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let x=0;x<p;x+=4)i.fillRect(f+x,d,1,m)}),(c.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let m=200+p*150;if(i.fillStyle=f,i.fillRect(1800,m,240,146),i.fillStyle=d,c.key==="allianz")for(let g=0;g<240;g+=60)i.fillRect(1800+g+30,m,30,146);else p&&i.fillRect(1800,m+49,240,48)})},8)}var u0=[["#8a1538","#ffffff","#f4f3ef","#1b1b1d",0],["#f3f4f5","#2c5aa8","#2c5aa8","#f3f4f5",1],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e88a1f","#ffffff","#b8650f","#e88a1f",0],["#d7e63a","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#4a1220","#ffffff","#23262b","#23262b",0]],f0=[["#f4f4f2","#17181b","#17181b","#f4f4f2",1],["#f2c21a","#1b4f9c","#1b4f9c","#f2c21a",0],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e4572e","#ffffff","#a63a1a","#e4572e",0],["#5ec5e8","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#17181b","#ffffff","#23262b","#23262b",0]],Ps=class{constructor(t,e,i,n){let s=this.S=hl(i.key,e.frame,i.y),r=tn(n);this.w=t,this.zone=i,this.N=r,this.ola=null;let o=(N,k,D)=>{let[L,U]=s.mondo(N,k);return[L-s.x,D,U-s.z]},l=(N,k,D,L,U,W,Z,$=c0)=>{let F=[D[0]-k[0],D[1]-k[1],D[2]-k[2]],P=[U[0]-k[0],U[1]-k[1],U[2]-k[2]],q=[F[1]*P[2]-F[2]*P[1],F[2]*P[0]-F[0]*P[2],F[0]*P[1]-F[1]*P[0]],z=Math.hypot(...q)||1;N.quad(k,D,L,U,q.map(J=>J/z),$,W,Z)},a=new Nt,h=s.teli[0][3]-s.teli[0][2],u=Math.min(s.teli[0][4],h*s.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[N,k,D,L]of s.teli){let U=fa(s,N,k,u),W=U.length-1;for(let Z=0;Z<W;Z++){let[$,F]=[U[Z+1],U[Z]],P=z=>(1-z/W)*f/2048,q=[P(Z+1),1-190/512,P(Z),1-2/512];l(a,o(...$,D),o(...F,D),o(...F,L),o(...$,L),6.28,q),l(a,o(...F,D),o(...$,D),o(...$,L),o(...F,L),0,void 0,[.86,.84,.8])}if(s.key==="filadelfia"&&N!=="W")for(let Z=0;Z<=W;Z+=Math.max(1,Math.round(W/8)))this.palo(a,o(...U[Z],0),.05,2.6,L+.12)}let d=[],p=s.key!=="filadelfia";for(let N of p?["N","S"]:["E"])for(let k=0;k<7;k++){let[D,L]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][k],U=p?.52+L:.35,W=fa(s,N,U,62),Z=Math.round((.5+D)*(W.length-1)),$=W[Z],F=W[Math.min(W.length-1,Z+1)],P=W[Math.max(0,Z-1)],q=Math.hypot(F[0]-P[0],F[1]-P[1]),z=k%2?1:-1,J=(F[0]-P[0])/q*z,H=(F[1]-P[1])/q*z,Q={olimpico:10.6+(U-.5)/.43*8.9,allianz:13.2+(U-.36)/.54*17.8,filadelfia:2.1}[s.key]+1.3,G=200+150*(k%2),lt=[1802/2048,1-(G+144)/512,2038/2048,1-(G+2)/512],at=bt=>lt[0]+(lt[2]-lt[0])*bt,pt=bt=>[$[0]+J*bt*2.4,$[1]+H*bt*2.4];this.palo(a,o(...$,0),.025,Q-1.3,Q+1.9),N!=="S"&&d.push(o(...F,Q-.2));for(let bt=0;bt<5;bt++){let Tt=bt/5,yt=(bt+1)/5,Rt=6.05+.18*bt;l(a,o(...pt(Tt),Q+.35),o(...pt(yt),Q+.35),o(...pt(yt),Q+1.85),o(...pt(Tt),Q+1.85),Rt,[at(Tt),lt[1],at(yt),lt[3]]),l(a,o(...pt(yt),Q+.35),o(...pt(Tt),Q+.35),o(...pt(Tt),Q+1.85),o(...pt(yt),Q+1.85),Rt,[at(yt),lt[1],at(Tt),lt[3]])}}let m=this.tex=h0(s,r,f);t.renderer.initTexture(m);let g=N=>(N.position.set(s.x,i.y,s.z),t.scene.add(N),N.updateMatrixWorld(!0),N.matrixAutoUpdate=!1,N);this.fermo=g(a.mesh(t.light,m,{lit:.82}));let x=new Nt,v=55.4,_=36.7,y=[];for(let N=i.a;N<=i.b;N++)y.push(s.locale(e.X[N],e.Z[N]));let S=0,b=(N,k,D,L)=>{let U=Math.hypot(D-N,L-k),W=Math.round(U/8.2),Z=(D-N)/U,$=(L-k)/U;for(let F=0;F<W;F++,S++){let P=F/W*U+.06,q=(F+1)/W*U-.06,z=[N+Z*P,k+$*P],J=[N+Z*q,k+$*q],H=[(z[0]+J[0])/2,(z[1]+J[1])/2];if(y.some(pt=>Math.hypot(pt[0]-H[0],pt[1]-H[1])<2.6))continue;let Q=$o(ia[S%8]),G=$o(ia[(S+3)%8]),lt=[$*.09,-Z*.09],at=(pt,bt,Tt)=>o(pt[0]+lt[0]*bt,pt[1]+lt[1]*bt,Tt);l(x,at(z,1,.08),at(J,1,.08),at(J,1,.98),at(z,1,.98),1,Q),l(x,at(J,-1,.08),at(z,-1,.08),at(z,-1,.98),at(J,-1,.98),1,G),l(x,at(z,1,.98),at(J,1,.98),at(J,-1,.98),at(z,-1,.98),0,void 0,[.14,.15,.17])}};b(-v+5,_,v-5,_),b(v,_-5,v,-_+5),b(v-5,-_,-v+5,-_),b(-v,-_+5,-v,_-5);let I={allianz:1.1,olimpico:1.3,filadelfia:1}[s.key],O=(N,k,D)=>!y.some(L=>Math.hypot(L[0]-N,L[1]-k)<D),B=[],Y=0;for(let N=0;N<8;N++){let D=Array.from({length:61},(U,W)=>cl(s.dentro,N,W/60)),L=D[0];for(let U=1;U<=60;U++){let W=D[U],Z=Math.hypot(W[0]-L[0],W[1]-L[1]);if(Z<6.4)continue;let $=[(W[0]+L[0])/2,(W[1]+L[1])/2],F=[(W[0]-L[0])/Z,(W[1]-L[1])/Z],P=[F[1],-F[0]],q=$[0]*P[0]+$[1]*P[1]>0?-1:1,z=[P[0]*q,P[1]*q];if(Y++,Y%2&&O(...$,4.4)){let J=(G,lt)=>o(G[0]+z[0]*.06,G[1]+z[1]*.06,lt),H=$o(ia[Y%8]),Q=z[0]*F[1]-z[1]*F[0]>0?[W,L]:[L,W];l(x,J(Q[0],.16),J(Q[1],.16),J(Q[1],I-.14),J(Q[0],I-.14),1,H,[.8,.8,.8])}Y%5===0&&O($[0]+z[0]*.9,$[1]+z[1]*.9,2.3)&&B.push([$[0]+z[0]*.9,$[1]+z[1]*.9,Math.atan2(-z[1],-z[0])]),L=W}}this.led=g(x.mesh(t.light,m,{lit:.3}));let X=s.key==="allianz"?f0:u0;if(s.key==="olimpico")for(let N of[-14,14])B.push([N-6.8,-47.6,1.4,6],[N+7.2,-48.4,1.7,6]);this.addetti=B,this.partita=new ta,this.nomi=s.key==="allianz"?"BIANCONERI":"GRANATA",this.gente=new Di(t,23+B.length,X,{x:s.x,y:i.y-.115,z:s.z},{raggio:330,vicino:75}),this.dir=N=>{let k=Math.cos(N),D=Math.sin(N);return Math.atan2(k*s.ux+D*s.vx,k*s.uz+D*s.vz)},B.forEach(N=>{let k=o(N[0],N[1],0);N.c=[k[0],k[2],this.dir(N[2])]});let w=new Nt;w.palla([0,0,0],[.13,.13,.13],[.97,.97,.97],0,9,6),this.pallone=g(w.mesh(t.light,m,{lit:.75})),this.pallone.matrixAutoUpdate=!0;let A=new Nt,E=.15;for(let N=0;N<8;N+=2){let k=D=>[Math.cos(D/8*6.2832)*E,0,-Math.sin(D/8*6.2832)*E];A.quad([0,0,0],k(N),k(N+1),k(N+2),[0,1,0],[.1,.2,.07])}this.macchia=g(A.mesh(t.light,m,{lit:0,decal:!0})),this.macchia.matrixAutoUpdate=!0,this.P=o,this.boato=0,this.prima=0,this.fumo=new Gn(t,{x:s.x,y:i.y,z:s.z},d,s.key==="allianz"?"#e9ecef":"#a3283f"),this.tela=Zt(384,224,()=>{},4),this.tela.generateMipmaps=!0;let M=new Nt,R={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[s.key],V=R[2]*1.17;for(let N of[-1,1]){let k=N*R[0],D=(q,z,J=0)=>o(k+N*J,q,z),L=[[R[2],R[1]],[-R[2],R[1]],[-R[2],R[1]+V],[R[2],R[1]+V]].map(([q,z])=>D(-q*N,z));l(M,...L,1,[0,0,1,1]);let U=.35,W=[[R[2]+U,R[1]-U],[-R[2]-U,R[1]-U],[-R[2]-U,R[1]+V+U],[R[2]+U,R[1]+V+U]],Z=q=>W.map(([z,J])=>D(-z*N,J,q)),$=Z(.05),F=Z(.75),P=[.15,.16,.18];l(M,...$,0,void 0,P),l(M,F[1],F[0],F[3],F[2],0,void 0,P);for(let q=0;q<4;q++){let z=(q+1)%4;l(M,$[z],$[q],F[q],F[z],0,void 0,P)}if(s.key==="filadelfia")for(let q of[-4.6,4.6])this.palo(M,D(q,0,.4),.16,0,R[1])}this.schermi=g(M.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,n,s){t.box(e[0]-i,n,e[2]-i,e[0]+i,s,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),n=i<420;if(this.fermo.visible!==n)for(let o of this.tutto())o.visible=n;if(this.fumo.aggiorna(e,n),!n)return t.boato=0,!1;!this.saluto&&t.state==="corsa"&&(this.saluto=!0,this.fumo.accendi(16,e));{let o=Math.min(.1,Math.max(0,(e-this.prima)/1e3));this.prima=e,this.gioca(o)}t.boato=this.boato;let s=this.w.festa.value,r=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(s.z+=(.015+.075*r*r+.2*this.boato-s.z)*.05,this.ola!==null){let o=(e-this.ola)/7e3;o>2?(this.ola=null,s.y=0):(s.x=o%1,s.y=.62*Math.min(1,o*6,(2-o)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}tutto(){return[this.fermo,this.led,this.schermi,this.gente.gruppo,this.pallone,this.macchia]}gioca(t){let e=this.partita,i=this.gente,n=this.P,s=e.gol[0];e.passo(t)==="gol"&&(this.nostro=e.gol[0]>s,this.segna=this.prima,this.boato=this.nostro?1:.2,this.nostro&&(this.ola=this.segna+2500,this.fumo.accendi(15,this.segna))),this.boato=Math.max(0,this.boato-t/7),i.inizia(),e.G.forEach((h,u)=>{let f=n(h.u,h.v,0);i.uno(f[0],0,f[2],this.dir(h.dir),h.fase,h.corsa,h.gesto,h.n?h.s:2+h.s,(u*.61+.07)%1)});let r=e.arbitro,o=n(r.u,r.v,0);i.uno(o[0],0,o[2],this.dir(r.dir),r.fase,r.corsa,0,4,.33),this.addetti.forEach((h,u)=>i.uno(h.c[0],0,h.c[1],h.c[2],0,0,0,h[3]||5,(u*.37+.11)%1)),i.fine();let l=e.palla,a=n(l.u,l.v,0);this.pallone.position.set(this.S.x+a[0],this.zone.y+.02+l.h,this.S.z+a[2]),this.macchia.position.set(this.S.x+a[0],this.zone.y-.09,this.S.z+a[2])}schermo(t){let e=this.tela.image,i=e.getContext("2d"),n=384,s=224,r=t.corto,o=r?t.t-t.tGiro:t.t,l=(m,g,x,v,_,y,S="left",b=700)=>{i.font=ie(b,v),i.fillStyle=y,i.textAlign=S,i.textBaseline="middle",i.fillText(_,m,g,x)};i.fillStyle="#07131f",i.fillRect(0,0,n,s),i.fillStyle="#0b57a4",i.fillRect(0,0,n,52);let a=this.quando,h=this.segna&&a-this.segna<7e3;if(this.partita&&(h||Math.floor(a/6e3)%2)?l(n/2,28,n-20,36,`${this.nomi} ${this.partita.gol[0]} \u2013 ${this.partita.gol[1]} OSPITI`,"#ffd21a","center"):(l(16,28,230,40,this.N||"PALMRIDE","#ffffff"),r&&l(n-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right")),h){l(n/2,134,n-40,this.nostro?150:90,this.nostro?"GOL!":"Gol ospiti",Math.floor(a/900)%2?"#ffffff":"#ffd21a","center"),this.tela.needsUpdate=!0;return}l(n/2,104,n-30,96,Sh(o),"#ffffff","center");let f=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,d=[[ea(t.bike.v*3.6,1),"km/h"],t.kind?[ea(t.watts),"W"]:null,f!==null?[ea(f),"rpm"]:null,t.tBest?[Sh(t.tBest),"migliore"]:t.hr?[ea(t.hr),"bpm"]:null].filter(Boolean),p=n/d.length;d.forEach(([m,g],x)=>{l(p*(x+.5),172,p-8,44,m,x===1?"#ffd21a":"#dfe7ee","center"),l(p*(x+.5),205,p-8,22,g,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){this.gente.dispose(),this.fumo.dispose();for(let t of[this.fermo,this.led,this.schermi,this.pallone,this.macchia])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},bh=(c,t,e)=>{let i=new Set;return t.zone.filter(n=>ll[n.key]&&!i.has(n.key)&&i.add(n.key)).map(n=>new Ps(c,t,n,e))};var Ls=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(n,s,r)=>{let o=new n(this.cap*r);return o.set(s),o};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,n,s,r,o,l=0,a=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=n*127,this.N[d+1]=s*127,this.N[d+2]=r*127,this.C[d]=o[0],this.C[d+1]=o[1],this.C[d+2]=o[2],this.C[d+3]=l,this.U[p]=a,this.U[p+1]=h,u}t(t,e,i){let n=this.ni;this.I[n]=t,this.I[n+1]=e,this.I[n+2]=i,this.ni=n+3}quad(t,e,i,n,s,r,o=0,l=null){this.room(4,6);let a=this.nv,h=l||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],s[0],s[1],s[2],r,o,h[0],h[1]),this.v(e[0],e[1],e[2],s[0],s[1],s[2],r,o,h[2],h[3]),this.v(i[0],i[1],i[2],s[0],s[1],s[2],r,o,h[4],h[5]),this.v(n[0],n[1],n[2],s[0],s[1],s[2],r,o,h[6],h[7]),this.t(a,a+1,a+2),this.t(a,a+2,a+3)}tri(t,e,i,n,s=0,r=!0,o=null){this.room(3,3);let l=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),a=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(l,a,h)||1;l/=u,a/=u,h/=u,(o?l*(t[0]-o[0])+a*(t[1]-o[1])+h*(t[2]-o[2])<0:r&&a<0)&&(l=-l,a=-a,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],l,a,h,n,s),this.v(e[0],e[1],e[2],l,a,h,n,s),this.v(i[0],i[1],i[2],l,a,h,n,s),this.t(d,d+1,d+2)}box(t,e,i,n,s,r,o,l,a,h=a){let u=-s,f=n,d=(m,g,x)=>[t+n*m*o+u*g*r,e+x*l,i+s*m*o+f*g*r],p=(m,g,x)=>this.quad(d(m[0],m[1],0),d(g[0],g[1],0),d(g[0],g[1],1),d(m[0],m[1],1),x,a);p([1,1],[1,-1],[n,0,s]),p([-1,-1],[-1,1],[-n,0,-s]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},d0=21;function Wt(c){let t=[],e=[];for(let[i,n]of c){let s=t.length;t.push(...i);for(let r of n)e.push(s+r[0],s+r[1],s+r[2])}return{V:t,I:e}}var Se=(()=>{let c=(1+Math.sqrt(5))/2,t=Math.hypot(1,c);return{v:[[-1,c,0],[1,c,0],[-1,-c,0],[1,-c,0],[0,-1,c],[0,1,c],[0,-1,-c],[0,1,-c],[c,0,-1],[c,0,1],[-c,0,-1],[-c,0,1]].map(n=>n.map(s=>s/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),Eh=(()=>{let c=Se.v.map(n=>[...n]),t=new Map,e=[],i=(n,s)=>{let r=n<s?n*99+s:s*99+n,o=t.get(r);if(o===void 0){let l=[0,1,2].map(h=>(c[n][h]+c[s][h])/2),a=Math.hypot(...l);o=c.length,c.push(l.map(h=>h/a)),t.set(r,o)}return o};for(let[n,s,r]of Se.f){let o=i(n,s),l=i(s,r),a=i(r,n);e.push([n,o,a],[o,s,l],[a,l,r],[o,l,a])}return{v:c,f:e}})(),en={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function Kt(c,t,e,i,n,s,r,o=0,l=1){return[c.v.map((h,u)=>{let f=1+o*Math.sin(u*12.9898+l*78.233);return[t+h[0]*n*f,e+h[1]*s*f,i+h[2]*r*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),c===en?0:2]}),c.f]}function Hn(c,t,e,i,n=1){let s=[],r=[];for(let o=0;o<i;o++){let l=o/i*2*Math.PI;s.push([Math.cos(l)*e,c,Math.sin(l)*e,Math.cos(l)*.85,.5,Math.sin(l)*.85,.66*n,2])}s.push([0,t,0,0,1,0,1.12*n,2]);for(let o=0;o<i;o++)r.push([o,i,(o+1)%i]);return[s,r]}function Ui(c,t,e){let i=[],n=[];for(let s=0;s<2;s++)for(let r=0;r<e;r++){let o=r/e*2*Math.PI;i.push([Math.cos(o)*t,s?c:-.04,Math.sin(o)*t,Math.cos(o),0,Math.sin(o),s?.8:1,1])}for(let s=0;s<e;s++){let r=(s+1)%e;n.push([s,s+e,r],[r,s+e,r+e])}return[i,n]}function Ah(c,t){let e=[],i=[],n=c.reduce((s,r)=>s+r[1],0)/c.length;return c.forEach(([s,r,o,l,a=.86],h)=>{let[u,f]=Kt(Se,s,r,o,l,l*a,l,.17,t+h*3.7),d=e.length;for(let p of u){let m=[p[0],(p[1]-n)*.9,p[2]],g=Math.hypot(...m)||1,x=[0,1,2].map(_=>p[3+_]*.45+m[_]/g*.75),v=Math.hypot(...x)||1;e.push([p[0],p[1],p[2],x[0]/v,x[1]/v,x[2]/v,.66+.42*Math.max(0,Math.min(1,(p[1]-n+.22)/.44)),2])}for(let p of f)i.push(p.map(m=>m+d))}),[e,i]}function Th(c,t=[[-.04,.0235],[.05,.019],[.42,.015],[.72,.0055]]){let e=[],i=[];return t.forEach(([n,s],r)=>{for(let o=0;o<c;o++){let l=o/c*2*Math.PI;if(e.push([Math.cos(l)*s,n,Math.sin(l)*s,Math.cos(l),.05,Math.sin(l),r>1?.78:1,1]),r){let a=(r-1)*c+o,h=(r-1)*c+(o+1)%c;i.push([a,a+c,h],[h,a+c,h+c])}}}),[e,i]}function p0(c,t,e,i,n){let s=[],r=[];for(let o=0;o<c;o++){let l=n+o/c*2*Math.PI,a=Math.cos(l),h=Math.sin(l),u=s.length;for(let[f,d,p]of[[0,t,.011],[i,e,.006]])for(let m=0;m<3;m++){let g=m/3*2*Math.PI;s.push([a*f+Math.cos(g)*p,d,h*f+Math.sin(g)*p,Math.cos(g),.1,Math.sin(g),.72,1])}for(let f=0;f<3;f++){let d=u+f,p=u+(f+1)%3;r.push([d,d+3,p],[p,d+3,p+3])}}return[s,r]}function wh(){let c=[],t=[];for(let s=0;s<=4;s++)for(let r=0;r<5;r++){let o=r/5*2*Math.PI,l=s/4*.82,a=.028-.01*s/4,h=.05*(s/4)**2;c.push([h+Math.cos(o)*a,l-(s?0:.03),Math.sin(o)*a,Math.cos(o),0,Math.sin(o),s%2?.9:1.05,1])}for(let s=0;s<4;s++)for(let r=0;r<5;r++){let o=s*5+r,l=s*5+(r+1)%5;t.push([o,o+5,l],[l,o+5,l+5])}let n=11;for(let s=0;s<n;s++){let r=s/n*2*Math.PI+.2,o=Math.cos(r),l=Math.sin(r),a=s%2?.1:.17,h=c.length,u=.045;[[0,.82,.3],[.16,.82+a,1],[.3,.82+a*.55,.85],[.41,.82-.1+a*.3,.06]].forEach(([f,d,p])=>{for(let m of[-1,1])c.push([.05+o*f-l*u*p*m,d-.012,l*f+o*u*p*m,.3*o,.95,.3*l,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[c,t]}var Rh={latifoglia:[Wt([Ui(.44,.021,5),Kt(Eh,0,.62,0,.3,.26,.3,.11,1),Kt(Se,.14,.77,.08,.2,.19,.2,.1,2),Kt(Se,-.15,.74,-.07,.19,.17,.19,.1,5)]),Wt([Ui(.42,.025,3),Kt(Se,0,.66,0,.31,.34,.31,.12,3)]),Wt([Kt(en,0,.56,0,.33,.44,.33)])],conifera:[Wt([Ui(.2,.028,4),Hn(.12,.6,.215,7,.92),Hn(.36,.82,.165,7),Hn(.6,1,.115,6,1.06)]),Wt([Ui(.18,.03,3),Hn(.12,.72,.21,6,.95),Hn(.48,1,.14,5,1.05)]),Wt([Hn(.04,1,.2,5)])],cipresso:[Wt([Ui(.1,.02,4),Kt(Se,0,.54,0,.088,.46,.088,.05,4)]),Wt([Kt(Se,0,.52,0,.088,.48,.088)]),Wt([Kt(en,0,.5,0,.1,.5,.1)])],pino:[Wt([Ui(.72,.024,5),Kt(Se,0,.84,0,.34,.13,.34,.12,5),Kt(Se,.06,.92,-.05,.2,.09,.2,.1,6)]),Wt([Ui(.72,.028,3),Kt(Se,0,.86,0,.34,.14,.34,.1,5)]),Wt([Kt(en,0,.84,0,.36,.18,.36)])],cespuglio:[Wt([Kt(Se,0,.35,0,.55,.55,.55,.14,7)]),Wt([Kt(en,0,.35,0,.6,.6,.6)]),Wt([Kt(en,0,.35,0,.6,.6,.6)])],viale:[Wt([Ui(.42,.016,5),Kt(Eh,0,.665,0,.215,.285,.215,.13,3),Kt(Se,.09,.8,.06,.15,.165,.15,.12,2),Kt(Se,-.1,.6,-.08,.14,.135,.14,.12,6)])],platano:[Wt([Th(6),p0(3,.4,.62,.15,.6),Ah([[0,.79,0,.165],[.155,.68,.05,.145],[-.145,.7,.085,.15],[.03,.66,-.165,.145],[-.05,.59,.185,.125],[.185,.555,-.115,.12],[-.195,.56,-.085,.125],[.085,.89,.06,.115],[-.075,.87,-.075,.12]],3)]),Wt([Th(3,[[-.04,.0235],[.44,.0165],[.74,.0055]]),Ah([[0,.8,.02,.19],[.13,.65,.09,.19],[-.14,.64,-.02,.195],[.05,.66,-.15,.17]],5)])],palma:[Wt([wh()]),Wt([wh()]),Wt([Kt(en,0,.86,0,.3,.12,.3)])]};function Ch(c,t,e,i,n,s,r,o,l,a){let h=t.V.length,u=Math.cos(o),f=Math.sin(o),d=c.nv,p=s*r,m=[0,0,0];c.room(h,t.I.length);for(let g=0;g<h;g++){let x=t.V[g],v=x[7]===2,_=v?x[6]*1.27:x[6],y=x[7]===1?a:l;m[0]=Math.min(255,y[0]*_),m[1]=Math.min(255,y[1]*_),m[2]=Math.min(255,y[2]*_),c.v(e+(x[0]*u-x[2]*f)*p,i+x[1]*s,n+(x[0]*f+x[2]*u)*p,x[3]*u-x[5]*f,x[4],x[3]*f+x[5]*u,m,v?d0:0)}for(let g=0;g<t.I.length;g+=3)c.t(d+t.I[g],d+t.I[g+1],d+t.I[g+2])}function m0(c=!1){let t=[],e=[],i=[],n=[],s=(a,h,u,f,d)=>{let p=[0,1,2].map(_=>u[_]-a[_]),m=[0,1,2].map(_=>f[_]-h[_]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=Math.hypot(...g)||1,v=t.length/3;for(let _ of[a,h,u,f])t.push(..._),e.push(g[0]/x,g[1]/x,g[2]/x),i.push(d);n.push(v,v+1,v+2,v,v+2,v+3)},r=(a,h,u,f,d,p=3)=>{let m=(v,[_,y,S,b])=>[[_,y,v],[S,y,v],[S,b,v],[_,b,v]],g=m(a,h),x=m(u,f);s(g[1],x[1],x[2],g[2],d),s(x[0],g[0],g[3],x[3],d),s(g[3],g[2],x[2],x[3],d),s(x[0],x[1],g[1],g[0],d),p&1&&s(g[0],g[1],g[2],g[3],d),p&2&&s(x[1],x[0],x[3],x[2],d)},o=a=>{a(1),a(-1)},l=(a,h,u)=>a>0?[h,u]:[-u,-h];if(c){let a=(h,u,f,d,p=.05)=>r(u,[-f,p,f,d],h,[-f,p,f,d],0);a(-2.3,.6,.55,.62),a(.6,2.7,.16,.45),a(-1.3,.2,.18,.95,.6),a(2.25,2.8,.97,.16),a(-2.85,-2.35,.52,.98,.78),o(h=>{for(let[u,f,d]of[[1.7,.64,.96],[-1.92,.56,.98]]){let[p,m]=l(h,f,d);r(u+.33,[p,.02,m,.55],u-.33,[p,.02,m,.55],0),r(u+.16,[p,.55,m,.71],u-.16,[p,.55,m,.71],0)}})}else{r(1.05,[-.42,.05,.42,.09],-2.25,[-.74,.05,.74,.09],0),r(2.62,[-.1,.17,.1,.26],1.25,[-.19,.15,.19,.5],1,1),r(1.25,[-.19,.15,.19,.5],.35,[-.33,.1,.33,.61],1,0),r(.35,[-.33,.1,.33,.61],-.55,[-.37,.1,.37,.67],1,0),s([-.21,.622,.34],[.21,.622,.34],[.24,.678,-.42],[-.24,.678,-.42],0),r(2.1,[-.075,.352,.075,.4],1,[-.1,.53,.1,.565],2,0),o(a=>{let[h,u]=l(a,.33,.72),[f,d]=l(a,.33,.76),[p,m]=l(a,.16,.4);r(.22,[h,.17,u,.52],-.75,[f,.1,d,.5],1,1),r(-.75,[f,.1,d,.5],-1.95,[p,.1,m,.3],2,2);let[g,x]=l(a,.38,.69);s([g,.23,.226],[x,.23,.226],[x,.48,.226],[g,.48,.226],0)}),r(-.45,[-.13,.6,.13,.98],-1.3,[-.15,.4,.15,.82],1,1),r(-1.3,[-.15,.4,.15,.82],-2.35,[-.06,.28,.06,.46],1,2),s([-.09,.74,-.444],[.09,.74,-.444],[.09,.95,-.444],[-.09,.95,-.444],0),r(.46,[-.022,.6,.022,.66],.2,[-.022,.83,.022,.89],0,0),o(a=>{let[h,u]=l(a,0,.17),[f,d]=l(a,.2,.25),[p,m]=l(a,.27,.32);r(.23,[h,.835,u,.885],.02,[f,.835,d,.885],0,0),r(.02,[f,.835,d,.885],-.5,[p,.74,m,.79],0,0)});{let h=t.length/3,u=7,f=4;for(let d=0;d<=f;d++)for(let p=0;p<u;p++){let m=Math.PI*d/f,g=p/u*6.2832,x=[Math.sin(m)*Math.cos(g),Math.cos(m),Math.sin(m)*Math.sin(g)];t.push(x[0]*.135,.785+x[1]*.135,-.17+x[2]*.135*1.1),e.push(...x),i.push(d===2?0:6)}for(let d=0;d<f;d++)for(let p=0;p<u;p++){let m=h+d*u+p,g=h+d*u+(p+1)%u;n.push(m,g,m+u,g,g+u,m+u)}}r(2.8,[-.97,.07,.97,.095],2.42,[-.97,.1,.97,.125],2),o(a=>{let[h,u]=l(a,.14,.95);r(2.52,[h,.15,u,.17],2.22,[h,.23,u,.25],1);let[f,d]=l(a,.95,.975);r(2.8,[f,.06,d,.2],2.12,[f,.06,d,.32],1)}),r(-2.36,[-.5,.8,.5,.825],-2.66,[-.5,.84,.5,.865],2),r(-2.62,[-.5,.9,.5,.92],-2.84,[-.5,.98,.5,1],1),o(a=>{let[h,u]=l(a,.5,.525);r(-2.26,[h,.46,u,.98],-2.88,[h,.4,u,1.02],1)}),r(-2.2,[-.02,.35,.02,.82],-2.5,[-.02,.35,.02,.84],0,0),r(-2.3,[-.1,.24,.1,.36],-2.62,[-.07,.26,.07,.34],0),s([.045,.265,-2.63],[-.045,.265,-2.63],[-.045,.335,-2.63],[.045,.335,-2.63],5);for(let[a,h,u]of[[1.7,.8,.155],[-1.92,.77,.205]])o(f=>{let m=f*(h-u),g=f*(h+u),x=(S,b)=>[Math.sin(S/9*6.2832)*b,Math.cos(S/9*6.2832)*b],v=(S,b,I)=>{let[O,B]=x(b,I);return[S,.36+B,a+O]};for(let S=0;S<9;S++){let b=(I,O,B,Y,X)=>f<0?s(I,O,B,Y,X):s(Y,B,O,I,X);b(v(m,S,.36),v(g,S,.36),v(g,S+1,.36),v(m,S+1,.36),3),b(v(g,S,.36),v(g,S,.27),v(g,S+1,.27),v(g,S+1,.36),3),b(v(g+f*.002,S,.3),v(g+f*.002,S,.275),v(g+f*.002,S+1,.275),v(g+f*.002,S+1,.3),7),b(v(g,S,.27),v(g-f*.05,S,0),v(g-f*.05,S+1,0),v(g,S+1,.27),4),S%2===0&&S<8&&b([m,.36,a],v(m,S,.36),v(m,S+1,.36),v(m,S+2,.36),0)}let _=a>0?.24:.22,y=(S,b,I)=>{let[O,B]=l(f,_,_+.03),[Y,X]=l(f,h-u-.02,h-u+.02),w=[[O,S,b+.03],[O,S,b-.03],[Y,I,a-.025],[X,I,a+.025]];s(...w,0),s(w[3],w[2],w[1],w[0],0)};y(.42,a-.28,.46),y(.42,a+.28,.46),y(.2,a-.24,.24),y(.2,a+.24,.24)})}return{P:Float32Array.from(t),N:Int8Array.from(e.length/3*4?Array.from({length:e.length/3*4},(a,h)=>h%4===3?0:e[(h>>2)*3+h%4]*127):[]),S:Uint8Array.from(i),I:Uint16Array.from(n)}}var Ih="in vec4 aS; in vec4 iA, iB; void posa(inout vec3 p, inout vec3 n){ float s=sin(iB.x), c=cos(iB.x); p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }",g0=`${Ih} ${_t.lightDecl} ${_t.fogDecl} uniform vec3 uC[15]; out vec3 vN, vV; flat out vec3 vC; flat out float vG;
void main(){ int t=int(aS.x+.5), k=int(iB.y+.5); vec3 p=position, n=normal; posa(p,n); vG=t==1||t==2||t==6?1.:t==4?.6:t==5?-1.:.18; vC=t==1?uC[k*3]:t==2?uC[k*3+1]:t==6?uC[k*3+2]:t==3?vec3(.085,.085,.09):t==4?vec3(.30,.31,.33):t==5?vec3(1.,.10,.06)*(.35+.65*iB.z):t==7?vec3(.93,.80,.18):vec3(.10,.105,.115);
 vec4 mv=modelViewMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,x0=`precision highp float; in vec3 vN, vV; flat in vec3 vC; flat in float vG; in mediump vec4 vFog; ${_t.lightDecl} out vec4 o;
void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vG>=0.){ float f=1.-max(dot(n,v),0.); vec3 h=normalize(v+uSun); c=c*light(n)+uSunCol*vG*.9*pow(max(dot(n,h),0.),42.)+uSky*vG*(.10+.55*f*f*f); } o=vec4(c*vFog.a+vFog.rgb,1.); }`,ze=[["SCUDERIA DELLA MOLE","#c8171e","#f4f4f2","#ffd21a"],["PO CORSE","#1d3f8f","#e8332a","#f4f4f2"],["DORA RACING","#f07f13","#1c6fb8","#17181b"],["MONVISO GP","#0f7f6e","#d6e24a","#f4f4f2"],["STURA MOTORI","#c9ced3","#12a5a0","#e8332a"]],v0=c=>new C(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255)),Zo=null;function Jo(c){let t=c.n-1,e=c.ds,i=new Float32Array(t);for(let n=0;n<t;n++){let s=0;for(let o=-3;o<=3;o++)s+=Math.abs(c.K[(n+o+t)%t])/7;let r=1/Math.max(s,1e-4);i[n]=Math.min(78,Math.sqrt(r*Math.min(38,16+r*.16)))}for(let n=0;n<2;n++){for(let s=2*t;s>0;s--){let r=s%t,o=(r+1)%t;i[r]=Math.min(i[r],Math.sqrt(i[o]*i[o]+52*e))}for(let s=0;s<2*t;s++){let r=s%t,o=(r+1)%t;i[o]=Math.min(i[o],Math.sqrt(i[r]*i[r]+2*Ph(i[r])*e))}}return i}var Ph=c=>Math.max(1.2,13.5-c*.155),_0=-1.95,Vn=class{constructor(t,e,i=5,n=[]){this.route=e,this.V=Jo(e),this.ferme=n,this.auto=Array.from({length:i},(r,o)=>({S:-16*(o+1)-2.9,v:0,lat:-2.35,via:.25+o*.28,tinta:ze[o%ze.length][1]})),this.via=0,this.partite=!1,this.arrivo=1e9,this.p={};let s=At(e,0);Zo||=[!1,!0].map(r=>{let o=m0(r),l=new Uint8Array(o.S.length*4);return o.S.forEach((a,h)=>{l[h*4]=a}),{attributi:[["position",o.P,3],["normal",o.N,4,!0],["aS",l,4]],indici:o.I}}),this.copie=new On(t,i+n.length,{...Zo[0],materiale:new Lt({glslVersion:Ft,vertexShader:g0,fragmentShader:x0,uniforms:{...t.light,uC:{value:ze.flatMap(r=>r.slice(1).map(v0))}}})},{...Zo[1],materiale:Bn(t,Ih+zn,1.2)},{x:s.x,y:s.y,z:s.z},{raggio:520,vicino:110}),this.gruppo=this.copie.gruppo}posa(t,e,i,n,s,r=!0){let o=this.route.length,l=At(this.route,(e%o+o)%o,this.p),a=this.copie.o;this.copie.metti(l.x-l.tz*i-a.x,l.y-a.y,l.z+l.tx*i-a.z,Math.atan2(l.tx,l.tz)+n,Math.atan(l.grade),t%ze.length,s,0,r)}aggiorna(t,e,i,n,s){e&&(this.partite=!0);let r=this.route.length,o=this.V.length,l=[];this.partite&&(this.via+=t),this.arrivo=1e9,this.copie.inizia(),this.auto.forEach((a,h)=>{if(this.via>a.via){let f=Math.floor((a.S%r+r)%r/this.route.ds)%o,d=this.V[f],p=h?this.auto[h-1]:null;if(p){let m=p.S-a.S-5.5;m<7+a.v*.3&&(d=Math.min(d,Math.max(0,p.v-(7+a.v*.3-m)*.9)))}a.v+=Math.max(-30*t,Math.min(Ph(a.v)*t,d-a.v)),a.S+=a.v*t,a.lat+=(_0-a.lat)*Math.min(1,t*.8)}this.posa(h,a.S,a.lat,0,a.v<2||Math.floor(s/120)%2?1:0);let u=((a.S-i)%r+r)%r;u>r/2&&(u-=r),l.push({g:u,v:a.v}),u<0&&a.v>n+4&&(this.arrivo=Math.min(this.arrivo,-u/(a.v-n)))});for(let[a,h,u,f]of this.ferme)this.posa(f,a,h,u,.2,!1);return this.copie.fine(),l.sort((a,h)=>Math.abs(a.g)-Math.abs(h.g)).slice(0,2)}dispose(){this.copie.dispose()}};var Ko=[1,1,1],Nh=c=>[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)),Ns=c=>c.map(t=>t/255),Lh=(c,t)=>c.map(e=>e*t),nn=c=>c.map(t=>-t),ke=[0,1,0],na=[0,-1,0],jo=(c,t,e,i)=>{let n=[0,1,2].map(l=>e[l]-c[l]),s=[0,1,2].map(l=>i[l]-t[l]),r=[n[1]*s[2]-n[2]*s[1],n[2]*s[0]-n[0]*s[2],n[0]*s[1]-n[1]*s[0]],o=Math.hypot(...r)||1;return r.map(l=>l/o)};function fi(c,t,e,i,n,s,r,o=0,l=void 0){let a=jo(t,e,i,n),h=a[0]*s[0]+a[1]*s[1]+a[2]*s[2]>=0,u=h?a:nn(a);c instanceof Nt?c.quad(...h?[t,e,i,n]:[e,t,n,i],u,r,o,l):c.quad(...h?[t,e,i,n]:[e,t,n,i],u,r,o,l||null)}var sa=[...ze.map(([,c,t])=>{let e="#"+Nh(c).map(i=>Math.round(i*.82).toString(16).padStart(2,"0")).join("");return[c,t,e,e,4]}),["#ff6a13","#eef3f3","#ff6a13","#ff6a13",6]];function Dh(c,t,e,i,n,s,r,o,l,a,h,u,f){let[d,p,m]=n.box,g=Math.round((p-d)/8),x=(p-d)/g,v=9.6,_=16,y=17,S=3.45,b=4.5,I=7.5;for(let O=0;O<g;O++){let B=d+O*x,Y=B+x;if(B<s||B>=r)continue;let X=Math.floor(O/4)%ze.length,[,w,A]=ze[X].map((P,q)=>q?Nh(P):P),E=l(B,-m),M=nn(E),R=(P,q,z)=>{let J=B+P*x;return o(J,m*(a(J)+q),z)},V=R(0,0,0),N=R(1,0,0),k=Math.hypot(N[0]-V[0],N[2]-V[2])||1,D=[(N[0]-V[0])/k,0,(N[2]-V[2])/k],L=(P,q,z,J,H,Q,G,lt,at,pt)=>fi(P,R(z,q,H),R(J,q,H),R(J,q,Q),R(z,q,Q),G,lt,at,pt),U=(P,q,z,J,H,Q,G,lt,at,pt)=>fi(P,R(J,q,Q),R(H,q,Q),R(H,z,Q),R(J,z,Q),G,lt,at,pt),W=(P,q,z,J,H,Q,G,lt)=>fi(P,R(q,z,H),R(q,J,H),R(q,J,Q),R(q,z,Q),G,lt),Z=(P,q,z,J,H,Q,G,lt,at=lt)=>{L(P,J,q,z,Q,G,E,lt),L(P,H,q,z,Q,G,M,lt),W(P,q,J,H,Q,G,nn(D),lt),W(P,z,J,H,Q,G,D,lt),U(P,J,H,q,z,G,ke,at)};if(U(c,.72,2.6,0,1,.13,ke,[206,208,210],13,[0,0,2,0,2,.5,0,.5]),L(c,2.6,0,1,-.3,.13,M,[168,170,173]),U(c,2.6,v-1.4,0,1,.03,ke,[128,131,137],13,[0,0,1,0,1,.7,0,.7]),U(c,v-1.4,v+.4,0,1,.04,ke,[198,200,202],13,[0,0,2,0,2,.5,0,.5]),U(i,5.55,5.67,0,1,.045,ke,[.95,.95,.94]),O%2===0){for(let P of[.12,1.86])U(i,5.9,v-1.45,P,P+.02,.045,ke,Ns(w));U(i,v-1.55,v-1.45,.12,1.88,.055,ke,Ns(w))}if(O%4===1){Z(c,.04,.8,1.15,1.55,.13,1.06,Lh(w,.9),[70,74,80]);for(let P=0;P<5;P++)L(e,1.4,.08+P*.14,.19+P*.14,1.1,1.5,M,[[.32,.62,.86],[.2,.72,.52],[.86,.7,.24]][P%3]);L(c,1.38,.06,.78,1.08,1.52,E,[44,47,52]),U(c,.95,2.45,.02,.82,2.55,ke,w),U(c,.95,2.45,.02,.82,2.43,na,[206,209,212]),L(c,.95,.02,.82,2.43,2.6,E,A),L(c,2.45,.02,.82,2.43,2.6,M,A),W(c,.02,.95,2.45,2.43,2.6,nn(D),w),W(c,.82,.95,2.45,2.43,2.6,D,w);for(let P of[.04,.42,.79])L(c,1.6,P,P+.012,.13,2.45,E,[176,181,186]),L(c,1.6,P,P+.012,.13,2.45,M,[176,181,186]),W(c,P,1.55,1.65,.13,2.45,nn(D),[176,181,186])}for(let[P,q]of[[0,.075],[.925,1]])L(c,v,P,q,0,S,E,[236,238,240]);let $=Lh(Ns(w),.75).map(P=>P+.12),F=[.84,.85,.87];U(e,v,_,.075,.925,.05,ke,[.6,.62,.65]),L(e,_,.075,.925,0,2.05,E,$),L(e,_,.075,.925,2.05,2.35,E,Ns(A)),L(e,_,.075,.925,2.35,S,E,F),W(e,.075,v,_,0,S,D,F),W(e,.925,v,_,0,S,nn(D),F),U(e,v,_,.075,.925,S,na,[.62,.64,.67]);for(let P of[10.6,13.4])U(e,P,P+.35,.18,.82,S-.02,na,[1.6,1.6,1.55]);if(O%2===0&&L(e,v-.04,.02,1.98,S,b,E,Ko,1,h(u.squadra(X))),O%4!==1)for(let[P,q]of[[.16,10.5],[.25,10.5],...O%4===3?[[.2,11.25],[.82,10.6]]:[]]){let z=R(P,q,0),J=1.34;e.tubo([{p:[z[0],z[1]+.05,z[2]],a:.35},{p:[z[0],z[1]+J,z[2]],a:.35}],[.085,.085,.09],8),e.tubo([{p:[z[0],z[1]+J,z[2]],a:.35},{p:[z[0],z[1]+J+.005,z[2]],a:.05}],[.16,.16,.17],8),e.tubo([{p:[z[0],z[1]+.63,z[2]],a:.355},{p:[z[0],z[1]+.7,z[2]],a:.355}],Ns(A),8)}O%4===2&&Z(c,.45,.8,11.2,11.9,.05,1.05,w,[58,62,68]),L(c,v-.05,0,1,b,b+.56,E,[176,203,217]),L(c,v-.07,0,1,b+.56,b+.63,E,[248,249,250]),U(c,v-.05,11.6,0,1,b,ke,[206,208,210]);for(let[P,q,z]of[[v+.12,O*7+3,.02],[v+.95,O*11+5,.34]]){let J=Math.abs(Math.sin(q*12.9898)*43758.5453)%1,H=Math.floor(J*20)/20,Q=Math.floor(J*8),G=Q/8+.002,lt=(Q+1)/8-.002,at=[R(0,P,b+z),R(1,P,b+z),R(1,P,b+z+1.25),R(0,P,b+z+1.25)],pt=[E[0]*.88,.47,E[2]*.88],bt=Math.round(254*(B/f)),Tt=jo(...at),yt=Tt[0]*E[0]+Tt[2]*E[2]>=0,Rt=[H,lt,H+x/10,lt,H+x/10,G,H,G];yt?t.quad(...at,pt,[236,236,236],bt,Rt):t.quad(at[1],at[0],at[3],at[2],pt,[236,236,236],bt,Rt)}{let P=[R(0,11.6,b),R(1,11.6,b),R(1,11.6,I),R(0,11.6,I)],q=jo(...P),z=q[0]*E[0]+q[2]*E[2]>=0;c.quad(...z?P:[P[1],P[0],P[3],P[2]],E,[226,234,240],4,[0,0,2,0,2,1,0,1])}U(c,v-.9,11.6,0,1,I,na,[220,224,228]),L(c,v-.9,0,1,I,I+.45,E,[246,247,248]),L(c,v-.92,0,1,I+.1,I+.2,E,w),U(c,v-.9,y,0,1,I+.45,ke,[222,226,229]),L(c,y,0,1,-3,I+.45,M,[204,209,214]),L(c,y+.02,0,1,3.2,3.5,M,w),O%2===0&&L(e,y+.06,.08,.92,.2,2.35,M,Ko,1,h(u.pannello((O>>1)%4)));for(let[P,q,z,J]of[[O===0,0,nn(D),-.008],[O===g-1,1,D,1.008]])P&&(W(c,q,v-.05,y,-3,I+.45,z,[224,228,232]),W(c,J,v-.05,y,I+.1,I+.2,z,w),fi(e,R(J,v+.4,2.6),R(J,y-.4,2.6),R(J,y-.4,4.75),R(J,v+.4,4.75),z,Ko,1,h(u.pannello(0))))}}function Qo(c){let[t,e]=c.box,i=Math.round((e-t)/8),n=(e-t)/i,s=[],r=[];for(let o=0;o<i;o+=4){let l=o/4%ze.length,a=h=>t+(o+h)*n;r.push([a(1.5),12.9,l]),s.push([a(1.22),1.98,0,l],[a(1.48),2.05,0,l],[a(1.66),1.95,0,l],[a(.55),8.9,0,l],[a(1.24),10.6,2,l],[a(1.78),10.9,1,l],[a(2.4),8.7,2,l],[a(2.62),9,1,l])}return{G:s,F:r}}var Wn=class{constructor(){this.p=[],this.u=[],this.i=[]}quad(t,e,i,n,s,r,o,l){let a=this.p.length/3;this.p.push(...t,...e,...i,...n),this.u.push(s,o,r,o,r,l,s,l),this.i.push(a,a+1,a+2,a,a+2,a+3)}mesh(t){let e=new kt;e.setAttribute("position",new ee(this.p,3)),e.setAttribute("uv",new ee(this.u,2)),e.setIndex(this.i);let i=new Ut(e,t);return i.renderOrder=7,i}};function ra(c){let t=Zt(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.62)";for(let i=0;i<4;i++)e.fillRect(i*16+7,0,1.6,64),e.fillRect(0,i*16+7,64,1.6);e.fillStyle="rgba(255,255,255,.95)",e.fillRect(0,38,64,3)},4);return t.wrapS=t.wrapT=Xi,new Lt({glslVersion:Ft,side:Gt,transparent:!0,depthWrite:!1,uniforms:{...c,uMap:{value:t}},vertexShader:`${_t.lightDecl} ${_t.fogDecl} out highp vec2 vU; out vec3 vC; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=vec3(.46,.49,.52)*light(vec3(0.,1.,0.))*vFog.a+vFog.rgb; gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in highp vec2 vU; in vec3 vC; uniform sampler2D uMap; out vec4 o; void main(){ o=vec4(vC,texture(uMap,vU).a); }"})}function Uh(c,t){let e=new Nt,i=[.95,.96,.97],n=[.8,.12,.16],s=[.1,.14,.19],r=[.35,.37,.4];e.palla([0,0,.1],[1,1.05,2.2],i,0,10,6),e.palla([0,.24,1],[.97,.84,1.6],s,0,10,6),e.tubo([{p:[0,.35,-1.2],a:.62},{p:[0,.62,-3.2],a:.3},{p:[0,.95,-6.2],a:.16}],i,7),e.box(-.05,.9,-6.8,.05,2.35,-5.9,n),e.box(-1,.84,-5.2,1,.92,-4.75,n),e.box(-.14,.9,-.2,.14,1.5,.2,r),e.palla([0,-.95,1.7],[.26,.26,.26],s,0,6,4);for(let h of[-1,1]){e.box(h*.95-.05,-1.55,-1.5,h*.95+.05,-1.45,2.1,r);for(let u of[-.7,1.1])e.box(h*.82-.04,-1.5,u-.04,h*.82+.04,-.6,u+.04,r)}let o=new Nt;for(let h=0;h<3;h++){let u=h*2.0944,f=Math.cos(u),d=Math.sin(u),p=(m,g)=>[f*m-d*g,0,d*m+f*g];o.quad(p(.2,.15),p(5.3,.15),p(5.3,-.15),p(.2,-.15),ke,[.2,.21,.23])}let l=e.mesh(c,t),a=o.mesh(c,t,{side:Gt});return a.position.y=1.52,l.add(a),{corpo:l,pale:a}}var Fh=[214,44,40],Oh=[246,247,248],y0=[214,219,224],be=[1,1,1],sn=c=>{let t=Math.sin(c*127.1+4.7)*43758.5453;return t-Math.floor(t)};var tl=c=>{let t=Math.hypot(...c)||1;return c.map(e=>e/t)},M0=16,S0=8;function le(c,t,e,i,n,s,r,o=0,l=null,a=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=n[0]-e[0],p=n[1]-e[1],m=n[2]-e[2],g=tl([u*m-f*p,f*d-h*m,h*p-u*d]);g[0]*s[0]+g[1]*s[1]+g[2]*s[2]>=0?c.quad(t,e,i,n,a||g,r,o,l):c.quad(n,i,e,t,a||g.map(x=>-x),r,o,l&&[l[6],l[7],l[4],l[5],l[2],l[3],l[0],l[1]])}var el=40,jt={nome:c=>[0,c*el,512,el],metri:c=>[520+c*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:c=>[520+c%2*250,250+Math.floor(c/2)*80,246,77],ponte:c=>[0,648+c*74,1024,72],arco:[0,946,1024,76],squadra:c=>[520,412+c*46,500,44],blu:[800,10,60,60]},di=([c,t,e,i],n=1.2)=>[(c+n)/1024,1-(t+i-n)/1024,(c+e-n)/1024,1-(t+n)/1024],b0=c=>Zt(1024,1024,t=>{let e=(o,l,a,h,u,f,d="center")=>{t.font=ie(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(o).width);t.save(),t.translate(l,a+u*.05),t.scale(p,1),t.fillText(o,0,0),t.restore()};c.curve.forEach(([,o],l)=>{let[a,h,u,f]=jt.nome(l);t.fillStyle="#ffffff",t.fillRect(a,h,u,f),t.fillStyle="#c8202a",t.fillRect(a,h,62,f),e(String(l+1),a+31,h+f/2,50,36,"#fff"),e(o.toUpperCase(),a+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((o,l)=>{let[a,h,u,f]=jt.metri(l);t.fillStyle="#fff",t.fillRect(a,h,u,f),t.fillStyle="#17181b",t.fillRect(a+6,h+6,u-12,f-12),e(o,a+u/2,h+f/2,u-22,96,"#fff")});{let[o,l,a,h]=jt.rosso;t.fillStyle="#d2222a",t.fillRect(o,l,a,h/2),t.fillStyle="#fff",t.fillRect(o,l+h/2,a,h/2)}{let[o,l,a,h]=jt.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(o+u*a/8,l+f*h/6,a/8+1,h/6+1)}ze.forEach(([o,l,a],h)=>{let[u,f,d,p]=jt.squadra(h);t.fillStyle=l,t.fillRect(u,f,d,p),t.fillStyle=a,t.fillRect(u,f+p-6,d,6),t.fillRect(u,f,26,p),t.fillRect(u+d-26,f,26,p),e(o,u+d/2,f+p/2-3,d-90,38,h===4?"#17181b":"#ffffff")});{let[o,l,a,h]=jt.blu;t.fillStyle="#1550c4",t.fillRect(o,l,a,h)}for(let o=0;o<4;o++)Ln(t,o,...jt.pannello(o)),Ln(t,o,...jt.ponte(o));let[i,n,s,r]=jt.arco;t.fillStyle="#c8202a",t.fillRect(i,n,s,r);for(let o=0;o<6;o++)for(let l=0;l<4;l++)for(let a of[0,1])t.fillStyle=(o+l)%2?"#111":"#fff",t.fillRect(a?s-114+o*19:o*19,n+l*19,19,19);e(`GRAN PREMIO DI ${c.nome.toUpperCase()}`,s/2,n+r/2,s-280,66,"#fff")},8);function E0(c){let t=Jo(c),e=t.length,i=c.ds,n=[];for(let s=0;s<e;s++)if(t[s]>t[(s+1)%e]+1e-4&&t[s]>=t[(s+e-1)%e]){let r=s;for(;r<e-1&&t[r+1]<t[r];)r++;if(t[s]-t[r]>22){let o=s*i+6,l=Math.min(r*i-4,o+90);n.push([o,l,-1.95],[o+14,l-8,-1.62])}s=r}return n}var aa=class{constructor(t,e,i,n=!0){let s=this.C=Bs[e.circuito],r=e.length,o=Math.round(r/280);this.w=t,this.route=e,this.N=tn(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=b0(s),t.renderer.initTexture(this.tex),this.filo=ra(t.light),this.frenate=E0(e);let l=this.zone(e);for(let a=0;a<o;a++)this.tratti.push(this.tratto(a*r/o,(a+1)*r/o,l));this.semaforo(),this.schermone(),this.personale(l),this.monta(n),this.eli=Uh(t.light,this.tex),t.scene.add(this.eli.corpo),this.prima=0}monta(t){this.auto?.dispose();let e=this.route,i=this.C.box[2],n=Qo(this.C).F.map(([s,r,o])=>[s,i*(At(e,s).width/2+r),i*Math.PI/2,o]);this.auto=new Vn(this.w,e,t?5:0,n)}personale(t){let e=this.route,i=this.C,n=At(e,0),s=this.persone=[],r=new Nt,o=(a,h,u,f,d,p,m)=>{let g=At(e,a),x=h*(g.width/2+u),v=[-g.tz*h,g.tx*h],_=d===2?[g.tx,g.tz]:d===1?v:[-v[0],-v[1]],y={x:g.x-g.tz*x-n.x,y:g.y+f-n.y,z:g.z+g.tx*x-n.z,dir:Math.atan2(_[0],_[1]),divisa:p,posto:m,seme:sn(s.length*3+1)};return s.push(y),[y,g,v]};for(let[a,h,u,f]of Qo(i).G)o(a,i.box[2],h,h<2.6?.13:.04,u,f,0);i.curve.forEach(([a])=>{let h=t.find(y=>a>y[0]-25&&a<y[1]+25),u=h?-h[2]:1,f=a-14;if(f>i.galleria[0]-10&&f<i.galleria[1]+10)return;let d=i.tribune.some(y=>y[2]===u&&f>y[0]-3&&f<y[1]+3),[p,m,g]=o(f,d?-u:u,1.45,-.13,0,ze.length,1),x=(y,S)=>[p.x-g[0]*.3+m.tx*y,p.y+S,p.z-g[1]*.3+m.tz*y],v=[-g[0],0,-g[1]],_=di(jt.blu,6);r.quad(x(-.02,1.2),x(.02,1.2),x(.02,2.95),x(-.02,2.95),v,[.85,.86,.88]);for(let y=0;y<4;y++)r.quad(x(-.02-y*.26,2.2),x(-.28-y*.26,2.2),x(-.28-y*.26,2.92),x(-.02-y*.26,2.92),v,be,6.4,_)}),this.gente=new Di(this.w,s.length,sa,{x:n.x,y:n.y,z:n.z},{raggio:125,vicino:40});let l=this.bandiere=r.mesh(this.w.light,this.tex,{lit:.5,side:Gt});l.position.set(n.x,n.y,n.z),l.visible=!1,this.w.scene.add(l),l.updateMatrixWorld(!0),l.matrixAutoUpdate=!1}zone(t){let e=[],i=.011764705882352941;for(let n=0;n<t.n-1;n++){let s=Math.abs(t.K[n])>i?Math.sign(t.K[n]):0,r=e[e.length-1];s&&(r&&r[2]===s&&n*t.ds-r[1]<7?r[1]=n*t.ds:e.push([n*t.ds,n*t.ds,s]))}return e.filter(n=>n[1]-n[0]>5)}tratto(t,e,i){let n=this.route,s=n.length,r=At(n,(t+e)/2),o=new Ls(6e3),l=new Ls(3e3),a=new Nt,h=new Nt,u=new Wn,f=this.C,d={},p=(w,A,E)=>(At(n,w,d),[d.x-d.tz*A-r.x,d.y+E-r.y,d.z+d.tx*A-r.z]),m=w=>At(n,w,d).width/2,g=(w,A)=>(At(n,w,d),[-d.tz*A,0,d.tx*A]),x=w=>w>=t-1e-6&&w<e-1e-6,v=(w,A)=>f.tribune.some(E=>E[2]===A&&w>E[0]-2&&w<E[1]+2),_=(w,A)=>f.box[2]===A&&w>f.box[0]-6&&w<f.box[1]+6,y=(w,A)=>!(w>f.galleria[0]-6&&w<f.galleria[1]+6)&&!_(w,A)&&(f.tribune.some(E=>E[2]===A&&w>E[0]-7&&w<E[1]+7)||i.some(E=>E[2]===-A&&w>E[0]-18&&w<E[1]+18)),S=3,b=Math.max(1,Math.round((e-t)/S)),I=(e-t)/b;for(let w=0;w<b;w++){let A=t+w*I,E=A+I,M=m(A)+.55,R=m(E)+.55,V=i.find(L=>A>L[0]-14&&A<L[1]+10),N=V?Math.floor(A/S)%2?Fh:Oh:y0;for(let L of[-1,1]){let U=p(A,L*M,0),W=p(E,L*R,0),Z=p(E,L*R,1.02),$=p(A,L*M,1.02),F=g(A,-L);if(le(o,U,W,Z,$,F,N,M0,[0,0,1,0,1,1,0,1]),v(A,L)||le(o,U,W,Z,$,F.map(P=>-P),[128,134,139]),y(A,L)){let H=A/.8,Q=E/.8,G=(pt,bt,Tt,yt)=>p(pt,L*(bt+Tt),yt),lt=(At(n,A,d),[-d.tx,0,-d.tz]),at=[146,152,158];u.quad(G(A,M,.09,1),G(E,R,.09,1),G(E,R,.09,3),G(A,M,.09,3),H,Q,1/.8,3/.8),u.quad(G(A,M,.09,3),G(E,R,.09,3),G(E,R,.09-.42,3.5),G(A,M,.09-.42,3.5),H,Q,3/.8,3/.8+.82),fi(o,G(A,M,.09,.9),G(A,M,.09+.08,.9),G(A,M,.09+.08,3),G(A,M,.09,3),lt,at),fi(o,G(A,M,.09,.9),G(A+.08,M,.09,.9),G(A+.08,M,.09,3),G(A,M,.09,3),F,at),fi(o,G(A,M,.09-.42,3.5-.03),G(A,M,.09,3-.03),G(A,M,.09+.06,3+.05),G(A,M,.09-.38,3.5+.05),lt,at)}}let k=Math.floor(A/60),D=A-k*60;if(D>=20&&D<35&&!V){let L=k%2?1:-1,U=.49,W=di(jt.pannello(k%4)),Z=[p(A+.04,L*(M-.55+U),.05),p(E-.04,L*(R-.55+U),.05),p(E-.04,L*(R-.55+U),.98),p(A+.04,L*(M-.55+U),.98)],$=g(A,-L);L<0?a.quad(...Z,$,be,1,W):a.quad(Z[1],Z[0],Z[3],Z[2],$,be,1,W)}}for(let[w,A,E]of i)for(let[M,R,V]of[[w-4,A+4,E],[A-3,A+15,-E]])for(let N=Math.ceil(M/1.2)*1.2;N<R;N+=1.2){let k=(N%s+s)%s;if(!x(k))continue;let D=m(k),L=m(k+1.2),U=Math.round(N/1.2)%2?Fh:Oh;le(o,p(k,V*(D-.42),.022),p(k+1.2,V*(L-.42),.022),p(k+1.2,V*(L+.45),.075),p(k,V*(D+.45),.075),[0,1,0],U)}let O=(w,A,E,M,R=[.96,.96,.95],V=.012,N=E,k=M)=>{let D=(w%s+s)%s;x(D)&&h.quad(p(D,E,V),p(D,M,V),p(D+A-w,k,V),p(D+A-w,N,V),[0,1,0],R)},B=[.412,.417,.43];{let w=m(0)-.25;O(-.3,.3,-w,w);for(let A=1;A<=20;A++){let E=-8*A,M=(A%2?1:-1)*2.35;O(E,E+.16,M-1.25,M+1.25);for(let R of[-1.25,1.13])O(E-1.1,E,M+R,M+R+.12);for(let R of[-.8,.8])O(E-4.4,E+2.6,M+R-.1,M+R+.1,B,.01)}}for(let[w,A,E]of this.frenate)for(let M=w;M<A;M+=4)for(let R of[-.8,.8])O(M,Math.min(A,M+4),E+R-.1,E+R+.1,B,.01);this.C.curve.forEach(([w],A)=>{let E=i.find(N=>w>N[0]-25&&w<N[1]+25),M=E?-E[2]:1,R=w-26,V=(N,k,D,L,U,W)=>{let Z=At(n,N),$=[-Z.tx,0,-Z.tz],F=-Z.tz*M,P=Z.tx*M,q=Z.width/2+1.15+L/2,z=[Z.x+F*q-r.x,Z.y-r.y,Z.z+P*q-r.z],J=[-Z.tz,0,Z.tx],H=(Q,G,lt=0)=>[z[0]+J[0]*Q+$[0]*lt,z[1]+G,z[2]+J[2]*Q+$[2]*lt];a.quad(H(-L/2,k,.02),H(L/2,k,.02),H(L/2,D,.02),H(-L/2,D,.02),$,be,1,di(U)),a.quad(H(L/2,k),H(-L/2,k),H(-L/2,D),H(L/2,D),$.map(Q=>-Q),[.4,.42,.45]);for(let Q of[-L*.38,L*.38])a.quad(H(Q-.03,-.3,.01),H(Q+.03,-.3,.01),H(Q+.03,W,.01),H(Q-.03,W,.01),$,[.55,.57,.6])};if(x(R)&&!v(R,M)&&V(R,1.35,1.35+2.7*el/512*1.6,2.7,jt.nome(A),1.4),[0,4,9,10,13].includes(A))for(let[N,k]of[[0,100],[1,50]]){let D=w-k;x(D)&&!v(D,M)&&V(D,1.15,1.95,.8,jt.metri(N),1.2)}});for(let[w,A]of[610,2010,2300].entries())x(A)&&this.ponte(a,A,r,di(jt.ponte(w===1?0:w+1)));for(let w of f.tribune)this.tribuna(o,l,a,w,t,e,p,g,m);if(Dh(o,l,a,h,f,t,e,p,g,m,di,jt,s),f.barche.forEach(([w,A,E,M],R)=>{for(let V=w,N=0;V<A;N++){let k=sn(R*31+N),D=24+22*k,L=5.6+D*.075;x(V)&&this.barca(o,p(V,E*(m(V)+M),0),g(V,E),D,L/2,N+R*9,-At(n,V).y-.15),V+=L+1.6+2*sn(N+50)}}),f.palme){for(let[w,A,E,M]of[[8,196,-1,14],[3104,3292,-1,14],[862,936,1,12],[2210,2390,1,18]])for(let R=w,V=0;R<A;R+=M,V++)if(x(R)){let N=p(R,E*(m(R)+2.1),0);Ch(o,Rh.palma[0],N[0],N[1]-.1,N[2],8.5+3*sn(V+w),1,sn(V*3)*6,[92,136,60],[128,106,82])}}let Y=new Re;Y.position.set(r.x,r.y,r.z);let X=(w,A,E)=>{let M=w.done();if(!M)return;let R=new kt;R.setAttribute("position",new ct(M.P,3)),R.setAttribute("normal",new ct(M.N,4,!0)),R.setAttribute("aCol",new ct(M.C,4,!0)),R.setAttribute("aUv",new ct(M.U,2)),R.setIndex(new ct(M.I,1));let V=new Ut(R,A);V.renderOrder=E,Y.add(V)};X(o,this.w.matObj,2),X(l,this.w.matFolla,1),a.p.length&&Y.add(a.mesh(this.w.light,this.tex,{lit:.62,side:Zi})),h.p.length&&Y.add(h.mesh(this.w.light,this.tex,{decal:!0,side:Gt})),u.p.length&&Y.add(u.mesh(this.filo)),this.w.scene.add(Y),Y.updateMatrixWorld(!0);for(let w of[Y,...Y.children])w.matrixAutoUpdate=!1;return Y}ponte(t,e,i,n){let s=At(this.route,e),r=s.width/2+1.1,o=[-s.tz,0,s.tx],l=[-s.tx,0,-s.tz],a=(u,f,d=0)=>[s.x-i.x+o[0]*u+l[0]*d,s.y-i.y+f,s.z-i.z+o[2]*u+l[2]*d],h=[.3,.32,.35];t.quad(a(-r,5,.22),a(r,5,.22),a(r,6.35,.22),a(-r,6.35,.22),l,be,1,n),t.quad(a(r,5,-.22),a(-r,5,-.22),a(-r,6.35,-.22),a(r,6.35,-.22),l.map(u=>-u),be,1,n),t.quad(a(-r,5,-.22),a(r,5,-.22),a(r,5,.22),a(-r,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=a(u*r,0);for(let[d,p,m,g,x]of[[[-.16,.16],[.16,.16],0,0,l],[[.16,-.16],[-.16,-.16],0,0,l.map(v=>-v)],[[.16,.16],[.16,-.16],0,0,o],[[-.16,-.16],[-.16,.16],0,0,o.map(v=>-v)]]){let v=(_,y)=>a(u*r+_[0],y,_[1]);t.quad(v(d,-.4),v(p,-.4),v(p,6.35),v(d,6.35),x,h)}}}tribuna(t,e,i,[n,s,r,o,l],a,h,u,f,d){let p=Math.max(1,Math.round((s-n)/6)),m=(s-n)/p,g=2,x=.44,v=.84,_=(S,b)=>r*(d(S)+o+b*v),y=S=>g+S*x;for(let S=0;S<p;S++){let b=n+S*m,I=b+m;if(b<a||b>=h)continue;let O=f(b,-r),B=O.map(A=>-A),Y=tl([O[0]*x,v,O[2]*x]),X=Math.floor(S/2)%2?[255,255,255]:[236,84,78],w=(A,E,M,R)=>[u(b,_(b,A),E),u(I,_(I,A),E),u(I,_(I,M),R),u(b,_(b,M),R)];if(le(t,...w(0,y(0),l,y(l)),[0,1,0],X,S0,[0,0,m/8,0,m/8,l/8,0,l/8],Y),le(t,...w(l,-2.4,l,y(l)+1.1),B,S%2?[222,226,230]:[206,211,217],12,[0,0,m/4,0,m/4,2,0,2]),S%3===1){let M=b-m*.35,R=I+m*.35,V=(N,k)=>u(N,_(N,l)+r*.06,k);fi(i,V(M,2),V(R,2),V(R,3.75),V(M,3.75),B,be,1,di(jt.pannello(Math.floor(S/3)%4)))}le(t,...w(l,y(l),l,y(l)+1.1),O,[226,230,234]),le(t,...w(0,-.6,0,g),O,[226,230,234]);for(let[A,E]of[[S===0,b],[S===p-1,I]])if(A){let M=u(E,_(E,0),-.6),R=u(E,_(E,l),-.6),V=u(E,_(E,l),y(l)+1.1),N=u(E,_(E,0),g),k=u(E+(E===b?-1:1),0,0),D=u(E,0,0);le(t,M,R,V,N,[k[0]-D[0],0,k[2]-D[2]],[206,212,218])}{let A=di(jt.pannello(Math.floor(S/3)%4));for(let E of[0,1]){let M=b+m*E/2+.03,R=b+m*(E+1)/2-.03,V=[u(M,_(M,0)-r*.05,1.04),u(R,_(R,0)-r*.05,1.04),u(R,_(R,0)-r*.05,1.96),u(M,_(M,0)-r*.05,1.96)];r<0?i.quad(...V,O,be,1,A):i.quad(V[1],V[0],V[3],V[2],O,be,1,A)}}for(let A=0;A<l;A++){let E=y(A+.4),M=[u(b,_(b,A+.4),E-.03),u(I,_(I,A+.4),E-.03),u(I,_(I,A+.4),E+1.22),u(b,_(b,A+.4),E+1.22)],R=sn(S*7+A*13+n),V=Math.floor(R*20)/20,N=V+m/10,k=Math.floor(sn(S*3+A*5+n)*8),D=k/8+.002,L=(k+1)/8-.002,U=255*(1-.14*A/l)*(.9+.1*R);le(e,...M,O,[U,U,U],Math.round(254*((n+S*m)/this.route.length)),[V,L,N,L,N,D,V,D],tl([O[0],.55,O[2]]))}if(S%2===0){let A=u(b,_(b,l),0),E=y(l)+1.1,M=di(S%4?jt.scacchi:jt.rosso),R=f(b,1),V=[-R[2],0,R[0]],N=(k,D)=>[A[0]+V[0]*k,A[1]+D,A[2]+V[2]*k];i.box(A[0]-.03,A[1]+E-.4,A[2]-.03,A[0]+.03,A[1]+E+2.6,A[2]+.03,[.7,.72,.75]);for(let k=0;k<4;k++){let D=k/4,L=(k+1)/4,U=Z=>M[0]+(M[2]-M[0])*Z,W=6.1+.2*k;i.quad(N(D*1.7,E+1.3),N(L*1.7,E+1.3),N(L*1.7,E+2.55),N(D*1.7,E+2.55),R,be,W,[U(D),M[1],U(L),M[3]]),i.quad(N(L*1.7,E+1.3),N(D*1.7,E+1.3),N(D*1.7,E+2.55),N(L*1.7,E+2.55),R.map(Z=>-Z),be,W,[U(L),M[1],U(D),M[3]])}}}}barca(t,e,i,n,s,r,o){let l=[-i[2],0,i[0]],a=(g,x,v)=>[e[0]+i[0]*g*n+l[0]*x*s,e[1]+o+v,e[2]+i[2]*g*n+l[2]*x*s],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][r%5],f=[252,252,252],d=[74,98,122];for(let g=0;g+1<h.length;g++){let[x,v,_]=h[g],[y,S,b]=h[g+1];for(let I of[-1,1])le(t,a(x,I*v*.86,-.3),a(y,I*S*.86,-.3),a(y,I*S,b),a(x,I*v,_),l.map(O=>O*I),u);le(t,a(x,-v,_),a(y,-S,b),a(y,S,b),a(x,v,_),[0,1,0],[214,190,156])}le(t,a(0,-.8,-.3),a(0,.8,-.3),a(0,.94,1.7),a(0,-.94,1.7),i.map(g=>-g),u);let p=1.9,m=n>34?3:2;for(let g=0;g<m;g++){let x=.14+g*.07,v=.68-g*.13,_=.82-g*.15,y=g===2?1.7:2.25,S=.05,b=(I,O,B,Y,X=0)=>{for(let w of[-1,1])le(t,a(x-X,w*B,I),a(v+X,w*B,I),a(v-S+X,w*B,O),a(x-X,w*B,O),l.map(A=>A*w),Y);le(t,a(v+X,-B,I),a(v+X,B,I),a(v-S+X,B,O),a(v-S+X,-B,O),i,Y)};b(p,p+y,_,f),b(p+y*.42,p+y*.76,_+.012,d,.002),le(t,a(x,-_,p),a(x,_,p),a(x,_,p+y),a(x,-_,p+y),i.map(I=>-I),f),le(t,a(x-.002,-_*.8,p+.1),a(x-.002,_*.8,p+.1),a(x-.002,_*.8,p+y*.8),a(x-.002,-_*.8,p+y*.8),i.map(I=>-I),d),le(t,a(x-.05,-_-.06,p+y),a(v,-_-.06,p+y),a(v,_+.06,p+y),a(x-.05,_+.06,p+y),[0,1,0],f),p+=y}for(let g of[-1,1])t.box(...a(.34,g*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...a(.34,0,p+1.3),i[0],i[2],s*.36,.36,.16,[236,239,242]),t.box(...a(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...a(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=At(t,e),n=i.width/2+1.2,s=new Nt,r=[.16,.17,.2],o=di(jt.arco),l=new Nt;for(let a of[-1,1])s.box(a*n-.22,-.8,-.22,a*n+.22,6.9,.22,r);s.box(-n-.22,5.6,-.3,n+.22,6.95,.3,r),s.quad([-n,5.68,.31],[n,5.68,.31],[n,6.87,.31],[-n,6.87,.31],[0,0,1],be,1,o),s.quad([n,5.68,-.31],[-n,5.68,-.31],[-n,6.87,-.31],[n,6.87,-.31],[0,0,-1],be,1,o);for(let a=0;a<5;a++){let h=(a-2)*.95;s.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[s,[.26,.05,.05],.168],[l,[1,.12,.08],.176]]){let g=(x,v)=>[h+Math.cos(x/10*2*Math.PI)*v,u+Math.sin(x/10*2*Math.PI)*v,p];for(let x=0;x<10;x+=2)f.quad([h,u,p],g(x,.22),g(x+1,.22),g(x+2,.22),[0,0,1],d)}}this.portale=Fe(s.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=Fe(l.mesh(this.w.light,this.tex,{lit:0}),i);for(let a of[this.portale,this.luci])this.w.scene.add(a),a.updateMatrixWorld(!0),a.matrixAutoUpdate=!1}schermone(){let t=this.route,e=At(t,188),i=new Nt,n=4.2,s=n*1.17,r=3.4;this.tela=Zt(384,224,()=>{},4),i.quad([-n,r,.02],[n,r,.02],[n,r+s,.02],[-n,r+s,.02],[0,0,1],be,1),i.box(-n-.25,r-.25,-.6,n+.25,r+s+.25,0,[.14,.15,.17]);for(let l of[-2.6,2.6])i.box(l-.14,-.6,-.45,l+.14,r,-.17,[.5,.52,.55]);let o=this.video=Fe(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+6.4);o.rotation.y-=.16,this.w.scene.add(o),o.updateMatrixWorld(!0),o.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,n=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*n*n-i.z)*.05,this.ola!==null){let f=(e-this.ola)/7e3;f>1?(this.ola=null,i.y=0):(i.x=f%1,i.y=.62*Math.min(1,f*6,(1-f)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let s=t.p,r=Math.min(.1,Math.max(0,(e-this.prima)/1e3)),o=this.C;this.prima=e;let l=this.auto.aggiorna(r,t.state==="corsa",t.S,t.bike.v,e),a=this.auto.arrivo;t.onSuono?.(l,t.bike.v),t.blu=a<6;let h=a<9,u=this.gente;this.bandiere.visible=h,u.inizia(),this.persone.forEach((f,d)=>u.uno(f.x,f.y,f.z,f.dir,0,0,f.posto&&h?.4+.06*Math.sin(e/170+d):0,f.divisa,f.seme)),u.fine();{let f=this.eli,d=f.corpo.position,p=e/1e3,m=.55*Math.sin(p/19)-.12,g=Math.cos(m),x=Math.sin(m),v=225+25*Math.sin(p/11),_=this.volo?1-Math.exp(-r/3):1;this.volo=!0,d.x+=(s.x+(s.tx*g-s.tz*x)*v-d.x)*_,d.y+=(s.y+60+4*Math.sin(p/7)-d.y)*_,d.z+=(s.z+(s.tz*g+s.tx*x)*v-d.z)*_,f.corpo.rotation.set(.09,Math.atan2(s.x-d.x,s.z-d.z)+1.2,.05*Math.sin(p/3)),f.pale.rotation.y=p*27%6.283}if(e-this.quando>990){this.quando=e;for(let f of this.tratti)f.visible=Math.hypot(f.position.x-s.x,f.position.z-s.z)<560;t.pubblico=[...o.tribune,o.box].some(f=>s.s>f[0]-30&&s.s<f[1]+30),Math.hypot(this.video.position.x-s.x,this.video.position.z-s.z)<320&&Ps.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video,this.bandiere,this.eli.pale,this.eli.corpo])this.w.scene.remove(e),t(e);this.auto.dispose(),this.gente.dispose(),this.filo.uniforms.uMap.value.dispose(),this.filo.dispose(),this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var Bh=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],zh=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],kh=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function T0(c,t){let e=new Re,i={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"},n=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],s=new Wn,r={x:0,y:0,z:0};return s.quad(...n,0,1,0,1),e.add(new Li(c.shared,i).group,...Vc(c.light),new Is(c).mesh),(t.zone.length||t.circuito)&&e.add(new Di(c,1,sa,r).gruppo),t.E&&e.add(new Rs(c,"",!0).gruppo),t.zone.length&&e.add(new Gn(c,r,[[0,0,0]],"#ffffff").mesh),t.circuito&&e.add(new Vn(c,t,1).gruppo,s.mesh(ra(c.light))),e}var Gh=c=>!!c.closed&&(c.length<2500||!!c.circuito),il=class{constructor(t){Object.assign(this,t),this.look=Xr(this.look,this.athlete);let e=this.athlete;this.bike=new ma({kg:e.kg,cda:pa(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=Gh(this.route),this.state="carico",this.manual=null,this.hrp=new vl,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=fl(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?dl(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&ml(this.plan),this.rec=new gl({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.corto&&this.primato||0,this.measured=0,this.camPos=new C,this.camLook=new C}locate(t,e){let i=this.route.length,n,s=1;if(this.route.closed)n=(t%i+i)%i;else{let r=(t%(2*i)+2*i)%(2*i);r<=i?n=r:(n=2*i-r,s=-1)}return At(this.route,n,e),e.s=n,e.dir=s,s<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,n=this.route.length,s=i.s+i.dir*t;if(this.route.closed)At(this.route,s,e);else{let r=Math.max(0,Math.min(n,s));At(this.route,r,e);let o=s-r;e.x+=e.tx*o,e.z+=e.tz*o}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new Li(e.shared,this.look),i.add(this.me.group),this.others=[];let n=this.route.length;for(let a=0;a<(this.opts.compagni|0);a++)this.others.push(this.mate(a,Math.min(n*.4,14+a*30+Math.random()*18)*(this.route.closed&&a%3===2?-.5:1)));this.props=[];let s=a=>(i.add(a),this.props.push(a),a);this.route.circuito||s(Do(e.light,this.route,Math.min(14,n*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||s(Do(e.light,this.route,n-3,"ARRIVO",this.route.name)),this.festa=new Is(e),this.opts.tifo!==!1&&this.tifa(!0),this.arene=bh(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(this.gp=new aa(e,this.route,this.athlete.nome,this.opts.monoposto!==!1)),this.locate(0,this.p={});let r=this.p,o=performance.now(),l=0;for(;;){e.stream(r.x,r.z,r.tx,r.tz),e.integrate(4);let a=[...e.cells.keys()].length;l=Math.max(l,a+(e.missing||0));let h=l>0&&a>=Math.min(l,26)&&(e.orizzonte||performance.now()-o>8e3);if(t?.(Math.min(1,a/Math.min(l||1,26)*.92+(e.orizzonte?.08:0))),h||performance.now()-o>45e3&&a>6)break;if(performance.now()-o>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}for(let a of this.route.zone)e.names.push({name:a.name,from:a.a+4,to:a.b-4});if(this.route.circuito){let a=this.route.ds;for(let[h,u]of Bs[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/a),to:Math.round((h+f*.7)/a),curva:!0})}}e.names.sort((a,h)=>a.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}mate(t,e){let i=58+Math.random()*24,n=zh[t%zh.length],s=Bh[(t*5+Math.floor(Math.random()*3))%Bh.length],r=this.athlete.ftp/this.athlete.kg,o=Math.max(1.3,r*(.55+.38*Math.random())),l=()=>Math.random(),a={pelle:kh[Math.floor(l()*kh.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(l()*4)],maglia:n[0],maglia2:n[1],motivo:n[2],pantaloni:"#15171a",casco:l()<.5?"#f2f2f0":n[0],scarpe:"#f4f4f2",calze:l()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(l()*5)],cerchi:"#26282c",corporatura:l()*.7,altezza:l(),numero:String(11+t*7),nome:s.toUpperCase()},h=new Li(this.world.shared,a),u=Uo(s,`${o.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new ma({kg:i,cda:pa(168,i)});return f.v=0,{r:h,b:f,S:e,name:s,wkg:o,base:o,lane:1+t%3*.45,lat:1.2,cad:82+l()*12,label:u,k:l()*9}}effort(t){let e=this.sensors,i=performance.now(),n=e.read("hr"),s=e.read("power"),r=e.read("speed"),o=e.read("cadence");this.hr=n?n.v:null;let l=0;if(n&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,n.v)),this.manual!==null?(l=this.manual,this.kind="manuale"):s?(l=s.v,this.kind="misurata"):r?(l=r.v>.4?(va[this.cfg().rullo]||va.kurt).f(r.v):0,this.kind="dalla velocit\xE0"):n?(l=this.hrp.value(this.athlete,t,o?o.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=l,this.watts+=(l-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),l===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!n){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*l/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=o?o.v:null;let a=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=o?o.v:a&&this.tc?this.tc:a;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;ui.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let n=this.route,s=this.locate(this.S,this.p),r=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let o=0;for(let f of this.others)o=Math.max(o,xa(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(o-this.draft)*Math.min(1,e*2);let l=ga(n,s.s,r.v,s.dir);if(!n.closed){let f=s.dir>0?n.length-s.s:s.s;l=Math.min(l,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let a=r.v;r.step(e,this.watts,{grade:s.grade,rho:xl(s.y),type:s.type,draft:this.draft,vmax:l}),this.S+=(a+r.v)/2*e,this.gradeNow=s.grade,this.braking=r.v>l+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);this.festa.aggiorna(t);let h=r.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,r.v*1.5),{}),d=s.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let m=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(m?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&pl(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,n=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let r=n?n.i:-1;this.plan&&(r!==this.seg?(this.seg=r,this.onEvent("blocco",n),n||this.festeggia()):n&&n.left<=4&&n.left>=2&&n.next&&this.onEvent("conto",n.left-1),this.wt++),this.tc=n?.cad||0,this.richiamo(n),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:n&&n.watts!==null?n.watts*this.bias:NaN,tc:n?.cad??NaN,seg:n?n.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||(this.onEvent("arrivo",this.t),this.festeggia()));let o=this.route.length;if(this.corto&&this.S>=(this.giro+1)*o){let l=this.t-1+((this.giro+1)*o-this.prima)/Math.max(1e-6,this.S-this.prima),a=l-this.tGiro,h=!this.tBest||a<this.tBest,u=!!this.record&&a<this.record,f=this.record||this.tBest;this.giro++,this.tGiro=l;for(let d of this.arene)d.parti();h&&(this.tBest=a),(!this.record||u)&&(this.record=a),(u||h&&this.giro>1)&&this.festeggia(),this.onEvent("giro",{n:this.giro,t:a,meglio:h&&this.giro>1,record:u,dal:f?a-f:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}festeggia(){let t=this.along(20,{}),e=this.look;this.festa.lancia(t.x,t.y,t.z,[e.maglia,e.maglia2,"#ffd21a"],this.last)}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),n=t.S-this.S;t.k+=e*.12;let s=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,r=t.base*t.b.kg*Math.max(.05,s),o=xa(-n-1.6,0),l=ga(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(r=0,t.b.v=0),t.b.step(e,r,{grade:i.grade,rho:1.18,type:i.type,draft:o,vmax:l}),t.S+=t.b.v*e,Math.abs(n)>420){let p=n>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let a=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let m=p.S-t.S;m>0&&m<5&&Math.abs(p.lat-t.lat)<.8&&(a=p.lat-1.05)}t.lat+=(Math.max(-.4,a)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(n)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,r<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(n)<45&&n>-3,t.r.shadow.visible=Math.abs(n)<60,t.r.lontano(Math.abs(n)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,n=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let s=Math.min(1.35,n-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(s=f.lat-1)}this.lat+=(s-this.lat)*Math.min(1,t*(this.turn?1.5:1));let r=e.x-e.tz*this.lat,o=e.z+e.tx*this.lat,l=e.tx,a=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[l,a]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;this.me.pose(t,i.v,this.cad,u),this.me.place(r,e.y,o,l,a,e.grade,this.lean),this.pos={x:r,y:e.y,z:o,tx:l,tz:a}}camera(t,e=!1){let i=this.p,n=this.world.camera,s=this.lat,r=this.cp||=new C,o=this.cq||=new C,l=this.cA||={},a=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let x=Math.exp(-t*.55);this.orbit.a*=x,this.orbit.h*=x}let f=!!this.turn,d=(x,v,_,y)=>{this.along(x,l),y.set(l.x-l.tz*v,l.y+_,l.z+l.tx*v)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let x=this.orbit.a,v=2+this.orbit.h*5,_=5.4+this.orbit.h*5,y=Math.cos(x),S=Math.sin(x),b=a.tx*y-a.tz*S,I=a.tz*y+a.tx*S;r.set(a.x-b*_,a.y+v,a.z-I*_),o.set(a.x+b*2,a.y+1.1,a.z+I*2),u=8}else this.cam===0?(d(-5.3,s,2.15,r),d(11,s,1.15,o)):this.cam===1?(d(-12,s*.4,6.2,r),d(15,s*.6,.2,o)):this.cam===2?(r.set(a.x-a.tx*.3,a.y+1.43,a.z-a.tz*.3),d(12,s,.55,o),h=68,u=14):this.cam===3?(r.set(a.x-a.tz*3.6+a.tx*.7,a.y+1.5,a.z+a.tx*3.6+a.tz*.7),o.set(a.x+a.tx*.5,a.y+.92,a.z+a.tz*.5),u=12,(i.width||6)<5.4&&r.lerp(o,.18)):(d(4.6,s-.5,1.55,r),o.set(a.x,a.y+1,a.z),u=9);let p=e?1:1-Math.exp(-t*u),m=this.camPos.distanceToSquared(r)>900;if(m?(this.camPos.copy(r),this.camLook.copy(o)):(this.camPos.lerp(r,p),this.camLook.lerp(o,p)),!e&&t&&!m){let x=this.bike.v*t*(1-p);this.camPos.x+=a.tx*x,this.camPos.z+=a.tz*x,this.camLook.x+=a.tx*x,this.camLook.z+=a.tz*x}n.position.copy(this.camPos),n.lookAt(this.camLook);let g=h+Math.min(9,this.bike.v*.45)+(n.aspect<1?14:0);Math.abs(n.fov-g)>.05&&(n.fov+=(g-n.fov)*Math.min(1,t*2+(e?1:0)),n.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.gente?.dispose(),this.tifo=t?new Kr(this.world,this.route,this.athlete.nome):null,this.gente=t&&this.route.E?new Rs(this.world,this.athlete.nome):null,t&&this.p&&(this.tifo.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p))}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p,Math.abs(this.orbit.a)>.6||this.cam===4?70:14);let t=this.route.length,e=this.world.scene,i=this.p.s,n=Math.floor(this.S/40)*this.p.dir;if(n!==this.sceneAt){this.sceneAt=n;for(let s=1;s*1e3<t-80;s++){let r=Math.abs(s*1e3-i),o=this.signs.get(s);if(r<330&&!o){let l=At(this.route,s*1e3).y,a=Math.max(0,Math.min(t,s*1e3+this.p.dir*1e3)),h=(At(this.route,a).y-l)/Math.max(1,Math.abs(a-s*1e3)),u=Hc(this.world.light,this.route,s*1e3,this.p.dir>0?s:Math.round(t/1e3-s),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(s,u)}else o&&(r>420||o.dir!==this.p.dir)&&(e.remove(o),No(o),this.signs.delete(s))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let n of this.names){if(n.from>t+4*e)break;t>=n.from-6*e&&t<=n.to+10*e&&(this.lastStreet=n)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),No(e));this.tifo?.dispose(),this.gente?.dispose(),this.festa?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var qh={};Zh(qh,{hide:()=>P0,init:()=>C0,render:()=>Wh,show:()=>I0});var w0={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},Hh=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],R0=(c,t)=>[`<rect width="50" height="50" fill="${c}"/>`,`<rect width="50" height="50" fill="${c}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${c}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${c}"/><rect width="50" height="20" fill="${t}"/>`],nl,qt=null,oa=0,la=!1,ca=()=>Xr(ni.get("look"),ni.get("atleta"));function C0(c){nl=c}function Vh(){let c=ni.get("look"),t=ni.get("atleta"),e=gi("#garage");e.innerHTML="";let i=a=>{ni.patch("look",a),qt?.r.setLook(ca()),Vh()},n=(a,h)=>{let u=Le(`<div class="tinta"><span>${a}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},s=Le(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${Os(t.nome)}" aria-label="Nome" autocomplete="off">`);s.onchange=()=>{ni.patch("atleta",{nome:s.value.trim(),anonimo:!s.value.trim()}),i({})},n("Nome",[s]).querySelector("div").append(Le(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let r=Le(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${Os(c.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);r.onchange=()=>{let a=r.value.trim();i({nome:a.toUpperCase()===(t.nome||"").toUpperCase()?null:a})},n("Nome sulla maglia",[r]);let o=Le(`<input type="text" maxlength="3" inputmode="numeric" value="${Os(c.numero)}" aria-label="Numero" style="width:96px">`);o.onchange=()=>i({numero:o.value.replace(/\D/g,"")}),n("Numero",[o]);let l=Le('<div class="motivi"></div>');R0(c.maglia,c.maglia2).forEach((a,h)=>{let u=Le(`<button type="button" aria-label="${Hh[h]}" title="${Hh[h]}" aria-pressed="${c.motivo===h}"><svg viewBox="0 0 50 50">${a}</svg></button>`);u.onclick=()=>i({motivo:h}),l.append(u)}),n("Disegno maglia",[l]);for(let[a,[h,u,f]]of Object.entries(w0)){let d=Le('<div class="campioni"></div>');for(let p of u){let m=Le(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${c[a]===p}"></button>`);m.onclick=()=>i({[a]:p}),d.append(m)}if(f){let p=Le(`<input type="color" value="${c[a]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[a]:p.value}),d.append(p)}n(h,[d])}for(let[a,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=Le(`<input type="range" min="0" max="1" step="0.05" value="${c[a]}" aria-label="${h}">`);u.oninput=()=>{ni.patch("look",{[a]:+u.value}),qt?.r.setLook(ca())},n(h,[u])}}function I0(){Vh();let c=nl.world();if(la=!0,gi("#menu").classList.add("vetro"),gi("#gl").classList.remove("spento"),!qt){let i=new Ti,n=new Li(c.shared,ca());i.add(n.group);let s={uA:{value:new C(.8,.83,.85)},uB:{value:new C(.62,.66,.69)}},r=new Ut(new ds(40,48).rotateX(-Math.PI/2),new Lt({glslVersion:Ft,uniforms:s,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(r),qt={s:i,r:n,cam:new $i(34,1,.1,80),a:.75,h:.32,va:.25};let o=gi("#vetrina"),l=null;o.onpointerdown=a=>{l=[a.clientX,a.clientY],o.setPointerCapture(a.pointerId),qt.va=0},o.onpointermove=a=>{l&&(qt.a-=(a.clientX-l[0])*.009,qt.h=Math.max(.05,Math.min(1.2,qt.h+(a.clientY-l[1])*.005)),l=[a.clientX,a.clientY])},o.onpointerup=o.onpointercancel=()=>{l=null}}qt.r.setLook(ca()),qt.light=c.lightName,c.setLight("giorno");let t=performance.now(),e=i=>{if(!la||(oa=requestAnimationFrame(e),i-t<30))return;let n=Math.min(.05,(i-t)/1e3);t=i,Wh(c,n)};cancelAnimationFrame(oa),oa=requestAnimationFrame(e)}function Wh(c,t){let e=c.renderer,i=gi("#vetrina").getBoundingClientRect(),n=innerHeight;qt.a+=qt.va*t,qt.r.pose(t,7,74),qt.r.place(0,0,0,0,-1,0,0);let s=4.5,r=qt.cam;r.aspect=i.width/i.height,r.fov=r.aspect<.9?46:34,r.position.set(Math.sin(qt.a)*s*Math.cos(qt.h),.85+Math.sin(qt.h)*s,Math.cos(qt.a)*s*Math.cos(qt.h)),r.lookAt(0,.84,0),r.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,n-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(qt.s,r),e.setViewport(0,0,innerWidth,innerHeight)}function P0(){la&&(la=!1,cancelAnimationFrame(oa),gi("#menu").classList.remove("vetro"),gi("#gl").classList.add("spento"),nl.world().setLight(ni.get("corsa").luce))}export{il as Ride,Wo as World,qh as ciclista,Gh as corto,r0 as preparaTifo,T0 as provini};
