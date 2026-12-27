import{A as Zh,B as Il,D as Jh,F as ta,I as Pl,J as Kh,K as Qs,N as ie,O as jh,R as Qh,S as tu,T as eu,b as Dp,ca as iu,e as Wh,g as qh,h as Xh,i as tn,ia as nu,ja as Ll,k as Cl,ka as Nl,l as Yh,la as Dl,ma as Ul,na as su,oa as Fl,s as Qr,t as mn,v as xi,y as js,z as $h}from"./chunk-XL2IMG3Y.js";var Lu=0,dc=1,Nu=2;var Er=1,Du=2,Ps=3,Mi=0,We=1,le=2,Yn=0,Ls=1,pc=2,mc=3,gc=4,Uu=5;var $n=100,Fu=101,Ou=102,Bu=103,zu=104,ku=200,Gu=201,Hu=202,Vu=203,xc=204,vc=205,Wu=206,qu=207,Xu=208,Yu=209,$u=210,Zu=211,Ju=212,Ku=213,ju=214,Pa=0,La=1,Na=2,Ss=3,Da=4,Ua=5,Fa=6,Oa=7,_c=0,Qu=1,tf=2,$i=0,yc=1,Mc=2,Sc=3,bc=4,Ec=5,Ac=6,Tc=7;var wc=300,hn=301,Rn=302,Ar=303,Tr=304,yn=1e3,_i=1001,Ba=1002,Me=1003,co=1004;var Rc=1005;var ze=1006,ef=1007;var Zi=1008;var ci=1009,Cc=1010,Ic=1011,Ns=1012,ho=1013,Fi=1014,Si=1015,Oi=1016,uo=1017,fo=1018,Zn=1020,Pc=35902,Lc=35899,Nc=1021,Dc=1022,hi=1023,Vi=1026,Ji=1027,Uc=1028,po=1029,Cn=1030,mo=1031;var go=1033,wr=33776,Rr=33777,Cr=33778,Ir=33779,xo=35840,vo=35841,_o=35842,yo=35843,Mo=36196,So=37492,bo=37496,Eo=37488,Ao=37489,Pr=37490,To=37491,wo=37808,Ro=37809,Co=37810,Io=37811,Po=37812,Lo=37813,No=37814,Do=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Go=36492,Ho=36494,Vo=36495,Wo=36283,qo=36284,Lr=36285,Xo=36286;var or=2300,za=2301,Ca=2302,oc=2303,lc=2400,cc=2401,hc=2402;var nf=3200;var Fc=0,sf=1,ui="",ai="srgb",Vn="srgb-linear",lr="linear",ae="srgb";var Ia=7680;var Nr=7682;var Dr=514;var rf=519,af=512,of=513,lf=514,Oc=515,cf=516,hf=517,Bc=518,zc=519,kc=35044,Ur=35048;var de="300 es",yi=2e3,cr=2001;function Up(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Op(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uf(){let n=hr("canvas");return n.style.display="block",n}var ru={},bs=null;function ur(...n){let t="THREE."+n.shift();bs?bs("log",t,...n):console.log(t,...n)}function ff(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=ff(n);let t="THREE."+n.shift();if(bs)bs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ut(...n){n=ff(n);let t="THREE."+n.shift();if(bs)bs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in ru||(ru[t]=!0,zt(...n))}function df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pf={[Pa]:Pa,[Na]:Fa,[Da]:Da,[Ss]:Ua,[La]:La,[Fa]:Na,[Oa]:Oa,[Ua]:Ss},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,ka=180/Math.PI;function Jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function Bp(n,t){return(n%t+t)%t}function Bl(n,t,e){return(1-e)*n+e*t}function Yo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $o(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function gf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=$o(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new W,au=new qi,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],E=s[4],b=s[7],T=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*m+o*E+c*M,r[6]=a*g+o*b+c*v,r[1]=l*x+h*_+u*T,r[4]=l*m+h*E+u*M,r[7]=l*g+h*b+u*v,r[2]=f*x+d*_+p*T,r[5]=f*m+d*E+p*M,r[8]=f*g+d*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kl=new Ht,ou=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var Zt=zp();function on(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ss,Ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ss===void 0&&(ss=hr("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(on(e[i]/255)*255):e[i]=on(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ga.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Gp=0,Hl=new W,ke=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=ze,a=Zi,o=hi,c=ci,l=n.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Jn(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=wc;ke.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,b=(d+1)/2,T=(g+1)/2,M=(h+f)/4,v=(u+x)/4,A=(p+m)/4;return E>b&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=M/i,r=v/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=A/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wn=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Vp)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),gn.crossVectors(i,si),gn.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),gn.crossVectors(i,si)),gn.normalize(),ea.crossVectors(si,gn),s[0]=gn.x,s[4]=ea.x,s[8]=si.x,s[1]=gn.y,s[5]=ea.y,s[9]=si.y,s[2]=gn.z,s[6]=ea.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],E=i[7],b=i[11],T=i[15],M=s[0],v=s[4],A=s[8],O=s[12],I=s[1],k=s[5],P=s[9],w=s[13],C=s[2],N=s[6],D=s[10],B=s[14],F=s[3],U=s[7],G=s[11],q=s[15];return r[0]=a*M+o*I+c*C+l*F,r[4]=a*v+o*k+c*N+l*U,r[8]=a*A+o*P+c*D+l*G,r[12]=a*O+o*w+c*B+l*q,r[1]=h*M+u*I+f*C+d*F,r[5]=h*v+u*k+f*N+d*U,r[9]=h*A+u*P+f*D+d*G,r[13]=h*O+u*w+f*B+d*q,r[2]=p*M+x*I+m*C+g*F,r[6]=p*v+x*k+m*N+g*U,r[10]=p*A+x*P+m*D+g*G,r[14]=p*O+x*w+m*B+g*q,r[3]=_*M+E*I+b*C+T*F,r[7]=_*v+E*k+b*N+T*U,r[11]=_*A+E*P+b*D+T*G,r[15]=_*O+E*w+b*B+T*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*d-l*f,E=o*d-l*u,b=o*f-c*u,T=a*d-l*h,M=a*f-c*h,v=a*u-o*h;return e*(x*_-m*E+g*b)-i*(p*_-m*T+g*M)+s*(p*E-x*T+g*v)-r*(p*b-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,E=e*c-s*a,b=e*l-r*a,T=i*c-s*o,M=i*l-r*o,v=s*l-r*c,A=h*x-u*p,O=h*m-f*p,I=h*g-d*p,k=u*m-f*x,P=u*g-d*x,w=f*g-d*m,C=_*w-E*P+b*k+T*I-M*O+v*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(o*w-c*P+l*k)*N,t[1]=(s*P-i*w-r*k)*N,t[2]=(x*v-m*M+g*T)*N,t[3]=(f*M-u*v-d*T)*N,t[4]=(c*I-a*w-l*O)*N,t[5]=(e*w-s*I+r*O)*N,t[6]=(m*b-p*v-g*E)*N,t[7]=(h*v-f*b+d*E)*N,t[8]=(a*P-o*I+l*A)*N,t[9]=(i*I-e*P-r*A)*N,t[10]=(p*M-x*b+g*_)*N,t[11]=(u*b-h*M-d*_)*N,t[12]=(o*O-a*k-c*A)*N,t[13]=(e*k-i*O+s*A)*N,t[14]=(x*E-p*T-m*_)*N,t[15]=(h*T-u*E+f*_)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=c*l,E=c*h,b=c*u,T=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*T,s[1]=(d+b)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+E)*v,s[9]=(m-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),c=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let l=1/a,h=1/o,u=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=yi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===yi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===cr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===yi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===cr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rs=new W,Ii=new ye,Hp=new W(0,0,0),Vp=new W(1,1,1),gn=new W,ea=new W,si=new W,cu=new ye,hu=new qi,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,uu=new W,as=new qi,en=new ye,ia=new W,tr=new W,qp=new W,Xp=new qi,fu=new W(1,0,0),du=new W(0,1,0),pu=new W(0,0,1),mu={type:"added"},Yp={type:"removed"},os={type:"childadded",child:null},Vl={type:"childremoved",child:null},Wl=!0,ql=!0,Ui=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Mn,i=new qi,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Ht}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Wl,this.matrixWorldAutoUpdate=ql,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ia.copy(t):ia.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(tr,ia,this.up):en.lookAt(ia,tr,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),as.setFromRotationMatrix(en),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),os.child=t,this.dispatchEvent(os),os.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql=t}};Ui.DEFAULT_UP=new W(0,1,0);var Ve=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=Bp(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=xf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return Zt.workingToColorSpace(Ze.copy(this),t),Math.round(Kt(Ze.r*255,0,255))*65536+Math.round(Kt(Ze.g*255,0,255))*256+Math.round(Kt(Ze.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ai){Zt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,s=Ze.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Bn),Pi.s===0&&(Pi.h=Bn.h),Bn.s===0&&(Bn.h=Pi.h);let i=Bl(Pi.h,Bn.h,e),s=Bl(Pi.s,Bn.s,e),r=Bl(Pi.l,Bn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Qt;Qt.NAMES=xf;var Sn=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new W,nn=new W,Yl=new W,sn=new W,ls=new W,cs=new W,gu=new W,$l=new W,Zl=new W,Jl=new W,Kl=new oe,jl=new oe,Ql=new oe,Ts=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),nn.subVectors(i,e),Yl.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(nn),c=Li.dot(Yl),l=nn.dot(nn),h=nn.dot(Yl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,sn.x),c.addScaledVector(a,sn.y),c.addScaledVector(o,sn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,i),Ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),nn.subVectors(t,e),Li.cross(nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Li.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,i),cs.subVectors(r,i),$l.subVectors(t,i);let c=ls.dot($l),l=cs.dot($l);if(c<=0&&l<=0)return e.copy(i);Zl.subVectors(t,s);let h=ls.dot(Zl),u=cs.dot(Zl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ls,a);Jl.subVectors(t,r);let d=ls.dot(Jl),p=cs.dot(Jl);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(cs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return gu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(gu,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),sa.subVectors(this.max,er),hs.subVectors(t.a,er),us.subVectors(t.b,er),fs.subVectors(t.c,er),!tc(Zp,hs,us,fs,sa)))return!1;xn.subVectors(us,hs),vn.subVectors(fs,us),zn.subVectors(hs,fs);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-zn.z,zn.y,xn.z,0,-xn.x,vn.z,0,-vn.x,zn.z,0,-zn.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-zn.y,zn.x,0];return tc(e,hs,us,fs,sa)?(ra.crossVectors(xn,vn),e=[ra.x,ra.y,ra.z],tc(e,hs,us,fs,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new W,new W,new W,new W,new W,new W,new W,new W],Ni=new W,na=new bn,hs=new W,us=new W,fs=new W,xn=new W,vn=new W,zn=new W,er=new W,sa=new W,ra=new W,kn=new W,Zp=[1,0,0,0,1,0,0,0,1];function tc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){kn.fromArray(n,r);let o=s.x*Math.abs(kn.x)+s.y*Math.abs(kn.y)+s.z*Math.abs(kn.z),c=t.dot(kn),l=e.dot(kn),h=i.dot(kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Re=new W,aa=new kt,Jp=0,Dt=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?$o(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}};var dr=class extends Dt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pr=class extends Dt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Dt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kp=new bn,ir=new W,ec=new W,Xi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(ec)),this.expandByPoint(ir.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,vi=new ye,ic=new Ui,ds=new W,ri=new bn,nr=new bn,ki=new W,oa=new W,la=new W,fe=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,ri.min),la.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(ri.min,nr.min),la.addVectors(ri.max,nr.max),ri.expandByPoint(oa),ri.expandByPoint(la)):(ri.expandByPoint(nr.min),ri.expandByPoint(nr.max))}ri.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ki.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(t,l),ki.add(ds)),s=Math.max(s,i.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Dt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new W,c[O]=new W;let h=new W,u=new W,f=new W,d=new kt,p=new kt,x=new kt,m=new W,g=new W;function _(O,I,k){l[O]=l[I]=l[k]=1,h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,I),f.fromBufferAttribute(i,k),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,k),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),o[O].add(m),o[I].add(m),o[k].add(m),c[O].add(g),c[I].add(g),c[k].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,I=E.length;O<I;++O){let k=E[O],P=k.start,w=k.count;for(let C=P,N=Math.min(t.count,P+w);C<N;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new W,T=new W,M=new W,v=new W;function A(O){M.fromBufferAttribute(s,O),v.copy(M);let I=o[O];b.copy(I),b.sub(M.multiplyScalar(M.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,I);let P=T.dot(c[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,P)}for(let O=0,I=i.count;O<I;++O)l[O]&&A(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Dt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function xu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var je=new W,mr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?$o(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Dt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.data.array)}},nc=new W,Qp=new W,t0=new Ht,Di=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nc.subVectors(i,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||t0.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,En=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ls,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends En{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ps,sr=new W,ms=new W,gs=new W,xs=new kt,rr=new kt,vf=new ye,ca=new W,ar=new W,ha=new W,vu=new kt,sc=new kt,_u=new kt,gr=class extends Ui{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new mr(i,3,0,!1)),ps.setAttribute("uv",new mr(i,2,3,!1))}this.geometry=ps,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ua(ca.set(-.5,-.5,0),gs,a,ms,s,r),ua(ar.set(.5,-.5,0),gs,a,ms,s,r),ua(ha.set(.5,.5,0),gs,a,ms,s,r),vu.set(0,0),sc.set(1,0),_u.set(1,1);let o=t.ray.intersectTriangle(ca,ar,ha,!1,sr);if(o===null&&(ua(ar.set(-.5,.5,0),gs,a,ms,s,r),sc.set(0,1),o=t.ray.intersectTriangle(ca,ha,ar,!1,sr),o===null))return;let c=t.ray.origin.distanceTo(sr);c<t.near||c>t.far||e.push({distance:c,point:sr.clone(),uv:Ts.getInterpolation(sr,ca,ar,ha,vu,sc,_u,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ua(n,t,e,i,s,r){xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(rr.x=r*xs.x-s*xs.y,rr.y=s*xs.x+r*xs.y):rr.copy(xs),n.copy(t),n.x+=rr.x,n.y+=rr.y,n.applyMatrix4(vf)}var an=new W,rc=new W,fa=new W,da=new W,qa=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),da.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),c=-da.dot(fa),l=da.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rc).addScaledVector(fa,f),d}intersectSphere(t,e){if(t.radius<0)return null;an.subVectors(t.center,this.origin);let i=an.dot(this.direction),s=an.dot(an)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,E=i.z-a.z,b=Math.abs(c),T=Math.abs(l),M=Math.abs(h),v,A,O,I,k,P,w,C,N,D,B,F;if(b>=T&&b>=M?(O=c,P=u,N=p,F=g,c>=0?(v=l,A=h,I=f,k=d,w=x,C=m,D=_,B=E):(v=h,A=l,I=d,k=f,w=m,C=x,D=E,B=_)):T>=M?(O=l,P=f,N=x,F=_,l>=0?(v=h,A=c,I=d,k=u,w=m,C=p,D=E,B=g):(v=c,A=h,I=u,k=d,w=p,C=m,D=g,B=E)):(O=h,P=d,N=m,F=E,h>=0?(v=c,A=l,I=u,k=f,w=p,C=x,D=g,B=_):(v=l,A=c,I=f,k=u,w=x,C=p,D=_,B=g)),O===0)return null;let U=v/O,G=A/O,q=1/O,Z=I-U*P,at=k-G*P,V=w-U*N,et=C-G*N,st=D-U*F,$=B-G*F,j=st*et-$*V,Q=Z*$-at*st,mt=V*at-et*Z;if(s){if(j<0||Q<0||mt<0)return null}else if((j<0||Q<0||mt<0)&&(j>0||Q>0||mt>0))return null;let ht=j+Q+mt;if(ht===0)return null;let ft=q*(j*P+Q*N+mt*F);return(ht>0?ft<0:ft>0)?null:this.at(ft/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xa=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new ye,Gn=new qa,pa=new Xi,Mu=new W,ma=new W,ga=new W,xa=new W,Su=new W,bu=new W,Eu=new W,va=new kt,_a=new kt,ya=new kt,ac=new oe,Ma=new oe,Au=new W,Sa=new W,ne=class extends Ui{constructor(t=new fe,e=new Xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ma.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ac.fromBufferAttribute(a[l],e),o?Ma.addScaledVector(ac,u):Ma.addScaledVector(ac.sub(i),u))}i.add(Ma)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(pa.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(pa,Mu)===null||Gn.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(yu),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,T=E;b<T;b+=3){let M=o.getX(b),v=o.getX(b+1),A=o.getX(b+2);s=ba(this,g,t,i,l,h,u,M,v,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=ba(this,a,t,i,l,h,u,_,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),E=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,T=E;b<T;b+=3){let M=b,v=b+1,A=b+2;s=ba(this,g,t,i,l,h,u,M,v,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,E=m+1,b=m+2;s=ba(this,a,t,i,l,h,u,_,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i0(n,t,e,i,s,r,a,o){let c;if(t.side===We?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;Sa.copy(o),Sa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Sa);return l<e.near||l>e.far?null:{distance:l,point:Sa.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,ma),n.getVertexAttribute("position",c,ga),n.getVertexAttribute("position",l,xa);let h=i0(n,t,e,i,ma,ga,xa,Au);if(h){let u=new W;Ts.getBarycoord(Au,ma,ga,xa,u),s&&(n.getVertexAttribute("uv",o,va),n.getVertexAttribute("uv",c,_a),n.getVertexAttribute("uv",l,ya),h.uv=new kt().addScaledVector(va,u.x).addScaledVector(_a,u.y).addScaledVector(ya,u.z)),r&&(n.getVertexAttribute("uv1",o,va),n.getVertexAttribute("uv1",c,_a),n.getVertexAttribute("uv1",l,ya),h.uv1=new kt().addScaledVector(va,u.x).addScaledVector(_a,u.y).addScaledVector(ya,u.z)),a&&(n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",c,bu),n.getVertexAttribute("normal",l,Eu),h.normal=new W().addScaledVector(Su,u.x).addScaledVector(bu,u.y).addScaledVector(Eu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new W,materialIndex:0};Ts.getNormal(ma,ga,xa,f.normal),h.face=f,h.barycoord=u}return h}var Rs=class extends ke{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Me,h=Me,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends Dt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hn=new Xi,n0=new kt(.5,.5),Ea=new W,qn=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],E=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,d-h,g-p,T-_).normalize(),s[1].setComponents(l+a,d+h,g+p,T+_).normalize(),s[2].setComponents(l+o,d+u,g+x,T+E).normalize(),s[3].setComponents(l-o,d-u,g-x,T-E).normalize(),i)s[4].setComponents(c,f,m,b).normalize(),s[5].setComponents(l-c,d-f,g-m,T-b).normalize();else if(s[4].setComponents(l-c,d-f,g-m,T-b).normalize(),e===yi)s[5].setComponents(l+c,d+f,g+m,T+b).normalize();else if(e===cr)s[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);let e=n0.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new ye,Ya=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qn),i[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xr=class extends ke{constructor(t=[],e=hn,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xn=class extends ke{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ln=class extends ke{constructor(t,e,i=Fi,s,r,a,o=Me,c=Me,l,h=Vi,u=1){if(h!==Vi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ln{constructor(t,e=Fi,i=hn,s,r,a=Me,o=Me,c,l=Vi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(x,m,g,_,E,b,T,M,v,A,O){let I=b/v,k=T/A,P=b/2,w=T/2,C=M/2,N=v+1,D=A+1,B=0,F=0,U=new W;for(let G=0;G<D;G++){let q=G*k-w;for(let Z=0;Z<N;Z++){let at=Z*I-P;U[x]=at*_,U[m]=q*E,U[g]=C,l.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=M>0?1:-1,h.push(U.x,U.y,U.z),u.push(Z/v),u.push(1-G/A),B+=1}}for(let G=0;G<A;G++)for(let q=0;q<v;q++){let Z=f+q+N*G,at=f+q+N*(G+1),V=f+(q+1)+N*(G+1),et=f+(q+1)+N*G;c.push(Z,at,et),c.push(at,V,et),F+=6}o.addGroup(d,F,O),d+=F,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class n extends fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new W,h=new kt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Mr=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let E=0;E<l;E++){let b=E*u-r;p.push(b,-_,0),x.push(0,0,1),m.push(E/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let E=_+l*g,b=_+l*(g+1),T=_+1+l*(g+1),M=_+1+l*g;d.push(E,b,M),d.push(b,T,M)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Kn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wu(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=Kn(n[e]);for(let s in i)t[s]=i[s]}return t}function wu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function s0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var _f={clone:Kn,merge:Je},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ee=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=s0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Za=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Aa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var An=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends An{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=t,o=2*e-i;break;case hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cc:a=t,c=2*i-e;break;case hc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*x+.5*p,b=d*m-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+_*a[l+T]+E*a[c+T]+b*a[u+T];return r}},ja=class extends An{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Qa=class extends An{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},to=class extends An{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,_=u[g],E=u[g+1],b=t*f+p*2,T=h[b],M=h[b+1],v=l0(i,e,_,T,s);r[p]=yf(v,x,E,M,m)}return r}};function yf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function o0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function l0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=yf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=o0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Aa(t.settings)&&(i.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new to(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Aa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Aa(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ut("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Op(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=za;var Tn=class extends li{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=or;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};eo.prototype.ValueTypeName="color";var io=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};io.prototype.ValueTypeName="number";var no=class extends An{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)qi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sr=class extends li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends li{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=or;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new ro,ao=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new W,wa=new qi,Gi=new W,br=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,wa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ta,wa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,Gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_n=new W,Iu=new kt,Pu=new kt,He=class extends br{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ol*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends br{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var cn=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _s=-90,ys=1,Is=class extends Ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(_s,ys,t,e);s.layers=this.layers,this.add(s);let r=new He(_s,ys,t,e);r.layers=this.layers,this.add(r);let a=new He(_s,ys,t,e);a.layers=this.layers,this.add(a);let o=new He(_s,ys,t,e);o.layers=this.layers,this.add(o);let c=new He(_s,ys,t,e);c.layers=this.layers,this.add(c);let l=new He(_s,ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},lo=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",c0=new RegExp("["+Hc+"]","g"),Vc="[^"+Hc+"]",h0="[^"+Hc.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",Vc),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],uc=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=m0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(i)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=uc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Wc(n,t,e,i){let s=x0(i);switch(e){case Nc:return n*t;case Uc:return n*t/s.components*s.byteLength;case po:return n*t/s.components*s.byteLength;case Cn:return n*t*2/s.components*s.byteLength;case mo:return n*t*2/s.components*s.byteLength;case Dc:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case go:return n*t*4/s.components*s.byteLength;case wr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(n,16)*Math.max(t,8)/4;case xo:case _o:return Math.max(n,8)*Math.max(t,8)/2;case Mo:case So:case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case Pr:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Go:case Ho:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wo:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lr:case Xo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(n){switch(n){case ci:case Cc:return{byteLength:1,components:1};case Ns:case Ic:case Oi:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case Fi:case ho:case Si:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _0(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ANISOTROPY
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform float backgroundBlurriness;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:E0,alphatest_pars_fragment:A0,aomap_fragment:T0,aomap_pars_fragment:w0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:N0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:G0,color_vertex:H0,common:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:q0,displacementmap_vertex:X0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:im,fog_pars_vertex:nm,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:om,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:_m,lights_fragment_end:ym,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Tm,map_pars_fragment:wm,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Nm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:km,normal_vertex:Gm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Xm,opaque_fragment:Ym,packing:$m,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ig,shadowmap_vertex:ng,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:og,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:fg,transmission_fragment:dg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:xg,worldpos_vertex:vg,background_vert:_g,background_frag:yg,backgroundCube_vert:Mg,backgroundCube_frag:Sg,cube_vert:bg,cube_frag:Eg,depth_vert:Ag,depth_frag:Tg,distance_vert:wg,distance_frag:Rg,equirect_vert:Cg,equirect_frag:Ig,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Ng,meshbasic_frag:Dg,meshlambert_vert:Ug,meshlambert_frag:Fg,meshmatcap_vert:Og,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:kg,meshphong_vert:Gg,meshphong_frag:Hg,meshphysical_vert:Vg,meshphysical_frag:Wg,meshtoon_vert:qg,meshtoon_frag:Xg,points_vert:Yg,points_frag:$g,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:jg},Br=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new ee({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Yn});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=ze),new Is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ko=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Is(1,10,null),this._boxMesh=new ne(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hn||t.mapping===Rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(n,t,e){return new Br(n,{minFilter:Zi,generateMipmaps:t,type:Oi,colorSpace:Vn,depthBuffer:e})}function Us(n,t,e){return new ee({name:n,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:We,blending:Yn,depthTest:!1,depthWrite:!1})}function Sf(n){return Us(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(n){return Us(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qg=256,Ef=256,tx=512,Yc=class{constructor(t){this._cubeMapGenerator=new Ko(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),Qg),o=Math.min(2*a,Ef),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jo(a,!1,!1),i.texture.minFilter=ze);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ex());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hn||t.mapping===Rn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yo(s),Ef),tx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ex(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ji={basic:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Je([bt.points,bt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Je([bt.common,bt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Je([bt.sprite,bt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Je([bt.common,bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Je([bt.lights,bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ji.physical={uniforms:Je([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Zo={r:0,b:0,g:0},ix=new ye,Wf=new Ht;Wf.set(-1,0,0,0,1,0,0,0,1);function nx(n,t,e,i,s,r){let a=new Qt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===hn||v===Rn||v===Ar||v===Tr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let A=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==A){let O=M.image;if(!(O&&(M.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new Yc(n)),v.renderTarget=p.fromTexture(M,A,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=A}return v.renderTarget.texture}function g(T){let M=!1,v=x(T);v===null?E(a,o):v&&v.isColor&&(E(v,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,M){let v=x(M);v&&v.isCubeTexture?(l===void 0&&(l=new ne(new Cs(1,1,1),new ee({name:"BackgroundCubeMaterial",uniforms:Kn(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wf),l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ne(new Mr(2,2),new ee({name:"BackgroundMaterial",uniforms:Kn(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,M){T.getRGB(Zo,Gc(n)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:_,dispose:b}}function sx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(k,P,w,C,N){let D=!1,B=u(k,C,w,P);r!==B&&(r=B,l(r.object)),D=d(k,C,w,N),D&&p(k,C,w,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(k,P,w,C),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,P,w,C){let N=C.wireframe===!0,D=i[P.id];D===void 0&&(D={},i[P.id]=D);let B=k.isInstancedMesh===!0?k.id:0,F=D[B];F===void 0&&(F={},D[B]=F);let U=F[w.id];U===void 0&&(U={},F[w.id]=U);let G=U[N];return G===void 0&&(G=f(c()),U[N]=G),G}function f(k){let P=[],w=[],C=[];for(let N=0;N<e;N++)P[N]=0,w[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:w,attributeDivisors:C,object:k,attributes:{},index:null}}function d(k,P,w,C){let N=r.attributes,D=P.attributes,B=0,F=w.getAttributes();for(let U in F)if(F[U].location>=0){let q=N[U],Z=D[U];if(Z===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function p(k,P,w,C){let N={},D=P.attributes,B=0,F=w.getAttributes();for(let U in F)if(F[U].location>=0){let q=D[U];q===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),N[U]=Z,B++}r.attributes=N,r.attributesNum=B,r.index=C}function x(){let k=r.newAttributes;for(let P=0,w=k.length;P<w;P++)k[P]=0}function m(k){g(k,0)}function g(k,P){let w=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;w[k]=1,C[k]===0&&(n.enableVertexAttribArray(k),C[k]=1),N[k]!==P&&(n.vertexAttribDivisor(k,P),N[k]=P)}function _(){let k=r.newAttributes,P=r.enabledAttributes;for(let w=0,C=P.length;w<C;w++)P[w]!==k[w]&&(n.disableVertexAttribArray(w),P[w]=0)}function E(k,P,w,C,N,D,B){B===!0?n.vertexAttribIPointer(k,P,w,N,D):n.vertexAttribPointer(k,P,w,C,N,D)}function b(k,P,w,C){x();let N=C.attributes,D=w.getAttributes(),B=P.defaultAttributeValues;for(let F in D){let U=D[F];if(U.location>=0){let G=N[F];if(G===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(G=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(G=k.instanceColor)),G!==void 0){let q=G.normalized,Z=G.itemSize,at=t.get(G);if(at===void 0)continue;let V=at.buffer,et=at.type,st=at.bytesPerElement,$=et===n.INT||et===n.UNSIGNED_INT||G.gpuType===ho;if(G.isInterleavedBufferAttribute){let j=G.data,Q=j.isInterleavedBuffer===!0?j.stride:j.itemSize,mt=G.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ht=0;ht<U.locationSize;ht++)g(U.location+ht,j.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<U.locationSize;ht++)m(U.location+ht);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ht=0;ht<U.locationSize;ht++)E(U.location+ht,Z/U.locationSize,et,q,Q*st,(mt+Z/U.locationSize*ht)*st,$)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)g(U.location+j,G.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<U.locationSize;j++)m(U.location+j);n.bindBuffer(n.ARRAY_BUFFER,V);for(let j=0;j<U.locationSize;j++)E(U.location+j,Z/U.locationSize,et,q,Z*st,Z/U.locationSize*j*st,$)}}else if(B!==void 0){let q=B[F];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(U.location,q);break;case 3:n.vertexAttrib3fv(U.location,q);break;case 4:n.vertexAttrib4fv(U.location,q);break;default:n.vertexAttrib1fv(U.location,q)}}}}_()}function T(){O();for(let k in i){let P=i[k];for(let w in P){let C=P[w];for(let N in C){let D=C[N];for(let B in D)h(D[B].object),delete D[B];delete C[N]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let P=i[k.id];for(let w in P){let C=P[w];for(let N in C){let D=C[N];for(let B in D)h(D[B].object),delete D[B];delete C[N]}}delete i[k.id]}function v(k){for(let P in i){let w=i[P];for(let C in w){let N=w[C];if(N[k.id]===void 0)continue;let D=N[k.id];for(let B in D)h(D[B].object),delete D[B];delete N[k.id]}}}function A(k){for(let P in i){let w=i[P],C=k.isInstancedMesh===!0?k.id:0,N=w[C];if(N!==void 0){for(let D in N){let B=N[D];for(let F in B)h(B[F].object),delete B[F];delete N[D]}delete w[C],Object.keys(w).length===0&&delete i[P]}}}function O(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function rx(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ax(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==hi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ci&&v!==Si&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:M}}function ox(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Di,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,E=_*4,b=g.clippingState||null;c.value=b,b=h(p,f,E,d);for(let T=0;T!==E;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,b=d;E!==x;++E,b+=4)a.copy(u[E]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Af=256,lx=3,cx=20,qf=256,Xf=16,hx=3,ux=new W,fx=new Qt,Qo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ux}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(fx));let m=new Is(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,Yo(t))}_fromTexture(t,e){t.mapping===hn||t.mapping===Rn?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jo(t,!1,!1),i=Math.log2(t)-lx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=px());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-hx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function dx(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function px(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function mx(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cx}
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
	`)}function gx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ar||d===Tr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Br(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ar||d===Tr,x=d===hn||d===Rn;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Qo(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Qo(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ar?f.mapping=hn:d===Tr&&(f.mapping=Rn),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function xx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function vx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,E=m.count>=65535?pr:dr,b=new E(Math.ceil(_/3)*6,1),T=b.array;if(x!==null){let v=x.array;g=x.version;for(let A=0,O=0;A<_;A+=3){let I=v[A+0],k=v[A+1],P=v[A+2];T[O++]=I,T[O++]=k,T[O++]=k,T[O++]=P,T[O++]=P,T[O++]=I}}else{g=m.version;for(let v=0,A=0;v<_;v+=3){let O=v+0,I=v+1,k=v+2;T[A++]=O,T[A++]=I,T[A++]=I,T[A++]=k,T[A++]=k,T[A++]=O}}b.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,b)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function _x(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function yx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mx(n,t,e){let i=new WeakMap,s=new oe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let O=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let b=o.attributes.position.count*E,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*T*4*u),v=new Wn(M,b,T,u);v.type=Si,v.needsUpdate=!0;let A=E*4;for(let I=0;I<u;I++){let k=m[I],P=g[I],w=_[I],C=b*T*4*I;for(let N=0;N<k.count;N++){let D=N*A;d===!0&&(s.fromBufferAttribute(k,N),M[C+D+0]=s.x,M[C+D+1]=s.y,M[C+D+2]=s.z,M[C+D+3]=0),p===!0&&(s.fromBufferAttribute(P,N),M[C+D+4]=s.x,M[C+D+5]=s.y,M[C+D+6]=s.z,M[C+D+7]=0),x===!0&&(s.fromBufferAttribute(w,N),M[C+D+8]=s.x,M[C+D+9]=s.y,M[C+D+10]=s.z,M[C+D+11]=w.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new kt(b,T)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Sx(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bx={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function Ex(n,t,e,i,s,r){let a=new oi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new fe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(h,u),d=new oo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,E=[],b=!1,T=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let A=0;A<E.length;A++){let O=E[A];O.setSize&&O.setSize(M,v)}},this.setEffects=function(M){E=M,b=E.length>0&&E[0].isRenderPass===!0;let v=a.width,A=a.height;E.length>0&&o===null&&(o=new oi(v,A,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),c=new oi(v,A,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&E.some(I=>I.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&l===null&&(l=new ln(v,A),r===!0&&(l.format=Ji,l.type=Zn)),a.dispose(),a.depthTexture=O?l:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let I=0;I<E.length;I++){let k=E[I];k.setSize&&k.setSize(v,A),O&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(M,v){if(m||M.toneMapping===$i&&E.length===0)return!1;if(_=v,v!==null){let A=v.width,O=v.height;(a.width!==A||a.height!==O)&&this.setSize(A,O)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=$i,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),A=(v-T)/1e3;T=v;let O=a,I=o;for(let k=0;k<E.length;k++){let P=E[k];P.enabled!==!1&&(P.render(M,I,O,A),P.needsSwap!==!1&&(O=I,I=I===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},Zt.getTransfer(p)===ae&&(u.defines.SRGB_TRANSFER="");let k=bx[x];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=O.texture,M.setRenderTarget(_),M.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Yf=new ke,$f=new ln(1,1),Zf=new vr(1),Jf=new Wn,Kf=new Va,jf=new xr,Tf=[],wf=[],Rf=new Float32Array(16),Cf=new Float32Array(9),If=new Float32Array(4);function Fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function el(n,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),Fe(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Cf.set(i),n.uniformMatrix3fv(this.addr,!1,Cf),Fe(e,i)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Rf.set(i),n.uniformMatrix4fv(this.addr,!1,Rf),Fe(e,i)}}function Lx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function Fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function il(n){return n.version===0&&(n.compareFunction=zc,n.needsUpdate=!0),n}function kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=il($f):r=Yf,e.setTexture2D(t||r,s)}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kf,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=il(Zf):r=jf,e.setTextureCube(t||r,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function Wx(n){switch(n){case 5126:return Ax;case 35664:return Tx;case 35665:return wx;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Nx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function qx(n,t){n.uniform1fv(this.addr,t)}function Xx(n,t){let e=Fs(t,this.size,2);n.uniform2fv(this.addr,e)}function Yx(n,t){let e=Fs(t,this.size,3);n.uniform3fv(this.addr,e)}function $x(n,t){let e=Fs(t,this.size,4);n.uniform4fv(this.addr,e)}function Zx(n,t){let e=Fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jx(n,t){let e=Fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kx(n,t){let e=Fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jx(n,t){n.uniform1iv(this.addr,t)}function Qx(n,t){n.uniform2iv(this.addr,t)}function tv(n,t){n.uniform3iv(this.addr,t)}function ev(n,t){n.uniform4iv(this.addr,t)}function iv(n,t){n.uniform1uiv(this.addr,t)}function nv(n,t){n.uniform2uiv(this.addr,t)}function sv(n,t){n.uniform3uiv(this.addr,t)}function rv(n,t){n.uniform4uiv(this.addr,t)}function av(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=il($f):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ov(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function lv(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=il(Zf):a=jf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cv(n,t,e){let i=this.cache,s=t.length,r=el(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function hv(n){switch(n){case 5126:return qx;case 35664:return Xx;case 35665:return Yx;case 35666:return $x;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return iv;case 36294:return nv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wx(e.type)}},Zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Pf(n,t){n.seq.push(t),n.map[t.id]=t}function uv(n,t,e){let i=n.name,s=i.length;for(qc.lastIndex=0;;){let r=qc.exec(i),a=qc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pf(e,l===void 0?new $c(o,n,t):new Zc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Jc(o),Pf(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);uv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Lf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fv=37297,dv=0;function pv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Nf=new Ht;function mv(n){Zt._getMatrix(Nf,Zt.workingColorSpace,n);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case lr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pv(n.getShaderSource(t),o)}else return r}function gv(n,t){let e=mv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[bc]:"ACESFilmic",[Ac]:"AgX",[Tc]:"Neutral",[Ec]:"Custom"};function vv(n,t){let e=xv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new W;function _v(){Zt.getLuminanceCoefficients(Jo);let n=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Or(n){return n!==""}function Uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(n){return n.replace(bv,Ev)}function Ev(n,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(Av,Tv)}function Tv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var wv={[Er]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Rv(n){return wv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[Rn]:"ENVMAP_MODE_REFRACTION"};function Iv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pv={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function Lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[n.combine]||"ENVMAP_BLENDING_NONE"}function Nv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Rv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(e),u=Lv(e),f=yv(e),d=Mv(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Or).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Or).join(`
`),m.length>0&&(m+=`
`)):(x=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Xt.tonemapping_pars_fragment:"",e.toneMapping!==$i?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),_v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=Kc(a),a=Uf(a,e),a=Ff(a,e),o=Kc(o),o=Uf(o,e),o=Ff(o,e),a=Of(a),o=Of(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===de?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===de?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,E=g+m+o,b=Lf(s,s.VERTEX_SHADER,_),T=Lf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,b),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(b)||"",w=s.getShaderInfoLog(T)||"",C=k.trim(),N=P.trim(),D=w.trim(),B=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,T);else{let U=Df(s,b,"vertex"),G=Df(s,T,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+U+`
`+G)}else C!==""?zt("WebGLProgram: Program Info Log:",C):(N===""||D==="")&&(F=!1);F&&(I.diagnostics={runnable:B,programLog:C,vertexShader:{log:N,prefix:x},fragmentShader:{log:D,prefix:m}})}s.deleteShader(b),s.deleteShader(T),v=new Ds(s,p),A=Sv(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,fv)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var Dv=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};function Uv(n){return n===Cn||n===Pr||n===Lr}function Fv(n,t,e,i,s,r){let a=new fr,o=new jc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,A,O,I,k,P){let w=I.fog,C=k.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||N,D),F=f[v.type],U=i.precision;v.precision!==null&&(U=i.getMaxPrecision(v.precision),U!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=G!==void 0?G.length:0,Z=0;C.morphAttributes.position!==void 0&&(Z=1),C.morphAttributes.normal!==void 0&&(Z=2),C.morphAttributes.color!==void 0&&(Z=3);let at,V,et,st;if(F){let St=ji[F];at=St.vertexShader,V=St.fragmentShader}else{at=v.vertexShader,V=v.fragmentShader;let St=o.getVertexShaderStage(v),qt=o.getFragmentShaderStage(v);o.update(v,St,qt),et=St.id,st=qt.id}let $=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Q=k.isInstancedMesh===!0,mt=k.isBatchedMesh===!0,ht=!!v.map,ft=!!v.matcap,Et=!!B,At=Et&&B.isPMREMTexture===!0,Nt=!!v.aoMap,Gt=!!v.lightMap,se=!!v.bumpMap&&v.wireframe===!1,Yt=!!v.normalMap,Se=!!v.displacementMap,_e=!!v.emissiveMap,ni=!!v.metalnessMap,pi=!!v.roughnessMap,mi=v.anisotropy>0,H=v.clearcoat>0,gi=v.diffuseRoughness>0,xe=v.dispersion>0,ve=v.retroreflectivity>0,gt=v.iridescence>0,Ne=v.sheen>0,Ft=v.transmission>0,Vt=mi&&!!v.anisotropyMap,R=H&&!!v.clearcoatMap,y=H&&!!v.clearcoatNormalMap,X=H&&!!v.clearcoatRoughnessMap,ot=gi&&!!v.diffuseRoughnessMap,rt=gt&&!!v.iridescenceMap,dt=gt&&!!v.iridescenceThicknessMap,xt=Ne&&!!v.sheenColorMap,it=Ne&&!!v.sheenRoughnessMap,nt=!!v.specularMap,pt=!!v.specularColorMap,wt=!!v.specularIntensityMap,L=Ft&&!!v.transmissionMap,tt=Ft&&!!v.thicknessMap,lt=!!v.gradientMap,ut=!!v.alphaMap,yt=v.alphaTest>0,Mt=!!v.alphaHash,Ot=!!v.extensions,ct=$i;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Wt=At?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Pt={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:V,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:mt,batchingColor:mt&&k._colorsTexture!==null,instancing:Q,instancingColor:Q&&k.instanceColor!==null,instancingMorph:Q&&k.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ht,matcap:ft,envMap:Et,envMapMode:Et&&B.mapping,envMapPMREM:At,envMapMaxLod:At?Wt.length-1:null,envMapSize:At?Wt[0].width:null,aoMap:Nt,lightMap:Gt,bumpMap:se,normalMap:Yt,displacementMap:Se,emissiveMap:_e,normalMapObjectSpace:Yt&&v.normalMapType===sf,normalMapTangentSpace:Yt&&v.normalMapType===Fc,packedNormalMap:Yt&&v.normalMapType===Fc&&Uv(v.normalMap.format),metalnessMap:ni,roughnessMap:pi,anisotropy:mi,anisotropyMap:Vt,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:gi,diffuseRoughnessMap:ot,dispersion:xe,retroreflection:ve,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:Ne,sheenColorMap:xt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:pt,specularIntensityMap:wt,transmission:Ft,transmissionMap:L,thicknessMap:tt,gradientMap:lt,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:yt,alphaHash:Mt,combine:v.combine,mapUv:ht&&d(v.map.channel),aoMapUv:Nt&&d(v.aoMap.channel),lightMapUv:Gt&&d(v.lightMap.channel),bumpMapUv:se&&d(v.bumpMap.channel),normalMapUv:Yt&&d(v.normalMap.channel),displacementMapUv:Se&&d(v.displacementMap.channel),emissiveMapUv:_e&&d(v.emissiveMap.channel),metalnessMapUv:ni&&d(v.metalnessMap.channel),roughnessMapUv:pi&&d(v.roughnessMap.channel),anisotropyMapUv:Vt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(v.sheenRoughnessMap.channel),specularMapUv:nt&&d(v.specularMap.channel),specularColorMapUv:pt&&d(v.specularColorMap.channel),specularIntensityMapUv:wt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:tt&&d(v.thicknessMap.channel),alphaMapUv:ut&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Yt||mi),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!C.attributes.uv&&(ht||ut),fog:!!w,useFog:v.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:ht&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===ae,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===le,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&v.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function x(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)A.push(O),A.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(m(A,v),g(A,v)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let A=f[v.type],O;if(A){let I=ji[A];O=_f.clone(I.uniforms)}else O=v.uniforms;return O}function E(v,A){let O=h.get(A);return O!==void 0?++O.usedTimes:(O=new Nv(n,A,v,s),l.push(O),h.set(A,O)),O}function b(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:M}}function Ov(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Bv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(f,d,p,x,m,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function l(f,d,p,x,m,g){let _=o(f,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Bv),i.length>1&&i.sort(d||zf),s.length>1&&s.sort(d||zf)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function zv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kf,n.set(i,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Qt};break;case"SpotLight":e={position:new W,direction:new W,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hv=0;function Vv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wv(n){let t=new kv,e=Gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ye,a=new ye;function o(l){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,_=0,E=0,b=0,T=0,M=0,v=0,A=0,O=0;l.sort(Vv);for(let k=0,P=l.length;k<P;k++){let w=l[k],C=w.color,N=w.intensity,D=w.distance,B=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Cn?B=w.shadow.map.texture:B=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=C.r*N,u+=C.g*N,f+=C.b*N;else if(w.isSunLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U=w.shadow,G=e.get(w);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=B;let q=U.getViewportCount();for(let Z=0;Z<q;Z++)i.sunShadowMatrix[x+Z]=U.getMatrix(Z),i.sunShadowCascade[x+Z]=U._cascadeData[Z];x+=q,p++}i.sun[d]=F,d++}else if(w.isDirectionalLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U=w.shadow,G=e.get(w);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=w.shadow.matrix,T++}i.directional[m]=F,m++}else if(w.isSpotLight){let F=t.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(C).multiplyScalar(N),F.distance=D,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[_]=F;let U=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,U.updateMatrices(w),w.castShadow&&O++),i.spotLightMatrix[_]=U.matrix,w.castShadow){let G=e.get(w);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=B,v++}_++}else if(w.isRectAreaLight){let F=t.get(w);F.color.copy(C).multiplyScalar(N),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[E]=F,E++}else if(w.isPointLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let U=w.shadow,G=e.get(w);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=w.shadow.matrix,M++}i.point[g]=F,g++}else if(w.isHemisphereLight){let F=t.get(w);F.skyColor.copy(w.color).multiplyScalar(N),F.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[b]=F,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==E||I.hemiLength!==b||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=E,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-O,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=O,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=E,I.hemiLength=b,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=A,i.version=Hv++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let b=l[_];if(b.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(b.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Gf(n){let t=new Wv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(n),t.set(s,[o])):r>=a.length?(o=new Gf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,$v=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Zv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hf=new ye,Fr=new W,Xc=new W;function Jv(n,t,e){let i=new qn,s=new kt,r=new kt,a=new oe,o=new Za,c=new Ja,l={},h=e.maxTextureSize,u={[Mi]:We,[We]:Mi,[le]:le},f=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Xv,fragmentShader:Yv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(M,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Du&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let O=n.getRenderTarget(),I=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Yn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let w=g!==this.type;w&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=M.length;C<N;C++){let D=M[C],B=D.shadow;if(B===void 0){zt("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let F=B.getFrameExtents();s.multiply(F),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,B.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=U,B.map===null||w===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ps){if(D.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new oi(s.x,s.y,{format:Cn,type:Oi,minFilter:ze,magFilter:ze,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new ln(s.x,s.y,Si),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=Vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me}else D.isPointLight?(B.map=new Br(s.x),B.map.depthTexture=new vr(s.x,Fi)):(B.map=new oi(s.x,s.y),B.map.depthTexture=new ln(s.x,s.y,Fi)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=Vi,this.type===Er?(B.map.depthTexture.compareFunction=U?Bc:Oc,B.map.depthTexture.minFilter=ze,B.map.depthTexture.magFilter=ze):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Me,B.map.depthTexture.magFilter=Me);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,A);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:A.layers;for(let Z=0;Z<G;Z++){let at=B.getCamera(Z);if(D.isPointLight){let V=B.camera,et=B.matrix,st=D.distance||V.far;st!==V.far&&(V.far=st,V.updateProjectionMatrix()),Fr.setFromMatrixPosition(D.matrixWorld),V.position.copy(Fr),Xc.copy(V.position),Xc.add($v[Z]),V.up.copy(Zv[Z]),V.lookAt(Xc),V.updateMatrixWorld(),et.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Hf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Hf,V.coordinateSystem,V.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(B.map),n.clear());let V=B.getViewport(Z);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),P.viewport(a)}i=B.getFrustum(Z),b(v,A,at,D,q,this.type)}B.isPointLightShadow!==!0&&this.type===Ps&&_(B,A),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(O,I,k)};function _(M,v){let A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new oi(s.x,s.y,{format:Cn,type:Oi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,A,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,A,d,x,null)}function E(M,v,A,O){let I=null,k=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)I=k;else if(I=A.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=I.uuid,w=v.uuid,C=l[P];C===void 0&&(C={},l[P]=C);let N=C[w];N===void 0&&(N=I.clone(),C[w]=N,v.addEventListener("dispose",T)),I=N}if(I.visible=v.visible,I.wireframe=v.wireframe,O===Ps?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=n.properties.get(I);P.light=A}return I}function b(M,v,A,O,I,k){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===Ps)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let C=t.update(M),N=M.material;if(Array.isArray(N)){let D=C.groups;for(let B=0,F=D.length;B<F;B++){let U=D[B],G=N[U.materialIndex];if(G&&G.visible){let q=E(M,G,O,k);M.onBeforeShadow(n,M,v,A,C,q,U),n.renderBufferDirect(A,null,C,q,M,U),M.onAfterShadow(n,M,v,A,C,q,U)}}}else if(N.visible){let D=E(M,N,O,k);M.onBeforeShadow(n,M,v,A,C,D,null),n.renderBufferDirect(A,null,C,D,M,null),M.onAfterShadow(n,M,v,A,C,D,null)}}let w=M.children;for(let C=0,N=w.length;C<N;C++)b(w[C],v,A,O,I,k)}function T(M){M.target.removeEventListener("dispose",T);for(let A in l){let O=l[A],I=M.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function Kv(n,t){function e(){let L=!1,tt=new oe,lt=null,ut=new oe(0,0,0,0);return{setMask:function(yt){lt!==yt&&!L&&(n.colorMask(yt,yt,yt,yt),lt=yt)},setLocked:function(yt){L=yt},setClear:function(yt,Mt,Ot,ct,Wt){Wt===!0&&(yt*=ct,Mt*=ct,Ot*=ct),tt.set(yt,Mt,Ot,ct),ut.equals(tt)===!1&&(n.clearColor(yt,Mt,Ot,ct),ut.copy(tt))},reset:function(){L=!1,lt=null,ut.set(-1,0,0,0)}}}function i(){let L=!1,tt=!1,lt=null,ut=null,yt=null;return{setReversed:function(Mt){if(tt!==Mt){let Ot=t.get("EXT_clip_control");Mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ct=yt;yt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(Mt){Mt?j(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(Mt){lt!==Mt&&!L&&(n.depthMask(Mt),lt=Mt)},setFunc:function(Mt){if(tt&&(Mt=pf[Mt]),ut!==Mt){switch(Mt){case Pa:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Na:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,tt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){L=!1,lt=null,ut=null,yt=null,tt=!1}}}function s(){let L=!1,tt=null,lt=null,ut=null,yt=null,Mt=null,Ot=null,ct=null,Wt=null;return{setTest:function(Pt){L||(Pt?j(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(Pt){tt!==Pt&&!L&&(n.stencilMask(Pt),tt=Pt)},setFunc:function(Pt,St,qt){(lt!==Pt||ut!==St||yt!==qt)&&(n.stencilFunc(Pt,St,qt),lt=Pt,ut=St,yt=qt)},setOp:function(Pt,St,qt){(Mt!==Pt||Ot!==St||ct!==qt)&&(n.stencilOp(Pt,St,qt),Mt=Pt,Ot=St,ct=qt)},setLocked:function(Pt){L=Pt},setClear:function(Pt){Wt!==Pt&&(n.clearStencil(Pt),Wt=Pt)},reset:function(){L=!1,tt=null,lt=null,ut=null,yt=null,Mt=null,Ot=null,ct=null,Wt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,b=null,T=null,M=null,v=null,A=new Qt(0,0,0),O=0,I=!1,k=null,P=null,w=null,C=null,N=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,F=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=F>=2);let G=null,q={},Z=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),V=new oe().fromArray(Z),et=new oe().fromArray(at);function st(L,tt,lt,ut){let yt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(L,Mt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<lt;Ot++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(tt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Mt}let $={};$[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Ss),Yt(!1),Se(dc),j(n.CULL_FACE),Gt(Yn);function j(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Q(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function mt(L,tt){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===tt&&f[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),f[n.DRAW_FRAMEBUFFER]=tt,f[n.READ_FRAMEBUFFER]=tt,!0):f[L]===tt?!1:(n.bindFramebuffer(L,tt),f[L]=tt,!0)}function ht(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function ft(L,tt){let lt=p,ut=!1;if(L){lt=d.get(tt),lt===void 0&&(lt=[],d.set(tt,lt));let yt=L.textures;if(lt.length!==yt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ot=yt.length;Mt<Ot;Mt++)lt[Mt]=n.COLOR_ATTACHMENT0+Mt;lt.length=yt.length,ut=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(lt)}function Et(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let At={[$n]:n.FUNC_ADD,[Fu]:n.FUNC_SUBTRACT,[Ou]:n.FUNC_REVERSE_SUBTRACT};At[Bu]=n.MIN,At[zu]=n.MAX;let Nt={[ku]:n.ZERO,[Gu]:n.ONE,[Hu]:n.SRC_COLOR,[xc]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Wu]:n.DST_ALPHA,[Vu]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[Yu]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[Ku]:n.CONSTANT_ALPHA,[ju]:n.ONE_MINUS_CONSTANT_ALPHA};function Gt(L,tt,lt,ut,yt,Mt,Ot,ct,Wt,Pt){if(L===Yn){m===!0&&(Q(n.BLEND),m=!1);return}if(m===!1&&(j(n.BLEND),m=!0),L!==Uu){if(L!==g||Pt!==I){if((_!==$n||T!==$n)&&(n.blendEquation(n.FUNC_ADD),_=$n,T=$n),Pt)switch(L){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFunc(n.ONE,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",L);break}else switch(L){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",L);break}E=null,b=null,M=null,v=null,A.set(0,0,0),O=0,g=L,I=Pt}return}yt=yt||tt,Mt=Mt||lt,Ot=Ot||ut,(tt!==_||yt!==T)&&(n.blendEquationSeparate(At[tt],At[yt]),_=tt,T=yt),(lt!==E||ut!==b||Mt!==M||Ot!==v)&&(n.blendFuncSeparate(Nt[lt],Nt[ut],Nt[Mt],Nt[Ot]),E=lt,b=ut,M=Mt,v=Ot),(ct.equals(A)===!1||Wt!==O)&&(n.blendColor(ct.r,ct.g,ct.b,Wt),A.copy(ct),O=Wt),g=L,I=!1}function se(L,tt){L.side===le?Q(n.CULL_FACE):j(n.CULL_FACE);let lt=L.side===We;tt&&(lt=!lt),Yt(lt),L.blending===Ls&&L.transparent===!1?Gt(Yn):Gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;o.setTest(ut),ut&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ni(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function Se(L){L!==Lu?(j(n.CULL_FACE),L!==P&&(L===dc?n.cullFace(n.BACK):L===Nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),P=L}function _e(L){L!==w&&(B&&n.lineWidth(L),w=L)}function ni(L,tt,lt){L?(j(n.POLYGON_OFFSET_FILL),(C!==tt||N!==lt)&&(C=tt,N=lt,a.getReversed()&&(tt=-tt,lt=-lt),n.polygonOffset(tt,lt))):Q(n.POLYGON_OFFSET_FILL)}function pi(L){L?j(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function mi(L){L===void 0&&(L=n.TEXTURE0+D-1),G!==L&&(n.activeTexture(L),G=L)}function H(L,tt,lt){lt===void 0&&(G===null?lt=n.TEXTURE0+D-1:lt=G);let ut=q[lt];ut===void 0&&(ut={type:void 0,texture:void 0},q[lt]=ut),(ut.type!==L||ut.texture!==tt)&&(G!==lt&&(n.activeTexture(lt),G=lt),n.bindTexture(L,tt||$[L]),ut.type=L,ut.texture=tt)}function gi(){let L=q[G];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xe(){try{n.compressedTexImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function gt(){try{n.texSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function X(){try{n.texImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function ot(){try{n.texImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function dt(L,tt){u[L]!==tt&&(n.pixelStorei(L,tt),u[L]=tt)}function xt(L){V.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function it(L){et.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function nt(L,tt){let lt=l.get(tt);lt===void 0&&(lt=new WeakMap,l.set(tt,lt));let ut=lt.get(L);ut===void 0&&(ut=n.getUniformBlockIndex(tt,L.name),n.uniformBlockBinding(tt,ut,ut),lt.set(L,ut))}function pt(L,tt,lt){let yt=l.get(tt).get(L);c[yt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,lt),c[yt]=lt)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,q={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,b=null,T=null,M=null,v=null,A=new Qt(0,0,0),O=0,I=!1,k=null,P=null,w=null,C=null,N=null,V.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:Q,bindFramebuffer:mt,getBoundFramebuffer:ht,drawBuffers:ft,useProgram:Et,setBlending:Gt,setMaterial:se,setFlipSided:Yt,setCullFace:Se,setLineWidth:_e,setPolygonOffset:ni,setScissorTest:pi,activeTexture:mi,bindTexture:H,unbindTexture:gi,compressedTexImage2D:xe,compressedTexImage3D:ve,texImage2D:X,texImage3D:ot,pixelStorei:dt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:y,texSubImage2D:gt,texSubImage3D:Ne,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Vt,scissor:xt,viewport:it,reset:wt}}function jv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return m?new OffscreenCanvas(R,y):hr("canvas")}function _(R,y,X){let ot=1,rt=Vt(R);if((rt.width>X||rt.height>X)&&(ot=X/Math.max(rt.width,rt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(ot*rt.width),xt=Math.floor(ot*rt.height);f===void 0&&(f=g(dt,xt));let it=y?g(dt,xt):f;return it.width=dt,it.height=xt,it.getContext("2d").drawImage(R,0,0,dt,xt),zt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+xt+")."),it}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function E(R){return R.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,y,X,ot,rt,dt=!1){if(R!==null){if(n[R]!==void 0)return n[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=y;if(y===n.RED&&(X===n.FLOAT&&(it=n.R32F),X===n.HALF_FLOAT&&(it=n.R16F),X===n.UNSIGNED_BYTE&&(it=n.R8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.R16_EXT),X===n.SHORT&&xt&&(it=xt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.R8UI),X===n.UNSIGNED_SHORT&&(it=n.R16UI),X===n.UNSIGNED_INT&&(it=n.R32UI),X===n.BYTE&&(it=n.R8I),X===n.SHORT&&(it=n.R16I),X===n.INT&&(it=n.R32I)),y===n.RG&&(X===n.FLOAT&&(it=n.RG32F),X===n.HALF_FLOAT&&(it=n.RG16F),X===n.UNSIGNED_BYTE&&(it=n.RG8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.RG16_EXT),X===n.SHORT&&xt&&(it=xt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RG8UI),X===n.UNSIGNED_SHORT&&(it=n.RG16UI),X===n.UNSIGNED_INT&&(it=n.RG32UI),X===n.BYTE&&(it=n.RG8I),X===n.SHORT&&(it=n.RG16I),X===n.INT&&(it=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGB8UI),X===n.UNSIGNED_SHORT&&(it=n.RGB16UI),X===n.UNSIGNED_INT&&(it=n.RGB32UI),X===n.BYTE&&(it=n.RGB8I),X===n.SHORT&&(it=n.RGB16I),X===n.INT&&(it=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),X===n.UNSIGNED_INT&&(it=n.RGBA32UI),X===n.BYTE&&(it=n.RGBA8I),X===n.SHORT&&(it=n.RGBA16I),X===n.INT&&(it=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_SHORT&&xt&&(it=xt.RGB16_EXT),X===n.SHORT&&xt&&(it=xt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),y===n.RGBA){let nt=dt?lr:Zt.getTransfer(rt);X===n.FLOAT&&(it=n.RGBA32F),X===n.HALF_FLOAT&&(it=n.RGBA16F),X===n.UNSIGNED_BYTE&&(it=nt===ae?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&xt&&(it=xt.RGBA16_EXT),X===n.SHORT&&xt&&(it=xt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(R,y){let X;return R?y===null||y===Fi||y===Zn?X=n.DEPTH24_STENCIL8:y===Si?X=n.DEPTH32F_STENCIL8:y===Ns&&(X=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===Zn?X=n.DEPTH_COMPONENT24:y===Si?X=n.DEPTH_COMPONENT32F:y===Ns&&(X=n.DEPTH_COMPONENT16),X}function A(R,y){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Me&&R.minFilter!==ze?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function O(R){let y=new WeakRef(R);i.get(R).__ref=y,p.add(y),x.register(R,y,y)}function I(R){let y=i.get(R).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function k(R){w(R.target)}function P(R){C(R.target)}function w(R){R.removeEventListener("dispose",k),I(R),D(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function C(R){R.removeEventListener("dispose",P),I(R),F(R)}function N(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):w(y))}p.clear(),u.clear()}function D(R){let y=i.get(R);if(y.__webglInit===void 0)return;let X=R.source,ot=d.get(X);if(ot){let rt=ot[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(R),Object.keys(ot).length===0&&d.delete(X)}i.remove(R)}function B(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let X=R.source,ot=d.get(X);delete ot[y.__cacheKey],a.memory.textures--}function F(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&w(X),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(y.__webglFramebuffer[rt]))for(let dt=0;dt<y.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(y.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(y.__webglFramebuffer[rt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[rt])}else{if(Array.isArray(y.__webglFramebuffer))for(let rt=0;rt<y.__webglFramebuffer.length;rt++)n.deleteFramebuffer(y.__webglFramebuffer[rt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let rt=0;rt<y.__webglColorRenderbuffer.length;rt++)y.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[rt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ot=R.textures;for(let rt=0,dt=ot.length;rt<dt;rt++){let xt=i.get(ot[rt]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[rt])}i.remove(R)}let U=0;function G(){U=0}function q(){return U}function Z(R){U=R}function at(){let R=U;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function V(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function et(R,y){let X=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ot=R.image;if(ot===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(X,R,y);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function st(R,y){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Gt(X,R,y);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function $(R,y){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Gt(X,R,y);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function j(R,y){let X=i.get(R);if(R.version>0&&X.__version!==R.version){se(X,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}let Q={[yn]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},mt={[Me]:n.NEAREST,[co]:n.NEAREST_MIPMAP_NEAREST,[Rc]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[ef]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},ht={[af]:n.NEVER,[zc]:n.ALWAYS,[of]:n.LESS,[Oc]:n.LEQUAL,[lf]:n.EQUAL,[Bc]:n.GEQUAL,[cf]:n.GREATER,[hf]:n.NOTEQUAL};function ft(R,y){let X=y.magFilter,ot=y.minFilter;if(y.type===Si&&y.format!==Vi&&y.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((X!==Me||ot!==Me&&ot!==co)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Me,ot=ot!==Me&&ot!==ze&&y.mipmaps.length>0?co:Me),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,mt[X]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,mt[ot]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Me||y.minFilter!==Rc&&y.minFilter!==Zi||y.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Et(R,y){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",k),O(y));let ot=y.source,rt=d.get(ot);rt===void 0&&(rt={},d.set(ot,rt));let dt=V(y);if(dt!==R.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let xt=rt[R.__cacheKey];xt!==void 0&&(rt[R.__cacheKey].usedTimes--,xt.usedTimes===0&&B(y)),R.__cacheKey=dt,R.__webglTexture=rt[dt].texture}return X}function At(R,y,X){return Math.floor(Math.floor(R/X)/y)}function Nt(R,y,X,ot){let dt=R.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,ot,y.data);else{dt.sort((wt,L)=>wt.start-L.start);let xt=0;for(let wt=1;wt<dt.length;wt++){let L=dt[xt],tt=dt[wt],lt=L.start+L.count,ut=At(tt.start,y.width,4),yt=At(L.start,y.width,4);tt.start<=lt+1&&ut===yt&&At(tt.start+tt.count-1,y.width,4)===ut?L.count=Math.max(L.count,tt.start+tt.count-L.start):(++xt,dt[xt]=tt)}dt.length=xt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let wt=0,L=dt.length;wt<L;wt++){let tt=dt[wt],lt=Math.floor(tt.start/4),ut=Math.ceil(tt.count/4),yt=lt%y.width,Mt=Math.floor(lt/y.width),Ot=ut,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Mt,Ot,ct,X,ot,y.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function Gt(R,y,X){let ot=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=n.TEXTURE_3D);let rt=Et(R,y),dt=y.source;e.bindTexture(ot,R.__webglTexture,n.TEXTURE0+X);let xt=i.get(dt);if(dt.version!==xt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ct=Zt.getPrimaries(Zt.workingColorSpace),Wt=y.colorSpace===ui?null:Zt.getPrimaries(y.colorSpace),Pt=y.colorSpace===ui||ct===Wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let nt=_(y.image,!1,s.maxTextureSize);nt=Ft(y,nt);let pt=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),L=M(y.internalFormat,pt,wt,y.normalized,y.colorSpace,y.isVideoTexture);ft(ot,y);let tt,lt=y.mipmaps,ut=y.isVideoTexture!==!0,yt=xt.__version===void 0||rt===!0,Mt=dt.dataReady,Ot=A(y,nt);if(y.isDepthTexture)L=v(y.format===Ji,y.type),yt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,L,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,L,nt.width,nt.height,0,pt,wt,null));else if(y.isDataTexture)if(lt.length>0){ut&&yt&&e.texStorage2D(n.TEXTURE_2D,Ot,L,lt[0].width,lt[0].height);for(let ct=0,Wt=lt.length;ct<Wt;ct++)tt=lt[ct],ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,pt,wt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,L,tt.width,tt.height,0,pt,wt,tt.data);y.generateMipmaps=!1}else ut?(yt&&e.texStorage2D(n.TEXTURE_2D,Ot,L,nt.width,nt.height),Mt&&Nt(y,nt,pt,wt)):e.texImage2D(n.TEXTURE_2D,0,L,nt.width,nt.height,0,pt,wt,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ut&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,L,lt[0].width,lt[0].height,nt.depth);for(let ct=0,Wt=lt.length;ct<Wt;ct++)if(tt=lt[ct],y.format!==hi)if(pt!==null)if(ut){if(Mt)if(y.layerUpdates.size>0){let Pt=Wc(tt.width,tt.height,y.format,y.type);for(let St of y.layerUpdates){let qt=tt.data.subarray(St*Pt/tt.data.BYTES_PER_ELEMENT,(St+1)*Pt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,St,tt.width,tt.height,1,pt,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,pt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,L,tt.width,tt.height,nt.depth,0,tt.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,pt,wt,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,L,tt.width,tt.height,nt.depth,0,pt,wt,tt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ut&&yt&&e.texStorage2D(n.TEXTURE_2D,Ot,L,lt[0].width,lt[0].height);for(let ct=0,Wt=lt.length;ct<Wt;ct++)tt=lt[ct],y.format!==hi?pt!==null?ut?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,pt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,L,tt.width,tt.height,0,tt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,tt.width,tt.height,pt,wt,tt.data):e.texImage2D(n.TEXTURE_2D,ct,L,tt.width,tt.height,0,pt,wt,tt.data)}else if(y.isDataArrayTexture)if(ut){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,L,nt.width,nt.height,nt.depth),Mt)if(y.layerUpdates.size>0){let ct=Wc(nt.width,nt.height,y.format,y.type);for(let Wt of y.layerUpdates){let Pt=nt.data.subarray(Wt*ct/nt.data.BYTES_PER_ELEMENT,(Wt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Wt,nt.width,nt.height,1,pt,wt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,wt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,pt,wt,nt.data);else if(y.isData3DTexture)ut?(yt&&e.texStorage3D(n.TEXTURE_3D,Ot,L,nt.width,nt.height,nt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,wt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,pt,wt,nt.data);else if(y.isFramebufferTexture){if(yt)if(ut)e.texStorage2D(n.TEXTURE_2D,Ot,L,nt.width,nt.height);else{let ct=nt.width,Wt=nt.height;for(let Pt=0;Pt<Ot;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,L,ct,Wt,0,pt,wt,null),ct>>=1,Wt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),u.add(y),ct.onpaint=qt=>{let we=qt.changedElements;for(let Ri of u)we.includes(Ri.image)&&(Ri.needsUpdate=!0)},ct.requestPaint();return}let Wt;try{Wt=ct.getElementImageDefaultSize(nt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;ct.requestPaint();return}let Pt=Math.ceil(Wt.width),St=Math.ceil(Wt.height);if(Pt===0||St===0)return;(yt||R.__width!==Pt||R.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Pt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ut&&yt){let ct=Vt(lt[0]);e.texStorage2D(n.TEXTURE_2D,Ot,L,ct.width,ct.height)}for(let ct=0,Wt=lt.length;ct<Wt;ct++)tt=lt[ct],ut?Mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,pt,wt,tt):e.texImage2D(n.TEXTURE_2D,ct,L,pt,wt,tt);y.generateMipmaps=!1}else if(ut){if(yt){let ct=Vt(nt);e.texStorage2D(n.TEXTURE_2D,Ot,L,ct.width,ct.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,wt,nt)}else e.texImage2D(n.TEXTURE_2D,0,L,pt,wt,nt);E(y)&&y.mipmapsAutoUpdate===!0&&b(ot),xt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function se(R,y,X){if(y.image.length!==6)return;let ot=Et(R,y),rt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let dt=i.get(rt);if(rt.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+X);let xt=Zt.getPrimaries(Zt.workingColorSpace),it=y.colorSpace===ui?null:Zt.getPrimaries(y.colorSpace),nt=y.colorSpace===ui||xt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let St=0;St<6;St++)!pt&&!wt?L[St]=_(y.image[St],!0,s.maxCubemapSize):L[St]=wt?y.image[St].image:y.image[St],L[St]=Ft(y,L[St]);let tt=L[0],lt=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),yt=M(y.internalFormat,lt,ut,y.normalized,y.colorSpace),Mt=y.isVideoTexture!==!0,Ot=dt.__version===void 0||ot===!0,ct=rt.dataReady,Wt=A(y,tt);ft(n.TEXTURE_CUBE_MAP,y);let Pt;if(y.isDepthTexture){if(yt=v(y.format===Ji,y.type),Ot)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,tt.width,tt.height,0,lt,ut,null)}else if(pt){Mt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,yt,tt.width,tt.height);for(let St=0;St<6;St++){Pt=L[St].mipmaps;for(let qt=0;qt<Pt.length;qt++){let we=Pt[qt];y.format!==hi?lt!==null?Mt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,0,0,we.width,we.height,lt,we.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,yt,we.width,we.height,0,we.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,0,0,we.width,we.height,lt,ut,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt,yt,we.width,we.height,0,lt,ut,we.data)}}}else{if(Pt=y.mipmaps,Mt&&Ot){Pt.length>0&&Wt++;let St=Vt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(wt){Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,lt,ut,L[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,L[St].width,L[St].height,0,lt,ut,L[St].data);for(let qt=0;qt<Pt.length;qt++){let Ri=Pt[qt].image[St].image;Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,0,0,Ri.width,Ri.height,lt,ut,Ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,yt,Ri.width,Ri.height,0,lt,ut,Ri.data)}}else{Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,ut,L[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,lt,ut,L[St]);for(let qt=0;qt<Pt.length;qt++){let we=Pt[qt];Mt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,0,0,lt,ut,we.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,qt+1,yt,lt,ut,we.image[St])}}}E(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),dt.__version=rt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Yt(R,y,X,ot,rt,dt){let xt=r.convert(X.format,X.colorSpace),it=r.convert(X.type),nt=M(X.internalFormat,xt,it,X.normalized,X.colorSpace),pt=i.get(y),wt=i.get(X);if(wt.__renderTarget=y,!pt.__hasExternalTextures){let L=Math.max(1,y.width>>dt),tt=Math.max(1,y.height>>dt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,nt,L,tt,y.depth,0,xt,it,null):e.texImage2D(rt,dt,nt,L,tt,0,xt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,rt,wt.__webglTexture,0,ve(y)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,rt,wt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(R,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let ot=y.depthTexture,rt=ot&&ot.isDepthTexture?ot.type:null,dt=v(y.stencilBuffer,rt),xt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),dt,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),dt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,dt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let ot=y.textures;for(let rt=0;rt<ot.length;rt++){let dt=ot[rt],xt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),nt=M(dt.internalFormat,xt,it,dt.normalized,dt.colorSpace);gt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(y),nt,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(y),nt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,nt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(R,y,X){let ot=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(y.depthTexture);rt.__renderTarget=y;let dt=ot?y.depthTexture.image[0]:y.depthTexture.image;(!rt.__webglTexture||dt.width!==y.width||dt.height!==y.height)&&(dt.width=y.width,dt.height=y.height,y.depthTexture.needsUpdate=!0),ot?j(y.depthTexture,0):et(y.depthTexture,0);let xt=rt.__webglTexture,it=ve(y),nt=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,pt=y.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Vi)gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,nt,xt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,pt,nt,xt,0);else if(y.depthTexture.format===Ji)gt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,nt,xt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,pt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(R){let y=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",rt)};ot.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=ot}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)_e(y.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?_e(y.__webglFramebuffer[0],R,0):_e(y.__webglFramebuffer,R,0);else if(X){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=n.createRenderbuffer(),Se(y.__webglDepthbuffer[ot],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Se(y.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pi(R,y,X){let ot=i.get(R);y!==void 0&&Yt(ot.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ni(R)}function mi(R){let y=R.texture,X=i.get(R),ot=i.get(y);R.addEventListener("dispose",P),O(R);let rt=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=y.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(y.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let nt=0;nt<y.mipmaps.length;nt++)X.__webglFramebuffer[it][nt]=n.createFramebuffer()}else X.__webglFramebuffer[it]=n.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<y.mipmaps.length;it++)X.__webglFramebuffer[it]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(xt)for(let it=0,nt=rt.length;it<nt;it++){let pt=i.get(rt[it]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let nt=rt[it];X.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let pt=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),L=M(nt.internalFormat,pt,wt,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=ve(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,X.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y);for(let it=0;it<6;it++)if(y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Yt(X.__webglFramebuffer[it][nt],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else Yt(X.__webglFramebuffer[it],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let it=0,nt=rt.length;it<nt;it++){let pt=rt[it],wt=i.get(pt),L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,wt.__webglTexture),ft(L,pt),Yt(X.__webglFramebuffer,R,pt,n.COLOR_ATTACHMENT0+it,L,0),E(pt)&&b(L)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,ot.__webglTexture),ft(it,y),y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Yt(X.__webglFramebuffer[nt],R,y,n.COLOR_ATTACHMENT0,it,nt);else Yt(X.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,it,0);E(y)?b(it):y.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ni(R)}function H(R){let y=R.textures;for(let X=0,ot=y.length;X<ot;X++){let rt=y[X];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let dt=T(R),xt=i.get(rt).__webglTexture;e.bindTexture(dt,xt),b(dt),e.unbindTexture()}}}let gi=[];function xe(R){if(R.samples>0){if(gt(R)===!1){let y=R.textures,X=R.width,ot=R.height,rt=n.COLOR_BUFFER_BIT,dt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),it=y.length>1;if(it)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let wt=i.get(y[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,X,ot,0,0,X,ot,rt,n.NEAREST),c===!0&&(gi.length=0,gi.push(n.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gi.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let wt=i.get(y[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ne(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ft(R,y){let X=R.colorSpace,ot=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Vn&&X!==ui&&(Zt.getTransfer(X)===ae?(ot!==hi||rt!==ci)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",X)),y}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=Z,this.setTexture2D=et,this.setTexture2DArray=st,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=pi,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=gt,this.dispose=N}function Qv(n,t){function e(i,s=ui){let r,a=Zt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cc)return n.BYTE;if(i===Ic)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===ho)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Dc)return n.RGB;if(i===hi)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===po)return n.RED_INTEGER;if(i===Cn)return n.RG;if(i===mo)return n.RG_INTEGER;if(i===go)return n.RGBA_INTEGER;if(i===wr||i===Rr||i===Cr||i===Ir)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===vo||i===_o||i===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===So||i===bo||i===Eo||i===Ao||i===Pr||i===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mo||i===So)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Eo)return r.COMPRESSED_R11_EAC;if(i===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Pr)return r.COMPRESSED_RG11_EAC;if(i===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wo||i===Ro||i===Co||i===Io||i===Po||i===Lo||i===No||i===Do||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Po)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===No)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Do)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===Ho||i===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Go)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wo||i===qo||i===Lr||i===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ee({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new th,g={},_=e.getContextAttributes(),E=null,b=null,T=[],M=[],v=new kt,A=null,O=null,I=new He;I.viewport=new oe;let k=new He;k.viewport=new oe;let P=[I,k],w=new lo,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=T[V];return et===void 0&&(et=new As,T[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=T[V];return et===void 0&&(et=new As,T[V]=et),et.getGripSpace()},this.getHand=function(V){let et=T[V];return et===void 0&&(et=new As,T[V]=et),et.getHandSpace()};function D(V){let et=M.indexOf(V.inputSource);if(et===-1)return;let st=T[et];st!==void 0&&(st.update(V.inputSource,V.frame,l||a),st.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",F);for(let V=0;V<T.length;V++){let et=M[V];et!==null&&(M[V]=null,T[V].disconnect(et))}C=null,N=null,m.reset();for(let V in g)delete g[V];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,b=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),O!==null){let V=O.camera;V.fov=O.fov,V.zoom=O.zoom,V.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,$=null,j=null;_.depth&&(j=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?Ji:Vi,$=_.stencil?Zn:Fi);let Q={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Q),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new oi(f.textureWidth,f.textureHeight,{format:hi,type:ci,depthTexture:new ln(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new oi(d.framebufferWidth,d.framebufferHeight,{format:hi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(V){for(let et=0;et<V.removed.length;et++){let st=V.removed[et],$=M.indexOf(st);$>=0&&(M[$]=null,T[$].disconnect(st))}for(let et=0;et<V.added.length;et++){let st=V.added[et],$=M.indexOf(st);if($===-1){for(let Q=0;Q<T.length;Q++)if(Q>=M.length){M.push(st),$=Q;break}else if(M[Q]===null){M[Q]=st,$=Q;break}if($===-1)break}let j=T[$];j&&j.connect(st)}}function U(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let et=V.near,st=V.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(st=m.depthFar)),w.near=k.near=I.near=et,w.far=k.far=I.far=st,(C!==w.near||N!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,N=w.far),w.layers.mask=V.layers.mask|6,I.layers.mask=w.layers.mask&-5,k.layers.mask=w.layers.mask&-3;let $=V.parent,j=w.cameras;U(w,$);for(let Q=0;Q<j.length;Q++)U(j[Q],$);w.projectionMatrix.copy(I.projectionMatrix),w.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&V.isPerspectiveCamera&&(O={camera:V,fov:V.fov,zoom:V.zoom}),G(V,w,$)};function G(V,et,st){st===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(st.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ka*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(V){return g[V]};let q=null;function Z(V,et){if(h=et.getViewerPose(l||a),p=et,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let $=!1;st.length!==w.cameras.length&&(w.cameras.length=0,$=!0);for(let ht=0;ht<st.length;ht++){let ft=st[ht],Et=null;if(d!==null)Et=d.getViewport(ft);else{let Nt=u.getViewSubImage(f,ft);Et=Nt.viewport,ht===0&&(t.setRenderTargetTextures(b,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(b))}let At=P[ht];At===void 0&&(At=new He,At.layers.enable(ht),At.viewport=new oe,P[ht]=At),At.matrix.fromArray(ft.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(ft.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Et.x,Et.y,Et.width,Et.height),ht===0&&(w.matrix.copy(At.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),$===!0&&w.cameras.push(At)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let ht=u.getDepthInformation(st[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let ht=0;ht<st.length;ht++){let ft=st[ht].camera;if(ft){let Et=g[ft];Et||(Et=new _r,g[ft]=Et);let At=u.getCameraImage(ft);Et.sourceTexture=At}}}}for(let st=0;st<T.length;st++){let $=M[st],j=T[st];$!==null&&j!==void 0&&j.update($,et,l||a)}q&&q(V,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let at=new Vf;at.setAnimationLoop(Z),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}},i1=new ye,Qf=new Ht;Qf.set(-1,0,0,0,1,0,0,0,1);function n1(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===We&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===We&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,b=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s1(n,t,e,i){let s={},r={};function a(_,E){let b=E.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,E){let b=s[_.id];b===void 0&&(p(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let E=n.createBuffer(),b=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],b=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,v=b.length;M<v;M++){let A=b[M];if(Array.isArray(A))for(let O=0,I=A.length;O<I;O++)h(A[O],M,O,T);else h(A,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,E,b,T){if(f(_,E,b,T)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let A=0;for(let O=0;O<v.length;O++){let I=v[O],k=x(I,!0);u(I,_.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,E,b){typeof _=="number"||typeof _=="boolean"?E[b]=_:_.isMatrix3?(E[b]=_.elements[0],E[b+1]=_.elements[1],E[b+2]=_.elements[2],E[b+3]=0,E[b+4]=_.elements[3],E[b+5]=_.elements[4],E[b+6]=_.elements[5],E[b+7]=0,E[b+8]=_.elements[6],E[b+9]=_.elements[7],E[b+10]=_.elements[8],E[b+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-b),b):_.toArray(E,b)}function f(_,E,b,T){let M=_.value,v=E+"_"+b;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let A=T[v],O=!1;for(let I=0;I<M.length;I++)d(M[I],A,I)===!0&&(O=!0);return O}return d(M,T,v)}function d(_,E,b){if(E[b]===void 0)return typeof _=="number"||typeof _=="boolean"?E[b]=_:ArrayBuffer.isView(_)?E[b]=_.slice():E[b]=_.clone(),!0;{let T=E[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let E=_.uniforms,b=0,T=16;for(let v=0,A=E.length;v<A;v++){let O=Array.isArray(E[v])?E[v]:[E[v]];for(let I=0,k=O.length;I<k;I++){let P=O[I],w=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(E[v])||Array.isArray(P.value),N=b;for(let B=0,F=w.length;B<F;B++){let U=w[B],G=x(U,C),q=b%T,Z=q%G.boundary,at=q+Z;b+=Z,at!==0&&T-at<G.storage&&(b+=T-at),B===0&&(N=b),b+=G.storage}let D=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new D((b-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let M=b%T;return M>0&&(b+=T-M),_.__size=b,_.__cache={},this}function x(_,E){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let E=_.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function a1(){return Ki===null&&(Ki=new Rs(r1,16,16,Cn,Oi),Ki.name="DFG_LUT",Ki.minFilter=ze,Ki.magFilter=ze,Ki.wrapS=_i,Ki.wrapT=_i,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var tl=class{constructor(t={}){let{canvas:e=uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([go,mo,po]),g=new Set([ci,Fi,Ns,Zn,uo,fo]),_=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],A=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,P=null,w=null,C=null,N=null;this._outputColorSpace=ai;let D=0,B=0,F=null,U=-1,G=null,q=new oe,Z=new oe,at=null,V=new Qt(0),et=0,st=e.width,$=e.height,j=1,Q=null,mt=null,ht=new oe(0,0,st,$),ft=new oe(0,0,st,$),Et=!1,At=new qn,Nt=new Ya,Gt=!1,se=!1,Yt=new ye,Se=new W,_e=new oe,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pi=!1;function mi(){return F===null?j:1}let H=i;function gi(S,z){return e.getContext(S,z)}let xe,ve,gt,Ne,Ft,Vt,R,y,X,ot,rt,dt,xt,it,nt,pt,wt,L,tt,lt,ut,yt,Mt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let z="webgl2";if(H=gi(z,S),H===null)throw gi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(S){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ut("WebGLRenderer: "+S.message),S}function Ot(){xe=new xx(H),xe.init(),ut=new Qv(H,xe),ve=new ax(H,xe,t,ut),gt=new Kv(H,xe),ve.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),w=H.createFramebuffer(),C=H.createFramebuffer(),N=H.createFramebuffer(),Ne=new yx(H),Ft=new Ov,Vt=new jv(H,xe,gt,Ft,ve,ut,Ne),R=new gx(I),y=new _0(H),yt=new sx(H,y),X=new vx(H,y,Ne,yt),ot=new Sx(H,X,y,yt,Ne),L=new Mx(H,ve,Vt),nt=new ox(Ft),rt=new Fv(I,R,xe,ve,yt,nt),dt=new n1(I,Ft),xt=new zv,it=new qv(xe),wt=new nx(I,R,gt,ot,p,c),pt=new Jv(I,ot,ve),Mt=new s1(H,Ne,ve,gt),tt=new rx(H,xe,Ne),lt=new _x(H,xe,Ne),Ne.programs=rt.programs,I.capabilities=ve,I.extensions=xe,I.properties=Ft,I.renderLists=xt,I.shadowMap=pt,I.state=gt,I.info=Ne}x!==ci&&(O=new Ex(x,e.width,e.height,o,s,r));let ct=new eh(I,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S===void 0||S===j||(j=S,this.setSize(st,$,!1))},this.getSize=function(S){return S.set(st,$)},this.setSize=function(S,z,K=!0){if(ct.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=S,$=z,e.width=Math.floor(S*j),e.height=Math.floor(z*j),K===!0&&(e.style.width=S+"px",e.style.height=z+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(st*j,$*j).floor()},this.setDrawingBufferSize=function(S,z,K){st=S,$=z,j=K,e.width=Math.floor(S*K),e.height=Math.floor(z*K),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(x===ci){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,z,K,Y){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,z,K,Y),gt.viewport(q.copy(ht).multiplyScalar(mi()).round())},this.getScissor=function(S){return S.copy(ft)},this.setScissor=function(S,z,K,Y){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,z,K,Y),gt.scissor(Z.copy(ft).multiplyScalar(mi()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(S){gt.setScissorTest(Et=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,K=!0){let Y=0;if(S){let J=!1;if(F!==null){let vt=F.texture.format;J=m.has(vt)}if(J){let vt=F.texture.type,Rt=g.has(vt),_t=wt.getClearColor(),Tt=wt.getClearAlpha(),Lt=_t.r,Bt=_t.g,Jt=_t.b;Rt?(_[0]=Lt,_[1]=Bt,_[2]=Jt,_[3]=Tt,H.clearBufferuiv(H.COLOR,0,_)):(E[0]=Lt,E[1]=Bt,E[2]=Jt,E[3]=Tt,H.clearBufferiv(H.COLOR,0,E))}else Y|=H.COLOR_BUFFER_BIT}z&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),O!==null&&O.dispose(),wt.dispose(),xt.dispose(),it.dispose(),Vt.dispose(),Ft.dispose(),R.dispose(),ot.dispose(),X.dispose(),yt.dispose(),Mt.dispose(),rt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Dh),ct.removeEventListener("sessionend",Uh),Un.stop()};function Wt(S){S.preventDefault(),ur("WebGLRenderer: Context Lost."),k=!0}function Pt(){ur("WebGLRenderer: Context Restored."),k=!1;let S=Ne.autoReset,z=pt.enabled,K=pt.autoUpdate,Y=pt.needsUpdate,J=pt.type;Ot(),Ne.autoReset=S,pt.enabled=z,pt.autoUpdate=K,pt.needsUpdate=Y,pt.type=J}function St(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let z=S.target;z.removeEventListener("dispose",qt),we(z)}function we(S){Ri(S),Ft.remove(S)}function Ri(S){let z=Ft.get(S).programs;z!==void 0&&(z.forEach(function(K){rt.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,K,Y,J,vt){z===null&&(z=ni);let Rt=J.isMesh&&J.matrixWorld.determinantAffine()<0,_t=Pp(S,z,K,Y,J);gt.setMaterial(Y,Rt);let Tt=K.index,Lt=1;if(Y.wireframe===!0){if(Tt=X.getWireframeAttribute(K),Tt===void 0)return;Lt=2}let Bt=K.drawRange,Jt=K.attributes.position,It=Bt.start*Lt,$t=(Bt.start+Bt.count)*Lt;vt!==null&&(It=Math.max(It,vt.start*Lt),$t=Math.min($t,(vt.start+vt.count)*Lt)),Tt!==null?(It=Math.max(It,0),$t=Math.min($t,Tt.count)):Jt!=null&&(It=Math.max(It,0),$t=Math.min($t,Jt.count));let be=$t-It;if(be<0||be===1/0)return;yt.setup(J,Y,_t,K,Tt);let ue,ce=tt;if(Tt!==null&&(ue=y.get(Tt),ce=lt,ce.setIndex(ue)),J.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*mi()),ce.setMode(H.LINES)):ce.setMode(H.TRIANGLES);else if(J.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),gt.setLineWidth(Xe*mi()),J.isLineSegments?ce.setMode(H.LINES):J.isLineLoop?ce.setMode(H.LINE_LOOP):ce.setMode(H.LINE_STRIP)}else J.isPoints?ce.setMode(H.POINTS):J.isSprite&&ce.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Xe=J._multiDrawStarts,Ct=J._multiDrawCounts,Ke=J._multiDrawCount,re=Tt?y.get(Tt).bytesPerElement:1,Fn=Ft.get(Y).currentProgram.getUniforms();for(let Ye=0;Ye<Ke;Ye++)Fn.setValue(H,"_gl_DrawID",Ye),ce.render(Xe[Ye]/re,Ct[Ye])}else if(J.isInstancedMesh)ce.renderInstances(It,be,J.count);else if(K.isInstancedBufferGeometry){let Xe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Xe);ce.renderInstances(It,be,Ct)}else ce.render(It,be)};function Nh(S,z,K,Y){P!==null&&S.isNodeMaterial&&P.setObject(Y,S),Gt===!0&&nt.setState(S,K,!1),S.transparent===!0&&S.side===le&&S.forceSinglePass===!1?(S.side=We,S.needsUpdate=!0,Ks(S,z,Y),S.side=Mi,S.needsUpdate=!0,Ks(S,z,Y),S.side=le):Ks(S,z,Y)}this.compile=function(S,z,K=null){K===null&&(K=S),P!==null&&P.renderStart(S,z,K),M=it.get(K),M.init(z),A.push(M),K.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),S!==K&&S.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),se=this.localClippingEnabled,Gt=nt.init(this.clippingPlanes,se),Gt===!0&&nt.setGlobalState(this.clippingPlanes,z),P!==null&&pt.render(M.state.shadowsArray,K,z);let Y=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let vt=J.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let _t=vt[Rt];Nh(_t,K,z,J),Y.add(_t)}else Nh(vt,K,z,J),Y.add(vt)}),M=A.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(S,z,K=null){let Y=this.compile(S,z,K);return new Promise(J=>{function vt(){if(Y.forEach(function(Rt){let Tt=Ft.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&Y.delete(Rt)}),Y.size===0){J(S);return}setTimeout(vt,10)}xe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let wl=null;function Cp(S){wl&&wl(S)}function Dh(){Un.stop()}function Uh(){Un.start()}let Un=new Vf;Un.setAnimationLoop(Cp),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(S){wl=S,ct.setAnimationLoop(S),S===null?Un.stop():Un.start()},ct.addEventListener("sessionstart",Dh),ct.addEventListener("sessionend",Uh),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;P!==null&&P.renderStart(S,z);let K=ct.enabled===!0&&ct.isPresenting===!0,Y=O!==null&&(F===null||K)&&O.begin(I,F);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,z,F),M=it.get(S,A.length),M.init(z),M.state.textureUnits=Vt.getTextureUnits(),A.push(M),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Nt.setFromArrayCamera(z):At.setFromProjectionMatrix(Yt,yi,z.reversedDepth),se=this.localClippingEnabled,Gt=nt.init(this.clippingPlanes,se),T=xt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Rt=I.xr.getDepthSensingMesh();Rt!==null&&Rl(Rt,z,-1/0,I.sortObjects)}Rl(S,z,0,I.sortObjects),T.finish(),P!==null&&P.updateLights(M.state.lightsArray),I.sortObjects===!0&&T.sort(Q,mt),pi=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pi&&wt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&nt.beginShadows();let J=M.state.shadowsArray;if(pt.render(J,S,z),Gt===!0&&nt.endShadows(),(Y&&O.hasRenderPass())===!1){let Rt=T.opaque,_t=T.transmissive;if(M.setupLights(),z.isArrayCamera){let Tt=z.cameras;if(_t.length>0)for(let Lt=0,Bt=Tt.length;Lt<Bt;Lt++){let Jt=Tt[Lt];Oh(Rt,_t,S,Jt)}pi&&wt.render(S);for(let Lt=0,Bt=Tt.length;Lt<Bt;Lt++){let Jt=Tt[Lt];Fh(T,S,Jt,Jt.viewport)}}else _t.length>0&&Oh(Rt,_t,S,z),pi&&wt.render(S),Fh(T,S,z)}F!==null&&B===0&&(Vt.updateMultisampleRenderTarget(F),Vt.updateRenderTargetMipmap(F)),Y&&O.end(I),S.isScene===!0&&S.onAfterRender(I,S,z),yt.resetDefaultState(),U=-1,G=null,A.pop(),A.length>0?(M=A[A.length-1],Vt.setTextureUnits(M.state.textureUnits),Gt===!0&&nt.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function Rl(S,z,K,Y){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Rt=z.isArrayCamera?Nt:At;if(!S.frustumCulled||S.intersectsFrustum(Rt)){Y&&_e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);let _t=ot.update(S),Tt=S.material;Tt.visible&&T.push(S,_t,Tt,K,_e.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let Rt=z.isArrayCamera?Nt:At;if(!S.frustumCulled||S.intersectsFrustum(Rt)){let _t=ot.update(S),Tt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),_e.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),_e.copy(_t.boundingSphere.center)),_e.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(Tt)){let Lt=_t.groups;for(let Bt=0,Jt=Lt.length;Bt<Jt;Bt++){let It=Lt[Bt],$t=Tt[It.materialIndex];$t&&$t.visible&&T.push(S,_t,$t,K,_e.z,It,z)}}else Tt.visible&&T.push(S,_t,Tt,K,_e.z,null,z)}}}let vt=S.children;for(let Rt=0,_t=vt.length;Rt<_t;Rt++)Rl(vt[Rt],z,K,Y)}function Fh(S,z,K,Y){let{opaque:J,transmissive:vt,transparent:Rt}=S;M.setupLightsView(K),Gt===!0&&nt.setGlobalState(I.clippingPlanes,K),Y&&gt.viewport(q.copy(Y)),J.length>0&&Kr(J,z,K),vt.length>0&&Kr(vt,z,K),Rt.length>0&&Kr(Rt,z,K),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Oh(S,z,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let It=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new oi(1,1,{generateMipmaps:!0,type:It?Oi:ci,minFilter:Zi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let vt=M.state.transmissionRenderTarget[Y.id],Rt=Y.viewport||q;vt.setSize(Rt.z*I.transmissionResolutionScale,Rt.w*I.transmissionResolutionScale);let _t=I.getRenderTarget(),Tt=I.getActiveCubeFace(),Lt=I.getActiveMipmapLevel();I.setRenderTarget(vt),I.getClearColor(V),et=I.getClearAlpha(),et<1&&I.setClearColor(16777215,.5),I.clear(),pi&&wt.render(K);let Bt=I.toneMapping;I.toneMapping=$i;let Jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),Gt===!0&&nt.setGlobalState(I.clippingPlanes,Y),Kr(S,K,Y),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let $t=0,be=z.length;$t<be;$t++){let ue=z[$t],{object:ce,geometry:Xe,material:Ct,group:Ke}=ue;if(Ct.side===le&&ce.layers.test(Y.layers)){let re=Ct.side;Ct.side=We,Ct.needsUpdate=!0,Bh(ce,K,Y,Xe,Ct,Ke),Ct.side=re,Ct.needsUpdate=!0,It=!0}}It===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}I.setRenderTarget(_t,Tt,Lt),I.setClearColor(V,et),Jt!==void 0&&(Y.viewport=Jt),I.toneMapping=Bt}function Kr(S,z,K){let Y=z.isScene===!0?z.overrideMaterial:null;for(let J=0,vt=S.length;J<vt;J++){let Rt=S[J],{object:_t,geometry:Tt,group:Lt}=Rt,Bt=Rt.material;Bt.allowOverride===!0&&Y!==null&&(Bt=Y),_t.layers.test(K.layers)&&Bh(_t,z,K,Tt,Bt,Lt)}}function Bh(S,z,K,Y,J,vt){P!==null&&J.isNodeMaterial&&P.setObject(S,J),S.onBeforeRender(I,z,K,Y,J,vt),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(I,z,K,Y,S,vt),J.transparent===!0&&J.side===le&&J.forceSinglePass===!1?(J.side=We,J.needsUpdate=!0,I.renderBufferDirect(K,z,Y,J,S,vt),J.side=Mi,J.needsUpdate=!0,I.renderBufferDirect(K,z,Y,J,S,vt),J.side=le):I.renderBufferDirect(K,z,Y,J,S,vt),S.onAfterRender(I,z,K,Y,J,vt)}function zh(S){let z=0;for(let K of S)K.texture!==null&&z++;return z}function Ks(S,z,K){z.isScene!==!0&&(z=ni);let Y=Ft.get(S),J=M.state.lights,vt=M.state.shadowsArray,Rt=J.state.version,_t=rt.getParameters(S,J.state,vt,z,K,M.state.lightProbeGridArray),Tt=rt.getProgramCacheKey(_t),Lt=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Bt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=R.get(S.envMap||Y.environment,Bt),Y.envMapRotation=Y.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",qt),Lt=new Map,Y.programs=Lt,Y.programVariants=new Map);let Jt=Lt.get(Tt);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===Rt)return Gh(S,_t),Jt}else _t.uniforms=rt.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,K,_t),S.onBeforeCompile(_t,I),Jt=rt.acquireProgram(_t,Tt),Lt.set(Tt,Jt),Y.uniforms=_t.uniforms;let It=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=nt.uniform),Gh(S,_t),Y.needsLights=Np(S),Y.lightsStateVersion=Rt,Y.needsLights&&(It.ambientLightColor.value=J.state.ambient,It.sunLights.value=J.state.sun,It.sunLightShadows.value=J.state.sunShadow,It.directionalLights.value=J.state.directional,It.directionalLightShadows.value=J.state.directionalShadow,It.spotLights.value=J.state.spot,It.spotLightShadows.value=J.state.spotShadow,It.rectAreaLights.value=J.state.rectArea,It.ltc_1.value=J.state.rectAreaLTC1,It.ltc_2.value=J.state.rectAreaLTC2,It.pointLights.value=J.state.point,It.pointLightShadows.value=J.state.pointShadow,It.hemisphereLights.value=J.state.hemi,It.sunShadowMatrix.value=J.state.sunShadowMatrix,It.sunShadowCascade.value=J.state.sunShadowCascade,It.directionalShadowMatrix.value=J.state.directionalShadowMatrix,It.spotLightMatrix.value=J.state.spotLightMatrix,It.spotLightMap.value=J.state.spotLightMap,It.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=zh(M.state.lightProbeGridArray),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Ip(S,z,K,Y,J){let vt=Ft.get(S),Rt=vt.currentProgram.id+","+Y+","+J,_t=vt.programVariants.get(Rt);return _t===void 0?(_t=Ks(S,z,K),vt.programVariants.set(Rt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=Y,vt.toneMapping=J),_t}function kh(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Ds.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Gh(S,z){let K=Ft.get(S);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Pp(S,z,K,Y,J){z.isScene!==!0&&(z=ni),Vt.resetTextureUnits();let vt=z.fog,Rt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,_t=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Zt.workingColorSpace,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Lt=R.get(Y.envMap||Rt,Tt),Bt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Jt=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!K.morphAttributes.position,$t=!!K.morphAttributes.normal,be=!!K.morphAttributes.color,ue=$i;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ue=I.toneMapping);let ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Xe=ce!==void 0?ce.length:0,Ct=Ft.get(Y),Ke=M.state.lights;if(Gt===!0&&(se===!0||S!==G)){let me=S===G&&Y.id===U;nt.setState(Y,S,me)}let re=!1,Fn=!1;Y.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ke.state.version||J.isBatchedMesh&&Ct.batching===!1||!J.isBatchedMesh&&Ct.batching===!0||J.isBatchedMesh&&Ct.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ct.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ct.instancing===!1||!J.isInstancedMesh&&Ct.instancing===!0||J.isSkinnedMesh&&Ct.skinning===!1||!J.isSkinnedMesh&&Ct.skinning===!0||J.isInstancedMesh&&Ct.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ct.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ct.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ct.instancingMorph===!1&&J.morphTexture!==null||Ct.envMap!==Lt||Y.fog===!0&&Ct.fog!==vt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==nt.numPlanes||Ct.numIntersection!==nt.numIntersection)||Ct.vertexAlphas!==Bt||Ct.vertexTangents!==Jt||Ct.morphTargets!==It||Ct.morphNormals!==$t||Ct.morphColors!==be||Ct.morphTargetsCount!==Xe||Ct.numLightProbeGrids!==zh(M.state.lightProbeGridArray)?re=!0:(Ct.outputColorSpace!==_t||Ct.toneMapping!==ue)&&(Fn=!0):(re=!0,Ct.__version=Y.version);let Ye=Ct.currentProgram;(re===!0||Fn===!0)&&(Ye=Fn===!0?Ip(Y,z,J,_t,ue):Ks(Y,z,J),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Ye,Ct));let jr=!1,pn=!1,On=!1,te=Ye.getUniforms(),Be=Ct.uniforms;if(gt.useProgram(Ye.program)&&(jr=!0,pn=!0,On=!0),Y.id!==U&&(U=Y.id,pn=!0),jr||G!==S){gt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),te.setValue(H,"projectionMatrix",S.projectionMatrix),te.setValue(H,"viewMatrix",S.matrixWorldInverse);let De=te.map.cameraPosition;De!==void 0&&De.setValue(H,Se.setFromMatrixPosition(S.matrixWorld)),ve.logarithmicDepthBuffer&&te.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&te.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,pn=!0,On=!0)}if(Ct.needsLights&&(Ke.state.sunShadowMap.length>0&&te.setValue(H,"sunShadowMap",Ke.state.sunShadowMap,Vt),Ke.state.directionalShadowMap.length>0&&te.setValue(H,"directionalShadowMap",Ke.state.directionalShadowMap,Vt),Ke.state.spotShadowMap.length>0&&te.setValue(H,"spotShadowMap",Ke.state.spotShadowMap,Vt),Ke.state.pointShadowMap.length>0&&te.setValue(H,"pointShadowMap",Ke.state.pointShadowMap,Vt)),J.isSkinnedMesh){te.setOptional(H,J,"bindMatrix"),te.setOptional(H,J,"bindMatrixInverse");let me=J.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),te.setValue(H,"boneTexture",me.boneTexture,Vt))}J.isBatchedMesh&&(te.setOptional(H,J,"batchingTexture"),te.setValue(H,"batchingTexture",J._matricesTexture,Vt),te.setOptional(H,J,"batchingIdTexture"),te.setValue(H,"batchingIdTexture",J._indirectTexture,Vt),te.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&te.setValue(H,"batchingColorTexture",J._colorsTexture,Vt));let Ci=K.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&L.update(J,K,Ye),(pn||Ct.receiveShadow!==J.receiveShadow)&&(Ct.receiveShadow=J.receiveShadow,te.setValue(H,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Be.envMapIntensity.value=z.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=a1()),pn){if(te.setValue(H,"toneMappingExposure",I.toneMappingExposure),Ct.needsLights&&Lp(Be,On),vt&&Y.fog===!0&&dt.refreshFogUniforms(Be,vt),dt.refreshMaterialUniforms(Be,Y,j,$,M.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let me=b,De=0;for(let zi of M.state.lightProbeGridArray)zi.texture!==null&&(me.textures[De]=zi.texture,me.min[De]=zi.boundingBox.min,me.max[De]=zi.boundingBox.max,me.resolution[De]=zi.resolution,me.intensity[De]=zi.intensity,De++);for(let zi in me)me[zi].length=De;Be.probesSH.value=me.textures,Be.probesMin.value=me.min,Be.probesMax.value=me.max,Be.probesResolution.value=me.resolution,Be.probesIntensity.value=me.intensity}Ds.upload(H,kh(Ct),Be,Vt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ds.upload(H,kh(Ct),Be,Vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&te.setValue(H,"center",J.center),te.setValue(H,"modelViewMatrix",J.modelViewMatrix),te.setValue(H,"normalMatrix",J.normalMatrix),te.setValue(H,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let me=Y.uniformsGroups;for(let De=0,zi=me.length;De<zi;De++){let Vh=me[De];Mt.update(Vh,Ye),Mt.bind(Vh,Ye)}}return Ye}function Lp(S,z){S.ambientLightColor.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Np(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,z,K){let Y=Ft.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ft.get(S.texture).__webglTexture=z,Ft.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let K=Ft.get(S);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,K=0){F=S,D=z,B=K;let Y=null,J=!1,vt=!1;if(S){let _t=Ft.get(S);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(H.FRAMEBUFFER,_t.__webglFramebuffer),q.copy(S.viewport),Z.copy(S.scissor),at=S.scissorTest,gt.viewport(q),gt.scissor(Z),gt.setScissorTest(at),U=-1;return}else if(_t.__webglFramebuffer===void 0)Vt.setupRenderTarget(S);else if(_t.__hasExternalTextures)Vt.rebindTextures(S,Ft.get(S.texture).__webglTexture,Ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Bt=S.depthTexture;if(_t.__boundDepthTexture!==Bt){if(Bt!==null&&Ft.has(Bt)&&(S.width!==Bt.image.width||S.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Lt=Ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[z])?Y=Lt[z][K]:Y=Lt[z],J=!0):S.samples>0&&Vt.useMultisampledRTT(S)===!1?Y=Ft.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?Y=Lt[K]:Y=Lt,q.copy(S.viewport),Z.copy(S.scissor),at=S.scissorTest}else q.copy(ht).multiplyScalar(j).round(),Z.copy(ft).multiplyScalar(j).round(),at=Et;if(K!==0&&(Y=w),gt.bindFramebuffer(H.FRAMEBUFFER,Y)&&gt.drawBuffers(S,Y),gt.viewport(q),gt.scissor(Z),gt.setScissorTest(at),J){let _t=Ft.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,_t.__webglTexture,K)}else if(vt){let _t=z;for(let Tt=0;Tt<S.textures.length;Tt++){let Lt=Ft.get(S.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,Lt.__webglTexture,K,_t)}}else if(S!==null&&K!==0){let _t=Ft.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,K)}U=-1};function Hh(S){let z=Ft.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=ve.textureFormatReadable(S.format),z.__typeReadable=ve.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,K,Y,J,vt,Rt,_t=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Lt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Tt);try{let Bt=S.textures[_t],Jt=Bt.format,It=Bt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let $t=Hh(Bt);if($t.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Y&&K>=0&&K<=S.height-J&&H.readPixels(z,K,Y,J,ut.convert(Jt),ut.convert(It),vt)}finally{gt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,z,K,Y,J,vt,Rt,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(z>=0&&z<=S.width-Y&&K>=0&&K<=S.height-J){let Lt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Tt);let Bt=S.textures[_t],Jt=Bt.format,It=Bt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let $t=Hh(Bt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.bufferData(H.PIXEL_PACK_BUFFER,vt.byteLength,H.STREAM_READ),H.readPixels(z,K,Y,J,ut.convert(Jt),ut.convert(It),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await df(H,ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,be),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,vt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(be),H.deleteSync(ue),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,K=0){let Y=Math.pow(2,-K),J=Math.floor(S.image.width*Y),vt=Math.floor(S.image.height*Y),Rt=z!==null?z.x:0,_t=z!==null?z.y:0;Vt.setTexture2D(S,0),gt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Rt,_t,J,vt),gt.unbindTexture()},this.copyTextureToTexture=function(S,z,K=null,Y=null,J=0,vt=0){let Rt,_t,Tt,Lt,Bt,Jt,It,$t,be,ue=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(K!==null)Rt=K.max.x-K.min.x,_t=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Lt=K.min.x,Bt=K.min.y,Jt=K.isBox3?K.min.z:0;else{let te=Math.pow(2,-J);Rt=Math.floor(S.width*te),_t=Math.floor(S.height*te),S.isDataArrayTexture?Tt=ue.depth:S.isData3DTexture?Tt=Math.floor(ue.depth*te):Tt=1,Lt=0,Bt=0,Jt=0}Y!==null?(It=Y.x,$t=Y.y,be=Y.z):(It=0,$t=0,be=0);let ce=ut.convert(z.format),Xe=ut.convert(z.type),Ct;z.isData3DTexture?(Vt.setTexture3D(z,0),Ct=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),Ct=H.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),Ct=H.TEXTURE_2D),gt.activeTexture(H.TEXTURE0),gt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let Ke=gt.getParameter(H.UNPACK_ROW_LENGTH),re=gt.getParameter(H.UNPACK_IMAGE_HEIGHT),Fn=gt.getParameter(H.UNPACK_SKIP_PIXELS),Ye=gt.getParameter(H.UNPACK_SKIP_ROWS),jr=gt.getParameter(H.UNPACK_SKIP_IMAGES);gt.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Lt),gt.pixelStorei(H.UNPACK_SKIP_ROWS,Bt),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,Jt);let pn=S.isDataArrayTexture||S.isData3DTexture,On=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let te=Ft.get(S),Be=Ft.get(z),Ci=Ft.get(te.__renderTarget),me=Ft.get(Be.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Ci.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let De=0;De<Tt;De++)pn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(S).__webglTexture,J,Jt+De),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(z).__webglTexture,vt,be+De)),H.blitFramebuffer(Lt,Bt,Lt+Rt,Bt+_t,It,$t,It+Rt,$t+_t,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||Ft.has(S)){let te=Ft.get(S),Be=Ft.get(z);gt.bindFramebuffer(H.READ_FRAMEBUFFER,C),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let Ci=0;Ci<Tt;Ci++)pn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,te.__webglTexture,J,Jt+Ci):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,te.__webglTexture,J),On?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.__webglTexture,vt,be+Ci):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,vt),J!==0?H.blitFramebuffer(Lt,Bt,Lt+Rt,Bt+_t,It,$t,It+Rt,$t+_t,H.COLOR_BUFFER_BIT,H.NEAREST):On?H.copyTexSubImage3D(Ct,vt,It,$t,be+Ci,Lt,Bt,Rt,_t):H.copyTexSubImage2D(Ct,vt,It,$t,Lt,Bt,Rt,_t);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else On?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Ct,vt,It,$t,be,Rt,_t,Tt,ce,Xe,ue.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Ct,vt,It,$t,be,ue.width,ue.height,Tt,ce,ue.data):H.texSubImage3D(Ct,vt,It,$t,be,Rt,_t,Tt,ce,Xe,ue):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,vt,It,$t,Rt,_t,ce,Xe,ue.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,vt,It,$t,ue.width,ue.height,ce,ue.data):H.texSubImage2D(H.TEXTURE_2D,vt,It,$t,Rt,_t,ce,Xe,ue);gt.pixelStorei(H.UNPACK_ROW_LENGTH,Ke),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,re),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Fn),gt.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,jr),vt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Ct),gt.unbindTexture()},this.initRenderTarget=function(S){Ft.get(S).__webglFramebuffer===void 0&&Vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Vt.setTextureCube(S,0):S.isData3DTexture?Vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Vt.setTexture2DArray(S,0):Vt.setTexture2D(S,0),gt.unbindTexture()},this.resetState=function(){D=0,B=0,F=null,gt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var jt={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},zr=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,td=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${jt.lightDecl} ${jt.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,ed=zr+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,id=`in vec4 aCol; in vec2 aUv; ${jt.lightDecl} ${jt.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5&&vLay<21.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,nd=zr+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5&&vLay<21.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,sd=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${jt.lightDecl} ${jt.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,rd=zr+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",ad=`in vec4 aRoad; uniform float uC; ${jt.lightDecl} ${jt.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,od=zr+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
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
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,ld=`in vec4 aTint; ${jt.lightDecl} ${jt.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,cd=zr+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,hd=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,ud=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var Ee={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},nl=16,sl=.336,ih=[0,.272,0],fd=[0,sl,.412],dd=[0,sl,-.578],nh=.172,rl=[.088,1.045,.168],pd=.435,md=.445,al=[.185,.475,0],gd=.3,xd=.275,ol=[.204,.95,-.562],vd=.88;var Os=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Qe=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],sh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],rh=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],kr=n=>Qe(n,1/(Math.hypot(...n)||1));var In=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]];var yd=[];function Md(n){n.forEach((t,e)=>{let i=new fe;i.setAttribute("position",new Dt(t.P,3)),i.setAttribute("normal",new Dt(t.N,4,!0)),i.setAttribute("aBone",new Dt(t.S,4)),i.setIndex(new Dt(t.I,1)),i.boundingSphere=new Xi(new W(0,.9,0),1.6),yd[e]=i})}var ah=(n=0)=>yd[n],l1=`
in vec2 aBone; uniform mat4 uB[${nl}]; ${jt.lightDecl} ${jt.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,c1=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; ${jt.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 o=vec4(col*vFog.a+vFog.rgb,1.); }`,h1=`in vec2 aBone; uniform mat4 uB[${nl}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,u1="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",Pn=class{constructor(t,e){this.group=new Ve,this.bones=new Float32Array(nl*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null}},this.mat=new ee({glslVersion:de,vertexShader:l1,fragmentShader:c1,uniforms:this.u,side:le}),this.mesh=new ne(ah(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new oe(0,1,0,0)},uK:t.shadowK},this.shadow=new ne(ah(1),new ee({glslVersion:de,vertexShader:h1,fragmentShader:u1,uniforms:this.su,transparent:!0,depthWrite:!1,side:le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:Dr,stencilRef:0,stencilZPass:Nr})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new W(...jn(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new W(.12,.125,.135),new W(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new W(1,1,1),...f1(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=d1(t.numero??"",t.nome||"")}lontano(t){let e=ah(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,s=0,r=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/sl*t)%(2*Math.PI),this.stand+=(s-this.stand)*Math.min(1,t*2.5);let a=this.bones,o=this.phase,c=this.stand,l=this.build,h=Math.sin(o)*(.012+.05*c)*Math.min(1,i/50),u=Math.abs(Math.sin(o))*.012*c,f=(Z,at,V,et,st)=>{let $=Z*16;a[$]=V[0],a[$+1]=V[1],a[$+2]=V[2],a[$+3]=0,a[$+4]=et[0],a[$+5]=et[1],a[$+6]=et[2],a[$+7]=0,a[$+8]=st[0],a[$+9]=st[1],a[$+10]=st[2],a[$+11]=0,a[$+12]=at[0],a[$+13]=at[1],a[$+14]=at[2],a[$+15]=1},d=-Math.sin(o)*.14*c,p=Math.cos(d),x=Math.sin(d),m=Z=>[Z[0]*p-Z[1]*x,Z[0]*x+Z[1]*p,Z[2]],g=m([1,0,0]),_=m([0,1,0]),E=[0,0,1];f(Ee.telaio,[0,0,0],g,_,E);let b=(Z,at,V)=>{let et=Math.cos(at),st=Math.sin(at);f(V,m(Z),g,[_[0]*et,_[1]*et,st],[-_[0]*st,-_[1]*st,et])};b(dd,-this.wheel,Ee.ruotaA),b(fd,-this.wheel,Ee.ruotaP),b(ih,-o,Ee.guarnitura);let T=rl[1]+c*.085+u,M=rl[2]-c*.2,v=vd+c*.16+Math.min(.12,e*0),A=h*.6,O=[0,Math.sin(v),-Math.cos(v)],I=[0,Math.cos(v),Math.sin(v)],k=(...Z)=>{for(let at of Z)a.fill(0,at*16,at*16+15)},P=h*.9,w=[Math.cos(P),Math.sin(P),0],C=kr(Os(O,Qe(w,sh(O,w)))),N=rh(w,C),D=[A,T,M];f(Ee.busto,D,Qe(w,l),C,Qe(N,l));let B=Z=>In(D,In(In(Qe(w,Z[0]*l),Qe(C,Z[1])),Qe(N,Z[2]*l))),F=B([0,.588,-.018]),U=.16+c*.05,G=Math.cos(U),q=Math.sin(U);f(Ee.testa,F,[1,0,0],[0,G,-q],[0,q,G]);for(let[Z,at,V,et,st]of[[-1,Ee.cosciaS,Ee.gambaS,Ee.piedeS,Math.PI],[1,Ee.cosciaD,Ee.gambaD,Ee.piedeD,0]]){let $=o+st,j=m([Z*.105,ih[1]-Math.cos($)*nh,Math.sin($)*nh]),Q=.16-.26*Math.cos($-.5)*.5-c*.05,mt=Math.cos(Q),ht=Math.sin(Q),ft=In(j,[0,.088*mt+.098*ht,.098*mt-.088*ht]);f(et,ft,[1,0,0],[0,mt,-ht],[0,ht,mt]);let Et=In(D,[Z*rl[0]*(.7+.3*l),-.012,.004]),At=_d(Et,ft,pd*1,md,[Z*.05,.25,-1]);ll(f,at,Et,At,l),ll(f,V,At,ft,.55+.45*l)}for(let[Z,at,V]of[[-1,Ee.braccioS,Ee.avambrS],[1,Ee.braccioD,Ee.avambrD]]){let et=B([Z*al[0],al[1]-.03,al[2]+.004]),st=m([Z*ol[0],ol[1],ol[2]]),$=_d(et,st,gd,xd,[Z*.75,-.55,.25]);ll(f,at,et,$,.6+.4*l),ll(f,V,$,st,1)}this.firstPerson&&k(Ee.busto,Ee.testa,Ee.braccioS,Ee.braccioD)}place(t,e,i,s,r,a,o){let c=this.group;c.position.set(t,e,i),c.rotation.set(Math.atan(a),Math.atan2(-s,-r),o,"YXZ"),c.scale.setScalar(this.size);let l=Math.hypot(1,a),h=-s*a/l,u=1/l,f=-r*a/l;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function _d(n,t,e,i,s){let r=Os(t,n),a=Math.hypot(...r),o=Qe(r,1/a);a=Math.min(a,(e+i)*.9995);let c=(e*e-i*i+a*a)/(2*a),l=Math.sqrt(Math.max(0,e*e-c*c)),h=kr(Os(s,Qe(o,sh(s,o))));return In(n,In(Qe(o,c),Qe(h,l)))}function ll(n,t,e,i,s){let r=kr(Os(e,i)),a=kr(Os([1,0,0],Qe(r,r[0]))),o=rh(a,r);n(t,e,Qe(a,s),r,Qe(o,s))}var jn=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function f1(n){let t=([a,o,c])=>.2126*a**2.2+.7152*o**2.2+.0722*c**2.2,e=[n.maglia,...n.motivo?[n.maglia2]:[]].map(a=>t(jn(a))),i=a=>{let o=t(jn(a));return Math.min(...e.map(c=>(Math.max(o,c)+.05)/(Math.min(o,c)+.05)))},s=["#ffffff","#111214","#ffd21a","#c8102e"].sort((a,o)=>i(o)-i(a))[0],r=t(jn(s))<.4;return[s,r?"#ffffff":"#111214"].map(a=>new W(...jn(a)))}function d1(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(n).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[r,a]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(r,a,3,0,7),i.fill();i.restore();let s=new Xn(e);return s.colorSpace=ui,s.anisotropy=4,s}var cl=(n,t)=>({...n,nome:(n.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var un={value:0},p1=`in vec4 aC; ${jt.lightDecl} uniform float uLit; uniform highp float uTempo; ${jt.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,m1="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",g1=[0,0,1,1],pe=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,s,r,a,o=0,c=g1){let l=this.p.length/3;this.p.push(...t,...e,...i,...s);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(a[0],a[1],a[2],o);this.u.push(c[0],c[1],c[2],c[1],c[2],c[3],c[0],c[3]),this.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,i,s,r,a,o){this.quad([t,e,a],[s,e,a],[s,r,a],[t,r,a],[0,0,1],o),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],[0,0,-1],o),this.quad([s,e,a],[s,e,i],[s,r,i],[s,r,a],[1,0,0],o),this.quad([t,e,i],[t,e,a],[t,r,a],[t,r,i],[-1,0,0],o),this.quad([t,r,a],[s,r,a],[s,r,i],[t,r,i],[0,1,0],o)}tubo(t,e,i=7,s=0){let r=this.p.length/3,a=this.i.length,o=null;t.forEach(({p:c,a:l,b:h=l},u)=>{let f=bd(Sd(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));o=bd(o?Sd(o,Ed(f,x1(o,f))):oh(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=oh(f,o);for(let p=0;p<i;p++){let x=p/i*2*Math.PI,m=Math.cos(x)*l,g=Math.sin(x)*h;this.p.push(c[0]+o[0]*m+d[0]*g,c[1]+o[1]*m+d[1]*g,c[2]+o[2]*m+d[2]*g),this.n.push(0,0,0),this.c.push(...e,s),this.u.push(0,0)}});for(let c=0;c<t.length-1;c++)for(let l=0;l<i;l++){let h=r+c*i+l,u=r+c*i+(l+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(r,a)}palla(t,e,i,s=0,r=8,a=5,o=Math.PI){let c=this.p.length/3,l=this.i.length;for(let h=0;h<=a;h++)for(let u=0;u<r;u++){let f=o*h/a,d=u/r*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,s),this.u.push(0,0)}for(let h=0;h<a;h++)for(let u=0;u<r;u++){let f=c+h*r+u,d=c+h*r+(u+1)%r;this.i.push(f,d,f+r,d,d+r,f+r)}this.liscia(c,l)}liscia(t,e){let i=this.p,s=this.n;for(let r=e;r<this.i.length;r+=3){let[a,o,c]=[this.i[r]*3,this.i[r+1]*3,this.i[r+2]*3],l=oh([i[o]-i[a],i[o+1]-i[a+1],i[o+2]-i[a+2]],[i[c]-i[a],i[c+1]-i[a+1],i[c+2]-i[a+2]]);for(let h of[a,o,c])for(let u=0;u<3;u++)s[h+u]+=l[u]}for(let r=t*3;r<s.length;r+=3){let a=Math.hypot(s[r],s[r+1],s[r+2])||1;for(let o=0;o<3;o++)s[r+o]/=a}}mesh(t,e,i={}){let s=new fe;s.setAttribute("position",new he(this.p,3)),s.setAttribute("normal",new he(this.n,3)),s.setAttribute("aC",new he(this.c,4)),s.setAttribute("uv",new he(this.u,2)),s.setIndex(this.i);let r=new ne(s,i.mat||new ee({glslVersion:de,vertexShader:p1,fragmentShader:m1,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:un},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??Mi,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(r.renderOrder=6),r}},Sd=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ed=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],x1=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],oh=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],bd=n=>Ed(n,1/(Math.hypot(...n)||1));function Ce(n,t,e,i=4){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Xn(s);return r.colorSpace=ui,r.anisotropy=i,r}var Oe=(n,t,e=!0)=>`${n} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,lh=n=>{n.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},bi=(n,t,e=0,i=0)=>(n.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),n.rotation.y=Math.atan2(-t.tx,-t.tz),n);function ch(n,t,e,i,s){let r=ie(t,e),a=(r.width||6)/2+.9,o=new pe,c=[.043,.341,.643],l=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-a-.55:a,d=f+.55;o.box(f,-.8,-.28,d,5.1,.28,l);for(let p=0;p<5;p++)o.box(f-.012,p,-.292,d+.012,p+.5,.292,c)}o.box(-a-.55,5.1,-.3,a+.55,6.45,.3,c),o.quad([-a-.4,5.2,.312],[a+.4,5.2,.312],[a+.4,6.35,.312],[-a-.4,6.35,.312],[0,0,1],[1,1,1],1),o.quad([a+.4,5.2,-.312],[-a-.4,5.2,-.312],[-a-.4,6.35,-.312],[a+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=Ce(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Oe(700,92),u.fillText(i,f/2,s?d*.42:d*.53,f-60),s&&(u.font=Oe(600,34),u.fillText(s,f/2,d*.8,f-80))});return bi(o.mesh(n,h),r)}function Ad(n,t,e,i,s,r=1){let a=ie(t,e);r<0&&(a.tx=-a.tx,a.tz=-a.tz);let o=new pe,c=[.55,.57,.59];o.box(-.035,-.6,-.03,.035,1.55,.03,c),o.box(-.36,1.2,0,.36,1.98,.04,c),o.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let l=s>=.03,h=Ce(192,208,(u,f,d)=>{u.fillStyle=l?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Oe(600,44),u.fillText("km",f/2,40),u.font=Oe(700,92),u.fillText(String(i),f/2,100,f-30),u.font=Oe(600,44),u.fillText(`${(s*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return bi(o.mesh(n,h),a,(a.width||6)/2+1.35,0)}function hh(n,t){let e=Ce(256,72,(s,r,a)=>{s.font=Oe(600,40);let o=Math.min(r-8,s.measureText(n).width+(t?s.measureText(" "+t).width*.8:0)+36);s.fillStyle="rgba(38,40,43,.78)",s.beginPath(),s.roundRect((r-o)/2,8,o,52,6),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.textAlign="left";let c=(r-o)/2+18;if(s.fillText(n,c,36),t){let l=s.measureText(n+" ").width;s.font=Oe(500,32),s.fillStyle="#c4c9ce",s.fillText(t,c+l,37)}}),i=new gr(new ws({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function Td(n){let t=()=>{let i=new pe;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>Ce(4,4,()=>{});return[t().mesh(n,e()),t().mesh(n,e(),{alpha:!0,decal:!0,side:le}),hh("","")]}var v1=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function Ei(n,t,e,i,s,r,a,o=1.15){n.font=Oe(700,r),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle";let c=Math.min(o,s/n.measureText(t).width);n.save(),n.translate(e,i+r*.05),n.scale(c,1),n.fillText(t,0,0),n.restore()}function hl(n,t,e,i,s){let r=t.fondo==="#0b57a4";n.fillStyle=r?"#fff":"#0b57a4",n.beginPath(),n.roundRect(e,i,s,s,s*.14),n.fill(),Ei(n,"P",e+s/2,i+s/2,s,s*.92,r?"#0b57a4":"#fff")}function wd(n,t,e,i,s,r){n.strokeStyle=r,n.lineWidth=Math.max(2,s*.1),n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(t,e);for(let[a,o]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])n.lineTo(t+i*a,e+s*.6*o);n.stroke()}function Bs(n,t,e,i,s,r){let a=v1[(t%4+4)%4],o=a.segno==="P",c=s/r;if(n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle=a.fondo,n.fillRect(e,i,s,r),c>4){let l=o?r*.74:0,h=r*.13;o&&(hl(n,a,e+h*2,i+h,l),hl(n,a,e+s-h*2-l,i+h,l));let u=l+h*4,f=s-2*u,d=a.corto.join(" ");t%4===0?(Ei(n,a.corto[0],e+s*.27,i+r/2,s*.47,r*.86,a.testo),Ei(n,a.corto[1],e+s*.76,i+r/2,s*.42,r*.86,a.forte)):Ei(n,d,e+s/2,i+r/2,f,r*.86,a.testo)}else if(c<1)o?(hl(n,a,e+s*.29,i+r*.09,s*.42),Ei(n,a.righe[0],e+s/2,i+r*.5,s*.88,r*.155,a.testo,1),Ei(n,a.righe[1],e+s/2,i+r*.65,s*.88,r*.17,a.testo,1),n.fillStyle=a.testo,n.fillRect(e,i+r*.8,s,r*.2),Ei(n,a.sotto||"P",e+s/2,i+r*.9,s*.84,r*.13,a.fondo,1)):(wd(n,e+s*.08,i+r*.22,s*.84,r*.17,a.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>Ei(n,h,e+s/2,i+r*(.42+u*.125),s*.86,r*.135,u>1?a.forte:a.testo,1)),n.fillStyle=a.testo,n.fillRect(e,i+r*.875,s,r*.125),Ei(n,a.sotto,e+s/2,i+r*.9375,s*.92,r*.07,a.fondo,1));else{let l=a.sotto?r*.23:0,h=r-l,u=o?Math.min(h*.7,s*.27):0,f=o?e+s*.05+u:e,d=e+s-f;o?hl(n,a,e+s*.045,i+(h-u)/2,u):(n.globalAlpha=.3,wd(n,e,i+h*.6,s,h*.72,a.forte),n.globalAlpha=1),Ei(n,a.righe[0],f+d/2,i+h*.29,d*.9,h*.44,a.testo),Ei(n,a.righe[1],f+d/2,i+h*.72,d*.9,h*.44,a.forte),l&&(n.fillStyle=a.testo,n.fillRect(e,i+h,s,l),Ei(n,a.sotto,e+s/2,i+h+l/2,s*.93,l*.78,a.fondo==="#ffcc00"?"#ffcc00":a.fondo))}n.restore()}var Rd={poster:n=>[n%2*512,Math.floor(n/2)*256,512,256],manifesto:n=>[n*256,512,256,384],transenna:n=>[n*256,900,256,100]},Cd=n=>{for(let t of Object.values(Rd))for(let e=0;e<4;e++)Bs(n,e,...t(e))},zs=(n,t)=>{let[e,i,s,r]=Rd[n]((t%4+4)%4),a=1.5;return[(e+a)/1024,1-(i+r-a)/1024,(e+s-a)/1024,1-(i+a)/1024]};var Ai=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},ts=n=>{let t=(n||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function Bd(n){let t=Math.max(1,Math.round(4/n.ds)),e=[],i=[],s=n.length,r=n.closed&&s<2500,a=u=>Math.max(0,Math.min(n.n-1,Math.round(u/n.ds))),o=u=>n.G[a(u)]>.035;if(n.circuito){for(let u=60,f=0;u<s-60;u+=270){let d=a(u);n.F[d]&Qs||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(r){for(let u of[.1,.36,.62,.87])i.push({s:s*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<s-60;f++){let d=a(u);!(n.F[d]&Qs)&&n.T[d]!==Kh.sterrato&&i.push({s:u,v:f}),u+=n.F[d]&js?130:(o(u)?190:330)+Ai(f)*90}for(let u=115,f=0;u<s-70;f++){let d=Math.round(a(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*n.ds,x=p%1e3;d<n.n-8*t&&x>26&&x<974&&!(n.F[d]&(Qs|js))&&e.push({i:d,s:p,v:e.length,lato:Ai(f+50)<.68?1:-1}),u=p+(n.E?150:o(p)?210:340)+Ai(f+9)*(n.E?60:110)}if(n.E){let u=e.filter((x,m)=>m%4!==2),f=e.filter((x,m)=>m%4===2).map((x,m)=>({...x,v:1e3+m,pub:m%4})),d=[];Pl.forEach(([x,m],g)=>{let _=1e9,E=-1,b=n.frame.x(x),T=n.frame.z(m);for(let M=4;M<n.n-4;M++)if(n.E[M]){let v=Math.hypot(n.X[M]-b,n.Z[M]-T);v<_&&(_=v,E=M)}E>=0&&_<60&&d.push({i:E,s:E*n.ds,v:2e3+g,arco:g,lato:1})});let p=x=>d.every(m=>Math.abs(m.s-x.s)>34);return{cart:[...u.filter(p).map((x,m)=>({...x,v:m})),...f.filter(p),...d],scritte:i}}let c=u=>{let f=u*n.ds%1e3;return u>0&&u<n.n-8*t&&f>26&&f<974&&!(n.F[u]&(Qs|js))},l=e.slice(),h=0;for(let u=0;u+1<l.length;u++){let f=l[u].i,d=l[u+1].i;if((d-f)*n.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,c(p)&&(e.push({i:p,s:p*n.ds,v:1e3+h,pub:h%4,lato:Ai(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var ul="#0b57a4",Id="#f7c600",fl="#c8102e",Ln="#1b1d1f",Pd="#f3efe4";function Ge(n,t,e,i,s,r,a,o=1.25){n.font=Oe(700,r),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle";let c=Math.min(o,s/n.measureText(t).width);n.save(),n.translate(e,i),n.scale(c,1),n.fillText(t,0,0),n.restore()}function ti(n,t,e,i,s,r,a,o=1){n.font=Oe(700,r),n.textAlign="left",n.textBaseline="middle";let c=[...t],l=c.map(d=>n.measureText(d).width),h=l.reduce((d,p)=>d+p,0),u=Math.min(1.35,s/h),f=-h/2;n.save(),n.translate(e,i),n.scale(u,1),n.fillStyle=n.strokeStyle=a,n.lineJoin="round",c.forEach((d,p)=>{let x=Ai(p*3+o*17),m=Ai(p*5+o*31);n.save(),n.translate(f+l[p]/2,(x-.5)*r*.07),n.rotate((m-.5)*.1),n.lineWidth=r*(.02+.035*x),n.globalAlpha=.9+.1*m,n.fillText(d,-l[p]/2,0),n.strokeText(d,-l[p]/2,0),n.restore(),f+=l[p]}),n.restore()}var Gr=(n,t,e,i)=>{n.beginPath(),n.moveTo(t,e+i),n.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),n.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),n.fill()},Ld=(n,t,e,i,s)=>{for(let r=0;r<9;r++){let a=t+i*(r+.5)/9,o=n.createLinearGradient(a-i/18,0,a+i/18,0);o.addColorStop(0,"rgba(60,54,44,0)"),o.addColorStop(.5,`rgba(60,54,44,${.06+.07*Ai(r)})`),o.addColorStop(1,"rgba(60,54,44,0)"),n.fillStyle=o,n.fillRect(a-i/18,e,i/9,s)}},Ie=1024,zd={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},Qn=n=>{let[t,e,i,s]=zd[n],r=1.5;return[(t+r)/Ie,1-(e+s-r)/Ie,(t+i-r)/Ie,1-(e+r)/Ie]};function _1(n){return Ce(Ie,Ie,t=>{let e=(a,o)=>{let[c,l,h,u]=zd[a];t.save(),t.beginPath(),t.rect(c,l,h,u),t.clip(),t.translate(c,l),o(h,u),t.restore()},i=(a,o,c)=>{t.fillStyle=a,t.fillRect(0,0,o,c)};e("c0",(a,o)=>{i(ul,a,o),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,a-26,o-26,18),t.stroke(),n?(Ge(t,"FORZA",a/2,58,a-90,62,"#fff"),Ge(t,n+"!",a/2,139,a-66,132,"#fff",1.5)):Ge(t,"FORZA!",a/2,o/2+6,a-80,170,"#fff",1.5)}),e("c1",(a,o)=>{i(Id,a,o),t.fillStyle=Ln;for(let c of[0,a-58]){t.save(),t.beginPath(),t.rect(c,0,58,o),t.clip();for(let l=-80;l<o+60;l+=54)t.beginPath(),t.moveTo(c,l+58),t.lineTo(c+58,l),t.lineTo(c+58,l+27),t.lineTo(c,l+85),t.fill();t.restore()}n?(Ge(t,"VAI",a/2,60,330,76,Ln),Ge(t,n,a/2,145,a-142,128,Ln,1.5)):Ge(t,"VAI COS\xCC",a/2,o/2+6,a-150,170,Ln,1.5)}),e("c2",(a,o)=>{i("#fbfaf6",a,o),["#0a8a4e","#fbfaf6",fl].forEach((c,l)=>{t.fillStyle=c,t.fillRect(l*a/3,o-30,a/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,o-32,a,2),n?(Ge(t,`DAI ${n}`,a/2,62,a-44,104,fl,1.4),Ge(t,"DAI DAI DAI!",a/2,142,a-60,78,Ln,1.3)):Ge(t,"DAI DAI DAI!",a/2,o/2-8,a-60,150,fl,1.5)}),e("c3",(a,o)=>{i("#e6408f",a,o),t.fillStyle="rgba(255,255,255,.16)";for(let c=0;c<12;c++){t.beginPath(),t.moveTo(a/2,o*1.2);let l=Math.PI*(1+c/12),h=l+Math.PI/24;t.lineTo(a/2+Math.cos(l)*600,o*1.2+Math.sin(l)*600),t.lineTo(a/2+Math.cos(h)*600,o*1.2+Math.sin(h)*600),t.fill()}n?(Ge(t,"GRANDE",a/2,58,a-110,72,"#fff"),Ge(t,n,a/2,143,a-56,134,"#fff",1.5)):Ge(t,"SPINGI!",a/2,o/2+6,a-80,170,"#fff",1.5)}),e("l0",(a,o)=>{i(Pd,a,o),Ld(t,0,0,a,o),n?(ti(t,n,a/2,50,a-40,92,"#14509a",2),ti(t,"NON MOLLARE",a/2,120,a-60,62,"#14509a",5)):ti(t,"NON MOLLARE",a/2,o/2+4,a-40,112,"#14509a",2)}),e("l1",(a,o)=>{i(Pd,a,o),Ld(t,0,0,a,o),n?(ti(t,"TUTTI CON",a/2-30,42,a-190,60,Ln,7),ti(t,n,a/2,110,a-40,92,"#b3122a",9),t.fillStyle="#b3122a",Gr(t,a-62,42,24)):ti(t,"SEI TUTTI NOI",a/2,o/2+4,a-40,108,"#b3122a",9)}),e("arco",(a,o)=>{i("#fbfaf6",a,o),t.fillStyle=ul,t.fillRect(0,0,a,11),t.fillRect(0,o-11,a,11),Ge(t,n?`${n}, SEI TUTTI NOI!`:"NON SI MOLLA!",a/2,o/2+5,a-60,112,ul,1.4)});let s=n?[["W",n],[n,null],["SPINGI",n],["DAI",n]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],r=[["#ffffff",fl],["#ffd6e6","#b3122a"],["#ffe14a",Ln],["#d9f1ff","#14509a"]];s.forEach(([a,o],c)=>e("m"+c,(l,h)=>{i(r[c][0],l,h);let u=r[c][1];o?(ti(t,a,l/2,48,l-60,72,u,c+3),ti(t,o,l/2,118,l-26,84,u,c+13)):(ti(t,a,l/2,56,l-26,88,u,c+3),t.fillStyle=u,Gr(t,l/2,126,26))})),[[ul,"#fff"],[Id,Ln]].forEach(([a,o],c)=>e("b"+c,(l,h)=>{i(a,l,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),Ge(t,n||(c?"VAI!":"FORZA"),l/2+16,h/2+5,l-96,116,o,1.5)}))},4)}var y1=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],M1=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],S1=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],uh=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function b1(n){return Ce(Ie,Ie,t=>{let e=Ie/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",y1.forEach((i,s)=>{let r=s?i:n;if(!r)return;let a=s%4*e,o=Math.floor(s/4)*e;if(t.save(),t.beginPath(),t.rect(a+2,o+2,e-4,e-4),t.clip(),t.translate(a+e/2,o+e/2),r==="\u2665")Gr(t,0,4,84);else if(r==="^"){t.lineWidth=30;for(let c of[-70,0,70])t.beginPath(),t.moveTo(-84,c+34),t.lineTo(0,c-26),t.lineTo(84,c+34),t.stroke()}else t.font=Oe(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(r).width),1.06),t.fillText(r,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*Ie,Math.random()*Ie,1+Math.random()*3,1+Math.random()*7)},8)}var di=[1,1,1],Gs=[.6,.62,.64],E1=[.62,.5,.36],A1=(n,t,e,i,s,r,a,o=1)=>{n.quad([t,e,r],[i,e,r],[i,s,r],[t,s,r],[0,0,1],di,o,a),n.quad([i,e,r-.03],[t,e,r-.03],[t,s,r-.03],[i,s,r-.03],[0,0,-1],di,o,a)};function dh(n,t,e,i,s,r,a,o,c=9){for(let l=0;l<c;l++){let h=l/c,u=(l+1)/c,f=x=>t+(i-t)*x,d=x=>a[0]+(a[2]-a[0])*x,p=6+o;n.quad([f(h),e,r],[f(u),e,r],[f(u),s,r],[f(h),s,r],[0,0,1],di,p,[d(h),a[1],d(u),a[3]]),n.quad([f(u),e,r-.02],[f(h),e,r-.02],[f(h),s,r-.02],[f(u),s,r-.02],[0,0,-1],di,p,[d(1-u),a[1],d(1-h),a[3]])}}var ml=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),Nd=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(ml),Dd=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(ml),Ud=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(ml),Fd=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(ml);function dl(n,t,e,i,s,r,a=1){let o=s==="lato"?0:2+Math.min(.98,r),c=g=>Ai(i*13+g),l=Nd[Math.floor(c(1)*Nd.length)],h=Dd[(i*4+Math.floor(c(2)*3))%Dd.length],u=Ud[(i*2+Math.floor(c(3)*2))%Ud.length],f=Fd[Math.floor(c(4)*Fd.length)],d=.94+.12*c(5),p=.92+.2*c(6),x=(g,_,E)=>[t+g*p,_*d,e+E],m=(g,_,E)=>n.tubo(g,_,E,o);for(let g of[-1,1])m([{p:x(g*.1,.1,0),a:.052},{p:x(g*.095,.48,.02),a:.062},{p:x(g*.085,.9,0),a:.088}],u,6),m([{p:x(g*.1,.05,-.08),a:.045},{p:x(g*.105,.045,.06),a:.05},{p:x(g*.11,.03,.17),a:.03}],[.9,.9,.88],5);m([{p:x(0,.84,0),a:.175,b:.12},{p:x(0,1.02,0),a:.165,b:.115},{p:x(0,1.24,0),a:.2,b:.125},{p:x(0,1.4,0),a:.205,b:.105},{p:x(0,1.47,0),a:.1,b:.075}],h,8),m([{p:x(0,1.44,0),a:.052},{p:x(0,1.56,.01),a:.05}],l,6),n.palla(x(0,1.645,.015),[.088,.115,.1],l,o),n.palla(x(0,1.668,-.008),[.099,.115,.108],f,o,8,3,Math.PI*.52);for(let g of[-1,1]){let[_,E]=s==="su"?[[g*.33,1.58,.03],[g*(.27+.12*c(7)),1.86,.07]]:s==="cartello"?[[g*.31,1.5,.1],[g*.3,1.8,.13]]:s==="mani"?[[g*.27,1.22,.14],[g*.045,1.38,.3]]:g===a?[[g*.31,1.4,.1],[g*.37,1.64,.12]]:[[g*.25,1.17,.05],[g*.19,1.02,.18]];m([{p:x(g*.185,1.39,0),a:.058},{p:x(..._),a:.045}],h,6),m([{p:x(..._),a:.042},{p:x(...E),a:.033}],l,5),n.palla(x(E[0],E[1]+.035,E[2]),[.042,.05,.036],l,o,5,4)}}var fh=(n,t,e,i=-.1,s=.035,r=Gs)=>n.box(t-s,-.5,i-s,t+s,e,i+s,r),T1={cartellone(n,t,e){let i=Math.min(t*.05,t*3.25),s=i+3.2;fh(n,i+.35,2.05),fh(n,s-.35,2.05),n.box(i-.04,.7,-.055,s+.04,2.13,-.012,Gs),n.quad([i,.74,.005],[s,.74,.005],[s,2.09,.005],[i,2.09,.005],[0,0,1],di,1,Qn("c"+e%4)),n.quad([s,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[s,2.09,-.15],[0,0,-1],di,1,Qn("c"+(e+1)%4))},lenzuolo(n,t,e){let i=t*1.65;dl(n,i-1.6,-.06,e*7+1,"lato",0,1),dl(n,i+1.6,-.06,e*7+2,"lato",0,-1),dh(n,i-1.36,.86,i+1.36,1.72,.05,Qn("l"+e%2),.45),e%3&&dl(n,i+.2,-.75,e*7+3,"su",Ai(e))},tifosi(n,t,e){let i=3+e%2;for(let s=0;s<i;s++){let r=t*(.45+s*.78),a=(Ai(e*5+s)-.5)*.7,o=Ai(e*3+s),c=s===1||s===3&&e%3===0;if(dl(n,r,a,e*11+s,c?"cartello":Ai(e+s*7)<.55?"su":"mani",o),c){let h=a+.16,u=Qn("m"+(e+s)%4),f=4+Math.min(.98,o);n.quad([r-.46,1.74,h],[r+.46,1.74,h],[r+.46,1.74+.6,h],[r-.46,1.74+.6,h],[0,0,1],di,f,u),n.quad([r+.46,1.74,h-.012],[r-.46,1.74,h-.012],[r-.46,1.74+.6,h-.012],[r+.46,1.74+.6,h-.012],[0,0,-1],E1,2+Math.min(.98,o))}}},bandiere(n,t,e){for(let i=0;i<2;i++){let s=t*(.7+i*1.7),r=Qn("b"+(e+i)%2);fh(n,s-.36,3.5,0,.018,[.2,.21,.22]);let o=7,c=l=>.72*(l>.82?Math.sqrt(Math.max(0,1-((l-.82)/.18)**2))*.8+.2:1);for(let l=0;l<o;l++){let h=l/o,u=(l+1)/o,f=x=>.62+2.86*x,d=x=>r[0]+(r[2]-r[0])*x,p=x=>s-.34+c(x);for(let x of[1,-1]){let m=[[s-.34,f(h),x*.006],[p(h),f(h),x*.006],[p(u),f(u),x*.006],[s-.34,f(u),x*.006]],g=x>0?m:[m[1],m[0],m[3],m[2]],_=n.p.length/3;n.quad(...g,[0,0,x],di,6.4);let E=(v,A)=>r[3]-(r[3]-r[1])*(x>0?v:1-v),b=c(h)/.72,T=c(u)/.72,M=x>0?[[d(h),E(0)],[d(h),E(b)],[d(u),E(T)],[d(u),E(0)]]:[[d(h),E(b)],[d(h),E(0)],[d(u),E(0)],[d(u),E(T)]];n.u.splice(_*2,8,...M.flat())}}}}},Od=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function kd(n,t,e,i,s,r=a=>Qn("c"+(e+a+4)%4)){for(let a=-1;a<=1;a++){let o=a*2.36,c=o-1.14,l=o+1.14,h=r(a);n.box(c,1.02,-.02,l,1.07,.02,Gs);for(let u of[c,l-.04])n.box(u,0,-.02,u+.04,1.04,.02,Gs),n.box(u,0,-.27,u+.04,.035,.27,Gs);A1(n,c+.05,.14,l-.05,1,.035,h),n.quad([l-.05,.14,-.035],[c+.05,.14,-.035],[c+.05,1,-.035],[l-.05,1,-.035],[0,0,-1],di,1,h)}}var ph=[.4,.43,.46],w1=[.52,.55,.58];function Gd(n,t,e,i,s,r){n.quad([t,e,0],[i,e,0],[i,s,0],[t,s,0],[0,0,1],di,1,r);let a=.07;n.box(t-a,e-a,-.12,i+a,s+a,-.015,w1)}function R1(n,t,e){let i=t*3.1,s=[.36,.39,.42];Gd(n,i-3,2.1,i+3,5.1,zs("poster",e));for(let r of[-1.9,1.9])n.box(i+r-.11,-.8,-.34,i+r+.11,5,-.12,s);for(let r of[-2,0,2])n.box(i+r-.02,5.17,-.1,i+r+.02,5.3,.62,s),n.box(i+r-.16,5.22,.5,i+r+.16,5.31,.7,[.9,.9,.86])}function C1(n,t,e){let i=t*1.7;Gd(n,i-1.6,.8,i+1.6,2.4,zs("poster",e));for(let s of[-1.1,1.1])n.box(i+s-.04,-.5,-.2,i+s+.04,2.35,-.12,ph)}function I1(n,t,e){let i=t*.75,s=zs("manifesto",e),r=zs("manifesto",e+1);n.box(i-.68,.42,-.1,i+.68,2.52,.1,ph),n.box(i-.45,-.4,-.08,i+.45,.42,.08,ph),n.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],di,1,s),n.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],di,1,r)}function P1(n,t){kd(n,0,0,0,0,e=>zs("transenna",t+e+4))}var Qi=null;function mh(n,t){let e=ts(t);if(Qi?.N===e)return Qi;Qi?.tc.dispose(),Qi?.tv.dispose(),Qi={N:e,tc:_1(e),tv:b1(e),tp:Qi?.tp||Ce(Ie,Ie,Cd,8)};for(let i of[Qi.tc,Qi.tv,Qi.tp])n.renderer.initTexture(i);return Qi}var ks=null,L1=[["#7f1a2b","#f3ead8"],["#0b57a4","#ffffff"],["#c8202a","#ffffff"],["#138a56","#ffffff"],["#f7c600","#1b1d1f"],["#0b57a4","#ffd21a"],["#ffffff","#c8202a"],["#17181b","#f4f5f6"]];function gh(n,t){return ks?.N===t||(ks?.t.dispose(),ks={N:t,t:Ce(Ie,Ie,e=>Pl.forEach(([,,i,s],r)=>{let a=r*128,[o,c]=L1[r];e.fillStyle=o,e.fillRect(0,a,Ie,128),e.fillStyle=c,e.fillRect(0,a+7,Ie,4),e.fillRect(0,a+117,Ie,4),Ge(e,t?i.replace("{N}",t):s,Ie/2,a+67,Ie-60,96,c,1.5)}),4)},n.renderer.initTexture(ks.t)),ks.t}var pl=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:s,tc:r,tv:a,tp:o}=mh(t,i);this.N=s;let c=()=>{let f=new pe;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],di,1),f},l=c().mesh(t.light,r,{lit:.74}),h=c().mesh(t.light,a,{alpha:!0,decal:!0,side:le});this.mc=l.material,this.mv=h.material;let u=c().mesh(t.light,o,{lit:.72});if(this.mp=u.material,e.E){let f=c().mesh(t.light,gh(t,s),{lit:.72});this.ma=f.material,f.geometry.dispose()}for(let f of[l,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,s=this.w.posti.size;if(i===this.qui&&s===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=s,this.ep=this.w.epoch;let r=this.route.length,a=o=>this.route.closed?Math.min(Math.abs(o),r-Math.abs(o)):Math.abs(o);this.cura("s",this.piano.scritte,130,170,t,e,a,o=>this.scritta(o,e)),this.cura("c",this.piano.cart,330,380,t,e,a,o=>{let c=this.w.posti.get(o.v);return c?this.cartello(o,c,e):null})}cura(t,e,i,s,r,a,o,c){for(let l of e){let h=t+l.v,u=this.vivi.get(h),f=o(l.s-r);if(u&&(f>s||u.dir!==a)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=c(l);d&&(d.dir=a,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let s=this.N?M1:S1,r=s[e%s.length],a=r.length*4,o=3.3*r.length,c=ie(this.route,t).width||6,l=c>5?Math.min(3.1,c*.44):Math.min(3.1,c*.8),h=c>5?1.35:0,u=[],f=new pe,d=this.route,p=d.length;for(let _=0;_<=a;_++){let E=t+i*o*_/a;E=d.closed?(E%p+p)%p:Math.max(0,Math.min(p,E));let b=ie(d,E),T=b.tx*i,M=b.tz*i;for(let v of[-l/2,l/2])u.push([b.x-M*(h+v),b.y+.012+(b.flags&js?.04:0),b.z+T*(h+v)])}let x=u[0],m=uh[e%uh.length];for(let _=0;_<a;_++){let E=r[_>>2],b=E%4/4,T=1-(Math.floor(E/4)+1)/4,M=_%4/4,v=[b,T+M/4,b+.25,T+(M+.25)/4],A=[u[_*2],u[_*2+1],u[_*2+3],u[_*2+2]].map(O=>[O[0]-x[0],O[1]-x[1],O[2]-x[2]]);f.quad(...A,[0,1,0],E===9?[.86,.16,.24]:E===0||r.length<3?m:uh[0],1,v)}let g=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return g.position.set(...x),g}cartello({i:t,s:e,v:i,pub:s,arco:r},[a,o,c],l){let h=ie(this.route,e),u=new pe,f=l*a,d=(h.width||6)/2;if(l<0&&(h.tx=-h.tx,h.tz=-h.tz),s!==void 0){let x=bi((o===1?P1(u,s):o===3?R1(u,f,s):o===4?I1(u,f,s):C1(u,f,s),u.mesh(this.w.light,null,{mat:this.mp})),h,f*(d+(o===1?.55:o===3?1.5:.75)),c-h.y);return x.rotation.y-=f*(o===1?Math.PI/2:.2),x}if(r!==void 0){let x=d+.75,m=[.86,.87,.88],g=1-r/8,_=[.002,g-.123,.998,g-.002];for(let E of[-1,1])u.box(E*x-.11,-.8,-.11,E*x+.11,6.75,.11,m),u.box(E*x-.55,-.1,-.4,E*x+.55,.32,.4,[.3,.32,.35]);return dh(u,-x+.11,5.05,x-.11,6.6,.08,_,.25,16),bi(u.mesh(this.w.light,null,{mat:this.ma}),h,0,0)}if(o===2){let x=d+.95;for(let m of[-1,1])u.box(m*x-.05,-.8,-.05,m*x+.05,5.95,.05,Gs);return dh(u,-x+.05,4.75,x-.05,5.85,.06,Qn("arco"),.35,14),bi(u.mesh(this.w.light,null,{mat:this.mc}),h,0,0)}if(o===1){kd(u,f,i);let x=bi(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.55),c-h.y);return x.rotation.y-=f*Math.PI/2,x}T1[Od[i%Od.length]](u,f,i);let p=bi(u.mesh(this.w.light,null,{mat:this.mc}),h,f*(d+.75),c-h.y);return p.rotation.y-=f*.2,p}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose(),this.ma?.dispose()}};Zt.enabled=!1;var Hs=n=>new W(...jn(n)),xh=(n,t)=>Hs(n).multiplyScalar(t),Hd="palmride.nitida.",Vd="palmride.ritmo";for(let n of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+n)}catch{}var Wd=n=>{try{return localStorage.getItem(n)}catch{return null}},qd=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},vh=(n,t=1)=>(n.format=hi,n.wrapS=n.wrapT=yn,n.magFilter=ze,n.minFilter=Zi,n.generateMipmaps=!0,n.anisotropy=t,n),N1=(n,t)=>n.groupOrder-t.groupOrder||n.renderOrder-t.renderOrder||n.z-t.z||n.id-t.id,Xd=n=>new Promise(t=>setTimeout(t,n)),_h=class{constructor(t,e,{quality:i="auto",rate:s="auto",hz:r=60}={}){this.call=e,this.canvas=t;let a=this.renderer=new tl({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});a.outputColorSpace=Vn,a.autoClear=!1,a.info.autoReset=!1,a.shadowMap.enabled=!1,a.setOpaqueSort(N1),a.debug.checkShaderErrors=!1,this.scene=new Sn,this.scene.matrixWorldAutoUpdate=!0,this.camera=new He(56,1.6,.3,46e3),this.noise=vh(new Rs(null,256,256)),this.fac=vh(new Wn(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,Md(f.corpi)});let o=f=>({value:f}),c=()=>new W;this.light={uSun:o(c()),uSunCol:o(c()),uSky:o(c()),uGnd:o(c()),uFog:o(c()),uFogSun:o(c()),uFogK:o(new kt)},this.shadowK=o(.4),this.night=o(0),this.shared={light:this.light,shadowK:this.shadowK};let l=(f,d,p,x={})=>new ee({glslVersion:de,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},...x});this.matObj=l(id,nd,{uFac:o(this.fac),uNight:this.night}),this.festa=o(new W(0,0,.03)),this.tempo=un,this.gente=vh(new ke,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=_i,this.matFolla=l(sd,rd,{uMap:o(this.gente),uTempo:un,uFesta:this.festa}),this.matFar=l(ld,cd,{uNoise:o(this.noise),uOff:o(new kt)}),this.sky=new ne(D1(),new ee({glslVersion:de,vertexShader:hd,fragmentShader:ud,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:o(c()),uHor:o(c()),uDisc:o(c()),uNoise:o(this.noise),uT:o(0),uCloud:o(0)},side:We,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=l,this.U=o,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.arrivi=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=a.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=Wh(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new qh,this.rhythm.hz=r,this.regia=new Xh,this.rate=s,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=Cl[t]||Cl.mattina,i=Yh(t),s=this.light;this.lightName=t,this.sunV=i,s.uSun.value.set(i.x,i.y,i.z),s.uSunCol.value.copy(xh(...e.sun)),s.uSky.value.copy(xh(...e.sky)),s.uGnd.value.copy(xh(...e.gnd)),s.uFog.value.copy(Hs(e.fog)),s.uFogSun.value.copy(Hs(e.fogSun)),s.uFogK.value.set(...e.haze);let r=this.sky.material.uniforms;r.uTop.value.copy(Hs(e.top)),r.uHor.value.copy(Hs(e.hor)),r.uDisc.value.copy(Hs(e.disc)),r.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,s]=(Wd(Vd)||"").split("@"),r=this.rate==="auto"&&Date.now()-s<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:r,tentativi:r===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let a=+Wd(Hd+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,a||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,s=this.canvas;(s.width!==Math.floor(t*this.scale)||s.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=Bd(t),this.quote=t.H,this.firma=i;let s=++this.epoch,r=t.frame,a=this.sunV,o=h=>Float64Array.from(h),c={n:t.n,ds:t.ds,known:t.known,X:o(t.X),Z:o(t.Z),H:o(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F),V:t.V&&Uint8Array.from(t.V),E:t.E&&Uint8Array.from(t.E),U:t.U&&Float32Array.from(t.U)},l=2*Math.PI*6378137/2**17;return this.C=l*r.k,this.cx0=(r.mx0+Math.PI*6378137)/l,this.cy0=(Math.PI*6378137-r.my0)/l,this.avvio=this.call("world",{epoch:s,lon0:r.lon0,lat0:r.lat0,route:c,sun:{dx:-a.x/Math.hypot(a.x,a.z),dz:-a.z/Math.hypot(a.x,a.z),cot:a.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,s){let r=++this.turno,a=async()=>{for(;r===this.turno&&!s();)await Xd(400);return r!==this.turno};await this.trame;let o=`${+!!t.zone.length}${+!!t.circuito}${+!!t.E}`;if((this.provini||={})[o]||(this.provini[o]=i(this,t),await this.renderer.compileAsync(this.provini[o],this.camera)),await a())return!1;this.setLight(e),await this.start(t);let c=ie(t,0);this.camera.position.set(c.x-c.tx*5,c.y+2,c.z-c.tz*5),this.camera.lookAt(c.x+c.tx*9,c.y+1,c.z+c.tz*9);let l=!1;for(let h=0;h<2e3;h++){if(await a())return!1;if(this.stream(c.x,c.z,c.tx,c.tz),this.integrate(1),this.fresh.length){if(!l&&this.cells.size>2&&(l=!0,await this.renderer.compileAsync(this.scene,this.camera),r!==this.turno))return!1;this.carica()}if(this.missing===0&&this.orizzonte&&!this.ready.length)return!0;await Xd(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new oe),i=this.deposito||=new Sn;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let r of t.meshes)this.scene.remove(r),r.geometry.dispose(),r.material!==this.matObj&&r.material!==this.matFolla&&(r.material.uniforms.uMap.value=null,this.liberi[r.renderOrder===10?"suolo":"strada"].push(r.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,s=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);s.length<10?s.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,s){if(!this.route||!this.C)return;let r=Math.ceil(this.radius/this.C)+1,a=Math.floor(t/this.C+this.cx0),o=Math.floor(e/this.C+this.cy0),c=[];for(let f=-r;f<=r;f++)for(let d=-r;d<=r;d++){let p=a+d,x=o+f,[m,g]=this.cellCenter(p,x),_=m-t,E=g-e,b=Math.hypot(_,E);if(b>this.radius+this.C*.4)continue;let T=p+"/"+x;this.cells.has(T)||this.pending.has(T)||c.push([b<this.C?b-1e4:b*(1.25-.55*(_*i+E*s)/(b||1)),p,x,T])}c.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of c){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let x=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:x}).then(m=>{if(x!==this.epoch){m.bitmap?.close?.();return}if(this.volo--,m.error||m.stale){this.pending.delete(p),m.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,m])})}let l=0;for(let f of c)this.pending.has(f[3])||l++;this.missing=l+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,x]=f.split("/"),[m,g]=this.cellCenter(+p,+x);Math.hypot(m-t,g-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240||!this.far&&u-this.farKo>2e4)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+s*120;this.call("far",{x:d,z:p,epoch:f}).then(x=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!x.error&&!x.stale&&!x.fail?this.setFar(x):this.farKo=performance.now())})}}setFar(t){let e=new fe;e.setAttribute("position",new Dt(t.P,3)),e.setAttribute("normal",new Dt(t.N,4,!0)),e.setAttribute("aTint",new Dt(t.C,4,!0)),e.setIndex(new Dt(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new ne(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),Yd(this.far)}get orizzonte(){return!!this.far||!!this.farAt&&!this.farBusy}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,s]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?s.bitmap.close?.():this.addCell(i,s)}}tela(t){let e=t.bitmap.width,s=this.liberi.tele.get(e)?.pop();return s?s.source.data=t.bitmap:(s=new ke(t.bitmap),s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=!0,s.minFilter=Zi,s.magFilter=ze),s.anisotropy=t.dist<26?4:this.tier?2:1,s.needsUpdate=!0,s}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},s=e.C,r=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let a=1e9,o=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let x=e.ground.P[p];x<a&&(a=x),x>o&&(o=x)}let c=new Xi(new W(s/2,(a+o)/2+8,s/2),Math.hypot(s*.72,(o-a)/2+24)),l=p=>(p%72+72)%72,h=(p,x,m)=>{p.boundingSphere=c;let g=new ne(p,x);g.position.set(e.ox,0,e.oz),g.renderOrder=m,g.frustumCulled=!1,Yd(g),this.scene.add(g),i.meshes.push(g),this.fresh.push(g)},u=new fe;u.setAttribute("position",new Dt(e.ground.P,3)),u.setAttribute("normal",new Dt(e.ground.N,4,!0)),u.setAttribute("aTint",new Dt(e.ground.C,4,!0)),u.setIndex(new Dt(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(td,ed,{uMap:f(null),uNoise:f(this.noise),uC:f(s),uOff:f(new kt)},{side:le});if(d.uniforms.uMap.value=r,d.uniforms.uC.value=s,d.uniforms.uOff.value.set(l(e.ox),l(e.oz)),h(u,d,10),e.objects){let p=e.objects,x=new fe;x.setAttribute("position",new Dt(p.P,3)),x.setAttribute("normal",new Dt(p.N,4,!0)),x.setAttribute("aCol",new Dt(p.C,4,!0)),x.setAttribute("aUv",new Dt(p.U,2)),x.setIndex(new Dt(p.I,1)),h(x,this.matObj,2)}if(e.folla){let p=e.folla,x=new fe;x.setAttribute("position",new Dt(p.P,3)),x.setAttribute("normal",new Dt(p.N,4,!0)),x.setAttribute("aCol",new Dt(p.C,4,!0)),x.setAttribute("aUv",new Dt(p.U,2)),x.setIndex(new Dt(p.I,1)),h(x,this.matFolla,1)}if(e.road){let p=e.road,x=new fe;x.setAttribute("position",new Dt(p.P,3)),x.setAttribute("normal",new Dt(p.N,4,!0)),x.setAttribute("aRoad",new Dt(p.A,4)),x.setIndex(new Dt(p.I,1));let m=this.liberi.strada.pop()||this.mk(ad,od,{uMap:f(null),uNoise:f(this.noise),uC:f(s)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.uniforms.uMap.value=r,m.uniforms.uC.value=s,h(x,m,4)}if(e.persone&&(i.persone=e.persone,i.ox=e.ox,i.oz=e.oz,this.arrivi++),e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,...x]of e.posti)this.posti.set(p,x);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(qd(Vd,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||qd(Hd+e.goal,e.scale.toFixed(2))))}};function Yd(n){n.updateMatrixWorld(!0),n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1}function D1(){let n=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];n.forEach((r,a)=>{let o=r*Math.PI/180;for(let c=0;c<=t;c++){let l=c/t*2*Math.PI;if(e.push(Math.cos(o)*Math.cos(l)*10,Math.sin(o)*10,Math.cos(o)*Math.sin(l)*10),a&&c){let h=a*(t+1)+c,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let s=new fe;return s.setAttribute("position",new he(e,3)),s.setIndex(i),s}var $d=(n,t,e)=>new Dt(n,t,e),Vs=class{constructor(t,e,i,s,r,{raggio:a=420,vicino:o=60}={}){this.w=t,this.max=e,this.raggio2=a*a,this.vicino2=o*o,this.o=r,this.gruppo=new Ve,this.gruppo.position.set(r.x,r.y,r.z),this.parti=[i,s].map((c,l)=>{let h=new cn;for(let[x,m,g,_]of c.attributi)h.setAttribute(x,$d(m,g,_));h.setIndex($d(c.indici,1));let u=l?this.parti0.D:[new Float32Array(e*4),new Float32Array(e*4)],f=l?this.parti0.A:u.map(x=>{let m=new Yi(x,4);return m.setUsage(Ur),m});h.setAttribute("iA",f[0]),h.setAttribute("iB",f[1]),h.instanceCount=0;let d=new ne(h,c.materiale);d.frustumCulled=!1,d.renderOrder=l?5:0,this.gruppo.add(d);let p={g:h,m:d,D:u,A:f};return l||(this.parti0=p),p}),t.scene.add(this.gruppo),this.gruppo.updateMatrixWorld(!0),this.gruppo.matrixAutoUpdate=!1,this.vicine=[],this.lontane=[]}inizia(){let t=this.w.camera,e=t.matrixWorld.elements;this.vicine.length=this.lontane.length=0,this.cx=t.position.x-this.o.x,this.cy=t.position.y-this.o.y,this.cz=t.position.z-this.o.z;let i=Math.hypot(e[8],e[10])||1;this.dx=-e[8]/i,this.dz=-e[10]/i}metti(t,e,i,s,r,a,o,c,l=!0){let h=t-this.cx,u=i-this.cz,f=h*h+u*u,d=h*this.dx+u*this.dz;f>this.raggio2||d<-4||f>200&&d*d<f*.27||(l&&f<this.vicino2?this.vicine:this.lontane).push(t,e,i,s,r,a,o,c)}fine(){let[t,e]=this.parti0.D,i=Math.min(this.max,(this.vicine.length+this.lontane.length)/8),s=Math.min(i,this.vicine.length/8),r=0;for(let a of[this.vicine,this.lontane])for(let o=0;o<a.length&&r<i;o+=8,r++)for(let c=0;c<4;c++)t[r*4+c]=a[o+c],e[r*4+c]=a[o+4+c];if(this.parti[0].g.instanceCount=i,this.parti[1].g.instanceCount=s,this.parti[0].m.visible=i>0,this.parti[1].m.visible=s>0,i)for(let a of this.parti0.A)a.needsUpdate=!0}dispose(){this.w.scene.remove(this.gruppo);for(let{g:t,m:e}of this.parti)t.dispose(),e.material.dispose()}},Ws=(n,t,e=1)=>new ee({glslVersion:de,vertexShader:t,fragmentShader:`precision mediump float; uniform float uK2; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK2*${e.toFixed(2)}); }`,side:le,uniforms:{uSun:n.light.uSun,uK2:n.shadowK},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:Dr,stencilRef:0,stencilZPass:Nr}),qs="uniform vec3 uSun; void main(){ vec3 p=position, n=normal; posa(p,n); float d=max(0.,p.y-iA.y); vec4 w=modelMatrix*vec4(p,1.); w.xyz-=uSun*(d/max(uSun.y,.12)); w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }";var U1=.93,F1=.49,O1=1.43,B1=1.155;function Hr(n=!1){let t=[],e=[],i=[],s=(c,l,h,u=!0)=>{let f=n?Math.min(4,l):l,d=n?[h[0],h[h.length-1]]:h,p=t.length/3;if(d.forEach(([b,T,M,v,A,O],I)=>{let k=I&&d[I-1][5]!==O&&I<d.length-1;for(let P=0;P<(k?2:1);P++)for(let w=0;w<f;w++){let C=(w+.5)/f*2*Math.PI;t.push(T+Math.sin(C)*v,b,M+Math.cos(C)*A),e.push(c,k&&!P?d[I-1][5]:O,0,0)}if(I)for(let P=0;P<f;P++){let w=p-f+P,C=p-f+(P+1)%f;i.push(w,C,w+f,C,C+f,w+f)}p+=(k?2:1)*f}),n||!u)return;let x=t.length/3,[m,g,_,,,E]=d[d.length-1];t.push(g,m+.012,_),e.push(c,E,0,0);for(let b=0;b<f;b++)i.push(x-f+b,x-f+(b+1)%f,x)};s(0,6,[[.86,0,0,.165,.12,2],[1.02,0,0,.16,.115,1],[1.38,0,0,.205,.12,1],[1.48,0,-.005,.085,.07,1]]),s(0,6,[[1.45,0,0,.054,.056,0],[1.555,0,.004,.05,.055,0],[1.585,0,.022,.066,.084,0],[1.705,0,.014,.084,.104,5],[1.785,0,-.002,.056,.07,5]]);for(let[c,l]of[[-1,1],[1,3]]){let h=c*.095;s(l,5,[[.47,h,.004,.058,.062,0],[.64,h,0,.098,.102,2],[.93,h*.95,0,.104,.114,2]]),s(l+1,5,[[.07,h,-.012,.04,.044,3],[.32,h,-.016,.056,.064,3],[.5,h,.002,.058,.062,0]],!1),s(l+1,4,[[0,h,.05,.06,.175,4],[.1,h,.01,.05,.11,4]]);let u=c*.215;s(l+4,4,[[1.14,u*1.07,0,.044,.048,0],[1.25,u*1.04,0,.064,.068,1],[1.4,u*.94,0,.064,.07,1],[1.475,u*.8,0,.04,.052,1]]),s(l+5,4,[[.84,u*1.1,.005,.03,.04,0],[1.155,u*1.07,0,.044,.048,0]],!1)}let r=t.length/3,a=new Float32Array(r*3);for(let c=0;c<i.length;c+=3){let[l,h,u]=[i[c]*3,i[c+1]*3,i[c+2]*3],f=[0,1,2].map(x=>t[h+x]-t[l+x]),d=[0,1,2].map(x=>t[u+x]-t[l+x]),p=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]];for(let x of[l,h,u])for(let m=0;m<3;m++)a[x+m]+=p[m]}let o=new Int8Array(r*4);for(let c=0;c<r;c++){let l=Math.hypot(a[c*3],a[c*3+1],a[c*3+2])||1;for(let h=0;h<3;h++)o[c*4+h]=a[c*3+h]/l*127}return{P:Float32Array.from(t),N:o,S:Uint8Array.from(e),I:Uint16Array.from(i)}}var jd=`in vec4 aP, iA, iB; const float AN=${U1}, GI=${F1}, SP=${O1}, GO=${B1};
vec3 gira(vec3 p, float y, float s, float c){ p.y-=y; return vec3(p.x, y+p.y*c-p.z*s, p.y*s+p.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5); float a=iB.y, g=iB.z, f=iB.x+((L==3||L==4||L==7||L==8)?3.14159:0.), s, c;
 if(L>0&&L<5){ float t=-(.10+.72*sin(f))*a; if(L==2||L==4){ float k=(.20+1.15*max(0.,cos(f)))*a; s=sin(k); c=cos(k); p=gira(p,GI,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,AN,s,c); n=gira(n,0.,s,c); }
 else if(L>4){ float t=mix(.75*sin(f)*a,-2.9,g), k=mix(-1.45*a-.12,-.2,g); if(L==6||L==8){ s=sin(k); c=cos(k); p=gira(p,GO,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,SP,s,c); n=gira(n,0.,s,c); }
 if(L==0||L>4){ s=sin(.16*a); c=cos(.16*a); p=gira(p,AN,s,c); n=gira(n,0.,s,c); } p.y+=abs(cos(iB.x))*.045*a+max(0.,sin(iB.x*1.3))*.22*step(.5,g); p*=.95+.09*fract(iB.w*3.);
 s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`,z1=`${jd} ${jt.lightDecl} ${jt.fogDecl} uniform vec3 uK[32]; uniform float uM[8]; out vec3 vL; out highp vec2 vR; flat out vec3 vC, vD; flat out float vT;
const vec3 PE[5]=vec3[5](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[5]=vec3[5](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.62,.48,.28));
void main(){ int t=int(aP.y+.5), k=int(iB.w); float r=fract(iB.w); vec3 p=position, n=normal; vR=vec2(position.x,position.y); posa(p,n); float m=uM[k]; bool tu=m>3.5; if(tu) m-=4.; vT=t==1?m:0.; vD=uK[k*4+1];
 vC=t==0?PE[int(r*4.99)]:t==5?CA[int(fract(r*13.)*4.99)]:t==1?uK[k*4]:t==2?uK[k*4+2]:t==3?uK[k*4+3]:vec3(.09,.09,.10)+(tu?0.:step(.6,fract(r*29.)))*vec3(.75,.78,.70); if(tu){ if(t==0&&aP.x>.5) vC=aP.x<4.5?uK[k*4+2]:uK[k*4]; else if(t==5) vC=vD; }
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,k1=`precision mediump float; in vec3 vL; in highp vec2 vR; flat in vec3 vC, vD; flat in float vT; in vec4 vFog; out vec4 o;
void main(){ vec3 c=vC; if(vT>1.5) c=mix(c,vD,step(abs(vR.y-1.17),.035)); else if(vT>.5) c=mix(c,vD,step(.5,fract(vR.x*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`,Zd=null,Jd=null,gl=n=>new W(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),Kd=n=>({attributi:[["position",n.P,3],["normal",n.N,4,!0],["aP",n.S,4]],indici:n.I}),Nn=class extends Vs{constructor(t,e,i,s,r){Zd||=Hr(),Jd||=Hr(!0);let a=[],o=new Float32Array(8);for(let c=0;c<8;c++){let l=i[Math.min(c,i.length-1)];a.push(gl(l[0]),gl(l[1]),gl(l[2]),gl(l[3])),o[c]=l[4]||0}super(t,e,{...Kd(Zd),materiale:new ee({glslVersion:de,vertexShader:z1,fragmentShader:k1,uniforms:{...t.light,uK:{value:a},uM:{value:o}}})},{...Kd(Jd),materiale:Ws(t,jd+qs)},s,r)}uno(t,e,i,s,r=0,a=0,o=0,c=0,l=0){this.metti(t,e,i,s,r,a,o,c+Math.min(.99,l))}};var ep=`in vec4 iA; in vec3 iB; uniform highp float uTempo; uniform highp vec3 uMe;
float qui(){ return distance(iA.xz,uMe.xz); } float caldo(){ return smoothstep(75.,15.,qui()); }
float salto(int G, float e){ float a=G==1?.17:G==6?.08:G==2||G==3?.055:.03; return a*abs(sin(uTempo*(4.6+1.5*fract(iB.y*7.))+iB.y*37.7))*e; }
float taglia(int G){ float r=iB.y; return fract(r*91.)<.09&&G!=3&&G!=4?.66:.94+.10*fract(r*53.); }
vec2 giro(){ vec2 d=uMe.xz-iA.xz; float a=mod(atan(d.x,d.y)-iA.w+3.14159,6.28319)-3.14159, b=iA.w+clamp(a,-1.25,1.25)*smoothstep(48.,14.,qui()); return vec2(sin(b),cos(b)); }
`,ip=`in vec4 aP; ${ep} const float SP=1.43, GO=1.155;
void gx(inout vec3 p, inout vec3 n, float y, float a){ float s=sin(a), c=cos(a); p.y-=y; p=vec3(p.x,y+p.y*c-p.z*s,p.y*s+p.z*c); n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5), G=int(iB.x+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(), q=G>2&&G<6?1.:mix(.10+.55*step(.72,fract(r*5.)),1.,e), sg=p.x>0.?1.:-1.;
 if(L>4){ bool su=L>6; float w=clamp((GO-p.y)/.31,0.,1.)*((L==6||L==8)?1.:0.), t=-.08, k=-.22, o=0., m=0.;
  if(G==0){ t=-.92; k=-1.05; m=.135+.075*sin(T*(11.+3.*fract(r*9.))+f); } else if(G==1){ t=-2.72+.22*sin(T*7.+f); k=-.25; o=.20; }
  else if(G==2){ if(su){ t=-2.60; k=-.20; o=.10+.34*sin(T*8.5+f); } } else if(G==3){ t=-2.62; k=-.20; o=.13; }
  else if(G==4){ if(su){ t=-2.35+.12*sin(T*2.6+f); k=-.30; o=.22*sin(T*3.1+f); } } else if(G==5){ t=-1.22; k=-.95; m=.115; }
  else { if(su){ t=-1.75-.55*sin(T*9.+f); k=-1.15; } else { t=-.55; k=-1.25; m=.05; } }
  p.x-=sg*m*w*q; gx(p,n,GO,L==6||L==8?mix(-.18,k,q):0.); gx(p,n,SP,mix(-.04,t,q)); float a=sg*o*q, s=sin(a), c=cos(a), x0=sg*.19, dx=p.x-x0, dy=p.y-SP; p.x=x0+dx*c+dy*s; p.y=SP+dy*c-dx*s;
 } else if(L==0) p.x+=.018*sin(T*1.9+f)*max(0.,p.y-.9);
 float kk=taglia(G); p*=kk; p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); }`,G1=`${ip} ${jt.lightDecl} ${jt.fogDecl} out vec3 vL; out highp float vR; flat out vec3 vC; flat out float vT;
const vec3 PE[6]=vec3[6](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.90,.70,.56),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[6]=vec3[6](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.66,.53,.32),vec3(.60,.58,.56)),
 MA[12]=vec3[12](vec3(.93,.93,.92),vec3(.80,.12,.16),vec3(.10,.34,.62),vec3(.97,.79,.12),vec3(.16,.55,.36),vec3(.15,.16,.18),vec3(.55,.75,.88),vec3(.94,.55,.18),vec3(.88,.38,.58),vec3(.46,.48,.52),vec3(.90,.86,.76),vec3(.36,.25,.50)), PA[6]=vec3[6](vec3(.17,.23,.36),vec3(.14,.15,.17),vec3(.30,.38,.52),vec3(.62,.55,.43),vec3(.35,.36,.38),vec3(.80,.77,.70));
void main(){ int L=int(aP.x+.5), t=int(aP.y+.5), z=int(iB.z+.5); float r=iB.y; vec3 p=position, n=normal; vR=position.x; posa(p,n); bool sua=fract(r*3.7)<.70; vec3 m=z==1&&sua?vec3(.50,.10,.17):z==2&&sua?vec3(.95):MA[int(fract(r*17.3)*11.99)], b=PA[int(fract(r*23.1)*5.99)]; vT=t==1&&z==2&&sua?1.:0.;
 if(t==0) t=L>0&&L<5?(fract(r*8.1)<.62?2:0):(L>4&&fract(r*6.7)<.22?1:0); else if(t==3&&fract(r*8.1)<.62) t=2;
 vC=t==0?PE[int(fract(r*11.9)*5.99)]:t==1?m:t==2?b:t==3?vec3(.92):t==4?mix(vec3(.90),vec3(.13,.13,.15),step(.45,fract(r*29.))):fract(r*41.)<.22?(z==1?vec3(.50,.10,.17):MA[int(fract(r*43.7)*11.99)]):CA[int(fract(r*13.)*5.99)];
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,H1="precision mediump float; in vec3 vL; in highp float vR; flat in vec3 vC; flat in float vT; in vec4 vFog; out vec4 o; void main(){ vec3 c=vC; if(vT>.5) c=mix(c,vec3(.10,.10,.11),step(.5,fract(vR*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",Qd=[["#ffffff","#c8102e"],["#ffe14a","#1b1d1f"],["#ffd6e6","#b3122a"],["#d9f1ff","#14509a"],["#d8b98a","#2a1c12"],["#e4f5d8","#1d6b34"],["#ffffff","#14509a"],["#ff8a3c","#ffffff"]],V1=n=>n?[["FORZA",n],["VAI",n+"!"],["DAI DAI","DAI!"],[n,"\u2665"],["NON","MOLLARE"],["SPINGI",n],["GRANDE",n],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI CON",n],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX",n],["FACCI","SOGNARE"],["W "+n,null],[n,"N\xB0 1"]]:[["FORZA!",null],["VAI","COS\xCC!"],["DAI DAI","DAI!"],["SEI","FORTE"],["NON","MOLLARE"],["SPINGI!",null],["GRANDE!",null],["SU SU","SU!"],["PI\xD9","WATT!"],["CHE","GAMBE!"],["TORINO","\xC8 CON TE"],["TUTTI","CON TE"],["SEI","UN TRENO"],["ANCORA!","ANCORA!"],["HAI GI\xC0","VINTO"],["DOPO","SI MANGIA!"],["VO2 MAX","!!!"],["FACCI","SOGNARE"],["AL\xC9","AL\xC9 AL\xC9"],["N\xB0 1",null]];function W1(n){return Ce(1024,1024,t=>{t.fillStyle="#8d929a",t.fillRect(0,0,1024,1024),V1(n).forEach(([i,s],r)=>{let a=r%4*256,o=Math.floor(r/4)*160,[c,l]=Qd[(r*3+(r>>2))%Qd.length];if(t.save(),t.beginPath(),t.rect(a,o,256,160),t.clip(),t.translate(a,o),t.fillStyle=c,t.fillRect(0,0,256,160),r%3===1&&(t.strokeStyle=l,t.lineWidth=6,t.strokeRect(9,9,238,142)),s==="\u2665"){ti(t,i,128,54,226,82,l,r+3),t.fillStyle="#d3122e";for(let h of[-46,0,46])Gr(t,128+h,121,19)}else s?(ti(t,i,128,46,222,68,l,r+3),ti(t,s,128,114,228,78,l,r+23)):ti(t,i,128,84,226,112,l,r+3);t.restore()});let e=(i,s)=>{t.save(),t.beginPath(),t.rect(i*256,800,256,160),t.clip(),t.translate(i*256,800),s(),t.restore()};e(0,()=>["#0a8a4e","#f7f6f2","#c8102e"].forEach((i,s)=>{t.fillStyle=i,t.fillRect(s*85.4,0,86,160)})),e(1,()=>{t.fillStyle="#7f1a2b",t.fillRect(0,0,256,160),Ge(t,n||"FORZA",128,84,220,96,"#f3ead8",1.3)}),e(2,()=>{for(let i=0;i<8;i++)t.fillStyle=i%2?"#17181b":"#f4f5f6",t.fillRect(i*32,0,33,160)}),e(3,()=>{t.fillStyle="#0b57a4",t.fillRect(0,0,256,160),Ge(t,n||"VAI!",128,84,220,96,"#ffd21a",1.3)})},8)}function q1(){let n=[],t=[],e=[],i=[],s=(a,o,c,l)=>{let h=n.length/3;for(let u=0;u<4;u++)n.push(...a[u]),t.push(...o[u]),e.push(c);i.push(h,h+1,h+2,h,h+2,h+3),l&&i.push(h,h+2,h+1,h,h+3,h+2)};s([[-.52,0,0],[.52,0,0],[.52,.65,0],[-.52,.65,0]],[[0,0],[1,0],[1,1],[0,1]],0,!1),s([[.52,0,-.01],[-.52,0,-.01],[-.52,.65,-.01],[.52,.65,-.01]],[[2,0],[2,0],[2,0],[2,0]],0,!1),s([[-.014,-.35,0],[.014,-.35,0],[.014,1.62,0],[-.014,1.62,0]],[[2,0],[2,0],[2,0],[2,0]],1,!0);for(let a=0;a<6;a++){let o=a/6,c=(a+1)/6;s([[o*1.05,.92,0],[c*1.05,.92,0],[c*1.05,1.6,0],[o*1.05,1.6,0]],[[o,0],[c,0],[c,1],[o,1]],2,!0)}return{P:Float32Array.from(n),U:Float32Array.from(t),K:Float32Array.from(e),I:Uint16Array.from(i)}}var X1=`in vec2 aU; in float aK; ${ep} ${jt.lightDecl} ${jt.fogDecl} out highp vec2 vU; out vec3 vL; flat out float vV;
void main(){ int G=int(iB.x+.5), k=int(aK+.5); float r=iB.y, f=r*37.7, T=uTempo, e=caldo(); vec3 p=position, n=vec3(0.,0.,1.); vU=aU; vV=step(1.5,aU.x);
 if(G==3){ if(k>0) p=vec3(0.); else { float a=.10*(fract(r*19.)-.5)+.05*sin(T*2.6+f)*e, s=sin(a), c=cos(a), q=.90+.28*fract(r*31.); p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z)*q+vec3(0.,1.90+.05*sin(T*5.+f)*e,.27); float i=floor(fract(r*97.)*19.99); vU=vec2((mod(i,4.)+.008+aU.x*.984)*.25,1.-(floor(i*.25)+.99-aU.y*.98)*.15625); } if(position.z<0.) n.z=-1.; }
 else { if(k<1) p=vec3(0.); else { if(k==2){ p.z+=.13*p.x*sin(T*6.2-p.x*5.5+f); p.y-=.10*p.x*p.x; n=normalize(vec3(-.6*cos(T*6.2-p.x*5.5+f)*p.x,.15,1.)); } float a=.20*sin(T*3.1+f)-.10, s=sin(a), c=cos(a); p=vec3(p.x*c+p.y*s,p.y*c-p.x*s,p.z)+vec3(.27,1.93,.16); float i=iB.z>1.5?(r<.5?2.:0.):iB.z>.5?(r<.5?1.:0.):(fract(r*7.)<.5?0.:3.); vU=vec2((i+.01+aU.x*.98)*.25,.21875-.15625+(.01+aU.y*.98)*.15625); } }
 p*=taglia(G); p.y+=salto(G,e); vec2 g=giro(); p=vec3(p.x*g.y+p.z*g.x,p.y,p.z*g.y-p.x*g.x)+iA.xyz; n=vec3(n.x*g.y+n.z*g.x,n.y,n.z*g.y-n.x*g.x); vL=mix(vec3(1.),light(normalize(mat3(modelMatrix)*n)),.62); vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Y1="precision mediump float; in highp vec2 vU; in vec3 vL; flat in float vV; in vec4 vFog; uniform sampler2D uMap; out vec4 o; void main(){ vec3 c=vV>.5?vec3(.66,.55,.40):texture(uMap,vU).rgb; o=vec4(c*vL*vFog.a+vFog.rgb,1.); }",yh=null,Vr=null,Wr=null,Xs=null;function np(n,t){let e=ts(t);return Xs?.N===e||(Xs?.t.dispose(),Xs={N:e,t:W1(e)},n.renderer.initTexture(Xs.t)),Xs.t}function $1(n,t,e){let{N:i}=mh(n,e);t.E&&(np(n,e),gh(n,i))}var Mh=100,tp=240,Z1=90,J1=185,qr=class{constructor(t,e,i=!1){this.w=t,this.gruppo=new Ve,this.gruppo.matrixAutoUpdate=!1,this.me={value:new W},this.vicini=0,yh||=Hr(),Vr||=Hr(!0),Wr||=q1();let s={...t.light,uTempo:un,uMe:this.me},r=(h,u,f={})=>new ee({glslVersion:de,vertexShader:h,fragmentShader:u,uniforms:{...s,...f}}),a=r(G1,H1),o=Ws(t,ip+qs);o.uniforms.uTempo=un,o.uniforms.uMe=this.me;let c=(h,u,f,d,p)=>this.parte(h,u,f,d,p),l=h=>[["position",h.P,3],["normal",h.N,4,!0],["aP",h.S,4]];this.a=c(yh,Mh,a,l(yh)),this.o=c(Vr,Mh,o,l(Vr),this.a),this.o.m.renderOrder=5,this.b=c(Vr,tp,a,l(Vr)),this.c=c(Wr,Z1,r(X1,Y1,{uMap:{value:i?Ce(4,4,()=>{}):np(t,e)}}),[["position",Wr.P,3],["aU",Wr.U,2],["aK",Wr.K,1]]),i||t.scene.add(this.gruppo)}parte(t,e,i,s,r){let a=new cn;for(let[l,h,u,f]of s)a.setAttribute(l,new Dt(h,u,f));a.setIndex(new Dt(t.I,1));let o=r?.A||[4,3].map(l=>{let h=new Yi(new Float32Array(e*l),l);return h.setUsage(Ur),h});a.setAttribute("iA",o[0]),a.setAttribute("iB",o[1]),a.instanceCount=0;let c=new ne(a,i);return c.frustumCulled=!1,this.gruppo.add(c),{g:a,m:c,A:o,max:e,n:0}}metti(t,e,i,s,r,a,o,c){if(t.n>=t.max)return;let l=t.n++,h=t.A[0].array,u=t.A[1].array;h[l*4]=e,h[l*4+1]=i,h[l*4+2]=s,h[l*4+3]=r,u[l*3]=a,u[l*3+1]=o,u[l*3+2]=c}aggiorna(t,e=14){let i=this.gruppo.position,s=this.w;if(this.s===void 0||Math.abs(t.s-this.s)>5||s.arrivi!==this.visti||e!==this.dietro||t.dir!==this.dir){this.s=t.s,this.visti=s.arrivi,this.dietro=e,this.dir=t.dir,i.set(t.x,0,t.z),this.gruppo.updateMatrix(),this.gruppo.updateMatrixWorld(!0);let r=0,a=0,o=1;for(let c of[this.a,this.b,this.c])c.n=0;for(let c of[0,1]){for(let l of s.cells.values()){let h=l.persone;if(h)for(let u=0;u<h.length;u+=8){let f=(h[u+7]-t.s)*t.dir;if(f<-e||f>J1)continue;let d=Math.abs(f),p=d<30;if(!c){d<24&&r++,p||a++;continue}if(!p&&h[u+5]*7.7%1>o)continue;let x=l.ox+h[u]-t.x,m=l.oz+h[u+2]-t.z,g=h[u+4];this.metti(p&&this.a.n<Mh?this.a:this.b,x,h[u+1],m,h[u+3],g,h[u+5],h[u+6]),(g===3||g===4)&&d<150&&this.metti(this.c,x,h[u+1],m,h[u+3],g,h[u+5],h[u+6])}}o=Math.min(1,tp/Math.max(1,a))}for(let c of[this.a,this.b,this.c]){c.g.instanceCount=c.n,c.m.visible=c.n>0;for(let l of c.A)l.clearUpdateRanges(),l.addUpdateRange(0,c.n*l.itemSize),l.needsUpdate=!0}this.o.g.instanceCount=this.a.n,this.o.m.visible=this.a.n>0,this.vicini=r}this.me.value.set(t.x-i.x,t.y,t.z-i.z)}dispose(){this.w.scene.remove(this.gruppo);for(let t of[this.a,this.o,this.b,this.c])t.g.dispose(),t.m.material.dispose()}};var K1=[[[-49.5,0],[-30,-22],[-35,-8],[-35,8],[-30,22],[-13,-13],[-19,0],[-13,13],[7,-21],[11,0],[7,21]],[[-49.5,0],[-31,-21],[-36,-7],[-36,7],[-31,21],[-11,-23],[-16,-7],[-16,7],[-11,23],[6,-7],[4,8]]],Bi=(n,t,e)=>n<t?t:n>e?e:n,Sh=(n,t)=>Math.hypot(n.u-t.u,n.v-t.v),xl=class{constructor(t=Math.random){this.r=t,this.G=[];for(let e of[0,1])K1[e].forEach(([i,s],r)=>this.G.push({s:e,n:r,bu:i,bv:s,u:0,v:0,vu:0,vv:0,dir:0,fase:t()*6,gesto:0}));this.arbitro={u:4,v:6,vu:0,vv:0,dir:0,fase:0},this.palla={u:0,v:0,h:0},this.gol=[0,0],this.t=0,this.inizio(0,!0)}squadra(t){return t?this.G.slice(11):this.G.slice(0,11)}verso(t){return t?-1:1}posto(t){let e=this.verso(t.s),i=this.palla;if(this.stato==="centro")return[Math.min(-1.5,t.bu*.82+(t.n>7?-9:0))*e,t.bv];if(!t.n)return[e*-Bi(50.5-Math.max(0,i.u*e)*.16,41,50.5),Bi(i.v*.16,-3,3)];let s=this.s===t.s?7:-4;return[Bi((t.bu+s)*.86*e+i.u*.52,-50,50),Bi(t.bv*.84+i.v*.34,-32.5,32.5)]}inizio(t,e=!1){if(this.stato="centro",this.attesa=e?1.5:7,this.s=t,this.c=this.G[t*11+9],this.volo=null,Object.assign(this.palla,{u:0,v:0,h:0}),e)for(let i of this.G)[i.u,i.v]=this.posto(i)}calcia(t,e,i,s,r){let a=this.palla,o=Math.hypot(t-a.u,e-a.v);this.volo={u0:a.u,v0:a.v,u:t,v:e,t:0,d:Math.max(.15,o/i),alto:s,poi:r,h1:r.h||0},this.c=null}passa(){let t=this.c,e=this.verso(t.s),i=this.squadra(1-t.s),s=null;for(let u of this.squadra(t.s)){if(u===t)continue;let f=Sh(u,t);if(f<5||f>42||!u.n&&(t.u*e>-20||this.r()<.6))continue;let d=Math.min(9,...i.map(x=>Sh(x,u))),p=(u.u-t.u)*e*.09+d*.34-Math.abs(f-16)*.05+this.r()*2.4;(!s||p>s[0])&&(s=[p,u,f])}if(!s)return;let[,r,a]=s,o=a/15,c=Bi(r.u+r.vu*o*.7,-51,51),l=Bi(r.v+r.vv*o*.7,-33,33);if(this.r()<.1+a*.004){let u=this.r()*6.28,f=Bi(c+Math.cos(u)*5,-51,51),d=Bi(l+Math.sin(u)*5,-33,33),p=this.G.filter(x=>x.s!==t.s).reduce((x,m)=>Math.hypot(m.u-f,m.v-d)<Math.hypot(x.u-f,x.v-d)?m:x);this.calcia(f,d,14,a>24?3.5:.1,{a:p})}else this.calcia(c,l,a>24?17:15,a>24?4:.1,{a:r})}tira(){let t=this.c,e=this.verso(t.s),i=this.r(),s=(this.r()-.5)*6.4,r=Math.hypot(52.5*e-t.u,t.v),a=.34-r*.007;this.tiri=(this.tiri||0)+1,i<a?this.calcia(e*53.6,s,25,.4,{gol:t,h:.2+this.r()*1.7}):i<.74?this.calcia(e*50.8,Bi(s,-3,3),24,.3,{a:this.G[(1-t.s)*11],para:!0,h:.9}):this.calcia(e*55.4,(s>0?1:-1)*(4.4+this.r()*5),24,1,{fuori:1-t.s,h:this.r()*2.5})}passo(t){this.t+=t;let e=this.palla,i=null;if(this.volo){let h=this.volo;h.t+=t/h.d;let u=Math.min(1,h.t);if(e.u=h.u0+(h.u-h.u0)*u,e.v=h.v0+(h.v-h.v0)*u,e.h=4*h.alto*u*(1-u)+h.h1*u,u===1){this.volo=null;let f=h.poi;f.gol?(this.gol[f.gol.s]++,this.festa=f.gol,this.stato="gol",this.attesa=7,i="gol"):f.fuori!==void 0?(this.stato="rinvio",this.attesa=2.6,this.s=f.fuori):(this.c=f.a,this.s=f.a.s,this.pensa=f.para?1.6:.5+this.r()*1.5,this.stato="gioco",f.para||(e.h=0))}}this.stato==="gol"&&(this.attesa-=t)<0?this.inizio(1-this.festa.s):this.stato==="centro"&&(this.attesa-=t)<0?(this.stato="gioco",this.pensa=.1):this.stato==="rinvio"&&(this.attesa-=t)<0&&(this.stato="gioco",this.c=this.G[this.s*11],Object.assign(e,{u:-47*this.verso(this.s),v:this.c.v*.5,h:0}),this.c.u=e.u-this.verso(this.s)*.6,this.c.v=e.v,this.pensa=.4);let s=this.c,r=s?this.verso(s.s):0;if(s&&this.stato==="gioco"){this.pensa-=t;let h=Math.hypot(52.5*r-s.u,s.v*1.3);this.pensa<0&&(s.n&&h<27&&this.r()<.62?this.tira():this.passa(),this.c&&(this.pensa=.5))}let a=1-this.s,o=this.stato==="gioco"?this.squadra(a).filter(h=>h.n).sort((h,u)=>(h.u-e.u)**2+(h.v-e.v)**2-(u.u-e.u)**2-(u.v-e.v)**2).slice(0,2):[];for(let h of this.G){let[u,f]=this.posto(h),d=0,p=0,x=this.volo?.poi.a;if(this.stato==="gol")h.s===this.festa.s&&h.n?(u=this.verso(h.s)*46+h.n%4*1.3-2,f=(this.festa.v<0?-1:1)*28+h.n%3*1.5,d=6.2,p=1):(u=h.u*.7,f=h.v,d=1.6);else if(h===s&&this.stato==="gioco")u=h.u+r*9,f=Bi(h.v+Math.sin(this.t*.9+h.n)*5+(Math.abs(h.u)>38?-h.v*.25:0),-31,31),d=h.n?5.4:.4;else if(h===x)u=this.volo.u,f=this.volo.v,d=7;else if(o[0]===h)u=e.u-(r||0)*-1.2,f=e.v,d=6.6;else if(o[1]===h)u=e.u+(r||0)*4,f=e.v+2,d=5.4;else{let m=Math.hypot(u-h.u,f-h.v);d=m<.8?0:m<5?1.8:this.stato==="centro"?3.6:4.8}this.muovi(h,u,f,d,t),h.gesto+=(p-h.gesto)*Math.min(1,t*5)}for(let h=0;h<22;h++)for(let u=h+1;u<22;u++){let f=this.G[h],d=this.G[u],p=f.u-d.u,x=f.v-d.v,m=p*p+x*x;if(m<.8&&m>1e-6){let g=Math.sqrt(m),_=(.9-g)*.5;f.u+=p/g*_,f.v+=x/g*_,d.u-=p/g*_,d.v-=x/g*_}}if(s&&this.stato==="gioco"&&this.c===s){e.h=s.n||this.pensa<.4?0:.95;let h=Math.hypot(s.vu,s.vv)||1,u=.55+.25*Math.abs(Math.sin(s.fase));e.u=s.u+s.vu/h*u,e.v=s.v+s.vv/h*u;for(let f of o)if(Sh(f,e)<1.1&&this.r()<t*.9){this.c=f,this.s=f.s,this.pensa=.6+this.r();break}}let c=this.arbitro,l=Math.hypot(e.u-c.u,e.v-c.v);return this.muovi(c,e.u*.8-6,e.v*.6+8,l>16?5:l>9?2.6:.8,t),i}muovi(t,e,i,s,r){let a=e-t.u,o=i-t.v,c=Math.hypot(a,o),l=c<.4?0:Math.min(s,c*1.6),h=Math.min(1,r*3.2);t.vu+=((c?a/c*l:0)-t.vu)*h,t.vv+=((c?o/c*l:0)-t.vv)*h,t.u+=t.vu*r,t.v+=t.vv*r;let u=Math.hypot(t.vu,t.vv),f=this.palla,p=(u>.7?Math.atan2(t.vv,t.vu):Math.atan2(f.v-t.v,f.u-t.u))-t.dir;p-=Math.round(p/6.2832)*6.2832,t.dir+=p*Math.min(1,r*7),t.corsa=Bi(u/5.6,0,1.1),t.fase=(t.fase+r*(u>.2?5.5+u*1.05:0))%(2*Math.PI*10)}};var Xr=n=>new W(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255));function sp(n,t){let e=new cn,i=new Float32Array(n*4);for(let s=0;s<i.length;s++){let r=Math.sin(s*78.233+1.7)*43758.5453;i[s]=r-Math.floor(r)}return e.setAttribute("position",new he([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iR",new Yi(i,4)),t&&e.setAttribute("iA",new Yi(t,3)),e.instanceCount=n,e}var Yr=class{constructor(t){this.w=t,this.u={uT:{value:0},uC:{value:[Xr("#ffffff"),Xr("#ffffff"),Xr("#ffffff")]}},this.mesh=new ne(sp(420),new ee({glslVersion:de,side:le,uniforms:this.u,vertexShader:`in vec4 iR; uniform highp float uT; uniform vec3 uC[3]; flat out vec3 vC;
void main(){ float f=iR.w*6.283, y=4.+15.*iR.y-uT*(1.7+1.1*iR.w), g=step(y,.04), a=mix(uT*(2.5+6.*iR.w)+f,0.,g), b=mix(uT*(1.5+4.*iR.x),0.,g)+f, s=sin(a), c=cos(a); y=max(y,.04); vec3 q=vec3(position.x*.055,position.y*.10*s,position.y*.10*c); vC=uC[int(iR.w*2.99)]*(.70+.30*abs(c)); s=sin(b); c=cos(b); q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q+vec3((iR.x-.5)*42.+sin(uT*1.3+f)*.7*(1.-g),y,(iR.z-.5)*42.+cos(uT*1.1+f)*.7*(1.-g)),1.); }`,fragmentShader:"precision mediump float; flat in vec3 vC; out vec4 o; void main(){ o=vec4(vC,1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.scene.add(this.mesh)}lancia(t,e,i,s,r){this.mesh.position.set(t,e,i),s.forEach((a,o)=>this.u.uC.value[o].copy(Xr(a))),this.da=r,this.mesh.visible=!0}aggiorna(t){if(!this.mesh.visible)return;let e=Math.max(0,(t-this.da)/1e3);this.u.uT.value=e,e>14&&(this.mesh.visible=!1)}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Ys=class{constructor(t,e,i,s){let a=new Float32Array(i.length*12*3);i.forEach((o,c)=>{for(let l=0;l<12;l++)a.set(o,(c*12+l)*3)}),this.w=t,this.fine=0,this.u={...t.light,uT:{value:0},uA:{value:0},uC:{value:Xr(s)}},this.mesh=new ne(sp(i.length*12,a),new ee({glslVersion:de,transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`in vec4 iR; in vec3 iA; uniform highp float uT; uniform float uA; uniform vec3 uC; ${jt.lightDecl} ${jt.fogDecl} out vec2 vU; out vec4 vC;
void main(){ float l=fract(uT*(.085+.035*iR.x)+iR.y), r=mix(.7,6.4,sqrt(l)); vec4 mv=modelViewMatrix*vec4(iA+vec3(l*l*9.+(iR.z-.5)*3.*l,l*15.,l*l*3.+(iR.w-.5)*3.*l),1.); mv.xy+=position.xy*r; fog(mv.xyz); vU=position.xy; vC=vec4(uC*(uSky*.55+uSunCol*.42+.12)*vFog.a+vFog.rgb,uA*smoothstep(0.,.10,l)*(1.-l)*.95); gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in vec2 vU; in vec4 vC; out vec4 o; void main(){ float d=1.-dot(vU,vU); if(d<=0.) discard; o=vec4(vC.rgb,vC.a*d*d); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.mesh.position.set(e.x,e.y,e.z),t.scene.add(this.mesh)}accendi(t,e){e>this.fine&&(this.da=e),this.fine=e+t*1e3}aggiorna(t,e){let i=e&&t<this.fine+3e3&&t>=this.da;this.mesh.visible=!!i,i&&(this.u.uT.value=t/1e3%1e3,this.u.uA.value=Math.min(1,(t-this.da)/2500,Math.max(0,(this.fine+3e3-t)/5e3)))}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var j1=[1,1,1],rp=n=>`${Math.floor(n/60)}:${String(Math.floor(n)%60).padStart(2,"0")}`,vl=(n,t=0)=>n.toFixed(t).replace(".",","),_l=[0,1,2,3,4,5,6,7].map(n=>[n%2*896,198+Math.floor(n/2)*78,896,76]),bh=([n,t,e,i])=>[(n+2)/2048,1-(t+i-2)/512,(n+e-2)/2048,1-(t+2)/512];function Q1(n,t,e){return Ce(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),x=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${x})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=Oe(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let s=[...n.testo],r=s.map(f=>i.measureText(f).width),a=r.reduce((f,d)=>f+d,0),o=(e-56)/a,c=28,l=n.key==="allianz"?"#16171a":"#6f1222";s.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,x=Math.sin(d*7.3+1)*.5;i.save(),i.translate(c+r[d]*o/2,100+p*9),i.rotate(x*.05),i.scale(o,1),i.fillStyle=i.strokeStyle=l,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-r[d]/2,0),i.strokeText(f,-r[d]/2,0),i.restore(),c+=r[d]*o});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];_l.forEach(([f,d,p,x],m)=>{if(m%2)Bs(i,m>>1,f,d,p,x);else{let[g,_,E]=h[m>>1];i.fillStyle=_,i.fillRect(f,d,p,x),i.font=Oe(700,74),i.fillStyle=E,i.textAlign="center",i.textBaseline="middle";let b=i.measureText(g).width,T=b<p*.36?2:1;for(let M=0;M<T;M++)i.save(),i.translate(f+p*(M+.5)/T,d+x/2+4),i.scale(Math.min(1.25,(p/T-50)/b),1),i.fillText(g,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let g=0;g<p;g+=4)i.fillRect(f+g,d,1,x)}),(n.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let x=200+p*150;if(i.fillStyle=f,i.fillRect(1800,x,240,146),i.fillStyle=d,n.key==="allianz")for(let m=0;m<240;m+=60)i.fillRect(1800+m+30,x,30,146);else p&&i.fillRect(1800,x+49,240,48)})},8)}var t_=[["#8a1538","#ffffff","#f4f3ef","#1b1b1d",0],["#f3f4f5","#2c5aa8","#2c5aa8","#f3f4f5",1],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e88a1f","#ffffff","#b8650f","#e88a1f",0],["#d7e63a","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#4a1220","#ffffff","#23262b","#23262b",0]],e_=[["#f4f4f2","#17181b","#17181b","#f4f4f2",1],["#f2c21a","#1b4f9c","#1b4f9c","#f2c21a",0],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e4572e","#ffffff","#a63a1a","#e4572e",0],["#5ec5e8","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#17181b","#ffffff","#23262b","#23262b",0]],$r=class{constructor(t,e,i,s){let r=this.S=Jh(i.key,e.frame,i.y),a=ts(s);this.w=t,this.zone=i,this.N=a,this.ola=null;let o=(F,U,G)=>{let[q,Z]=r.mondo(F,U);return[q-r.x,G,Z-r.z]},c=(F,U,G,q,Z,at,V,et=j1)=>{let st=[G[0]-U[0],G[1]-U[1],G[2]-U[2]],$=[Z[0]-U[0],Z[1]-U[1],Z[2]-U[2]],j=[st[1]*$[2]-st[2]*$[1],st[2]*$[0]-st[0]*$[2],st[0]*$[1]-st[1]*$[0]],Q=Math.hypot(...j)||1;F.quad(U,G,q,Z,j.map(mt=>mt/Q),et,at,V)},l=new pe,h=r.teli[0][3]-r.teli[0][2],u=Math.min(r.teli[0][4],h*r.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[F,U,G,q]of r.teli){let Z=Il(r,F,U,u),at=Z.length-1;for(let V=0;V<at;V++){let[et,st]=[Z[V+1],Z[V]],$=Q=>(1-Q/at)*f/2048,j=[$(V+1),1-190/512,$(V),1-2/512];c(l,o(...et,G),o(...st,G),o(...st,q),o(...et,q),6.28,j),c(l,o(...st,G),o(...et,G),o(...et,q),o(...st,q),0,void 0,[.86,.84,.8])}if(r.key==="filadelfia"&&F!=="W")for(let V=0;V<=at;V+=Math.max(1,Math.round(at/8)))this.palo(l,o(...Z[V],0),.05,2.6,q+.12)}let d=[],p=r.key!=="filadelfia";for(let F of p?["N","S"]:["E"])for(let U=0;U<7;U++){let[G,q]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][U],Z=p?.52+q:.35,at=Il(r,F,Z,62),V=Math.round((.5+G)*(at.length-1)),et=at[V],st=at[Math.min(at.length-1,V+1)],$=at[Math.max(0,V-1)],j=Math.hypot(st[0]-$[0],st[1]-$[1]),Q=U%2?1:-1,mt=(st[0]-$[0])/j*Q,ht=(st[1]-$[1])/j*Q,ft={olimpico:10.6+(Z-.5)/.43*8.9,allianz:13.2+(Z-.36)/.54*17.8,filadelfia:2.1}[r.key]+1.3,Et=200+150*(U%2),At=[1802/2048,1-(Et+144)/512,2038/2048,1-(Et+2)/512],Nt=se=>At[0]+(At[2]-At[0])*se,Gt=se=>[et[0]+mt*se*2.4,et[1]+ht*se*2.4];this.palo(l,o(...et,0),.025,ft-1.3,ft+1.9),F!=="S"&&d.push(o(...st,ft-.2));for(let se=0;se<5;se++){let Yt=se/5,Se=(se+1)/5,_e=6.05+.18*se;c(l,o(...Gt(Yt),ft+.35),o(...Gt(Se),ft+.35),o(...Gt(Se),ft+1.85),o(...Gt(Yt),ft+1.85),_e,[Nt(Yt),At[1],Nt(Se),At[3]]),c(l,o(...Gt(Se),ft+.35),o(...Gt(Yt),ft+.35),o(...Gt(Yt),ft+1.85),o(...Gt(Se),ft+1.85),_e,[Nt(Se),At[1],Nt(Yt),At[3]])}}let x=this.tex=Q1(r,a,f);t.renderer.initTexture(x);let m=F=>(F.position.set(r.x,i.y,r.z),t.scene.add(F),F.updateMatrixWorld(!0),F.matrixAutoUpdate=!1,F);this.fermo=m(l.mesh(t.light,x,{lit:.82}));let g=new pe,_=55.4,E=36.7,b=[];for(let F=i.a;F<=i.b;F++)b.push(r.locale(e.X[F],e.Z[F]));let T=0,M=(F,U,G,q)=>{let Z=Math.hypot(G-F,q-U),at=Math.round(Z/8.2),V=(G-F)/Z,et=(q-U)/Z;for(let st=0;st<at;st++,T++){let $=st/at*Z+.06,j=(st+1)/at*Z-.06,Q=[F+V*$,U+et*$],mt=[F+V*j,U+et*j],ht=[(Q[0]+mt[0])/2,(Q[1]+mt[1])/2];if(b.some(Gt=>Math.hypot(Gt[0]-ht[0],Gt[1]-ht[1])<2.6))continue;let ft=bh(_l[T%8]),Et=bh(_l[(T+3)%8]),At=[et*.09,-V*.09],Nt=(Gt,se,Yt)=>o(Gt[0]+At[0]*se,Gt[1]+At[1]*se,Yt);c(g,Nt(Q,1,.08),Nt(mt,1,.08),Nt(mt,1,.98),Nt(Q,1,.98),1,ft),c(g,Nt(mt,-1,.08),Nt(Q,-1,.08),Nt(Q,-1,.98),Nt(mt,-1,.98),1,Et),c(g,Nt(Q,1,.98),Nt(mt,1,.98),Nt(mt,-1,.98),Nt(Q,-1,.98),0,void 0,[.14,.15,.17])}};M(-_+5,E,_-5,E),M(_,E-5,_,-E+5),M(_-5,-E,-_+5,-E),M(-_,-E+5,-_,E-5);let v={allianz:1.1,olimpico:1.3,filadelfia:1}[r.key],A=(F,U,G)=>!b.some(q=>Math.hypot(q[0]-F,q[1]-U)<G),O=[],I=0;for(let F=0;F<8;F++){let G=Array.from({length:61},(Z,at)=>Zh(r.dentro,F,at/60)),q=G[0];for(let Z=1;Z<=60;Z++){let at=G[Z],V=Math.hypot(at[0]-q[0],at[1]-q[1]);if(V<6.4)continue;let et=[(at[0]+q[0])/2,(at[1]+q[1])/2],st=[(at[0]-q[0])/V,(at[1]-q[1])/V],$=[st[1],-st[0]],j=et[0]*$[0]+et[1]*$[1]>0?-1:1,Q=[$[0]*j,$[1]*j];if(I++,I%2&&A(...et,4.4)){let mt=(Et,At)=>o(Et[0]+Q[0]*.06,Et[1]+Q[1]*.06,At),ht=bh(_l[I%8]),ft=Q[0]*st[1]-Q[1]*st[0]>0?[at,q]:[q,at];c(g,mt(ft[0],.16),mt(ft[1],.16),mt(ft[1],v-.14),mt(ft[0],v-.14),1,ht,[.8,.8,.8])}I%5===0&&A(et[0]+Q[0]*.9,et[1]+Q[1]*.9,2.3)&&O.push([et[0]+Q[0]*.9,et[1]+Q[1]*.9,Math.atan2(-Q[1],-Q[0])]),q=at}}this.led=m(g.mesh(t.light,x,{lit:.3}));let k=r.key==="allianz"?e_:t_;if(r.key==="olimpico")for(let F of[-14,14])O.push([F-6.8,-47.6,1.4,6],[F+7.2,-48.4,1.7,6]);this.addetti=O,this.partita=new xl,this.nomi=r.key==="allianz"?"BIANCONERI":"GRANATA",this.gente=new Nn(t,23+O.length,k,{x:r.x,y:i.y-.115,z:r.z},{raggio:330,vicino:75}),this.dir=F=>{let U=Math.cos(F),G=Math.sin(F);return Math.atan2(U*r.ux+G*r.vx,U*r.uz+G*r.vz)},O.forEach(F=>{let U=o(F[0],F[1],0);F.c=[U[0],U[2],this.dir(F[2])]});let P=new pe;P.palla([0,0,0],[.13,.13,.13],[.97,.97,.97],0,9,6),this.pallone=m(P.mesh(t.light,x,{lit:.75})),this.pallone.matrixAutoUpdate=!0;let w=new pe,C=.15;for(let F=0;F<8;F+=2){let U=G=>[Math.cos(G/8*6.2832)*C,0,-Math.sin(G/8*6.2832)*C];w.quad([0,0,0],U(F),U(F+1),U(F+2),[0,1,0],[.1,.2,.07])}this.macchia=m(w.mesh(t.light,x,{lit:0,decal:!0})),this.macchia.matrixAutoUpdate=!0,this.P=o,this.boato=0,this.prima=0,this.fumo=new Ys(t,{x:r.x,y:i.y,z:r.z},d,r.key==="allianz"?"#e9ecef":"#a3283f"),this.tela=Ce(384,224,()=>{},4),this.tela.generateMipmaps=!0;let N=new pe,D={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[r.key],B=D[2]*1.17;for(let F of[-1,1]){let U=F*D[0],G=(j,Q,mt=0)=>o(U+F*mt,j,Q),q=[[D[2],D[1]],[-D[2],D[1]],[-D[2],D[1]+B],[D[2],D[1]+B]].map(([j,Q])=>G(-j*F,Q));c(N,...q,1,[0,0,1,1]);let Z=.35,at=[[D[2]+Z,D[1]-Z],[-D[2]-Z,D[1]-Z],[-D[2]-Z,D[1]+B+Z],[D[2]+Z,D[1]+B+Z]],V=j=>at.map(([Q,mt])=>G(-Q*F,mt,j)),et=V(.05),st=V(.75),$=[.15,.16,.18];c(N,...et,0,void 0,$),c(N,st[1],st[0],st[3],st[2],0,void 0,$);for(let j=0;j<4;j++){let Q=(j+1)%4;c(N,et[Q],et[j],st[j],st[Q],0,void 0,$)}if(r.key==="filadelfia")for(let j of[-4.6,4.6])this.palo(N,G(j,0,.4),.16,0,D[1])}this.schermi=m(N.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,s,r){t.box(e[0]-i,s,e[2]-i,e[0]+i,r,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),s=i<420;if(this.fermo.visible!==s)for(let o of this.tutto())o.visible=s;if(this.fumo.aggiorna(e,s),!s)return t.boato=0,!1;!this.saluto&&t.state==="corsa"&&(this.saluto=!0,this.fumo.accendi(16,e));{let o=Math.min(.1,Math.max(0,(e-this.prima)/1e3));this.prima=e,this.gioca(o)}t.boato=this.boato;let r=this.w.festa.value,a=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(r.z+=(.015+.075*a*a+.2*this.boato-r.z)*.05,this.ola!==null){let o=(e-this.ola)/7e3;o>2?(this.ola=null,r.y=0):(r.x=o%1,r.y=.62*Math.min(1,o*6,(2-o)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}tutto(){return[this.fermo,this.led,this.schermi,this.gente.gruppo,this.pallone,this.macchia]}gioca(t){let e=this.partita,i=this.gente,s=this.P,r=e.gol[0];e.passo(t)==="gol"&&(this.nostro=e.gol[0]>r,this.segna=this.prima,this.boato=this.nostro?1:.2,this.nostro&&(this.ola=this.segna+2500,this.fumo.accendi(15,this.segna))),this.boato=Math.max(0,this.boato-t/7),i.inizia(),e.G.forEach((h,u)=>{let f=s(h.u,h.v,0);i.uno(f[0],0,f[2],this.dir(h.dir),h.fase,h.corsa,h.gesto,h.n?h.s:2+h.s,(u*.61+.07)%1)});let a=e.arbitro,o=s(a.u,a.v,0);i.uno(o[0],0,o[2],this.dir(a.dir),a.fase,a.corsa,0,4,.33),this.addetti.forEach((h,u)=>i.uno(h.c[0],0,h.c[1],h.c[2],0,0,0,h[3]||5,(u*.37+.11)%1)),i.fine();let c=e.palla,l=s(c.u,c.v,0);this.pallone.position.set(this.S.x+l[0],this.zone.y+.02+c.h,this.S.z+l[2]),this.macchia.position.set(this.S.x+l[0],this.zone.y-.09,this.S.z+l[2])}schermo(t){let e=this.tela.image,i=e.getContext("2d"),s=384,r=224,a=t.corto,o=a?t.t-t.tGiro:t.t,c=(x,m,g,_,E,b,T="left",M=700)=>{i.font=Oe(M,_),i.fillStyle=b,i.textAlign=T,i.textBaseline="middle",i.fillText(E,x,m,g)};i.fillStyle="#07131f",i.fillRect(0,0,s,r),i.fillStyle="#0b57a4",i.fillRect(0,0,s,52);let l=this.quando,h=this.segna&&l-this.segna<7e3;if(this.partita&&(h||Math.floor(l/6e3)%2)?c(s/2,28,s-20,36,`${this.nomi} ${this.partita.gol[0]} \u2013 ${this.partita.gol[1]} OSPITI`,"#ffd21a","center"):(c(16,28,230,40,this.N||"PALMRIDE","#ffffff"),a&&c(s-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right")),h){c(s/2,134,s-40,this.nostro?150:90,this.nostro?"GOL!":"Gol ospiti",Math.floor(l/900)%2?"#ffffff":"#ffd21a","center"),this.tela.needsUpdate=!0;return}c(s/2,104,s-30,96,rp(o),"#ffffff","center");let f=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,d=[[vl(t.bike.v*3.6,1),"km/h"],t.kind?[vl(t.watts),"W"]:null,f!==null?[vl(f),"rpm"]:null,t.tBest?[rp(t.tBest),"migliore"]:t.hr?[vl(t.hr),"bpm"]:null].filter(Boolean),p=s/d.length;d.forEach(([x,m],g)=>{c(p*(g+.5),172,p-8,44,x,g===1?"#ffd21a":"#dfe7ee","center"),c(p*(g+.5),205,p-8,22,m,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){this.gente.dispose(),this.fumo.dispose();for(let t of[this.fermo,this.led,this.schermi,this.pallone,this.macchia])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},ap=(n,t,e)=>{let i=new Set;return t.zone.filter(s=>$h[s.key]&&!i.has(s.key)&&i.add(s.key)).map(s=>new $r(n,t,s,e))};var Zr=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(s,r,a)=>{let o=new s(this.cap*a);return o.set(r),o};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,s,r,a,o,c=0,l=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=s*127,this.N[d+1]=r*127,this.N[d+2]=a*127,this.C[d]=o[0],this.C[d+1]=o[1],this.C[d+2]=o[2],this.C[d+3]=c,this.U[p]=l,this.U[p+1]=h,u}t(t,e,i){let s=this.ni;this.I[s]=t,this.I[s+1]=e,this.I[s+2]=i,this.ni=s+3}quad(t,e,i,s,r,a,o=0,c=null){this.room(4,6);let l=this.nv,h=c||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],r[0],r[1],r[2],a,o,h[0],h[1]),this.v(e[0],e[1],e[2],r[0],r[1],r[2],a,o,h[2],h[3]),this.v(i[0],i[1],i[2],r[0],r[1],r[2],a,o,h[4],h[5]),this.v(s[0],s[1],s[2],r[0],r[1],r[2],a,o,h[6],h[7]),this.t(l,l+1,l+2),this.t(l,l+2,l+3)}tri(t,e,i,s,r=0,a=!0,o=null){this.room(3,3);let c=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),l=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(c,l,h)||1;c/=u,l/=u,h/=u,(o?c*(t[0]-o[0])+l*(t[1]-o[1])+h*(t[2]-o[2])<0:a&&l<0)&&(c=-c,l=-l,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],c,l,h,s,r),this.v(e[0],e[1],e[2],c,l,h,s,r),this.v(i[0],i[1],i[2],c,l,h,s,r),this.t(d,d+1,d+2)}box(t,e,i,s,r,a,o,c,l,h=l){let u=-r,f=s,d=(x,m,g)=>[t+s*x*o+u*m*a,e+g*c,i+r*x*o+f*m*a],p=(x,m,g)=>this.quad(d(x[0],x[1],0),d(m[0],m[1],0),d(m[0],m[1],1),d(x[0],x[1],1),g,l);p([1,1],[1,-1],[s,0,r]),p([-1,-1],[-1,1],[-s,0,-r]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},i_=21;function Ae(n){let t=[],e=[];for(let[i,s]of n){let r=t.length;t.push(...i);for(let a of s)e.push(r+a[0],r+a[1],r+a[2])}return{V:t,I:e}}var ei=(()=>{let n=(1+Math.sqrt(5))/2,t=Math.hypot(1,n);return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(s=>s.map(r=>r/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),op=(()=>{let n=ei.v.map(s=>[...s]),t=new Map,e=[],i=(s,r)=>{let a=s<r?s*99+r:r*99+s,o=t.get(a);if(o===void 0){let c=[0,1,2].map(h=>(n[s][h]+n[r][h])/2),l=Math.hypot(...c);o=n.length,n.push(c.map(h=>h/l)),t.set(a,o)}return o};for(let[s,r,a]of ei.f){let o=i(s,r),c=i(r,a),l=i(a,s);e.push([s,o,l],[o,r,c],[l,c,a],[o,c,l])}return{v:n,f:e}})(),es={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function Pe(n,t,e,i,s,r,a,o=0,c=1){return[n.v.map((h,u)=>{let f=1+o*Math.sin(u*12.9898+c*78.233);return[t+h[0]*s*f,e+h[1]*r*f,i+h[2]*a*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),n===es?0:2]}),n.f]}function $s(n,t,e,i,s=1){let r=[],a=[];for(let o=0;o<i;o++){let c=o/i*2*Math.PI;r.push([Math.cos(c)*e,n,Math.sin(c)*e,Math.cos(c)*.85,.5,Math.sin(c)*.85,.66*s,2])}r.push([0,t,0,0,1,0,1.12*s,2]);for(let o=0;o<i;o++)a.push([o,i,(o+1)%i]);return[r,a]}function Dn(n,t,e){let i=[],s=[];for(let r=0;r<2;r++)for(let a=0;a<e;a++){let o=a/e*2*Math.PI;i.push([Math.cos(o)*t,r?n:-.04,Math.sin(o)*t,Math.cos(o),0,Math.sin(o),r?.8:1,1])}for(let r=0;r<e;r++){let a=(r+1)%e;s.push([r,r+e,a],[a,r+e,a+e])}return[i,s]}function lp(n,t){let e=[],i=[],s=n.reduce((r,a)=>r+a[1],0)/n.length;return n.forEach(([r,a,o,c,l=.86],h)=>{let[u,f]=Pe(ei,r,a,o,c,c*l,c,.17,t+h*3.7),d=e.length;for(let p of u){let x=[p[0],(p[1]-s)*.9,p[2]],m=Math.hypot(...x)||1,g=[0,1,2].map(E=>p[3+E]*.45+x[E]/m*.75),_=Math.hypot(...g)||1;e.push([p[0],p[1],p[2],g[0]/_,g[1]/_,g[2]/_,.66+.42*Math.max(0,Math.min(1,(p[1]-s+.22)/.44)),2])}for(let p of f)i.push(p.map(x=>x+d))}),[e,i]}function cp(n,t=[[-.04,.0235],[.05,.019],[.42,.015],[.72,.0055]]){let e=[],i=[];return t.forEach(([s,r],a)=>{for(let o=0;o<n;o++){let c=o/n*2*Math.PI;if(e.push([Math.cos(c)*r,s,Math.sin(c)*r,Math.cos(c),.05,Math.sin(c),a>1?.78:1,1]),a){let l=(a-1)*n+o,h=(a-1)*n+(o+1)%n;i.push([l,l+n,h],[h,l+n,h+n])}}}),[e,i]}function n_(n,t,e,i,s){let r=[],a=[];for(let o=0;o<n;o++){let c=s+o/n*2*Math.PI,l=Math.cos(c),h=Math.sin(c),u=r.length;for(let[f,d,p]of[[0,t,.011],[i,e,.006]])for(let x=0;x<3;x++){let m=x/3*2*Math.PI;r.push([l*f+Math.cos(m)*p,d,h*f+Math.sin(m)*p,Math.cos(m),.1,Math.sin(m),.72,1])}for(let f=0;f<3;f++){let d=u+f,p=u+(f+1)%3;a.push([d,d+3,p],[p,d+3,p+3])}}return[r,a]}function hp(){let n=[],t=[];for(let r=0;r<=4;r++)for(let a=0;a<5;a++){let o=a/5*2*Math.PI,c=r/4*.82,l=.028-.01*r/4,h=.05*(r/4)**2;n.push([h+Math.cos(o)*l,c-(r?0:.03),Math.sin(o)*l,Math.cos(o),0,Math.sin(o),r%2?.9:1.05,1])}for(let r=0;r<4;r++)for(let a=0;a<5;a++){let o=r*5+a,c=r*5+(a+1)%5;t.push([o,o+5,c],[c,o+5,c+5])}let s=11;for(let r=0;r<s;r++){let a=r/s*2*Math.PI+.2,o=Math.cos(a),c=Math.sin(a),l=r%2?.1:.17,h=n.length,u=.045;[[0,.82,.3],[.16,.82+l,1],[.3,.82+l*.55,.85],[.41,.82-.1+l*.3,.06]].forEach(([f,d,p])=>{for(let x of[-1,1])n.push([.05+o*f-c*u*p*x,d-.012,c*f+o*u*p*x,.3*o,.95,.3*c,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[n,t]}var up={latifoglia:[Ae([Dn(.44,.021,5),Pe(op,0,.62,0,.3,.26,.3,.11,1),Pe(ei,.14,.77,.08,.2,.19,.2,.1,2),Pe(ei,-.15,.74,-.07,.19,.17,.19,.1,5)]),Ae([Dn(.42,.025,3),Pe(ei,0,.66,0,.31,.34,.31,.12,3)]),Ae([Pe(es,0,.56,0,.33,.44,.33)])],conifera:[Ae([Dn(.2,.028,4),$s(.12,.6,.215,7,.92),$s(.36,.82,.165,7),$s(.6,1,.115,6,1.06)]),Ae([Dn(.18,.03,3),$s(.12,.72,.21,6,.95),$s(.48,1,.14,5,1.05)]),Ae([$s(.04,1,.2,5)])],cipresso:[Ae([Dn(.1,.02,4),Pe(ei,0,.54,0,.088,.46,.088,.05,4)]),Ae([Pe(ei,0,.52,0,.088,.48,.088)]),Ae([Pe(es,0,.5,0,.1,.5,.1)])],pino:[Ae([Dn(.72,.024,5),Pe(ei,0,.84,0,.34,.13,.34,.12,5),Pe(ei,.06,.92,-.05,.2,.09,.2,.1,6)]),Ae([Dn(.72,.028,3),Pe(ei,0,.86,0,.34,.14,.34,.1,5)]),Ae([Pe(es,0,.84,0,.36,.18,.36)])],cespuglio:[Ae([Pe(ei,0,.35,0,.55,.55,.55,.14,7)]),Ae([Pe(es,0,.35,0,.6,.6,.6)]),Ae([Pe(es,0,.35,0,.6,.6,.6)])],viale:[Ae([Dn(.42,.016,5),Pe(op,0,.665,0,.215,.285,.215,.13,3),Pe(ei,.09,.8,.06,.15,.165,.15,.12,2),Pe(ei,-.1,.6,-.08,.14,.135,.14,.12,6)])],platano:[Ae([cp(6),n_(3,.4,.62,.15,.6),lp([[0,.79,0,.165],[.155,.68,.05,.145],[-.145,.7,.085,.15],[.03,.66,-.165,.145],[-.05,.59,.185,.125],[.185,.555,-.115,.12],[-.195,.56,-.085,.125],[.085,.89,.06,.115],[-.075,.87,-.075,.12]],3)]),Ae([cp(3,[[-.04,.0235],[.44,.0165],[.74,.0055]]),lp([[0,.8,.02,.19],[.13,.65,.09,.19],[-.14,.64,-.02,.195],[.05,.66,-.15,.17]],5)])],palma:[Ae([hp()]),Ae([hp()]),Ae([Pe(es,0,.86,0,.3,.12,.3)])]};function fp(n,t,e,i,s,r,a,o,c,l){let h=t.V.length,u=Math.cos(o),f=Math.sin(o),d=n.nv,p=r*a,x=[0,0,0];n.room(h,t.I.length);for(let m=0;m<h;m++){let g=t.V[m],_=g[7]===2,E=_?g[6]*1.27:g[6],b=g[7]===1?l:c;x[0]=Math.min(255,b[0]*E),x[1]=Math.min(255,b[1]*E),x[2]=Math.min(255,b[2]*E),n.v(e+(g[0]*u-g[2]*f)*p,i+g[1]*r,s+(g[0]*f+g[2]*u)*p,g[3]*u-g[5]*f,g[4],g[3]*f+g[5]*u,x,_?i_:0)}for(let m=0;m<t.I.length;m+=3)n.t(d+t.I[m],d+t.I[m+1],d+t.I[m+2])}function s_(n=!1){let t=[],e=[],i=[],s=[],r=(l,h,u,f,d)=>{let p=[0,1,2].map(E=>u[E]-l[E]),x=[0,1,2].map(E=>f[E]-h[E]),m=[p[1]*x[2]-p[2]*x[1],p[2]*x[0]-p[0]*x[2],p[0]*x[1]-p[1]*x[0]],g=Math.hypot(...m)||1,_=t.length/3;for(let E of[l,h,u,f])t.push(...E),e.push(m[0]/g,m[1]/g,m[2]/g),i.push(d);s.push(_,_+1,_+2,_,_+2,_+3)},a=(l,h,u,f,d,p=3)=>{let x=(_,[E,b,T,M])=>[[E,b,_],[T,b,_],[T,M,_],[E,M,_]],m=x(l,h),g=x(u,f);r(m[1],g[1],g[2],m[2],d),r(g[0],m[0],m[3],g[3],d),r(m[3],m[2],g[2],g[3],d),r(g[0],g[1],m[1],m[0],d),p&1&&r(m[0],m[1],m[2],m[3],d),p&2&&r(g[1],g[0],g[3],g[2],d)},o=l=>{l(1),l(-1)},c=(l,h,u)=>l>0?[h,u]:[-u,-h];if(n){let l=(h,u,f,d,p=.05)=>a(u,[-f,p,f,d],h,[-f,p,f,d],0);l(-2.3,.6,.55,.62),l(.6,2.7,.16,.45),l(-1.3,.2,.18,.95,.6),l(2.25,2.8,.97,.16),l(-2.85,-2.35,.52,.98,.78),o(h=>{for(let[u,f,d]of[[1.7,.64,.96],[-1.92,.56,.98]]){let[p,x]=c(h,f,d);a(u+.33,[p,.02,x,.55],u-.33,[p,.02,x,.55],0),a(u+.16,[p,.55,x,.71],u-.16,[p,.55,x,.71],0)}})}else{a(1.05,[-.42,.05,.42,.09],-2.25,[-.74,.05,.74,.09],0),a(2.62,[-.1,.17,.1,.26],1.25,[-.19,.15,.19,.5],1,1),a(1.25,[-.19,.15,.19,.5],.35,[-.33,.1,.33,.61],1,0),a(.35,[-.33,.1,.33,.61],-.55,[-.37,.1,.37,.67],1,0),r([-.21,.622,.34],[.21,.622,.34],[.24,.678,-.42],[-.24,.678,-.42],0),a(2.1,[-.075,.352,.075,.4],1,[-.1,.53,.1,.565],2,0),o(l=>{let[h,u]=c(l,.33,.72),[f,d]=c(l,.33,.76),[p,x]=c(l,.16,.4);a(.22,[h,.17,u,.52],-.75,[f,.1,d,.5],1,1),a(-.75,[f,.1,d,.5],-1.95,[p,.1,x,.3],2,2);let[m,g]=c(l,.38,.69);r([m,.23,.226],[g,.23,.226],[g,.48,.226],[m,.48,.226],0)}),a(-.45,[-.13,.6,.13,.98],-1.3,[-.15,.4,.15,.82],1,1),a(-1.3,[-.15,.4,.15,.82],-2.35,[-.06,.28,.06,.46],1,2),r([-.09,.74,-.444],[.09,.74,-.444],[.09,.95,-.444],[-.09,.95,-.444],0),a(.46,[-.022,.6,.022,.66],.2,[-.022,.83,.022,.89],0,0),o(l=>{let[h,u]=c(l,0,.17),[f,d]=c(l,.2,.25),[p,x]=c(l,.27,.32);a(.23,[h,.835,u,.885],.02,[f,.835,d,.885],0,0),a(.02,[f,.835,d,.885],-.5,[p,.74,x,.79],0,0)});{let h=t.length/3,u=7,f=4;for(let d=0;d<=f;d++)for(let p=0;p<u;p++){let x=Math.PI*d/f,m=p/u*6.2832,g=[Math.sin(x)*Math.cos(m),Math.cos(x),Math.sin(x)*Math.sin(m)];t.push(g[0]*.135,.785+g[1]*.135,-.17+g[2]*.135*1.1),e.push(...g),i.push(d===2?0:6)}for(let d=0;d<f;d++)for(let p=0;p<u;p++){let x=h+d*u+p,m=h+d*u+(p+1)%u;s.push(x,m,x+u,m,m+u,x+u)}}a(2.8,[-.97,.07,.97,.095],2.42,[-.97,.1,.97,.125],2),o(l=>{let[h,u]=c(l,.14,.95);a(2.52,[h,.15,u,.17],2.22,[h,.23,u,.25],1);let[f,d]=c(l,.95,.975);a(2.8,[f,.06,d,.2],2.12,[f,.06,d,.32],1)}),a(-2.36,[-.5,.8,.5,.825],-2.66,[-.5,.84,.5,.865],2),a(-2.62,[-.5,.9,.5,.92],-2.84,[-.5,.98,.5,1],1),o(l=>{let[h,u]=c(l,.5,.525);a(-2.26,[h,.46,u,.98],-2.88,[h,.4,u,1.02],1)}),a(-2.2,[-.02,.35,.02,.82],-2.5,[-.02,.35,.02,.84],0,0),a(-2.3,[-.1,.24,.1,.36],-2.62,[-.07,.26,.07,.34],0),r([.045,.265,-2.63],[-.045,.265,-2.63],[-.045,.335,-2.63],[.045,.335,-2.63],5);for(let[l,h,u]of[[1.7,.8,.155],[-1.92,.77,.205]])o(f=>{let x=f*(h-u),m=f*(h+u),g=(T,M)=>[Math.sin(T/9*6.2832)*M,Math.cos(T/9*6.2832)*M],_=(T,M,v)=>{let[A,O]=g(M,v);return[T,.36+O,l+A]};for(let T=0;T<9;T++){let M=(v,A,O,I,k)=>f<0?r(v,A,O,I,k):r(I,O,A,v,k);M(_(x,T,.36),_(m,T,.36),_(m,T+1,.36),_(x,T+1,.36),3),M(_(m,T,.36),_(m,T,.27),_(m,T+1,.27),_(m,T+1,.36),3),M(_(m+f*.002,T,.3),_(m+f*.002,T,.275),_(m+f*.002,T+1,.275),_(m+f*.002,T+1,.3),7),M(_(m,T,.27),_(m-f*.05,T,0),_(m-f*.05,T+1,0),_(m,T+1,.27),4),T%2===0&&T<8&&M([x,.36,l],_(x,T,.36),_(x,T+1,.36),_(x,T+2,.36),0)}let E=l>0?.24:.22,b=(T,M,v)=>{let[A,O]=c(f,E,E+.03),[I,k]=c(f,h-u-.02,h-u+.02),P=[[A,T,M+.03],[A,T,M-.03],[I,v,l-.025],[k,v,l+.025]];r(...P,0),r(P[3],P[2],P[1],P[0],0)};b(.42,l-.28,.46),b(.42,l+.28,.46),b(.2,l-.24,.24),b(.2,l+.24,.24)})}return{P:Float32Array.from(t),N:Int8Array.from(e.length/3*4?Array.from({length:e.length/3*4},(l,h)=>h%4===3?0:e[(h>>2)*3+h%4]*127):[]),S:Uint8Array.from(i),I:Uint16Array.from(s)}}var dp="in vec4 aS; in vec4 iA, iB; void posa(inout vec3 p, inout vec3 n){ float s=sin(iB.x), c=cos(iB.x); p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }",r_=`${dp} ${jt.lightDecl} ${jt.fogDecl} uniform vec3 uC[15]; out vec3 vN, vV; flat out vec3 vC; flat out float vG;
void main(){ int t=int(aS.x+.5), k=int(iB.y+.5); vec3 p=position, n=normal; posa(p,n); vG=t==1||t==2||t==6?1.:t==4?.6:t==5?-1.:.18; vC=t==1?uC[k*3]:t==2?uC[k*3+1]:t==6?uC[k*3+2]:t==3?vec3(.085,.085,.09):t==4?vec3(.30,.31,.33):t==5?vec3(1.,.10,.06)*(.35+.65*iB.z):t==7?vec3(.93,.80,.18):vec3(.10,.105,.115);
 vec4 mv=modelViewMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,a_=`precision highp float; in vec3 vN, vV; flat in vec3 vC; flat in float vG; in mediump vec4 vFog; ${jt.lightDecl} out vec4 o;
void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vG>=0.){ float f=1.-max(dot(n,v),0.); vec3 h=normalize(v+uSun); c=c*light(n)+uSunCol*vG*.9*pow(max(dot(n,h),0.),42.)+uSky*vG*(.10+.55*f*f*f); } o=vec4(c*vFog.a+vFog.rgb,1.); }`,Ti=[["SCUDERIA DELLA MOLE","#c8171e","#f4f4f2","#ffd21a"],["PO CORSE","#1d3f8f","#e8332a","#f4f4f2"],["DORA RACING","#f07f13","#1c6fb8","#17181b"],["MONVISO GP","#0f7f6e","#d6e24a","#f4f4f2"],["STURA MOTORI","#c9ced3","#12a5a0","#e8332a"]],o_=n=>new W(...[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255)),Eh=null;function Ah(n){let t=n.n-1,e=n.ds,i=new Float32Array(t);for(let s=0;s<t;s++){let r=0;for(let o=-3;o<=3;o++)r+=Math.abs(n.K[(s+o+t)%t])/7;let a=1/Math.max(r,1e-4);i[s]=Math.min(78,Math.sqrt(a*Math.min(38,16+a*.16)))}for(let s=0;s<2;s++){for(let r=2*t;r>0;r--){let a=r%t,o=(a+1)%t;i[a]=Math.min(i[a],Math.sqrt(i[o]*i[o]+52*e))}for(let r=0;r<2*t;r++){let a=r%t,o=(a+1)%t;i[o]=Math.min(i[o],Math.sqrt(i[a]*i[a]+2*pp(i[a])*e))}}return i}var pp=n=>Math.max(1.2,13.5-n*.155),l_=-1.95,Zs=class{constructor(t,e,i=5,s=[]){this.route=e,this.V=Ah(e),this.ferme=s,this.auto=Array.from({length:i},(a,o)=>({S:-16*(o+1)-2.9,v:0,lat:-2.35,via:.25+o*.28,tinta:Ti[o%Ti.length][1]})),this.via=0,this.partite=!1,this.arrivo=1e9,this.p={};let r=ie(e,0);Eh||=[!1,!0].map(a=>{let o=s_(a),c=new Uint8Array(o.S.length*4);return o.S.forEach((l,h)=>{c[h*4]=l}),{attributi:[["position",o.P,3],["normal",o.N,4,!0],["aS",c,4]],indici:o.I}}),this.copie=new Vs(t,i+s.length,{...Eh[0],materiale:new ee({glslVersion:de,vertexShader:r_,fragmentShader:a_,uniforms:{...t.light,uC:{value:Ti.flatMap(a=>a.slice(1).map(o_))}}})},{...Eh[1],materiale:Ws(t,dp+qs,1.2)},{x:r.x,y:r.y,z:r.z},{raggio:520,vicino:110}),this.gruppo=this.copie.gruppo}posa(t,e,i,s,r,a=!0){let o=this.route.length,c=ie(this.route,(e%o+o)%o,this.p),l=this.copie.o;this.copie.metti(c.x-c.tz*i-l.x,c.y-l.y,c.z+c.tx*i-l.z,Math.atan2(c.tx,c.tz)+s,Math.atan(c.grade),t%Ti.length,r,0,a)}aggiorna(t,e,i,s,r){e&&(this.partite=!0);let a=this.route.length,o=this.V.length,c=[];this.partite&&(this.via+=t),this.arrivo=1e9,this.copie.inizia(),this.auto.forEach((l,h)=>{if(this.via>l.via){let f=Math.floor((l.S%a+a)%a/this.route.ds)%o,d=this.V[f],p=h?this.auto[h-1]:null;if(p){let x=p.S-l.S-5.5;x<7+l.v*.3&&(d=Math.min(d,Math.max(0,p.v-(7+l.v*.3-x)*.9)))}l.v+=Math.max(-30*t,Math.min(pp(l.v)*t,d-l.v)),l.S+=l.v*t,l.lat+=(l_-l.lat)*Math.min(1,t*.8)}this.posa(h,l.S,l.lat,0,l.v<2||Math.floor(r/120)%2?1:0);let u=((l.S-i)%a+a)%a;u>a/2&&(u-=a),c.push({g:u,v:l.v}),u<0&&l.v>s+4&&(this.arrivo=Math.min(this.arrivo,-u/(l.v-s)))});for(let[l,h,u,f]of this.ferme)this.posa(f,l,h,u,.2,!1);return this.copie.fine(),c.sort((l,h)=>Math.abs(l.g)-Math.abs(h.g)).slice(0,2)}dispose(){this.copie.dispose()}};var Th=[1,1,1],gp=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Jr=n=>n.map(t=>t/255),mp=(n,t)=>n.map(e=>e*t),is=n=>n.map(t=>-t),wi=[0,1,0],yl=[0,-1,0],wh=(n,t,e,i)=>{let s=[0,1,2].map(c=>e[c]-n[c]),r=[0,1,2].map(c=>i[c]-t[c]),a=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],o=Math.hypot(...a)||1;return a.map(c=>c/o)};function fn(n,t,e,i,s,r,a,o=0,c=void 0){let l=wh(t,e,i,s),h=l[0]*r[0]+l[1]*r[1]+l[2]*r[2]>=0,u=h?l:is(l);n instanceof pe?n.quad(...h?[t,e,i,s]:[e,t,s,i],u,a,o,c):n.quad(...h?[t,e,i,s]:[e,t,s,i],u,a,o,c||null)}var Ml=[...Ti.map(([,n,t])=>{let e="#"+gp(n).map(i=>Math.round(i*.82).toString(16).padStart(2,"0")).join("");return[n,t,e,e,4]}),["#ff6a13","#eef3f3","#ff6a13","#ff6a13",6]];function xp(n,t,e,i,s,r,a,o,c,l,h,u,f){let[d,p,x]=s.box,m=Math.round((p-d)/8),g=(p-d)/m,_=9.6,E=16,b=17,T=3.45,M=4.5,v=7.5;for(let A=0;A<m;A++){let O=d+A*g,I=O+g;if(O<r||O>=a)continue;let k=Math.floor(A/4)%Ti.length,[,P,w]=Ti[k].map(($,j)=>j?gp($):$),C=c(O,-x),N=is(C),D=($,j,Q)=>{let mt=O+$*g;return o(mt,x*(l(mt)+j),Q)},B=D(0,0,0),F=D(1,0,0),U=Math.hypot(F[0]-B[0],F[2]-B[2])||1,G=[(F[0]-B[0])/U,0,(F[2]-B[2])/U],q=($,j,Q,mt,ht,ft,Et,At,Nt,Gt)=>fn($,D(Q,j,ht),D(mt,j,ht),D(mt,j,ft),D(Q,j,ft),Et,At,Nt,Gt),Z=($,j,Q,mt,ht,ft,Et,At,Nt,Gt)=>fn($,D(mt,j,ft),D(ht,j,ft),D(ht,Q,ft),D(mt,Q,ft),Et,At,Nt,Gt),at=($,j,Q,mt,ht,ft,Et,At)=>fn($,D(j,Q,ht),D(j,mt,ht),D(j,mt,ft),D(j,Q,ft),Et,At),V=($,j,Q,mt,ht,ft,Et,At,Nt=At)=>{q($,mt,j,Q,ft,Et,C,At),q($,ht,j,Q,ft,Et,N,At),at($,j,mt,ht,ft,Et,is(G),At),at($,Q,mt,ht,ft,Et,G,At),Z($,mt,ht,j,Q,Et,wi,Nt)};if(Z(n,.72,2.6,0,1,.13,wi,[206,208,210],13,[0,0,2,0,2,.5,0,.5]),q(n,2.6,0,1,-.3,.13,N,[168,170,173]),Z(n,2.6,_-1.4,0,1,.03,wi,[128,131,137],13,[0,0,1,0,1,.7,0,.7]),Z(n,_-1.4,_+.4,0,1,.04,wi,[198,200,202],13,[0,0,2,0,2,.5,0,.5]),Z(i,5.55,5.67,0,1,.045,wi,[.95,.95,.94]),A%2===0){for(let $ of[.12,1.86])Z(i,5.9,_-1.45,$,$+.02,.045,wi,Jr(P));Z(i,_-1.55,_-1.45,.12,1.88,.055,wi,Jr(P))}if(A%4===1){V(n,.04,.8,1.15,1.55,.13,1.06,mp(P,.9),[70,74,80]);for(let $=0;$<5;$++)q(e,1.4,.08+$*.14,.19+$*.14,1.1,1.5,N,[[.32,.62,.86],[.2,.72,.52],[.86,.7,.24]][$%3]);q(n,1.38,.06,.78,1.08,1.52,C,[44,47,52]),Z(n,.95,2.45,.02,.82,2.55,wi,P),Z(n,.95,2.45,.02,.82,2.43,yl,[206,209,212]),q(n,.95,.02,.82,2.43,2.6,C,w),q(n,2.45,.02,.82,2.43,2.6,N,w),at(n,.02,.95,2.45,2.43,2.6,is(G),P),at(n,.82,.95,2.45,2.43,2.6,G,P);for(let $ of[.04,.42,.79])q(n,1.6,$,$+.012,.13,2.45,C,[176,181,186]),q(n,1.6,$,$+.012,.13,2.45,N,[176,181,186]),at(n,$,1.55,1.65,.13,2.45,is(G),[176,181,186])}for(let[$,j]of[[0,.075],[.925,1]])q(n,_,$,j,0,T,C,[236,238,240]);let et=mp(Jr(P),.75).map($=>$+.12),st=[.84,.85,.87];Z(e,_,E,.075,.925,.05,wi,[.6,.62,.65]),q(e,E,.075,.925,0,2.05,C,et),q(e,E,.075,.925,2.05,2.35,C,Jr(w)),q(e,E,.075,.925,2.35,T,C,st),at(e,.075,_,E,0,T,G,st),at(e,.925,_,E,0,T,is(G),st),Z(e,_,E,.075,.925,T,yl,[.62,.64,.67]);for(let $ of[10.6,13.4])Z(e,$,$+.35,.18,.82,T-.02,yl,[1.6,1.6,1.55]);if(A%2===0&&q(e,_-.04,.02,1.98,T,M,C,Th,1,h(u.squadra(k))),A%4!==1)for(let[$,j]of[[.16,10.5],[.25,10.5],...A%4===3?[[.2,11.25],[.82,10.6]]:[]]){let Q=D($,j,0),mt=1.34;e.tubo([{p:[Q[0],Q[1]+.05,Q[2]],a:.35},{p:[Q[0],Q[1]+mt,Q[2]],a:.35}],[.085,.085,.09],8),e.tubo([{p:[Q[0],Q[1]+mt,Q[2]],a:.35},{p:[Q[0],Q[1]+mt+.005,Q[2]],a:.05}],[.16,.16,.17],8),e.tubo([{p:[Q[0],Q[1]+.63,Q[2]],a:.355},{p:[Q[0],Q[1]+.7,Q[2]],a:.355}],Jr(w),8)}A%4===2&&V(n,.45,.8,11.2,11.9,.05,1.05,P,[58,62,68]),q(n,_-.05,0,1,M,M+.56,C,[176,203,217]),q(n,_-.07,0,1,M+.56,M+.63,C,[248,249,250]),Z(n,_-.05,11.6,0,1,M,wi,[206,208,210]);for(let[$,j,Q]of[[_+.12,A*7+3,.02],[_+.95,A*11+5,.34]]){let mt=Math.abs(Math.sin(j*12.9898)*43758.5453)%1,ht=Math.floor(mt*20)/20,ft=Math.floor(mt*8),Et=ft/8+.002,At=(ft+1)/8-.002,Nt=[D(0,$,M+Q),D(1,$,M+Q),D(1,$,M+Q+1.25),D(0,$,M+Q+1.25)],Gt=[C[0]*.88,.47,C[2]*.88],se=Math.round(254*(O/f)),Yt=wh(...Nt),Se=Yt[0]*C[0]+Yt[2]*C[2]>=0,_e=[ht,At,ht+g/10,At,ht+g/10,Et,ht,Et];Se?t.quad(...Nt,Gt,[236,236,236],se,_e):t.quad(Nt[1],Nt[0],Nt[3],Nt[2],Gt,[236,236,236],se,_e)}{let $=[D(0,11.6,M),D(1,11.6,M),D(1,11.6,v),D(0,11.6,v)],j=wh(...$),Q=j[0]*C[0]+j[2]*C[2]>=0;n.quad(...Q?$:[$[1],$[0],$[3],$[2]],C,[226,234,240],4,[0,0,2,0,2,1,0,1])}Z(n,_-.9,11.6,0,1,v,yl,[220,224,228]),q(n,_-.9,0,1,v,v+.45,C,[246,247,248]),q(n,_-.92,0,1,v+.1,v+.2,C,P),Z(n,_-.9,b,0,1,v+.45,wi,[222,226,229]),q(n,b,0,1,-3,v+.45,N,[204,209,214]),q(n,b+.02,0,1,3.2,3.5,N,P),A%2===0&&q(e,b+.06,.08,.92,.2,2.35,N,Th,1,h(u.pannello((A>>1)%4)));for(let[$,j,Q,mt]of[[A===0,0,is(G),-.008],[A===m-1,1,G,1.008]])$&&(at(n,j,_-.05,b,-3,v+.45,Q,[224,228,232]),at(n,mt,_-.05,b,v+.1,v+.2,Q,P),fn(e,D(mt,_+.4,2.6),D(mt,b-.4,2.6),D(mt,b-.4,4.75),D(mt,_+.4,4.75),Q,Th,1,h(u.pannello(0))))}}function Rh(n){let[t,e]=n.box,i=Math.round((e-t)/8),s=(e-t)/i,r=[],a=[];for(let o=0;o<i;o+=4){let c=o/4%Ti.length,l=h=>t+(o+h)*s;a.push([l(1.5),12.9,c]),r.push([l(1.22),1.98,0,c],[l(1.48),2.05,0,c],[l(1.66),1.95,0,c],[l(.55),8.9,0,c],[l(1.24),10.6,2,c],[l(1.78),10.9,1,c],[l(2.4),8.7,2,c],[l(2.62),9,1,c])}return{G:r,F:a}}var Js=class{constructor(){this.p=[],this.u=[],this.i=[]}quad(t,e,i,s,r,a,o,c){let l=this.p.length/3;this.p.push(...t,...e,...i,...s),this.u.push(r,o,a,o,a,c,r,c),this.i.push(l,l+1,l+2,l,l+2,l+3)}mesh(t){let e=new fe;e.setAttribute("position",new he(this.p,3)),e.setAttribute("uv",new he(this.u,2)),e.setIndex(this.i);let i=new ne(e,t);return i.renderOrder=7,i}};function Sl(n){let t=Ce(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.62)";for(let i=0;i<4;i++)e.fillRect(i*16+7,0,1.6,64),e.fillRect(0,i*16+7,64,1.6);e.fillStyle="rgba(255,255,255,.95)",e.fillRect(0,38,64,3)},4);return t.wrapS=t.wrapT=yn,new ee({glslVersion:de,side:le,transparent:!0,depthWrite:!1,uniforms:{...n,uMap:{value:t}},vertexShader:`${jt.lightDecl} ${jt.fogDecl} out highp vec2 vU; out vec3 vC; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=vec3(.46,.49,.52)*light(vec3(0.,1.,0.))*vFog.a+vFog.rgb; gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in highp vec2 vU; in vec3 vC; uniform sampler2D uMap; out vec4 o; void main(){ o=vec4(vC,texture(uMap,vU).a); }"})}function vp(n,t){let e=new pe,i=[.95,.96,.97],s=[.8,.12,.16],r=[.1,.14,.19],a=[.35,.37,.4];e.palla([0,0,.1],[1,1.05,2.2],i,0,10,6),e.palla([0,.24,1],[.97,.84,1.6],r,0,10,6),e.tubo([{p:[0,.35,-1.2],a:.62},{p:[0,.62,-3.2],a:.3},{p:[0,.95,-6.2],a:.16}],i,7),e.box(-.05,.9,-6.8,.05,2.35,-5.9,s),e.box(-1,.84,-5.2,1,.92,-4.75,s),e.box(-.14,.9,-.2,.14,1.5,.2,a),e.palla([0,-.95,1.7],[.26,.26,.26],r,0,6,4);for(let h of[-1,1]){e.box(h*.95-.05,-1.55,-1.5,h*.95+.05,-1.45,2.1,a);for(let u of[-.7,1.1])e.box(h*.82-.04,-1.5,u-.04,h*.82+.04,-.6,u+.04,a)}let o=new pe;for(let h=0;h<3;h++){let u=h*2.0944,f=Math.cos(u),d=Math.sin(u),p=(x,m)=>[f*x-d*m,0,d*x+f*m];o.quad(p(.2,.15),p(5.3,.15),p(5.3,-.15),p(.2,-.15),wi,[.2,.21,.23])}let c=e.mesh(n,t),l=o.mesh(n,t,{side:le});return l.position.y=1.52,c.add(l),{corpo:c,pale:l}}var _p=[214,44,40],yp=[246,247,248],c_=[214,219,224],ii=[1,1,1],ns=n=>{let t=Math.sin(n*127.1+4.7)*43758.5453;return t-Math.floor(t)};var Ch=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},h_=16,u_=8;function qe(n,t,e,i,s,r,a,o=0,c=null,l=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=s[0]-e[0],p=s[1]-e[1],x=s[2]-e[2],m=Ch([u*x-f*p,f*d-h*x,h*p-u*d]);m[0]*r[0]+m[1]*r[1]+m[2]*r[2]>=0?n.quad(t,e,i,s,l||m,a,o,c):n.quad(s,i,e,t,l||m.map(g=>-g),a,o,c&&[c[6],c[7],c[4],c[5],c[2],c[3],c[0],c[1]])}var Ih=40,Le={nome:n=>[0,n*Ih,512,Ih],metri:n=>[520+n*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:n=>[520+n%2*250,250+Math.floor(n/2)*80,246,77],ponte:n=>[0,648+n*74,1024,72],arco:[0,946,1024,76],squadra:n=>[520,412+n*46,500,44],blu:[800,10,60,60]},dn=([n,t,e,i],s=1.2)=>[(n+s)/1024,1-(t+i-s)/1024,(n+e-s)/1024,1-(t+s)/1024],f_=n=>Ce(1024,1024,t=>{let e=(o,c,l,h,u,f,d="center")=>{t.font=Oe(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(o).width);t.save(),t.translate(c,l+u*.05),t.scale(p,1),t.fillText(o,0,0),t.restore()};n.curve.forEach(([,o],c)=>{let[l,h,u,f]=Le.nome(c);t.fillStyle="#ffffff",t.fillRect(l,h,u,f),t.fillStyle="#c8202a",t.fillRect(l,h,62,f),e(String(c+1),l+31,h+f/2,50,36,"#fff"),e(o.toUpperCase(),l+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((o,c)=>{let[l,h,u,f]=Le.metri(c);t.fillStyle="#fff",t.fillRect(l,h,u,f),t.fillStyle="#17181b",t.fillRect(l+6,h+6,u-12,f-12),e(o,l+u/2,h+f/2,u-22,96,"#fff")});{let[o,c,l,h]=Le.rosso;t.fillStyle="#d2222a",t.fillRect(o,c,l,h/2),t.fillStyle="#fff",t.fillRect(o,c+h/2,l,h/2)}{let[o,c,l,h]=Le.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(o+u*l/8,c+f*h/6,l/8+1,h/6+1)}Ti.forEach(([o,c,l],h)=>{let[u,f,d,p]=Le.squadra(h);t.fillStyle=c,t.fillRect(u,f,d,p),t.fillStyle=l,t.fillRect(u,f+p-6,d,6),t.fillRect(u,f,26,p),t.fillRect(u+d-26,f,26,p),e(o,u+d/2,f+p/2-3,d-90,38,h===4?"#17181b":"#ffffff")});{let[o,c,l,h]=Le.blu;t.fillStyle="#1550c4",t.fillRect(o,c,l,h)}for(let o=0;o<4;o++)Bs(t,o,...Le.pannello(o)),Bs(t,o,...Le.ponte(o));let[i,s,r,a]=Le.arco;t.fillStyle="#c8202a",t.fillRect(i,s,r,a);for(let o=0;o<6;o++)for(let c=0;c<4;c++)for(let l of[0,1])t.fillStyle=(o+c)%2?"#111":"#fff",t.fillRect(l?r-114+o*19:o*19,s+c*19,19,19);e(`GRAN PREMIO DI ${n.nome.toUpperCase()}`,r/2,s+a/2,r-280,66,"#fff")},8);function d_(n){let t=Ah(n),e=t.length,i=n.ds,s=[];for(let r=0;r<e;r++)if(t[r]>t[(r+1)%e]+1e-4&&t[r]>=t[(r+e-1)%e]){let a=r;for(;a<e-1&&t[a+1]<t[a];)a++;if(t[r]-t[a]>22){let o=r*i+6,c=Math.min(a*i-4,o+90);s.push([o,c,-1.95],[o+14,c-8,-1.62])}r=a}return s}var bl=class{constructor(t,e,i,s=!0){let r=this.C=ta[e.circuito],a=e.length,o=Math.round(a/280);this.w=t,this.route=e,this.N=ts(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=f_(r),t.renderer.initTexture(this.tex),this.filo=Sl(t.light),this.frenate=d_(e);let c=this.zone(e);for(let l=0;l<o;l++)this.tratti.push(this.tratto(l*a/o,(l+1)*a/o,c));this.semaforo(),this.schermone(),this.personale(c),this.monta(s),this.eli=vp(t.light,this.tex),t.scene.add(this.eli.corpo),this.prima=0}monta(t){this.auto?.dispose();let e=this.route,i=this.C.box[2],s=Rh(this.C).F.map(([r,a,o])=>[r,i*(ie(e,r).width/2+a),i*Math.PI/2,o]);this.auto=new Zs(this.w,e,t?5:0,s)}personale(t){let e=this.route,i=this.C,s=ie(e,0),r=this.persone=[],a=new pe,o=(l,h,u,f,d,p,x)=>{let m=ie(e,l),g=h*(m.width/2+u),_=[-m.tz*h,m.tx*h],E=d===2?[m.tx,m.tz]:d===1?_:[-_[0],-_[1]],b={x:m.x-m.tz*g-s.x,y:m.y+f-s.y,z:m.z+m.tx*g-s.z,dir:Math.atan2(E[0],E[1]),divisa:p,posto:x,seme:ns(r.length*3+1)};return r.push(b),[b,m,_]};for(let[l,h,u,f]of Rh(i).G)o(l,i.box[2],h,h<2.6?.13:.04,u,f,0);i.curve.forEach(([l])=>{let h=t.find(b=>l>b[0]-25&&l<b[1]+25),u=h?-h[2]:1,f=l-14;if(f>i.galleria[0]-10&&f<i.galleria[1]+10)return;let d=i.tribune.some(b=>b[2]===u&&f>b[0]-3&&f<b[1]+3),[p,x,m]=o(f,d?-u:u,1.45,-.13,0,Ti.length,1),g=(b,T)=>[p.x-m[0]*.3+x.tx*b,p.y+T,p.z-m[1]*.3+x.tz*b],_=[-m[0],0,-m[1]],E=dn(Le.blu,6);a.quad(g(-.02,1.2),g(.02,1.2),g(.02,2.95),g(-.02,2.95),_,[.85,.86,.88]);for(let b=0;b<4;b++)a.quad(g(-.02-b*.26,2.2),g(-.28-b*.26,2.2),g(-.28-b*.26,2.92),g(-.02-b*.26,2.92),_,ii,6.4,E)}),this.gente=new Nn(this.w,r.length,Ml,{x:s.x,y:s.y,z:s.z},{raggio:125,vicino:40});let c=this.bandiere=a.mesh(this.w.light,this.tex,{lit:.5,side:le});c.position.set(s.x,s.y,s.z),c.visible=!1,this.w.scene.add(c),c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1}zone(t){let e=[],i=.011764705882352941;for(let s=0;s<t.n-1;s++){let r=Math.abs(t.K[s])>i?Math.sign(t.K[s]):0,a=e[e.length-1];r&&(a&&a[2]===r&&s*t.ds-a[1]<7?a[1]=s*t.ds:e.push([s*t.ds,s*t.ds,r]))}return e.filter(s=>s[1]-s[0]>5)}tratto(t,e,i){let s=this.route,r=s.length,a=ie(s,(t+e)/2),o=new Zr(6e3),c=new Zr(3e3),l=new pe,h=new pe,u=new Js,f=this.C,d={},p=(P,w,C)=>(ie(s,P,d),[d.x-d.tz*w-a.x,d.y+C-a.y,d.z+d.tx*w-a.z]),x=P=>ie(s,P,d).width/2,m=(P,w)=>(ie(s,P,d),[-d.tz*w,0,d.tx*w]),g=P=>P>=t-1e-6&&P<e-1e-6,_=(P,w)=>f.tribune.some(C=>C[2]===w&&P>C[0]-2&&P<C[1]+2),E=(P,w)=>f.box[2]===w&&P>f.box[0]-6&&P<f.box[1]+6,b=(P,w)=>!(P>f.galleria[0]-6&&P<f.galleria[1]+6)&&!E(P,w)&&(f.tribune.some(C=>C[2]===w&&P>C[0]-7&&P<C[1]+7)||i.some(C=>C[2]===-w&&P>C[0]-18&&P<C[1]+18)),T=3,M=Math.max(1,Math.round((e-t)/T)),v=(e-t)/M;for(let P=0;P<M;P++){let w=t+P*v,C=w+v,N=x(w)+.55,D=x(C)+.55,B=i.find(q=>w>q[0]-14&&w<q[1]+10),F=B?Math.floor(w/T)%2?_p:yp:c_;for(let q of[-1,1]){let Z=p(w,q*N,0),at=p(C,q*D,0),V=p(C,q*D,1.02),et=p(w,q*N,1.02),st=m(w,-q);if(qe(o,Z,at,V,et,st,F,h_,[0,0,1,0,1,1,0,1]),_(w,q)||qe(o,Z,at,V,et,st.map($=>-$),[128,134,139]),b(w,q)){let ht=w/.8,ft=C/.8,Et=(Gt,se,Yt,Se)=>p(Gt,q*(se+Yt),Se),At=(ie(s,w,d),[-d.tx,0,-d.tz]),Nt=[146,152,158];u.quad(Et(w,N,.09,1),Et(C,D,.09,1),Et(C,D,.09,3),Et(w,N,.09,3),ht,ft,1/.8,3/.8),u.quad(Et(w,N,.09,3),Et(C,D,.09,3),Et(C,D,.09-.42,3.5),Et(w,N,.09-.42,3.5),ht,ft,3/.8,3/.8+.82),fn(o,Et(w,N,.09,.9),Et(w,N,.09+.08,.9),Et(w,N,.09+.08,3),Et(w,N,.09,3),At,Nt),fn(o,Et(w,N,.09,.9),Et(w+.08,N,.09,.9),Et(w+.08,N,.09,3),Et(w,N,.09,3),st,Nt),fn(o,Et(w,N,.09-.42,3.5-.03),Et(w,N,.09,3-.03),Et(w,N,.09+.06,3+.05),Et(w,N,.09-.38,3.5+.05),At,Nt)}}let U=Math.floor(w/60),G=w-U*60;if(G>=20&&G<35&&!B){let q=U%2?1:-1,Z=.49,at=dn(Le.pannello(U%4)),V=[p(w+.04,q*(N-.55+Z),.05),p(C-.04,q*(D-.55+Z),.05),p(C-.04,q*(D-.55+Z),.98),p(w+.04,q*(N-.55+Z),.98)],et=m(w,-q);q<0?l.quad(...V,et,ii,1,at):l.quad(V[1],V[0],V[3],V[2],et,ii,1,at)}}for(let[P,w,C]of i)for(let[N,D,B]of[[P-4,w+4,C],[w-3,w+15,-C]])for(let F=Math.ceil(N/1.2)*1.2;F<D;F+=1.2){let U=(F%r+r)%r;if(!g(U))continue;let G=x(U),q=x(U+1.2),Z=Math.round(F/1.2)%2?_p:yp;qe(o,p(U,B*(G-.42),.022),p(U+1.2,B*(q-.42),.022),p(U+1.2,B*(q+.45),.075),p(U,B*(G+.45),.075),[0,1,0],Z)}let A=(P,w,C,N,D=[.96,.96,.95],B=.012,F=C,U=N)=>{let G=(P%r+r)%r;g(G)&&h.quad(p(G,C,B),p(G,N,B),p(G+w-P,U,B),p(G+w-P,F,B),[0,1,0],D)},O=[.412,.417,.43];{let P=x(0)-.25;A(-.3,.3,-P,P);for(let w=1;w<=20;w++){let C=-8*w,N=(w%2?1:-1)*2.35;A(C,C+.16,N-1.25,N+1.25);for(let D of[-1.25,1.13])A(C-1.1,C,N+D,N+D+.12);for(let D of[-.8,.8])A(C-4.4,C+2.6,N+D-.1,N+D+.1,O,.01)}}for(let[P,w,C]of this.frenate)for(let N=P;N<w;N+=4)for(let D of[-.8,.8])A(N,Math.min(w,N+4),C+D-.1,C+D+.1,O,.01);this.C.curve.forEach(([P],w)=>{let C=i.find(F=>P>F[0]-25&&P<F[1]+25),N=C?-C[2]:1,D=P-26,B=(F,U,G,q,Z,at)=>{let V=ie(s,F),et=[-V.tx,0,-V.tz],st=-V.tz*N,$=V.tx*N,j=V.width/2+1.15+q/2,Q=[V.x+st*j-a.x,V.y-a.y,V.z+$*j-a.z],mt=[-V.tz,0,V.tx],ht=(ft,Et,At=0)=>[Q[0]+mt[0]*ft+et[0]*At,Q[1]+Et,Q[2]+mt[2]*ft+et[2]*At];l.quad(ht(-q/2,U,.02),ht(q/2,U,.02),ht(q/2,G,.02),ht(-q/2,G,.02),et,ii,1,dn(Z)),l.quad(ht(q/2,U),ht(-q/2,U),ht(-q/2,G),ht(q/2,G),et.map(ft=>-ft),[.4,.42,.45]);for(let ft of[-q*.38,q*.38])l.quad(ht(ft-.03,-.3,.01),ht(ft+.03,-.3,.01),ht(ft+.03,at,.01),ht(ft-.03,at,.01),et,[.55,.57,.6])};if(g(D)&&!_(D,N)&&B(D,1.35,1.35+2.7*Ih/512*1.6,2.7,Le.nome(w),1.4),[0,4,9,10,13].includes(w))for(let[F,U]of[[0,100],[1,50]]){let G=P-U;g(G)&&!_(G,N)&&B(G,1.15,1.95,.8,Le.metri(F),1.2)}});for(let[P,w]of[610,2010,2300].entries())g(w)&&this.ponte(l,w,a,dn(Le.ponte(P===1?0:P+1)));for(let P of f.tribune)this.tribuna(o,c,l,P,t,e,p,m,x);if(xp(o,c,l,h,f,t,e,p,m,x,dn,Le,r),f.barche.forEach(([P,w,C,N],D)=>{for(let B=P,F=0;B<w;F++){let U=ns(D*31+F),G=24+22*U,q=5.6+G*.075;g(B)&&this.barca(o,p(B,C*(x(B)+N),0),m(B,C),G,q/2,F+D*9,-ie(s,B).y-.15),B+=q+1.6+2*ns(F+50)}}),f.palme){for(let[P,w,C,N]of[[8,196,-1,14],[3104,3292,-1,14],[862,936,1,12],[2210,2390,1,18]])for(let D=P,B=0;D<w;D+=N,B++)if(g(D)){let F=p(D,C*(x(D)+2.1),0);fp(o,up.palma[0],F[0],F[1]-.1,F[2],8.5+3*ns(B+P),1,ns(B*3)*6,[92,136,60],[128,106,82])}}let I=new Ve;I.position.set(a.x,a.y,a.z);let k=(P,w,C)=>{let N=P.done();if(!N)return;let D=new fe;D.setAttribute("position",new Dt(N.P,3)),D.setAttribute("normal",new Dt(N.N,4,!0)),D.setAttribute("aCol",new Dt(N.C,4,!0)),D.setAttribute("aUv",new Dt(N.U,2)),D.setIndex(new Dt(N.I,1));let B=new ne(D,w);B.renderOrder=C,I.add(B)};k(o,this.w.matObj,2),k(c,this.w.matFolla,1),l.p.length&&I.add(l.mesh(this.w.light,this.tex,{lit:.62,side:Mi})),h.p.length&&I.add(h.mesh(this.w.light,this.tex,{decal:!0,side:le})),u.p.length&&I.add(u.mesh(this.filo)),this.w.scene.add(I),I.updateMatrixWorld(!0);for(let P of[I,...I.children])P.matrixAutoUpdate=!1;return I}ponte(t,e,i,s){let r=ie(this.route,e),a=r.width/2+1.1,o=[-r.tz,0,r.tx],c=[-r.tx,0,-r.tz],l=(u,f,d=0)=>[r.x-i.x+o[0]*u+c[0]*d,r.y-i.y+f,r.z-i.z+o[2]*u+c[2]*d],h=[.3,.32,.35];t.quad(l(-a,5,.22),l(a,5,.22),l(a,6.35,.22),l(-a,6.35,.22),c,ii,1,s),t.quad(l(a,5,-.22),l(-a,5,-.22),l(-a,6.35,-.22),l(a,6.35,-.22),c.map(u=>-u),ii,1,s),t.quad(l(-a,5,-.22),l(a,5,-.22),l(a,5,.22),l(-a,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=l(u*a,0);for(let[d,p,x,m,g]of[[[-.16,.16],[.16,.16],0,0,c],[[.16,-.16],[-.16,-.16],0,0,c.map(_=>-_)],[[.16,.16],[.16,-.16],0,0,o],[[-.16,-.16],[-.16,.16],0,0,o.map(_=>-_)]]){let _=(E,b)=>l(u*a+E[0],b,E[1]);t.quad(_(d,-.4),_(p,-.4),_(p,6.35),_(d,6.35),g,h)}}}tribuna(t,e,i,[s,r,a,o,c],l,h,u,f,d){let p=Math.max(1,Math.round((r-s)/6)),x=(r-s)/p,m=2,g=.44,_=.84,E=(T,M)=>a*(d(T)+o+M*_),b=T=>m+T*g;for(let T=0;T<p;T++){let M=s+T*x,v=M+x;if(M<l||M>=h)continue;let A=f(M,-a),O=A.map(w=>-w),I=Ch([A[0]*g,_,A[2]*g]),k=Math.floor(T/2)%2?[255,255,255]:[236,84,78],P=(w,C,N,D)=>[u(M,E(M,w),C),u(v,E(v,w),C),u(v,E(v,N),D),u(M,E(M,N),D)];if(qe(t,...P(0,b(0),c,b(c)),[0,1,0],k,u_,[0,0,x/8,0,x/8,c/8,0,c/8],I),qe(t,...P(c,-2.4,c,b(c)+1.1),O,T%2?[222,226,230]:[206,211,217],12,[0,0,x/4,0,x/4,2,0,2]),T%3===1){let N=M-x*.35,D=v+x*.35,B=(F,U)=>u(F,E(F,c)+a*.06,U);fn(i,B(N,2),B(D,2),B(D,3.75),B(N,3.75),O,ii,1,dn(Le.pannello(Math.floor(T/3)%4)))}qe(t,...P(c,b(c),c,b(c)+1.1),A,[226,230,234]),qe(t,...P(0,-.6,0,m),A,[226,230,234]);for(let[w,C]of[[T===0,M],[T===p-1,v]])if(w){let N=u(C,E(C,0),-.6),D=u(C,E(C,c),-.6),B=u(C,E(C,c),b(c)+1.1),F=u(C,E(C,0),m),U=u(C+(C===M?-1:1),0,0),G=u(C,0,0);qe(t,N,D,B,F,[U[0]-G[0],0,U[2]-G[2]],[206,212,218])}{let w=dn(Le.pannello(Math.floor(T/3)%4));for(let C of[0,1]){let N=M+x*C/2+.03,D=M+x*(C+1)/2-.03,B=[u(N,E(N,0)-a*.05,1.04),u(D,E(D,0)-a*.05,1.04),u(D,E(D,0)-a*.05,1.96),u(N,E(N,0)-a*.05,1.96)];a<0?i.quad(...B,A,ii,1,w):i.quad(B[1],B[0],B[3],B[2],A,ii,1,w)}}for(let w=0;w<c;w++){let C=b(w+.4),N=[u(M,E(M,w+.4),C-.03),u(v,E(v,w+.4),C-.03),u(v,E(v,w+.4),C+1.22),u(M,E(M,w+.4),C+1.22)],D=ns(T*7+w*13+s),B=Math.floor(D*20)/20,F=B+x/10,U=Math.floor(ns(T*3+w*5+s)*8),G=U/8+.002,q=(U+1)/8-.002,Z=255*(1-.14*w/c)*(.9+.1*D);qe(e,...N,A,[Z,Z,Z],Math.round(254*((s+T*x)/this.route.length)),[B,q,F,q,F,G,B,G],Ch([A[0],.55,A[2]]))}if(T%2===0){let w=u(M,E(M,c),0),C=b(c)+1.1,N=dn(T%4?Le.scacchi:Le.rosso),D=f(M,1),B=[-D[2],0,D[0]],F=(U,G)=>[w[0]+B[0]*U,w[1]+G,w[2]+B[2]*U];i.box(w[0]-.03,w[1]+C-.4,w[2]-.03,w[0]+.03,w[1]+C+2.6,w[2]+.03,[.7,.72,.75]);for(let U=0;U<4;U++){let G=U/4,q=(U+1)/4,Z=V=>N[0]+(N[2]-N[0])*V,at=6.1+.2*U;i.quad(F(G*1.7,C+1.3),F(q*1.7,C+1.3),F(q*1.7,C+2.55),F(G*1.7,C+2.55),D,ii,at,[Z(G),N[1],Z(q),N[3]]),i.quad(F(q*1.7,C+1.3),F(G*1.7,C+1.3),F(G*1.7,C+2.55),F(q*1.7,C+2.55),D.map(V=>-V),ii,at,[Z(q),N[1],Z(G),N[3]])}}}}barca(t,e,i,s,r,a,o){let c=[-i[2],0,i[0]],l=(m,g,_)=>[e[0]+i[0]*m*s+c[0]*g*r,e[1]+o+_,e[2]+i[2]*m*s+c[2]*g*r],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][a%5],f=[252,252,252],d=[74,98,122];for(let m=0;m+1<h.length;m++){let[g,_,E]=h[m],[b,T,M]=h[m+1];for(let v of[-1,1])qe(t,l(g,v*_*.86,-.3),l(b,v*T*.86,-.3),l(b,v*T,M),l(g,v*_,E),c.map(A=>A*v),u);qe(t,l(g,-_,E),l(b,-T,M),l(b,T,M),l(g,_,E),[0,1,0],[214,190,156])}qe(t,l(0,-.8,-.3),l(0,.8,-.3),l(0,.94,1.7),l(0,-.94,1.7),i.map(m=>-m),u);let p=1.9,x=s>34?3:2;for(let m=0;m<x;m++){let g=.14+m*.07,_=.68-m*.13,E=.82-m*.15,b=m===2?1.7:2.25,T=.05,M=(v,A,O,I,k=0)=>{for(let P of[-1,1])qe(t,l(g-k,P*O,v),l(_+k,P*O,v),l(_-T+k,P*O,A),l(g-k,P*O,A),c.map(w=>w*P),I);qe(t,l(_+k,-O,v),l(_+k,O,v),l(_-T+k,O,A),l(_-T+k,-O,A),i,I)};M(p,p+b,E,f),M(p+b*.42,p+b*.76,E+.012,d,.002),qe(t,l(g,-E,p),l(g,E,p),l(g,E,p+b),l(g,-E,p+b),i.map(v=>-v),f),qe(t,l(g-.002,-E*.8,p+.1),l(g-.002,E*.8,p+.1),l(g-.002,E*.8,p+b*.8),l(g-.002,-E*.8,p+b*.8),i.map(v=>-v),d),qe(t,l(g-.05,-E-.06,p+b),l(_,-E-.06,p+b),l(_,E+.06,p+b),l(g-.05,E+.06,p+b),[0,1,0],f),p+=b}for(let m of[-1,1])t.box(...l(.34,m*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...l(.34,0,p+1.3),i[0],i[2],r*.36,.36,.16,[236,239,242]),t.box(...l(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...l(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=ie(t,e),s=i.width/2+1.2,r=new pe,a=[.16,.17,.2],o=dn(Le.arco),c=new pe;for(let l of[-1,1])r.box(l*s-.22,-.8,-.22,l*s+.22,6.9,.22,a);r.box(-s-.22,5.6,-.3,s+.22,6.95,.3,a),r.quad([-s,5.68,.31],[s,5.68,.31],[s,6.87,.31],[-s,6.87,.31],[0,0,1],ii,1,o),r.quad([s,5.68,-.31],[-s,5.68,-.31],[-s,6.87,-.31],[s,6.87,-.31],[0,0,-1],ii,1,o);for(let l=0;l<5;l++){let h=(l-2)*.95;r.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[r,[.26,.05,.05],.168],[c,[1,.12,.08],.176]]){let m=(g,_)=>[h+Math.cos(g/10*2*Math.PI)*_,u+Math.sin(g/10*2*Math.PI)*_,p];for(let g=0;g<10;g+=2)f.quad([h,u,p],m(g,.22),m(g+1,.22),m(g+2,.22),[0,0,1],d)}}this.portale=bi(r.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=bi(c.mesh(this.w.light,this.tex,{lit:0}),i);for(let l of[this.portale,this.luci])this.w.scene.add(l),l.updateMatrixWorld(!0),l.matrixAutoUpdate=!1}schermone(){let t=this.route,e=ie(t,188),i=new pe,s=4.2,r=s*1.17,a=3.4;this.tela=Ce(384,224,()=>{},4),i.quad([-s,a,.02],[s,a,.02],[s,a+r,.02],[-s,a+r,.02],[0,0,1],ii,1),i.box(-s-.25,a-.25,-.6,s+.25,a+r+.25,0,[.14,.15,.17]);for(let c of[-2.6,2.6])i.box(c-.14,-.6,-.45,c+.14,a,-.17,[.5,.52,.55]);let o=this.video=bi(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+6.4);o.rotation.y-=.16,this.w.scene.add(o),o.updateMatrixWorld(!0),o.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,s=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*s*s-i.z)*.05,this.ola!==null){let f=(e-this.ola)/7e3;f>1?(this.ola=null,i.y=0):(i.x=f%1,i.y=.62*Math.min(1,f*6,(1-f)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let r=t.p,a=Math.min(.1,Math.max(0,(e-this.prima)/1e3)),o=this.C;this.prima=e;let c=this.auto.aggiorna(a,t.state==="corsa",t.S,t.bike.v,e),l=this.auto.arrivo;t.onSuono?.(c,t.bike.v),t.blu=l<6;let h=l<9,u=this.gente;this.bandiere.visible=h,u.inizia(),this.persone.forEach((f,d)=>u.uno(f.x,f.y,f.z,f.dir,0,0,f.posto&&h?.4+.06*Math.sin(e/170+d):0,f.divisa,f.seme)),u.fine();{let f=this.eli,d=f.corpo.position,p=e/1e3,x=.55*Math.sin(p/19)-.12,m=Math.cos(x),g=Math.sin(x),_=225+25*Math.sin(p/11),E=this.volo?1-Math.exp(-a/3):1;this.volo=!0,d.x+=(r.x+(r.tx*m-r.tz*g)*_-d.x)*E,d.y+=(r.y+60+4*Math.sin(p/7)-d.y)*E,d.z+=(r.z+(r.tz*m+r.tx*g)*_-d.z)*E,f.corpo.rotation.set(.09,Math.atan2(r.x-d.x,r.z-d.z)+1.2,.05*Math.sin(p/3)),f.pale.rotation.y=p*27%6.283}if(e-this.quando>990){this.quando=e;for(let f of this.tratti)f.visible=Math.hypot(f.position.x-r.x,f.position.z-r.z)<560;t.pubblico=[...o.tribune,o.box].some(f=>r.s>f[0]-30&&r.s<f[1]+30),Math.hypot(this.video.position.x-r.x,this.video.position.z-r.z)<320&&$r.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video,this.bandiere,this.eli.pale,this.eli.corpo])this.w.scene.remove(e),t(e);this.auto.dispose(),this.gente.dispose(),this.filo.uniforms.uMap.value.dispose(),this.filo.dispose(),this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var Mp=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],Sp=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],bp=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function m_(n,t){let e=new Ve,i={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"},s=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],r=new Js,a={x:0,y:0,z:0};return r.quad(...s,0,1,0,1),e.add(new Pn(n.shared,i).group,...Td(n.light),new Yr(n).mesh),(t.zone.length||t.circuito)&&e.add(new Nn(n,1,Ml,a).gruppo),t.E&&e.add(new qr(n,"",!0).gruppo),t.zone.length&&e.add(new Ys(n,a,[[0,0,0]],"#ffffff").mesh),t.circuito&&e.add(new Zs(n,t,1).gruppo,r.mesh(Sl(n.light))),e}var Ep=n=>!!n.closed&&(n.length<2500||!!n.circuito),Ph=class{constructor(t){Object.assign(this,t),this.look=cl(this.look,this.athlete);let e=this.athlete;this.bike=new Nl({kg:e.kg,cda:Ll(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=Ep(this.route),this.state="carico",this.manual=null,this.hrp=new su,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=jh(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?Qh(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&eu(this.plan),this.rec=new iu({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.corto&&this.primato||0,this.measured=0,this.camPos=new W,this.camLook=new W}locate(t,e){let i=this.route.length,s,r=1;if(this.route.closed)s=(t%i+i)%i;else{let a=(t%(2*i)+2*i)%(2*i);a<=i?s=a:(s=2*i-a,r=-1)}return ie(this.route,s,e),e.s=s,e.dir=r,r<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,s=this.route.length,r=i.s+i.dir*t;if(this.route.closed)ie(this.route,r,e);else{let a=Math.max(0,Math.min(s,r));ie(this.route,a,e);let o=r-a;e.x+=e.tx*o,e.z+=e.tz*o}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new Pn(e.shared,this.look),i.add(this.me.group),this.others=[];let s=this.route.length;for(let l=0;l<(this.opts.compagni|0);l++)this.others.push(this.mate(l,Math.min(s*.4,14+l*30+Math.random()*18)*(this.route.closed&&l%3===2?-.5:1)));this.props=[];let r=l=>(i.add(l),this.props.push(l),l);this.route.circuito||r(ch(e.light,this.route,Math.min(14,s*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||r(ch(e.light,this.route,s-3,"ARRIVO",this.route.name)),this.festa=new Yr(e),this.opts.tifo!==!1&&this.tifa(!0),this.arene=ap(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(this.gp=new bl(e,this.route,this.athlete.nome,this.opts.monoposto!==!1)),this.locate(0,this.p={});let a=this.p,o=performance.now(),c=0;for(;;){e.stream(a.x,a.z,a.tx,a.tz),e.integrate(4);let l=[...e.cells.keys()].length;c=Math.max(c,l+(e.missing||0));let h=c>0&&l>=Math.min(c,26)&&(e.orizzonte||performance.now()-o>8e3);if(t?.(Math.min(1,l/Math.min(c||1,26)*.92+(e.orizzonte?.08:0))),h||performance.now()-o>45e3&&l>6)break;if(performance.now()-o>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}for(let l of this.route.zone)e.names.push({name:l.name,from:l.a+4,to:l.b-4});if(this.route.circuito){let l=this.route.ds;for(let[h,u]of ta[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/l),to:Math.round((h+f*.7)/l),curva:!0})}}e.names.sort((l,h)=>l.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}mate(t,e){let i=58+Math.random()*24,s=Sp[t%Sp.length],r=Mp[(t*5+Math.floor(Math.random()*3))%Mp.length],a=this.athlete.ftp/this.athlete.kg,o=Math.max(1.3,a*(.55+.38*Math.random())),c=()=>Math.random(),l={pelle:bp[Math.floor(c()*bp.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(c()*4)],maglia:s[0],maglia2:s[1],motivo:s[2],pantaloni:"#15171a",casco:c()<.5?"#f2f2f0":s[0],scarpe:"#f4f4f2",calze:c()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(c()*5)],cerchi:"#26282c",corporatura:c()*.7,altezza:c(),numero:String(11+t*7),nome:r.toUpperCase()},h=new Pn(this.world.shared,l),u=hh(r,`${o.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new Nl({kg:i,cda:Ll(168,i)});return f.v=0,{r:h,b:f,S:e,name:r,wkg:o,base:o,lane:1+t%3*.45,lat:1.2,cad:82+c()*12,label:u,k:c()*9}}effort(t){let e=this.sensors,i=performance.now(),s=e.read("hr"),r=e.read("power"),a=e.read("speed"),o=e.read("cadence");this.hr=s?s.v:null;let c=0;if(s&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,s.v)),this.manual!==null?(c=this.manual,this.kind="manuale"):r?(c=r.v,this.kind="misurata"):a?(c=a.v>.4?(Fl[this.cfg().rullo]||Fl.kurt).f(a.v):0,this.kind="dalla velocit\xE0"):s?(c=this.hrp.value(this.athlete,t,o?o.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=c,this.watts+=(c-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),c===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!s){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*c/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=o?o.v:null;let l=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=o?o.v:l&&this.tc?this.tc:l;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;un.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let s=this.route,r=this.locate(this.S,this.p),a=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let o=0;for(let f of this.others)o=Math.max(o,Ul(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(o-this.draft)*Math.min(1,e*2);let c=Dl(s,r.s,a.v,r.dir);if(!s.closed){let f=r.dir>0?s.length-r.s:r.s;c=Math.min(c,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let l=a.v;a.step(e,this.watts,{grade:r.grade,rho:nu(r.y),type:r.type,draft:this.draft,vmax:c}),this.S+=(l+a.v)/2*e,this.gradeNow=r.grade,this.braking=a.v>c+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);this.festa.aggiorna(t);let h=a.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,a.v*1.5),{}),d=r.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let x=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(x?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&tu(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,s=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let a=s?s.i:-1;this.plan&&(a!==this.seg?(this.seg=a,this.onEvent("blocco",s),s||this.festeggia()):s&&s.left<=4&&s.left>=2&&s.next&&this.onEvent("conto",s.left-1),this.wt++),this.tc=s?.cad||0,this.richiamo(s),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:s&&s.watts!==null?s.watts*this.bias:NaN,tc:s?.cad??NaN,seg:s?s.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||(this.onEvent("arrivo",this.t),this.festeggia()));let o=this.route.length;if(this.corto&&this.S>=(this.giro+1)*o){let c=this.t-1+((this.giro+1)*o-this.prima)/Math.max(1e-6,this.S-this.prima),l=c-this.tGiro,h=!this.tBest||l<this.tBest,u=!!this.record&&l<this.record,f=this.record||this.tBest;this.giro++,this.tGiro=c;for(let d of this.arene)d.parti();h&&(this.tBest=l),(!this.record||u)&&(this.record=l),(u||h&&this.giro>1)&&this.festeggia(),this.onEvent("giro",{n:this.giro,t:l,meglio:h&&this.giro>1,record:u,dal:f?l-f:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}festeggia(){let t=this.along(20,{}),e=this.look;this.festa.lancia(t.x,t.y,t.z,[e.maglia,e.maglia2,"#ffd21a"],this.last)}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),s=t.S-this.S;t.k+=e*.12;let r=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,a=t.base*t.b.kg*Math.max(.05,r),o=Ul(-s-1.6,0),c=Dl(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(a=0,t.b.v=0),t.b.step(e,a,{grade:i.grade,rho:1.18,type:i.type,draft:o,vmax:c}),t.S+=t.b.v*e,Math.abs(s)>420){let p=s>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let l=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let x=p.S-t.S;x>0&&x<5&&Math.abs(p.lat-t.lat)<.8&&(l=p.lat-1.05)}t.lat+=(Math.max(-.4,l)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(s)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,a<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(s)<45&&s>-3,t.r.shadow.visible=Math.abs(s)<60,t.r.lontano(Math.abs(s)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,s=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let r=Math.min(1.35,s-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(r=f.lat-1)}this.lat+=(r-this.lat)*Math.min(1,t*(this.turn?1.5:1));let a=e.x-e.tz*this.lat,o=e.z+e.tx*this.lat,c=e.tx,l=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[c,l]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;this.me.pose(t,i.v,this.cad,u),this.me.place(a,e.y,o,c,l,e.grade,this.lean),this.pos={x:a,y:e.y,z:o,tx:c,tz:l}}camera(t,e=!1){let i=this.p,s=this.world.camera,r=this.lat,a=this.cp||=new W,o=this.cq||=new W,c=this.cA||={},l=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let g=Math.exp(-t*.55);this.orbit.a*=g,this.orbit.h*=g}let f=!!this.turn,d=(g,_,E,b)=>{this.along(g,c),b.set(c.x-c.tz*_,c.y+E,c.z+c.tx*_)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let g=this.orbit.a,_=2+this.orbit.h*5,E=5.4+this.orbit.h*5,b=Math.cos(g),T=Math.sin(g),M=l.tx*b-l.tz*T,v=l.tz*b+l.tx*T;a.set(l.x-M*E,l.y+_,l.z-v*E),o.set(l.x+M*2,l.y+1.1,l.z+v*2),u=8}else this.cam===0?(d(-5.3,r,2.15,a),d(11,r,1.15,o)):this.cam===1?(d(-12,r*.4,6.2,a),d(15,r*.6,.2,o)):this.cam===2?(a.set(l.x-l.tx*.3,l.y+1.43,l.z-l.tz*.3),d(12,r,.55,o),h=68,u=14):this.cam===3?(a.set(l.x-l.tz*3.6+l.tx*.7,l.y+1.5,l.z+l.tx*3.6+l.tz*.7),o.set(l.x+l.tx*.5,l.y+.92,l.z+l.tz*.5),u=12,(i.width||6)<5.4&&a.lerp(o,.18)):(d(4.6,r-.5,1.55,a),o.set(l.x,l.y+1,l.z),u=9);let p=e?1:1-Math.exp(-t*u),x=this.camPos.distanceToSquared(a)>900;if(x?(this.camPos.copy(a),this.camLook.copy(o)):(this.camPos.lerp(a,p),this.camLook.lerp(o,p)),!e&&t&&!x){let g=this.bike.v*t*(1-p);this.camPos.x+=l.tx*g,this.camPos.z+=l.tz*g,this.camLook.x+=l.tx*g,this.camLook.z+=l.tz*g}s.position.copy(this.camPos),s.lookAt(this.camLook);let m=h+Math.min(9,this.bike.v*.45)+(s.aspect<1?14:0);Math.abs(s.fov-m)>.05&&(s.fov+=(m-s.fov)*Math.min(1,t*2+(e?1:0)),s.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.gente?.dispose(),this.tifo=t?new pl(this.world,this.route,this.athlete.nome):null,this.gente=t&&this.route.E?new qr(this.world,this.athlete.nome):null,t&&this.p&&(this.tifo.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p))}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir),this.gente?.aggiorna(this.p,Math.abs(this.orbit.a)>.6||this.cam===4?70:14);let t=this.route.length,e=this.world.scene,i=this.p.s,s=Math.floor(this.S/40)*this.p.dir;if(s!==this.sceneAt){this.sceneAt=s;for(let r=1;r*1e3<t-80;r++){let a=Math.abs(r*1e3-i),o=this.signs.get(r);if(a<330&&!o){let c=ie(this.route,r*1e3).y,l=Math.max(0,Math.min(t,r*1e3+this.p.dir*1e3)),h=(ie(this.route,l).y-c)/Math.max(1,Math.abs(l-r*1e3)),u=Ad(this.world.light,this.route,r*1e3,this.p.dir>0?r:Math.round(t/1e3-r),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(r,u)}else o&&(a>420||o.dir!==this.p.dir)&&(e.remove(o),lh(o),this.signs.delete(r))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let s of this.names){if(s.from>t+4*e)break;t>=s.from-6*e&&t<=s.to+10*e&&(this.lastStreet=s)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),lh(e));this.tifo?.dispose(),this.gente?.dispose(),this.festa?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var Rp={};Dp(Rp,{hide:()=>y_,init:()=>v_,render:()=>wp,show:()=>__});var g_={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},Ap=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],x_=(n,t)=>[`<rect width="50" height="50" fill="${n}"/>`,`<rect width="50" height="50" fill="${n}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${n}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${n}"/><rect width="50" height="20" fill="${t}"/>`],Lh,Te=null,El=0,Al=!1,Tl=()=>cl(tn.get("look"),tn.get("atleta"));function v_(n){Lh=n}function Tp(){let n=tn.get("look"),t=tn.get("atleta"),e=mn("#garage");e.innerHTML="";let i=l=>{tn.patch("look",l),Te?.r.setLook(Tl()),Tp()},s=(l,h)=>{let u=xi(`<div class="tinta"><span>${l}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},r=xi(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${Qr(t.nome)}" aria-label="Nome" autocomplete="off">`);r.onchange=()=>{tn.patch("atleta",{nome:r.value.trim(),anonimo:!r.value.trim()}),i({})},s("Nome",[r]).querySelector("div").append(xi(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let a=xi(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${Qr(n.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);a.onchange=()=>{let l=a.value.trim();i({nome:l.toUpperCase()===(t.nome||"").toUpperCase()?null:l})},s("Nome sulla maglia",[a]);let o=xi(`<input type="text" maxlength="3" inputmode="numeric" value="${Qr(n.numero)}" aria-label="Numero" style="width:96px">`);o.onchange=()=>i({numero:o.value.replace(/\D/g,"")}),s("Numero",[o]);let c=xi('<div class="motivi"></div>');x_(n.maglia,n.maglia2).forEach((l,h)=>{let u=xi(`<button type="button" aria-label="${Ap[h]}" title="${Ap[h]}" aria-pressed="${n.motivo===h}"><svg viewBox="0 0 50 50">${l}</svg></button>`);u.onclick=()=>i({motivo:h}),c.append(u)}),s("Disegno maglia",[c]);for(let[l,[h,u,f]]of Object.entries(g_)){let d=xi('<div class="campioni"></div>');for(let p of u){let x=xi(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${n[l]===p}"></button>`);x.onclick=()=>i({[l]:p}),d.append(x)}if(f){let p=xi(`<input type="color" value="${n[l]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[l]:p.value}),d.append(p)}s(h,[d])}for(let[l,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=xi(`<input type="range" min="0" max="1" step="0.05" value="${n[l]}" aria-label="${h}">`);u.oninput=()=>{tn.patch("look",{[l]:+u.value}),Te?.r.setLook(Tl())},s(h,[u])}}function __(){Tp();let n=Lh.world();if(Al=!0,mn("#menu").classList.add("vetro"),mn("#gl").classList.remove("spento"),!Te){let i=new Sn,s=new Pn(n.shared,Tl());i.add(s.group);let r={uA:{value:new W(.8,.83,.85)},uB:{value:new W(.62,.66,.69)}},a=new ne(new yr(40,48).rotateX(-Math.PI/2),new ee({glslVersion:de,uniforms:r,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(a),Te={s:i,r:s,cam:new He(34,1,.1,80),a:.75,h:.32,va:.25};let o=mn("#vetrina"),c=null;o.onpointerdown=l=>{c=[l.clientX,l.clientY],o.setPointerCapture(l.pointerId),Te.va=0},o.onpointermove=l=>{c&&(Te.a-=(l.clientX-c[0])*.009,Te.h=Math.max(.05,Math.min(1.2,Te.h+(l.clientY-c[1])*.005)),c=[l.clientX,l.clientY])},o.onpointerup=o.onpointercancel=()=>{c=null}}Te.r.setLook(Tl()),Te.light=n.lightName,n.setLight("giorno");let t=performance.now(),e=i=>{if(!Al||(El=requestAnimationFrame(e),i-t<30))return;let s=Math.min(.05,(i-t)/1e3);t=i,wp(n,s)};cancelAnimationFrame(El),El=requestAnimationFrame(e)}function wp(n,t){let e=n.renderer,i=mn("#vetrina").getBoundingClientRect(),s=innerHeight;Te.a+=Te.va*t,Te.r.pose(t,7,74),Te.r.place(0,0,0,0,-1,0,0);let r=4.5,a=Te.cam;a.aspect=i.width/i.height,a.fov=a.aspect<.9?46:34,a.position.set(Math.sin(Te.a)*r*Math.cos(Te.h),.85+Math.sin(Te.h)*r,Math.cos(Te.a)*r*Math.cos(Te.h)),a.lookAt(0,.84,0),a.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,s-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(Te.s,a),e.setViewport(0,0,innerWidth,innerHeight)}function y_(){Al&&(Al=!1,cancelAnimationFrame(El),mn("#menu").classList.remove("vetro"),mn("#gl").classList.add("spento"),Lh.world().setLight(tn.get("corsa").luce))}export{Ph as Ride,_h as World,Rp as ciclista,Ep as corto,$1 as preparaTifo,m_ as provini};
