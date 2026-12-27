import{A as cu,B as Gl,D as hu,F as ao,I as Hl,J as uu,L as fu,M as or,O as Vl,Q as ie,R as du,U as pu,V as mu,W as gu,b as e0,e as su,fa as xu,g as ru,h as ou,i as ln,k as kl,l as au,la as vu,ma as Wl,na as ql,oa as Xl,pa as Yl,qa as _u,ra as $l,s as oo,t as Mn,v as yi,y as rr,z as lu}from"./chunk-BIMSAPHZ.js";var Yu=0,Tc=1,$u=2;var Pr=1,Zu=2,Os=3,di=0,Ze=1,he=2,ts=0,Bs=1,Ac=2,wc=3,Rc=4,Ju=5;var es=100,Ku=101,ju=102,Qu=103,tf=104,ef=200,nf=201,sf=202,rf=203,Cc=204,Ic=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,zo=0,ko=1,Go=2,Rs=3,Ho=4,Vo=5,Wo=6,qo=7,Pc=0,mf=1,gf=2,Qi=0,Lc=1,Nc=2,Dc=3,Uc=4,Fc=5,Oc=6,Bc=7;var zc=300,xn=301,Dn=302,Lr=303,Nr=304,An=1e3,Si=1001,Xo=1002,we=1003,xa=1004;var kc=1005;var We=1006,xf=1007;var tn=1008;var pi=1009,Gc=1010,Hc=1011,zs=1012,va=1013,zi=1014,Ei=1015,ki=1016,_a=1017,ya=1018,is=1020,Vc=35902,Wc=35899,qc=1021,Xc=1022,mi=1023,$i=1026,en=1027,Yc=1028,Ma=1029,Un=1030,Sa=1031;var ba=1033,Dr=33776,Ur=33777,Fr=33778,Or=33779,Ea=35840,Ta=35841,Aa=35842,wa=35843,Ra=36196,Ca=37492,Ia=37496,Pa=37488,La=37489,Br=37490,Na=37491,Da=37808,Ua=37809,Fa=37810,Oa=37811,Ba=37812,za=37813,ka=37814,Ga=37815,Ha=37816,Va=37817,Wa=37818,qa=37819,Xa=37820,Ya=37821,$a=36492,Za=36494,Ja=36495,Ka=36283,ja=36284,zr=36285,Qa=36286;var pr=2300,Yo=2301,Oo=2302,_c=2303,yc=2400,Mc=2401,Sc=2402;var vf=3200;var $c=0,_f=1,gi="",hi="srgb",Jn="srgb-linear",mr="linear",ce="srgb";var Bo=7680;var kr=7682;var Gr=514;var yf=519,Mf=512,Sf=513,bf=514,Zc=515,Ef=516,Tf=517,Jc=518,Kc=519,jc=35044,Hr=35048;var _e="300 es",bi=2e3,gr=2001;function i0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n0.Float16Array=Float16Array);function s0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Af(){let n=xr("canvas");return n.style.display="block",n}var yu={},Cs=null;function vr(...n){let t="THREE."+n.shift();Cs?Cs("log",t,...n):console.log(t,...n)}function wf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=wf(n);let t="THREE."+n.shift();if(Cs)Cs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=wf(n);let t="THREE."+n.shift();if(Cs)Cs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in yu||(yu[t]=!0,Vt(...n))}function Rf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cf={[zo]:zo,[Go]:Wo,[Ho]:Ho,[Rs]:Vo,[ko]:ko,[Wo]:Go,[qo]:qo,[Vo]:Rs},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,$o=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function r0(n,t){return(n%t+t)%t}function Jl(n,t,e){return(1-e)*n+e*t}function tl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function el(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Pf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ji=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+x*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new Z,Mu=new Ji,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],S=s[4],y=s[7],E=s[2],M=s[5],_=s[8];return r[0]=o*x+a*v+c*E,r[3]=o*g+a*S+c*M,r[6]=o*m+a*y+c*_,r[1]=l*x+h*v+u*E,r[4]=l*g+h*S+u*M,r[7]=l*m+h*y+u*_,r[2]=f*x+d*v+p*E,r[5]=f*g+d*S+p*M,r[8]=f*m+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Xt,Su=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let n={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=pn(s.r),s.g=pn(s.g),s.b=pn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jn]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var jt=o0();function pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hs===void 0&&(hs=xr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pn(e[i]/255)*255):e[i]=pn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a0=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var l0=0,tc=new Z,qe=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=We,o=tn,a=mi,c=pi,l=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ns(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=zc;qe.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(d+1)/2,E=(m+1)/2,M=(h+f)/4,_=(u+x)/4,A=(p+g)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=_/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kn=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ae=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Sn.crossVectors(i,li),Sn.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Sn.crossVectors(i,li)),Sn.normalize(),lo.crossVectors(li,Sn),s[0]=Sn.x,s[4]=lo.x,s[8]=li.x,s[1]=Sn.y,s[5]=lo.y,s[9]=li.y,s[2]=Sn.z,s[6]=lo.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],S=i[7],y=i[11],E=i[15],M=s[0],_=s[4],A=s[8],L=s[12],w=s[1],D=s[5],O=s[9],P=s[13],z=s[2],H=s[6],J=s[10],G=s[14],$=s[3],q=s[7],K=s[11],lt=s[15];return r[0]=o*M+a*w+c*z+l*$,r[4]=o*_+a*D+c*H+l*q,r[8]=o*A+a*O+c*J+l*K,r[12]=o*L+a*P+c*G+l*lt,r[1]=h*M+u*w+f*z+d*$,r[5]=h*_+u*D+f*H+d*q,r[9]=h*A+u*O+f*J+d*K,r[13]=h*L+u*P+f*G+d*lt,r[2]=p*M+x*w+g*z+m*$,r[6]=p*_+x*D+g*H+m*q,r[10]=p*A+x*O+g*J+m*K,r[14]=p*L+x*P+g*G+m*lt,r[3]=v*M+S*w+y*z+E*$,r[7]=v*_+S*D+y*H+E*q,r[11]=v*A+S*O+y*J+E*K,r[15]=v*L+S*P+y*G+E*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=c*d-l*f,S=a*d-l*u,y=a*f-c*u,E=o*d-l*h,M=o*f-c*h,_=o*u-a*h;return e*(x*v-g*S+m*y)-i*(p*v-g*E+m*M)+s*(p*S-x*E+m*_)-r*(p*y-x*M+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*a-i*o,S=e*c-s*o,y=e*l-r*o,E=i*c-s*a,M=i*l-r*a,_=s*l-r*c,A=h*x-u*p,L=h*g-f*p,w=h*m-d*p,D=u*g-f*x,O=u*m-d*x,P=f*m-d*g,z=v*P-S*O+y*D+E*w-M*L+_*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(a*P-c*O+l*D)*H,t[1]=(s*O-i*P-r*D)*H,t[2]=(x*_-g*M+m*E)*H,t[3]=(f*M-u*_-d*E)*H,t[4]=(c*w-o*P-l*L)*H,t[5]=(e*P-s*w+r*L)*H,t[6]=(g*y-p*_-m*S)*H,t[7]=(h*_-f*y+d*S)*H,t[8]=(o*O-a*w+l*A)*H,t[9]=(i*w-e*O-r*A)*H,t[10]=(p*M-x*y+m*v)*H,t[11]=(u*y-h*M-d*v)*H,t[12]=(a*L-o*D-c*A)*H,t[13]=(e*D-i*L+s*A)*H,t[14]=(x*S-p*E-g*v)*H,t[15]=(h*E-u*S+f*v)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=c*l,S=c*h,y=c*u,E=i.x,M=i.y,_=i.z;return s[0]=(1-(x+m))*E,s[1]=(d+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+S)*_,s[9]=(g-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=us.set(s[0],s[1],s[2]).length(),a=us.set(s[4],s[5],s[6]).length(),c=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let l=1/o,h=1/a,u=1/c;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===bi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===gr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===bi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===gr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new Z,Ni=new Ae,c0=new Z(0,0,0),h0=new Z(1,1,1),Sn=new Z,lo=new Z,li=new Z,Eu=new Ae,Tu=new Ji,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,Au=new Z,fs=new Ji,cn=new Ae,co=new Z,ar=new Z,f0=new Z,d0=new Ji,wu=new Z(1,0,0),Ru=new Z(0,1,0),Cu=new Z(0,0,1),Iu={type:"added"},p0={type:"removed"},ds={type:"childadded",child:null},ec={type:"childremoved",child:null},ic=!0,nc=!0,Bi=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Z,e=new wn,i=new Ji,s=new Z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Xt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(ar,co,this.up):cn.lookAt(co,ar,this.up),this.quaternion.setFromRotationMatrix(cn),s&&(cn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(cn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),ds.child=t,this.dispatchEvent(ds),ds.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};Bi.DEFAULT_UP=new Z(0,1,0);var $e=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},qn={h:0,s:0,l:0};function sc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=jt.workingColorSpace){if(t=r0(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=Lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return jt.workingToColorSpace(ti.copy(this),t),Math.round(te(ti.r*255,0,255))*65536+Math.round(te(ti.g*255,0,255))*256+Math.round(te(ti.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ti.copy(this),e);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=hi){jt.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,s=ti.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(qn),Di.s===0&&(Di.h=qn.h),qn.s===0&&(qn.h=Di.h);let i=Jl(Di.h,qn.h,e),s=Jl(Di.s,qn.s,e),r=Jl(Di.l,qn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new ne;ne.NAMES=Lf;var Rn=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new Z,hn=new Z,rc=new Z,un=new Z,ps=new Z,ms=new Z,Pu=new Z,oc=new Z,ac=new Z,lc=new Z,cc=new ue,hc=new ue,uc=new ue,Ls=class n{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),hn.subVectors(i,e),rc.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(hn),c=Ui.dot(rc),l=hn.dot(hn),h=hn.dot(rc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,un.x),c.addScaledVector(o,un.y),c.addScaledVector(a,un.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),hn.subVectors(t,e),Ui.cross(hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Ui.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,i),ms.subVectors(r,i),oc.subVectors(t,i);let c=ps.dot(oc),l=ms.dot(oc);if(c<=0&&l<=0)return e.copy(i);ac.subVectors(t,s);let h=ps.dot(ac),u=ms.dot(ac);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(ps,o);lc.subVectors(t,r);let d=ps.dot(lc),p=ms.dot(lc);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(ms,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Pu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Pu,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lr),uo.subVectors(this.max,lr),gs.subVectors(t.a,lr),xs.subVectors(t.b,lr),vs.subVectors(t.c,lr),!fc(g0,gs,xs,vs,uo)))return!1;bn.subVectors(xs,gs),En.subVectors(vs,xs),Xn.subVectors(gs,vs);let e=[0,-bn.z,bn.y,0,-En.z,En.y,0,-Xn.z,Xn.y,bn.z,0,-bn.x,En.z,0,-En.x,Xn.z,0,-Xn.x,-bn.y,bn.x,0,-En.y,En.x,0,-Xn.y,Xn.x,0];return fc(e,gs,xs,vs,uo)?(fo.crossVectors(bn,En),e=[fo.x,fo.y,fo.z],fc(e,gs,xs,vs,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Fi=new Z,ho=new Cn,gs=new Z,xs=new Z,vs=new Z,bn=new Z,En=new Z,Xn=new Z,lr=new Z,uo=new Z,fo=new Z,Yn=new Z,g0=[1,0,0,0,1,0,0,0,1];function fc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yn.fromArray(n,r);let a=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),c=t.dot(Yn),l=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fe=new Z,po=new Wt,x0=0,Ot=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?el(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var yr=class extends Ot{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends Ot{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends Ot{constructor(t,e,i){super(new Float32Array(t),e,i)}},v0=new Cn,cr=new Z,dc=new Z,Ki=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):v0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(dc)),this.expandByPoint(cr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_0=0,Mi=new Ae,pc=new Bi,_s=new Z,ci=new Cn,hr=new Cn,qi=new Z,mo=new Z,go=new Z,ve=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(i0(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,ci.min),go.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(mo.addVectors(ci.min,hr.min),go.addVectors(ci.max,hr.max),ci.expandByPoint(mo),ci.expandByPoint(go)):(ci.expandByPoint(hr.min),ci.expandByPoint(hr.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qi.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(t,l),qi.add(_s)),s=Math.max(s,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new Z,c[L]=new Z;let h=new Z,u=new Z,f=new Z,d=new Wt,p=new Wt,x=new Wt,g=new Z,m=new Z;function v(L,w,D){l[L]=l[w]=l[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),a[L].add(g),a[w].add(g),a[D].add(g),c[L].add(m),c[w].add(m),c[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){let D=S[L],O=D.start,P=D.count;for(let z=O,H=Math.min(t.count,O+P);z<H;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new Z,E=new Z,M=new Z,_=new Z;function A(L){M.fromBufferAttribute(s,L),_.copy(M);let w=a[L];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),E.crossVectors(_,w);let O=E.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,O)}for(let L=0,w=i.count;L<w;++L)l[L]&&A(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,c=new Z,l=new Z,h=new Z,u=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ot(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Lu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ni=new Z,Sr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?el(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ot(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.data.array)}},mc=new Z,y0=new Z,M0=new Xt,Oi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mc.subVectors(i,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M0.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},S0=0,In=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Bs,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends In{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ys,ur=new Z,Ms=new Z,Ss=new Z,bs=new Wt,fr=new Wt,Nf=new Ae,xo=new Z,dr=new Z,vo=new Z,Nu=new Wt,gc=new Wt,Du=new Wt,br=class extends Bi{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Sr(i,3,0,!1)),ys.setAttribute("uv",new Sr(i,2,3,!1))}this.geometry=ys,this.material=t,this.center=new Wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;_o(xo.set(-.5,-.5,0),Ss,o,Ms,s,r),_o(dr.set(.5,-.5,0),Ss,o,Ms,s,r),_o(vo.set(.5,.5,0),Ss,o,Ms,s,r),Nu.set(0,0),gc.set(1,0),Du.set(1,1);let a=t.ray.intersectTriangle(xo,dr,vo,!1,ur);if(a===null&&(_o(dr.set(-.5,.5,0),Ss,o,Ms,s,r),gc.set(0,1),a=t.ray.intersectTriangle(xo,vo,dr,!1,ur),a===null))return;let c=t.ray.origin.distanceTo(ur);c<t.near||c>t.far||e.push({distance:c,point:ur.clone(),uv:Ls.getInterpolation(ur,xo,dr,vo,Nu,gc,Du,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _o(n,t,e,i,s,r){bs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(fr.x=r*bs.x-s*bs.y,fr.y=s*bs.x+r*bs.y):fr.copy(bs),n.copy(t),n.x+=fr.x,n.y+=fr.y,n.applyMatrix4(Nf)}var dn=new Z,xc=new Z,yo=new Z,Mo=new Z,Qo=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xc.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=Mo.dot(this.direction),c=-Mo.dot(yo),l=Mo.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xc).addScaledVector(yo,f),d}intersectSphere(t,e){if(t.radius<0)return null;dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),s=dn.dot(dn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,v=i.y-o.y,S=i.z-o.z,y=Math.abs(c),E=Math.abs(l),M=Math.abs(h),_,A,L,w,D,O,P,z,H,J,G,$;if(y>=E&&y>=M?(L=c,O=u,H=p,$=m,c>=0?(_=l,A=h,w=f,D=d,P=x,z=g,J=v,G=S):(_=h,A=l,w=d,D=f,P=g,z=x,J=S,G=v)):E>=M?(L=l,O=f,H=x,$=v,l>=0?(_=h,A=c,w=d,D=u,P=g,z=p,J=S,G=m):(_=c,A=h,w=u,D=d,P=p,z=g,J=m,G=S)):(L=h,O=d,H=g,$=S,h>=0?(_=c,A=l,w=u,D=f,P=p,z=x,J=m,G=v):(_=l,A=c,w=f,D=u,P=x,z=p,J=v,G=m)),L===0)return null;let q=_/L,K=A/L,lt=1/L,C=w-q*O,B=D-K*O,I=P-q*H,F=z-K*H,V=J-q*$,X=G-K*$,N=V*F-X*I,Y=C*X-B*V,et=I*B-F*C;if(s){if(N<0||Y<0||et<0)return null}else if((N<0||Y<0||et<0)&&(N>0||Y>0||et>0))return null;let nt=N+Y+et;if(nt===0)return null;let rt=lt*(N*O+Y*H+et*$);return(nt>0?rt<0:rt>0)?null:this.at(rt/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ta=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new Ae,$n=new Qo,So=new Ki,Fu=new Z,bo=new Z,Eo=new Z,To=new Z,Ou=new Z,Bu=new Z,zu=new Z,Ao=new Wt,wo=new Wt,Ro=new Wt,vc=new ue,Co=new ue,ku=new Z,Io=new Z,oe=class extends Bi{constructor(t=new ve,e=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Co.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(vc.fromBufferAttribute(o[l],e),a?Co.addScaledVector(vc,u):Co.addScaledVector(vc.sub(i),u))}i.add(Co)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(So.containsPoint($n.origin)===!1&&($n.intersectSphere(So,Fu)===null||$n.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),$n.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let M=a.getX(y),_=a.getX(y+1),A=a.getX(y+2);s=Po(this,m,t,i,l,h,u,M,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Po(this,o,t,i,l,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,E=S;y<E;y+=3){let M=y,_=y+1,A=y+2;s=Po(this,m,t,i,l,h,u,M,_,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,S=g+1,y=g+2;s=Po(this,o,t,i,l,h,u,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function b0(n,t,e,i,s,r,o,a){let c;if(t.side===Ze?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Io);return l<e.near||l>e.far?null:{distance:l,point:Io.clone(),object:n}}function Po(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,bo),n.getVertexAttribute("position",c,Eo),n.getVertexAttribute("position",l,To);let h=b0(n,t,e,i,bo,Eo,To,ku);if(h){let u=new Z;Ls.getBarycoord(ku,bo,Eo,To,u),s&&(n.getVertexAttribute("uv",a,Ao),n.getVertexAttribute("uv",c,wo),n.getVertexAttribute("uv",l,Ro),h.uv=new Wt().addScaledVector(Ao,u.x).addScaledVector(wo,u.y).addScaledVector(Ro,u.z)),r&&(n.getVertexAttribute("uv1",a,Ao),n.getVertexAttribute("uv1",c,wo),n.getVertexAttribute("uv1",l,Ro),h.uv1=new Wt().addScaledVector(Ao,u.x).addScaledVector(wo,u.y).addScaledVector(Ro,u.z)),o&&(n.getVertexAttribute("normal",a,Ou),n.getVertexAttribute("normal",c,Bu),n.getVertexAttribute("normal",l,zu),h.normal=new Z().addScaledVector(Ou,u.x).addScaledVector(Bu,u.y).addScaledVector(zu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Z,materialIndex:0};Ls.getNormal(bo,Eo,To,f.normal),h.face=f,h.barycoord=u}return h}var Ds=class extends qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=we,h=we,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends Ot{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zn=new Ki,E0=new Wt(.5,.5),Lo=new Z,jn=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,m-p,E-v).normalize(),s[1].setComponents(l+o,d+h,m+p,E+v).normalize(),s[2].setComponents(l+a,d+u,m+x,E+S).normalize(),s[3].setComponents(l-a,d-u,m-x,E-S).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,m-g,E-y).normalize();else if(s[4].setComponents(l-c,d-f,m-g,E-y).normalize(),e===bi)s[5].setComponents(l+c,d+f,m+g,E+y).normalize();else if(e===gr)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=E0.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new Ae,ea=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new jn),i[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new jn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Er=class extends qe{constructor(t=[],e=xn,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends qe{constructor(t,e,i=zi,s,r,o,a=we,c=we,l,h=$i,u=1){if(h!==$i&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends mn{constructor(t,e=zi,i=xn,s,r,o=we,a=we,c,l=$i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(x,g,m,v,S,y,E,M,_,A,L){let w=y/_,D=E/A,O=y/2,P=E/2,z=M/2,H=_+1,J=A+1,G=0,$=0,q=new Z;for(let K=0;K<J;K++){let lt=K*D-P;for(let C=0;C<H;C++){let B=C*w-O;q[x]=B*v,q[g]=lt*S,q[m]=z,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(C/_),u.push(1-K/A),G+=1}}for(let K=0;K<A;K++)for(let lt=0;lt<_;lt++){let C=f+lt+H*K,B=f+lt+H*(K+1),I=f+(lt+1)+H*(K+1),F=f+(lt+1)+H*K;c.push(C,B,F),c.push(B,I,F),$+=6}a.addGroup(d,$,L),d+=$,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new Z,h=new Wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Rr=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let S=0;S<l;S++){let y=S*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(S/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let S=v+l*m,y=v+l*(m+1),E=v+1+l*(m+1),M=v+1+l*m;d.push(S,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Hu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function Hu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Df={clone:ss,merge:ei},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ia=class extends re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var na=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sa=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends Pn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,a=2*e-i;break;case Sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,c=2*i-e;break;case Sc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+v*o[l+E]+S*o[c+E]+y*o[u+E];return r}},oa=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},aa=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},la=class extends Pn{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=d*f+p*2,v=u[m],S=u[m+1],y=t*f+p*2,E=h[y],M=h[y+1],_=C0(i,e,v,E,s);r[p]=Uf(_,x,S,M,g)}return r}};function Uf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function R0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function C0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Uf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=R0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),No(t.settings)&&(i.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new la(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;No(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;No(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Bt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&s0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Yo;var Ln=class extends fi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=pr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};ca.prototype.ValueTypeName="color";var ha=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};ha.prototype.ValueTypeName="number";var ua=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ji.slerpFlat(r,0,o,l-a,o,l,c);return r}},Cr=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends fi{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=pr;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};fa.prototype.ValueTypeName="vector";var da=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new da,pa=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=new Z,Uo=new Ji,Xi=new Z,Ir=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,Uo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Uo,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Do,Uo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,Uo,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tn=new Z,qu=new Wt,Xu=new Wt,Ye=class extends Ir{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Xu),e.subVectors(Xu,qu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ma=class extends Ir{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gn=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,As=1,Fs=class extends Bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Ts,As,t,e);a.layers=this.layers,this.add(a);let c=new Ye(Ts,As,t,e);c.layers=this.layers,this.add(c);let l=new Ye(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ga=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",I0=new RegExp("["+th+"]","g"),eh="[^"+th+"]",P0="[^"+th.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",eh),N0=/(WCOD+)?/.source.replace("WCOD",P0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),F0=new RegExp("^"+L0+N0+D0+U0+"$"),O0=["material","materials","bones","map"],Fo=["__proto__","constructor","prototype"],bc=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fo.includes(i)||Fo.includes(e.objectIndex)||Fo.includes(s)||Fo.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=bc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var Ec=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ih(n,t,e,i){let s=B0(i);switch(e){case qc:return n*t;case Yc:return n*t/s.components*s.byteLength;case Ma:return n*t/s.components*s.byteLength;case Un:return n*t*2/s.components*s.byteLength;case Sa:return n*t*2/s.components*s.byteLength;case Xc:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case ba:return n*t*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:case wa:return Math.max(n,16)*Math.max(t,8)/4;case Ea:case Aa:return Math.max(n,8)*Math.max(t,8)/2;case Ra:case Ca:case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Br:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $a:case Za:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ka:case ja:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zr:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B0(n){switch(n){case pi:case Gc:return{byteLength:1,components:1};case zs:case Hc:case ki:return{byteLength:2,components:1};case _a:case ya:return{byteLength:2,components:4};case zi:case va:case Ei:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k0(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:q0,alphatest_pars_fragment:X0,aomap_fragment:Y0,aomap_pars_fragment:$0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:im,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Im,lights_pars_begin:Pm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Xm,map_fragment:Ym,map_pars_fragment:$m,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ig,morphtarget_vertex:ng,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:wg,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Ig,specularmap_pars_fragment:Pg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ng,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:qg,depth_vert:Xg,depth_frag:Yg,distance_vert:$g,distance_frag:Zg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:t1,meshbasic_frag:e1,meshlambert_vert:i1,meshlambert_frag:n1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:v1,sprite_frag:_1},qr=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Us(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:ts});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===tn&&(e.minFilter=We),new Fs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new oe(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===xn||t.mapping===Dn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(n,t,e){return new qr(n,{minFilter:tn,generateMipmaps:t,type:ki,colorSpace:Jn,depthBuffer:e})}function Gs(n,t,e){return new re({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ze,blending:ts,depthTest:!1,depthWrite:!1})}function Of(n){return Gs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bf(n){return Gs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y1=256,zf=256,M1=512,rh=class{constructor(t){this._cubeMapGenerator=new sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(tl(6/r),16),y1),a=Math.min(2*o,zf),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=rl(o,!1,!1),i.texture.minFilter=We);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xn||t.mapping===Dn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tl(s),zf),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S1(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},sn={basic:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ei([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ei([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ei([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ne(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ei([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ei([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ei([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ei([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ei([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ei([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ei([wt.common,wt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ei([wt.lights,wt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};sn.physical={uniforms:ei([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var il={r:0,b:0,g:0},b1=new Ae,rd=new Xt;rd.set(-1,0,0,0,1,0,0,0,1);function E1(n,t,e,i,s,r){let o=new ne(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let _=M.mapping;(_===xn||_===Dn||_===Lr||_===Nr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let A=E.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==A){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new rh(n)),_.renderTarget=p.fromTexture(M,A,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function m(E){let M=!1,_=x(E);_===null?S(o,a):_&&_.isColor&&(S(_,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let _=x(M);_&&_.isCubeTexture?(l===void 0&&(l=new oe(new Us(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:ss(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rd),l.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new oe(new Rr(2,2),new re({name:"BackgroundMaterial",uniforms:ss(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,M){E.getRGB(il,Qc(n)),e.buffers.color.setClear(il.r,il.g,il.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:m,addToRenderList:v,dispose:y}}function T1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,O,P,z,H){let J=!1,G=u(D,z,P,O);r!==G&&(r=G,l(r.object)),J=d(D,z,P,H),J&&p(D,z,P,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(D,O,P,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,O,P,z){let H=z.wireframe===!0,J=i[O.id];J===void 0&&(J={},i[O.id]=J);let G=D.isInstancedMesh===!0?D.id:0,$=J[G];$===void 0&&($={},J[G]=$);let q=$[P.id];q===void 0&&(q={},$[P.id]=q);let K=q[H];return K===void 0&&(K=f(c()),q[H]=K),K}function f(D){let O=[],P=[],z=[];for(let H=0;H<e;H++)O[H]=0,P[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:z,object:D,attributes:{},index:null}}function d(D,O,P,z){let H=r.attributes,J=O.attributes,G=0,$=P.getAttributes();for(let q in $)if($[q].location>=0){let lt=H[q],C=J[q];if(C===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(C=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(C=D.instanceColor)),lt===void 0||lt.attribute!==C||C&&lt.data!==C.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function p(D,O,P,z){let H={},J=O.attributes,G=0,$=P.getAttributes();for(let q in $)if($[q].location>=0){let lt=J[q];lt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor));let C={};C.attribute=lt,lt&&lt.data&&(C.data=lt.data),H[q]=C,G++}r.attributes=H,r.attributesNum=G,r.index=z}function x(){let D=r.newAttributes;for(let O=0,P=D.length;O<P;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let P=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;P[D]=1,z[D]===0&&(n.enableVertexAttribArray(D),z[D]=1),H[D]!==O&&(n.vertexAttribDivisor(D,O),H[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let P=0,z=O.length;P<z;P++)O[P]!==D[P]&&(n.disableVertexAttribArray(P),O[P]=0)}function S(D,O,P,z,H,J,G){G===!0?n.vertexAttribIPointer(D,O,P,H,J):n.vertexAttribPointer(D,O,P,z,H,J)}function y(D,O,P,z){x();let H=z.attributes,J=P.getAttributes(),G=O.defaultAttributeValues;for(let $ in J){let q=J[$];if(q.location>=0){let K=H[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let lt=K.normalized,C=K.itemSize,B=t.get(K);if(B===void 0)continue;let I=B.buffer,F=B.type,V=B.bytesPerElement,X=F===n.INT||F===n.UNSIGNED_INT||K.gpuType===va;if(K.isInterleavedBufferAttribute){let N=K.data,Y=N.isInterleavedBuffer===!0?N.stride:N.itemSize,et=K.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)m(q.location+nt,N.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let nt=0;nt<q.locationSize;nt++)g(q.location+nt);n.bindBuffer(n.ARRAY_BUFFER,I);for(let nt=0;nt<q.locationSize;nt++)S(q.location+nt,C/q.locationSize,F,lt,Y*V,(et+C/q.locationSize*nt)*V,X)}else{if(K.isInstancedBufferAttribute){for(let N=0;N<q.locationSize;N++)m(q.location+N,K.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let N=0;N<q.locationSize;N++)g(q.location+N);n.bindBuffer(n.ARRAY_BUFFER,I);for(let N=0;N<q.locationSize;N++)S(q.location+N,C/q.locationSize,F,lt,C*V,C/q.locationSize*N*V,X)}}else if(G!==void 0){let lt=G[$];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(q.location,lt);break;case 3:n.vertexAttrib3fv(q.location,lt);break;case 4:n.vertexAttrib4fv(q.location,lt);break;default:n.vertexAttrib1fv(q.location,lt)}}}}v()}function E(){L();for(let D in i){let O=i[D];for(let P in O){let z=O[P];for(let H in z){let J=z[H];for(let G in J)h(J[G].object),delete J[G];delete z[H]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let P in O){let z=O[P];for(let H in z){let J=z[H];for(let G in J)h(J[G].object),delete J[G];delete z[H]}}delete i[D.id]}function _(D){for(let O in i){let P=i[O];for(let z in P){let H=P[z];if(H[D.id]===void 0)continue;let J=H[D.id];for(let G in J)h(J[G].object),delete J[G];delete H[D.id]}}}function A(D){for(let O in i){let P=i[O],z=D.isInstancedMesh===!0?D.id:0,H=P[z];if(H!==void 0){for(let J in H){let G=H[J];for(let $ in G)h(G[$].object),delete G[$];delete H[J]}delete P[z],Object.keys(P).length===0&&delete i[O]}}}function L(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function A1(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pi&&_!==Ei&&!A&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function R1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Oi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,S=v*4,y=m.clippingState||null;c.value=y,y=h(p,f,S,d);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,y=d;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var kf=256,C1=3,I1=20,od=256,ad=16,P1=3,L1=new Z,N1=new ne,ol=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=L1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(N1));let g=new Fs(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,tl(t))}_fromTexture(t,e){t.mapping===xn||t.mapping===Dn?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rl(t,!1,!1),i=Math.log2(t)-C1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=U1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ad);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-P1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(od*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function D1(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function U1(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F1(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function O1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lr||d===Nr)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new qr(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Lr||d===Nr,x=d===xn||d===Dn;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new ol(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new ol(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Lr?f.mapping=xn:d===Nr&&(f.mapping=Dn),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function B1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function z1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,S=g.count>=65535?Mr:yr,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let _=x.array;m=x.version;for(let A=0,L=0;A<v;A+=3){let w=_[A+0],D=_[A+1],O=_[A+2];E[L++]=w,E[L++]=D,E[L++]=D,E[L++]=O,E[L++]=O,E[L++]=w}}else{m=g.version;for(let _=0,A=0;_<v;_+=3){let L=_+0,w=_+1,D=_+2;E[A++]=L,E[A++]=w,E[A++]=w,E[A++]=D,E[A++]=D,E[A++]=L}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function k1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function G1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function H1(n,t,e){let i=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let L=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*u),_=new Kn(M,y,E,u);_.type=Ei,_.needsUpdate=!0;let A=S*4;for(let w=0;w<u;w++){let D=g[w],O=m[w],P=v[w],z=y*E*4*w;for(let H=0;H<D.count;H++){let J=H*A;d===!0&&(s.fromBufferAttribute(D,H),M[z+J+0]=s.x,M[z+J+1]=s.y,M[z+J+2]=s.z,M[z+J+3]=0),p===!0&&(s.fromBufferAttribute(O,H),M[z+J+4]=s.x,M[z+J+5]=s.y,M[z+J+6]=s.z,M[z+J+7]=0),x===!0&&(s.fromBufferAttribute(P,H),M[z+J+8]=s.x,M[z+J+9]=s.y,M[z+J+10]=s.z,M[z+J+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Wt(y,E)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function V1(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var W1={[Lc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function q1(n,t,e,i,s,r){let o=new ui(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ve;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,u),d=new ma(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,v=null,S=[],y=!1,E=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),c!==null&&c.setSize(M,_);for(let A=0;A<S.length;A++){let L=S[A];L.setSize&&L.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=o.width,A=o.height;S.length>0&&a===null&&(a=new ui(_,A,{type:ki,depthBuffer:!1,stencilBuffer:!1}),c=new ui(_,A,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(w=>w.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&l===null&&(l=new mn(_,A),r===!0&&(l.format=en,l.type=is)),o.dispose(),o.depthTexture=L?l:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(_,A),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,_){if(g||M.toneMapping===Qi&&S.length===0)return!1;if(v=_,_!==null){let A=_.width,L=_.height;(o.width!==A||o.height!==L)&&this.setSize(A,L)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let _=performance.now(),A=(_-E)/1e3;E=_;let L=o,w=a;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(M,w,L,A),O.needsSwap!==!1&&(L=w,w=w===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},jt.getTransfer(p)===ce&&(u.defines.SRGB_TRANSFER="");let D=W1[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ld=new qe,cd=new mn(1,1),hd=new Tr(1),ud=new Kn,fd=new Ko,dd=new Er,Gf=[],Hf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),qf=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function X1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function J1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),He(e,i)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;Wf.set(i),n.uniformMatrix3fv(this.addr,!1,Wf),He(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),He(e,i)}}function Q1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function cl(n){return n.version===0&&(n.compareFunction=Kc,n.needsUpdate=!0),n}function ax(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cl(cd):r=ld,e.setTexture2D(t||r,s)}function lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fd,s)}function cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cl(hd):r=dd,e.setTextureCube(t||r,s)}function hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ud,s)}function ux(n){switch(n){case 5126:return X1;case 35664:return Y1;case 35665:return $1;case 35666:return Z1;case 35674:return J1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return ix;case 5125:return nx;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function fx(n,t){n.uniform1fv(this.addr,t)}function dx(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function px(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function mx(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function gx(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xx(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vx(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _x(n,t){n.uniform1iv(this.addr,t)}function yx(n,t){n.uniform2iv(this.addr,t)}function Mx(n,t){n.uniform3iv(this.addr,t)}function Sx(n,t){n.uniform4iv(this.addr,t)}function bx(n,t){n.uniform1uiv(this.addr,t)}function Ex(n,t){n.uniform2uiv(this.addr,t)}function Tx(n,t){n.uniform3uiv(this.addr,t)}function Ax(n,t){n.uniform4uiv(this.addr,t)}function wx(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=cl(cd):o=ld;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Rx(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fd,r[o])}function Cx(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=cl(hd):o=dd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ix(n,t,e){let i=this.cache,s=t.length,r=ll(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ud,r[o])}function Px(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Ix}}var oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ux(e.type)}},ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Xf(n,t){n.seq.push(t),n.map[t.id]=t}function Lx(n,t,e){let i=n.name,s=i.length;for(nh.lastIndex=0;;){let r=nh.exec(i),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xf(e,l===void 0?new oh(a,n,t):new ah(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new lh(a),Xf(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Lx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Nx=37297,Dx=0;function Ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $f=new Xt;function Fx(n){jt._getMatrix($f,jt.workingColorSpace,n);let t=`mat3( ${$f.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case mr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ux(n.getShaderSource(t),a)}else return r}function Ox(n,t){let e=Fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bx={[Lc]:"Linear",[Nc]:"Reinhard",[Dc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function zx(n,t){let e=Bx[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new Z;function kx(){jt.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Hx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wr(n){return n!==""}function Jf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(Wx,qx)}function qx(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ch(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(Xx,Yx)}function Yx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $x={[Pr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Zx(n){return $x[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[Dn]:"ENVMAP_MODE_REFRACTION"};function Kx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function Qx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jx[n.combine]||"ENVMAP_BLENDING_NONE"}function tv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Zx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kx(e),u=Qx(e),f=Gx(e),d=Hx(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(x=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Ox("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),o=ch(o),o=Jf(o,e),o=Kf(o,e),a=ch(a),a=Jf(a,e),a=Kf(a,e),o=jf(o),a=jf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===_e?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_e?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+o,S=m+g+a,y=Yf(s,s.VERTEX_SHADER,v),E=Yf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(w){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(E)||"",z=D.trim(),H=O.trim(),J=P.trim(),G=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,E);else{let q=Zf(s,y,"vertex"),K=Zf(s,E,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+q+`
`+K)}else z!==""?Vt("WebGLProgram: Program Info Log:",z):(H===""||J==="")&&($=!1);$&&(w.diagnostics={runnable:G,programLog:z,vertexShader:{log:H,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(y),s.deleteShader(E),_=new ks(s,p),A=Vx(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Nx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var ev=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uh(t),e.set(t,i)),i}},uh=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function iv(n){return n===Un||n===Br||n===zr}function nv(n,t,e,i,s,r){let o=new _r,a=new hh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,A,L,w,D,O){let P=w.fog,z=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||H,J),$=f[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,lt=K!==void 0?K.length:0,C=0;z.morphAttributes.position!==void 0&&(C=1),z.morphAttributes.normal!==void 0&&(C=2),z.morphAttributes.color!==void 0&&(C=3);let B,I,F,V;if($){let At=sn[$];B=At.vertexShader,I=At.fragmentShader}else{B=_.vertexShader,I=_.fragmentShader;let At=a.getVertexShaderStage(_),Zt=a.getFragmentShaderStage(_);a.update(_,At,Zt),F=At.id,V=Zt.id}let X=n.getRenderTarget(),N=n.state.buffers.depth.getReversed(),Y=D.isInstancedMesh===!0,et=D.isBatchedMesh===!0,nt=!!_.map,rt=!!_.matcap,dt=!!G,pt=dt&&G.isPMREMTexture===!0,Ct=!!_.aoMap,St=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,qt=!!_.normalMap,Gt=!!_.displacementMap,pe=!!_.emissiveMap,ae=!!_.metalnessMap,be=!!_.roughnessMap,Je=_.anisotropy>0,W=_.clearcoat>0,_i=_.diffuseRoughness>0,Ee=_.dispersion>0,Te=_.retroreflectivity>0,vt=_.iridescence>0,ze=_.sheen>0,zt=_.transmission>0,Yt=Je&&!!_.anisotropyMap,R=W&&!!_.clearcoatMap,b=W&&!!_.clearcoatNormalMap,j=W&&!!_.clearcoatRoughnessMap,ht=_i&&!!_.diffuseRoughnessMap,ct=vt&&!!_.iridescenceMap,gt=vt&&!!_.iridescenceThicknessMap,_t=ze&&!!_.sheenColorMap,ot=ze&&!!_.sheenRoughnessMap,at=!!_.specularMap,xt=!!_.specularColorMap,It=!!_.specularIntensityMap,U=zt&&!!_.transmissionMap,st=zt&&!!_.thicknessMap,ut=!!_.gradientMap,mt=!!_.alphaMap,bt=_.alphaTest>0,Tt=!!_.alphaHash,kt=!!_.extensions,ft=Qi;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ft=n.toneMapping);let $t=pt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Dt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:B,fragmentShader:I,defines:_.defines,customVertexShaderID:F,customFragmentShaderID:V,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:et,batchingColor:et&&D._colorsTexture!==null,instancing:Y,instancingColor:Y&&D.instanceColor!==null,instancingMorph:Y&&D.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:nt,matcap:rt,envMap:dt,envMapMode:dt&&G.mapping,envMapPMREM:pt,envMapMaxLod:pt?$t.length-1:null,envMapSize:pt?$t[0].width:null,aoMap:Ct,lightMap:St,bumpMap:Ft,normalMap:qt,displacementMap:Gt,emissiveMap:pe,normalMapObjectSpace:qt&&_.normalMapType===_f,normalMapTangentSpace:qt&&_.normalMapType===$c,packedNormalMap:qt&&_.normalMapType===$c&&iv(_.normalMap.format),metalnessMap:ae,roughnessMap:be,anisotropy:Je,anisotropyMap:Yt,clearcoat:W,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:j,diffuseRoughness:_i,diffuseRoughnessMap:ht,dispersion:Ee,retroreflection:Te,iridescence:vt,iridescenceMap:ct,iridescenceThicknessMap:gt,sheen:ze,sheenColorMap:_t,sheenRoughnessMap:ot,specularMap:at,specularColorMap:xt,specularIntensityMap:It,transmission:zt,transmissionMap:U,thicknessMap:st,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Bs&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:bt,alphaHash:Tt,combine:_.combine,mapUv:nt&&d(_.map.channel),aoMapUv:Ct&&d(_.aoMap.channel),lightMapUv:St&&d(_.lightMap.channel),bumpMapUv:Ft&&d(_.bumpMap.channel),normalMapUv:qt&&d(_.normalMap.channel),displacementMapUv:Gt&&d(_.displacementMap.channel),emissiveMapUv:pe&&d(_.emissiveMap.channel),metalnessMapUv:ae&&d(_.metalnessMap.channel),roughnessMapUv:be&&d(_.roughnessMap.channel),anisotropyMapUv:Yt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&d(_.sheenRoughnessMap.channel),specularMapUv:at&&d(_.specularMap.channel),specularColorMapUv:xt&&d(_.specularColorMap.channel),specularIntensityMapUv:It&&d(_.specularIntensityMap.channel),transmissionMapUv:U&&d(_.transmissionMap.channel),thicknessMapUv:st&&d(_.thicknessMap.channel),alphaMapUv:mt&&d(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(qt||Je),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(nt||mt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:N,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:C,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:nt&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:pe&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===he,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)A.push(L),A.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(A,_),m(A,_)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function m(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let A=f[_.type],L;if(A){let w=sn[A];L=Df.clone(w.uniforms)}else L=_.uniforms;return L}function S(_,A){let L=h.get(A);return L!==void 0?++L.usedTimes:(L=new tv(n,A,_,s),l.push(L),h.set(A,L)),L}function y(_){if(--_.usedTimes===0){let A=l.indexOf(_);l[A]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:M}}function sv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function c(f,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);let S=a(f,d,p,x,g,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(f,d,p,x,g,m){let v=a(f,d,p,x,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||rv),i.length>1&&i.sort(d||td),s.length>1&&s.sort(d||td)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function ov(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ed,n.set(i,[o])):s>=r.length?(o=new ed,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new ne};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[t.id]=e,e}}}function lv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cv=0;function hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function uv(n){let t=new av,e=lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ae,o=new Ae;function a(l){let h=0,u=0,f=0,d=0,p=0,x=0,g=0,m=0,v=0,S=0,y=0,E=0,M=0,_=0,A=0,L=0;l.sort(hv);for(let D=0,O=l.length;D<O;D++){let P=l[D],z=P.color,H=P.intensity,J=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Un?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,K=e.get(P);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=G;let lt=q.getViewportCount();for(let C=0;C<lt;C++)i.sunShadowMatrix[x+C]=q.getMatrix(C),i.sunShadowCascade[x+C]=q._cascadeData[C];x+=lt,p++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,K=e.get(P);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=$,g++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(z).multiplyScalar(H),$.distance=J,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;let q=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,q.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=G,_++}v++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(z).multiplyScalar(H),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=$,S++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let q=P.shadow,K=e.get(P);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=$,m++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(H),$.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[y]=$,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==_||w.numSpotMaps!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+A-L,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=L,w.sunLength=d,w.directionalLength=g,w.pointLength=m,w.spotLength=v,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=_,w.numSpotMaps=A,i.version=cv++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let y=l[v];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function id(n){let t=new uv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function fv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new id(n),t.set(s,[a])):r>=o.length?(a=new id(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],gv=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],nd=new Ae,Vr=new Z,sh=new Z;function xv(n,t,e){let i=new jn,s=new Wt,r=new Wt,o=new ue,a=new na,c=new sa,l={},h=e.maxTextureSize,u={[di]:Ze,[Ze]:di,[he]:he},f=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:dv,fragmentShader:pv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(M,_,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Zu&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let L=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==this.type;P&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=M.length;z<H;z++){let J=M[z],G=J.shadow;if(G===void 0){Vt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Os){if(J.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ui(s.x,s.y,{format:Un,type:ki,minFilter:We,magFilter:We,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new mn(s.x,s.y,Ei),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=$i,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we}else J.isPointLight?(G.map=new qr(s.x),G.map.depthTexture=new Tr(s.x,zi)):(G.map=new ui(s.x,s.y),G.map.depthTexture=new mn(s.x,s.y,zi)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=$i,this.type===Pr?(G.map.depthTexture.compareFunction=q?Jc:Zc,G.map.depthTexture.minFilter=We,G.map.depthTexture.magFilter=We):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,A);let lt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:A.layers;for(let C=0;C<K;C++){let B=G.getCamera(C);if(J.isPointLight){let I=G.camera,F=G.matrix,V=J.distance||I.far;V!==I.far&&(I.far=V,I.updateProjectionMatrix()),Vr.setFromMatrixPosition(J.matrixWorld),I.position.copy(Vr),sh.copy(I.position),sh.add(mv[C]),I.up.copy(gv[C]),I.lookAt(sh),I.updateMatrixWorld(),F.makeTranslation(-Vr.x,-Vr.y,-Vr.z),nd.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),G._frustum.setFromProjectionMatrix(nd,I.coordinateSystem,I.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,C),n.clear();else{C===0&&(n.setRenderTarget(G.map),n.clear());let I=G.getViewport(C);o.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),O.viewport(o)}i=G.getFrustum(C),y(_,A,B,J,lt,this.type)}G.isPointLightShadow!==!0&&this.type===Os&&v(G,A),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,w,D)};function v(M,_){let A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ui(s.x,s.y,{format:Un,type:ki}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,A,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,A,d,x,null)}function S(M,_,A,L){let w=null,D=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)w=D;else if(w=A.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=w.uuid,P=_.uuid,z=l[O];z===void 0&&(z={},l[O]=z);let H=z[P];H===void 0&&(H=w.clone(),z[P]=H,_.addEventListener("dispose",E)),w=H}if(w.visible=_.visible,w.wireframe=_.wireframe,L===Os?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:u[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=A}return w}function y(M,_,A,L,w,D){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Os)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let z=t.update(M),H=M.material;if(Array.isArray(H)){let J=z.groups;for(let G=0,$=J.length;G<$;G++){let q=J[G],K=H[q.materialIndex];if(K&&K.visible){let lt=S(M,K,L,D);M.onBeforeShadow(n,M,_,A,z,lt,q),n.renderBufferDirect(A,null,z,lt,M,q),M.onAfterShadow(n,M,_,A,z,lt,q)}}}else if(H.visible){let J=S(M,H,L,D);M.onBeforeShadow(n,M,_,A,z,J,null),n.renderBufferDirect(A,null,z,J,M,null),M.onAfterShadow(n,M,_,A,z,J,null)}}let P=M.children;for(let z=0,H=P.length;z<H;z++)y(P[z],_,A,L,w,D)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let L=l[A],w=M.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function vv(n,t){function e(){let U=!1,st=new ue,ut=null,mt=new ue(0,0,0,0);return{setMask:function(bt){ut!==bt&&!U&&(n.colorMask(bt,bt,bt,bt),ut=bt)},setLocked:function(bt){U=bt},setClear:function(bt,Tt,kt,ft,$t){$t===!0&&(bt*=ft,Tt*=ft,kt*=ft),st.set(bt,Tt,kt,ft),mt.equals(st)===!1&&(n.clearColor(bt,Tt,kt,ft),mt.copy(st))},reset:function(){U=!1,ut=null,mt.set(-1,0,0,0)}}}function i(){let U=!1,st=!1,ut=null,mt=null,bt=null;return{setReversed:function(Tt){if(st!==Tt){let kt=t.get("EXT_clip_control");Tt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),st=Tt;let ft=bt;bt=null,this.setClear(ft)}},getReversed:function(){return st},setTest:function(Tt){Tt?N(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(Tt){ut!==Tt&&!U&&(n.depthMask(Tt),ut=Tt)},setFunc:function(Tt){if(st&&(Tt=Cf[Tt]),mt!==Tt){switch(Tt){case zo:n.depthFunc(n.NEVER);break;case ko:n.depthFunc(n.ALWAYS);break;case Go:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){bt!==Tt&&(bt=Tt,st&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){U=!1,ut=null,mt=null,bt=null,st=!1}}}function s(){let U=!1,st=null,ut=null,mt=null,bt=null,Tt=null,kt=null,ft=null,$t=null;return{setTest:function(Dt){U||(Dt?N(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(Dt){st!==Dt&&!U&&(n.stencilMask(Dt),st=Dt)},setFunc:function(Dt,At,Zt){(ut!==Dt||mt!==At||bt!==Zt)&&(n.stencilFunc(Dt,At,Zt),ut=Dt,mt=At,bt=Zt)},setOp:function(Dt,At,Zt){(Tt!==Dt||kt!==At||ft!==Zt)&&(n.stencilOp(Dt,At,Zt),Tt=Dt,kt=At,ft=Zt)},setLocked:function(Dt){U=Dt},setClear:function(Dt){$t!==Dt&&(n.clearStencil(Dt),$t=Dt)},reset:function(){U=!1,st=null,ut=null,mt=null,bt=null,Tt=null,kt=null,ft=null,$t=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,y=null,E=null,M=null,_=null,A=new ne(0,0,0),L=0,w=!1,D=null,O=null,P=null,z=null,H=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=$>=2);let K=null,lt={},C=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),I=new ue().fromArray(C),F=new ue().fromArray(B);function V(U,st,ut,mt){let bt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(U,Tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<ut;kt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(st+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Tt}let X={};X[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(Rs),qt(!1),Gt(Tc),N(n.CULL_FACE),St(ts);function N(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Y(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function et(U,st){return U===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===st&&f[n.READ_FRAMEBUFFER]===st?!1:(n.bindFramebuffer(n.FRAMEBUFFER,st),f[n.DRAW_FRAMEBUFFER]=st,f[n.READ_FRAMEBUFFER]=st,!0):f[U]===st?!1:(n.bindFramebuffer(U,st),f[U]=st,!0)}function nt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),f[U]||null}function rt(U,st){let ut=p,mt=!1;if(U){ut=d.get(st),ut===void 0&&(ut=[],d.set(st,ut));let bt=U.textures;if(ut.length!==bt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,kt=bt.length;Tt<kt;Tt++)ut[Tt]=n.COLOR_ATTACHMENT0+Tt;ut.length=bt.length,mt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,mt=!0);mt&&n.drawBuffers(ut)}function dt(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let pt={[es]:n.FUNC_ADD,[Ku]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};pt[Qu]=n.MIN,pt[tf]=n.MAX;let Ct={[ef]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[df]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function St(U,st,ut,mt,bt,Tt,kt,ft,$t,Dt){if(U===ts){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(N(n.BLEND),g=!0),U!==Ju){if(U!==m||Dt!==w){if((v!==es||E!==es)&&(n.blendEquation(n.FUNC_ADD),v=es,E=es),Dt)switch(U){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",U);break}else switch(U){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",U);break}S=null,y=null,M=null,_=null,A.set(0,0,0),L=0,m=U,w=Dt}return}bt=bt||st,Tt=Tt||ut,kt=kt||mt,(st!==v||bt!==E)&&(n.blendEquationSeparate(pt[st],pt[bt]),v=st,E=bt),(ut!==S||mt!==y||Tt!==M||kt!==_)&&(n.blendFuncSeparate(Ct[ut],Ct[mt],Ct[Tt],Ct[kt]),S=ut,y=mt,M=Tt,_=kt),(ft.equals(A)===!1||$t!==L)&&(n.blendColor(ft.r,ft.g,ft.b,$t),A.copy(ft),L=$t),m=U,w=!1}function Ft(U,st){U.side===he?Y(n.CULL_FACE):N(n.CULL_FACE);let ut=U.side===Ze;st&&(ut=!ut),qt(ut),U.blending===Bs&&U.transparent===!1?St(ts):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;a.setTest(mt),mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ae(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function Gt(U){U!==Yu?(N(n.CULL_FACE),U!==O&&(U===Tc?n.cullFace(n.BACK):U===$u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),O=U}function pe(U){U!==P&&(G&&n.lineWidth(U),P=U)}function ae(U,st,ut){U?(N(n.POLYGON_OFFSET_FILL),(z!==st||H!==ut)&&(z=st,H=ut,o.getReversed()&&(st=-st,ut=-ut),n.polygonOffset(st,ut))):Y(n.POLYGON_OFFSET_FILL)}function be(U){U?N(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function Je(U){U===void 0&&(U=n.TEXTURE0+J-1),K!==U&&(n.activeTexture(U),K=U)}function W(U,st,ut){ut===void 0&&(K===null?ut=n.TEXTURE0+J-1:ut=K);let mt=lt[ut];mt===void 0&&(mt={type:void 0,texture:void 0},lt[ut]=mt),(mt.type!==U||mt.texture!==st)&&(K!==ut&&(n.activeTexture(ut),K=ut),n.bindTexture(U,st||X[U]),mt.type=U,mt.texture=st)}function _i(){let U=lt[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function vt(){try{n.texSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ze(){try{n.texSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function j(){try{n.texImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ht(){try{n.texImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ct(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function gt(U,st){u[U]!==st&&(n.pixelStorei(U,st),u[U]=st)}function _t(U){I.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),I.copy(U))}function ot(U){F.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),F.copy(U))}function at(U,st){let ut=l.get(st);ut===void 0&&(ut=new WeakMap,l.set(st,ut));let mt=ut.get(U);mt===void 0&&(mt=n.getUniformBlockIndex(st,U.name),n.uniformBlockBinding(st,mt,mt),ut.set(U,mt))}function xt(U,st,ut){let bt=l.get(st).get(U);c[bt]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,ut),c[bt]=ut)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,lt={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,S=null,y=null,E=null,M=null,_=null,A=new ne(0,0,0),L=0,w=!1,D=null,O=null,P=null,z=null,H=null,I.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:Y,bindFramebuffer:et,getBoundFramebuffer:nt,drawBuffers:rt,useProgram:dt,setBlending:St,setMaterial:Ft,setFlipSided:qt,setCullFace:Gt,setLineWidth:pe,setPolygonOffset:ae,setScissorTest:be,activeTexture:Je,bindTexture:W,unbindTexture:_i,compressedTexImage2D:Ee,compressedTexImage3D:Te,texImage2D:j,texImage3D:ht,pixelStorei:gt,getParameter:ct,updateUBOMapping:at,uniformBlockBinding:xt,texStorage2D:R,texStorage3D:b,texSubImage2D:vt,texSubImage3D:ze,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:_t,viewport:ot,reset:It}}function _v(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return g?new OffscreenCanvas(R,b):xr("canvas")}function v(R,b,j){let ht=1,ct=Yt(R);if((ct.width>j||ct.height>j)&&(ht=j/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor(ht*ct.width),_t=Math.floor(ht*ct.height);f===void 0&&(f=m(gt,_t));let ot=b?m(gt,_t):f;return ot.width=gt,ot.height=_t,ot.getContext("2d").drawImage(R,0,0,gt,_t),Vt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+gt+"x"+_t+")."),ot}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function S(R){return R.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,j,ht,ct,gt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;ht&&(_t=t.get("EXT_texture_norm16"),_t||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=b;if(b===n.RED&&(j===n.FLOAT&&(ot=n.R32F),j===n.HALF_FLOAT&&(ot=n.R16F),j===n.UNSIGNED_BYTE&&(ot=n.R8),j===n.UNSIGNED_SHORT&&_t&&(ot=_t.R16_EXT),j===n.SHORT&&_t&&(ot=_t.R16_SNORM_EXT)),b===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.R8UI),j===n.UNSIGNED_SHORT&&(ot=n.R16UI),j===n.UNSIGNED_INT&&(ot=n.R32UI),j===n.BYTE&&(ot=n.R8I),j===n.SHORT&&(ot=n.R16I),j===n.INT&&(ot=n.R32I)),b===n.RG&&(j===n.FLOAT&&(ot=n.RG32F),j===n.HALF_FLOAT&&(ot=n.RG16F),j===n.UNSIGNED_BYTE&&(ot=n.RG8),j===n.UNSIGNED_SHORT&&_t&&(ot=_t.RG16_EXT),j===n.SHORT&&_t&&(ot=_t.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RG8UI),j===n.UNSIGNED_SHORT&&(ot=n.RG16UI),j===n.UNSIGNED_INT&&(ot=n.RG32UI),j===n.BYTE&&(ot=n.RG8I),j===n.SHORT&&(ot=n.RG16I),j===n.INT&&(ot=n.RG32I)),b===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),j===n.UNSIGNED_INT&&(ot=n.RGB32UI),j===n.BYTE&&(ot=n.RGB8I),j===n.SHORT&&(ot=n.RGB16I),j===n.INT&&(ot=n.RGB32I)),b===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),j===n.UNSIGNED_INT&&(ot=n.RGBA32UI),j===n.BYTE&&(ot=n.RGBA8I),j===n.SHORT&&(ot=n.RGBA16I),j===n.INT&&(ot=n.RGBA32I)),b===n.RGB&&(j===n.UNSIGNED_SHORT&&_t&&(ot=_t.RGB16_EXT),j===n.SHORT&&_t&&(ot=_t.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),b===n.RGBA){let at=gt?mr:jt.getTransfer(ct);j===n.FLOAT&&(ot=n.RGBA32F),j===n.HALF_FLOAT&&(ot=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ot=at===ce?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&_t&&(ot=_t.RGBA16_EXT),j===n.SHORT&&_t&&(ot=_t.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(R,b){let j;return R?b===null||b===zi||b===is?j=n.DEPTH24_STENCIL8:b===Ei?j=n.DEPTH32F_STENCIL8:b===zs&&(j=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===is?j=n.DEPTH_COMPONENT24:b===Ei?j=n.DEPTH_COMPONENT32F:b===zs&&(j=n.DEPTH_COMPONENT16),j}function A(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==we&&R.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);i.get(R).__ref=b,p.add(b),x.register(R,b,b)}function w(R){let b=i.get(R).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function D(R){P(R.target)}function O(R){z(R.target)}function P(R){R.removeEventListener("dispose",D),w(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function z(R){R.removeEventListener("dispose",O),w(R),$(R)}function H(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):P(b))}p.clear(),u.clear()}function J(R){let b=i.get(R);if(b.__webglInit===void 0)return;let j=R.source,ht=d.get(j);if(ht){let ct=ht[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(R),Object.keys(ht).length===0&&d.delete(j)}i.remove(R)}function G(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let j=R.source,ht=d.get(j);delete ht[b.__cacheKey],o.memory.textures--}function $(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let j=R.depthTexture;if(j&&j.renderTarget===R&&P(j),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let gt=0;gt<b.__webglFramebuffer[ct].length;gt++)n.deleteFramebuffer(b.__webglFramebuffer[ct][gt]);else n.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)n.deleteFramebuffer(b.__webglFramebuffer[ct]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=R.textures;for(let ct=0,gt=ht.length;ct<gt;ct++){let _t=i.get(ht[ct]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(ht[ct])}i.remove(R)}let q=0;function K(){q=0}function lt(){return q}function C(R){q=R}function B(){let R=q;return R>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function I(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function F(R,b){let j=i.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&j.__version!==R.version){let ht=R.image;if(ht===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{St(j,R,b);return}}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+b)}function V(R,b){let j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){St(j,R,b);return}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+b)}function X(R,b){let j=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){St(j,R,b);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+b)}function N(R,b){let j=i.get(R);if(R.version>0&&j.__version!==R.version){Ft(j,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+b)}let Y={[An]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},et={[we]:n.NEAREST,[xa]:n.NEAREST_MIPMAP_NEAREST,[kc]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[xf]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},nt={[Mf]:n.NEVER,[Kc]:n.ALWAYS,[Sf]:n.LESS,[Zc]:n.LEQUAL,[bf]:n.EQUAL,[Jc]:n.GEQUAL,[Ef]:n.GREATER,[Tf]:n.NOTEQUAL};function rt(R,b){let j=b.magFilter,ht=b.minFilter;if(b.type===Ei&&b.format!==$i&&b.format!==en&&t.has("OES_texture_float_linear")===!1&&((j!==we||ht!==we&&ht!==xa)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=we,ht=ht!==we&&ht!==We&&b.mipmaps.length>0?xa:we),n.texParameteri(R,n.TEXTURE_WRAP_S,Y[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Y[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Y[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,et[j]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,et[ht]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===we||b.minFilter!==kc&&b.minFilter!==tn||b.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function dt(R,b){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),L(b));let ht=b.source,ct=d.get(ht);ct===void 0&&(ct={},d.set(ht,ct));let gt=I(b);if(gt!==R.__cacheKey){ct[gt]===void 0&&(ct[gt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ct[gt].usedTimes++;let _t=ct[R.__cacheKey];_t!==void 0&&(ct[R.__cacheKey].usedTimes--,_t.usedTimes===0&&G(b)),R.__cacheKey=gt,R.__webglTexture=ct[gt].texture}return j}function pt(R,b,j){return Math.floor(Math.floor(R/j)/b)}function Ct(R,b,j,ht){let gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,j,ht,b.data);else{gt.sort((It,U)=>It.start-U.start);let _t=0;for(let It=1;It<gt.length;It++){let U=gt[_t],st=gt[It],ut=U.start+U.count,mt=pt(st.start,b.width,4),bt=pt(U.start,b.width,4);st.start<=ut+1&&mt===bt&&pt(st.start+st.count-1,b.width,4)===mt?U.count=Math.max(U.count,st.start+st.count-U.start):(++_t,gt[_t]=st)}gt.length=_t+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let It=0,U=gt.length;It<U;It++){let st=gt[It],ut=Math.floor(st.start/4),mt=Math.ceil(st.count/4),bt=ut%b.width,Tt=Math.floor(ut/b.width),kt=mt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Tt,kt,ft,j,ht,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function St(R,b,j){let ht=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=n.TEXTURE_3D);let ct=dt(R,b),gt=b.source;e.bindTexture(ht,R.__webglTexture,n.TEXTURE0+j);let _t=i.get(gt);if(gt.version!==_t.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ft=jt.getPrimaries(jt.workingColorSpace),$t=b.colorSpace===gi?null:jt.getPrimaries(b.colorSpace),Dt=b.colorSpace===gi||ft===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let at=v(b.image,!1,s.maxTextureSize);at=zt(b,at);let xt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),U=M(b.internalFormat,xt,It,b.normalized,b.colorSpace,b.isVideoTexture);rt(ht,b);let st,ut=b.mipmaps,mt=b.isVideoTexture!==!0,bt=_t.__version===void 0||ct===!0,Tt=gt.dataReady,kt=A(b,at);if(b.isDepthTexture)U=_(b.format===en,b.type),bt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,U,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,U,at.width,at.height,0,xt,It,null));else if(b.isDataTexture)if(ut.length>0){mt&&bt&&e.texStorage2D(n.TEXTURE_2D,kt,U,ut[0].width,ut[0].height);for(let ft=0,$t=ut.length;ft<$t;ft++)st=ut[ft],mt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,xt,It,st.data):e.texImage2D(n.TEXTURE_2D,ft,U,st.width,st.height,0,xt,It,st.data);b.generateMipmaps=!1}else mt?(bt&&e.texStorage2D(n.TEXTURE_2D,kt,U,at.width,at.height),Tt&&Ct(b,at,xt,It)):e.texImage2D(n.TEXTURE_2D,0,U,at.width,at.height,0,xt,It,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){mt&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,U,ut[0].width,ut[0].height,at.depth);for(let ft=0,$t=ut.length;ft<$t;ft++)if(st=ut[ft],b.format!==mi)if(xt!==null)if(mt){if(Tt)if(b.layerUpdates.size>0){let Dt=ih(st.width,st.height,b.format,b.type);for(let At of b.layerUpdates){let Zt=st.data.subarray(At*Dt/st.data.BYTES_PER_ELEMENT,(At+1)*Dt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,At,st.width,st.height,1,xt,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,at.depth,xt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,U,st.width,st.height,at.depth,0,st.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,at.depth,xt,It,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,U,st.width,st.height,at.depth,0,xt,It,st.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{mt&&bt&&e.texStorage2D(n.TEXTURE_2D,kt,U,ut[0].width,ut[0].height);for(let ft=0,$t=ut.length;ft<$t;ft++)st=ut[ft],b.format!==mi?xt!==null?mt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,xt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,U,st.width,st.height,0,st.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,st.width,st.height,xt,It,st.data):e.texImage2D(n.TEXTURE_2D,ft,U,st.width,st.height,0,xt,It,st.data)}else if(b.isDataArrayTexture)if(mt){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,U,at.width,at.height,at.depth),Tt)if(b.layerUpdates.size>0){let ft=ih(at.width,at.height,b.format,b.type);for(let $t of b.layerUpdates){let Dt=at.data.subarray($t*ft/at.data.BYTES_PER_ELEMENT,($t+1)*ft/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,at.width,at.height,1,xt,It,Dt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,It,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,at.width,at.height,at.depth,0,xt,It,at.data);else if(b.isData3DTexture)mt?(bt&&e.texStorage3D(n.TEXTURE_3D,kt,U,at.width,at.height,at.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,It,at.data)):e.texImage3D(n.TEXTURE_3D,0,U,at.width,at.height,at.depth,0,xt,It,at.data);else if(b.isFramebufferTexture){if(bt)if(mt)e.texStorage2D(n.TEXTURE_2D,kt,U,at.width,at.height);else{let ft=at.width,$t=at.height;for(let Dt=0;Dt<kt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,U,ft,$t,0,xt,It,null),ft>>=1,$t>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ft){ft.appendChild(at),u.add(b),ft.onpaint=Zt=>{let Ue=Zt.changedElements;for(let Pi of u)Ue.includes(Pi.image)&&(Pi.needsUpdate=!0)},ft.requestPaint();return}let $t;try{$t=ft.getElementImageDefaultSize(at)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;ft.requestPaint();return}let Dt=Math.ceil($t.width),At=Math.ceil($t.height);if(Dt===0||At===0)return;(bt||R.__width!==Dt||R.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,At,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,at,{width:Dt,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(mt&&bt){let ft=Yt(ut[0]);e.texStorage2D(n.TEXTURE_2D,kt,U,ft.width,ft.height)}for(let ft=0,$t=ut.length;ft<$t;ft++)st=ut[ft],mt?Tt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,xt,It,st):e.texImage2D(n.TEXTURE_2D,ft,U,xt,It,st);b.generateMipmaps=!1}else if(mt){if(bt){let ft=Yt(at);e.texStorage2D(n.TEXTURE_2D,kt,U,ft.width,ft.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,It,at)}else e.texImage2D(n.TEXTURE_2D,0,U,xt,It,at);S(b)&&b.mipmapsAutoUpdate===!0&&y(ht),_t.__version=gt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ft(R,b,j){if(b.image.length!==6)return;let ht=dt(R,b),ct=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+j);let gt=i.get(ct);if(ct.version!==gt.__version||ht===!0){e.activeTexture(n.TEXTURE0+j);let _t=jt.getPrimaries(jt.workingColorSpace),ot=b.colorSpace===gi?null:jt.getPrimaries(b.colorSpace),at=b.colorSpace===gi||_t===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let xt=b.isCompressedTexture||b.image[0].isCompressedTexture,It=b.image[0]&&b.image[0].isDataTexture,U=[];for(let At=0;At<6;At++)!xt&&!It?U[At]=v(b.image[At],!0,s.maxCubemapSize):U[At]=It?b.image[At].image:b.image[At],U[At]=zt(b,U[At]);let st=U[0],ut=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),bt=M(b.internalFormat,ut,mt,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,kt=gt.__version===void 0||ht===!0,ft=ct.dataReady,$t=A(b,st);rt(n.TEXTURE_CUBE_MAP,b);let Dt;if(b.isDepthTexture){if(bt=_(b.format===en,b.type),kt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,st.width,st.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,bt,st.width,st.height,0,ut,mt,null)}else if(xt){Tt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,bt,st.width,st.height);for(let At=0;At<6;At++){Dt=U[At].mipmaps;for(let Zt=0;Zt<Dt.length;Zt++){let Ue=Dt[Zt];b.format!==mi?ut!==null?Tt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,0,0,Ue.width,Ue.height,ut,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,bt,Ue.width,Ue.height,0,Ue.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,0,0,Ue.width,Ue.height,ut,mt,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,bt,Ue.width,Ue.height,0,ut,mt,Ue.data)}}}else{if(Dt=b.mipmaps,Tt&&kt){Dt.length>0&&$t++;let At=Yt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,bt,At.width,At.height)}for(let At=0;At<6;At++)if(It){Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,U[At].width,U[At].height,ut,mt,U[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,bt,U[At].width,U[At].height,0,ut,mt,U[At].data);for(let Zt=0;Zt<Dt.length;Zt++){let Pi=Dt[Zt].image[At].image;Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,0,0,Pi.width,Pi.height,ut,mt,Pi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,bt,Pi.width,Pi.height,0,ut,mt,Pi.data)}}else{Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ut,mt,U[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,bt,ut,mt,U[At]);for(let Zt=0;Zt<Dt.length;Zt++){let Ue=Dt[Zt];Tt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,0,0,ut,mt,Ue.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,bt,ut,mt,Ue.image[At])}}}S(b)&&b.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),gt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function qt(R,b,j,ht,ct,gt){let _t=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),at=M(j.internalFormat,_t,ot,j.normalized,j.colorSpace),xt=i.get(b),It=i.get(j);if(It.__renderTarget=b,!xt.__hasExternalTextures){let U=Math.max(1,b.width>>gt),st=Math.max(1,b.height>>gt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,gt,at,U,st,b.depth,0,_t,ot,null):e.texImage2D(ct,gt,at,U,st,0,_t,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,ct,It.__webglTexture,0,Te(b)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,ct,It.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(R,b,j){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let ht=b.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,gt=_(b.stencilBuffer,ct),_t=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(b),gt,b.width,b.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(b),gt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,gt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,R)}else{let ht=b.textures;for(let ct=0;ct<ht.length;ct++){let gt=ht[ct],_t=r.convert(gt.format,gt.colorSpace),ot=r.convert(gt.type),at=M(gt.internalFormat,_t,ot,gt.normalized,gt.colorSpace);vt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(b),at,b.width,b.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(b),at,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,at,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(R,b,j){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(b.depthTexture);ct.__renderTarget=b;let gt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!ct.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),ht?N(b.depthTexture,0):F(b.depthTexture,0);let _t=ct.__webglTexture,ot=Te(b),at=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,xt=b.depthTexture.format===en?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===$i)vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,at,_t,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,xt,at,_t,0);else if(b.depthTexture.format===en)vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,at,_t,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,xt,at,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(R){let b=i.get(R),j=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=ht}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(j)for(let ht=0;ht<6;ht++)pe(b.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?pe(b.__webglFramebuffer[0],R,0):pe(b.__webglFramebuffer,R,0);else if(j){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=n.createRenderbuffer(),Gt(b.__webglDepthbuffer[ht],R,!1);else{let ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Gt(b.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,b,j){let ht=i.get(R);b!==void 0&&qt(ht.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ae(R)}function Je(R){let b=R.texture,j=i.get(R),ht=i.get(b);R.addEventListener("dispose",O),L(R);let ct=R.textures,gt=R.isWebGLCubeRenderTarget===!0,_t=ct.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=b.version,o.memory.textures++),gt){j.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps.length>0){j.__webglFramebuffer[ot]=[];for(let at=0;at<b.mipmaps.length;at++)j.__webglFramebuffer[ot][at]=n.createFramebuffer()}else j.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(b.mipmaps.length>0){j.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)j.__webglFramebuffer[ot]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ot=0,at=ct.length;ot<at;ot++){let xt=i.get(ct[ot]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ot=0;ot<ct.length;ot++){let at=ct[ot];j.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ot]);let xt=r.convert(at.format,at.colorSpace),It=r.convert(at.type),U=M(at.internalFormat,xt,It,at.normalized,at.colorSpace,R.isXRRenderTarget===!0),st=Te(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,j.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(j.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),rt(n.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)qt(j.__webglFramebuffer[ot][at],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,at);else qt(j.__webglFramebuffer[ot],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);S(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let ot=0,at=ct.length;ot<at;ot++){let xt=ct[ot],It=i.get(xt),U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,It.__webglTexture),rt(U,xt),qt(j.__webglFramebuffer,R,xt,n.COLOR_ATTACHMENT0+ot,U,0),S(xt)&&y(U)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,ht.__webglTexture),rt(ot,b),b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)qt(j.__webglFramebuffer[at],R,b,n.COLOR_ATTACHMENT0,ot,at);else qt(j.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,ot,0);S(b)?y(ot):b.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ae(R)}function W(R){let b=R.textures;for(let j=0,ht=b.length;j<ht;j++){let ct=b[j];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let gt=E(R),_t=i.get(ct).__webglTexture;e.bindTexture(gt,_t),y(gt),e.unbindTexture()}}}let _i=[];function Ee(R){if(R.samples>0){if(vt(R)===!1){let b=R.textures,j=R.width,ht=R.height,ct=n.COLOR_BUFFER_BIT,gt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(R),ot=b.length>1;if(ot)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let It=i.get(b[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,j,ht,0,0,j,ht,ct,n.NEAREST),c===!0&&(_i.length=0,_i.push(n.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_i.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_i))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let It=i.get(b[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Te(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function zt(R,b){let j=R.colorSpace,ht=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==Jn&&j!==gi&&(jt.getTransfer(j)===ce?(ht!==mi||ct!==pi)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",j)),b}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=K,this.getTextureUnits=lt,this.setTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=N,this.rebindTextures=be,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=vt,this.dispose=H}function yv(n,t){function e(i,s=gi){let r,o=jt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===_a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ya)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gc)return n.BYTE;if(i===Hc)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===va)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===qc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===mi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===en)return n.DEPTH_STENCIL;if(i===Yc)return n.RED;if(i===Ma)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===Sa)return n.RG_INTEGER;if(i===ba)return n.RGBA_INTEGER;if(i===Dr||i===Ur||i===Fr||i===Or)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===Ta||i===Aa||i===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Br||i===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ra||i===Ca)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pa)return r.COMPRESSED_R11_EAC;if(i===La)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Br)return r.COMPRESSED_RG11_EAC;if(i===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Da||i===Ua||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ga||i===Ha||i===Va||i===Wa||i===qa||i===Xa||i===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ua)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Za||i===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$a)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ka||i===ja||i===zr||i===Qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new re({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new fh,m={},v=e.getContextAttributes(),S=null,y=null,E=[],M=[],_=new Wt,A=null,L=null,w=new Ye;w.viewport=new ue;let D=new Ye;D.viewport=new ue;let O=[w,D],P=new ga,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let F=E[I];return F===void 0&&(F=new Ps,E[I]=F),F.getTargetRaySpace()},this.getControllerGrip=function(I){let F=E[I];return F===void 0&&(F=new Ps,E[I]=F),F.getGripSpace()},this.getHand=function(I){let F=E[I];return F===void 0&&(F=new Ps,E[I]=F),F.getHandSpace()};function J(I){let F=M.indexOf(I.inputSource);if(F===-1)return;let V=E[F];V!==void 0&&(V.update(I.inputSource,I.frame,l||o),V.dispatchEvent({type:I.type,data:I.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let I=0;I<E.length;I++){let F=M[I];F!==null&&(M[I]=null,E[I].disconnect(F))}z=null,H=null,g.reset();for(let I in m)delete m[I];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,y=null,B.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),L!==null){let I=L.camera;I.fov=L.fov,I.zoom=L.zoom,I.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,X=null,N=null;v.depth&&(N=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=v.stencil?en:$i,X=v.stencil?is:zi);let Y={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ui(f.textureWidth,f.textureHeight,{format:mi,type:pi,depthTexture:new mn(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ui(d.framebufferWidth,d.framebufferHeight,{format:mi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(I){for(let F=0;F<I.removed.length;F++){let V=I.removed[F],X=M.indexOf(V);X>=0&&(M[X]=null,E[X].disconnect(V))}for(let F=0;F<I.added.length;F++){let V=I.added[F],X=M.indexOf(V);if(X===-1){for(let Y=0;Y<E.length;Y++)if(Y>=M.length){M.push(V),X=Y;break}else if(M[Y]===null){M[Y]=V,X=Y;break}if(X===-1)break}let N=E[X];N&&N.connect(V)}}function q(I,F){F===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(F.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let F=I.near,V=I.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&(V=g.depthFar)),P.near=D.near=w.near=F,P.far=D.far=w.far=V,(z!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,H=P.far),P.layers.mask=I.layers.mask|6,w.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let X=I.parent,N=P.cameras;q(P,X);for(let Y=0;Y<N.length;Y++)q(N[Y],X);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),L===null&&I.isPerspectiveCamera&&(L={camera:I,fov:I.fov,zoom:I.zoom}),K(I,P,X)};function K(I,F,V){V===null?I.matrix.copy(F.matrixWorld):(I.matrix.copy(V.matrixWorld),I.matrix.invert(),I.matrix.multiply(F.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(F.projectionMatrix),I.projectionMatrixInverse.copy(F.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=$o*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(I){c=I,f!==null&&(f.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(I){return m[I]};let lt=null;function C(I,F){if(h=F.getViewerPose(l||o),p=F,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let X=!1;V.length!==P.cameras.length&&(P.cameras.length=0,X=!0);for(let nt=0;nt<V.length;nt++){let rt=V[nt],dt=null;if(d!==null)dt=d.getViewport(rt);else{let Ct=u.getViewSubImage(f,rt);dt=Ct.viewport,nt===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let pt=O[nt];pt===void 0&&(pt=new Ye,pt.layers.enable(nt),pt.viewport=new ue,O[nt]=pt),pt.matrix.fromArray(rt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(rt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),nt===0&&(P.matrix.copy(pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),X===!0&&P.cameras.push(pt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let nt=u.getDepthInformation(V[0]);nt&&nt.isValid&&nt.texture&&g.init(nt,s.renderState)}if(N&&N.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let nt=0;nt<V.length;nt++){let rt=V[nt].camera;if(rt){let dt=m[rt];dt||(dt=new Ar,m[rt]=dt);let pt=u.getCameraImage(rt);dt.sourceTexture=pt}}}}for(let V=0;V<E.length;V++){let X=M[V],N=E[V];X!==null&&N!==void 0&&N.update(X,F,l||o)}lt&&lt(I,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),p=null}let B=new sd;B.setAnimationLoop(C),this.setAnimationLoop=function(I){lt=I},this.dispose=function(){}}},bv=new Ae,pd=new Xt;pd.set(-1,0,0,0,1,0,0,0,1);function Ev(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Qc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,S):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tv(n,t,e,i){let s={},r={};function o(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let S=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let A=y[M];if(Array.isArray(A))for(let L=0,w=A.length;L<w;L++)h(A[L],M,L,E);else h(A,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,y,E){if(f(v,S,y,E)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let L=0;L<_.length;L++){let w=_[L],D=x(w,!0);u(w,v.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,E){let M=v.value,_=S+"_"+y;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let A=E[_],L=!1;for(let w=0;w<M.length;w++)d(M[w],A,w)===!0&&(L=!0);return L}return d(M,E,_)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,E=16;for(let _=0,A=S.length;_<A;_++){let L=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,D=L.length;w<D;w++){let O=L[w],P=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(S[_])||Array.isArray(O.value),H=y;for(let G=0,$=P.length;G<$;G++){let q=P[G],K=x(q,z),lt=y%E,C=lt%K.boundary,B=lt+C;y+=C,B!==0&&E-B<K.storage&&(y+=E-B),G===0&&(H=y),y+=K.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((y-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function wv(){return nn===null&&(nn=new Ds(Av,16,16,Un,ki),nn.name="DFG_LUT",nn.minFilter=We,nn.magFilter=We,nn.wrapS=Si,nn.wrapT=Si,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var al=class{constructor(t={}){let{canvas:e=Af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,g=new Set([ba,Sa,Ma]),m=new Set([pi,zi,zs,is,_a,ya]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,_=[],A=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,O=null,P=null,z=null,H=null;this._outputColorSpace=hi;let J=0,G=0,$=null,q=-1,K=null,lt=new ue,C=new ue,B=null,I=new ne(0),F=0,V=e.width,X=e.height,N=1,Y=null,et=null,nt=new ue(0,0,V,X),rt=new ue(0,0,V,X),dt=!1,pt=new jn,Ct=new ea,St=!1,Ft=!1,qt=new Ae,Gt=new Z,pe=new ue,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Je(){return $===null?N:1}let W=i;function _i(T,k){return e.getContext(T,k)}let Ee,Te,vt,ze,zt,Yt,R,b,j,ht,ct,gt,_t,ot,at,xt,It,U,st,ut,mt,bt,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",At,!1),W===null){let k="webgl2";if(W=_i(k,T),W===null)throw _i(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Bt("WebGLRenderer: "+T.message),T}function kt(){Ee=new B1(W),Ee.init(),mt=new yv(W,Ee),Te=new w1(W,Ee,t,mt),vt=new vv(W,Ee),Te.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),z=W.createFramebuffer(),H=W.createFramebuffer(),ze=new G1(W),zt=new sv,Yt=new _v(W,Ee,vt,zt,Te,mt,ze),R=new O1(w),b=new k0(W),bt=new T1(W,b),j=new z1(W,b,ze,bt),ht=new V1(W,j,b,bt,ze),U=new H1(W,Te,Yt),at=new R1(zt),ct=new nv(w,R,Ee,Te,bt,at),gt=new Ev(w,zt),_t=new ov,ot=new fv(Ee),It=new E1(w,R,vt,ht,p,c),xt=new xv(w,ht,Te),Tt=new Tv(W,ze,Te,vt),st=new A1(W,Ee,ze),ut=new k1(W,Ee,ze),ze.programs=ct.programs,w.capabilities=Te,w.extensions=Ee,w.properties=zt,w.renderLists=_t,w.shadowMap=xt,w.state=vt,w.info=ze}x!==pi&&(L=new q1(x,e.width,e.height,a,s,r));let ft=new dh(w,W);this.xr=ft,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=Ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T===void 0||T===N||(N=T,this.setSize(V,X,!1))},this.getSize=function(T){return T.set(V,X)},this.setSize=function(T,k,it=!0){if(ft.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,X=k,e.width=Math.floor(T*N),e.height=Math.floor(k*N),it===!0&&(e.style.width=T+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*N,X*N).floor()},this.setDrawingBufferSize=function(T,k,it){V=T,X=k,N=it,e.width=Math.floor(T*it),e.height=Math.floor(k*it),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===pi){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,k,it,Q){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,k,it,Q),vt.viewport(lt.copy(nt).multiplyScalar(Je()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,k,it,Q){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,k,it,Q),vt.scissor(C.copy(rt).multiplyScalar(Je()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){vt.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,it=!0){let Q=0;if(T){let tt=!1;if($!==null){let yt=$.texture.format;tt=g.has(yt)}if(tt){let yt=$.texture.type,Pt=m.has(yt),Mt=It.getClearColor(),Rt=It.getClearAlpha(),Ut=Mt.r,Ht=Mt.g,Qt=Mt.b;Pt?(v[0]=Ut,v[1]=Ht,v[2]=Qt,v[3]=Rt,W.clearBufferuiv(W.COLOR,0,v)):(S[0]=Ut,S[1]=Ht,S[2]=Qt,S[3]=Rt,W.clearBufferiv(W.COLOR,0,S))}else Q|=W.COLOR_BUFFER_BIT}k&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L!==null&&L.dispose(),It.dispose(),_t.dispose(),ot.dispose(),Yt.dispose(),zt.dispose(),R.dispose(),ht.dispose(),j.dispose(),bt.dispose(),Tt.dispose(),ct.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",$h),ft.removeEventListener("sessionend",Zh),Hn.stop()};function $t(T){T.preventDefault(),vr("WebGLRenderer: Context Lost."),D=!0}function Dt(){vr("WebGLRenderer: Context Restored."),D=!1;let T=ze.autoReset,k=xt.enabled,it=xt.autoUpdate,Q=xt.needsUpdate,tt=xt.type;kt(),ze.autoReset=T,xt.enabled=k,xt.autoUpdate=it,xt.needsUpdate=Q,xt.type=tt}function At(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let k=T.target;k.removeEventListener("dispose",Zt),Ue(k)}function Ue(T){Pi(T),zt.remove(T)}function Pi(T){let k=zt.get(T).programs;k!==void 0&&(k.forEach(function(it){ct.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,it,Q,tt,yt){k===null&&(k=ae);let Pt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Mt=jp(T,k,it,Q,tt);vt.setMaterial(Q,Pt);let Rt=it.index,Ut=1;if(Q.wireframe===!0){if(Rt=j.getWireframeAttribute(it),Rt===void 0)return;Ut=2}let Ht=it.drawRange,Qt=it.attributes.position,Nt=Ht.start*Ut,Kt=(Ht.start+Ht.count)*Ut;yt!==null&&(Nt=Math.max(Nt,yt.start*Ut),Kt=Math.min(Kt,(yt.start+yt.count)*Ut)),Rt!==null?(Nt=Math.max(Nt,0),Kt=Math.min(Kt,Rt.count)):Qt!=null&&(Nt=Math.max(Nt,0),Kt=Math.min(Kt,Qt.count));let Re=Kt-Nt;if(Re<0||Re===1/0)return;bt.setup(tt,Q,Mt,it,Rt);let xe,me=st;if(Rt!==null&&(xe=b.get(Rt),me=ut,me.setIndex(xe)),tt.isMesh)Q.wireframe===!0?(vt.setLineWidth(Q.wireframeLinewidth*Je()),me.setMode(W.LINES)):me.setMode(W.TRIANGLES);else if(tt.isLine){let Ke=Q.linewidth;Ke===void 0&&(Ke=1),vt.setLineWidth(Ke*Je()),tt.isLineSegments?me.setMode(W.LINES):tt.isLineLoop?me.setMode(W.LINE_LOOP):me.setMode(W.LINE_STRIP)}else tt.isPoints?me.setMode(W.POINTS):tt.isSprite&&me.setMode(W.TRIANGLES);if(tt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))me.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Ke=tt._multiDrawStarts,Lt=tt._multiDrawCounts,ii=tt._multiDrawCount,le=Rt?b.get(Rt).bytesPerElement:1,Vn=zt.get(Q).currentProgram.getUniforms();for(let je=0;je<ii;je++)Vn.setValue(W,"_gl_DrawID",je),me.render(Ke[je]/le,Lt[je])}else if(tt.isInstancedMesh)me.renderInstances(Nt,Re,tt.count);else if(it.isInstancedBufferGeometry){let Ke=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Lt=Math.min(it.instanceCount,Ke);me.renderInstances(Nt,Re,Lt)}else me.render(Nt,Re)};function Yh(T,k,it,Q){O!==null&&T.isNodeMaterial&&O.setObject(Q,T),St===!0&&at.setState(T,it,!1),T.transparent===!0&&T.side===he&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,sr(T,k,Q),T.side=di,T.needsUpdate=!0,sr(T,k,Q),T.side=he):sr(T,k,Q)}this.compile=function(T,k,it=null){it===null&&(it=T),O!==null&&O.renderStart(T,k,it),M=ot.get(it),M.init(k),A.push(M),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),T!==it&&T.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ft=this.localClippingEnabled,St=at.init(this.clippingPlanes,Ft),St===!0&&at.setGlobalState(this.clippingPlanes,k),O!==null&&xt.render(M.state.shadowsArray,it,k);let Q=new Set;return T.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let yt=tt.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let Mt=yt[Pt];Yh(Mt,it,k,tt),Q.add(Mt)}else Yh(yt,it,k,tt),Q.add(yt)}),M=A.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(T,k,it=null){let Q=this.compile(T,k,it);return new Promise(tt=>{function yt(){if(Q.forEach(function(Pt){let Rt=zt.get(Pt).currentProgram;(Rt===void 0||Rt.isReady())&&Q.delete(Pt)}),Q.size===0){tt(T);return}setTimeout(yt,10)}Ee.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Bl=null;function Jp(T){Bl&&Bl(T)}function $h(){Hn.stop()}function Zh(){Hn.start()}let Hn=new sd;Hn.setAnimationLoop(Jp),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(T){Bl=T,ft.setAnimationLoop(T),T===null?Hn.stop():Hn.start()},ft.addEventListener("sessionstart",$h),ft.addEventListener("sessionend",Zh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,k);let it=ft.enabled===!0&&ft.isPresenting===!0,Q=L!==null&&($===null||it)&&L.begin(w,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,k,$),M=ot.get(T,A.length),M.init(k),M.state.textureUnits=Yt.getTextureUnits(),A.push(M),qt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ct.setFromArrayCamera(k):pt.setFromProjectionMatrix(qt,bi,k.reversedDepth),Ft=this.localClippingEnabled,St=at.init(this.clippingPlanes,Ft),E=_t.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Pt=w.xr.getDepthSensingMesh();Pt!==null&&zl(Pt,k,-1/0,w.sortObjects)}zl(T,k,0,w.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),w.sortObjects===!0&&E.sort(Y,et),be=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,be&&It.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&at.beginShadows();let tt=M.state.shadowsArray;if(xt.render(tt,T,k),St===!0&&at.endShadows(),(Q&&L.hasRenderPass())===!1){let Pt=E.opaque,Mt=E.transmissive;if(M.setupLights(),k.isArrayCamera){let Rt=k.cameras;if(Mt.length>0)for(let Ut=0,Ht=Rt.length;Ut<Ht;Ut++){let Qt=Rt[Ut];Kh(Pt,Mt,T,Qt)}be&&It.render(T);for(let Ut=0,Ht=Rt.length;Ut<Ht;Ut++){let Qt=Rt[Ut];Jh(E,T,Qt,Qt.viewport)}}else Mt.length>0&&Kh(Pt,Mt,T,k),be&&It.render(T),Jh(E,T,k)}$!==null&&G===0&&(Yt.updateMultisampleRenderTarget($),Yt.updateRenderTargetMipmap($)),Q&&L.end(w),T.isScene===!0&&T.onAfterRender(w,T,k),bt.resetDefaultState(),q=-1,K=null,A.pop(),A.length>0?(M=A[A.length-1],Yt.setTextureUnits(M.state.textureUnits),St===!0&&at.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function zl(T,k,it,Q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Pt=k.isArrayCamera?Ct:pt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){Q&&pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(qt);let Mt=ht.update(T),Rt=T.material;Rt.visible&&E.push(T,Mt,Rt,it,pe.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=k.isArrayCamera?Ct:pt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let Mt=ht.update(T),Rt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pe.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),pe.copy(Mt.boundingSphere.center)),pe.applyMatrix4(T.matrixWorld).applyMatrix4(qt)),Array.isArray(Rt)){let Ut=Mt.groups;for(let Ht=0,Qt=Ut.length;Ht<Qt;Ht++){let Nt=Ut[Ht],Kt=Rt[Nt.materialIndex];Kt&&Kt.visible&&E.push(T,Mt,Kt,it,pe.z,Nt,k)}}else Rt.visible&&E.push(T,Mt,Rt,it,pe.z,null,k)}}}let yt=T.children;for(let Pt=0,Mt=yt.length;Pt<Mt;Pt++)zl(yt[Pt],k,it,Q)}function Jh(T,k,it,Q){let{opaque:tt,transmissive:yt,transparent:Pt}=T;M.setupLightsView(it),St===!0&&at.setGlobalState(w.clippingPlanes,it),Q&&vt.viewport(lt.copy(Q)),tt.length>0&&so(tt,k,it),yt.length>0&&so(yt,k,it),Pt.length>0&&so(Pt,k,it),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Kh(T,k,it,Q){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Nt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new ui(1,1,{generateMipmaps:!0,type:Nt?ki:pi,minFilter:tn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let yt=M.state.transmissionRenderTarget[Q.id],Pt=Q.viewport||lt;yt.setSize(Pt.z*w.transmissionResolutionScale,Pt.w*w.transmissionResolutionScale);let Mt=w.getRenderTarget(),Rt=w.getActiveCubeFace(),Ut=w.getActiveMipmapLevel();w.setRenderTarget(yt),w.getClearColor(I),F=w.getClearAlpha(),F<1&&w.setClearColor(16777215,.5),w.clear(),be&&It.render(it);let Ht=w.toneMapping;w.toneMapping=Qi;let Qt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),St===!0&&at.setGlobalState(w.clippingPlanes,Q),so(T,it,Q),Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Kt=0,Re=k.length;Kt<Re;Kt++){let xe=k[Kt],{object:me,geometry:Ke,material:Lt,group:ii}=xe;if(Lt.side===he&&me.layers.test(Q.layers)){let le=Lt.side;Lt.side=Ze,Lt.needsUpdate=!0,jh(me,it,Q,Ke,Lt,ii),Lt.side=le,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Yt.updateMultisampleRenderTarget(yt),Yt.updateRenderTargetMipmap(yt))}w.setRenderTarget(Mt,Rt,Ut),w.setClearColor(I,F),Qt!==void 0&&(Q.viewport=Qt),w.toneMapping=Ht}function so(T,k,it){let Q=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,yt=T.length;tt<yt;tt++){let Pt=T[tt],{object:Mt,geometry:Rt,group:Ut}=Pt,Ht=Pt.material;Ht.allowOverride===!0&&Q!==null&&(Ht=Q),Mt.layers.test(it.layers)&&jh(Mt,k,it,Rt,Ht,Ut)}}function jh(T,k,it,Q,tt,yt){O!==null&&tt.isNodeMaterial&&O.setObject(T,tt),T.onBeforeRender(w,k,it,Q,tt,yt),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),tt.onBeforeRender(w,k,it,Q,T,yt),tt.transparent===!0&&tt.side===he&&tt.forceSinglePass===!1?(tt.side=Ze,tt.needsUpdate=!0,w.renderBufferDirect(it,k,Q,tt,T,yt),tt.side=di,tt.needsUpdate=!0,w.renderBufferDirect(it,k,Q,tt,T,yt),tt.side=he):w.renderBufferDirect(it,k,Q,tt,T,yt),T.onAfterRender(w,k,it,Q,tt,yt)}function Qh(T){let k=0;for(let it of T)it.texture!==null&&k++;return k}function sr(T,k,it){k.isScene!==!0&&(k=ae);let Q=zt.get(T),tt=M.state.lights,yt=M.state.shadowsArray,Pt=tt.state.version,Mt=ct.getParameters(T,tt.state,yt,k,it,M.state.lightProbeGridArray),Rt=ct.getProgramCacheKey(Mt),Ut=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=R.get(T.envMap||Q.environment,Ht),Q.envMapRotation=Q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Zt),Ut=new Map,Q.programs=Ut,Q.programVariants=new Map);let Qt=Ut.get(Rt);if(Qt!==void 0){if(Q.currentProgram===Qt&&Q.lightsStateVersion===Pt)return eu(T,Mt),Qt}else Mt.uniforms=ct.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,it,Mt),T.onBeforeCompile(Mt,w),Qt=ct.acquireProgram(Mt,Rt),Ut.set(Rt,Qt),Q.uniforms=Mt.uniforms;let Nt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=at.uniform),eu(T,Mt),Q.needsLights=t0(T),Q.lightsStateVersion=Pt,Q.needsLights&&(Nt.ambientLightColor.value=tt.state.ambient,Nt.sunLights.value=tt.state.sun,Nt.sunLightShadows.value=tt.state.sunShadow,Nt.directionalLights.value=tt.state.directional,Nt.directionalLightShadows.value=tt.state.directionalShadow,Nt.spotLights.value=tt.state.spot,Nt.spotLightShadows.value=tt.state.spotShadow,Nt.rectAreaLights.value=tt.state.rectArea,Nt.ltc_1.value=tt.state.rectAreaLTC1,Nt.ltc_2.value=tt.state.rectAreaLTC2,Nt.pointLights.value=tt.state.point,Nt.pointLightShadows.value=tt.state.pointShadow,Nt.hemisphereLights.value=tt.state.hemi,Nt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Nt.sunShadowCascade.value=tt.state.sunShadowCascade,Nt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Nt.spotLightMatrix.value=tt.state.spotLightMatrix,Nt.spotLightMap.value=tt.state.spotLightMap,Nt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Qh(M.state.lightProbeGridArray),Q.currentProgram=Qt,Q.uniformsList=null,Qt}function Kp(T,k,it,Q,tt){let yt=zt.get(T),Pt=yt.currentProgram.id+","+Q+","+tt,Mt=yt.programVariants.get(Pt);return Mt===void 0?(Mt=sr(T,k,it),yt.programVariants.set(Pt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=Q,yt.toneMapping=tt),Mt}function tu(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function eu(T,k){let it=zt.get(T);it.outputColorSpace=k.outputColorSpace,it.batching=k.batching,it.batchingColor=k.batchingColor,it.instancing=k.instancing,it.instancingColor=k.instancingColor,it.instancingMorph=k.instancingMorph,it.skinning=k.skinning,it.morphTargets=k.morphTargets,it.morphNormals=k.morphNormals,it.morphColors=k.morphColors,it.morphTargetsCount=k.morphTargetsCount,it.numClippingPlanes=k.numClippingPlanes,it.numIntersection=k.numClipIntersection,it.vertexAlphas=k.vertexAlphas,it.vertexTangents=k.vertexTangents,it.toneMapping=k.toneMapping}function jp(T,k,it,Q,tt){k.isScene!==!0&&(k=ae),Yt.resetTextureUnits();let yt=k.fog,Pt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,Mt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:jt.workingColorSpace,Rt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ut=R.get(Q.envMap||Pt,Rt),Ht=Q.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Qt=!!it.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Nt=!!it.morphAttributes.position,Kt=!!it.morphAttributes.normal,Re=!!it.morphAttributes.color,xe=Qi;Q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xe=w.toneMapping);let me=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ke=me!==void 0?me.length:0,Lt=zt.get(Q),ii=M.state.lights;if(St===!0&&(Ft===!0||T!==K)){let Me=T===K&&Q.id===q;at.setState(Q,T,Me)}let le=!1,Vn=!1;Q.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==ii.state.version||tt.isBatchedMesh&&Lt.batching===!1||!tt.isBatchedMesh&&Lt.batching===!0||tt.isBatchedMesh&&Lt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Lt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Lt.instancing===!1||!tt.isInstancedMesh&&Lt.instancing===!0||tt.isSkinnedMesh&&Lt.skinning===!1||!tt.isSkinnedMesh&&Lt.skinning===!0||tt.isInstancedMesh&&Lt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Lt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Lt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Lt.instancingMorph===!1&&tt.morphTexture!==null||Lt.envMap!==Ut||Q.fog===!0&&Lt.fog!==yt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Ht||Lt.vertexTangents!==Qt||Lt.morphTargets!==Nt||Lt.morphNormals!==Kt||Lt.morphColors!==Re||Lt.morphTargetsCount!==Ke||Lt.numLightProbeGrids!==Qh(M.state.lightProbeGridArray)?le=!0:(Lt.outputColorSpace!==Mt||Lt.toneMapping!==xe)&&(Vn=!0):(le=!0,Lt.__version=Q.version);let je=Lt.currentProgram;(le===!0||Vn===!0)&&(je=Vn===!0?Kp(Q,k,tt,Mt,xe):sr(Q,k,tt),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,je,Lt));let ro=!1,yn=!1,Wn=!1,se=je.getUniforms(),Ve=Lt.uniforms;if(vt.useProgram(je.program)&&(ro=!0,yn=!0,Wn=!0),Q.id!==q&&(q=Q.id,yn=!0),ro||K!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),se.setValue(W,"projectionMatrix",T.projectionMatrix),se.setValue(W,"viewMatrix",T.matrixWorldInverse);let ke=se.map.cameraPosition;ke!==void 0&&ke.setValue(W,Gt.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&se.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&se.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,yn=!0,Wn=!0)}if(Lt.needsLights&&(ii.state.sunShadowMap.length>0&&se.setValue(W,"sunShadowMap",ii.state.sunShadowMap,Yt),ii.state.directionalShadowMap.length>0&&se.setValue(W,"directionalShadowMap",ii.state.directionalShadowMap,Yt),ii.state.spotShadowMap.length>0&&se.setValue(W,"spotShadowMap",ii.state.spotShadowMap,Yt),ii.state.pointShadowMap.length>0&&se.setValue(W,"pointShadowMap",ii.state.pointShadowMap,Yt)),tt.isSkinnedMesh){se.setOptional(W,tt,"bindMatrix"),se.setOptional(W,tt,"bindMatrixInverse");let Me=tt.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),se.setValue(W,"boneTexture",Me.boneTexture,Yt))}tt.isBatchedMesh&&(se.setOptional(W,tt,"batchingTexture"),se.setValue(W,"batchingTexture",tt._matricesTexture,Yt),se.setOptional(W,tt,"batchingIdTexture"),se.setValue(W,"batchingIdTexture",tt._indirectTexture,Yt),se.setOptional(W,tt,"batchingColorTexture"),tt._colorsTexture!==null&&se.setValue(W,"batchingColorTexture",tt._colorsTexture,Yt));let Li=it.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&U.update(tt,it,je),(yn||Lt.receiveShadow!==tt.receiveShadow)&&(Lt.receiveShadow=tt.receiveShadow,se.setValue(W,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=wv()),yn){if(se.setValue(W,"toneMappingExposure",w.toneMappingExposure),Lt.needsLights&&Qp(Ve,Wn),yt&&Q.fog===!0&&gt.refreshFogUniforms(Ve,yt),gt.refreshMaterialUniforms(Ve,Q,N,X,M.state.transmissionRenderTarget[T.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Me=y,ke=0;for(let Wi of M.state.lightProbeGridArray)Wi.texture!==null&&(Me.textures[ke]=Wi.texture,Me.min[ke]=Wi.boundingBox.min,Me.max[ke]=Wi.boundingBox.max,Me.resolution[ke]=Wi.resolution,Me.intensity[ke]=Wi.intensity,ke++);for(let Wi in Me)Me[Wi].length=ke;Ve.probesSH.value=Me.textures,Ve.probesMin.value=Me.min,Ve.probesMax.value=Me.max,Ve.probesResolution.value=Me.resolution,Ve.probesIntensity.value=Me.intensity}ks.upload(W,tu(Lt),Ve,Yt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ks.upload(W,tu(Lt),Ve,Yt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&se.setValue(W,"center",tt.center),se.setValue(W,"modelViewMatrix",tt.modelViewMatrix),se.setValue(W,"normalMatrix",tt.normalMatrix),se.setValue(W,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let Me=Q.uniformsGroups;for(let ke=0,Wi=Me.length;ke<Wi;ke++){let nu=Me[ke];Tt.update(nu,je),Tt.bind(nu,je)}}return je}function Qp(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function t0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,k,it){let Q=zt.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=k,zt.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:it,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let it=zt.get(T);it.__webglFramebuffer=k,it.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,it=0){$=T,J=k,G=it;let Q=null,tt=!1,yt=!1;if(T){let Mt=zt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(W.FRAMEBUFFER,Mt.__webglFramebuffer),lt.copy(T.viewport),C.copy(T.scissor),B=T.scissorTest,vt.viewport(lt),vt.scissor(C),vt.setScissorTest(B),q=-1;return}else if(Mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Yt.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(Mt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Ut=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[k])?Q=Ut[k][it]:Q=Ut[k],tt=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?Q=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?Q=Ut[it]:Q=Ut,lt.copy(T.viewport),C.copy(T.scissor),B=T.scissorTest}else lt.copy(nt).multiplyScalar(N).round(),C.copy(rt).multiplyScalar(N).round(),B=dt;if(it!==0&&(Q=P),vt.bindFramebuffer(W.FRAMEBUFFER,Q)&&vt.drawBuffers(T,Q),vt.viewport(lt),vt.scissor(C),vt.setScissorTest(B),tt){let Mt=zt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,it)}else if(yt){let Mt=k;for(let Rt=0;Rt<T.textures.length;Rt++){let Ut=zt.get(T.textures[Rt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,it,Mt)}}else if(T!==null&&it!==0){let Mt=zt.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,it)}q=-1};function iu(T){let k=zt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Te.textureFormatReadable(T.format),k.__typeReadable=Te.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,it,Q,tt,yt,Pt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ut=vt.getBoundFramebuffer(W.READ_FRAMEBUFFER);vt.bindFramebuffer(W.READ_FRAMEBUFFER,Rt);try{let Ht=T.textures[Mt],Qt=Ht.format,Nt=Ht.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Mt);let Kt=iu(Ht);if(Kt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Q&&it>=0&&it<=T.height-tt&&W.readPixels(k,it,Q,tt,mt.convert(Qt),mt.convert(Nt),yt)}finally{vt.bindFramebuffer(W.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,k,it,Q,tt,yt,Pt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(k>=0&&k<=T.width-Q&&it>=0&&it<=T.height-tt){let Ut=vt.getBoundFramebuffer(W.READ_FRAMEBUFFER);vt.bindFramebuffer(W.READ_FRAMEBUFFER,Rt);let Ht=T.textures[Mt],Qt=Ht.format,Nt=Ht.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Mt);let Kt=iu(Ht);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Re),W.bufferData(W.PIXEL_PACK_BUFFER,yt.byteLength,W.STREAM_READ),W.readPixels(k,it,Q,tt,mt.convert(Qt),mt.convert(Nt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(W.READ_FRAMEBUFFER,Ut);let xe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Rf(W,xe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Re),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,yt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Re),W.deleteSync(xe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,it=0){let Q=Math.pow(2,-it),tt=Math.floor(T.image.width*Q),yt=Math.floor(T.image.height*Q),Pt=k!==null?k.x:0,Mt=k!==null?k.y:0;Yt.setTexture2D(T,0),vt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,it,0,0,Pt,Mt,tt,yt),vt.unbindTexture()},this.copyTextureToTexture=function(T,k,it=null,Q=null,tt=0,yt=0){let Pt,Mt,Rt,Ut,Ht,Qt,Nt,Kt,Re,xe=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(it!==null)Pt=it.max.x-it.min.x,Mt=it.max.y-it.min.y,Rt=it.isBox3?it.max.z-it.min.z:1,Ut=it.min.x,Ht=it.min.y,Qt=it.isBox3?it.min.z:0;else{let se=Math.pow(2,-tt);Pt=Math.floor(T.width*se),Mt=Math.floor(T.height*se),T.isDataArrayTexture?Rt=xe.depth:T.isData3DTexture?Rt=Math.floor(xe.depth*se):Rt=1,Ut=0,Ht=0,Qt=0}Q!==null?(Nt=Q.x,Kt=Q.y,Re=Q.z):(Nt=0,Kt=0,Re=0);let me=mt.convert(k.format),Ke=mt.convert(k.type),Lt;k.isData3DTexture?(Yt.setTexture3D(k,0),Lt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Yt.setTexture2DArray(k,0),Lt=W.TEXTURE_2D_ARRAY):(Yt.setTexture2D(k,0),Lt=W.TEXTURE_2D),vt.activeTexture(W.TEXTURE0),vt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),vt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),vt.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let ii=vt.getParameter(W.UNPACK_ROW_LENGTH),le=vt.getParameter(W.UNPACK_IMAGE_HEIGHT),Vn=vt.getParameter(W.UNPACK_SKIP_PIXELS),je=vt.getParameter(W.UNPACK_SKIP_ROWS),ro=vt.getParameter(W.UNPACK_SKIP_IMAGES);vt.pixelStorei(W.UNPACK_ROW_LENGTH,xe.width),vt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xe.height),vt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ut),vt.pixelStorei(W.UNPACK_SKIP_ROWS,Ht),vt.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);let yn=T.isDataArrayTexture||T.isData3DTexture,Wn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let se=zt.get(T),Ve=zt.get(k),Li=zt.get(se.__renderTarget),Me=zt.get(Ve.__renderTarget);vt.bindFramebuffer(W.READ_FRAMEBUFFER,Li.__webglFramebuffer),vt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ke=0;ke<Rt;ke++)yn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,tt,Qt+ke),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,zt.get(k).__webglTexture,yt,Re+ke)),W.blitFramebuffer(Ut,Ht,Ut+Pt,Ht+Mt,Nt,Kt,Nt+Pt,Kt+Mt,W.DEPTH_BUFFER_BIT,W.NEAREST);vt.bindFramebuffer(W.READ_FRAMEBUFFER,null),vt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(tt!==0||T.isRenderTargetTexture||zt.has(T)){let se=zt.get(T),Ve=zt.get(k);vt.bindFramebuffer(W.READ_FRAMEBUFFER,z),vt.bindFramebuffer(W.DRAW_FRAMEBUFFER,H);for(let Li=0;Li<Rt;Li++)yn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,se.__webglTexture,tt,Qt+Li):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,se.__webglTexture,tt),Wn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.__webglTexture,yt,Re+Li):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ve.__webglTexture,yt),tt!==0?W.blitFramebuffer(Ut,Ht,Ut+Pt,Ht+Mt,Nt,Kt,Nt+Pt,Kt+Mt,W.COLOR_BUFFER_BIT,W.NEAREST):Wn?W.copyTexSubImage3D(Lt,yt,Nt,Kt,Re+Li,Ut,Ht,Pt,Mt):W.copyTexSubImage2D(Lt,yt,Nt,Kt,Ut,Ht,Pt,Mt);vt.bindFramebuffer(W.READ_FRAMEBUFFER,null),vt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Wn?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Lt,yt,Nt,Kt,Re,Pt,Mt,Rt,me,Ke,xe.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Lt,yt,Nt,Kt,Re,xe.width,xe.height,Rt,me,xe.data):W.texSubImage3D(Lt,yt,Nt,Kt,Re,Pt,Mt,Rt,me,Ke,xe):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,yt,Nt,Kt,Pt,Mt,me,Ke,xe.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,yt,Nt,Kt,xe.width,xe.height,me,xe.data):W.texSubImage2D(W.TEXTURE_2D,yt,Nt,Kt,Pt,Mt,me,Ke,xe);vt.pixelStorei(W.UNPACK_ROW_LENGTH,ii),vt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,le),vt.pixelStorei(W.UNPACK_SKIP_PIXELS,Vn),vt.pixelStorei(W.UNPACK_SKIP_ROWS,je),vt.pixelStorei(W.UNPACK_SKIP_IMAGES,ro),yt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Lt),vt.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){J=0,G=0,$=null,vt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var ee={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},Xr=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,md=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${ee.lightDecl} ${ee.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,gd=Xr+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,xd=`in vec4 aCol; in vec2 aUv; ${ee.lightDecl} ${ee.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5&&vLay<21.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,vd=Xr+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5&&vLay<21.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,_d=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${ee.lightDecl} ${ee.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,yd=Xr+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",Md=`in vec4 aRoad; uniform float uC; ${ee.lightDecl} ${ee.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,Sd=Xr+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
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
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,bd=`in vec4 aTint; ${ee.lightDecl} ${ee.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,Ed=Xr+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,Td=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,Ad=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var Ie={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},hl=16,ul=.336,ph=[0,.272,0],wd=[0,ul,.412],Rd=[0,ul,-.578],mh=.172,fl=[.088,1.045,.168],Cd=.435,Id=.445,dl=[.185,.475,0],Pd=.3,Ld=.275,pl=[.204,.95,-.562],Nd=.88;var Vs=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],si=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],gh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],xh=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Yr=n=>si(n,1/(Math.hypot(...n)||1));var Fn=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]];var Ud=[];function Fd(n){n.forEach((t,e)=>{let i=new ve;i.setAttribute("position",new Ot(t.P,3)),i.setAttribute("normal",new Ot(t.N,4,!0)),i.setAttribute("aBone",new Ot(t.S,4)),i.setIndex(new Ot(t.I,1)),i.boundingSphere=new Ki(new Z(0,.9,0),1.6),Ud[e]=i})}var vh=(n=0)=>Ud[n],Cv=`
in vec2 aBone; uniform mat4 uB[${hl}]; ${ee.lightDecl} ${ee.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Iv=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; ${ee.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 o=vec4(col*vFog.a+vFog.rgb,1.); }`,Pv=`in vec2 aBone; uniform mat4 uB[${hl}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,Lv="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",On=class{constructor(t,e){this.group=new $e,this.bones=new Float32Array(hl*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null}},this.mat=new re({glslVersion:_e,vertexShader:Cv,fragmentShader:Iv,uniforms:this.u,side:he}),this.mesh=new oe(vh(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new ue(0,1,0,0)},uK:t.shadowK},this.shadow=new oe(vh(1),new re({glslVersion:_e,vertexShader:Pv,fragmentShader:Lv,uniforms:this.su,transparent:!0,depthWrite:!1,side:he,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:Gr,stencilRef:0,stencilZPass:kr})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new Z(...rs(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new Z(.12,.125,.135),new Z(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new Z(1,1,1),...Nv(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=Dv(t.numero??"",t.nome||"")}lontano(t){let e=vh(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,s=0,r=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/ul*t)%(2*Math.PI),this.stand+=(s-this.stand)*Math.min(1,t*2.5);let o=this.bones,a=this.phase,c=this.stand,l=this.build,h=Math.sin(a)*(.012+.05*c)*Math.min(1,i/50),u=Math.abs(Math.sin(a))*.012*c,f=(C,B,I,F,V)=>{let X=C*16;o[X]=I[0],o[X+1]=I[1],o[X+2]=I[2],o[X+3]=0,o[X+4]=F[0],o[X+5]=F[1],o[X+6]=F[2],o[X+7]=0,o[X+8]=V[0],o[X+9]=V[1],o[X+10]=V[2],o[X+11]=0,o[X+12]=B[0],o[X+13]=B[1],o[X+14]=B[2],o[X+15]=1},d=-Math.sin(a)*.14*c,p=Math.cos(d),x=Math.sin(d),g=C=>[C[0]*p-C[1]*x,C[0]*x+C[1]*p,C[2]],m=g([1,0,0]),v=g([0,1,0]),S=[0,0,1];f(Ie.telaio,[0,0,0],m,v,S);let y=(C,B,I)=>{let F=Math.cos(B),V=Math.sin(B);f(I,g(C),m,[v[0]*F,v[1]*F,V],[-v[0]*V,-v[1]*V,F])};y(Rd,-this.wheel,Ie.ruotaA),y(wd,-this.wheel,Ie.ruotaP),y(ph,-a,Ie.guarnitura);let E=fl[1]+c*.085+u,M=fl[2]-c*.2,_=Nd+c*.16+Math.min(.12,e*0),A=h*.6,L=[0,Math.sin(_),-Math.cos(_)],w=[0,Math.cos(_),Math.sin(_)],D=(...C)=>{for(let B of C)o.fill(0,B*16,B*16+15)},O=h*.9,P=[Math.cos(O),Math.sin(O),0],z=Yr(Vs(L,si(P,gh(L,P)))),H=xh(P,z),J=[A,E,M];f(Ie.busto,J,si(P,l),z,si(H,l));let G=C=>Fn(J,Fn(Fn(si(P,C[0]*l),si(z,C[1])),si(H,C[2]*l))),$=G([0,.588,-.018]),q=.16+c*.05,K=Math.cos(q),lt=Math.sin(q);f(Ie.testa,$,[1,0,0],[0,K,-lt],[0,lt,K]);for(let[C,B,I,F,V]of[[-1,Ie.cosciaS,Ie.gambaS,Ie.piedeS,Math.PI],[1,Ie.cosciaD,Ie.gambaD,Ie.piedeD,0]]){let X=a+V,N=g([C*.105,ph[1]-Math.cos(X)*mh,Math.sin(X)*mh]),Y=.16-.26*Math.cos(X-.5)*.5-c*.05,et=Math.cos(Y),nt=Math.sin(Y),rt=Fn(N,[0,.088*et+.098*nt,.098*et-.088*nt]);f(F,rt,[1,0,0],[0,et,-nt],[0,nt,et]);let dt=Fn(J,[C*fl[0]*(.7+.3*l),-.012,.004]),pt=Dd(dt,rt,Cd*1,Id,[C*.05,.25,-1]);ml(f,B,dt,pt,l),ml(f,I,pt,rt,.55+.45*l)}for(let[C,B,I]of[[-1,Ie.braccioS,Ie.avambrS],[1,Ie.braccioD,Ie.avambrD]]){let F=G([C*dl[0],dl[1]-.03,dl[2]+.004]),V=g([C*pl[0],pl[1],pl[2]]),X=Dd(F,V,Pd,Ld,[C*.75,-.55,.25]);ml(f,B,F,X,.6+.4*l),ml(f,I,X,V,1)}this.firstPerson&&D(Ie.busto,Ie.testa,Ie.braccioS,Ie.braccioD)}place(t,e,i,s,r,o,a){let c=this.group;c.position.set(t,e,i),c.rotation.set(Math.atan(o),Math.atan2(-s,-r),a,"YXZ"),c.scale.setScalar(this.size);let l=Math.hypot(1,o),h=-s*o/l,u=1/l,f=-r*o/l;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function Dd(n,t,e,i,s){let r=Vs(t,n),o=Math.hypot(...r),a=si(r,1/o);o=Math.min(o,(e+i)*.9995);let c=(e*e-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(0,e*e-c*c)),h=Yr(Vs(s,si(a,gh(s,a))));return Fn(n,Fn(si(a,c),si(h,l)))}function ml(n,t,e,i,s){let r=Yr(Vs(e,i)),o=Yr(Vs([1,0,0],si(r,r[0]))),a=xh(o,r);n(t,e,si(o,s),r,si(a,s))}var rs=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function Nv(n){let t=([o,a,c])=>.2126*o**2.2+.7152*a**2.2+.0722*c**2.2,e=[n.maglia,...n.motivo?[n.maglia2]:[]].map(o=>t(rs(o))),i=o=>{let a=t(rs(o));return Math.min(...e.map(c=>(Math.max(a,c)+.05)/(Math.min(a,c)+.05)))},s=["#ffffff","#111214","#ffd21a","#c8102e"].sort((o,a)=>i(a)-i(o))[0],r=t(rs(s))<.4;return[s,r?"#ffffff":"#111214"].map(o=>new Z(...rs(o)))}function Dv(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(n).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[r,o]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(r,o,3,0,7),i.fill();i.restore();let s=new Qn(e);return s.colorSpace=gi,s.anisotropy=4,s}var gl=(n,t)=>({...n,nome:(n.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var vn={value:0},Uv=`in vec4 aC; ${ee.lightDecl} uniform float uLit; uniform highp float uTempo; ${ee.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Fv="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",Ov=[0,0,1,1],fe=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,s,r,o,a=0,c=Ov){let l=this.p.length/3;this.p.push(...t,...e,...i,...s);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(o[0],o[1],o[2],a);this.u.push(c[0],c[1],c[2],c[1],c[2],c[3],c[0],c[3]),this.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,i,s,r,o,a){this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],[0,0,1],a),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],[0,0,-1],a),this.quad([s,e,o],[s,e,i],[s,r,i],[s,r,o],[1,0,0],a),this.quad([t,e,i],[t,e,o],[t,r,o],[t,r,i],[-1,0,0],a),this.quad([t,r,o],[s,r,o],[s,r,i],[t,r,i],[0,1,0],a)}tubo(t,e,i=7,s=0){let r=this.p.length/3,o=this.i.length,a=null;t.forEach(({p:c,a:l,b:h=l},u)=>{let f=Bd(Od(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));a=Bd(a?Od(a,zd(f,Bv(a,f))):_h(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=_h(f,a);for(let p=0;p<i;p++){let x=p/i*2*Math.PI,g=Math.cos(x)*l,m=Math.sin(x)*h;this.p.push(c[0]+a[0]*g+d[0]*m,c[1]+a[1]*g+d[1]*m,c[2]+a[2]*g+d[2]*m),this.n.push(0,0,0),this.c.push(...e,s),this.u.push(0,0)}});for(let c=0;c<t.length-1;c++)for(let l=0;l<i;l++){let h=r+c*i+l,u=r+c*i+(l+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(r,o)}palla(t,e,i,s=0,r=8,o=5,a=Math.PI){let c=this.p.length/3,l=this.i.length;for(let h=0;h<=o;h++)for(let u=0;u<r;u++){let f=a*h/o,d=u/r*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,s),this.u.push(0,0)}for(let h=0;h<o;h++)for(let u=0;u<r;u++){let f=c+h*r+u,d=c+h*r+(u+1)%r;this.i.push(f,d,f+r,d,d+r,f+r)}this.liscia(c,l)}liscia(t,e){let i=this.p,s=this.n;for(let r=e;r<this.i.length;r+=3){let[o,a,c]=[this.i[r]*3,this.i[r+1]*3,this.i[r+2]*3],l=_h([i[a]-i[o],i[a+1]-i[o+1],i[a+2]-i[o+2]],[i[c]-i[o],i[c+1]-i[o+1],i[c+2]-i[o+2]]);for(let h of[o,a,c])for(let u=0;u<3;u++)s[h+u]+=l[u]}for(let r=t*3;r<s.length;r+=3){let o=Math.hypot(s[r],s[r+1],s[r+2])||1;for(let a=0;a<3;a++)s[r+a]/=o}}mesh(t,e,i={}){let s=new ve;s.setAttribute("position",new ge(this.p,3)),s.setAttribute("normal",new ge(this.n,3)),s.setAttribute("aC",new ge(this.c,4)),s.setAttribute("uv",new ge(this.u,2)),s.setIndex(this.i);let r=new oe(s,i.mat||new re({glslVersion:_e,vertexShader:Uv,fragmentShader:Fv,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:vn},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??di,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(r.renderOrder=6),r}},Od=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],zd=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Bv=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],_h=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Bd=n=>zd(n,1/(Math.hypot(...n)||1));function Ce(n,t,e,i=4){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Qn(s);return r.colorSpace=gi,r.anisotropy=i,r}var Pe=(n,t,e=!0)=>`${n} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,yh=n=>{n.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},Ti=(n,t,e=0,i=0)=>(n.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),n.rotation.y=Math.atan2(-t.tx,-t.tz),n);function Mh(n,t,e,i,s){let r=ie(t,e),o=(r.width||6)/2+.9,a=new fe,c=[.043,.341,.643],l=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-o-.55:o,d=f+.55;a.box(f,-.8,-.28,d,5.1,.28,l);for(let p=0;p<5;p++)a.box(f-.012,p,-.292,d+.012,p+.5,.292,c)}a.box(-o-.55,5.1,-.3,o+.55,6.45,.3,c),a.quad([-o-.4,5.2,.312],[o+.4,5.2,.312],[o+.4,6.35,.312],[-o-.4,6.35,.312],[0,0,1],[1,1,1],1),a.quad([o+.4,5.2,-.312],[-o-.4,5.2,-.312],[-o-.4,6.35,-.312],[o+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=Ce(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Pe(700,92),u.fillText(i,f/2,s?d*.42:d*.53,f-60),s&&(u.font=Pe(600,34),u.fillText(s,f/2,d*.8,f-80))});return Ti(a.mesh(n,h),r)}function kd(n,t,e,i,s,r=1){let o=ie(t,e);r<0&&(o.tx=-o.tx,o.tz=-o.tz);let a=new fe,c=[.55,.57,.59];a.box(-.035,-.6,-.03,.035,1.55,.03,c),a.box(-.36,1.2,0,.36,1.98,.04,c),a.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let l=s>=.03,h=Ce(192,208,(u,f,d)=>{u.fillStyle=l?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Pe(600,44),u.fillText("km",f/2,40),u.font=Pe(700,92),u.fillText(String(i),f/2,100,f-30),u.font=Pe(600,44),u.fillText(`${(s*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return Ti(a.mesh(n,h),o,(o.width||6)/2+1.35,0)}function Sh(n,t){let e=Ce(256,72,(s,r,o)=>{s.font=Pe(600,40);let a=Math.min(r-8,s.measureText(n).width+(t?s.measureText(" "+t).width*.8:0)+36);s.fillStyle="rgba(38,40,43,.78)",s.beginPath(),s.roundRect((r-a)/2,8,a,52,6),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.textAlign="left";let c=(r-a)/2+18;if(s.fillText(n,c,36),t){let l=s.measureText(n+" ").width;s.font=Pe(500,32),s.fillStyle="#c4c9ce",s.fillText(t,c+l,37)}}),i=new br(new Ns({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function Gd(n){let t=()=>{let i=new fe;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>Ce(4,4,()=>{});return[t().mesh(n,e()),t().mesh(n,e(),{alpha:!0,decal:!0,side:he}),Sh("","")]}var zv=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function Ai(n,t,e,i,s,r,o,a=1.15){n.font=Pe(700,r),n.fillStyle=o,n.textAlign="center",n.textBaseline="middle";let c=Math.min(a,s/n.measureText(t).width);n.save(),n.translate(e,i+r*.05),n.scale(c,1),n.fillText(t,0,0),n.restore()}function xl(n,t,e,i,s){let r=t.fondo==="#0b57a4";n.fillStyle=r?"#fff":"#0b57a4",n.beginPath(),n.roundRect(e,i,s,s,s*.14),n.fill(),Ai(n,"P",e+s/2,i+s/2,s,s*.92,r?"#0b57a4":"#fff")}function Hd(n,t,e,i,s,r){n.strokeStyle=r,n.lineWidth=Math.max(2,s*.1),n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(t,e);for(let[o,a]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])n.lineTo(t+i*o,e+s*.6*a);n.stroke()}function Ws(n,t,e,i,s,r){let o=zv[(t%4+4)%4],a=o.segno==="P",c=s/r;if(n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle=o.fondo,n.fillRect(e,i,s,r),c>4){let l=a?r*.74:0,h=r*.13;a&&(xl(n,o,e+h*2,i+h,l),xl(n,o,e+s-h*2-l,i+h,l));let u=l+h*4,f=s-2*u,d=o.corto.join(" ");t%4===0?(Ai(n,o.corto[0],e+s*.27,i+r/2,s*.47,r*.86,o.testo),Ai(n,o.corto[1],e+s*.76,i+r/2,s*.42,r*.86,o.forte)):Ai(n,d,e+s/2,i+r/2,f,r*.86,o.testo)}else if(c<1)a?(xl(n,o,e+s*.29,i+r*.09,s*.42),Ai(n,o.righe[0],e+s/2,i+r*.5,s*.88,r*.155,o.testo,1),Ai(n,o.righe[1],e+s/2,i+r*.65,s*.88,r*.17,o.testo,1),n.fillStyle=o.testo,n.fillRect(e,i+r*.8,s,r*.2),Ai(n,o.sotto||"P",e+s/2,i+r*.9,s*.84,r*.13,o.fondo,1)):(Hd(n,e+s*.08,i+r*.22,s*.84,r*.17,o.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>Ai(n,h,e+s/2,i+r*(.42+u*.125),s*.86,r*.135,u>1?o.forte:o.testo,1)),n.fillStyle=o.testo,n.fillRect(e,i+r*.875,s,r*.125),Ai(n,o.sotto,e+s/2,i+r*.9375,s*.92,r*.07,o.fondo,1));else{let l=o.sotto?r*.23:0,h=r-l,u=a?Math.min(h*.7,s*.27):0,f=a?e+s*.05+u:e,d=e+s-f;a?xl(n,o,e+s*.045,i+(h-u)/2,u):(n.globalAlpha=.3,Hd(n,e,i+h*.6,s,h*.72,o.forte),n.globalAlpha=1),Ai(n,o.righe[0],f+d/2,i+h*.29,d*.9,h*.44,o.testo),Ai(n,o.righe[1],f+d/2,i+h*.72,d*.9,h*.44,o.forte),l&&(n.fillStyle=o.testo,n.fillRect(e,i+h,s,l),Ai(n,o.sotto,e+s/2,i+h+l/2,s*.93,l*.78,o.fondo==="#ffcc00"?"#ffcc00":o.fondo))}n.restore()}var Vd={poster:n=>[n%2*512,Math.floor(n/2)*256,512,256],manifesto:n=>[n*256,512,256,384],transenna:n=>[n*256,900,256,100]},Wd=n=>{for(let t of Object.values(Vd))for(let e=0;e<4;e++)Ws(n,e,...t(e))},qs=(n,t)=>{let[e,i,s,r]=Vd[n]((t%4+4)%4),o=1.5;return[(e+o)/1024,1-(i+r-o)/1024,(e+s-o)/1024,1-(i+o)/1024]};var wi=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},as=n=>{let t=(n||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function Qd(n){let t=Math.max(1,Math.round(4/n.ds)),e=[],i=[],s=n.length,r=n.closed&&s<2500,o=u=>Math.max(0,Math.min(n.n-1,Math.round(u/n.ds))),a=u=>n.G[o(u)]>.035;if(n.circuito){for(let u=60,f=0;u<s-60;u+=270){let d=o(u);n.F[d]&or||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(r){for(let u of[.1,.36,.62,.87])i.push({s:s*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<s-60;f++){let d=o(u);!(n.F[d]&or)&&n.T[d]!==fu.sterrato&&i.push({s:u,v:f}),u+=n.F[d]&rr?130:(a(u)?190:330)+wi(f)*90}for(let u=115,f=0;u<s-70;f++){let d=Math.round(o(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*n.ds,x=p%1e3;d<n.n-8*t&&x>26&&x<974&&!(n.F[d]&(or|rr))&&e.push({i:d,s:p,v:e.length,lato:wi(f+50)<.68?1:-1}),u=p+(n.E?150:a(p)?210:340)+wi(f+9)*(n.E?60:110)}if(n.E){let u=e.filter((x,g)=>g%4!==2),f=e.filter((x,g)=>g%4===2).map((x,g)=>({...x,v:1e3+g,pub:g%4})),d=[];Hl.forEach(([x,g],m)=>{let v=1e9,S=-1,y=n.frame.x(x),E=n.frame.z(g);for(let M=4;M<n.n-4;M++)if(n.E[M]){let _=Math.hypot(n.X[M]-y,n.Z[M]-E);_<v&&(v=_,S=M)}S>=0&&v<60&&d.push({i:S,s:S*n.ds,v:2e3+m,arco:m,lato:1})});let p=x=>d.every(g=>Math.abs(g.s-x.s)>34);return{cart:[...u.filter(p).map((x,g)=>({...x,v:g})),...f.filter(p),...d],scritte:i}}let c=u=>{let f=u*n.ds%1e3;return u>0&&u<n.n-8*t&&f>26&&f<974&&!(n.F[u]&(or|rr))},l=e.slice(),h=0;for(let u=0;u+1<l.length;u++){let f=l[u].i,d=l[u+1].i;if((d-f)*n.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,c(p)&&(e.push({i:p,s:p*n.ds,v:1e3+h,pub:h%4,lato:wi(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var vl="#0b57a4",qd="#f7c600",_l="#c8102e",Bn="#1b1d1f",Xd="#f3efe4";function Xe(n,t,e,i,s,r,o,a=1.25){n.font=Pe(700,r),n.fillStyle=o,n.textAlign="center",n.textBaseline="middle";let c=Math.min(a,s/n.measureText(t).width);n.save(),n.translate(e,i),n.scale(c,1),n.fillText(t,0,0),n.restore()}function oi(n,t,e,i,s,r,o,a=1){n.font=Pe(700,r),n.textAlign="left",n.textBaseline="middle";let c=[...t],l=c.map(d=>n.measureText(d).width),h=l.reduce((d,p)=>d+p,0),u=Math.min(1.35,s/h),f=-h/2;n.save(),n.translate(e,i),n.scale(u,1),n.fillStyle=n.strokeStyle=o,n.lineJoin="round",c.forEach((d,p)=>{let x=wi(p*3+a*17),g=wi(p*5+a*31);n.save(),n.translate(f+l[p]/2,(x-.5)*r*.07),n.rotate((g-.5)*.1),n.lineWidth=r*(.02+.035*x),n.globalAlpha=.9+.1*g,n.fillText(d,-l[p]/2,0),n.strokeText(d,-l[p]/2,0),n.restore(),f+=l[p]}),n.restore()}var $r=(n,t,e,i)=>{n.beginPath(),n.moveTo(t,e+i),n.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),n.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),n.fill()},Yd=(n,t,e,i,s)=>{for(let r=0;r<9;r++){let o=t+i*(r+.5)/9,a=n.createLinearGradient(o-i/18,0,o+i/18,0);a.addColorStop(0,"rgba(60,54,44,0)"),a.addColorStop(.5,`rgba(60,54,44,${.06+.07*wi(r)})`),a.addColorStop(1,"rgba(60,54,44,0)"),n.fillStyle=a,n.fillRect(o-i/18,e,i/9,s)}},Oe=1024,tp={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},os=n=>{let[t,e,i,s]=tp[n],r=1.5;return[(t+r)/Oe,1-(e+s-r)/Oe,(t+i-r)/Oe,1-(e+r)/Oe]};function kv(n){return Ce(Oe,Oe,t=>{let e=(o,a)=>{let[c,l,h,u]=tp[o];t.save(),t.beginPath(),t.rect(c,l,h,u),t.clip(),t.translate(c,l),a(h,u),t.restore()},i=(o,a,c)=>{t.fillStyle=o,t.fillRect(0,0,a,c)};e("c0",(o,a)=>{i(vl,o,a),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,o-26,a-26,18),t.stroke(),n?(Xe(t,"FORZA",o/2,58,o-90,62,"#fff"),Xe(t,n+"!",o/2,139,o-66,132,"#fff",1.5)):Xe(t,"FORZA!",o/2,a/2+6,o-80,170,"#fff",1.5)}),e("c1",(o,a)=>{i(qd,o,a),t.fillStyle=Bn;for(let c of[0,o-58]){t.save(),t.beginPath(),t.rect(c,0,58,a),t.clip();for(let l=-80;l<a+60;l+=54)t.beginPath(),t.moveTo(c,l+58),t.lineTo(c+58,l),t.lineTo(c+58,l+27),t.lineTo(c,l+85),t.fill();t.restore()}n?(Xe(t,"VAI",o/2,60,330,76,Bn),Xe(t,n,o/2,145,o-142,128,Bn,1.5)):Xe(t,"VAI COS\xCC",o/2,a/2+6,o-150,170,Bn,1.5)}),e("c2",(o,a)=>{i("#fbfaf6",o,a),["#0a8a4e","#fbfaf6",_l].forEach((c,l)=>{t.fillStyle=c,t.fillRect(l*o/3,a-30,o/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,a-32,o,2),n?(Xe(t,`DAI ${n}`,o/2,62,o-44,104,_l,1.4),Xe(t,"DAI DAI DAI!",o/2,142,o-60,78,Bn,1.3)):Xe(t,"DAI DAI DAI!",o/2,a/2-8,o-60,150,_l,1.5)}),e("c3",(o,a)=>{i("#e6408f",o,a),t.fillStyle="rgba(255,255,255,.16)";for(let c=0;c<12;c++){t.beginPath(),t.moveTo(o/2,a*1.2);let l=Math.PI*(1+c/12),h=l+Math.PI/24;t.lineTo(o/2+Math.cos(l)*600,a*1.2+Math.sin(l)*600),t.lineTo(o/2+Math.cos(h)*600,a*1.2+Math.sin(h)*600),t.fill()}n?(Xe(t,"GRANDE",o/2,58,o-110,72,"#fff"),Xe(t,n,o/2,143,o-56,134,"#fff",1.5)):Xe(t,"SPINGI!",o/2,a/2+6,o-80,170,"#fff",1.5)}),e("l0",(o,a)=>{i(Xd,o,a),Yd(t,0,0,o,a),n?(oi(t,n,o/2,50,o-40,92,"#14509a",2),oi(t,"NON MOLLARE",o/2,120,o-60,62,"#14509a",5)):oi(t,"NON MOLLARE",o/2,a/2+4,o-40,112,"#14509a",2)}),e("l1",(o,a)=>{i(Xd,o,a),Yd(t,0,0,o,a),n?(oi(t,"TUTTI CON",o/2-30,42,o-190,60,Bn,7),oi(t,n,o/2,110,o-40,92,"#b3122a",9),t.fillStyle="#b3122a",$r(t,o-62,42,24)):oi(t,"SEI TUTTI NOI",o/2,a/2+4,o-40,108,"#b3122a",9)}),e("arco",(o,a)=>{i("#fbfaf6",o,a),t.fillStyle=vl,t.fillRect(0,0,o,11),t.fillRect(0,a-11,o,11),Xe(t,n?`${n}, SEI TUTTI NOI!`:"NON SI MOLLA!",o/2,a/2+5,o-60,112,vl,1.4)});let s=n?[["W",n],[n,null],["SPINGI",n],["DAI",n]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],r=[["#ffffff",_l],["#ffd6e6","#b3122a"],["#ffe14a",Bn],["#d9f1ff","#14509a"]];s.forEach(([o,a],c)=>e("m"+c,(l,h)=>{i(r[c][0],l,h);let u=r[c][1];a?(oi(t,o,l/2,48,l-60,72,u,c+3),oi(t,a,l/2,118,l-26,84,u,c+13)):(oi(t,o,l/2,56,l-26,88,u,c+3),t.fillStyle=u,$r(t,l/2,126,26))})),[[vl,"#fff"],[qd,Bn]].forEach(([o,a],c)=>e("b"+c,(l,h)=>{i(o,l,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),Xe(t,n||(c?"VAI!":"FORZA"),l/2+16,h/2+5,l-96,116,a,1.5)}))},4)}var Gv=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],Hv=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],Vv=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],bh=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function Wv(n){return Ce(Oe,Oe,t=>{let e=Oe/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",Gv.forEach((i,s)=>{let r=s?i:n;if(!r)return;let o=s%4*e,a=Math.floor(s/4)*e;if(t.save(),t.beginPath(),t.rect(o+2,a+2,e-4,e-4),t.clip(),t.translate(o+e/2,a+e/2),r==="\u2665")$r(t,0,4,84);else if(r==="^"){t.lineWidth=30;for(let c of[-70,0,70])t.beginPath(),t.moveTo(-84,c+34),t.lineTo(0,c-26),t.lineTo(84,c+34),t.stroke()}else t.font=Pe(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(r).width),1.06),t.fillText(r,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*Oe,Math.random()*Oe,1+Math.random()*3,1+Math.random()*7)},8)}var vi=[1,1,1],Ys=[.6,.62,.64],qv=[.62,.5,.36],Xv=(n,t,e,i,s,r,o,a=1)=>{n.quad([t,e,r],[i,e,r],[i,s,r],[t,s,r],[0,0,1],vi,a,o),n.quad([i,e,r-.03],[t,e,r-.03],[t,s,r-.03],[i,s,r-.03],[0,0,-1],vi,a,o)};function Th(n,t,e,i,s,r,o,a,c=9){for(let l=0;l<c;l++){let h=l/c,u=(l+1)/c,f=x=>t+(i-t)*x,d=x=>o[0]+(o[2]-o[0])*x,p=6+a;n.quad([f(h),e,r],[f(u),e,r],[f(u),s,r],[f(h),s,r],[0,0,1],vi,p,[d(h),o[1],d(u),o[3]]),n.quad([f(u),e,r-.02],[f(h),e,r-.02],[f(h),s,r-.02],[f(u),s,r-.02],[0,0,-1],vi,p,[d(1-u),o[1],d(1-h),o[3]])}}var Sl=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),$d=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(Sl),Zd=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(Sl),Jd=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(Sl),Kd=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(Sl);function yl(n,t,e,i,s,r,o=1){let a=s==="lato"?0:2+Math.min(.98,r),c=m=>wi(i*13+m),l=$d[Math.floor(c(1)*$d.length)],h=Zd[(i*4+Math.floor(c(2)*3))%Zd.length],u=Jd[(i*2+Math.floor(c(3)*2))%Jd.length],f=Kd[Math.floor(c(4)*Kd.length)],d=.94+.12*c(5),p=.92+.2*c(6),x=(m,v,S)=>[t+m*p,v*d,e+S],g=(m,v,S)=>n.tubo(m,v,S,a);for(let m of[-1,1])g([{p:x(m*.1,.1,0),a:.052},{p:x(m*.095,.48,.02),a:.062},{p:x(m*.085,.9,0),a:.088}],u,6),g([{p:x(m*.1,.05,-.08),a:.045},{p:x(m*.105,.045,.06),a:.05},{p:x(m*.11,.03,.17),a:.03}],[.9,.9,.88],5);g([{p:x(0,.84,0),a:.175,b:.12},{p:x(0,1.02,0),a:.165,b:.115},{p:x(0,1.24,0),a:.2,b:.125},{p:x(0,1.4,0),a:.205,b:.105},{p:x(0,1.47,0),a:.1,b:.075}],h,8),g([{p:x(0,1.44,0),a:.052},{p:x(0,1.56,.01),a:.05}],l,6),n.palla(x(0,1.645,.015),[.088,.115,.1],l,a),n.palla(x(0,1.668,-.008),[.099,.115,.108],f,a,8,3,Math.PI*.52);for(let m of[-1,1]){let[v,S]=s==="su"?[[m*.33,1.58,.03],[m*(.27+.12*c(7)),1.86,.07]]:s==="cartello"?[[m*.31,1.5,.1],[m*.3,1.8,.13]]:s==="mani"?[[m*.27,1.22,.14],[m*.045,1.38,.3]]:m===o?[[m*.31,1.4,.1],[m*.37,1.64,.12]]:[[m*.25,1.17,.05],[m*.19,1.02,.18]];g([{p:x(m*.185,1.39,0),a:.058},{p:x(...v),a:.045}],h,6),g([{p:x(...v),a:.042},{p:x(...S),a:.033}],l,5),n.palla(x(S[0],S[1]+.035,S[2]),[.042,.05,.036],l,a,5,4)}}var Eh=(n,t,e,i=-.1,s=.035,r=Ys)=>n.box(t-s,-.5,i-s,t+s,e,i+s,r),Yv={cartellone(n,t,e){let i=Math.min(t*.05,t*3.25),s=i+3.2;Eh(n,i+.35,2.05),Eh(n,s-.35,2.05),n.box(i-.04,.7,-.055,s+.04,2.13,-.012,Ys),n.quad([i,.74,.005],[s,.74,.005],[s,2.09,.005],[i,2.09,.005],[0,0,1],vi,1,os("c"+e%4)),n.quad([s,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[s,2.09,-.15],[0,0,-1],vi,1,os("c"+(e+1)%4))},lenzuolo(n,t,e){let i=t*1.65;yl(n,i-1.6,-.06,e*7+1,"lato",0,1),yl(n,i+1.6,-.06,e*7+2,"lato",0,-1),Th(n,i-1.36,.86,i+1.36,1.72,.05,os("l"+e%2),.45),e%3&&yl(n,i+.2,-.75,e*7+3,"su",wi(e))},tifosi(n,t,e){let i=3+e%2;for(let s=0;s<i;s++){let r=t*(.45+s*.78),o=(wi(e*5+s)-.5)*.7,a=wi(e*3+s),c=s===1||s===3&&e%3===0;if(yl(n,r,o,e*11+s,c?"cartello":wi(e+s*7)<.55?"su":"mani",a),c){let h=o+.16,u=os("m"+(e+s)%4),f=4+Math.min(.98,a);n.quad([r-.46,1.74,h],[r+.46,1.74,h],[r+.46,1.74+.6,h],[r-.46,1.74+.6,h],[0,0,1],vi,f,u),n.quad([r+.46,1.74,h-.012],[r-.46,1.74,h-.012],[r-.46,1.74+.6,h-.012],[r+.46,1.74+.6,h-.012],[0,0,-1],qv,2+Math.min(.98,a))}}},bandiere(n,t,e){for(let i=0;i<2;i++){let s=t*(.7+i*1.7),r=os("b"+(e+i)%2);Eh(n,s-.36,3.5,0,.018,[.2,.21,.22]);let a=7,c=l=>.72*(l>.82?Math.sqrt(Math.max(0,1-((l-.82)/.18)**2))*.8+.2:1);for(let l=0;l<a;l++){let h=l/a,u=(l+1)/a,f=x=>.62+2.86*x,d=x=>r[0]+(r[2]-r[0])*x,p=x=>s-.34+c(x);for(let x of[1,-1]){let g=[[s-.34,f(h),x*.006],[p(h),f(h),x*.006],[p(u),f(u),x*.006],[s-.34,f(u),x*.006]],m=x>0?g:[g[1],g[0],g[3],g[2]],v=n.p.length/3;n.quad(...m,[0,0,x],vi,6.4);let S=(_,A)=>r[3]-(r[3]-r[1])*(x>0?_:1-_),y=c(h)/.72,E=c(u)/.72,M=x>0?[[d(h),S(0)],[d(h),S(y)],[d(u),S(E)],[d(u),S(0)]]:[[d(h),S(y)],[d(h),S(0)],[d(u),S(0)],[d(u),S(E)]];n.u.splice(v*2,8,...M.flat())}}}}},jd=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function ep(n,t,e,i,s,r=o=>os("c"+(e+o+4)%4)){for(let o=-1;o<=1;o++){let a=o*2.36,c=a-1.14,l=a+1.14,h=r(o);n.box(c,1.02,-.02,l,1.07,.02,Ys);for(let u of[c,l-.04])n.box(u,0,-.02,u+.04,1.04,.02,Ys),n.box(u,0,-.27,u+.04,.035,.27,Ys);Xv(n,c+.05,.14,l-.05,1,.035,h),n.quad([l-.05,.14,-.035],[c+.05,.14,-.035],[c+.05,1,-.035],[l-.05,1,-.035],[0,0,-1],vi,1,h)}}var Ah=[.4,.43,.46],$v=[.52,.55,.58];function ip(n,t,e,i,s,r){n.quad([t,e,0],[i,e,0],[i,s,0],[t,s,0],[0,0,1],vi,1,r);let o=.07;n.box(t-o,e-o,-.12,i+o,s+o,-.015,$v)}function Zv(n,t,e){let i=t*3.1,s=[.36,.39,.42];ip(n,i-3,2.1,i+3,5.1,qs("poster",e));for(let r of[-1.9,1.9])n.box(i+r-.11,-.8,-.34,i+r+.11,5,-.12,s);for(let r of[-2,0,2])n.box(i+r-.02,5.17,-.1,i+r+.02,5.3,.62,s),n.box(i+r-.16,5.22,.5,i+r+.16,5.31,.7,[.9,.9,.86])}function Jv(n,t,e){let i=t*1.7;ip(n,i-1.6,.8,i+1.6,2.4,qs("poster",e));for(let s of[-1.1,1.1])n.box(i+s-.04,-.5,-.2,i+s+.04,2.35,-.12,Ah)}function Kv(n,t,e){let i=t*.75,s=qs("manifesto",e),r=qs("manifesto",e+1);n.box(i-.68,.42,-.1,i+.68,2.52,.1,Ah),n.box(i-.45,-.4,-.08,i+.45,.42,.08,Ah),n.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],vi,1,s),n.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],vi,1,r)}function jv(n,t){ep(n,0,0,0,0,e=>qs("transenna",t+e+4))}var rn=null;function wh(n,t){let e=as(t);if(rn?.N===e)return rn;rn?.tc.dispose(),rn?.tv.dispose(),rn={N:e,tc:kv(e),tv:Wv(e),tp:rn?.tp||Ce(Oe,Oe,Wd,8)};for(let i of[rn.tc,rn.tv,rn.tp])n.renderer.initTexture(i);return rn}var Xs=null,Qv=[["#7f1a2b","#f3ead8"],["#0b57a4","#ffffff"],["#c8202a","#ffffff"],["#138a56","#ffffff"],["#f7c600","#1b1d1f"],["#0b57a4","#ffd21a"],["#ffffff","#c8202a"],["#17181b","#f4f5f6"]];function Rh(n,t){return Xs?.N===t||(Xs?.t.dispose(),Xs={N:t,t:Ce(Oe,Oe,e=>Hl.forEach(([,,i,s],r)=>{let o=r*128,[a,c]=Qv[r];e.fillStyle=a,e.fillRect(0,o,Oe,128),e.fillStyle=c,e.fillRect(0,o+7,Oe,4),e.fillRect(0,o+117,Oe,4),Xe(e,t?i.replace("{N}",t):s,Oe/2,o+67,Oe-60,96,c,1.5)}),4)},n.renderer.initTexture(Xs.t)),Xs.t}var Ml=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:s,tc:r,tv:o,tp:a}=wh(t,i);this.N=s;let c=()=>{let f=new fe;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],vi,1),f},l=c().mesh(t.light,r,{lit:.74}),h=c().mesh(t.light,o,{alpha:!0,decal:!0,side:he});this.mc=l.material,this.mv=h.material;let u=c().mesh(t.light,a,{lit:.72});if(this.mp=u.material,e.E){let f=c().mesh(t.light,Rh(t,s),{lit:.72});this.ma=f.material,f.geometry.dispose()}for(let f of[l,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,s=this.w.posti.size;if(i===this.qui&&s===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=s,this.ep=this.w.epoch;let r=this.route.length,o=a=>this.route.closed?Math.min(Math.abs(a),r-Math.abs(a)):Math.abs(a);this.cura("s",this.piano.scritte,130,170,t,e,o,a=>this.scritta(a,e)),this.cura("c",this.piano.cart,330,380,t,e,o,a=>{let c=this.w.posti.get(a.v);return c?this.cartello(a,c,e):null})}cura(t,e,i,s,r,o,a,c){for(let l of e){let h=t+l.v,u=this.vivi.get(h),f=a(l.s-r);if(u&&(f>s||u.dir!==o)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=c(l);d&&(d.dir=o,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let s=this.N?Hv:Vv,r=s[e%s.length],o=r.length*4,a=3.3*r.length,c=ie(this.route,t).width||6,l=c>5?Math.min(3.1,c*.44):Math.min(3.1,c*.8),h=c>5?1.35:0,u=[],f=new fe,d=this.route,p=d.length;for(let v=0;v<=o;v++){let S=t+i*a*v/o;S=d.closed?(S%p+p)%p:Math.max(0,Math.min(p,S));let y=ie(d,S),E=y.tx*i,M=y.tz*i;for(let _ of[-l/2,l/2])u.push([y.x-M*(h+_),y.y+.012+(y.flags&rr?.04:0),y.z+E*(h+_)])}let x=u[0],g=bh[e%bh.length];for(let v=0;v<o;v++){let S=r[v>>2],y=S%4/4,E=1-(Math.floor(S/4)+1)/4,M=v%4/4,_=[y,E+M/4,y+.25,E+(M+.25)/4],A=[u[v*2],u[v*2+1],u[v*2+3],u[v*2+2]].map(L=>[L[0]-x[0],L[1]-x[1],L[2]-x[2]]);f.quad(...A,[0,1,0],S===9?[.86,.16,.24]:S===0||r.length<3?g:bh[0],1,_)}let m=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return m.position.set(...x),m}cartello({i:t,s:e,v:i,pub:s,arco:r},[o,a,c],l){let h=ie(this.route,e),u=new fe,f=l*o,d=(h.width||6)/2;if(l<0&&(h.tx=-h.tx,h.tz=-h.tz),s!==void 0){let x=Ti((a===1?jv(u,s):a===3?Zv(u,f,s):a===4?Kv(u,f,s):Jv(u,f,s),u.mesh(this.w.light,null,{mat:this.mp})),h,f*(d+(a===1?.55:a===3?1.5:.75)),c-h.y);return x.rotation.y-=f*(a===1?Math.PI/2:.2),x}if(r!==void 0){let x=d+.75,g=[.86,.87,.88],m=1-r/8,v=[.002,m-.123,.998,m-.002];for(let S of[-1,1])u.box(S*x-.11,-.8,-.11,S*x+.11,6.75,.11,g),u.box(S*x-.55,-.1,-.4,S*x+.55,.32,.4,[.3,.32,.35]);return Th(u,-x+.11,5.05,x-.11,6.6,.08,v,.25,16),Ti(u.mesh(this.w.light,null,{mat:this.ma}),h,0,0)}if(a===2){let x=d+.95;for(let g of[-1,1])u.box(g*x-.05,-.8,-.05,g*x+.05,5.95,.05,Ys);return Th(u,-x+.05,4.75,x-.05,5.85,.06,os("arco"),.35,14),Ti(u.mesh(this.w.light,null,{mat:this.mc}),h,0,0)}if(a===1){ep(u,f,i);let x=Ti(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.55),c-h.y);return x.rotation.y-=f*Math.PI/2,x}Yv[jd[i%jd.length]](u,f,i);let p=Ti(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.75),c-h.y);return p.rotation.y-=f*.2,p}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose(),this.ma?.dispose()}};jt.enabled=!1;var $s=n=>new Z(...rs(n)),Ch=(n,t)=>$s(n).multiplyScalar(t),np="palmride.nitida.",sp="palmride.ritmo";for(let n of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+n)}catch{}var rp=n=>{try{return localStorage.getItem(n)}catch{return null}},op=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Ih=(n,t=1)=>(n.format=mi,n.wrapS=n.wrapT=An,n.magFilter=We,n.minFilter=tn,n.generateMipmaps=!0,n.anisotropy=t,n),t_=(n,t)=>n.groupOrder-t.groupOrder||n.renderOrder-t.renderOrder||n.z-t.z||n.id-t.id,ap=n=>new Promise(t=>setTimeout(t,n)),Ph=class{constructor(t,e,{quality:i="auto",rate:s="auto",hz:r=60}={}){this.call=e,this.canvas=t;let o=this.renderer=new al({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});o.outputColorSpace=Jn,o.autoClear=!1,o.info.autoReset=!1,o.shadowMap.enabled=!1,o.setOpaqueSort(t_),o.debug.checkShaderErrors=!1,this.scene=new Rn,this.scene.matrixWorldAutoUpdate=!0,this.camera=new Ye(56,1.6,.3,46e3),this.noise=Ih(new Ds(null,256,256)),this.fac=Ih(new Kn(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,Fd(f.corpi)});let a=f=>({value:f}),c=()=>new Z;this.light={uSun:a(c()),uSunCol:a(c()),uSky:a(c()),uGnd:a(c()),uFog:a(c()),uFogSun:a(c()),uFogK:a(new Wt)},this.shadowK=a(.4),this.night=a(0),this.shared={light:this.light,shadowK:this.shadowK};let l=(f,d,p,x={})=>new re({glslVersion:_e,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},...x});this.matObj=l(xd,vd,{uFac:a(this.fac),uNight:this.night}),this.festa=a(new Z(0,0,.03)),this.tempo=vn,this.gente=Ih(new qe,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=Si,this.matFolla=l(_d,yd,{uMap:a(this.gente),uTempo:vn,uFesta:this.festa}),this.matFar=l(bd,Ed,{uNoise:a(this.noise),uOff:a(new Wt)}),this.sky=new oe(e_(),new re({glslVersion:_e,vertexShader:Td,fragmentShader:Ad,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:a(c()),uHor:a(c()),uDisc:a(c()),uNoise:a(this.noise),uT:a(0),uCloud:a(0)},side:Ze,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=l,this.U=a,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.arrivi=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=o.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=su(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new ru,this.rhythm.hz=r,this.regia=new ou,this.rate=s,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=kl[t]||kl.mattina,i=au(t),s=this.light;this.lightName=t,this.sunV=i,s.uSun.value.set(i.x,i.y,i.z),s.uSunCol.value.copy(Ch(...e.sun)),s.uSky.value.copy(Ch(...e.sky)),s.uGnd.value.copy(Ch(...e.gnd)),s.uFog.value.copy($s(e.fog)),s.uFogSun.value.copy($s(e.fogSun)),s.uFogK.value.set(...e.haze);let r=this.sky.material.uniforms;r.uTop.value.copy($s(e.top)),r.uHor.value.copy($s(e.hor)),r.uDisc.value.copy($s(e.disc)),r.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,s]=(rp(sp)||"").split("@"),r=this.rate==="auto"&&Date.now()-s<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:r,tentativi:r===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let o=+rp(np+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,o||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,s=this.canvas;(s.width!==Math.floor(t*this.scale)||s.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=Qd(t),this.quote=t.H,this.firma=i;let s=++this.epoch,r=t.frame,o=this.sunV,a=h=>Float64Array.from(h),c={circuito:t.circuito,roma:t.roma,O:t.O&&Float32Array.from(t.O),n:t.n,ds:t.ds,known:t.known,X:a(t.X),Z:a(t.Z),H:a(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F),V:t.V&&Uint8Array.from(t.V),E:t.E&&Uint8Array.from(t.E),U:t.U&&Float32Array.from(t.U)},l=2*Math.PI*6378137/2**17;return this.C=l*r.k,this.cx0=(r.mx0+Math.PI*6378137)/l,this.cy0=(Math.PI*6378137-r.my0)/l,this.avvio=this.call("world",{epoch:s,lon0:r.lon0,lat0:r.lat0,route:c,sun:{dx:-o.x/Math.hypot(o.x,o.z),dz:-o.z/Math.hypot(o.x,o.z),cot:o.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,s){let r=++this.turno,o=async()=>{for(;r===this.turno&&!s();)await ap(400);return r!==this.turno};await this.trame;let a=`${+!!t.zone.length}${+!!t.circuito}${+!!t.E}`;if((this.provini||={})[a]||(this.provini[a]=i(this,t),await this.renderer.compileAsync(this.provini[a],this.camera)),await o())return!1;this.setLight(e),await this.start(t);let c=ie(t,0);this.camera.position.set(c.x-c.tx*5,c.y+2,c.z-c.tz*5),this.camera.lookAt(c.x+c.tx*9,c.y+1,c.z+c.tz*9);let l=!1;for(let h=0;h<2e3;h++){if(await o())return!1;if(this.stream(c.x,c.z,c.tx,c.tz),this.integrate(1),this.fresh.length){if(!l&&this.cells.size>2&&(l=!0,await this.renderer.compileAsync(this.scene,this.camera),r!==this.turno))return!1;this.carica()}if(this.missing===0&&this.orizzonte&&!this.ready.length)return!0;await ap(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new ue),i=this.deposito||=new Rn;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let r of t.meshes)this.scene.remove(r),r.geometry.dispose(),r.material!==this.matObj&&r.material!==this.matFolla&&(r.material.uniforms.uMap.value=null,this.liberi[r.renderOrder===10?"suolo":"strada"].push(r.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,s=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);s.length<10?s.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,s){if(!this.route||!this.C)return;let r=Math.ceil(this.radius/this.C)+1,o=Math.floor(t/this.C+this.cx0),a=Math.floor(e/this.C+this.cy0),c=[];for(let f=-r;f<=r;f++)for(let d=-r;d<=r;d++){let p=o+d,x=a+f,[g,m]=this.cellCenter(p,x),v=g-t,S=m-e,y=Math.hypot(v,S);if(y>this.radius+this.C*.4)continue;let E=p+"/"+x;this.cells.has(E)||this.pending.has(E)||c.push([y<this.C?y-1e4:y*(1.25-.55*(v*i+S*s)/(y||1)),p,x,E])}c.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of c){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let x=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:x}).then(g=>{if(x!==this.epoch){g.bitmap?.close?.();return}if(this.volo--,g.error||g.stale){this.pending.delete(p),g.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,g])})}let l=0;for(let f of c)this.pending.has(f[3])||l++;this.missing=l+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,x]=f.split("/"),[g,m]=this.cellCenter(+p,+x);Math.hypot(g-t,m-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240||!this.far&&u-this.farKo>2e4)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+s*120;this.call("far",{x:d,z:p,epoch:f}).then(x=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!x.error&&!x.stale&&!x.fail?this.setFar(x):this.farKo=performance.now())})}}setFar(t){let e=new ve;e.setAttribute("position",new Ot(t.P,3)),e.setAttribute("normal",new Ot(t.N,4,!0)),e.setAttribute("aTint",new Ot(t.C,4,!0)),e.setIndex(new Ot(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new oe(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),lp(this.far)}get orizzonte(){return!!this.far||!!this.farAt&&!this.farBusy}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,s]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?s.bitmap.close?.():this.addCell(i,s)}}tela(t){let e=t.bitmap.width,s=this.liberi.tele.get(e)?.pop();return s?s.source.data=t.bitmap:(s=new qe(t.bitmap),s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=!0,s.minFilter=tn,s.magFilter=We),s.anisotropy=t.dist<26?4:this.tier?2:1,s.needsUpdate=!0,s}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},s=e.C,r=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let o=1e9,a=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let x=e.ground.P[p];x<o&&(o=x),x>a&&(a=x)}let c=new Ki(new Z(s/2,(o+a)/2+8,s/2),Math.hypot(s*.72,(a-o)/2+24)),l=p=>(p%72+72)%72,h=(p,x,g)=>{p.boundingSphere=c;let m=new oe(p,x);m.position.set(e.ox,0,e.oz),m.renderOrder=g,m.frustumCulled=!1,lp(m),this.scene.add(m),i.meshes.push(m),this.fresh.push(m)},u=new ve;u.setAttribute("position",new Ot(e.ground.P,3)),u.setAttribute("normal",new Ot(e.ground.N,4,!0)),u.setAttribute("aTint",new Ot(e.ground.C,4,!0)),u.setIndex(new Ot(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(md,gd,{uMap:f(null),uNoise:f(this.noise),uC:f(s),uOff:f(new Wt)},{side:he});if(d.uniforms.uMap.value=r,d.uniforms.uC.value=s,d.uniforms.uOff.value.set(l(e.ox),l(e.oz)),h(u,d,10),e.objects){let p=e.objects,x=new ve;x.setAttribute("position",new Ot(p.P,3)),x.setAttribute("normal",new Ot(p.N,4,!0)),x.setAttribute("aCol",new Ot(p.C,4,!0)),x.setAttribute("aUv",new Ot(p.U,2)),x.setIndex(new Ot(p.I,1)),h(x,this.matObj,2)}if(e.folla){let p=e.folla,x=new ve;x.setAttribute("position",new Ot(p.P,3)),x.setAttribute("normal",new Ot(p.N,4,!0)),x.setAttribute("aCol",new Ot(p.C,4,!0)),x.setAttribute("aUv",new Ot(p.U,2)),x.setIndex(new Ot(p.I,1)),h(x,this.matFolla,1)}if(e.road){let p=e.road,x=new ve;x.setAttribute("position",new Ot(p.P,3)),x.setAttribute("normal",new Ot(p.N,4,!0)),x.setAttribute("aRoad",new Ot(p.A,4)),x.setIndex(new Ot(p.I,1));let g=this.liberi.strada.pop()||this.mk(Md,Sd,{uMap:f(null),uNoise:f(this.noise),uC:f(s)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});g.uniforms.uMap.value=r,g.uniforms.uC.value=s,h(x,g,4)}if(e.persone&&(i.persone=e.persone,i.ox=e.ox,i.oz=e.oz,this.arrivi++),e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,...x]of e.posti)this.posti.set(p,x);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(op(sp,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||op(np+e.goal,e.scale.toFixed(2))))}};function lp(n){n.updateMatrixWorld(!0),n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1}function e_(){let n=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];n.forEach((r,o)=>{let a=r*Math.PI/180;for(let c=0;c<=t;c++){let l=c/t*2*Math.PI;if(e.push(Math.cos(a)*Math.cos(l)*10,Math.sin(a)*10,Math.cos(a)*Math.sin(l)*10),o&&c){let h=o*(t+1)+c,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let s=new ve;return s.setAttribute("position",new ge(e,3)),s.setIndex(i),s}var cp=(n,t,e)=>new Ot(n,t,e),Zs=class{constructor(t,e,i,s,r,{raggio:o=420,vicino:a=60}={}){this.w=t,this.max=e,this.raggio2=o*o,this.vicino2=a*a,this.o=r,this.gruppo=new $e,this.gruppo.position.set(r.x,r.y,r.z),this.parti=[i,s].map((c,l)=>{let h=new gn;for(let[x,g,m,v]of c.attributi)h.setAttribute(x,cp(g,m,v));h.setIndex(cp(c.indici,1));let u=l?this.parti0.D:[new Float32Array(e*4),new Float32Array(e*4)],f=l?this.parti0.A:u.map(x=>{let g=new ji(x,4);return g.setUsage(Hr),g});h.setAttribute("iA",f[0]),h.setAttribute("iB",f[1]),h.instanceCount=0;let d=new oe(h,c.materiale);d.frustumCulled=!1,d.renderOrder=l?5:0,this.gruppo.add(d);let p={g:h,m:d,D:u,A:f};return l||(this.parti0=p),p}),t.scene.add(this.gruppo),this.gruppo.updateMatrixWorld(!0),this.gruppo.matrixAutoUpdate=!1,this.vicine=[],this.lontane=[]}inizia(){let t=this.w.camera,e=t.matrixWorld.elements;this.vicine.length=this.lontane.length=0,this.cx=t.position.x-this.o.x,this.cy=t.position.y-this.o.y,this.cz=t.position.z-this.o.z;let i=Math.hypot(e[8],e[10])||1;this.dx=-e[8]/i,this.dz=-e[10]/i}metti(t,e,i,s,r,o,a,c,l=!0){let h=t-this.cx,u=i-this.cz,f=h*h+u*u,d=h*this.dx+u*this.dz;f>this.raggio2||d<-4||f>200&&d*d<f*.27||(l&&f<this.vicino2?this.vicine:this.lontane).push(t,e,i,s,r,o,a,c)}fine(){let[t,e]=this.parti0.D,i=Math.min(this.max,(this.vicine.length+this.lontane.length)/8),s=Math.min(i,this.vicine.length/8),r=0;for(let o of[this.vicine,this.lontane])for(let a=0;a<o.length&&r<i;a+=8,r++)for(let c=0;c<4;c++)t[r*4+c]=o[a+c],e[r*4+c]=o[a+4+c];if(this.parti[0].g.instanceCount=i,this.parti[1].g.instanceCount=s,this.parti[0].m.visible=i>0,this.parti[1].m.visible=s>0,i)for(let o of this.parti0.A)o.needsUpdate=!0}dispose(){this.w.scene.remove(this.gruppo);for(let{g:t,m:e}of this.parti)t.dispose(),e.material.dispose()}},Js=(n,t,e=1)=>new re({glslVersion:_e,vertexShader:t,fragmentShader:`precision mediump float; uniform float uK2; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK2*${e.toFixed(2)}); }`,side:he,uniforms:{uSun:n.light.uSun,uK2:n.shadowK},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:Gr,stencilRef:0,stencilZPass:kr}),Ks="uniform vec3 uSun; void main(){ vec3 p=position, n=normal; posa(p,n); float d=max(0.,p.y-iA.y); vec4 w=modelMatrix*vec4(p,1.); w.xyz-=uSun*(d/max(uSun.y,.12)); w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }";var i_=.93,n_=.49,s_=1.43,r_=1.155;function Zr(n=!1){let t=[],e=[],i=[],s=(c,l,h,u=!0)=>{let f=n?Math.min(4,l):l,d=n?[h[0],h[h.length-1]]:h,p=t.length/3;if(d.forEach(([y,E,M,_,A,L],w)=>{let D=w&&d[w-1][5]!==L&&w<d.length-1;for(let O=0;O<(D?2:1);O++)for(let P=0;P<f;P++){let z=(P+.5)/f*2*Math.PI;t.push(E+Math.sin(z)*_,y,M+Math.cos(z)*A),e.push(c,D&&!O?d[w-1][5]:L,0,0)}if(w)for(let O=0;O<f;O++){let P=p-f+O,z=p-f+(O+1)%f;i.push(P,z,P+f,z,z+f,P+f)}p+=(D?2:1)*f}),n||!u)return;let x=t.length/3,[g,m,v,,,S]=d[d.length-1];t.push(m,g+.012,v),e.push(c,S,0,0);for(let y=0;y<f;y++)i.push(x-f+y,x-f+(y+1)%f,x)};s(0,6,[[.86,0,0,.165,.12,2],[1.02,0,0,.16,.115,1],[1.38,0,0,.205,.12,1],[1.48,0,-.005,.085,.07,1]]),s(0,6,[[1.45,0,0,.054,.056,0],[1.555,0,.004,.05,.055,0],[1.585,0,.022,.066,.084,0],[1.705,0,.014,.084,.104,5],[1.785,0,-.002,.056,.07,5]]);for(let[c,l]of[[-1,1],[1,3]]){let h=c*.095;s(l,5,[[.47,h,.004,.058,.062,0],[.64,h,0,.098,.102,2],[.93,h*.95,0,.104,.114,2]]),s(l+1,5,[[.07,h,-.012,.04,.044,3],[.32,h,-.016,.056,.064,3],[.5,h,.002,.058,.062,0]],!1),s(l+1,4,[[0,h,.05,.06,.175,4],[.1,h,.01,.05,.11,4]]);let u=c*.215;s(l+4,4,[[1.14,u*1.07,0,.044,.048,0],[1.25,u*1.04,0,.064,.068,1],[1.4,u*.94,0,.064,.07,1],[1.475,u*.8,0,.04,.052,1]]),s(l+5,4,[[.84,u*1.1,.005,.03,.04,0],[1.155,u*1.07,0,.044,.048,0]],!1)}let r=t.length/3,o=new Float32Array(r*3);for(let c=0;c<i.length;c+=3){let[l,h,u]=[i[c]*3,i[c+1]*3,i[c+2]*3],f=[0,1,2].map(x=>t[h+x]-t[l+x]),d=[0,1,2].map(x=>t[u+x]-t[l+x]),p=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]];for(let x of[l,h,u])for(let g=0;g<3;g++)o[x+g]+=p[g]}let a=new Int8Array(r*4);for(let c=0;c<r;c++){let l=Math.hypot(o[c*3],o[c*3+1],o[c*3+2])||1;for(let h=0;h<3;h++)a[c*4+h]=o[c*3+h]/l*127}return{P:Float32Array.from(t),N:a,S:Uint8Array.from(e),I:Uint16Array.from(i)}}var dp=`in vec4 aP, iA, iB; const float AN=${i_}, GI=${n_}, SP=${s_}, GO=${r_};
vec3 gira(vec3 p, float y, float s, float c){ p.y-=y; return vec3(p.x, y+p.y*c-p.z*s, p.y*s+p.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5); float a=iB.y, g=iB.z, f=iB.x+((L==3||L==4||L==7||L==8)?3.14159:0.), s, c;
 if(L>0&&L<5){ float t=-(.10+.72*sin(f))*a; if(L==2||L==4){ float k=(.20+1.15*max(0.,cos(f)))*a; s=sin(k); c=cos(k); p=gira(p,GI,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,AN,s,c); n=gira(n,0.,s,c); }
 else if(L>4){ float t=mix(.75*sin(f)*a,-2.9,g), k=mix(-1.45*a-.12,-.2,g); if(L==6||L==8){ s=sin(k); c=cos(k); p=gira(p,GO,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,SP,s,c); n=gira(n,0.,s,c); }
 if(L==0||L>4){ s=sin(.16*a); c=cos(.16*a); p=gira(p,AN,s,c); n=gira(n,0.,s,c); } p.y+=abs(cos(iB.x))*.045*a+max(0.,sin(iB.x*1.3))*.22*step(.5,g); p*=.95+.09*fract(iB.w*3.);
 s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`,o_=`${dp} ${ee.lightDecl} ${ee.fogDecl} uniform vec3 uK[32]; uniform float uM[8]; out vec3 vL; out highp vec2 vR; flat out vec3 vC, vD; flat out float vT;
const vec3 PE[5]=vec3[5](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[5]=vec3[5](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.62,.48,.28));
void main(){ int t=int(aP.y+.5), k=int(iB.w); float r=fract(iB.w); vec3 p=position, n=normal; vR=vec2(position.x,position.y); posa(p,n); float m=uM[k]; bool tu=m>3.5; if(tu) m-=4.; vT=t==1?m:0.; vD=uK[k*4+1];
 vC=t==0?PE[int(r*4.99)]:t==5?CA[int(fract(r*13.)*4.99)]:t==1?uK[k*4]:t==2?uK[k*4+2]:t==3?uK[k*4+3]:vec3(.09,.09,.10)+(tu?0.:step(.6,fract(r*29.)))*vec3(.75,.78,.70); if(tu){ if(t==0&&aP.x>.5) vC=aP.x<4.5?uK[k*4+2]:uK[k*4]; else if(t==5) vC=vD; }
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,a_=`precision mediump float; in vec3 vL; in highp vec2 vR; flat in vec3 vC, vD; flat in float vT; in vec4 vFog; out vec4 o;
void main(){ vec3 c=vC; if(vT>1.5) c=mix(c,vD,step(abs(vR.y-1.17),.035)); else if(vT>.5) c=mix(c,vD,step(.5,fract(vR.x*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`,hp=null,up=null,bl=n=>new Z(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),fp=n=>({attributi:[["position",n.P,3],["normal",n.N,4,!0],["aP",n.S,4]],indici:n.I}),zn=class extends Zs{constructor(t,e,i,s,r){hp||=Zr(),up||=Zr(!0);let o=[],a=new Float32Array(8);for(let c=0;c<8;c++){let l=i[Math.min(c,i.length-1)];o.push(bl(l[0]),bl(l[1]),bl(l[2]),bl(l[3])),a[c]=l[4]||0}super(t,e,{...fp(hp),materiale:new re({glslVersion:_e,vertexShader:o_,fragmentShader:a_,uniforms:{...t.light,uK:{value:o},uM:{value:a}}})},{...fp(up),materiale:Js(t,dp+Ks)},s,r)}uno(t,e,i,s,r=0,o=0,a=0,c=0,l=0){this.metti(t,e,i,s,r,o,a,c+Math.min(.99,l))}};var gp=`in vec4 iA; in vec3 iB; uniform highp float uTempo; uniform highp vec3 uMe;
float qui(){ return distance(iA.xz,uMe.xz); } float caldo(){ return smoothstep(75.,15.,qui()); }
float salto(int G, float e){ float a=G==1?.17:G==6?.08:G==2||G==3?.055:.03; return a*abs(sin(uTempo*(4.6+1.5*fract(iB.y*7.))+iB.y*37.7))*e; }
float taglia(int G){ float r=iB.y; return fract(r*91.)<.09&&G!=3&&G!=4?.66:.94+.10*fract(r*53.); }
vec2 giro(){ vec2 d=uMe.xz-iA.xz; float a=mod(atan(d.x,d.y)-iA.w+3.14159,6.28319)-3.14159, b=iA.w+clamp(a,-1.25,1.25)*smoothstep(48.,14.,qui()); return vec2(sin(b),cos(b)); }
`,xp=`in vec4 aP; ${gp} const float SP=1.43, GO=1.155;
void gx(inout vec3 p, inout vec3 n, float y, float a){ float s=sin(a), c=cos(a); p.y-=y; p=vec3(p.x,y+p.y*c-p.z*s,p.y*s+p.z*c); n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5), G=int(iB.x+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(), q=G>2&&G<6?1.:mix(.10+.55*step(.72,fract(r*5.)),1.,e), sg=p.x>0.?1.:-1.;
 if(L>4){ bool su=L>6; float w=clamp((GO-p.y)/.31,0.,1.)*((L==6||L==8)?1.:0.), t=-.08, k=-.22, o=0., m=0.;
  if(G==0){ t=-.92; k=-1.05; m=.135+.075*sin(T*(11.+3.*fract(r*9.))+f); } else if(G==1){ t=-2.72+.22*sin(T*7.+f); k=-.25; o=.20; }
  else if(G==2){ if(su){ t=-2.60; k=-.20; o=.10+.34*sin(T*8.5+f); } } else if(G==3){ t=-2.62; k=-.20; o=.13; }
  else if(G==4){ if(su){ t=-2.35+.12*sin(T*2.6+f); k=-.30; o=.22*sin(T*3.1+f); } } else if(G==5){ t=-1.22; k=-.95; m=.115; }
  else { if(su){ t=-1.75-.55*sin(T*9.+f); k=-1.15; } else { t=-.55; k=-1.25; m=.05; } }
  p.x-=sg*m*w*q; gx(p,n,GO,L==6||L==8?mix(-.18,k,q):0.); gx(p,n,SP,mix(-.04,t,q)); float a=sg*o*q, s=sin(a), c=cos(a), x0=sg*.19, dx=p.x-x0, dy=p.y-SP; p.x=x0+dx*c+dy*s; p.y=SP+dy*c-dx*s;
 } else if(L==0) p.x+=.018*sin(T*1.9+f)*max(0.,p.y-.9);
 float kk=taglia(G); p*=kk; p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); }`,l_=`${xp} ${ee.lightDecl} ${ee.fogDecl} out vec3 vL; out highp float vR; flat out vec3 vC; flat out float vT;
const vec3 PE[6]=vec3[6](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.90,.70,.56),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[6]=vec3[6](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.66,.53,.32),vec3(.60,.58,.56)),
 MA[12]=vec3[12](vec3(.93,.93,.92),vec3(.80,.12,.16),vec3(.10,.34,.62),vec3(.97,.79,.12),vec3(.16,.55,.36),vec3(.15,.16,.18),vec3(.55,.75,.88),vec3(.94,.55,.18),vec3(.88,.38,.58),vec3(.46,.48,.52),vec3(.90,.86,.76),vec3(.36,.25,.50)), PA[6]=vec3[6](vec3(.17,.23,.36),vec3(.14,.15,.17),vec3(.30,.38,.52),vec3(.62,.55,.43),vec3(.35,.36,.38),vec3(.80,.77,.70));
void main(){ int L=int(aP.x+.5), t=int(aP.y+.5), z=int(iB.z+.5); float r=iB.y; vec3 p=position, n=normal; vR=position.x; posa(p,n); bool sua=fract(r*3.7)<.70; vec3 m=z==1&&sua?vec3(.50,.10,.17):z==2&&sua?vec3(.95):MA[int(fract(r*17.3)*11.99)], b=PA[int(fract(r*23.1)*5.99)]; vT=t==1&&z==2&&sua?1.:0.;
 if(t==0) t=L>0&&L<5?(fract(r*8.1)<.62?2:0):(L>4&&fract(r*6.7)<.22?1:0); else if(t==3&&fract(r*8.1)<.62) t=2;
 vC=t==0?PE[int(fract(r*11.9)*5.99)]:t==1?m:t==2?b:t==3?vec3(.92):t==4?mix(vec3(.90),vec3(.13,.13,.15),step(.45,fract(r*29.))):fract(r*41.)<.22?(z==1?vec3(.50,.10,.17):MA[int(fract(r*43.7)*11.99)]):CA[int(fract(r*13.)*5.99)];
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,c_="precision mediump float; in vec3 vL; in highp float vR; flat in vec3 vC; flat in float vT; in vec4 vFog; out vec4 o; void main(){ vec3 c=vC; if(vT>.5) c=mix(c,vec3(.10,.10,.11),step(.5,fract(vR*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",pp=[["#ffffff","#c8102e"],["#ffe14a","#1b1d1f"],["#ffd6e6","#b3122a"],["#d9f1ff","#14509a"],["#d8b98a","#2a1c12"],["#e4f5d8","#1d6b34"],["#ffffff","#14509a"],["#ff8a3c","#ffffff"]],h_=n=>n?[["FORZA",n],["VAI",n+"!"],["DAI DAI","DAI!"],[n,"\u2665"],["NON","MOLLARE"],["SPINGI",n],["GRANDE",n],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI CON",n],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX",n],["FACCI","SOGNARE"],["W "+n,null],[n,"N\xB0 1"]]:[["FORZA!",null],["VAI","COS\xCC!"],["DAI DAI","DAI!"],["SEI","FORTE"],["NON","MOLLARE"],["SPINGI!",null],["GRANDE!",null],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI","CON TE"],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX","!!!"],["FACCI","SOGNARE"],["AL\xC9","AL\xC9 AL\xC9"],["N\xB0 1",null]];function u_(n){return Ce(1024,1024,t=>{t.fillStyle="#8d929a",t.fillRect(0,0,1024,1024),h_(n).forEach(([i,s],r)=>{let o=r%4*256,a=Math.floor(r/4)*160,[c,l]=pp[(r*3+(r>>2))%pp.length];if(t.save(),t.beginPath(),t.rect(o,a,256,160),t.clip(),t.translate(o,a),t.fillStyle=c,t.fillRect(0,0,256,160),r%3===1&&(t.strokeStyle=l,t.lineWidth=6,t.strokeRect(9,9,238,142)),s==="\u2665"){oi(t,i,128,54,226,82,l,r+3),t.fillStyle="#d3122e";for(let h of[-46,0,46])$r(t,128+h,121,19)}else s?(oi(t,i,128,46,222,68,l,r+3),oi(t,s,128,114,228,78,l,r+23)):oi(t,i,128,84,226,112,l,r+3);t.restore()});let e=(i,s)=>{t.save(),t.beginPath(),t.rect(i*256,800,256,160),t.clip(),t.translate(i*256,800),s(),t.restore()};e(0,()=>["#0a8a4e","#f7f6f2","#c8102e"].forEach((i,s)=>{t.fillStyle=i,t.fillRect(s*85.4,0,86,160)})),e(1,()=>{t.fillStyle="#7f1a2b",t.fillRect(0,0,256,160),Xe(t,n||"FORZA",128,84,220,96,"#f3ead8",1.3)}),e(2,()=>{for(let i=0;i<8;i++)t.fillStyle=i%2?"#17181b":"#f4f5f6",t.fillRect(i*32,0,33,160)}),e(3,()=>{t.fillStyle="#0b57a4",t.fillRect(0,0,256,160),Xe(t,n||"VAI!",128,84,220,96,"#ffd21a",1.3)})},8)}function f_(){let n=[],t=[],e=[],i=[],s=(o,a,c,l)=>{let h=n.length/3;for(let u=0;u<4;u++)n.push(...o[u]),t.push(...a[u]),e.push(c);i.push(h,h+1,h+2,h,h+2,h+3),l&&i.push(h,h+2,h+1,h,h+3,h+2)};s([[-.52,0,0],[.52,0,0],[.52,.65,0],[-.52,.65,0]],[[0,0],[1,0],[1,1],[0,1]],0,!1),s([[.52,0,-.01],[-.52,0,-.01],[-.52,.65,-.01],[.52,.65,-.01]],[[2,0],[2,0],[2,0],[2,0]],0,!1),s([[-.014,-.35,0],[.014,-.35,0],[.014,1.62,0],[-.014,1.62,0]],[[2,0],[2,0],[2,0],[2,0]],1,!0);for(let o=0;o<6;o++){let a=o/6,c=(o+1)/6;s([[a*1.05,.92,0],[c*1.05,.92,0],[c*1.05,1.6,0],[a*1.05,1.6,0]],[[a,0],[c,0],[c,1],[a,1]],2,!0)}return{P:Float32Array.from(n),U:Float32Array.from(t),K:Float32Array.from(e),I:Uint16Array.from(i)}}var d_=`in vec2 aU; in float aK; ${gp} ${ee.lightDecl} ${ee.fogDecl} out highp vec2 vU; out vec3 vL; flat out float vV;
void main(){ int G=int(iB.x+.5), k=int(aK+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(); vec3 p=position, n=vec3(0.,0.,1.); vU=aU; vV=step(1.5,aU.x);
 if(G==3){ if(k>0) p=vec3(0.); else { float a=.10*(fract(r*19.)-.5)+.05*sin(T*2.6+f)*e, s=sin(a), c=cos(a), q=.90+.28*fract(r*31.); p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)*q+vec3(0.,1.90+.05*sin(T*5.+f)*e,.27); float i=floor(fract(r*97.)*19.99); vU=vec2((mod(i,4.)+.008+aU.x*.984)*.25,1.-(floor(i*.25)+.99-aU.y*.98)*.15625); } if(position.z<0.) n.z=-1.; }
 else { if(k<1) p=vec3(0.); else { if(k==2){ p.z+=.13*p.x*sin(T*6.2-p.x*5.5+f); p.y-=.10*p.x*p.x; n=normalize(vec3(-.6*cos(T*6.2-p.x*5.5+f)*p.x,.15,1.)); } float a=.20*sin(T*3.1+f)-.10, s=sin(a), c=cos(a); p=vec3(p.x*c+p.y*s,p.y*c-p.x*s,p.z)+vec3(.27,1.93,.16); float i=iB.z>1.5?(r<.5?2.:0.):iB.z>.5?(r<.5?1.:0.):(fract(r*7.)<.5?0.:3.); vU=vec2((i+.01+aU.x*.98)*.25,.21875-.15625+(.01+aU.y*.98)*.15625); } }
 p*=taglia(G); p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); vL=mix(vec3(1.),light(normalize(mat3(modelMatrix)*n)),.62); vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,p_="precision mediump float; in highp vec2 vU; in vec3 vL; flat in float vV; in vec4 vFog; uniform sampler2D uMap; out vec4 o; void main(){ vec3 c=vV>.5?vec3(.66,.55,.40):texture(uMap,vU).rgb; o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",Lh=null,Jr=null,Kr=null,js=null;function vp(n,t){let e=as(t);return js?.N===e||(js?.t.dispose(),js={N:e,t:u_(e)},n.renderer.initTexture(js.t)),js.t}function m_(n,t,e){let{N:i}=wh(n,e);t.E&&(vp(n,e),Rh(n,i))}var Nh=100,mp=240,g_=90,x_=185,jr=class{constructor(t,e,i=!1){this.w=t,this.gruppo=new $e,this.gruppo.matrixAutoUpdate=!1,this.me={value:new Z},this.vicini=0,Lh||=Zr(),Jr||=Zr(!0),Kr||=f_();let s={...t.light,uTempo:vn,uMe:this.me},r=(h,u,f={})=>new re({glslVersion:_e,vertexShader:h,fragmentShader:u,uniforms:{...s,...f}}),o=r(l_,c_),a=Js(t,xp+Ks);a.uniforms.uTempo=vn,a.uniforms.uMe=this.me;let c=(h,u,f,d,p)=>this.parte(h,u,f,d,p),l=h=>[["position",h.P,3],["normal",h.N,4,!0],["aP",h.S,4]];this.a=c(Lh,Nh,o,l(Lh)),this.o=c(Jr,Nh,a,l(Jr),this.a),this.o.m.renderOrder=5,this.b=c(Jr,mp,o,l(Jr)),this.c=c(Kr,g_,r(d_,p_,{uMap:{value:i?Ce(4,4,()=>{}):vp(t,e)}}),[["position",Kr.P,3],["aU",Kr.U,2],["aK",Kr.K,1]]),i||t.scene.add(this.gruppo)}parte(t,e,i,s,r){let o=new gn;for(let[l,h,u,f]of s)o.setAttribute(l,new Ot(h,u,f));o.setIndex(new Ot(t.I,1));let a=r?.A||[4,3].map(l=>{let h=new ji(new Float32Array(e*l),l);return h.setUsage(Hr),h});o.setAttribute("iA",a[0]),o.setAttribute("iB",a[1]),o.instanceCount=0;let c=new oe(o,i);return c.frustumCulled=!1,this.gruppo.add(c),{g:o,m:c,A:a,max:e,n:0}}metti(t,e,i,s,r,o,a,c){if(t.n>=t.max)return;let l=t.n++,h=t.A[0].array,u=t.A[1].array;h[l*4]=e,h[l*4+1]=i,h[l*4+2]=s,h[l*4+3]=r,u[l*3]=o,u[l*3+1]=a,u[l*3+2]=c}aggiorna(t,e=14){let i=this.gruppo.position,s=this.w;if(this.s===void 0||Math.abs(t.s-this.s)>5||s.arrivi!==this.visti||e!==this.dietro||t.dir!==this.dir){this.s=t.s,this.visti=s.arrivi,this.dietro=e,this.dir=t.dir,i.set(t.x,0,t.z),this.gruppo.updateMatrix(),this.gruppo.updateMatrixWorld(!0);let r=0,o=0,a=1;for(let c of[this.a,this.b,this.c])c.n=0;for(let c of[0,1]){for(let l of s.cells.values()){let h=l.persone;if(h)for(let u=0;u<h.length;u+=8){let f=(h[u+7]-t.s)*t.dir;if(f<-e||f>x_)continue;let d=Math.abs(f),p=d<30;if(!c){d<24&&r++,p||o++;continue}if(!p&&h[u+5]*7.7%1>a)continue;let x=l.ox+h[u]-t.x,g=l.oz+h[u+2]-t.z,m=h[u+4];this.metti(p&&this.a.n<Nh?this.a:this.b,x,h[u+1],g,h[u+3],m,h[u+5],h[u+6]),(m===3||m===4)&&d<150&&this.metti(this.c,x,h[u+1],g,h[u+3],m,h[u+5],h[u+6])}}a=Math.min(1,mp/Math.max(1,o))}for(let c of[this.a,this.b,this.c]){c.g.instanceCount=c.n,c.m.visible=c.n>0;for(let l of c.A)l.clearUpdateRanges(),l.addUpdateRange(0,c.n*l.itemSize),l.needsUpdate=!0}this.o.g.instanceCount=this.a.n,this.o.m.visible=this.a.n>0,this.vicini=r}this.me.value.set(t.x-i.x,t.y,t.z-i.z)}dispose(){this.w.scene.remove(this.gruppo);for(let t of[this.a,this.o,this.b,this.c])t.g.dispose(),t.m.material.dispose()}};var v_=[[[-49.5,0],[-30,-22],[-35,-8],[-35,8],[-30,22],[-13,-13],[-19,0],[-13,13],[7,-21],[11,0],[7,21]],[[-49.5,0],[-31,-21],[-36,-7],[-36,7],[-31,21],[-11,-23],[-16,-7],[-16,7],[-11,23],[6,-7],[4,8]]],Gi=(n,t,e)=>n<t?t:n>e?e:n,Dh=(n,t)=>Math.hypot(n.u-t.u,n.v-t.v),El=class{constructor(t=Math.random){this.r=t,this.G=[];for(let e of[0,1])v_[e].forEach(([i,s],r)=>this.G.push({s:e,n:r,bu:i,bv:s,u:0,v:0,vu:0,vv:0,dir:0,fase:t()*6,gesto:0}));this.arbitro={u:4,v:6,vu:0,vv:0,dir:0,fase:0},this.palla={u:0,v:0,h:0},this.gol=[0,0],this.t=0,this.inizio(0,!0)}squadra(t){return t?this.G.slice(11):this.G.slice(0,11)}verso(t){return t?-1:1}posto(t){let e=this.verso(t.s),i=this.palla;if(this.stato==="centro")return[Math.min(-1.5,t.bu*.82+(t.n>7?-9:0))*e,t.bv];if(!t.n)return[e*-Gi(50.5-Math.max(0,i.u*e)*.16,41,50.5),Gi(i.v*.16,-3,3)];let s=this.s===t.s?7:-4;return[Gi((t.bu+s)*.86*e+i.u*.52,-50,50),Gi(t.bv*.84+i.v*.34,-32.5,32.5)]}inizio(t,e=!1){if(this.stato="centro",this.attesa=e?1.5:7,this.s=t,this.c=this.G[t*11+9],this.volo=null,Object.assign(this.palla,{u:0,v:0,h:0}),e)for(let i of this.G)[i.u,i.v]=this.posto(i)}calcia(t,e,i,s,r){let o=this.palla,a=Math.hypot(t-o.u,e-o.v);this.volo={u0:o.u,v0:o.v,u:t,v:e,t:0,d:Math.max(.15,a/i),alto:s,poi:r,h1:r.h||0},this.c=null}passa(){let t=this.c,e=this.verso(t.s),i=this.squadra(1-t.s),s=null;for(let u of this.squadra(t.s)){if(u===t)continue;let f=Dh(u,t);if(f<5||f>42||!u.n&&(t.u*e>-20||this.r()<.6))continue;let d=Math.min(9,...i.map(x=>Dh(x,u))),p=(u.u-t.u)*e*.09+d*.34-Math.abs(f-16)*.05+this.r()*2.4;(!s||p>s[0])&&(s=[p,u,f])}if(!s)return;let[,r,o]=s,a=o/15,c=Gi(r.u+r.vu*a*.7,-51,51),l=Gi(r.v+r.vv*a*.7,-33,33);if(this.r()<.1+o*.004){let u=this.r()*6.28,f=Gi(c+Math.cos(u)*5,-51,51),d=Gi(l+Math.sin(u)*5,-33,33),p=this.G.filter(x=>x.s!==t.s).reduce((x,g)=>Math.hypot(g.u-f,g.v-d)<Math.hypot(x.u-f,x.v-d)?g:x);this.calcia(f,d,14,o>24?3.5:.1,{a:p})}else this.calcia(c,l,o>24?17:15,o>24?4:.1,{a:r})}tira(){let t=this.c,e=this.verso(t.s),i=this.r(),s=(this.r()-.5)*6.4,r=Math.hypot(52.5*e-t.u,t.v),o=.34-r*.007;this.tiri=(this.tiri||0)+1,i<o?this.calcia(e*53.6,s,25,.4,{gol:t,h:.2+this.r()*1.7}):i<.74?this.calcia(e*50.8,Gi(s,-3,3),24,.3,{a:this.G[(1-t.s)*11],para:!0,h:.9}):this.calcia(e*55.4,(s>0?1:-1)*(4.4+this.r()*5),24,1,{fuori:1-t.s,h:this.r()*2.5})}passo(t){this.t+=t;let e=this.palla,i=null;if(this.volo){let h=this.volo;h.t+=t/h.d;let u=Math.min(1,h.t);if(e.u=h.u0+(h.u-h.u0)*u,e.v=h.v0+(h.v-h.v0)*u,e.h=4*h.alto*u*(1-u)+h.h1*u,u===1){this.volo=null;let f=h.poi;f.gol?(this.gol[f.gol.s]++,this.festa=f.gol,this.stato="gol",this.attesa=7,i="gol"):f.fuori!==void 0?(this.stato="rinvio",this.attesa=2.6,this.s=f.fuori):(this.c=f.a,this.s=f.a.s,this.pensa=f.para?1.6:.5+this.r()*1.5,this.stato="gioco",f.para||(e.h=0))}}this.stato==="gol"&&(this.attesa-=t)<0?this.inizio(1-this.festa.s):this.stato==="centro"&&(this.attesa-=t)<0?(this.stato="gioco",this.pensa=.1):this.stato==="rinvio"&&(this.attesa-=t)<0&&(this.stato="gioco",this.c=this.G[this.s*11],Object.assign(e,{u:-47*this.verso(this.s),v:this.c.v*.5,h:0}),this.c.u=e.u-this.verso(this.s)*.6,this.c.v=e.v,this.pensa=.4);let s=this.c,r=s?this.verso(s.s):0;if(s&&this.stato==="gioco"){this.pensa-=t;let h=Math.hypot(52.5*r-s.u,s.v*1.3);this.pensa<0&&(s.n&&h<27&&this.r()<.62?this.tira():this.passa(),this.c&&(this.pensa=.5))}let o=1-this.s,a=this.stato==="gioco"?this.squadra(o).filter(h=>h.n).sort((h,u)=>(h.u-e.u)**2+(h.v-e.v)**2-(u.u-e.u)**2-(u.v-e.v)**2).slice(0,2):[];for(let h of this.G){let[u,f]=this.posto(h),d=0,p=0,x=this.volo?.poi.a;if(this.stato==="gol")h.s===this.festa.s&&h.n?(u=this.verso(h.s)*46+h.n%4*1.3-2,f=(this.festa.v<0?-1:1)*28+h.n%3*1.5,d=6.2,p=1):(u=h.u*.7,f=h.v,d=1.6);else if(h===s&&this.stato==="gioco")u=h.u+r*9,f=Gi(h.v+Math.sin(this.t*.9+h.n)*5+(Math.abs(h.u)>38?-h.v*.25:0),-31,31),d=h.n?5.4:.4;else if(h===x)u=this.volo.u,f=this.volo.v,d=7;else if(a[0]===h)u=e.u-(r||0)*-1.2,f=e.v,d=6.6;else if(a[1]===h)u=e.u+(r||0)*4,f=e.v+2,d=5.4;else{let g=Math.hypot(u-h.u,f-h.v);d=g<.8?0:g<5?1.8:this.stato==="centro"?3.6:4.8}this.muovi(h,u,f,d,t),h.gesto+=(p-h.gesto)*Math.min(1,t*5)}for(let h=0;h<22;h++)for(let u=h+1;u<22;u++){let f=this.G[h],d=this.G[u],p=f.u-d.u,x=f.v-d.v,g=p*p+x*x;if(g<.8&&g>1e-6){let m=Math.sqrt(g),v=(.9-m)*.5;f.u+=p/m*v,f.v+=x/m*v,d.u-=p/m*v,d.v-=x/m*v}}if(s&&this.stato==="gioco"&&this.c===s){e.h=s.n||this.pensa<.4?0:.95;let h=Math.hypot(s.vu,s.vv)||1,u=.55+.25*Math.abs(Math.sin(s.fase));e.u=s.u+s.vu/h*u,e.v=s.v+s.vv/h*u;for(let f of a)if(Dh(f,e)<1.1&&this.r()<t*.9){this.c=f,this.s=f.s,this.pensa=.6+this.r();break}}let c=this.arbitro,l=Math.hypot(e.u-c.u,e.v-c.v);return this.muovi(c,e.u*.8-6,e.v*.6+8,l>16?5:l>9?2.6:.8,t),i}muovi(t,e,i,s,r){let o=e-t.u,a=i-t.v,c=Math.hypot(o,a),l=c<.4?0:Math.min(s,c*1.6),h=Math.min(1,r*3.2);t.vu+=((c?o/c*l:0)-t.vu)*h,t.vv+=((c?a/c*l:0)-t.vv)*h,t.u+=t.vu*r,t.v+=t.vv*r;let u=Math.hypot(t.vu,t.vv),f=this.palla,p=(u>.7?Math.atan2(t.vv,t.vu):Math.atan2(f.v-t.v,f.u-t.u))-t.dir;p-=Math.round(p/6.2832)*6.2832,t.dir+=p*Math.min(1,r*7),t.corsa=Gi(u/5.6,0,1.1),t.fase=(t.fase+r*(u>.2?5.5+u*1.05:0))%(2*Math.PI*10)}};var Qr=n=>new Z(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255));function _p(n,t){let e=new gn,i=new Float32Array(n*4);for(let s=0;s<i.length;s++){let r=Math.sin(s*78.233+1.7)*43758.5453;i[s]=r-Math.floor(r)}return e.setAttribute("position",new ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iR",new ji(i,4)),t&&e.setAttribute("iA",new ji(t,3)),e.instanceCount=n,e}var to=class{constructor(t){this.w=t,this.u={uT:{value:0},uC:{value:[Qr("#ffffff"),Qr("#ffffff"),Qr("#ffffff")]}},this.mesh=new oe(_p(420),new re({glslVersion:_e,side:he,uniforms:this.u,vertexShader:`in vec4 iR; uniform highp float uT; uniform vec3 uC[3]; flat out vec3 vC;
void main(){ float f=iR.w*6.283, y=4.+15.*iR.y-uT*(1.7+1.1*iR.w), g=step(y,.04), a=mix(uT*(2.5+6.*iR.w)+f,0.,g), b=mix(uT*(1.5+4.*iR.x),0.,g)+f, s=sin(a), c=cos(a); y=max(y,.04); vec3 q=vec3(position.x*.055,position.y*.10*s,position.y*.10*c); vC=uC[int(iR.w*2.99)]*(.70+.30*abs(c)); s=sin(b); c=cos(b); q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q+vec3((iR.x-.5)*42.+sin(uT*1.3+f)*.7*(1.-g),y,(iR.z-.5)*42.+cos(uT*1.1+f)*.7*(1.-g)),1.); }`,fragmentShader:"precision mediump float; flat in vec3 vC; out vec4 o; void main(){ o=vec4(vC,1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.scene.add(this.mesh)}lancia(t,e,i,s,r){this.mesh.position.set(t,e,i),s.forEach((o,a)=>this.u.uC.value[a].copy(Qr(o))),this.da=r,this.mesh.visible=!0}aggiorna(t){if(!this.mesh.visible)return;let e=Math.max(0,(t-this.da)/1e3);this.u.uT.value=e,e>14&&(this.mesh.visible=!1)}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Qs=class{constructor(t,e,i,s){let o=new Float32Array(i.length*12*3);i.forEach((a,c)=>{for(let l=0;l<12;l++)o.set(a,(c*12+l)*3)}),this.w=t,this.fine=0,this.u={...t.light,uT:{value:0},uA:{value:0},uC:{value:Qr(s)}},this.mesh=new oe(_p(i.length*12,o),new re({glslVersion:_e,transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`in vec4 iR; in vec3 iA; uniform highp float uT; uniform float uA; uniform vec3 uC; ${ee.lightDecl} ${ee.fogDecl} out vec2 vU; out vec4 vC;
void main(){ float l=fract(uT*(.085+.035*iR.x)+iR.y), r=mix(.7,6.4,sqrt(l)); vec4 mv=modelViewMatrix*vec4(iA+vec3(l*l*9.+(iR.z-.5)*3.*l,l*15.,l*l*3.+(iR.w-.5)*3.*l),1.); mv.xy+=position.xy*r; fog(mv.xyz); vU=position.xy; vC=vec4(uC*(uSky*.55+uSunCol*.42+.12)*vFog.a+vFog.rgb,uA*smoothstep(0.,.10,l)*(1.-l)*.95); gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in vec2 vU; in vec4 vC; out vec4 o; void main(){ float d=1.-dot(vU,vU); if(d<=0.) discard; o=vec4(vC.rgb,vC.a*d*d); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.mesh.position.set(e.x,e.y,e.z),t.scene.add(this.mesh)}accendi(t,e){e>this.fine&&(this.da=e),this.fine=e+t*1e3}aggiorna(t,e){let i=e&&t<this.fine+3e3&&t>=this.da;this.mesh.visible=!!i,i&&(this.u.uT.value=t/1e3%1e3,this.u.uA.value=Math.min(1,(t-this.da)/2500,Math.max(0,(this.fine+3e3-t)/5e3)))}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var __=[1,1,1],yp=n=>`${Math.floor(n/60)}:${String(Math.floor(n)%60).padStart(2,"0")}`,Tl=(n,t=0)=>n.toFixed(t).replace(".",","),Al=[0,1,2,3,4,5,6,7].map(n=>[n%2*896,198+Math.floor(n/2)*78,896,76]),Uh=([n,t,e,i])=>[(n+2)/2048,1-(t+i-2)/512,(n+e-2)/2048,1-(t+2)/512];function y_(n,t,e){return Ce(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),x=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${x})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=Pe(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let s=[...n.testo],r=s.map(f=>i.measureText(f).width),o=r.reduce((f,d)=>f+d,0),a=(e-56)/o,c=28,l=n.key==="allianz"?"#16171a":"#6f1222";s.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,x=Math.sin(d*7.3+1)*.5;i.save(),i.translate(c+r[d]*a/2,100+p*9),i.rotate(x*.05),i.scale(a,1),i.fillStyle=i.strokeStyle=l,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-r[d]/2,0),i.strokeText(f,-r[d]/2,0),i.restore(),c+=r[d]*a});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];Al.forEach(([f,d,p,x],g)=>{if(g%2)Ws(i,g>>1,f,d,p,x);else{let[m,v,S]=h[g>>1];i.fillStyle=v,i.fillRect(f,d,p,x),i.font=Pe(700,74),i.fillStyle=S,i.textAlign="center",i.textBaseline="middle";let y=i.measureText(m).width,E=y<p*.36?2:1;for(let M=0;M<E;M++)i.save(),i.translate(f+p*(M+.5)/E,d+x/2+4),i.scale(Math.min(1.25,(p/E-50)/y),1),i.fillText(m,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let m=0;m<p;m+=4)i.fillRect(f+m,d,1,x)}),(n.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let x=200+p*150;if(i.fillStyle=f,i.fillRect(1800,x,240,146),i.fillStyle=d,n.key==="allianz")for(let g=0;g<240;g+=60)i.fillRect(1800+g+30,x,30,146);else p&&i.fillRect(1800,x+49,240,48)})},8)}var M_=[["#8a1538","#ffffff","#f4f3ef","#1b1b1d",0],["#f3f4f5","#2c5aa8","#2c5aa8","#f3f4f5",1],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e88a1f","#ffffff","#b8650f","#e88a1f",0],["#d7e63a","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#4a1220","#ffffff","#23262b","#23262b",0]],S_=[["#f4f4f2","#17181b","#17181b","#f4f4f2",1],["#f2c21a","#1b4f9c","#1b4f9c","#f2c21a",0],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e4572e","#ffffff","#a63a1a","#e4572e",0],["#5ec5e8","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#17181b","#ffffff","#23262b","#23262b",0]],eo=class{constructor(t,e,i,s){let r=this.S=hu(i.key,e.frame,i.y),o=as(s);this.w=t,this.zone=i,this.N=o,this.ola=null;let a=($,q,K)=>{let[lt,C]=r.mondo($,q);return[lt-r.x,K,C-r.z]},c=($,q,K,lt,C,B,I,F=__)=>{let V=[K[0]-q[0],K[1]-q[1],K[2]-q[2]],X=[C[0]-q[0],C[1]-q[1],C[2]-q[2]],N=[V[1]*X[2]-V[2]*X[1],V[2]*X[0]-V[0]*X[2],V[0]*X[1]-V[1]*X[0]],Y=Math.hypot(...N)||1;$.quad(q,K,lt,C,N.map(et=>et/Y),F,B,I)},l=new fe,h=r.teli[0][3]-r.teli[0][2],u=Math.min(r.teli[0][4],h*r.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[$,q,K,lt]of r.teli){let C=Gl(r,$,q,u),B=C.length-1;for(let I=0;I<B;I++){let[F,V]=[C[I+1],C[I]],X=Y=>(1-Y/B)*f/2048,N=[X(I+1),1-190/512,X(I),1-2/512];c(l,a(...F,K),a(...V,K),a(...V,lt),a(...F,lt),6.28,N),c(l,a(...V,K),a(...F,K),a(...F,lt),a(...V,lt),0,void 0,[.86,.84,.8])}if(r.key==="filadelfia"&&$!=="W")for(let I=0;I<=B;I+=Math.max(1,Math.round(B/8)))this.palo(l,a(...C[I],0),.05,2.6,lt+.12)}let d=[],p=r.key!=="filadelfia";for(let $ of p?["N","S"]:["E"])for(let q=0;q<7;q++){let[K,lt]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][q],C=p?.52+lt:.35,B=Gl(r,$,C,62),I=Math.round((.5+K)*(B.length-1)),F=B[I],V=B[Math.min(B.length-1,I+1)],X=B[Math.max(0,I-1)],N=Math.hypot(V[0]-X[0],V[1]-X[1]),Y=q%2?1:-1,et=(V[0]-X[0])/N*Y,nt=(V[1]-X[1])/N*Y,rt={olimpico:10.6+(C-.5)/.43*8.9,allianz:13.2+(C-.36)/.54*17.8,filadelfia:2.1}[r.key]+1.3,dt=200+150*(q%2),pt=[1802/2048,1-(dt+144)/512,2038/2048,1-(dt+2)/512],Ct=Ft=>pt[0]+(pt[2]-pt[0])*Ft,St=Ft=>[F[0]+et*Ft*2.4,F[1]+nt*Ft*2.4];this.palo(l,a(...F,0),.025,rt-1.3,rt+1.9),$!=="S"&&d.push(a(...V,rt-.2));for(let Ft=0;Ft<5;Ft++){let qt=Ft/5,Gt=(Ft+1)/5,pe=6.05+.18*Ft;c(l,a(...St(qt),rt+.35),a(...St(Gt),rt+.35),a(...St(Gt),rt+1.85),a(...St(qt),rt+1.85),pe,[Ct(qt),pt[1],Ct(Gt),pt[3]]),c(l,a(...St(Gt),rt+.35),a(...St(qt),rt+.35),a(...St(qt),rt+1.85),a(...St(Gt),rt+1.85),pe,[Ct(Gt),pt[1],Ct(qt),pt[3]])}}let x=this.tex=y_(r,o,f);t.renderer.initTexture(x);let g=$=>($.position.set(r.x,i.y,r.z),t.scene.add($),$.updateMatrixWorld(!0),$.matrixAutoUpdate=!1,$);this.fermo=g(l.mesh(t.light,x,{lit:.82}));let m=new fe,v=55.4,S=36.7,y=[];for(let $=i.a;$<=i.b;$++)y.push(r.locale(e.X[$],e.Z[$]));let E=0,M=($,q,K,lt)=>{let C=Math.hypot(K-$,lt-q),B=Math.round(C/8.2),I=(K-$)/C,F=(lt-q)/C;for(let V=0;V<B;V++,E++){let X=V/B*C+.06,N=(V+1)/B*C-.06,Y=[$+I*X,q+F*X],et=[$+I*N,q+F*N],nt=[(Y[0]+et[0])/2,(Y[1]+et[1])/2];if(y.some(St=>Math.hypot(St[0]-nt[0],St[1]-nt[1])<2.6))continue;let rt=Uh(Al[E%8]),dt=Uh(Al[(E+3)%8]),pt=[F*.09,-I*.09],Ct=(St,Ft,qt)=>a(St[0]+pt[0]*Ft,St[1]+pt[1]*Ft,qt);c(m,Ct(Y,1,.08),Ct(et,1,.08),Ct(et,1,.98),Ct(Y,1,.98),1,rt),c(m,Ct(et,-1,.08),Ct(Y,-1,.08),Ct(Y,-1,.98),Ct(et,-1,.98),1,dt),c(m,Ct(Y,1,.98),Ct(et,1,.98),Ct(et,-1,.98),Ct(Y,-1,.98),0,void 0,[.14,.15,.17])}};M(-v+5,S,v-5,S),M(v,S-5,v,-S+5),M(v-5,-S,-v+5,-S),M(-v,-S+5,-v,S-5);let _={allianz:1.1,olimpico:1.3,filadelfia:1}[r.key],A=($,q,K)=>!y.some(lt=>Math.hypot(lt[0]-$,lt[1]-q)<K),L=[],w=0;for(let $=0;$<8;$++){let K=Array.from({length:61},(C,B)=>cu(r.dentro,$,B/60)),lt=K[0];for(let C=1;C<=60;C++){let B=K[C],I=Math.hypot(B[0]-lt[0],B[1]-lt[1]);if(I<6.4)continue;let F=[(B[0]+lt[0])/2,(B[1]+lt[1])/2],V=[(B[0]-lt[0])/I,(B[1]-lt[1])/I],X=[V[1],-V[0]],N=F[0]*X[0]+F[1]*X[1]>0?-1:1,Y=[X[0]*N,X[1]*N];if(w++,w%2&&A(...F,4.4)){let et=(dt,pt)=>a(dt[0]+Y[0]*.06,dt[1]+Y[1]*.06,pt),nt=Uh(Al[w%8]),rt=Y[0]*V[1]-Y[1]*V[0]>0?[B,lt]:[lt,B];c(m,et(rt[0],.16),et(rt[1],.16),et(rt[1],_-.14),et(rt[0],_-.14),1,nt,[.8,.8,.8])}w%5===0&&A(F[0]+Y[0]*.9,F[1]+Y[1]*.9,2.3)&&L.push([F[0]+Y[0]*.9,F[1]+Y[1]*.9,Math.atan2(-Y[1],-Y[0])]),lt=B}}this.led=g(m.mesh(t.light,x,{lit:.3}));let D=r.key==="allianz"?S_:M_;if(r.key==="olimpico")for(let $ of[-14,14])L.push([$-6.8,-47.6,1.4,6],[$+7.2,-48.4,1.7,6]);this.addetti=L,this.partita=new El,this.nomi=r.key==="allianz"?"BIANCONERI":"GRANATA",this.gente=new zn(t,23+L.length,D,{x:r.x,y:i.y-.115,z:r.z},{raggio:330,vicino:75}),this.dir=$=>{let q=Math.cos($),K=Math.sin($);return Math.atan2(q*r.ux+K*r.vx,q*r.uz+K*r.vz)},L.forEach($=>{let q=a($[0],$[1],0);$.c=[q[0],q[2],this.dir($[2])]});let O=new fe;O.palla([0,0,0],[.13,.13,.13],[.97,.97,.97],0,9,6),this.pallone=g(O.mesh(t.light,x,{lit:.75})),this.pallone.matrixAutoUpdate=!0;let P=new fe,z=.15;for(let $=0;$<8;$+=2){let q=K=>[Math.cos(K/8*6.2832)*z,0,-Math.sin(K/8*6.2832)*z];P.quad([0,0,0],q($),q($+1),q($+2),[0,1,0],[.1,.2,.07])}this.macchia=g(P.mesh(t.light,x,{lit:0,decal:!0})),this.macchia.matrixAutoUpdate=!0,this.P=a,this.boato=0,this.prima=0,this.fumo=new Qs(t,{x:r.x,y:i.y,z:r.z},d,r.key==="allianz"?"#e9ecef":"#a3283f"),this.tela=Ce(384,224,()=>{},4),this.tela.generateMipmaps=!0;let H=new fe,J={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[r.key],G=J[2]*1.17;for(let $ of[-1,1]){let q=$*J[0],K=(N,Y,et=0)=>a(q+$*et,N,Y),lt=[[J[2],J[1]],[-J[2],J[1]],[-J[2],J[1]+G],[J[2],J[1]+G]].map(([N,Y])=>K(-N*$,Y));c(H,...lt,1,[0,0,1,1]);let C=.35,B=[[J[2]+C,J[1]-C],[-J[2]-C,J[1]-C],[-J[2]-C,J[1]+G+C],[J[2]+C,J[1]+G+C]],I=N=>B.map(([Y,et])=>K(-Y*$,et,N)),F=I(.05),V=I(.75),X=[.15,.16,.18];c(H,...F,0,void 0,X),c(H,V[1],V[0],V[3],V[2],0,void 0,X);for(let N=0;N<4;N++){let Y=(N+1)%4;c(H,F[Y],F[N],V[N],V[Y],0,void 0,X)}if(r.key==="filadelfia")for(let N of[-4.6,4.6])this.palo(H,K(N,0,.4),.16,0,J[1])}this.schermi=g(H.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,s,r){t.box(e[0]-i,s,e[2]-i,e[0]+i,r,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),s=i<420;if(this.fermo.visible!==s)for(let a of this.tutto())a.visible=s;if(this.fumo.aggiorna(e,s),!s)return t.boato=0,!1;!this.saluto&&t.state==="corsa"&&(this.saluto=!0,this.fumo.accendi(16,e));{let a=Math.min(.1,Math.max(0,(e-this.prima)/1e3));this.prima=e,this.gioca(a)}t.boato=this.boato;let r=this.w.festa.value,o=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(r.z+=(.015+.075*o*o+.2*this.boato-r.z)*.05,this.ola!==null){let a=(e-this.ola)/7e3;a>2?(this.ola=null,r.y=0):(r.x=a%1,r.y=.62*Math.min(1,a*6,(2-a)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}tutto(){return[this.fermo,this.led,this.schermi,this.gente.gruppo,this.pallone,this.macchia]}gioca(t){let e=this.partita,i=this.gente,s=this.P,r=e.gol[0];e.passo(t)==="gol"&&(this.nostro=e.gol[0]>r,this.segna=this.prima,this.boato=this.nostro?1:.2,this.nostro&&(this.ola=this.segna+2500,this.fumo.accendi(15,this.segna))),this.boato=Math.max(0,this.boato-t/7),i.inizia(),e.G.forEach((h,u)=>{let f=s(h.u,h.v,0);i.uno(f[0],0,f[2],this.dir(h.dir),h.fase,h.corsa,h.gesto,h.n?h.s:2+h.s,(u*.61+.07)%1)});let o=e.arbitro,a=s(o.u,o.v,0);i.uno(a[0],0,a[2],this.dir(o.dir),o.fase,o.corsa,0,4,.33),this.addetti.forEach((h,u)=>i.uno(h.c[0],0,h.c[1],h.c[2],0,0,0,h[3]||5,(u*.37+.11)%1)),i.fine();let c=e.palla,l=s(c.u,c.v,0);this.pallone.position.set(this.S.x+l[0],this.zone.y+.02+c.h,this.S.z+l[2]),this.macchia.position.set(this.S.x+l[0],this.zone.y-.09,this.S.z+l[2])}schermo(t){let e=this.tela.image,i=e.getContext("2d"),s=384,r=224,o=t.corto,a=o?t.t-t.tGiro:t.t,c=(x,g,m,v,S,y,E="left",M=700)=>{i.font=Pe(M,v),i.fillStyle=y,i.textAlign=E,i.textBaseline="middle",i.fillText(S,x,g,m)};i.fillStyle="#07131f",i.fillRect(0,0,s,r),i.fillStyle="#0b57a4",i.fillRect(0,0,s,52);let l=this.quando,h=this.segna&&l-this.segna<7e3;if(this.partita&&(h||Math.floor(l/6e3)%2)?c(s/2,28,s-20,36,`${this.nomi} ${this.partita.gol[0]} \u2013 ${this.partita.gol[1]} OSPITI`,"#ffd21a","center"):(c(16,28,230,40,this.N||"PALMRIDE","#ffffff"),o&&c(s-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right")),h){c(s/2,134,s-40,this.nostro?150:90,this.nostro?"GOL!":"Gol ospiti",Math.floor(l/900)%2?"#ffffff":"#ffd21a","center"),this.tela.needsUpdate=!0;return}c(s/2,104,s-30,96,yp(a),"#ffffff","center");let f=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,d=[[Tl(t.bike.v*3.6,1),"km/h"],t.kind?[Tl(t.watts),"W"]:null,f!==null?[Tl(f),"rpm"]:null,t.tBest?[yp(t.tBest),"migliore"]:t.hr?[Tl(t.hr),"bpm"]:null].filter(Boolean),p=s/d.length;d.forEach(([x,g],m)=>{c(p*(m+.5),172,p-8,44,x,m===1?"#ffd21a":"#dfe7ee","center"),c(p*(m+.5),205,p-8,22,g,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){this.gente.dispose(),this.fumo.dispose();for(let t of[this.fermo,this.led,this.schermi,this.pallone,this.macchia])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},Mp=(n,t,e)=>{let i=new Set;return t.zone.filter(s=>lu[s.key]&&!i.has(s.key)&&i.add(s.key)).map(s=>new eo(n,t,s,e))};var io=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(s,r,o)=>{let a=new s(this.cap*o);return a.set(r),a};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,s,r,o,a,c=0,l=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=s*127,this.N[d+1]=r*127,this.N[d+2]=o*127,this.C[d]=a[0],this.C[d+1]=a[1],this.C[d+2]=a[2],this.C[d+3]=c,this.U[p]=l,this.U[p+1]=h,u}t(t,e,i){let s=this.ni;this.I[s]=t,this.I[s+1]=e,this.I[s+2]=i,this.ni=s+3}quad(t,e,i,s,r,o,a=0,c=null){this.room(4,6);let l=this.nv,h=c||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],r[0],r[1],r[2],o,a,h[0],h[1]),this.v(e[0],e[1],e[2],r[0],r[1],r[2],o,a,h[2],h[3]),this.v(i[0],i[1],i[2],r[0],r[1],r[2],o,a,h[4],h[5]),this.v(s[0],s[1],s[2],r[0],r[1],r[2],o,a,h[6],h[7]),this.t(l,l+1,l+2),this.t(l,l+2,l+3)}tri(t,e,i,s,r=0,o=!0,a=null){this.room(3,3);let c=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),l=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(c,l,h)||1;c/=u,l/=u,h/=u,(a?c*(t[0]-a[0])+l*(t[1]-a[1])+h*(t[2]-a[2])<0:o&&l<0)&&(c=-c,l=-l,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],c,l,h,s,r),this.v(e[0],e[1],e[2],c,l,h,s,r),this.v(i[0],i[1],i[2],c,l,h,s,r),this.t(d,d+1,d+2)}box(t,e,i,s,r,o,a,c,l,h=l){let u=-r,f=s,d=(x,g,m)=>[t+s*x*a+u*g*o,e+m*c,i+r*x*a+f*g*o],p=(x,g,m)=>this.quad(d(x[0],x[1],0),d(g[0],g[1],0),d(g[0],g[1],1),d(x[0],x[1],1),m,l);p([1,1],[1,-1],[s,0,r]),p([-1,-1],[-1,1],[-s,0,-r]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},b_=21;function Le(n){let t=[],e=[];for(let[i,s]of n){let r=t.length;t.push(...i);for(let o of s)e.push(r+o[0],r+o[1],r+o[2])}return{V:t,I:e}}var ai=(()=>{let n=(1+Math.sqrt(5))/2,t=Math.hypot(1,n);return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(s=>s.map(r=>r/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),Sp=(()=>{let n=ai.v.map(s=>[...s]),t=new Map,e=[],i=(s,r)=>{let o=s<r?s*99+r:r*99+s,a=t.get(o);if(a===void 0){let c=[0,1,2].map(h=>(n[s][h]+n[r][h])/2),l=Math.hypot(...c);a=n.length,n.push(c.map(h=>h/l)),t.set(o,a)}return a};for(let[s,r,o]of ai.f){let a=i(s,r),c=i(r,o),l=i(o,s);e.push([s,a,l],[a,r,c],[l,c,o],[a,c,l])}return{v:n,f:e}})(),ls={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function Be(n,t,e,i,s,r,o,a=0,c=1){return[n.v.map((h,u)=>{let f=1+a*Math.sin(u*12.9898+c*78.233);return[t+h[0]*s*f,e+h[1]*r*f,i+h[2]*o*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),n===ls?0:2]}),n.f]}function tr(n,t,e,i,s=1){let r=[],o=[];for(let a=0;a<i;a++){let c=a/i*2*Math.PI;r.push([Math.cos(c)*e,n,Math.sin(c)*e,Math.cos(c)*.85,.5,Math.sin(c)*.85,.66*s,2])}r.push([0,t,0,0,1,0,1.12*s,2]);for(let a=0;a<i;a++)o.push([a,i,(a+1)%i]);return[r,o]}function kn(n,t,e){let i=[],s=[];for(let r=0;r<2;r++)for(let o=0;o<e;o++){let a=o/e*2*Math.PI;i.push([Math.cos(a)*t,r?n:-.04,Math.sin(a)*t,Math.cos(a),0,Math.sin(a),r?.8:1,1])}for(let r=0;r<e;r++){let o=(r+1)%e;s.push([r,r+e,o],[o,r+e,o+e])}return[i,s]}function bp(n,t){let e=[],i=[],s=n.reduce((r,o)=>r+o[1],0)/n.length;return n.forEach(([r,o,a,c,l=.86],h)=>{let[u,f]=Be(ai,r,o,a,c,c*l,c,.17,t+h*3.7),d=e.length;for(let p of u){let x=[p[0],(p[1]-s)*.9,p[2]],g=Math.hypot(...x)||1,m=[0,1,2].map(S=>p[3+S]*.45+x[S]/g*.75),v=Math.hypot(...m)||1;e.push([p[0],p[1],p[2],m[0]/v,m[1]/v,m[2]/v,.66+.42*Math.max(0,Math.min(1,(p[1]-s+.22)/.44)),2])}for(let p of f)i.push(p.map(x=>x+d))}),[e,i]}function Ep(n,t=[[-.04,.0235],[.05,.019],[.42,.015],[.72,.0055]]){let e=[],i=[];return t.forEach(([s,r],o)=>{for(let a=0;a<n;a++){let c=a/n*2*Math.PI;if(e.push([Math.cos(c)*r,s,Math.sin(c)*r,Math.cos(c),.05,Math.sin(c),o>1?.78:1,1]),o){let l=(o-1)*n+a,h=(o-1)*n+(a+1)%n;i.push([l,l+n,h],[h,l+n,h+n])}}}),[e,i]}function E_(n,t,e,i,s){let r=[],o=[];for(let a=0;a<n;a++){let c=s+a/n*2*Math.PI,l=Math.cos(c),h=Math.sin(c),u=r.length;for(let[f,d,p]of[[0,t,.011],[i,e,.006]])for(let x=0;x<3;x++){let g=x/3*2*Math.PI;r.push([l*f+Math.cos(g)*p,d,h*f+Math.sin(g)*p,Math.cos(g),.1,Math.sin(g),.72,1])}for(let f=0;f<3;f++){let d=u+f,p=u+(f+1)%3;o.push([d,d+3,p],[p,d+3,p+3])}}return[r,o]}function Tp(){let n=[],t=[];for(let r=0;r<=4;r++)for(let o=0;o<5;o++){let a=o/5*2*Math.PI,c=r/4*.82,l=.028-.01*r/4,h=.05*(r/4)**2;n.push([h+Math.cos(a)*l,c-(r?0:.03),Math.sin(a)*l,Math.cos(a),0,Math.sin(a),r%2?.9:1.05,1])}for(let r=0;r<4;r++)for(let o=0;o<5;o++){let a=r*5+o,c=r*5+(o+1)%5;t.push([a,a+5,c],[c,a+5,c+5])}let s=11;for(let r=0;r<s;r++){let o=r/s*2*Math.PI+.2,a=Math.cos(o),c=Math.sin(o),l=r%2?.1:.17,h=n.length,u=.045;[[0,.82,.3],[.16,.82+l,1],[.3,.82+l*.55,.85],[.41,.82-.1+l*.3,.06]].forEach(([f,d,p])=>{for(let x of[-1,1])n.push([.05+a*f-c*u*p*x,d-.012,c*f+a*u*p*x,.3*a,.95,.3*c,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[n,t]}var Fh={latifoglia:[Le([kn(.44,.021,5),Be(Sp,0,.62,0,.3,.26,.3,.11,1),Be(ai,.14,.77,.08,.2,.19,.2,.1,2),Be(ai,-.15,.74,-.07,.19,.17,.19,.1,5)]),Le([kn(.42,.025,3),Be(ai,0,.66,0,.31,.34,.31,.12,3)]),Le([Be(ls,0,.56,0,.33,.44,.33)])],conifera:[Le([kn(.2,.028,4),tr(.12,.6,.215,7,.92),tr(.36,.82,.165,7),tr(.6,1,.115,6,1.06)]),Le([kn(.18,.03,3),tr(.12,.72,.21,6,.95),tr(.48,1,.14,5,1.05)]),Le([tr(.04,1,.2,5)])],cipresso:[Le([kn(.22,.02,4),Be(ai,0,.54,0,.088,.46,.088,.05,4)]),Le([Be(ai,0,.52,0,.088,.48,.088)]),Le([Be(ls,0,.5,0,.1,.5,.1)])],pino:[Le([kn(.72,.024,5),Be(ai,0,.84,0,.34,.13,.34,.12,5),Be(ai,.06,.92,-.05,.2,.09,.2,.1,6)]),Le([kn(.72,.028,3),Be(ai,0,.86,0,.34,.14,.34,.1,5)]),Le([Be(ls,0,.84,0,.36,.18,.36)])],cespuglio:[Le([Be(ai,0,.35,0,.55,.55,.55,.14,7)]),Le([Be(ls,0,.35,0,.6,.6,.6)]),Le([Be(ls,0,.35,0,.6,.6,.6)])],viale:[Le([kn(.42,.016,5),Be(Sp,0,.665,0,.215,.285,.215,.13,3),Be(ai,.09,.8,.06,.15,.165,.15,.12,2),Be(ai,-.1,.6,-.08,.14,.135,.14,.12,6)])],platano:[Le([Ep(6),E_(3,.4,.62,.15,.6),bp([[0,.79,0,.165],[.155,.68,.05,.145],[-.145,.7,.085,.15],[.03,.66,-.165,.145],[-.05,.59,.185,.125],[.185,.555,-.115,.12],[-.195,.56,-.085,.125],[.085,.89,.06,.115],[-.075,.87,-.075,.12]],3)]),Le([Ep(3,[[-.04,.0235],[.44,.0165],[.74,.0055]]),bp([[0,.8,.02,.19],[.13,.65,.09,.19],[-.14,.64,-.02,.195],[.05,.66,-.15,.17]],5)])],palma:[Le([Tp()]),Le([Tp()]),Le([Be(ls,0,.86,0,.3,.12,.3)])]};function Oh(n,t,e,i,s,r,o,a,c,l){let h=t.V.length,u=Math.cos(a),f=Math.sin(a),d=n.nv,p=r*o,x=[0,0,0];n.room(h,t.I.length);for(let g=0;g<h;g++){let m=t.V[g],v=m[7]===2,S=v?m[6]*1.27:m[6],y=m[7]===1?l:c;x[0]=Math.min(255,y[0]*S),x[1]=Math.min(255,y[1]*S),x[2]=Math.min(255,y[2]*S),n.v(e+(m[0]*u-m[2]*f)*p,i+m[1]*r,s+(m[0]*f+m[2]*u)*p,m[3]*u-m[5]*f,m[4],m[3]*f+m[5]*u,x,v?b_:0)}for(let g=0;g<t.I.length;g+=3)n.t(d+t.I[g],d+t.I[g+1],d+t.I[g+2])}function T_(n=!1){let t=[],e=[],i=[],s=[],r=(l,h,u,f,d)=>{let p=[0,1,2].map(S=>u[S]-l[S]),x=[0,1,2].map(S=>f[S]-h[S]),g=[p[1]*x[2]-p[2]*x[1],p[2]*x[0]-p[0]*x[2],p[0]*x[1]-p[1]*x[0]],m=Math.hypot(...g)||1,v=t.length/3;for(let S of[l,h,u,f])t.push(...S),e.push(g[0]/m,g[1]/m,g[2]/m),i.push(d);s.push(v,v+1,v+2,v,v+2,v+3)},o=(l,h,u,f,d,p=3)=>{let x=(v,[S,y,E,M])=>[[S,y,v],[E,y,v],[E,M,v],[S,M,v]],g=x(l,h),m=x(u,f);r(g[1],m[1],m[2],g[2],d),r(m[0],g[0],g[3],m[3],d),r(g[3],g[2],m[2],m[3],d),r(m[0],m[1],g[1],g[0],d),p&1&&r(g[0],g[1],g[2],g[3],d),p&2&&r(m[1],m[0],m[3],m[2],d)},a=l=>{l(1),l(-1)},c=(l,h,u)=>l>0?[h,u]:[-u,-h];if(n){let l=(h,u,f,d,p=.05)=>o(u,[-f,p,f,d],h,[-f,p,f,d],0);l(-2.3,.6,.55,.62),l(.6,2.7,.16,.45),l(-1.3,.2,.18,.95,.6),l(2.25,2.8,.97,.16),l(-2.85,-2.35,.52,.98,.78),a(h=>{for(let[u,f,d]of[[1.7,.64,.96],[-1.92,.56,.98]]){let[p,x]=c(h,f,d);o(u+.33,[p,.02,x,.55],u-.33,[p,.02,x,.55],0),o(u+.16,[p,.55,x,.71],u-.16,[p,.55,x,.71],0)}})}else{o(1.05,[-.42,.05,.42,.09],-2.25,[-.74,.05,.74,.09],0),o(2.62,[-.1,.17,.1,.26],1.25,[-.19,.15,.19,.5],1,1),o(1.25,[-.19,.15,.19,.5],.35,[-.33,.1,.33,.61],1,0),o(.35,[-.33,.1,.33,.61],-.55,[-.37,.1,.37,.67],1,0),r([-.21,.622,.34],[.21,.622,.34],[.24,.678,-.42],[-.24,.678,-.42],0),o(2.1,[-.075,.352,.075,.4],1,[-.1,.53,.1,.565],2,0),a(l=>{let[h,u]=c(l,.33,.72),[f,d]=c(l,.33,.76),[p,x]=c(l,.16,.4);o(.22,[h,.17,u,.52],-.75,[f,.1,d,.5],1,1),o(-.75,[f,.1,d,.5],-1.95,[p,.1,x,.3],2,2);let[g,m]=c(l,.38,.69);r([g,.23,.226],[m,.23,.226],[m,.48,.226],[g,.48,.226],0)}),o(-.45,[-.13,.6,.13,.98],-1.3,[-.15,.4,.15,.82],1,1),o(-1.3,[-.15,.4,.15,.82],-2.35,[-.06,.28,.06,.46],1,2),r([-.09,.74,-.444],[.09,.74,-.444],[.09,.95,-.444],[-.09,.95,-.444],0),o(.46,[-.022,.6,.022,.66],.2,[-.022,.83,.022,.89],0,0),a(l=>{let[h,u]=c(l,0,.17),[f,d]=c(l,.2,.25),[p,x]=c(l,.27,.32);o(.23,[h,.835,u,.885],.02,[f,.835,d,.885],0,0),o(.02,[f,.835,d,.885],-.5,[p,.74,x,.79],0,0)});{let h=t.length/3,u=7,f=4;for(let d=0;d<=f;d++)for(let p=0;p<u;p++){let x=Math.PI*d/f,g=p/u*6.2832,m=[Math.sin(x)*Math.cos(g),Math.cos(x),Math.sin(x)*Math.sin(g)];t.push(m[0]*.135,.785+m[1]*.135,-.17+m[2]*.135*1.1),e.push(...m),i.push(d===2?0:6)}for(let d=0;d<f;d++)for(let p=0;p<u;p++){let x=h+d*u+p,g=h+d*u+(p+1)%u;s.push(x,g,x+u,g,g+u,x+u)}}o(2.8,[-.97,.07,.97,.095],2.42,[-.97,.1,.97,.125],2),a(l=>{let[h,u]=c(l,.14,.95);o(2.52,[h,.15,u,.17],2.22,[h,.23,u,.25],1);let[f,d]=c(l,.95,.975);o(2.8,[f,.06,d,.2],2.12,[f,.06,d,.32],1)}),o(-2.36,[-.5,.8,.5,.825],-2.66,[-.5,.84,.5,.865],2),o(-2.62,[-.5,.9,.5,.92],-2.84,[-.5,.98,.5,1],1),a(l=>{let[h,u]=c(l,.5,.525);o(-2.26,[h,.46,u,.98],-2.88,[h,.4,u,1.02],1)}),o(-2.2,[-.02,.35,.02,.82],-2.5,[-.02,.35,.02,.84],0,0),o(-2.3,[-.1,.24,.1,.36],-2.62,[-.07,.26,.07,.34],0),r([.045,.265,-2.63],[-.045,.265,-2.63],[-.045,.335,-2.63],[.045,.335,-2.63],5);for(let[l,h,u]of[[1.7,.8,.155],[-1.92,.77,.205]])a(f=>{let x=f*(h-u),g=f*(h+u),m=(E,M)=>[Math.sin(E/9*6.2832)*M,Math.cos(E/9*6.2832)*M],v=(E,M,_)=>{let[A,L]=m(M,_);return[E,.36+L,l+A]};for(let E=0;E<9;E++){let M=(_,A,L,w,D)=>f<0?r(_,A,L,w,D):r(w,L,A,_,D);M(v(x,E,.36),v(g,E,.36),v(g,E+1,.36),v(x,E+1,.36),3),M(v(g,E,.36),v(g,E,.27),v(g,E+1,.27),v(g,E+1,.36),3),M(v(g+f*.002,E,.3),v(g+f*.002,E,.275),v(g+f*.002,E+1,.275),v(g+f*.002,E+1,.3),7),M(v(g,E,.27),v(g-f*.05,E,0),v(g-f*.05,E+1,0),v(g,E+1,.27),4),E%2===0&&E<8&&M([x,.36,l],v(x,E,.36),v(x,E+1,.36),v(x,E+2,.36),0)}let S=l>0?.24:.22,y=(E,M,_)=>{let[A,L]=c(f,S,S+.03),[w,D]=c(f,h-u-.02,h-u+.02),O=[[A,E,M+.03],[A,E,M-.03],[w,_,l-.025],[D,_,l+.025]];r(...O,0),r(O[3],O[2],O[1],O[0],0)};y(.42,l-.28,.46),y(.42,l+.28,.46),y(.2,l-.24,.24),y(.2,l+.24,.24)})}return{P:Float32Array.from(t),N:Int8Array.from(e.length/3*4?Array.from({length:e.length/3*4},(l,h)=>h%4===3?0:e[(h>>2)*3+h%4]*127):[]),S:Uint8Array.from(i),I:Uint16Array.from(s)}}var Ap="in vec4 aS; in vec4 iA, iB; void posa(inout vec3 p, inout vec3 n){ float s=sin(iB.x), c=cos(iB.x); p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }",A_=`${Ap} ${ee.lightDecl} ${ee.fogDecl} uniform vec3 uC[15]; out vec3 vN, vV; flat out vec3 vC; flat out float vG;
void main(){ int t=int(aS.x+.5), k=int(iB.y+.5); vec3 p=position, n=normal; posa(p,n); vG=t==1||t==2||t==6?1.:t==4?.6:t==5?-1.:.18; vC=t==1?uC[k*3]:t==2?uC[k*3+1]:t==6?uC[k*3+2]:t==3?vec3(.085,.085,.09):t==4?vec3(.30,.31,.33):t==5?vec3(1.,.10,.06)*(.35+.65*iB.z):t==7?vec3(.93,.80,.18):vec3(.10,.105,.115);
 vec4 mv=modelViewMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,w_=`precision highp float; in vec3 vN, vV; flat in vec3 vC; flat in float vG; in mediump vec4 vFog; ${ee.lightDecl} out vec4 o;
void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vG>=0.){ float f=1.-max(dot(n,v),0.); vec3 h=normalize(v+uSun); c=c*light(n)+uSunCol*vG*.9*pow(max(dot(n,h),0.),42.)+uSky*vG*(.10+.55*f*f*f); } o=vec4(c*vFog.a+vFog.rgb,1.); }`,Ri=[["SCUDERIA DELLA MOLE","#c8171e","#f4f4f2","#ffd21a"],["PO CORSE","#1d3f8f","#e8332a","#f4f4f2"],["DORA RACING","#f07f13","#1c6fb8","#17181b"],["MONVISO GP","#0f7f6e","#d6e24a","#f4f4f2"],["STURA MOTORI","#c9ced3","#12a5a0","#e8332a"]],R_=n=>new Z(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),Bh=null;function zh(n){let t=n.n-1,e=n.ds,i=new Float32Array(t);for(let s=0;s<t;s++){let r=0;for(let a=-3;a<=3;a++)r+=Math.abs(n.K[(s+a+t)%t])/7;let o=1/Math.max(r,1e-4);i[s]=Math.min(78,Math.sqrt(o*Math.min(38,16+o*.16)))}for(let s=0;s<2;s++){for(let r=2*t;r>0;r--){let o=r%t,a=(o+1)%t;i[o]=Math.min(i[o],Math.sqrt(i[a]*i[a]+52*e))}for(let r=0;r<2*t;r++){let o=r%t,a=(o+1)%t;i[a]=Math.min(i[a],Math.sqrt(i[o]*i[o]+2*wp(i[o])*e))}}return i}var wp=n=>Math.max(1.2,13.5-n*.155),C_=-1.95,er=class{constructor(t,e,i=5,s=[]){this.route=e,this.V=zh(e),this.ferme=s,this.auto=Array.from({length:i},(o,a)=>({S:-16*(a+1)-2.9,v:0,lat:-2.35,via:.25+a*.28,tinta:Ri[a%Ri.length][1]})),this.via=0,this.partite=!1,this.arrivo=1e9,this.p={};let r=ie(e,0);Bh||=[!1,!0].map(o=>{let a=T_(o),c=new Uint8Array(a.S.length*4);return a.S.forEach((l,h)=>{c[h*4]=l}),{attributi:[["position",a.P,3],["normal",a.N,4,!0],["aS",c,4]],indici:a.I}}),this.copie=new Zs(t,i+s.length,{...Bh[0],materiale:new re({glslVersion:_e,vertexShader:A_,fragmentShader:w_,uniforms:{...t.light,uC:{value:Ri.flatMap(o=>o.slice(1).map(R_))}}})},{...Bh[1],materiale:Js(t,Ap+Ks,1.2)},{x:r.x,y:r.y,z:r.z},{raggio:520,vicino:110}),this.gruppo=this.copie.gruppo}posa(t,e,i,s,r,o=!0){let a=this.route.length,c=ie(this.route,(e%a+a)%a,this.p),l=this.copie.o;this.copie.metti(c.x-c.tz*i-l.x,c.y-l.y,c.z+c.tx*i-l.z,Math.atan2(c.tx,c.tz)+s,Math.atan(c.grade),t%Ri.length,r,0,o)}aggiorna(t,e,i,s,r){e&&(this.partite=!0);let o=this.route.length,a=this.V.length,c=[];this.partite&&(this.via+=t),this.arrivo=1e9,this.copie.inizia(),this.auto.forEach((l,h)=>{if(this.via>l.via){let f=Math.floor((l.S%o+o)%o/this.route.ds)%a,d=this.V[f],p=h?this.auto[h-1]:null;if(p){let x=p.S-l.S-5.5;x<7+l.v*.3&&(d=Math.min(d,Math.max(0,p.v-(7+l.v*.3-x)*.9)))}l.v+=Math.max(-30*t,Math.min(wp(l.v)*t,d-l.v)),l.S+=l.v*t,l.lat+=(C_-l.lat)*Math.min(1,t*.8)}this.posa(h,l.S,l.lat,0,l.v<2||Math.floor(r/120)%2?1:0);let u=((l.S-i)%o+o)%o;u>o/2&&(u-=o),c.push({g:u,v:l.v}),u<0&&l.v>s+4&&(this.arrivo=Math.min(this.arrivo,-u/(l.v-s)))});for(let[l,h,u,f]of this.ferme)this.posa(f,l,h,u,.2,!1);return this.copie.fine(),c.sort((l,h)=>Math.abs(l.g)-Math.abs(h.g)).slice(0,2)}dispose(){this.copie.dispose()}};var kh=[1,1,1],Rp=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Gh=n=>n.map(t=>t/255),I_=(n,t)=>n.map(e=>e*t),no=n=>n.map(t=>-t),_n=[0,1,0],wl=[0,-1,0],Rl=(n,t,e,i)=>{let s=[0,1,2].map(c=>e[c]-n[c]),r=[0,1,2].map(c=>i[c]-t[c]),o=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],a=Math.hypot(...o)||1;return o.map(c=>c/a)};function Et(n,t,e,i,s,r,o,a=0,c=void 0){let l=Rl(t,e,i,s),h=l[0]*r[0]+l[1]*r[1]+l[2]*r[2]>=0,u=h?l:no(l);n instanceof fe?n.quad(...h?[t,e,i,s]:[e,t,s,i],u,o,a,c):n.quad(...h?[t,e,i,s]:[e,t,s,i],u,o,a,c||null)}var Il=[...Ri.map(([,n,t])=>{let e="#"+Rp(n).map(i=>Math.round(i*.82).toString(16).padStart(2,"0")).join("");return[n,t,e,e,4]}),["#ff6a13","#eef3f3","#ff6a13","#ff6a13",6]],Cl=5;function Cp(n,t,e,i,s,r,o,a,c,l,h,u,f){let[d,p,x]=s.box,g=Math.round((p-d)/8.6),m=(p-d)/g,v=8.8,S=15.2,y=16.2,E=3.45,M=4.5,_=7.5;for(let A=0;A<g;A++){let L=d+A*m,w=L+m;if(L<r||L>=o)continue;let D=Math.floor(A/Cl)%Ri.length,O=A%Cl,[,P,z]=Ri[D].map((N,Y)=>Y?Rp(N):N),H=c(L,-x),J=no(H),G=(N,Y,et)=>{let nt=L+N*m;return a(nt,x*(l(nt)+Y),et)},$=G(0,0,0),q=G(1,0,0),K=Math.hypot(q[0]-$[0],q[2]-$[2])||1,lt=[(q[0]-$[0])/K,0,(q[2]-$[2])/K],C=(N,Y,et,nt,rt,dt,pt,Ct,St,Ft)=>Et(N,G(et,Y,rt),G(nt,Y,rt),G(nt,Y,dt),G(et,Y,dt),pt,Ct,St,Ft),B=(N,Y,et,nt,rt,dt,pt,Ct,St,Ft)=>Et(N,G(nt,Y,dt),G(rt,Y,dt),G(rt,et,dt),G(nt,et,dt),pt,Ct,St,Ft),I=(N,Y,et,nt,rt,dt,pt,Ct)=>Et(N,G(Y,et,rt),G(Y,nt,rt),G(Y,nt,dt),G(Y,et,dt),pt,Ct),F=(N,Y,et,nt,rt,dt,pt,Ct,St=Ct)=>{C(N,nt,Y,et,dt,pt,H,Ct),C(N,rt,Y,et,dt,pt,J,Ct),I(N,Y,nt,rt,dt,pt,no(lt),Ct),I(N,et,nt,rt,dt,pt,lt,Ct),B(N,nt,rt,Y,et,pt,_n,St)};B(n,.75,v+.4,0,1,.03,_n,[176,176,174],13,[0,0,1.4,0,1.4,1.4,0,1.4]),B(n,y,y+11,0,1,.04,_n,[128,131,137],13,[0,0,1,0,1,1,0,1]),B(i,y+6,y+6.14,0,1,.055,_n,[.95,.95,.94]);for(let[N,Y]of[[0,.075],[.925,1]])C(n,v,N,Y,0,E,H,[236,238,240]);let V=I_(Gh(P),.75).map(N=>N+.12),X=[.84,.85,.87];B(e,v,S,.075,.925,.05,_n,[.6,.62,.65]),C(e,S,.075,.925,0,2.05,H,V),C(e,S,.075,.925,2.05,2.35,H,Gh(z)),C(e,S,.075,.925,2.35,E,H,X),I(e,.075,v,S,0,E,lt,X),I(e,.925,v,S,0,E,no(lt),X),B(e,v,S,.075,.925,E,wl,[.62,.64,.67]);for(let N of[10.6,13.4])B(e,N,N+.35,.18,.82,E-.02,wl,[1.6,1.6,1.55]);(O===1||O===3)&&C(e,v-.04,O===3?.02:-.48,O===3?1.48:.98,E,M,H,kh,1,h(u.squadra(D)));for(let[N,Y]of O===2?[[.9,7.7]]:[[.05,7.9],[.13,7.9],[.09,7.2],...O%2?[[.94,7.8],[.86,7.8]]:[]]){let et=G(N,Y,0),nt=O%2?1.34:1.72;e.tubo([{p:[et[0],et[1]+.05,et[2]],a:.35},{p:[et[0],et[1]+nt,et[2]],a:.35}],[.085,.085,.09],8),e.tubo([{p:[et[0],et[1]+nt,et[2]],a:.35},{p:[et[0],et[1]+nt+.005,et[2]],a:.05}],[.16,.16,.17],8),e.tubo([{p:[et[0],et[1]+.63,et[2]],a:.355},{p:[et[0],et[1]+.7,et[2]],a:.355}],Gh(z),8)}if(O===3&&F(n,.45,.8,10.4,11.1,.05,1.05,P,[58,62,68]),O===2||O===1)for(let N=0;N<4;N++)C(e,v+.02,.1+N*.21,.27+N*.21,M+.62,M+1.02,H,[[.32,.62,.86],[.2,.72,.52],[.86,.7,.24]][(N+A)%3]);C(n,v-.05,0,1,M,M+.56,H,[176,203,217]),C(n,v-.07,0,1,M+.56,M+.63,H,[248,249,250]),B(n,v-.05,11.2,0,1,M,_n,[206,208,210]);for(let[N,Y,et]of[[v+.12,A*7+3,.02],[v+.95,A*11+5,.34]]){let nt=Math.abs(Math.sin(Y*12.9898)*43758.5453)%1,rt=Math.floor(nt*20)/20,dt=Math.floor(nt*8),pt=dt/8+.002,Ct=(dt+1)/8-.002,St=[G(0,N,M+et),G(1,N,M+et),G(1,N,M+et+1.25),G(0,N,M+et+1.25)],Ft=[H[0]*.88,.47,H[2]*.88],qt=Math.round(254*(L/f)),Gt=Rl(...St),pe=Gt[0]*H[0]+Gt[2]*H[2]>=0,ae=[rt,Ct,rt+m/10,Ct,rt+m/10,pt,rt,pt];pe?t.quad(...St,Ft,[236,236,236],qt,ae):t.quad(St[1],St[0],St[3],St[2],Ft,[236,236,236],qt,ae)}{let N=[G(0,11.2,M),G(1,11.2,M),G(1,11.2,_),G(0,11.2,_)],Y=Rl(...N),et=Y[0]*H[0]+Y[2]*H[2]>=0;n.quad(...et?N:[N[1],N[0],N[3],N[2]],H,[226,234,240],4,[0,0,2,0,2,1,0,1])}B(n,v-.9,11.2,0,1,_,wl,[220,224,228]),C(n,v-.9,0,1,_,_+.45,H,[246,247,248]),C(n,v-.92,0,1,_+.1,_+.2,H,P),B(n,v-.9,y,0,1,_+.45,_n,[222,226,229]),C(n,y,0,1,E,_+.45,J,[204,209,214]);for(let[N,Y]of[[0,.075],[.925,1]])C(n,y,N,Y,-3,E,J,[236,238,240]);if(C(e,y-.4,.075,.925,0,E,J,[.92,.93,.95]),C(e,y-.38,.075,.925,0,1.3,J,V),C(n,y+.05,0,1,M+.3,_-.5,J,[150,176,192],4,[0,0,2,0,2,1,0,1]),C(n,y+.06,0,1,_+.1,_+.2,J,P),(O===1||O===3)&&C(e,y+.06,O===3?.02:-.48,O===3?1.48:.98,E,M,J,kh,1,h(u.squadra(D))),C(n,y-.1,0,1,_+.45,_+1.45,J,[226,230,234]),C(n,v-.6,0,1,_+.45,_+1.35,H,[214,222,228]),A%2===0){let N=_+3.3;B(n,11.2,y-.6,.1,1.6,N,_n,[250,250,249]),B(n,11.2,y-.6,.1,1.6,N-.25,wl,[198,201,206]);for(let[Y,et]of[[11.2,H],[y-.6,J]])C(n,Y,.1,1.6,N-.25,N,et,[250,250,249]);for(let Y of[.14,1.52])for(let et of[11.3,y-.8])C(n,et,Y,Y+.02,_+.45,N-.2,H,[160,165,172]),C(n,et,Y,Y+.02,_+.45,N-.2,J,[160,165,172])}for(let[N,Y,et]of[[y-.45,J,A*5+1],[v-.25,H,A*9+4]]){let nt=Math.abs(Math.sin(et*12.9898)*43758.5453)%1,rt=Math.floor(nt*20)/20,dt=Math.floor(nt*8),pt=dt/8+.002,Ct=(dt+1)/8-.002,St=[G(.08,N,_+.45),G(.92,N,_+.45),G(.92,N,_+1.75),G(.08,N,_+1.75)],Ft=Rl(...St),qt=Ft[0]*Y[0]+Ft[2]*Y[2]>=0,Gt=[rt,Ct,rt+m/10,Ct,rt+m/10,pt,rt,pt];t.quad(...qt?St:[St[1],St[0],St[3],St[2]],[Y[0]*.88,.47,Y[2]*.88],[240,240,240],Math.round(254*(L/f)),Gt)}for(let[N,Y,et,nt]of[[A===0,0,no(lt),-.008],[A===g-1,1,lt,1.008]])N&&(I(n,Y,v-.05,y,-3,_+.45,et,[224,228,232]),I(n,nt,v-.05,y,_+.1,_+.2,et,P),Et(e,G(nt,v+.4,2.6),G(nt,y-.4,2.6),G(nt,y-.4,4.75),G(nt,v+.4,4.75),et,kh,1,h(u.pannello(0))))}}function Hh(n){let[t,e]=n.box,i=Math.round((e-t)/8.6),s=(e-t)/i,r=[],o=[];for(let a=0;a<i;a+=Cl){let c=a/Cl%Ri.length,l=h=>t+(a+h)*s;o.push([l(2.45),12.2,c]),r.push([l(1.4),7.3,0,c,.04],[l(2.12),7.6,0,c,.04],[l(2.8),7.5,0,c,.04],[l(3.55),8,2,c,.04],[l(2.1),10.2,2,c,.05],[l(2.8),10.6,1,c,.05],[l(1.3),9.5,0,c,4.5],[l(2.3),9.55,0,c,4.5],[l(2.72),9.5,0,c,4.5])}return{G:r,F:o}}var ir=class{constructor(){this.p=[],this.u=[],this.i=[]}quad(t,e,i,s,r,o,a,c){let l=this.p.length/3;this.p.push(...t,...e,...i,...s),this.u.push(r,a,o,a,o,c,r,c),this.i.push(l,l+1,l+2,l,l+2,l+3)}mesh(t){let e=new ve;e.setAttribute("position",new ge(this.p,3)),e.setAttribute("uv",new ge(this.u,2)),e.setIndex(this.i);let i=new oe(e,t);return i.renderOrder=7,i}};function Pl(n){let t=Ce(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.62)";for(let i=0;i<4;i++)e.fillRect(i*16+7,0,1.6,64),e.fillRect(0,i*16+7,64,1.6);e.fillStyle="rgba(255,255,255,.95)",e.fillRect(0,38,64,3)},4);return t.wrapS=t.wrapT=An,new re({glslVersion:_e,side:he,transparent:!0,depthWrite:!1,uniforms:{...n,uMap:{value:t}},vertexShader:`${ee.lightDecl} ${ee.fogDecl} out highp vec2 vU; out vec3 vC; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=vec3(.46,.49,.52)*light(vec3(0.,1.,0.))*vFog.a+vFog.rgb; gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in highp vec2 vU; in vec3 vC; uniform sampler2D uMap; out vec4 o; void main(){ o=vec4(vC,texture(uMap,vU).a); }"})}function Ip(n,t){let e=new fe,i=[.95,.96,.97],s=[.8,.12,.16],r=[.1,.14,.19],o=[.35,.37,.4];e.palla([0,0,.1],[1,1.05,2.2],i,0,10,6),e.palla([0,.24,1],[.97,.84,1.6],r,0,10,6),e.tubo([{p:[0,.35,-1.2],a:.62},{p:[0,.62,-3.2],a:.3},{p:[0,.95,-6.2],a:.16}],i,7),e.box(-.05,.9,-6.8,.05,2.35,-5.9,s),e.box(-1,.84,-5.2,1,.92,-4.75,s),e.box(-.14,.9,-.2,.14,1.5,.2,o),e.palla([0,-.95,1.7],[.26,.26,.26],r,0,6,4);for(let h of[-1,1]){e.box(h*.95-.05,-1.55,-1.5,h*.95+.05,-1.45,2.1,o);for(let u of[-.7,1.1])e.box(h*.82-.04,-1.5,u-.04,h*.82+.04,-.6,u+.04,o)}let a=new fe;for(let h=0;h<3;h++){let u=h*2.0944,f=Math.cos(u),d=Math.sin(u),p=(x,g)=>[f*x-d*g,0,d*x+f*g];a.quad(p(.2,.15),p(5.3,.15),p(5.3,-.15),p(.2,-.15),_n,[.2,.21,.23])}let c=e.mesh(n,t),l=a.mesh(n,t,{side:he});return l.position.y=1.52,c.add(l),{corpo:c,pale:l}}var nr=[1,1,1],Hi=[0,1,0],cs=[0,-1,0],Vi=n=>n.map(t=>-t),on=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},ye={piastrelle:[0,0,128,128],mare:[132,0,60,128],bianco:[200,0,440,60],rosso:[200,64,440,60],casino:[0,132,640,300],caffe:[644,132,376,150],vetro:[644,286,180,146],tela:[828,286,190,146],scacchi:[0,436,512,36],insegna:[516,436,508,72],onda:[652,0,120,128]},Ci=([n,t,e,i],s=1.5)=>[(n+s)/1024,1-(t+i-s)/512,(n+e-s)/1024,1-(t+s)/512],Pp=()=>Ce(1024,512,n=>{let t=(i,s,r,o,a)=>{n.fillStyle=i,n.fillRect(s,r,o,a)},e=(i,s,r,o,a)=>{n.font=Pe(700,o),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle",n.fillText(i,s,r+o*.05)};{let[i,s,r,o]=ye.piastrelle;t("#5b5d60",i,s,r,o);for(let a=0;a<8;a++)for(let c=0;c<8;c++){let l=226+(a*7+c*13)%5*5;t(`rgb(${l},${l},${l-4})`,i+a*16+1,s+c*16+1,14.6,14.6)}t("#35373a",i,s,3,o)}{let[i,s,r,o]=ye.mare,a=n.createLinearGradient(0,s,0,s+o);a.addColorStop(0,"#9cc6ea"),a.addColorStop(.5,"#e3f0f8"),a.addColorStop(.56,"#6aa6cf"),a.addColorStop(1,"#2f78ab"),n.fillStyle=a,n.fillRect(i,s,r,o)}for(let[i,s,r]of[[ye.bianco,"#ffffff","#cf1f2b"],[ye.rosso,"#cf1f2b","#ffffff"]]){let[o,a,c,l]=i;t(s,o,a,c,l),e("MONTE CARLO",o+c/2,a+l/2,56,r)}{let[i,s,r,o]=ye.casino;t("#f0e3c6",i,s,r,o),t("#d9c8a3",i,s+118,r,8),t("#d9c8a3",i,s+20,r,7),t("#e2d3b0",i,s+o-14,r,14);for(let a=0;a<=16;a++)t("#e3d5b3",i+a*40-6,s+27,12,o-41);for(let a=0;a<16;a++){let c=i+20+a*40,l=a>5&&a<10;n.fillStyle=l?"#5a4327":"#4d5a63",n.beginPath(),n.moveTo(c-10,s+o-14),n.lineTo(c-10,s+172),n.arc(c,s+172,10,Math.PI,0),n.lineTo(c+10,s+o-14),n.fill(),n.fillStyle="#59646c",n.beginPath(),n.moveTo(c-8,s+108),n.lineTo(c-8,s+58),n.arc(c,s+58,8,Math.PI,0),n.lineTo(c+8,s+108),n.fill(),t("#c9a95c",c-9,s+108,18,3)}t("#e9d9b4",i+258,s,124,60),n.fillStyle="#ffffff",n.beginPath(),n.arc(i+320,s+32,19,0,7),n.fill(),n.strokeStyle="#a5803a",n.lineWidth=5,n.stroke(),n.strokeStyle="#333",n.lineWidth=3,n.beginPath(),n.moveTo(i+320,s+32),n.lineTo(i+320,s+19),n.moveTo(i+320,s+32),n.lineTo(i+329,s+37),n.stroke()}{let[i,s,r,o]=ye.caffe;t("#f2e7cf",i,s,r,o);for(let a=0;a<9;a++)t("#53606a",i+10+a*41,s+62,28,60),t("#46535c",i+10+a*41,s+12,28,34),n.fillStyle=a%2?"#b9202c":"#c62834",n.beginPath(),n.moveTo(i+6+a*41,s+58),n.lineTo(i+42+a*41,s+58),n.lineTo(i+46+a*41,s+84),n.lineTo(i+2+a*41,s+84),n.fill();t("#d9c9a6",i,s+50,r,5),t("#c9bfa8",i,s+o-22,r,22)}{let[i,s,r,o]=ye.vetro;t("#26323c",i,s,r,o);for(let a=0;a<6;a++)t("#3b4d5b",i+3+a*30,s+4,25,o-8),t("#5d7688",i+5+a*30,s+8,9,o*.45);t("#dfe4e8",i,s,r,4)}{let[i,s,r,o]=ye.tela;t("#39465f",i,s,r,o),n.strokeStyle="rgba(190,200,215,.75)",n.lineWidth=2.4;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(i+a*r/4,s),n.lineTo(i+a*r/4,s+o),n.moveTo(i,s+a*o/4),n.lineTo(i+r,s+a*o/4),n.stroke();n.lineWidth=1.6;for(let a=0;a<4;a++)n.beginPath(),n.moveTo(i+a*r/4,s+o),n.lineTo(i+(a+1)*r/4,s),n.stroke()}{let[i,s,r,o]=ye.scacchi;for(let a=0;a<57;a++)for(let c=0;c<4;c++)t((a+c)%2?"#15171a":"#f6f7f8",i+a*9,s+c*9,9,9)}{let[i,s,r,o]=ye.insegna;t("#ffffff",i,s,r,o),t("#cf1f2b",i,s,60,o),t("#cf1f2b",i+r-60,s,60,o),e("GRAN PREMIO",i+r/2,s+o/2,58,"#17181b")}{let[i,s,r,o]=ye.onda;t("#3fb6d9",i,s,r,o),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=2;for(let a=1;a<8;a++)n.beginPath(),n.moveTo(i,s+a*16),n.lineTo(i+r,s+a*16),n.stroke()}},8);function Lp(n,t,e,i,s,r,o,a){let[c,l]=t.galleria,h=5.1,u=g=>-(r(g)+1.5),f=g=>r(g)+1.7;if(l<e||c>=i)return;let d=Math.round((l-c)/4),p=(l-c)/d,x=g=>{let m=Math.min(g-c,l-g);return .56+.34*Math.exp(-m/26)};for(let g=0;g<d;g++){let m=c+g*p,v=m+p;if(m<e||m>=i)continue;let S=x(m+p/2),y=(_,A,L,w=1)=>[_*S*w,A*S*w,L*S*w],E=o(m,-1),M=Vi(E);Et(n,s(m,u(m),h),s(v,u(v),h),s(v,0,h),s(m,0,h),cs,y(.7,.7,.69,g%3?1:.93)),Et(n,s(m,0,h),s(v,0,h),s(v,f(v),h),s(m,f(m),h),cs,y(.8,.79,.76,g%3?1:.93)),g%3===0&&Et(n,s(m,u(m),h-.03),s(m+.14,u(m),h-.03),s(m+.14,f(m),h-.03),s(m,f(m),h-.03),cs,y(.42,.42,.42));for(let[_,A]of[[u,L=>-(r(L)-.12)],[L=>r(L)-.12,f]])Et(n,s(m,_(m),.012),s(v,_(v),.012),s(v,A(v),.012),s(m,A(m),.012),Hi,y(.62,.61,.59));Et(n,s(m,f(m),-.3),s(v,f(v),-.3),s(v,f(v),1),s(m,f(m),1),E,y(.55,.55,.54)),Et(n,s(m,f(m),1),s(v,f(v),1),s(v,f(v),4.35),s(m,f(m),4.35),E,y(1.12,1.09,1.02),1,Ci(ye.piastrelle)),Et(n,s(m,f(m),4.35),s(v,f(v),4.35),s(v,f(v),h),s(m,f(m),h),E,y(.66,.64,.6));for(let _ of[.18,.68]){let A=_<.5?[1,.93,.76]:[.97,.99,1],L=m+_*p,w=f(L)-.42;Et(n,s(L,w,4.42),s(L+1.05,w,4.42),s(L+1.05,w+.2,4.78),s(L,w+.2,4.78),E,A),Et(n,s(L-.5,f(L)-.02,2.9),s(L+1.5,f(L)-.02,2.9),s(L+1.2,f(L)-.02,4.34),s(L-.2,f(L)-.02,4.34),E,A.map(D=>D*.92),1,Ci(ye.piastrelle))}Et(n,s(m,u(m),-.3),s(v,u(v),-.3),s(v,u(v),1.15),s(m,u(m),1.15),M,y(1,.99,.95)),Et(n,s(m,u(m),1.15),s(v,u(v),1.15),s(v,u(v)-.3,1.15),s(m,u(m)-.3,1.15),Hi,[.92,.95,.98]),Et(n,s(m,u(m)-2.6,.2),s(v,u(v)-2.6,.2),s(v,u(v)-2.6,h),s(m,u(m)-2.6,h),M,[1.05,1.05,1.05],1,Ci(ye.mare)),Et(n,s(m,u(m),4.3),s(v,u(v),4.3),s(v,u(v),h),s(m,u(m),h),M,y(.78,.78,.76));{let _=u(m),A=m+.55;Et(n,s(m,_,1.15),s(A,_,1.15),s(A,_,4.3),s(m,_,4.3),M,y(.72,.72,.7)),Et(n,s(m,_-.5,1.15),s(m,_,1.15),s(m,_,4.3),s(m,_-.5,4.3),Vi(o(m,1)).map((L,w,D)=>[D[2],0,-D[0]][w]),y(.9,.93,.98)),g%2&&Et(n,s(m+2,_+.14,4.36),s(m+2.9,_+.14,4.36),s(m+2.9,_+.05,4.62),s(m+2,_+.05,4.62),M,[.97,.98,1])}g%12>6&&g%12<10&&Et(n,s(m,f(m)-.06,1.15),s(v,f(v)-.06,1.15),s(v,f(v)-.06,2.75),s(m,f(m)-.06,2.75),E,nr,1,Ci(g%24>12?ye.rosso:ye.bianco))}}function Np(n,t,e,i,s,r,o){t.galleria.forEach((a,c)=>{if(a<e||a>=i)return;let l=r(a),h=5.1,u=s(a,0,0),f=s(a+1,0,0),d=on([f[0]-u[0],0,f[2]-u[2]]).map(g=>c?g:-g),p=[.86,.84,.79],x=(g,m,v,S,y=p,E=0,M,_=0)=>{let A=(L,w)=>s(a,L,w).map((D,O)=>D+d[O]*_);Et(n,A(g,v),A(m,v),A(m,S),A(g,S),d,y,E,M)};x(-l-10,l+9,h,8.7),x(-l-10,-l-1.5,-.6,h),x(l+1.7,l+9,-.6,h),x(-l-1.6,l+1.8,h+.35,h+1.55,nr,1,Ci(c?ye.rosso:ye.bianco),.09)})}function Gn(n,t,e,i,s,r,o,a,c=0){for(let l=0;l<o;l++){let h=(d,p,x)=>{let g=c+x/o*6.28319;return[t[0]+Math.cos(g)*d,p,t[2]+Math.sin(g)*d]},u=c+(l+.5)/o*6.28319,f=Math.hypot(e-s,r-i)||1;n.quad(h(e,i,l+1),h(e,i,l),h(s,r,l),h(s,r,l+1),[Math.cos(u)*(r-i)/f,(e-s)/f,Math.sin(u)*(r-i)/f],a)}}function Ll(n,t,e,i,s,r,o,a,c=a){let l=[-e[2],0,e[0]],h=(u,f,d)=>[t[0]+e[0]*u+l[0]*f,d,t[2]+e[2]*u+l[2]*f];Et(n,h(0,0,r),h(i,0,r),h(i,0,o),h(0,0,o),Vi(l),a),Et(n,h(0,s,r),h(i,s,r),h(i,s,o),h(0,s,o),l,a),Et(n,h(0,0,r),h(0,s,r),h(0,s,o),h(0,0,o),Vi(e),a),Et(n,h(i,0,r),h(i,s,r),h(i,s,o),h(i,0,o),e,a),Et(n,h(0,0,o),h(i,0,o),h(i,s,o),h(0,s,o),Hi,c)}function Dp(n,t,e){let[i,s]=t.luoghi.casino,r=41.6,o=e(...i,r),a=e(...s,r),c=Math.hypot(a[0]-o[0],a[2]-o[2]),l=on([a[0]-o[0],0,a[2]-o[2]]),h=[l[2],0,-l[0]],u=(p,x,g)=>[o[0]+l[0]*p+h[0]*x,o[1]+g,o[2]+l[2]*p+h[2]*x],f=[.45,.63,.55],d=[.94,.89,.77];Et(n,u(0,.9,-1),u(c,.9,-1),u(c,.9,17),u(0,.9,17),h,nr,1,Ci(ye.casino));for(let[p,x]of[[0,Vi(l)],[c,l]])Et(n,u(p,.9,-1),u(p,-16,-1),u(p,-16,17),u(p,.9,17),x,d);Et(n,u(0,.9,17),u(c,.9,17),u(c-3,-6,23),u(3,-6,23),on([h[0],1,h[2]]),f),Et(n,u(3,-6,23),u(c-3,-6,23),u(c-3,-16,23),u(3,-16,23),Hi,f.map(p=>p*.92));for(let[p,x,g]of[[0,3,Vi(l)],[c,c-3,l]])Et(n,u(p,.9,17),u(p,-16,17),u(x,-16,23),u(x,-6,23),on([g[0],1,g[2]]),f.map(m=>m*.9));for(let p of[c*.27,c*.73]){let x=u(p,-1.4,0),g=3.1,m=Math.PI/4+Math.atan2(l[2],l[0]);for(let[v,S,y,E]of[[15,25.5,g,d],[25.5,26.1,g*1.16,[.98,.95,.86]],[26.1,29.4,g*.78,d]])Gn(n,x,y*1.414,x[1]+v,y*1.414,x[1]+S,4,E,m),Gn(n,x,y*1.414,x[1]+S,.01,x[1]+S,4,E,m);for(let v=0;v<4;v++)Gn(n,x,g*[.98,.86,.6,.28][v],x[1]+29.4+[0,1.5,2.7,3.5][v],g*[.86,.6,.28,.04][v],x[1]+29.4+[1.5,2.7,3.5,5.6][v],10,f);for(let v of[h,l,Vi(l)]){let S=(y,E)=>{let M=[-v[2],0,v[0]];return[x[0]+v[0]*(g+.04)+M[0]*y,x[1]+E,x[2]+v[2]*(g+.04)+M[2]*y]};Et(n,S(-.9,18.5),S(.9,18.5),S(.9,23.6),S(-.9,23.6),v,[.33,.37,.4])}}{let p=c/2;Et(n,u(p-5.5,.96,17),u(p+5.5,.96,17),u(p+3.4,.96,20.6),u(p-3.4,.96,20.6),h,d),Et(n,u(p-9,5.5,5.2),u(p+9,5.5,5.2),u(p+9,.9,5.6),u(p-9,.9,5.6),on([h[0]*.1,1,h[2]*.1]),[.36,.4,.42]),Et(n,u(p-9,5.5,4.7),u(p+9,5.5,4.7),u(p+9,5.5,5.2),u(p-9,5.5,5.2),h,[.78,.65,.33]);for(let x of[-8.4,-2.8,2.8,8.4])Gn(n,u(p+x,5.1,0),.16,o[1]-.8,.16,o[1]+4.8,6,[.3,.32,.33])}{let p=u(c*.5,34,0);o[1]+=.8,Gn(n,p,5.4,o[1]-.6,5.4,o[1]+.75,16,[.9,.88,.82]),Gn(n,p,5.4,o[1]+.75,4.9,o[1]+.75,16,[.96,.95,.9]),Gn(n,p,4.9,o[1]+.6,.02,o[1]+.6,16,[.34,.68,.8]),n.tubo([{p:[p[0],o[1]+.6,p[2]],a:.5},{p:[p[0],o[1]+1.6,p[2]],a:.22},{p:[p[0],o[1]+2.6,p[2]],a:.9},{p:[p[0],o[1]+2.7,p[2]],a:.05}],[.92,.91,.86],8)}}function Up(n,t,e){let s=t.luoghi.vasca.map(d=>e(...d,1.78)),[r,o,a,c]=s,l=(d,p,x=0)=>[0,1,2].map(g=>(r[g]*(1-d)+o[g]*d)*(1-p)+(c[g]*(1-d)+a[g]*d)*p+(g===1?x:0));n.quad(l(0,1,.04),l(1,1,.04),l(1,0,.04),l(0,0,.04),Hi,nr,1,Ci(ye.onda));for(let[d,p,x,g]of[[-.05,0,-.02,1.02],[1,1.05,-.02,1.02],[-.05,1.05,-.03,0],[-.05,1.05,1,1.03]])n.quad(l(d,g,.12),l(p,g,.12),l(p,x,.12),l(d,x,.12),Hi,[.97,.97,.95]);for(let d=1;d<8;d++)n.quad(l(d/8-.004,.98,.06),l(d/8+.004,.98,.06),l(d/8+.004,.02,.06),l(d/8-.004,.02,.06),Hi,d%2?[.86,.22,.2]:[.95,.95,.95]);for(let d=0;d<26;d++)for(let p of[1.16,1.3])n.quad(l(p,d/26+.022,.35),l(p+.09,d/26+.022,.35),l(p+.09,d/26,.35),l(p,d/26,.35),Hi,[[.96,.96,.94],[.28,.55,.8],[.93,.78,.33]][(d*5+(p>1.2?1:0))%3]);let h=l(-.35,-.13),u=l(1.4,-.13),f=on([u[0]-h[0],0,u[2]-h[2]]);Ll(n,h,f,Math.hypot(u[0]-h[0],u[2]-h[2]),5,1.78-1.2+s[0][1]-1.78,s[0][1]+3.2,[.95,.95,.93])}function Vh(n,t,e,i,s,r=!0){for(let o=0;o+1<t.length;o++){let a=t[o],c=t[o+1],l=on([c[0]-a[0],0,c[2]-a[2]]),h=[-l[2],0,l[0]],u=e/2,f=(x,g,m)=>[x[0]+h[0]*g,x[1]+m,x[2]+h[2]*g],d=x=>a.map((g,m)=>g+(c[m]-g)*x),p=Math.hypot(c[0]-a[0],c[2]-a[2]);Et(n,f(a,-u,0),f(c,-u,0),f(c,u,0),f(a,u,0),Hi,[.46,.47,.49]),Et(n,f(a,-u,-1.3),f(c,-u,-1.3),f(c,u,-1.3),f(a,u,-1.3),cs,s.map(x=>x*.62));for(let x of[-1,1]){let g=h.map(m=>m*x);if(Et(n,f(a,x*u,-1.3),f(c,x*u,-1.3),f(c,x*u,.95),f(a,x*u,.95),g,s),Et(n,f(a,x*(u-.25),0),f(c,x*(u-.25),0),f(c,x*(u-.25),.95),f(a,x*(u-.25),.95),Vi(g),s),Et(n,f(a,x*u,.95),f(c,x*u,.95),f(c,x*(u-.25),.95),f(a,x*(u-.25),.95),Hi,s),r){let v=i(a),S=a[1]-1.3-v;for(let y=0;y<10;y++){let E=.1+.8*y/10,M=.1+.8*(y+1)/10,_=w=>S*(.12+.76*Math.sin(Math.PI*(w-.1)/.8)),A=d(E),L=d(M);if(Et(n,[A[0]+g[0]*u,v+_(E),A[2]+g[2]*u],[L[0]+g[0]*u,v+_(M),L[2]+g[2]*u],f(L,x*u,-1.3),f(A,x*u,-1.3),g,s),x>0){let w=[d(E),d(M)].map((O,P)=>[O,v+_(P?M:E)]),D=(O,P)=>[O[0][0]+h[0]*P,O[1],O[0][2]+h[2]*P];Et(n,D(w[0],-u),D(w[1],-u),D(w[1],u),D(w[0],u),cs,s.map(O=>O*.7))}}for(let y of[0,.9]){let E=d(y),M=d(y+.1);Et(n,[E[0]+g[0]*u,v-3,E[2]+g[2]*u],[M[0]+g[0]*u,v-3,M[2]+g[2]*u],f(M,x*u,-1.3),f(E,x*u,-1.3),g,s)}}}if(r)for(let[x,g]of[[0,-1],[.1,1],[.9,-1],[1,1]]){let m=d(x),v=i(a)-3;Et(n,[m[0]-h[0]*u,v,m[2]-h[2]*u],[m[0]+h[0]*u,v,m[2]+h[2]*u],f(m,u,-1.3),f(m,-u,-1.3),l.map(S=>S*g),s.map(S=>S*.82))}else for(let x of[.03,.97]){let g=d(x);for(let m of[-.6,.6])n.tubo([{p:[g[0]+h[0]*u*m,i(g)-2,g[2]+h[2]*u*m],a:.55},{p:[g[0]+h[0]*u*m,g[1]-1.2,g[2]+h[2]*u*m],a:.55}],s,8)}}}function Fp(n,t,e){let i=[-e[2],0,e[0]],s=[t[0]-i[0]*5-e[0]*7,0,t[2]-i[2]*5-e[2]*7],r=[.95,.9,.8],o=(c,l,h)=>[s[0]+i[0]*c+e[0]*l,t[1]+h,s[2]+i[2]*c+e[2]*l],a=[.66,.36,.25];Ll(n,o(0,14,0),i,10,-14,t[1]-6,t[1]+7.5,r);for(let[c,l,h]of[[0,5,Vi(i)],[10,5,i]])Et(n,o(c,14.4,7.4),o(c,-.4,7.4),o(l,-.4,11),o(l,14.4,11),on([h[0],1.3,h[2]]),a);Et(n,o(0,14,7.5),o(10,14,7.5),o(5.01,14,11),o(4.99,14,11),e,r),Et(n,o(3.9,14.05,-1),o(6.1,14.05,-1),o(6.1,14.05,3.2),o(3.9,14.05,3.2),e,[.35,.23,.16]),Et(n,o(4.2,14.05,5),o(5.8,14.05,5),o(5.8,14.05,7.6),o(4.2,14.05,7.6),e,[.3,.4,.55]),Ll(n,o(10,13,0),i,3.4,-3.4,t[1]-6,t[1]+15,r);{let c=o(11.7,11.3,0);Gn(n,c,2.5,t[1]+15,.02,t[1]+19.5,4,a,Math.PI/4+Math.atan2(i[2],i[0]))}Et(n,o(10.9,13.05,11),o(12.5,13.05,11),o(12.5,13.05,13.8),o(10.9,13.05,13.8),e,[.25,.26,.28])}function Op(n,t,e){let i=[.4,.31,.2],s=[Math.sin(e),0,Math.cos(e)],r=[-s[2],0,s[0]],o=(a,c,l)=>[t[0]+s[0]*a+r[0]*c,t[1]+l,t[2]+s[2]*a+r[2]*c];Ll(n,o(-2,-.9,0),s,4,1.8,t[1]-1,t[1]+.9,[.8,.78,.74]),n.tubo([{p:o(-1.8,0,1.5),a:.1},{p:o(-1.2,0,1.52),a:.34},{p:o(.2,0,1.5),a:.38},{p:o(1.5,0,1.45),a:.26},{p:o(1.85,0,1.42),a:.16}],i,8),n.palla(o(-.35,0,2.02),[.16,.2,.16],i,0,7,5),n.palla(o(-.45,0,1.75),[.3,.28,.3],i,0,7,4);for(let[a,c]of[[1.15,.33],[-1.25,.38]])for(let l of[-1,1])n.tubo([{p:o(a,l*.56,.9+c),a:c},{p:o(a,l*.78,.9+c),a:c},{p:o(a,l*.785,.9+c),a:.04}],i.map(h=>h*.75),10)}function Bp(n,t,e,i,s,r){let o=d=>i*(e(d)+1.7),a=d=>i*(e(d)+7),c=(()=>{let d=t(s,0,0),p=t(s,i,0);return on([d[0]-p[0],0,d[2]-p[2]])})(),l=6,h=t(s,0,0),u=t(r,0,0),f=on([u[0]-h[0],0,u[2]-h[2]]);for(let d=0;d<l;d++){let p=s+(r-s)*d/l,x=s+(r-s)*(d+1)/l,g=(m,v,S,y=0,E,M=o)=>Et(n,t(p,M(p),m),t(x,M(x),m),t(x,M(x),v),t(p,M(p),v),c,S,y,E);g(-.4,1.5,[.95,.95,.94]),g(1.5,3.1,[.2,.22,.25],0,void 0,m=>i*(e(m)+3.6)),g(3.1,3.75,nr,1,Ci(ye.scacchi)),g(3.75,6.1,nr,1,Ci(ye.vetro)),Et(n,t(p,o(p),3.1),t(x,o(x),3.1),t(x,i*(e(x)+3.6),3.1),t(p,i*(e(p)+3.6),3.1),cs,[.7,.7,.7]),Et(n,t(p,a(p),-1),t(x,a(x),-1),t(x,a(x),6.4),t(p,a(p),6.4),Vi(c),[.86,.87,.88]);for(let m=0;m<4;m++){let v=M=>i*(e(p)-.6+M*9.4),S=M=>6.4+1.5*Math.sin(Math.PI*Math.min(1,.22+M*.7)),y=m/4,E=(m+1)/4;Et(n,t(p,v(y),S(y)),t(x,v(y),S(y)),t(x,v(E),S(E)),t(p,v(E),S(E)),Hi,[.98,.98,.98]),Et(n,t(p,v(y),S(y)-.25),t(x,v(y),S(y)-.25),t(x,v(E),S(E)-.25),t(p,v(E),S(E)-.25),cs,[.72,.74,.77])}{let m=i*(e(p)-.6);Et(n,t(p,m,7),t(x,m,7),t(x,m,7.4),t(p,m,7.4),c,[.99,.99,.99])}}for(let[d,p]of[[s,Vi(f)],[r,f]])Et(n,t(d,o(d),-.4),t(d,a(d),-.4),t(d,a(d),6.4),t(d,o(d),6.4),p,[.9,.91,.92])}var zp=[214,44,40],kp=[246,247,248],P_=[214,219,224],ri=[1,1,1],Ii=n=>{let t=Math.sin(n*127.1+4.7)*43758.5453;return t-Math.floor(t)};var Nl=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},L_=16,Gp=8;function de(n,t,e,i,s,r,o,a=0,c=null,l=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=s[0]-e[0],p=s[1]-e[1],x=s[2]-e[2],g=Nl([u*x-f*p,f*d-h*x,h*p-u*d]);g[0]*r[0]+g[1]*r[1]+g[2]*r[2]>=0?n.quad(t,e,i,s,l||g,o,a,c):n.quad(s,i,e,t,l||g.map(m=>-m),o,a,c&&[c[6],c[7],c[4],c[5],c[2],c[3],c[0],c[1]])}var Wh=40,Ne={nome:n=>[0,n*Wh,512,Wh],metri:n=>[520+n*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:n=>[520+n%2*250,250+Math.floor(n/2)*80,246,77],ponte:n=>[0,648+n*74,1024,72],arco:[0,946,1024,76],squadra:n=>[520,412+n*46,500,44],blu:[800,10,60,60]},an=([n,t,e,i],s=1.2)=>[(n+s)/1024,1-(t+i-s)/1024,(n+e-s)/1024,1-(t+s)/1024],N_=n=>Ce(1024,1024,t=>{let e=(a,c,l,h,u,f,d="center")=>{t.font=Pe(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(a).width);t.save(),t.translate(c,l+u*.05),t.scale(p,1),t.fillText(a,0,0),t.restore()};n.curve.forEach(([,a],c)=>{let[l,h,u,f]=Ne.nome(c);t.fillStyle="#ffffff",t.fillRect(l,h,u,f),t.fillStyle="#c8202a",t.fillRect(l,h,62,f),e(n.curve[c][2],l+31,h+f/2,50,36,"#fff"),e(a.toUpperCase(),l+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((a,c)=>{let[l,h,u,f]=Ne.metri(c);t.fillStyle="#fff",t.fillRect(l,h,u,f),t.fillStyle="#17181b",t.fillRect(l+6,h+6,u-12,f-12),e(a,l+u/2,h+f/2,u-22,96,"#fff")});{let[a,c,l,h]=Ne.rosso;t.fillStyle="#d2222a",t.fillRect(a,c,l,h/2),t.fillStyle="#fff",t.fillRect(a,c+h/2,l,h/2)}{let[a,c,l,h]=Ne.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(a+u*l/8,c+f*h/6,l/8+1,h/6+1)}Ri.forEach(([a,c,l],h)=>{let[u,f,d,p]=Ne.squadra(h);t.fillStyle=c,t.fillRect(u,f,d,p),t.fillStyle=l,t.fillRect(u,f+p-6,d,6),t.fillRect(u,f,26,p),t.fillRect(u+d-26,f,26,p),e(a,u+d/2,f+p/2-3,d-90,38,h===4?"#17181b":"#ffffff")});{let[a,c,l,h]=Ne.blu;t.fillStyle="#1550c4",t.fillRect(a,c,l,h)}for(let a=0;a<4;a++)Ws(t,a,...Ne.pannello(a)),Ws(t,a,...Ne.ponte(a));let[i,s,r,o]=Ne.arco;t.fillStyle="#c8202a",t.fillRect(i,s,r,o);for(let a=0;a<6;a++)for(let c=0;c<4;c++)for(let l of[0,1])t.fillStyle=(a+c)%2?"#111":"#fff",t.fillRect(l?r-114+a*19:a*19,s+c*19,19,19);e(`GRAN PREMIO DI ${n.nome.toUpperCase()}`,r/2,s+o/2,r-280,66,"#fff")},8);function D_(n){let t=zh(n),e=t.length,i=n.ds,s=[];for(let r=0;r<e;r++)if(t[r]>t[(r+1)%e]+1e-4&&t[r]>=t[(r+e-1)%e]){let o=r;for(;o<e-1&&t[o+1]<t[o];)o++;if(t[r]-t[o]>22){let a=r*i+6,c=Math.min(o*i-4,a+90);s.push([a,c,-1.95],[a+14,c-8,-1.62])}r=o}return s}var Dl=class{constructor(t,e,i,s=!0){let r=this.C=ao[e.circuito],o=e.length,a=Math.round(o/280);this.w=t,this.route=e,this.N=as(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=N_(r),t.renderer.initTexture(this.tex),this.tex2=Pp(),t.renderer.initTexture(this.tex2),this.filo=Pl(t.light),this.porto=r.porto.map(([l,h])=>({...this.vicino([l,h])})),this.frenate=D_(e);let c=this.zone(e);for(let l=0;l<a;l++)this.tratti.push(this.tratto(l*o/a,(l+1)*o/a,c));this.semaforo(),this.schermone(),this.personale(c),this.monta(s),this.eli=Ip(t.light,this.tex),t.scene.add(this.eli.corpo),this.prima=0}monta(t){this.auto?.dispose();let e=this.route,i=this.C.box[2],s=Hh(this.C).F.map(([r,o,a])=>[r,i*(ie(e,r).width/2+o),i*Math.PI/2,a]);this.auto=new er(this.w,e,t?5:0,s)}personale(t){let e=this.route,i=this.C,s=ie(e,0),r=this.persone=[],o=new fe,a=(l,h,u,f,d,p,x)=>{let g=ie(e,l),m=h*(g.width/2+u),v=[-g.tz*h,g.tx*h],S=d===2?[g.tx,g.tz]:d===1?v:[-v[0],-v[1]],y={x:g.x-g.tz*m-s.x,y:g.y+f-s.y,z:g.z+g.tx*m-s.z,dir:Math.atan2(S[0],S[1]),divisa:p,posto:x,seme:Ii(r.length*3+1)};return r.push(y),[y,g,v]};for(let[l,h,u,f,d]of Hh(i).G)a(l,i.box[2],h,d,u,f,0);i.curve.forEach(([l])=>{let h=t.find(y=>l>y[0]-25&&l<y[1]+25),u=h?-h[2]:1,f=l-14;if(f>i.galleria[0]-10&&f<i.galleria[1]+10)return;let d=i.tribune.some(y=>y[2]===u&&f>y[0]-3&&f<y[1]+3),[p,x,g]=a(f,d?-u:u,1.45,-.13,0,Ri.length,1),m=(y,E)=>[p.x-g[0]*.3+x.tx*y,p.y+E,p.z-g[1]*.3+x.tz*y],v=[-g[0],0,-g[1]],S=an(Ne.blu,6);o.quad(m(-.02,1.2),m(.02,1.2),m(.02,2.95),m(-.02,2.95),v,[.85,.86,.88]);for(let y=0;y<4;y++)o.quad(m(-.02-y*.26,2.2),m(-.28-y*.26,2.2),m(-.28-y*.26,2.92),m(-.02-y*.26,2.92),v,ri,6.4,S)}),this.gente=new zn(this.w,r.length,Il,{x:s.x,y:s.y,z:s.z},{raggio:125,vicino:40});let c=this.bandiere=o.mesh(this.w.light,this.tex,{lit:.5,side:he});c.position.set(s.x,s.y,s.z),c.visible=!1,this.w.scene.add(c),c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1}zone(t){let e=[],i=.011764705882352941;for(let s=0;s<t.n-1;s++){let r=Math.abs(t.K[s])>i?Math.sign(t.K[s]):0,o=e[e.length-1];r&&(o&&o[2]===r&&s*t.ds-o[1]<7?o[1]=s*t.ds:e.push([s*t.ds,s*t.ds,r]))}return e.filter(s=>s[1]-s[0]>5)}tratto(t,e,i){let s=this.route,r=s.length,o=ie(s,(t+e)/2),a=new io(9e3),c=new io(4e3),l=new fe,h=new fe,u=new fe,f=new fe,d=new ir,p=this.C,x={},g=s.frame,m=(C,B,I)=>(ie(s,C,x),[x.x-x.tz*B-o.x,x.y+I-o.y,x.z+x.tx*B-o.z]),v=C=>ie(s,C,x).width/2,S=(C,B)=>(ie(s,C,x),[-x.tz*B,0,x.tx*B]),y=C=>C>=t-1e-6&&C<e-1e-6,E=(C,B,I,F=0)=>C.some(V=>V[2]===I&&B>V[0]-F&&B<V[1]+F),M=(C,B,I)=>[g.x(C)-o.x,I-o.y,g.z(B)-o.z],_=(C,B)=>p.fughe.find(I=>I.lato===B&&C>I.da&&C<I.a),A=(C,B,I,F)=>{let V=_(C,B);if(!V)return m(C,B*(v(C)+.55+I),F);let X=[m(V.da,B*(v(V.da)+.55),0),...V.via.map(St=>M(...St,0)),m(V.a,B*(v(V.a)+.55),0)],N=X.map((St,Ft)=>Ft?Math.hypot(St[0]-X[Ft-1][0],St[2]-X[Ft-1][2]):0),Y=N.reduce((St,Ft)=>St+Ft,0),et=(C-V.da)/(V.a-V.da)*Y,nt=1;for(;nt<X.length-1&&et>N[nt];)et-=N[nt++];let rt=X[nt-1],dt=X[nt],pt=et/N[nt],Ct=[-(dt[2]-rt[2])/N[nt]*B,(dt[0]-rt[0])/N[nt]*B];return ie(s,C,x),[rt[0]+(dt[0]-rt[0])*pt+Ct[0]*I,x.y+F-o.y,rt[2]+(dt[2]-rt[2])*pt+Ct[1]*I]},L=(C,B)=>{if(!_(C,B))return S(C,-B);let I=A(C,B,0,0),F=A(C,B,1,0);return[I[0]-F[0],0,I[2]-F[2]]},w=(C,B)=>p.box[2]===B&&C>p.box[0]-6&&C<p.box[1]+6,D=C=>C>p.galleria[0]&&C<p.galleria[1],O=3,P=Math.max(1,Math.round((e-t)/O)),z=(e-t)/P;for(let C=0;C<P;C++){let B=t+C*z,I=B+z;for(let F of[-1,1]){let V=A(B,F,0,0),X=A(I,F,0,0),N=A(I,F,0,1.02),Y=A(B,F,0,1.02),et=L(B,F),nt=[146,152,158];if(de(a,V,X,N,Y,et,P_,L_,[0,0,1,0,1,1,0,1]),D(B)||de(a,V,X,N,Y,et.map(dt=>-dt),[128,134,139]),E(p.reti,B,F)){let Ft=B/.8,qt=I/.8,Gt=(ae,be,Je)=>A(ae,F,be,Je),pe=[et[2]*F,0,-et[0]*F];d.quad(Gt(B,.09,1),Gt(I,.09,1),Gt(I,.09,3),Gt(B,.09,3),Ft,qt,1/.8,3/.8),d.quad(Gt(B,.09,3),Gt(I,.09,3),Gt(I,.09-.42,3.5),Gt(B,.09-.42,3.5),Ft,qt,3/.8,3/.8+.82),Et(a,Gt(B,.09,.9),Gt(B,.09+.08,.9),Gt(B,.09+.08,3),Gt(B,.09,3),pe,nt),Et(a,Gt(B,.09,.9),Gt(B+.08,.09,.9),Gt(B+.08,.09,3),Gt(B,.09,3),et,nt),Et(a,Gt(B,.09-.42,3.5-.03),Gt(B,.09,3-.03),Gt(B,.09+.06,3+.05),Gt(B,.09-.38,3.5+.05),pe,nt)}let rt=p.pannelli.find(dt=>dt[2]===F&&B>=dt[0]&&B<dt[1]);if(rt&&!E(p.blocchi,B,F,2)){let dt=(St,Ft)=>A(St,F,-.06,Ft),pt=rt[3]>3,Ct=pt?Ci(rt[3]===4?ye.bianco:ye.rosso):an(Ne.pannello(rt[3]));if(pt){if(Math.floor((B-rt[0])/z)%2===0){let St=Math.min(B+2*z,e);Et(h,dt(B+.03,.05),dt(St-.03,.05),dt(St-.03,.98),dt(B+.03,.98),et,ri,1,Ct)}}else Et(l,dt(B+.04,.05),dt(I-.04,.05),dt(I-.04,.98),dt(B+.04,.98),et,ri,1,Ct)}}}for(let[C,B,I]of p.cordoli)for(let F=C;F<B;F+=1.2){if(!y(F))continue;let V=v(F),X=v(F+1.2),N=Math.round((F-C)/1.2)%2?zp:kp,Y=Math.min(1,(F-C)/3+.2,(B-F)/3);de(a,m(F,I*(V-.62*Y),.022),m(F+1.2,I*(X-.62*Y),.022),m(F+1.2,I*(X+.45),.085),m(F,I*(V+.45),.085),[0,1,0],N)}for(let[C,B,I]of p.blocchi)for(let F=C;F<B;F+=1.55){if(!y(F))continue;let V=Math.round((F-C)/1.55)%2?zp:kp,X=(rt,dt,pt)=>m(rt,I*(v(rt)+.5-dt),pt),N=F+1.5,Y=S(F,-I),et=S(F,1),nt=[et[2],0,-et[0]];de(a,X(F,.55,0),X(N,.55,0),X(N,.5,1.12),X(F,.5,1.12),Y,V),de(a,X(F,.5,1.12),X(N,.5,1.12),X(N,0,1.12),X(F,0,1.12),[0,1,0],V.map(rt=>Math.min(255,rt*1.04))),de(a,X(F,.55,0),X(F,0,0),X(F,0,1.12),X(F,.5,1.12),nt.map(rt=>-rt),V.map(rt=>rt*.85))}let H=(C,B,I,F,V=[.96,.96,.95],X=.012,N=I,Y=F)=>{let et=(C%r+r)%r;y(et)&&f.quad(m(et,I,X),m(et,F,X),m(et+B-C,Y,X),m(et+B-C,N,X),[0,1,0],V)},J=[.412,.417,.43],G=[.8,.8,.79];{let C=v(0)-.25;H(-.3,.3,-C,C);for(let B=1;B<=20;B++){let I=-8*B,F=(B%2?1:-1)*2.35;H(I,I+.16,F-1.25,F+1.25);for(let V of[-1.25,1.13])H(I-1.1,I,F+V,F+V+.12);for(let V of[-.8,.8])H(I-4.4,I+2.6,F+V-.1,F+V+.1,J,.01)}}for(let[C,B,I]of this.frenate)for(let F=C;F<B;F+=4)for(let V of[-.8,.8])H(F,Math.min(B,F+4),I+V-.1,I+V+.1,J,.01);for(let C of p.strisce)if(y(C)){let B=v(C)-.7;for(let I=-B;I<B-.4;I+=1.15)H(C,C+2.9,I,I+.55,G,.009)}for(let[C,B,I,F]of p.righe)for(let V=C,X=0;V<B;V+=3,X++)(!F||X%2===0)&&H(V,V+3,I-.06,I+.06,G,.008);{let[C,B]=p.uscitaBox;for(let I=C;I<B;I+=2.5){let F=V=>v((V%r+r)%r)-2.55*Math.min(1,(V-C)/26+.02,(B-V)/22+.02);H(I,I+2.5,F(I)-.08,F(I)+.08,[.95,.95,.94],.013,F(I+2.5)-.08,F(I+2.5)+.08)}}this.C.curve.forEach(([C],B)=>{let I=i.find(N=>C>N[0]-25&&C<N[1]+25),F=I?-I[2]:1,V=C-26,X=(N,Y,et,nt,rt,dt)=>{let pt=ie(s,N),Ct=[-pt.tx,0,-pt.tz],St=-pt.tz*F,Ft=pt.tx*F,qt=pt.width/2+1.15+nt/2,Gt=[pt.x+St*qt-o.x,pt.y-o.y,pt.z+Ft*qt-o.z],pe=[-pt.tz,0,pt.tx],ae=(be,Je,W=0)=>[Gt[0]+pe[0]*be+Ct[0]*W,Gt[1]+Je,Gt[2]+pe[2]*be+Ct[2]*W];l.quad(ae(-nt/2,Y,.02),ae(nt/2,Y,.02),ae(nt/2,et,.02),ae(-nt/2,et,.02),Ct,ri,1,an(rt)),l.quad(ae(nt/2,Y),ae(-nt/2,Y),ae(-nt/2,et),ae(nt/2,et),Ct.map(be=>-be),[.4,.42,.45]);for(let be of[-nt*.38,nt*.38])l.quad(ae(be-.03,-.3,.01),ae(be+.03,-.3,.01),ae(be+.03,dt,.01),ae(be-.03,dt,.01),Ct,[.55,.57,.6])};if(y(V)&&!D(V)&&!E(p.tribune,V,F,2)&&X(V,1.35,1.35+2.7*Wh/512*1.6,2.7,Ne.nome(B),1.4),[0,4,9,10,13].includes(B))for(let[N,Y]of[[0,100],[1,50]]){let et=C-Y;y(et)&&!E(p.tribune,et,F,2)&&X(et,1.15,1.95,.8,Ne.metri(N),1.2)}}),p.ponti.forEach((C,B)=>{y(C)&&this.ponte(l,C,o,an(Ne.ponte([2,1,0,3][B%4])))}),y(p.passerella)&&this.passerella(l,p.passerella,m,v,S);for(let C of p.tribune){let[B,I,F,V,X,N,Y]=C,et=Math.max(1,Math.round((I-B)/6)),nt=[],rt=[];for(let dt=0;dt<=et;dt++){let pt=B+(I-B)*dt/et;nt.push([pt,m(pt,F*(v(pt)+V),0)]),rt.push(S(pt,F))}this.gradinata(a,c,l,nt,rt,X,N,Y,y,Math.round(B),h)}p.dritte.forEach(([C,B,I,F,V],X)=>{let N=this.vicino([(C[0]+B[0])/2,(C[1]+B[1])/2]);if(!y(N.s))return;let Y=M(...C,N.y),et=M(...B,N.y),nt=Math.hypot(et[0]-Y[0],et[2]-Y[2]),rt=Math.max(2,Math.round(nt/5)),dt=[-(et[2]-Y[2])/nt,0,(et[0]-Y[0])/nt],pt=dt[0]*(N.x-o.x-(Y[0]+et[0])/2)+dt[2]*(N.z-o.z-(Y[2]+et[2])/2)>0?-1:1,Ct=[];for(let St=0;St<=rt;St++)Ct.push([St*6,Y.map((Ft,qt)=>Ft+(et[qt]-Ft)*St/rt)]);this.gradinata(a,c,l,Ct,Ct.map(()=>dt.map(St=>St*pt)),I,F,V,()=>!0,40+X*7,h)}),Cp(a,c,l,f,p,t,e,m,S,v,an,Ne,r,h),p.barche.forEach(([C,B,I,F,V],X)=>{for(let N=C,Y=0;N<B;Y++){let et=Ii(X*31+Y),nt=V?27+20*et:13+9*et,rt=V?5.6+nt*.075:2.2+nt*.15;y(N)&&this.barca(a,m(N,I*(v(N)+F),0),S(N,I),nt,rt/2,Y+X*9,-ie(s,N).y-.15),N+=rt+1.2+1.6*Ii(Y+50)}}),p.porto.forEach(([C,B,I,F],V)=>{let X=this.porto[V];if(y(X.s)){let N=M(C,B,0),Y=[Math.sin(I),0,-Math.cos(I)];F>24?this.barca(a,[N[0],X.y-o.y,N[2]],Y,F,(5.6+F*.075)/2,V,-X.y-.15):this.barchino(a,[N[0],-.15-o.y,N[2]],Y,F,V)}});for(let[C,B,I,F,V]of p.pini)for(let X=C,N=0;X<B;X+=V,N++)if(y(X)){let Y=m(X,I*(v(X)+F+.5*Ii(N+3)),0);Oh(a,Fh.pino[0],Y[0],Y[1]-.2,Y[2],9.6+1.8*Ii(N+C),1.15,Ii(N*3)*6,[64+12*Ii(N),98+10*Ii(N+9),52],[112,92,76])}for(let[C,B,I,F,V]of p.palme)for(let X=C,N=0;X<B;X+=V,N++)if(y(X)){let Y=m(X,I*(v(X)+F),0);Oh(a,Fh.palma[0],Y[0],Y[1]-.1,Y[2],8.5+3*Ii(N+C),1,Ii(N*3)*6,[92,136,60],[128,106,82])}{let[C,B]=p.muro,I=Math.round((B-C)/6),F=[214,208,196];for(let V=0;V<I;V++){let X=C+(B-C)*V/I,N=C+(B-C)*(V+1)/I;if(!y(X))continue;let Y=dt=>3.8-ie(s,dt,x).y,et=dt=>v(dt)+1.6,nt=S(X,-1),rt=(dt,pt,Ct)=>m(dt,et(dt)+pt,Ct);if(Et(a,rt(X,0,-.5),rt(N,0,-.5),rt(N,0,Y(N)),rt(X,0,Y(X)),nt,F,13,[0,0,1.5,0,1.5,1,0,1]),Et(a,rt(X,-.12,Y(X)),rt(N,-.12,Y(N)),rt(N,-.12,Y(N)+.9),rt(X,-.12,Y(X)+.9),nt,[232,228,219]),Et(a,rt(X,-.12,Y(X)+.9),rt(N,-.12,Y(N)+.9),rt(N,.2,Y(N)+.9),rt(X,.2,Y(X)+.9),[0,1,0],[240,237,230]),Et(a,rt(X,.2,Y(X)),rt(N,.2,Y(N)),rt(N,15,Y(N)),rt(X,15,Y(X)),[0,1,0],[130,132,137],13,[0,0,1,0,1,2,0,2]),V%4===1){let dt=an(Ne.pannello((V>>2)%4));Et(l,rt(X,-.05,1.5),rt(N,-.05,1.5),rt(N,-.05,3.1),rt(X,-.05,3.1),nt,ri,1,dt)}}}Lp(u,p,t,e,m,v,S),Np(h,p,t,e,m,v,S),y(3294)&&Bp(h,m,v,-1,3286,3303);let $=p.luoghi,q=C=>y(this.vicino(C).s);if(q($.casino[0])&&Dp(h,p,M),q($.vasca[0])&&Up(h,p,M),y(1404)&&Vh(h,$.viadotto.map(C=>M(...C,17.2)),9.5,()=>6-o.y,[.8,.78,.74],!1),y(211)){Vh(h,$.devote.map((F,V)=>M(...F,27+V*.7)),10,()=>8.5-o.y,[.8,.74,.63]);let C=M(...$.cappella,13),B=m(211,0,0),I=Math.hypot(B[0]-C[0],B[2]-C[2]);Fp(h,C,[(B[0]-C[0])/I,0,(B[2]-C[2])/I])}for(let[C,B]of $.statue.entries())if(q(B)){let I=this.vicino(B);Op(h,M(...B,I.y),Math.atan2(I.tx,I.tz)+(C?.6:0))}let K=new $e;K.position.set(o.x,o.y,o.z);let lt=(C,B,I)=>{let F=C.done();if(!F)return;let V=new ve;V.setAttribute("position",new Ot(F.P,3)),V.setAttribute("normal",new Ot(F.N,4,!0)),V.setAttribute("aCol",new Ot(F.C,4,!0)),V.setAttribute("aUv",new Ot(F.U,2)),V.setIndex(new Ot(F.I,1));let X=new oe(V,B);X.renderOrder=I,K.add(X)};lt(a,this.w.matObj,2),lt(c,this.w.matFolla,1),l.p.length&&K.add(l.mesh(this.w.light,this.tex,{lit:.62,side:di})),h.p.length&&K.add(h.mesh(this.w.light,this.tex2,{lit:.8,side:di})),u.p.length&&K.add(u.mesh(this.w.light,this.tex2,{lit:0,side:he})),f.p.length&&K.add(f.mesh(this.w.light,this.tex,{decal:!0,side:he})),d.p.length&&K.add(d.mesh(this.filo)),this.w.scene.add(K),K.updateMatrixWorld(!0);for(let C of[K,...K.children])C.matrixAutoUpdate=!1;return K}vicino([t,e]){let i=this.route,s=i.frame.x(t),r=i.frame.z(e),o=1e18,a=0;for(let c=0;c<i.n-1;c++){let l=(i.X[c]-s)**2+(i.Z[c]-r)**2;l<o&&(o=l,a=c)}return ie(i,a*i.ds,{})}passerella(t,e,i,s,r){let o=[.72,.7,.66],a=-s(e)-7,c=s(e)+9,l=r(e,1),h=[l[2],0,-l[0]],u=(f,d,p)=>i(e+d,f,p);for(let[f,d]of[[-1.5,h.map(p=>-p)],[1.5,h]])Et(t,u(a,f,5.1),u(c,f,5.1),u(c,f,6.7),u(a,f,6.7),d,o);Et(t,u(a,-1.5,5.1),u(c,-1.5,5.1),u(c,1.5,5.1),u(a,1.5,5.1),[0,-1,0],o.map(f=>f*.6)),Et(t,u(a,-1.5,6.7),u(c,-1.5,6.7),u(c,1.5,6.7),u(a,1.5,6.7),[0,1,0],o);for(let f of[-s(e)-1.6,s(e)+1.3])for(let[d,p]of[[-.8,h.map(x=>-x)],[.8,h]])Et(t,u(f,d,-.6),u(f+.5,d,-.6),u(f+.5,d,5.1),u(f,d,5.1),p,o);for(let[f,d]of[[-s(e)-1.6,l.map(p=>-p)],[-s(e)-1.1,l],[s(e)+1.3,l.map(p=>-p)],[s(e)+1.8,l]])Et(t,u(f,-.8,-.6),u(f,.8,-.6),u(f,.8,5.1),u(f,-.8,5.1),d,o.map(p=>p*.9))}ponte(t,e,i,s){let r=ie(this.route,e),o=r.width/2+1.1,a=[-r.tz,0,r.tx],c=[-r.tx,0,-r.tz],l=(u,f,d=0)=>[r.x-i.x+a[0]*u+c[0]*d,r.y-i.y+f,r.z-i.z+a[2]*u+c[2]*d],h=[.3,.32,.35];t.quad(l(-o,5,.22),l(o,5,.22),l(o,6.35,.22),l(-o,6.35,.22),c,ri,1,s),t.quad(l(o,5,-.22),l(-o,5,-.22),l(-o,6.35,-.22),l(o,6.35,-.22),c.map(u=>-u),ri,1,s),t.quad(l(-o,5,-.22),l(o,5,-.22),l(o,5,.22),l(-o,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=l(u*o,0);for(let[d,p,x,g,m]of[[[-.16,.16],[.16,.16],0,0,c],[[.16,-.16],[-.16,-.16],0,0,c.map(v=>-v)],[[.16,.16],[.16,-.16],0,0,a],[[-.16,-.16],[-.16,.16],0,0,a.map(v=>-v)]]){let v=(S,y)=>l(u*o+S[0],y,S[1]);t.quad(v(d,-.4),v(p,-.4),v(p,6.35),v(d,6.35),m,h)}}}gradinata(t,e,i,s,r,o,a,c,l,h,u){let p=s.length-1,x=v=>a+v*.44,g=(v,S,y)=>{let[,E]=s[v],M=r[v];return[E[0]+M[0]*S*.84,E[1]+y,E[2]+M[2]*S*.84]},m=x(o)+1.1;for(let v=0;v<p;v++){if(!l(s[v][0]))continue;let S=Math.hypot(s[v+1][1][0]-s[v][1][0],s[v+1][1][2]-s[v][1][2]),y=r[v],E=y.map(w=>-w),M=Nl([E[0]*.44,.84,E[2]*.44]),_=(w,D,O,P)=>[g(v,w,D),g(v+1,w,D),g(v+1,O,P),g(v,O,P)],A=o>16?o-5:o,L=w=>w/8;de(t,..._(0,x(0),A,x(A)),[0,1,0],[74,132,255],Gp,[0,0,S/8,0,S/8,L(A),0,L(A)],M),A<o&&de(t,..._(A,x(A),o,x(o)),[0,1,0],[58,66,190],Gp,[0,L(A),S/8,L(A),S/8,L(o),0,L(o)],M),de(t,..._(o,-2.4,o,m),y,v%2?[66,80,110]:[58,70,98]);{let w=g(v,o,0),D=[s[v+1][1][0]-s[v][1][0],0,s[v+1][1][2]-s[v][1][2]].map(z=>z/S),O=(z,H,J)=>[w[0]+D[0]*z+y[0]*H,w[1]+J,w[2]+D[2]*z+y[2]*H],P=[168,176,188];for(let z of[0,S/2])Et(t,O(z,.08,-2.4),O(z+.09,.08,-2.4),O(z+.09,.08,m),O(z,.08,m),y,P);for(let z=.6;z<m;z+=2.1)Et(t,O(0,.08,z),O(S,.08,z),O(S,.08,z+.07),O(0,.08,z+.07),y,P)}v%3===1&&Et(i,g(v,o+.16,2),g(v+1,o+.16,2),g(v+1,o+.16,3.75),g(v,o+.16,3.75),y,ri,1,an(Ne.pannello(Math.floor(v/3)%4))),de(t,..._(o,x(o),o,m),E,[150,158,172]),de(t,..._(0,-.6,0,a),E,[66,80,110]);for(let[w,D,O]of[[v===0,0,-1],[v===p-1,p,1]])if(w){let P=s[0][1],z=s[p][1],H=[(z[0]-P[0])*O,0,(z[2]-P[2])*O];for(let J=0;J<4;J++){let G=o*J/4,$=o*(J+1)/4,q=F=>a+(m-a)*F/o,K=[g(D,G,-.6),g(D,$,-.6),g(D,$,q($)),g(D,G,q(G))],lt=Ci(ye.tela),C=u.p.length/3,B=F=>lt[1]+(lt[3]-lt[1])*Math.min(1,(F+.6)/m);u.quad(...O<0==H[0]*r[D][2]-H[2]*r[D][0]>0?K:[K[1],K[0],K[3],K[2]],Nl(H),ri,1,lt);let I=u.u;for(let F=0;F<4;F++){let V=u.p.slice((C+F)*3,(C+F)*3+3);I[(C+F)*2+1]=B(V[1]-s[D][1][1])}u.i.push(C,C+2,C+1,C,C+3,C+2)}}{let w=an(Ne.pannello(Math.floor((v+h)/3)%4));for(let D of[0,1]){let O=H=>s[v][1].map((J,G)=>J+(s[v+1][1][G]-J)*H+E[G]*.05),P=O(D/2+.005),z=O((D+1)/2-.005);Et(i,[P[0],P[1]+a-.98,P[2]],[z[0],z[1]+a-.98,z[2]],[z[0],z[1]+a-.04,z[2]],[P[0],P[1]+a-.04,P[2]],E,ri,1,w)}}for(let w=0;w<o;w++){let D=x(w+.4),O=[g(v,w+.4,D-.03),g(v+1,w+.4,D-.03),g(v+1,w+.4,D+1.22),g(v,w+.4,D+1.22)],P=Ii(v*7+w*13+h);if(w===8&&o>12||(v+h)%7===6&&w>8)continue;let z=Math.floor(P*20)/20,H=z+S/10,J=Math.floor(Ii(v*3+w*5+h)*8),G=J/8+.002,$=(J+1)/8-.002,q=255*(c?.86:1-.1*w/o)*(.9+.1*P);de(e,...O,E,[q,q,q],Math.round(254*((h+v*6)/330%1)),[z,$,H,$,H,G,z,G],Nl([E[0],.55,E[2]]))}if(c){let w=m+2.6,D=[250,250,249];if(de(t,..._(1,w+.7,o+.6,w),[0,1,0],D),de(t,..._(1,w+.45,o+.6,w-.25),[0,-1,0],[196,200,206]),de(t,..._(1,w+.45,1,w+.7),E,D),v%2===0)for(let O of[o*.45,o]){let P=g(v,O,0);t.box(P[0],P[1]+x(O),P[2],y[0],y[2],.09,.09,w+.35-x(O),[150,156,164])}}else if(v%3===0){let w=g(v,o,0),D=an(v%2?Ne.scacchi:Ne.rosso),O=[r[v][2],0,-r[v][0]],P=(z,H)=>[w[0]+O[0]*z,w[1]+H,w[2]+O[2]*z];i.box(w[0]-.03,w[1]+m-.4,w[2]-.03,w[0]+.03,w[1]+m+2.6,w[2]+.03,[.7,.72,.75]);for(let z=0;z<4;z++){let H=z/4,J=(z+1)/4,G=q=>D[0]+(D[2]-D[0])*q,$=6.1+.2*z;i.quad(P(H*1.7,m+1.3),P(J*1.7,m+1.3),P(J*1.7,m+2.55),P(H*1.7,m+2.55),y,ri,$,[G(H),D[1],G(J),D[3]]),i.quad(P(J*1.7,m+1.3),P(H*1.7,m+1.3),P(H*1.7,m+2.55),P(J*1.7,m+2.55),E,ri,$,[G(J),D[1],G(H),D[3]])}}}}barchino(t,e,i,s,r){let o=[-i[2],0,i[0]],a=.95+s*.085,c=(u,f,d)=>[e[0]+i[0]*u*s+o[0]*f*a,e[1]+d,e[2]+i[2]*u*s+o[2]*f*a],l=[[0,.9,1],[.6,1,1.15],[1,.05,1.6]],h=[[250,251,252],[246,246,244],[52,76,122],[250,250,250]][r%4];for(let u=0;u<2;u++){let[f,d,p]=l[u],[x,g,m]=l[u+1];for(let v of[-1,1])de(t,c(f,v*d*.8,-.2),c(x,v*g*.8,-.2),c(x,v*g,m),c(f,v*d,p),o.map(S=>S*v),h);de(t,c(f,-d,p),c(x,-g,m),c(x,g,m),c(f,d,p),[0,1,0],[226,214,192])}de(t,c(0,-.9,-.2),c(0,.9,-.2),c(0,.9,1),c(0,-.9,1),i.map(u=>-u),h);for(let u of[-1,1])de(t,c(.28,u*.62,1.05),c(.66,u*.55,1.1),c(.58,u*.5,2.1),c(.28,u*.56,2.1),o.map(f=>f*u),[70,88,104]);de(t,c(.66,-.55,1.1),c(.66,.55,1.1),c(.58,.5,2.1),c(.58,-.5,2.1),i,[70,88,104]),de(t,c(.24,-.62,2.12),c(.6,-.55,2.12),c(.6,.55,2.12),c(.24,.62,2.12),[0,1,0],[250,250,250])}barca(t,e,i,s,r,o,a){let c=[-i[2],0,i[0]],l=(g,m,v)=>[e[0]+i[0]*g*s+c[0]*m*r,e[1]+a+v,e[2]+i[2]*g*s+c[2]*m*r],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][o%5],f=[252,252,252],d=[74,98,122];for(let g=0;g+1<h.length;g++){let[m,v,S]=h[g],[y,E,M]=h[g+1];for(let _ of[-1,1])de(t,l(m,_*v*.86,-.3),l(y,_*E*.86,-.3),l(y,_*E,M),l(m,_*v,S),c.map(A=>A*_),u);de(t,l(m,-v,S),l(y,-E,M),l(y,E,M),l(m,v,S),[0,1,0],[214,190,156])}de(t,l(0,-.8,-.3),l(0,.8,-.3),l(0,.94,1.7),l(0,-.94,1.7),i.map(g=>-g),u);let p=1.9,x=s>34?3:2;for(let g=0;g<x;g++){let m=.14+g*.07,v=.68-g*.13,S=.82-g*.15,y=g===2?1.7:2.25,E=.05,M=(_,A,L,w,D=0)=>{for(let O of[-1,1])de(t,l(m-D,O*L,_),l(v+D,O*L,_),l(v-E+D,O*L,A),l(m-D,O*L,A),c.map(P=>P*O),w);de(t,l(v+D,-L,_),l(v+D,L,_),l(v-E+D,L,A),l(v-E+D,-L,A),i,w)};M(p,p+y,S,f),M(p+y*.42,p+y*.76,S+.012,d,.002),de(t,l(m,-S,p),l(m,S,p),l(m,S,p+y),l(m,-S,p+y),i.map(_=>-_),f),de(t,l(m-.002,-S*.8,p+.1),l(m-.002,S*.8,p+.1),l(m-.002,S*.8,p+y*.8),l(m-.002,-S*.8,p+y*.8),i.map(_=>-_),d),de(t,l(m-.05,-S-.06,p+y),l(v,-S-.06,p+y),l(v,S+.06,p+y),l(m-.05,S+.06,p+y),[0,1,0],f),p+=y}for(let g of[-1,1])t.box(...l(.34,g*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...l(.34,0,p+1.3),i[0],i[2],r*.36,.36,.16,[236,239,242]),t.box(...l(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...l(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=ie(t,e),s=i.width/2+1.2,r=new fe,o=[.16,.17,.2],a=an(Ne.arco),c=new fe;for(let l of[-1,1])r.box(l*s-.22,-.8,-.22,l*s+.22,6.9,.22,o);r.box(-s-.22,5.6,-.3,s+.22,6.95,.3,o),r.quad([-s,5.68,.31],[s,5.68,.31],[s,6.87,.31],[-s,6.87,.31],[0,0,1],ri,1,a),r.quad([s,5.68,-.31],[-s,5.68,-.31],[-s,6.87,-.31],[s,6.87,-.31],[0,0,-1],ri,1,a);for(let l=0;l<5;l++){let h=(l-2)*.95;r.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[r,[.26,.05,.05],.168],[c,[1,.12,.08],.176]]){let g=(m,v)=>[h+Math.cos(m/10*2*Math.PI)*v,u+Math.sin(m/10*2*Math.PI)*v,p];for(let m=0;m<10;m+=2)f.quad([h,u,p],g(m,.22),g(m+1,.22),g(m+2,.22),[0,0,1],d)}}this.portale=Ti(r.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=Ti(c.mesh(this.w.light,this.tex,{lit:0}),i);for(let l of[this.portale,this.luci])this.w.scene.add(l),l.updateMatrixWorld(!0),l.matrixAutoUpdate=!1}schermone(){let t=this.route,e=ie(t,214),i=new fe,s=4.2,r=s*1.17,o=3.4;this.tela=Ce(384,224,()=>{},4),i.quad([-s,o,.02],[s,o,.02],[s,o+r,.02],[-s,o+r,.02],[0,0,1],ri,1),i.box(-s-.25,o-.25,-.6,s+.25,o+r+.25,0,[.14,.15,.17]);for(let c of[-2.6,2.6])i.box(c-.14,-.6,-.45,c+.14,o,-.17,[.5,.52,.55]);let a=this.video=Ti(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+6.4);a.rotation.y-=.16,this.w.scene.add(a),a.updateMatrixWorld(!0),a.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,s=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*s*s-i.z)*.05,this.ola!==null){let f=(e-this.ola)/7e3;f>1?(this.ola=null,i.y=0):(i.x=f%1,i.y=.62*Math.min(1,f*6,(1-f)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let r=t.p,o=Math.min(.1,Math.max(0,(e-this.prima)/1e3)),a=this.C;this.prima=e;let c=this.auto.aggiorna(o,t.state==="corsa",t.S,t.bike.v,e),l=this.auto.arrivo;t.onSuono?.(c,t.bike.v),t.blu=l<6;let h=l<9,u=this.gente;this.bandiere.visible=h,u.inizia(),this.persone.forEach((f,d)=>u.uno(f.x,f.y,f.z,f.dir,0,0,f.posto&&h?.4+.06*Math.sin(e/170+d):0,f.divisa,f.seme)),u.fine();{let f=this.eli,d=f.corpo.position,p=e/1e3,x=.55*Math.sin(p/19)-.12,g=Math.cos(x),m=Math.sin(x),v=225+25*Math.sin(p/11),S=this.volo?1-Math.exp(-o/3):1;this.volo=!0,d.x+=(r.x+(r.tx*g-r.tz*m)*v-d.x)*S,d.y+=(r.y+60+4*Math.sin(p/7)-d.y)*S,d.z+=(r.z+(r.tz*g+r.tx*m)*v-d.z)*S,f.corpo.rotation.set(.09,Math.atan2(r.x-d.x,r.z-d.z)+1.2,.05*Math.sin(p/3)),f.pale.rotation.y=p*27%6.283}if(e-this.quando>990){this.quando=e;for(let f of this.tratti)f.visible=Math.hypot(f.position.x-r.x,f.position.z-r.z)<560;t.pubblico=[...a.tribune,a.box,[150,250],[2680,2740]].some(f=>r.s>f[0]-30&&r.s<f[1]+30),Math.hypot(this.video.position.x-r.x,this.video.position.z-r.z)<320&&eo.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video,this.bandiere,this.eli.pale,this.eli.corpo])this.w.scene.remove(e),t(e);this.auto.dispose(),this.gente.dispose(),this.filo.uniforms.uMap.value.dispose(),this.filo.dispose(),this.tex.dispose(),this.tex2.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var Hp=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],Vp=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],Wp=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function F_(n,t){let e=new $e,i={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"},s=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],r=new ir,o={x:0,y:0,z:0};return r.quad(...s,0,1,0,1),e.add(new On(n.shared,i).group,...Gd(n.light),new to(n).mesh),(t.zone.length||t.circuito)&&e.add(new zn(n,1,Il,o).gruppo),t.E&&e.add(new jr(n,"",!0).gruppo),t.zone.length&&e.add(new Qs(n,o,[[0,0,0]],"#ffffff").mesh),t.circuito&&e.add(new er(n,t,1).gruppo,r.mesh(Pl(n.light))),e}var qp=n=>!!n.closed&&(n.length<2500||!!n.circuito),qh=class{constructor(t){Object.assign(this,t),this.look=gl(this.look,this.athlete);let e=this.athlete;this.bike=new ql({kg:e.kg,cda:Wl(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=qp(this.route),this.state="carico",this.manual=null,this.hrp=new _u,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=du(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?pu(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&gu(this.plan),this.rec=new xu({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.corto&&this.primato||0,this.measured=0,this.camPos=new Z,this.camLook=new Z}locate(t,e){let i=this.route.length,s,r=1;if(this.route.closed)s=(t%i+i)%i;else{let o=(t%(2*i)+2*i)%(2*i);o<=i?s=o:(s=2*i-o,r=-1)}return ie(this.route,s,e),e.s=s,e.dir=r,r<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,s=this.route.length,r=i.s+i.dir*t;if(this.route.closed)ie(this.route,r,e);else{let o=Math.max(0,Math.min(s,r));ie(this.route,o,e);let a=r-o;e.x+=e.tx*a,e.z+=e.tz*a}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new On(e.shared,this.look),i.add(this.me.group),this.others=[];let s=this.route.length;for(let l=0;l<(this.opts.compagni|0);l++)this.others.push(this.mate(l,Math.min(s*.4,14+l*30+Math.random()*18)*(this.route.closed&&l%3===2?-.5:1)));this.props=[];let r=l=>(i.add(l),this.props.push(l),l);this.route.circuito||r(Mh(e.light,this.route,Math.min(14,s*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||r(Mh(e.light,this.route,s-3,"ARRIVO",this.route.name)),this.festa=new to(e),this.opts.tifo!==!1&&this.tifa(!0),this.arene=Mp(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(this.gp=new Dl(e,this.route,this.athlete.nome,this.opts.monoposto!==!1)),this.locate(0,this.p={});let o=this.p,a=performance.now(),c=0;for(;;){e.stream(o.x,o.z,o.tx,o.tz),e.integrate(4);let l=[...e.cells.keys()].length;c=Math.max(c,l+(e.missing||0));let h=c>0&&l>=Math.min(c,26)&&(e.orizzonte||performance.now()-a>8e3);if(t?.(Math.min(1,l/Math.min(c||1,26)*.92+(e.orizzonte?.08:0))),h||performance.now()-a>45e3&&l>6)break;if(performance.now()-a>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}if(this.route.roma)for(let[l,h,u]of uu)e.names.push({name:u,from:Vl(this.route,l),to:Vl(this.route,h)});for(let l of this.route.zone)e.names.push({name:l.name,from:l.a+4,to:l.b-4});if(this.route.circuito){let l=this.route.ds;for(let[h,u]of ao[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/l),to:Math.round((h+f*.7)/l),curva:!0})}}e.names.sort((l,h)=>l.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}mate(t,e){let i=58+Math.random()*24,s=Vp[t%Vp.length],r=Hp[(t*5+Math.floor(Math.random()*3))%Hp.length],o=this.athlete.ftp/this.athlete.kg,a=Math.max(1.3,o*(.55+.38*Math.random())),c=()=>Math.random(),l={pelle:Wp[Math.floor(c()*Wp.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(c()*4)],maglia:s[0],maglia2:s[1],motivo:s[2],pantaloni:"#15171a",casco:c()<.5?"#f2f2f0":s[0],scarpe:"#f4f4f2",calze:c()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(c()*5)],cerchi:"#26282c",corporatura:c()*.7,altezza:c(),numero:String(11+t*7),nome:r.toUpperCase()},h=new On(this.world.shared,l),u=Sh(r,`${a.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new ql({kg:i,cda:Wl(168,i)});return f.v=0,{r:h,b:f,S:e,name:r,wkg:a,base:a,lane:1+t%3*.45,lat:1.2,cad:82+c()*12,label:u,k:c()*9}}effort(t){let e=this.sensors,i=performance.now(),s=e.read("hr"),r=e.read("power"),o=e.read("speed"),a=e.read("cadence");this.hr=s?s.v:null;let c=0;if(s&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,s.v)),this.manual!==null?(c=this.manual,this.kind="manuale"):r?(c=r.v,this.kind="misurata"):o?(c=o.v>.4?($l[this.cfg().rullo]||$l.kurt).f(o.v):0,this.kind="dalla velocit\xE0"):s?(c=this.hrp.value(this.athlete,t,a?a.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=c,this.watts+=(c-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),c===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!s){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*c/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=a?a.v:null;let l=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=a?a.v:l&&this.tc?this.tc:l;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;vn.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let s=this.route,r=this.locate(this.S,this.p),o=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let a=0;for(let f of this.others)a=Math.max(a,Yl(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(a-this.draft)*Math.min(1,e*2);let c=Xl(s,r.s,o.v,r.dir);if(!s.closed){let f=r.dir>0?s.length-r.s:r.s;c=Math.min(c,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let l=o.v;o.step(e,this.watts,{grade:r.grade,rho:vu(r.y),type:r.type,draft:this.draft,vmax:c}),this.S+=(l+o.v)/2*e,this.gradeNow=r.grade,this.braking=o.v>c+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);this.festa.aggiorna(t);let h=o.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,o.v*1.5),{}),d=r.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let x=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(x?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&mu(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,s=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let o=s?s.i:-1;this.plan&&(o!==this.seg?(this.seg=o,this.onEvent("blocco",s),s||this.festeggia()):s&&s.left<=4&&s.left>=2&&s.next&&this.onEvent("conto",s.left-1),this.wt++),this.tc=s?.cad||0,this.richiamo(s),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:s&&s.watts!==null?s.watts*this.bias:NaN,tc:s?.cad??NaN,seg:s?s.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||(this.onEvent("arrivo",this.t),this.festeggia()));let a=this.route.length;if(this.corto&&this.S>=(this.giro+1)*a){let c=this.t-1+((this.giro+1)*a-this.prima)/Math.max(1e-6,this.S-this.prima),l=c-this.tGiro,h=!this.tBest||l<this.tBest,u=!!this.record&&l<this.record,f=this.record||this.tBest;this.giro++,this.tGiro=c;for(let d of this.arene)d.parti();h&&(this.tBest=l),(!this.record||u)&&(this.record=l),(u||h&&this.giro>1)&&this.festeggia(),this.onEvent("giro",{n:this.giro,t:l,meglio:h&&this.giro>1,record:u,dal:f?l-f:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}festeggia(){let t=this.along(20,{}),e=this.look;this.festa.lancia(t.x,t.y,t.z,[e.maglia,e.maglia2,"#ffd21a"],this.last)}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),s=t.S-this.S;t.k+=e*.12;let r=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,o=t.base*t.b.kg*Math.max(.05,r),a=Yl(-s-1.6,0),c=Xl(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(o=0,t.b.v=0),t.b.step(e,o,{grade:i.grade,rho:1.18,type:i.type,draft:a,vmax:c}),t.S+=t.b.v*e,Math.abs(s)>420){let p=s>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let l=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let x=p.S-t.S;x>0&&x<5&&Math.abs(p.lat-t.lat)<.8&&(l=p.lat-1.05)}t.lat+=(Math.max(-.4,l)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(s)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,o<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(s)<45&&s>-3,t.r.shadow.visible=Math.abs(s)<60,t.r.lontano(Math.abs(s)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,s=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let r=Math.min(1.35,s-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(r=f.lat-1)}this.lat+=(r-this.lat)*Math.min(1,t*(this.turn?1.5:1));let o=e.x-e.tz*this.lat,a=e.z+e.tx*this.lat,c=e.tx,l=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[c,l]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;this.me.pose(t,i.v,this.cad,u),this.me.place(o,e.y,a,c,l,e.grade,this.lean),this.pos={x:o,y:e.y,z:a,tx:c,tz:l}}camera(t,e=!1){let i=this.p,s=this.world.camera,r=this.lat,o=this.cp||=new Z,a=this.cq||=new Z,c=this.cA||={},l=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let m=Math.exp(-t*.55);this.orbit.a*=m,this.orbit.h*=m}let f=!!this.turn,d=(m,v,S,y)=>{this.along(m,c),y.set(c.x-c.tz*v,c.y+S,c.z+c.tx*v)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let m=this.orbit.a,v=2+this.orbit.h*5,S=5.4+this.orbit.h*5,y=Math.cos(m),E=Math.sin(m),M=l.tx*y-l.tz*E,_=l.tz*y+l.tx*E;o.set(l.x-M*S,l.y+v,l.z-_*S),a.set(l.x+M*2,l.y+1.1,l.z+_*2),u=8}else this.cam===0?(d(-5.3,r,2.15,o),d(11,r,1.15,a)):this.cam===1?(d(-12,r*.4,6.2,o),d(15,r*.6,.2,a)):this.cam===2?(o.set(l.x-l.tx*.3,l.y+1.43,l.z-l.tz*.3),d(12,r,.55,a),h=68,u=14):this.cam===3?(o.set(l.x-l.tz*3.6+l.tx*.7,l.y+1.5,l.z+l.tx*3.6+l.tz*.7),a.set(l.x+l.tx*.5,l.y+.92,l.z+l.tz*.5),u=12,(i.width||6)<5.4&&o.lerp(a,.18)):(d(4.6,r-.5,1.55,o),a.set(l.x,l.y+1,l.z),u=9);let p=e?1:1-Math.exp(-t*u),x=this.camPos.distanceToSquared(o)>900;if(x?(this.camPos.copy(o),this.camLook.copy(a)):(this.camPos.lerp(o,p),this.camLook.lerp(a,p)),!e&&t&&!x){let m=this.bike.v*t*(1-p);this.camPos.x+=l.tx*m,this.camPos.z+=l.tz*m,this.camLook.x+=l.tx*m,this.camLook.z+=l.tz*m}s.position.copy(this.camPos),s.lookAt(this.camLook);let g=h+Math.min(9,this.bike.v*.45)+(s.aspect<1?14:0);Math.abs(s.fov-g)>.05&&(s.fov+=(g-s.fov)*Math.min(1,t*2+(e?1:0)),s.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.gente?.dispose(),this.tifo=t?new Ml(this.world,this.route,this.athlete.nome):null,this.gente=t&&this.route.E?new jr(this.world,this.athlete.nome):null,t&&this.p&&(this.tifo.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p))}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p,Math.abs(this.orbit.a)>.6||this.cam===4?70:14);let t=this.route.length,e=this.world.scene,i=this.p.s,s=Math.floor(this.S/40)*this.p.dir;if(s!==this.sceneAt){this.sceneAt=s;for(let r=1;r*1e3<t-80;r++){let o=Math.abs(r*1e3-i),a=this.signs.get(r);if(o<330&&!a){let c=ie(this.route,r*1e3).y,l=Math.max(0,Math.min(t,r*1e3+this.p.dir*1e3)),h=(ie(this.route,l).y-c)/Math.max(1,Math.abs(l-r*1e3)),u=kd(this.world.light,this.route,r*1e3,this.p.dir>0?r:Math.round(t/1e3-r),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(r,u)}else a&&(o>420||a.dir!==this.p.dir)&&(e.remove(a),yh(a),this.signs.delete(r))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let s of this.names){if(s.from>t+4*e)break;t>=s.from-6*e&&t<=s.to+10*e&&(this.lastStreet=s)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),yh(e));this.tifo?.dispose(),this.gente?.dispose(),this.festa?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var Zp={};e0(Zp,{hide:()=>G_,init:()=>z_,render:()=>$p,show:()=>k_});var O_={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},Xp=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],B_=(n,t)=>[`<rect width="50" height="50" fill="${n}"/>`,`<rect width="50" height="50" fill="${n}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${n}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${n}"/><rect width="50" height="20" fill="${t}"/>`],Xh,De=null,Ul=0,Fl=!1,Ol=()=>gl(ln.get("look"),ln.get("atleta"));function z_(n){Xh=n}function Yp(){let n=ln.get("look"),t=ln.get("atleta"),e=Mn("#garage");e.innerHTML="";let i=l=>{ln.patch("look",l),De?.r.setLook(Ol()),Yp()},s=(l,h)=>{let u=yi(`<div class="tinta"><span>${l}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},r=yi(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${oo(t.nome)}" aria-label="Nome" autocomplete="off">`);r.onchange=()=>{ln.patch("atleta",{nome:r.value.trim(),anonimo:!r.value.trim()}),i({})},s("Nome",[r]).querySelector("div").append(yi(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let o=yi(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${oo(n.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);o.onchange=()=>{let l=o.value.trim();i({nome:l.toUpperCase()===(t.nome||"").toUpperCase()?null:l})},s("Nome sulla maglia",[o]);let a=yi(`<input type="text" maxlength="3" inputmode="numeric" value="${oo(n.numero)}" aria-label="Numero" style="width:96px">`);a.onchange=()=>i({numero:a.value.replace(/\D/g,"")}),s("Numero",[a]);let c=yi('<div class="motivi"></div>');B_(n.maglia,n.maglia2).forEach((l,h)=>{let u=yi(`<button type="button" aria-label="${Xp[h]}" title="${Xp[h]}" aria-pressed="${n.motivo===h}"><svg viewBox="0 0 50 50">${l}</svg></button>`);u.onclick=()=>i({motivo:h}),c.append(u)}),s("Disegno maglia",[c]);for(let[l,[h,u,f]]of Object.entries(O_)){let d=yi('<div class="campioni"></div>');for(let p of u){let x=yi(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${n[l]===p}"></button>`);x.onclick=()=>i({[l]:p}),d.append(x)}if(f){let p=yi(`<input type="color" value="${n[l]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[l]:p.value}),d.append(p)}s(h,[d])}for(let[l,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=yi(`<input type="range" min="0" max="1" step="0.05" value="${n[l]}" aria-label="${h}">`);u.oninput=()=>{ln.patch("look",{[l]:+u.value}),De?.r.setLook(Ol())},s(h,[u])}}function k_(){Yp();let n=Xh.world();if(Fl=!0,Mn("#menu").classList.add("vetro"),Mn("#gl").classList.remove("spento"),!De){let i=new Rn,s=new On(n.shared,Ol());i.add(s.group);let r={uA:{value:new Z(.8,.83,.85)},uB:{value:new Z(.62,.66,.69)}},o=new oe(new wr(40,48).rotateX(-Math.PI/2),new re({glslVersion:_e,uniforms:r,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(o),De={s:i,r:s,cam:new Ye(34,1,.1,80),a:.75,h:.32,va:.25};let a=Mn("#vetrina"),c=null;a.onpointerdown=l=>{c=[l.clientX,l.clientY],a.setPointerCapture(l.pointerId),De.va=0},a.onpointermove=l=>{c&&(De.a-=(l.clientX-c[0])*.009,De.h=Math.max(.05,Math.min(1.2,De.h+(l.clientY-c[1])*.005)),c=[l.clientX,l.clientY])},a.onpointerup=a.onpointercancel=()=>{c=null}}De.r.setLook(Ol()),De.light=n.lightName,n.setLight("giorno");let t=performance.now(),e=i=>{if(!Fl||(Ul=requestAnimationFrame(e),i-t<30))return;let s=Math.min(.05,(i-t)/1e3);t=i,$p(n,s)};cancelAnimationFrame(Ul),Ul=requestAnimationFrame(e)}function $p(n,t){let e=n.renderer,i=Mn("#vetrina").getBoundingClientRect(),s=innerHeight;De.a+=De.va*t,De.r.pose(t,7,74),De.r.place(0,0,0,0,-1,0,0);let r=4.5,o=De.cam;o.aspect=i.width/i.height,o.fov=o.aspect<.9?46:34,o.position.set(Math.sin(De.a)*r*Math.cos(De.h),.85+Math.sin(De.h)*r,Math.cos(De.a)*r*Math.cos(De.h)),o.lookAt(0,.84,0),o.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,s-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(De.s,o),e.setViewport(0,0,innerWidth,innerHeight)}function G_(){Fl&&(Fl=!1,cancelAnimationFrame(Ul),Mn("#menu").classList.remove("vetro"),Mn("#gl").classList.add("spento"),Xh.world().setLight(ln.get("corsa").luce))}export{qh as Ride,Ph as World,Zp as ciclista,qp as corto,m_ as preparaTifo,F_ as provini};
