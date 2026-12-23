import{$ as vo,A as wr,C as fo,E as ns,G as po,H as yn,K as vt,L as mo,O as go,P as xo,Q as _o,b as Fc,e as ao,ea as yo,g as oo,ga as Mo,h as lo,ha as Rr,i as ze,ia as Cr,ja as Ir,k as Ar,ka as Pr,l as co,la as So,ma as Lr,q as ho,s as is,t as Je,v as ge,y as vn,z as uo}from"./chunk-ZOSWR3XR.js";var $o=1;var Jo=3,wi=0,an=1,ie=2;var Ko=1;var jo=100;var Qo=204,tl=205;var na=0,sa=1,ra=2,Us=3,aa=4,oa=5,la=6,ca=7,Ma=0,el=1,il=2;var Sa=1,ba=2,Ea=3,Ta=4,Aa=5,wa=6,Ra=7;var Ca=300;var nl=302;var Rn=1e3,ei=1001,ha=1002,Cn=1003;var zn=1006;var kn=1008;var sl=1009;var rl=1015;var nr=1023;var In=2300,Fs=2301,Ls=2302,ua=2303,fa=2400,da=2401,pa=2402;var Ri="",_e="srgb",Pn="srgb-linear",ma="linear",Ds="srgb";var Ns=7680;var Ia=7682;var Pa=514;var al=519;var La=35044;var we="300 es",ii=2e3,Os=2001;function Oc(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}var Bc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bc.Float16Array=Float16Array);function zc(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function ga(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var bo={},en=null;function xa(...c){let t="THREE."+c.shift();en?en("log",t,...c):console.log(t,...c)}function ol(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function Rt(...c){c=ol(c);let t="THREE."+c.shift();if(en)en("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function _t(...c){c=ol(c);let t="THREE."+c.shift();if(en)en("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function ni(...c){let t=c.join(" ");t in bo||(bo[t]=!0,Rt(...c))}var kc={[na]:na,[ra]:la,[aa]:aa,[Us]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:Us},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dr=Math.PI/180,_a=180/Math.PI;function Ci(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[c&255]+Wt[c>>8&255]+Wt[c>>16&255]+Wt[c>>24&255]+"-"+Wt[t&255]+Wt[t>>8&255]+"-"+Wt[t>>16&15|64]+Wt[t>>24&255]+"-"+Wt[e&63|128]+Wt[e>>8&255]+"-"+Wt[e>>16&255]+Wt[e>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function ot(c,t,e){return Math.max(t,Math.min(e,c))}function Vc(c,t){return(c%t+t)%t}function Nr(c,t,e){return(1-e)*c+e*t}function sr(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ll(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function cl(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var at=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ot(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let l=i[n+0],o=i[n+1],h=i[n+2],u=i[n+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(u!==m||l!==f||o!==d||h!==p){let g=l*f+o*d+h*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);x=Math.sin(x*_)/y,a=Math.sin(a*_)/y,l=l*x+f*a,o=o*x+d*a,h=h*x+p*a,u=u*x+m*a}else{l=l*x+f*a,o=o*x+d*a,h=h*x+p*a,u=u*x+m*a;let _=1/Math.sqrt(l*l+o*o+h*h+u*u);l*=_,o*=_,h*=_,u*=_}}t[e]=l,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let a=i[n],l=i[n+1],o=i[n+2],h=i[n+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+h*u+l*d-o*f,t[e+1]=l*p+h*f+o*u-a*d,t[e+2]=o*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,o=a(i/2),h=a(n/2),u=a(s/2),f=l(i/2),d=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"YZX":this._x=f*h*u+o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u-f*d*p;break;case"XZY":this._x=f*h*u-o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u+f*d*p;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-o)*d,this._z=(r-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+o)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-o)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(r-n)/d,this._x=(s+o)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ot(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,l=e._y,o=e._z,h=e._w;return this._x=i*h+r*a+n*o-s*l,this._y=n*h+r*l+s*a-i*o,this._z=s*h+r*o+i*l-n*a,this._w=r*h-i*a-n*l-s*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,r=-r,a=-a);let l=1-e;if(a<.9995){let o=Math.acos(a),h=Math.sin(o);l=Math.sin(l*o)/h,e=Math.sin(e*o)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,l=t.w,o=2*(r*n-a*i),h=2*(a*e-s*n),u=2*(s*i-r*e);return this.x=e+l*o+r*u-a*h,this.y=i+l*h+a*o-s*u,this.z=n+l*u+s*h-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this.z=ot(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this.z=ot(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*r-i*l,this.z=i*a-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ot(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ur=new b,Eo=new Le,j=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,r,a,l,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,o)}set(t,e,i,n,s,r,a,l,o){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],l=i[6],o=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=n[0],g=n[3],x=n[6],_=n[1],y=n[4],S=n[7],w=n[2],I=n[5],T=n[8];return s[0]=r*m+a*_+l*w,s[3]=r*g+a*y+l*I,s[6]=r*x+a*S+l*T,s[1]=o*m+h*_+u*w,s[4]=o*g+h*y+u*I,s[7]=o*x+h*S+u*T,s[2]=f*m+d*_+p*w,s[5]=f*g+d*y+p*I,s[8]=f*x+d*S+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8];return e*r*h-e*a*o-i*s*h+i*a*l+n*s*o-n*r*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],u=h*r-a*o,f=a*l-h*s,d=o*s-r*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(n*o-h*i)*m,t[2]=(a*i-n*r)*m,t[3]=f*m,t[4]=(h*e-n*l)*m,t[5]=(n*s-a*e)*m,t[6]=d*m,t[7]=(i*l-o*e)*m,t[8]=(r*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(i*l,i*o,-i*(l*r+o*a)+r+t,-n*o,n*l,-n*(-o*r+l*a)+a+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fr.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fr.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fr=new j,To=new j().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ao=new j().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hc(){let c={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ds&&(n.r=Xe(n.r),n.g=Xe(n.g),n.b=Xe(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ds&&(n.r=tn(n.r),n.g=tn(n.g),n.b=tn(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ri?ma:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return c.define({[Pn]:{primaries:t,whitePoint:i,transfer:ma,toXYZ:To,fromXYZ:Ao,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:i,transfer:Ds,toXYZ:To,fromXYZ:Ao,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),c}var te=Hc();function Xe(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function tn(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var zi,Bs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zi===void 0&&(zi=ga("canvas")),zi.width=t.width,zi.height=t.height;let n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=zi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Xe(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xe(e[i]/255)*255):e[i]=Xe(e[i]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gc=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gc++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(Or(n[r].image)):s.push(Or(n[r]))}else s=Or(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Or(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?Bs.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Wc=0,Br=new b,ve=class c extends si{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,i=ei,n=ei,s=zn,r=kn,a=nr,l=sl,o=c.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Ci(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new j,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Br).x}get height(){return this.source.getSize(Br).y}get depth(){return this.source.getSize(Br).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ca)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ve.DEFAULT_IMAGE=null;ve.DEFAULT_MAPPING=Ca;ve.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ot(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,o=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(o+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(o+1)/2,S=(d+1)/2,w=(x+1)/2,I=(h+f)/4,T=(u+m)/4,R=(p+g)/4;return y>S&&y>w?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=I/i,s=T/i):S>w?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=I/n,s=R/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=T/s,n=R/s),this.set(i,n,s,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((o+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ot(this.x,t.x,e.x),this.y=ot(this.y,t.y,e.y),this.z=ot(this.z,t.z,e.z),this.w=ot(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ot(this.x,t,e),this.y=ot(this.y,t,e),this.z=ot(this.z,t,e),this.w=ot(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ln=class extends ve{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pt=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g)}set(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=s,x[5]=r,x[9]=a,x[13]=l,x[2]=o,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ki.setFromMatrixColumn(t,0).length(),s=1/ki.setFromMatrixColumn(t,1).length(),r=1/ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*h,d=r*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=o,e[1]=d+p*o,e[5]=f-m*o,e[9]=-a*l,e[2]=m-f*o,e[6]=p+d*o,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=o*h,m=o*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=r*o,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=o*h,m=o*u;e[0]=f-m*a,e[4]=-r*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*h,e[9]=m-f*a,e[2]=-r*o,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,d=r*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*o-d,e[8]=f*o+m,e[1]=l*u,e[5]=m*o+f,e[9]=d*o-p,e[2]=-o,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-o*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*l,d=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=-u,e[8]=o*h,e[1]=f*u+m,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xc,t,qc)}lookAt(t,e,i){let n=this.elements;return ae.subVectors(t,e),ae.lengthSq()===0&&(ae.z=1),ae.normalize(),Ke.crossVectors(i,ae),Ke.lengthSq()===0&&(Math.abs(i.z)===1?ae.x+=1e-4:ae.z+=1e-4,ae.normalize(),Ke.crossVectors(i,ae)),Ke.normalize(),ss.crossVectors(ae,Ke),n[0]=Ke.x,n[4]=ss.x,n[8]=ae.x,n[1]=Ke.y,n[5]=ss.y,n[9]=ae.y,n[2]=Ke.z,n[6]=ss.z,n[10]=ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],l=i[8],o=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],g=i[10],x=i[14],_=i[3],y=i[7],S=i[11],w=i[15],I=n[0],T=n[4],R=n[8],M=n[12],D=n[1],N=n[5],U=n[9],A=n[13],L=n[2],P=n[6],E=n[10],C=n[14],F=n[3],k=n[7],O=n[11],G=n[15];return s[0]=r*I+a*D+l*L+o*F,s[4]=r*T+a*N+l*P+o*k,s[8]=r*R+a*U+l*E+o*O,s[12]=r*M+a*A+l*C+o*G,s[1]=h*I+u*D+f*L+d*F,s[5]=h*T+u*N+f*P+d*k,s[9]=h*R+u*U+f*E+d*O,s[13]=h*M+u*A+f*C+d*G,s[2]=p*I+m*D+g*L+x*F,s[6]=p*T+m*N+g*P+x*k,s[10]=p*R+m*U+g*E+x*O,s[14]=p*M+m*A+g*C+x*G,s[3]=_*I+y*D+S*L+w*F,s[7]=_*T+y*N+S*P+w*k,s[11]=_*R+y*U+S*E+w*O,s[15]=_*M+y*A+S*C+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],l=t[9],o=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15],_=l*d-o*f,y=a*d-o*u,S=a*f-l*u,w=r*d-o*h,I=r*f-l*h,T=r*u-a*h;return e*(m*_-g*y+x*S)-i*(p*_-g*w+x*I)+n*(p*y-m*w+x*T)-s*(p*S-m*I+g*T)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],a=t[9],l=t[2],o=t[6],h=t[10];return e*(r*h-a*o)-i*(s*h-a*l)+n*(s*o-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*a-i*r,y=e*l-n*r,S=e*o-s*r,w=i*l-n*a,I=i*o-s*a,T=n*o-s*l,R=h*m-u*p,M=h*g-f*p,D=h*x-d*p,N=u*g-f*m,U=u*x-d*m,A=f*x-d*g,L=_*A-y*U+S*N+w*D-I*M+T*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return t[0]=(a*A-l*U+o*N)*P,t[1]=(n*U-i*A-s*N)*P,t[2]=(m*T-g*I+x*w)*P,t[3]=(f*I-u*T-d*w)*P,t[4]=(l*D-r*A-o*M)*P,t[5]=(e*A-n*D+s*M)*P,t[6]=(g*S-p*T-x*y)*P,t[7]=(h*T-f*S+d*y)*P,t[8]=(r*U-a*D+o*R)*P,t[9]=(i*D-e*U-s*R)*P,t[10]=(p*I-m*S+x*_)*P,t[11]=(u*S-h*I-d*_)*P,t[12]=(a*M-r*N-l*R)*P,t[13]=(e*N-i*M+n*R)*P,t[14]=(m*y-p*w-g*_)*P,t[15]=(h*w-u*y+f*_)*P,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,l=t.z,o=s*r,h=s*a;return this.set(o*r+i,o*a-n*l,o*l+n*a,0,o*a+n*l,h*a+i,h*l-n*r,0,o*l-n*a,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,o=s+s,h=r+r,u=a+a,f=s*o,d=s*h,p=s*u,m=r*h,g=r*u,x=a*u,_=l*o,y=l*h,S=l*u,w=i.x,I=i.y,T=i.z;return n[0]=(1-(m+x))*w,n[1]=(d+S)*w,n[2]=(p-y)*w,n[3]=0,n[4]=(d-S)*I,n[5]=(1-(f+x))*I,n[6]=(g+_)*I,n[7]=0,n[8]=(p+y)*T,n[9]=(g-_)*T,n[10]=(1-(f+m))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=ki.set(n[0],n[1],n[2]).length(),a=ki.set(n[4],n[5],n[6]).length(),l=ki.set(n[8],n[9],n[10]).length();s<0&&(r=-r),be.copy(this);let o=1/r,h=1/a,u=1/l;return be.elements[0]*=o,be.elements[1]*=o,be.elements[2]*=o,be.elements[4]*=h,be.elements[5]*=h,be.elements[6]*=h,be.elements[8]*=u,be.elements[9]*=u,be.elements[10]*=u,e.setFromRotationMatrix(be),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,r,a=ii,l=!1){let o=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(a===ii)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Os)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=ii,l=!1){let o=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(a===ii)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===Os)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ki=new b,be=new Pt,Xc=new b(0,0,0),qc=new b(1,1,1),Ke=new b,ss=new b,ae=new b,wo=new Pt,Ro=new Le,ri=class c{constructor(t=0,e=0,i=0,n=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],a=n[8],l=n[1],o=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yc=0,Co=new b,Vi=new Le,ke=new Pt,rs=new b,Mn=new b,Zc=new b,$c=new Le,Io=new b(1,0,0),Po=new b(0,1,0),Lo=new b(0,0,1),Do={type:"added"},Jc={type:"removed"},Hi={type:"childadded",child:null},zr={type:"childremoved",child:null},kr=!0,Vr=!0,De=class c extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new b,e=new ri,i=new Le,n=new b(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pt},normalMatrix:{value:new j}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=kr,this.matrixWorldAutoUpdate=Vr,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Io,t)}rotateY(t){return this.rotateOnAxis(Po,t)}rotateZ(t){return this.rotateOnAxis(Lo,t)}translateOnAxis(t,e){return Co.copy(t).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Io,t)}translateY(t){return this.translateOnAxis(Po,t)}translateZ(t){return this.translateOnAxis(Lo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ke.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rs.copy(t):rs.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ke.lookAt(Mn,rs,this.up):ke.lookAt(rs,Mn,this.up),this.quaternion.setFromRotationMatrix(ke),n&&(ke.extractRotation(n.matrixWorld),Vi.setFromRotationMatrix(ke),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Do),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jc),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(ke),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Do),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,t,Zc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,$c,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let u=l[o];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),o=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){let l=[];for(let o in a){let h=a[o];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vr=t}};De.DEFAULT_UP=new b(0,1,0);var qe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}};var hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ee={h:0,s:0,l:0},yi={h:0,s:0,l:0};function Hr(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Vc(t,1),e=ot(e,0,1),i=ot(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Hr(r,s,t+1/3),this.g=Hr(r,s,t),this.b=Hr(r,s,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=hl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xe(t.r),this.g=Xe(t.g),this.b=Xe(t.b),this}copyLinearToSRGB(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return te.workingToColorSpace(Xt.copy(this),t),Math.round(ot(Xt.r*255,0,255))*65536+Math.round(ot(Xt.g*255,0,255))*256+Math.round(ot(Xt.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Xt.copy(this),e);let i=Xt.r,n=Xt.g,s=Xt.b,r=Math.max(i,n,s),a=Math.min(i,n,s),l,o,h=(a+r)/2;if(a===r)l=0,o=0;else{let u=r-a;switch(o=h<=.5?u/(r+a):u/(2-r-a),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=o,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Xt.copy(this),e),t.r=Xt.r,t.g=Xt.g,t.b=Xt.b,t}getStyle(t=_e){te.workingToColorSpace(Xt.copy(this),t);let e=Xt.r,i=Xt.g,n=Xt.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ee),this.setHSL(Ee.h+t,Ee.s+e,Ee.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ee),t.getHSL(yi),Ee.s===0&&(Ee.h=yi.h),yi.s===0&&(yi.h=Ee.h);let i=Nr(Ee.h,yi.h,e),n=Nr(Ee.s,yi.s,e),s=Nr(Ee.l,yi.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new St;St.NAMES=hl;var ai=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Te=new b,Ve=new b,Gr=new b,He=new b,Gi=new b,Wi=new b,No=new b,Wr=new b,Xr=new b,qr=new b,Yr=new le,Zr=new le,$r=new le,nn=class c{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Te.subVectors(t,e),n.cross(Te);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Te.subVectors(n,e),Ve.subVectors(i,e),Gr.subVectors(t,e);let r=Te.dot(Te),a=Te.dot(Ve),l=Te.dot(Gr),o=Ve.dot(Ve),h=Ve.dot(Gr),u=r*o-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(o*l-a*h)*f,p=(r*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,He)===null?!1:He.x>=0&&He.y>=0&&He.x+He.y<=1}static getInterpolation(t,e,i,n,s,r,a,l){return this.getBarycoord(t,e,i,n,He)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,He.x),l.addScaledVector(r,He.y),l.addScaledVector(a,He.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return Yr.setScalar(0),Zr.setScalar(0),$r.setScalar(0),Yr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,i),$r.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Yr,s.x),r.addScaledVector(Zr,s.y),r.addScaledVector($r,s.z),r}static isFrontFacing(t,e,i,n){return Te.subVectors(i,e),Ve.subVectors(t,e),Te.cross(Ve).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Te.subVectors(this.c,this.b),Ve.subVectors(this.a,this.b),Te.cross(Ve).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return c.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,a;Gi.subVectors(n,i),Wi.subVectors(s,i),Wr.subVectors(t,i);let l=Gi.dot(Wr),o=Wi.dot(Wr);if(l<=0&&o<=0)return e.copy(i);Xr.subVectors(t,n);let h=Gi.dot(Xr),u=Wi.dot(Xr);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*o;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(Gi,r);qr.subVectors(t,s);let d=Gi.dot(qr),p=Wi.dot(qr);if(p>=0&&d<=p)return e.copy(s);let m=d*o-l*p;if(m<=0&&o>=0&&p<=0)return a=o/(o-p),e.copy(i).addScaledVector(Wi,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return No.subVectors(s,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(No,a);let x=1/(g+m+f);return r=m*x,a=f*x,e.copy(i).addScaledVector(Gi,r).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ae.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ae.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ae.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ae):Ae.fromBufferAttribute(s,r),Ae.applyMatrix4(t.matrixWorld),this.expandByPoint(Ae);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),as.copy(i.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ae),Ae.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sn),os.subVectors(this.max,Sn),Xi.subVectors(t.a,Sn),qi.subVectors(t.b,Sn),Yi.subVectors(t.c,Sn),!Jr(Kc,Xi,qi,Yi,os)))return!1;je.subVectors(qi,Xi),Qe.subVectors(Yi,qi),Mi.subVectors(Xi,Yi);let e=[0,-je.z,je.y,0,-Qe.z,Qe.y,0,-Mi.z,Mi.y,je.z,0,-je.x,Qe.z,0,-Qe.x,Mi.z,0,-Mi.x,-je.y,je.x,0,-Qe.y,Qe.x,0,-Mi.y,Mi.x,0];return Jr(e,Xi,qi,Yi,os)?(ls.crossVectors(je,Qe),e=[ls.x,ls.y,ls.z],Jr(e,Xi,qi,Yi,os)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ae).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ae).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ge[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ge[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ge[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ge[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ge[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ge[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ge[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ge[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ge),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ge=[new b,new b,new b,new b,new b,new b,new b,new b],Ae=new b,as=new oi,Xi=new b,qi=new b,Yi=new b,je=new b,Qe=new b,Mi=new b,Sn=new b,os=new b,ls=new b,Si=new b,Kc=[1,0,0,0,1,0,0,0,1];function Jr(c,t,e,i,n){for(let s=0,r=c.length-3;s<=r;s+=3){Si.fromArray(c,s);let a=n.x*Math.abs(Si.x)+n.y*Math.abs(Si.y)+n.z*Math.abs(Si.z),l=t.dot(Si),o=e.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,o,h),Math.min(l,o,h))>a)return!1}return!0}var wt=new b,cs=new at,jc=0,K=class extends si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=La,this.updateRanges=[],this.gpuType=rl,this.version=0,this._normalizationScale=t!==void 0?sr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)wt.fromBufferAttribute(this,e),wt.applyMatrix3(t),this.setXYZ(e,wt.x,wt.y,wt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)wt.fromBufferAttribute(this,e),wt.applyMatrix4(t),this.setXYZ(e,wt.x,wt.y,wt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wt.fromBufferAttribute(this,e),wt.applyNormalMatrix(t),this.setXYZ(e,wt.x,wt.y,wt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wt.fromBufferAttribute(this,e),wt.transformDirection(t),this.setXYZ(e,wt.x,wt.y,wt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ll(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cl(t,this.array)}};var Vs=class extends K{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hs=class extends K{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends K{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qc=new oi,bn=new b,Kr=new b,Ne=class{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qc.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bn.subVectors(t,this.center);let e=bn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bn.copy(t.center).add(Kr)),this.expandByPoint(bn.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},th=0,xe=new Pt,jr=new De,Zi=new b,oe=new oi,En=new oi,Ce=new b,hs=new b,us=new b,Lt=class c extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oc(t)?Hs:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new j().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xe.makeRotationFromQuaternion(t),this.applyMatrix4(xe),this}rotateX(t){return xe.makeRotationX(t),this.applyMatrix4(xe),this}rotateY(t){return xe.makeRotationY(t),this.applyMatrix4(xe),this}rotateZ(t){return xe.makeRotationZ(t),this.applyMatrix4(xe),this}translate(t,e,i){return xe.makeTranslation(t,e,i),this.applyMatrix4(xe),this}scale(t,e,i){return xe.makeScale(t,e,i),this.applyMatrix4(xe),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];oe.setFromBufferAttribute(s),this.morphTargetsRelative?(hs.addVectors(this.boundingBox.min,oe.min),us.addVectors(this.boundingBox.max,oe.max),this.boundingBox.expandByPoint(hs),this.boundingBox.expandByPoint(us)):(this.boundingBox.expandByPoint(oe.min),this.boundingBox.expandByPoint(oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){let i=this.boundingSphere.center;if(oe.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];En.setFromBufferAttribute(a),this.morphTargetsRelative?(hs.addVectors(oe.min,En.min),us.addVectors(oe.max,En.max),oe.expandByPoint(hs),oe.expandByPoint(us)):(oe.expandByPoint(En.min),oe.expandByPoint(En.max))}oe.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Ce.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let o=0,h=a.count;o<h;o++)Ce.fromBufferAttribute(a,o),l&&(Zi.fromBufferAttribute(t,o),Ce.add(Zi)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new K(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],l=[],o=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new b,l[M]=new b;let h=new b,u=new b,f=new b,d=new at,p=new at,m=new at,g=new b,x=new b;function _(M,D,N){o[M]=o[D]=o[N]=1,h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,N),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,N),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let U=1/(p.x*m.y-m.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(U),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(U),a[M].add(g),a[D].add(g),a[N].add(g),l[M].add(x),l[D].add(x),l[N].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let M=0,D=y.length;M<D;++M){let N=y[M],U=N.start,A=N.count;for(let L=U,P=Math.min(t.count,U+A);L<P;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new b,w=new b,I=new b,T=new b;function R(M){I.fromBufferAttribute(n,M),T.copy(I);let D=a[M];S.copy(D),S.sub(I.multiplyScalar(I.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(T.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(T,S).normalize()),w.crossVectors(T,D);let U=w.dot(l[M])<0?-1:1;r.setXYZW(M,S.x,S.y,S.z,U)}for(let M=0,D=i.count;M<D;++M)o[M]&&R(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new K(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new b,s=new b,r=new b,a=new b,l=new b,o=new b,h=new b,u=new b;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,g),a.add(h),l.add(h),o.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let o=a.array,h=a.itemSize,u=a.normalized,f=new o.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let x=0;x<h;x++)f[p++]=o[d++]}return new K(f,h,u)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],o=t(l,i);e.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let h=0,u=o.length;h<u;h++){let f=o[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(t[o]=l[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let o=i[l];t.data.attributes[l]=o.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],h=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let h=n[o];this.setAttribute(o,h.clone(e))}let s=t.morphAttributes;for(let o in s){let h=[],u=s[o];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,h=r.length;o<h;o++){let u=r[o];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=La,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Uo(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=Ci()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}var Zt=new b,Dn=class c{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?sr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new K(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ll(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cl(t,this.data.array)}},Qr=new b,eh=new b,ih=new j,Pe=class{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Qr.subVectors(i,e).cross(eh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Qr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ih.getNormalMatrix(t),n=this.coplanarPoint(Qr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nh=0,sn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Ko,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=tl,this.blendEquation=jo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Pe().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$i,Tn=new b,Ji=new b,Ki=new b,ji=new at,An=new at,ul=new Pt,fs=new b,wn=new b,ds=new b,Fo=new at,ta=new at,Oo=new at,Nn=class extends De{constructor(t=new rn){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Lt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gs(e,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Dn(i,3,0,!1)),$i.setAttribute("uv",new Dn(i,2,3,!1))}this.geometry=$i,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),ul.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Ki.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let r=this.center;ps(fs.set(-.5,-.5,0),Ki,r,Ji,n,s),ps(wn.set(.5,-.5,0),Ki,r,Ji,n,s),ps(ds.set(.5,.5,0),Ki,r,Ji,n,s),Fo.set(0,0),ta.set(1,0),Oo.set(1,1);let a=t.ray.intersectTriangle(fs,wn,ds,!1,Tn);if(a===null&&(ps(wn.set(-.5,.5,0),Ki,r,Ji,n,s),ta.set(0,1),a=t.ray.intersectTriangle(fs,ds,wn,!1,Tn),a===null))return;let l=t.ray.origin.distanceTo(Tn);l<t.near||l>t.far||e.push({distance:l,point:Tn.clone(),uv:nn.getInterpolation(Tn,fs,wn,ds,Fo,ta,Oo,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ps(c,t,e,i,n,s){ji.subVectors(c,e).addScalar(.5).multiply(i),n!==void 0?(An.x=s*ji.x-n*ji.y,An.y=n*ji.x+s*ji.y):An.copy(ji),c.copy(t),c.x+=An.x,c.y+=An.y,c.applyMatrix4(ul)}var We=new b,ea=new b,ms=new b,gs=new b,Ws=class{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,We)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=We.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(We.copy(this.origin).addScaledVector(this.direction,e),We.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ea.copy(t).add(e).multiplyScalar(.5),ms.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(ea);let s=t.distanceTo(e)*.5,r=-this.direction.dot(ms),a=gs.dot(this.direction),l=-gs.dot(ms),o=gs.lengthSq(),h=Math.abs(1-r*r),u,f,d,p;if(h>0)if(u=r*l-a,f=r*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+o}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;else f<=-p?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+o):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+o):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+o);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ea).addScaledVector(ms,f),d}intersectSphere(t,e){if(t.radius<0)return null;We.subVectors(t.center,this.origin);let i=We.dot(this.direction),n=We.dot(We)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,l,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(i=(t.min.x-f.x)*o,n=(t.max.x-f.x)*o):(i=(t.max.x-f.x)*o,n=(t.min.x-f.x)*o),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,We)!==null}intersectTriangle(t,e,i,n,s){let r=this.origin,a=this.direction,l=a.x,o=a.y,h=a.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,m=e.y-r.y,g=e.z-r.z,x=i.x-r.x,_=i.y-r.y,y=i.z-r.z,S=Math.abs(l),w=Math.abs(o),I=Math.abs(h),T,R,M,D,N,U,A,L,P,E,C,F;if(S>=w&&S>=I?(M=l,U=u,P=p,F=x,l>=0?(T=o,R=h,D=f,N=d,A=m,L=g,E=_,C=y):(T=h,R=o,D=d,N=f,A=g,L=m,E=y,C=_)):w>=I?(M=o,U=f,P=m,F=_,o>=0?(T=h,R=l,D=d,N=u,A=g,L=p,E=y,C=x):(T=l,R=h,D=u,N=d,A=p,L=g,E=x,C=y)):(M=h,U=d,P=g,F=y,h>=0?(T=l,R=o,D=u,N=f,A=p,L=m,E=x,C=_):(T=o,R=l,D=f,N=u,A=m,L=p,E=_,C=x)),M===0)return null;let k=T/M,O=R/M,G=1/M,X=D-k*U,nt=N-O*U,st=A-k*P,ct=L-O*P,tt=E-k*F,q=C-O*F,et=tt*ct-q*st,xt=X*q-nt*tt,bt=st*nt-ct*X;if(n){if(et<0||xt<0||bt<0)return null}else if((et<0||xt<0||bt<0)&&(et>0||xt>0||bt>0))return null;let jt=et+xt+bt;if(jt===0)return null;let $=G*(et*U+xt*P+bt*F);return(jt>0?$<0:$>0)?null:this.at($/jt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xs=class extends sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bo=new Pt,bi=new Ws,xs=new Ne,zo=new b,_s=new b,vs=new b,ys=new b,ko=new b,Vo=new b,Ho=new b,Ms=new at,Ss=new at,bs=new at,ia=new le,Es=new le,Go=new b,Ts=new b,qt=class extends De{constructor(t=new Lt,e=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],r=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Es.setScalar(0);for(let o=0,h=r.length;o<h;o++){let u=l[o];u!==0&&(ia.fromBufferAttribute(r[o],e),a?Es.addScaledVector(ia,u):Es.addScaledVector(ia.sub(i),u))}i.add(Es)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(s),bi.copy(t.ray).recast(t.near),!(xs.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xs,zo)===null||bi.origin.distanceToSquared(zo)>(t.far-t.near)**2))&&(Bo.copy(s).invert(),bi.copy(t.ray).applyMatrix4(Bo),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,o=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,w=y;S<w;S+=3){let I=a.getX(S),T=a.getX(S+1),R=a.getX(S+2);n=As(this,x,t,i,o,h,u,I,T,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let _=a.getX(g),y=a.getX(g+1),S=a.getX(g+2);n=As(this,r,t,i,o,h,u,_,y,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,w=y;S<w;S+=3){let I=S,T=S+1,R=S+2;n=As(this,x,t,i,o,h,u,I,T,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let _=g,y=g+1,S=g+2;n=As(this,r,t,i,o,h,u,_,y,S),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function sh(c,t,e,i,n,s,r,a){let l;if(t.side===an?l=i.intersectTriangle(r,s,n,!0,a):l=i.intersectTriangle(n,s,r,t.side===wi,a),l===null)return null;Ts.copy(a),Ts.applyMatrix4(c.matrixWorld);let o=e.ray.origin.distanceTo(Ts);return o<e.near||o>e.far?null:{distance:o,point:Ts.clone(),object:c}}function As(c,t,e,i,n,s,r,a,l,o){c.getVertexAttribute("position",a,_s),c.getVertexAttribute("position",l,vs),c.getVertexAttribute("position",o,ys);let h=sh(c,t,e,i,_s,vs,ys,Go);if(h){let u=new b;nn.getBarycoord(Go,_s,vs,ys,u),n&&(c.getVertexAttribute("uv",a,Ms),c.getVertexAttribute("uv",l,Ss),c.getVertexAttribute("uv",o,bs),h.uv=new at().addScaledVector(Ms,u.x).addScaledVector(Ss,u.y).addScaledVector(bs,u.z)),s&&(c.getVertexAttribute("uv1",a,Ms),c.getVertexAttribute("uv1",l,Ss),c.getVertexAttribute("uv1",o,bs),h.uv1=new at().addScaledVector(Ms,u.x).addScaledVector(Ss,u.y).addScaledVector(bs,u.z)),r&&(c.getVertexAttribute("normal",a,ko),c.getVertexAttribute("normal",l,Vo),c.getVertexAttribute("normal",o,Ho),h.normal=new b().addScaledVector(ko,u.x).addScaledVector(Vo,u.y).addScaledVector(Ho,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:o,normal:new b,materialIndex:0};nn.getNormal(_s,vs,ys,f.normal),h.face=f,h.barycoord=u}return h}var Un=class extends ve{constructor(t=null,e=1,i=1,n,s,r,a,l,o=Cn,h=Cn,u,f){super(null,r,a,l,o,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ne,rh=new at(.5,.5),ws=new b,Fn=class{constructor(t=new Pe,e=new Pe,i=new Pe,n=new Pe,s=new Pe,r=new Pe){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],o=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],x=s[11],_=s[12],y=s[13],S=s[14],w=s[15];if(n[0].setComponents(o-r,d-h,x-p,w-_).normalize(),n[1].setComponents(o+r,d+h,x+p,w+_).normalize(),n[2].setComponents(o+a,d+u,x+m,w+y).normalize(),n[3].setComponents(o-a,d-u,x-m,w-y).normalize(),i)n[4].setComponents(l,f,g,S).normalize(),n[5].setComponents(o-l,d-f,x-g,w-S).normalize();else if(n[4].setComponents(o-l,d-f,x-g,w-S).normalize(),e===ii)n[5].setComponents(o+l,d+f,x+g,w+S).normalize();else if(e===Os)n[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=rh.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ws.x=n.normal.x>0?t.max.x:t.min.x,ws.y=n.normal.y>0?t.max.y:t.min.y,ws.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ws)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ti=class extends ve{constructor(t,e,i,n,s,r,a,l,o){super(t,e,i,n,s,r,a,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class c extends Lt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],a=[],l=[],o=new b,h=new at;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;o.x=t*Math.cos(d),o.y=t*Math.sin(d),r.push(o.x,o.y,o.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function Da(c){let t={};for(let e in c){t[e]={};for(let i in c[e]){let n=c[e][i];if(Wo(n))n.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Wo(n[0])){let s=[];for(let r=0,a=n.length;r<a;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function $t(c){let t={};for(let e=0;e<c.length;e++){let i=Da(c[e]);for(let n in i)t[n]=i[n]}return t}function Wo(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function ah(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Da(t.uniforms),this.uniformsGroups=ah(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(n.value);break;case"v2":this.uniforms[i].value=new at().fromArray(n.value);break;case"v3":this.uniforms[i].value=new b().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new j().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};function Qi(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Rs(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var li=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qs=class extends li{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fa,endingEnd:fa}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,a=n[s],l=n[r];if(a===void 0)switch(this.getSettings_().endingStart){case da:s=t,a=2*e-i;break;case pa:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case da:r=t,l=2*i-e;break;case pa:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,_=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*g+(1.5+d)*m+.5*p,S=d*g-d*m;for(let w=0;w!==a;++w)s[w]=x*r[h+w]+_*r[o+w]+y*r[l+w]+S*r[u+w];return s}},Ys=class extends li{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)s[f]=r[o+f]*u+r[l+f]*h;return s}},Zs=class extends li{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},$s=class extends li{interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),m=1-p;for(let g=0;g!==a;++g)s[g]=r[o+g]*m+r[l+g]*p;return s}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=r[o+p],g=r[l+p],x=d*f+p*2,_=u[x],y=u[x+1],S=t*f+p*2,w=h[S],I=h[S+1],T=hh(i,e,_,w,n);s[p]=fl(T,m,y,I,g)}return s}};function fl(c,t,e,i,n){let s=1-c;return s*s*s*t+3*s*s*c*e+3*s*c*c*i+c*c*c*n}function ch(c,t,e,i,n){let s=1-c;return 3*s*s*(e-t)+6*s*c*(i-e)+3*c*c*(n-i)}function hh(c,t,e,i,n){let s=(c-t)/(n-t);for(let r=0;r<8;r++){let a=fl(s,t,e,i,n)-c;if(Math.abs(a)<1e-10)break;let l=ch(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var he=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qi(e,this.TimeBufferType),this.values=Qi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qi(t.times,Array),values:Qi(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Rs(t.settings)&&(i.settings={inTangents:Qi(t.settings.inTangents,Array),outTangents:Qi(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ys(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $s(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case In:e=this.InterpolantFactoryMethodDiscrete;break;case Fs:e=this.InterpolantFactoryMethodLinear;break;case Ls:e=this.InterpolantFactoryMethodSmooth;break;case ua:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Rt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return In;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Ls;case this.InterpolantFactoryMethodBezier:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Rs(this.settings)&&(Xo(this.settings.inTangents,t),Xo(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Rs(this.settings)&&(qo(this.settings.inTangents,t),qo(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(_t("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){_t("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(n!==void 0&&zc(n))for(let a=0,l=n.length;a!==l;++a){let o=n[a];if(isNaN(o)){_t("KeyframeTrack: Value is not a valid number.",this,a,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ls,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=t[a],h=t[a+1];if(o!==h&&(a!==1||o!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*i,f=r*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*i,l=r*i,o=0;o!==i;++o)e[l+o]=e[a+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Rs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Xo(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]+=t}function qo(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]*=t}he.prototype.ValueTypeName="";he.prototype.TimeBufferType=Float32Array;he.prototype.ValueBufferType=Float32Array;he.prototype.DefaultInterpolation=Fs;var ci=class extends he{constructor(t,e,i){super(t,e,i)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=In;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends he{constructor(t,e,i,n){super(t,e,i,n)}};Js.prototype.ValueTypeName="color";var Ks=class extends he{constructor(t,e,i,n){super(t,e,i,n)}};Ks.prototype.ValueTypeName="number";var js=class extends li{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),o=t*a;for(let h=o+a;o!==h;o+=4)Le.slerpFlat(s,0,r,o-a,r,o,l);return s}},Bn=class extends he{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new js(this.times,this.values,this.getValueSize(),t)}};Bn.prototype.ValueTypeName="quaternion";Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends he{constructor(t,e,i){super(t,e,i)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=In;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends he{constructor(t,e,i,n){super(t,e,i,n)}};Qs.prototype.ValueTypeName="vector";var tr=class{constructor(t,e,i){let n=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,a),r===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dl=new tr,er=class{constructor(t){this.manager=t!==void 0?t:dl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new b,Is=new Le,Ie=new b,ir=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cs,Is,Ie),Ie.x===1&&Ie.y===1&&Ie.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Is,Ie.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Cs,Is,Ie),Ie.x===1&&Ie.y===1&&Ie.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Is,Ie.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ti=new b,Yo=new at,Zo=new at,Ai=class extends ir{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Yo,Zo),e.subVectors(Zo,Yo)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,o=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/o,n*=r.width/l,i*=r.height/o}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Na="\\[\\]\\.:\\/",uh=new RegExp("["+Na+"]","g"),Ua="[^"+Na+"]",fh="[^"+Na.replace("\\.","")+"]",dh=/((?:WC+[\/:])*)/.source.replace("WC",Ua),ph=/(WCOD+)?/.source.replace("WCOD",fh),mh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ua),gh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ua),xh=new RegExp("^"+dh+ph+mh+gh+"$"),_h=["material","materials","bones","map"],Ps=["__proto__","constructor","prototype"],va=class{constructor(t,e,i){let n=i||yt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},yt=class c{constructor(t,e,i){this.path=e,this.parsedPath=i||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,i):new c(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uh,"")}static parseTrackName(t){let e=xh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);_h.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ps.includes(i)||Ps.includes(e.objectIndex)||Ps.includes(n)||Ps.includes(s)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[n];if(r===void 0){let o=e.nodeName;_t("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(r[s]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=va;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xd=new Float32Array(1);var ya=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yh=`#ifdef USE_ALPHAHASH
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
#endif`,Mh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Th=`#ifdef USE_AOMAP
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
#endif`,Ah=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wh=`#ifdef USE_BATCHING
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
#endif`,Rh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ph=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lh=`#ifdef USE_IRIDESCENCE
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
#endif`,Dh=`#ifdef USE_BUMPMAP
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
#endif`,Nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hh=`#define PI 3.141592653589793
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
} // validated`,Gh=`vec3 transformedNormal = objectNormal;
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
#endif`,Wh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zh="gl_FragColor = linearToOutputTexel( gl_FragColor );",$h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,su=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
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
}`,au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hu=`#ifdef USE_ANISOTROPY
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
#endif`,uu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mu=`PhysicalMaterial material;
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
#endif`,gu=`uniform sampler2D dfgLUT;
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
}`,xu=`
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
#endif`,_u=`#if defined( RE_IndirectDiffuse )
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
#endif`,vu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Su=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Au=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ru=`#if defined( USE_POINTS_UV )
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
#endif`,Cu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Du=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nu=`#ifdef USE_MORPHTARGETS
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
#endif`,Uu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ku=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_NORMALMAP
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
#endif`,Hu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$u=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ju=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ku=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ju=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sf=`float getShadowMask() {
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
}`,rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,df=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`uniform float backgroundBlurriness;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`#include <common>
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
}`,Af=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Rf=`#define DISTANCE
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Uf=`#define LAMBERT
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define NORMAL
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
}`,kf=`#define NORMAL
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
}`,Vf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Gf=`#define STANDARD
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define TOON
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
}`,qf=`#define TOON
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
}`,Yf=`uniform float size;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,Kf=`uniform float rotation;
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
}`,jf=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:vh,alphahash_pars_fragment:yh,alphamap_fragment:Mh,alphamap_pars_fragment:Sh,alphatest_fragment:bh,alphatest_pars_fragment:Eh,aomap_fragment:Th,aomap_pars_fragment:Ah,batching_pars_vertex:wh,batching_vertex:Rh,begin_vertex:Ch,beginnormal_vertex:Ih,bsdfs:Ph,iridescence_fragment:Lh,bumpmap_pars_fragment:Dh,clipping_planes_fragment:Nh,clipping_planes_pars_fragment:Uh,clipping_planes_pars_vertex:Fh,clipping_planes_vertex:Oh,color_fragment:Bh,color_pars_fragment:zh,color_pars_vertex:kh,color_vertex:Vh,common:Hh,defaultnormal_vertex:Gh,displacementmap_pars_vertex:Wh,displacementmap_vertex:Xh,emissivemap_fragment:qh,emissivemap_pars_fragment:Yh,colorspace_fragment:Zh,colorspace_pars_fragment:$h,envmap_fragment:Jh,envmap_common_pars_fragment:Kh,envmap_pars_fragment:jh,envmap_pars_vertex:Qh,envmap_physical_pars_fragment:hu,envmap_vertex:tu,fog_vertex:eu,fog_pars_vertex:iu,fog_fragment:nu,fog_pars_fragment:su,gradientmap_pars_fragment:ru,lightmap_pars_fragment:au,lights_lambert_fragment:ou,lights_lambert_pars_fragment:lu,lights_pars_begin:cu,lights_toon_fragment:uu,lights_toon_pars_fragment:fu,lights_phong_fragment:du,lights_phong_pars_fragment:pu,lights_physical_fragment:mu,lights_physical_pars_fragment:gu,lights_fragment_begin:xu,lights_fragment_maps:_u,lights_fragment_end:vu,lightprobes_pars_fragment:yu,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:Su,logdepthbuf_pars_vertex:bu,logdepthbuf_vertex:Eu,map_fragment:Tu,map_pars_fragment:Au,map_particle_fragment:wu,map_particle_pars_fragment:Ru,metalnessmap_fragment:Cu,metalnessmap_pars_fragment:Iu,morphinstance_vertex:Pu,morphcolor_vertex:Lu,morphnormal_vertex:Du,morphtarget_pars_vertex:Nu,morphtarget_vertex:Uu,normal_fragment_begin:Fu,normal_fragment_maps:Ou,normal_pars_fragment:Bu,normal_pars_vertex:zu,normal_vertex:ku,normalmap_pars_fragment:Vu,clearcoat_normal_fragment_begin:Hu,clearcoat_normal_fragment_maps:Gu,clearcoat_pars_fragment:Wu,iridescence_pars_fragment:Xu,opaque_fragment:qu,packing:Yu,premultiplied_alpha_fragment:Zu,project_vertex:$u,dithering_fragment:Ju,dithering_pars_fragment:Ku,roughnessmap_fragment:ju,roughnessmap_pars_fragment:Qu,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:ef,shadowmap_vertex:nf,shadowmask_pars_fragment:sf,skinbase_vertex:rf,skinning_pars_vertex:af,skinning_vertex:of,skinnormal_vertex:lf,specularmap_fragment:cf,specularmap_pars_fragment:hf,tonemapping_fragment:uf,tonemapping_pars_fragment:ff,transmission_fragment:df,transmission_pars_fragment:pf,uv_pars_fragment:mf,uv_pars_vertex:gf,uv_vertex:xf,worldpos_vertex:_f,background_vert:vf,background_frag:yf,backgroundCube_vert:Mf,backgroundCube_frag:Sf,cube_vert:bf,cube_frag:Ef,depth_vert:Tf,depth_frag:Af,distance_vert:wf,distance_frag:Rf,equirect_vert:Cf,equirect_frag:If,linedashed_vert:Pf,linedashed_frag:Lf,meshbasic_vert:Df,meshbasic_frag:Nf,meshlambert_vert:Uf,meshlambert_frag:Ff,meshmatcap_vert:Of,meshmatcap_frag:Bf,meshnormal_vert:zf,meshnormal_frag:kf,meshphong_vert:Vf,meshphong_frag:Hf,meshphysical_vert:Gf,meshphysical_frag:Wf,meshtoon_vert:Xf,meshtoon_frag:qf,points_vert:Yf,points_frag:Zf,shadow_vert:$f,shadow_frag:Jf,sprite_vert:Kf,sprite_frag:jf};var B={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},envMapRotation:{value:new j},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},pl={basic:{uniforms:$t([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:$t([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:$t([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:$t([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:$t([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new St(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:$t([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:$t([B.points,B.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:$t([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:$t([B.common,B.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:$t([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:$t([B.sprite,B.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:$t([B.common,B.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:$t([B.lights,B.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};pl.physical={uniforms:$t([pl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new j},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Qf=new j;Qf.set(-1,0,0,0,1,0,0,0,1);var H_={[Sa]:"LINEAR_TONE_MAPPING",[ba]:"REINHARD_TONE_MAPPING",[Ea]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[wa]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Aa]:"CUSTOM_TONE_MAPPING"};var G_=new Float32Array(16),W_=new Float32Array(9),X_=new Float32Array(4);var q_={[Sa]:"Linear",[ba]:"Reinhard",[Ea]:"Cineon",[Ta]:"ACESFilmic",[wa]:"AgX",[Ra]:"Neutral",[Aa]:"Custom"};var Y_={[$o]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};var Z_={[nl]:"ENVMAP_MODE_REFRACTION"};var $_={[Ma]:"ENVMAP_BLENDING_MULTIPLY",[el]:"ENVMAP_BLENDING_MIX",[il]:"ENVMAP_BLENDING_ADD"};var td=new j;td.set(-1,0,0,0,1,0,0,0,1);var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Hn=class{constructor(t,e,i,n,s){this.L=[[t,e,i]],this.flip=n;let[r,a,l]=this.L[0];for(;a>1&&l>1;){let o=a>>1,h=l>>1,u=new Uint8ClampedArray(o*h*4);for(let f=0;f<h;f++)for(let d=0;d<o;d++)for(let p=0;p<4;p++){let m=(f*2*a+d*2)*4+p;u[(f*o+d)*4+p]=(r[m]+r[m+4]+r[m+a*4]+r[m+a*4+4])/4}this.L.push([r=u,a=o,l=h])}}get(t,e,i,n,s){let[r,a,l]=this.L[Math.max(0,Math.min(this.L.length-1,Math.round(i)))];this.flip&&(e=1-e),s&&(t-=Math.floor(t),e-=Math.floor(e));let o=t*a-.5,h=e*l-.5,u=Math.floor(o),f=Math.floor(h),d=o-u,p=h-f,m=s?(R,M)=>(R%M+M)%M:(R,M)=>R<0?0:R>=M?M-1:R,g=m(u,a),x=m(u+1,a),_=m(f,l)*a,y=m(f+1,l)*a,S=(_+g)*4,w=(_+x)*4,I=(y+g)*4,T=(y+x)*4;for(let R=0;R<4;R++)n[R]=((r[S+R]*(1-d)+r[w+R]*d)*(1-p)+(r[I+R]*(1-d)+r[T+R]*d)*p)/255}},ml=new WeakMap,Oa=document.createElement("canvas"),Fa=Oa.getContext("2d",{willReadFrequently:!0});function Vn(c){if(!c||!c.image)return null;let t=c.image,e=ml.get(t);if(e&&e.v===c.version)return e.t;let i;if(t.depth){i=[];let n=t.width*t.height*4;for(let s=0;s<t.depth;s++)i.push(new Hn(t.data.subarray(s*n,(s+1)*n),t.width,t.height,!1))}else if(t.data)i=new Hn(t.data,t.width,t.height,!1);else{Oa.width=t.width,Oa.height=t.height,Fa.clearRect(0,0,t.width,t.height),Fa.drawImage(t,0,0);let n=Fa.getImageData(0,0,t.width,t.height).data;if(c.premultiplyAlpha)for(let s=0;s<n.length;s+=4){let r=n[s+3]/255;n[s]*=r,n[s+1]*=r,n[s+2]*=r}i=new Hn(n,t.width,t.height,c.flipY)}return ml.set(t,{t:i,v:c.version}),i}var id={getExtension:()=>({UNMASKED_RENDERER_WEBGL:1}),getParameter:()=>"Adreno (TM) 615",isContextLost:()=>!1,getProgramParameter:()=>!0,LINK_STATUS:1},rr=(c,t,e)=>(e=Math.max(0,Math.min(1,(e-c)/(t-c))),e*e*(3-2*e)),Ct=(c,t,e)=>c+(t-c)*e,Gn=class{constructor({canvas:t}){this.domElement=this.canvas=t,this.info={autoReset:!1,programs:[],render:{calls:0,triangles:0},reset(){this.render.calls=this.render.triangles=0}},this.debug={},this.shadowMap={},this.pr=1}getContext(){return id}setOpaqueSort(){}getPixelRatio(){return this.pr}getViewport(t){return t}setViewport(){}setScissorTest(){}setClearColor(){}clear(){}initTexture(){}async compileAsync(){}setDrawingBufferSize(t,e,i){this.pr=i,this.canvas.width=Math.floor(t*i),this.canvas.height=Math.floor(e*i)}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld();let i=new Fn().setFromProjectionMatrix(new Pt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),n=[],s=r=>{if(r.visible){r.isMesh&&r.geometry?.index&&(!r.frustumCulled||i.intersectsObject(r))&&(n.push(r),this.info.render.calls++,this.info.render.triangles+=r.geometry.index.count/3);for(let a of r.children)s(a)}};s(t),window.SCATTA&&n.length>3&&(window.SCATTA=!1,this.disegna(n,e))}disegna(t,e){let i=this.canvas.width,n=this.canvas.height,s=this.canvas.getContext("2d"),r=s.createImageData(i,n),a=new Float32Array(i*n*3),l=new Float32Array(i*n),o=new Uint8Array(i*n),h=e.matrixWorldInverse.elements,u=e.projectionMatrix.elements,f=e.near;this.conta={},t.sort((p,m)=>(p.material.transparent?1:0)-(m.material.transparent?1:0)||p.renderOrder-m.renderOrder);let d=t.find(p=>p.material.side===an);for(let p of t)p!==d&&this.maglia(p,{W:i,H:n,col:a,Z:l,stamp:o,V:h,P:u,near:f});d&&this.cielo(d,e,{W:i,H:n,col:a,Z:l});for(let p=0;p<i*n;p++)r.data[p*4]=a[p*3]*255,r.data[p*4+1]=a[p*3+1]*255,r.data[p*4+2]=a[p*3+2]*255,r.data[p*4+3]=255;s.putImageData(r,0,0)}cielo(t,e,{W:i,H:n,col:s,Z:r}){let a=t.material.uniforms,l=a.uSun.value,o=a.uTop.value,h=a.uHor.value,u=a.uFog.value,f=a.uFogSun.value,d=a.uDisc.value,p=e.matrixWorld.elements,m=e.projectionMatrix.elements,g=Vn(a.uNoise.value),x=[0,0,0,0],_=[0,0,0,0],y=a.uCloud.value;for(let S=0;S<n;S++)for(let w=0;w<i;w++){let I=S*i+w;if(r[I])continue;let T=((w+.5)/i*2-1)/m[0],R=(1-(S+.5)/n*2)/m[5],M=p[0]*T+p[4]*R-p[8],D=p[1]*T+p[5]*R-p[9],N=p[2]*T+p[6]*R-p[10],U=Math.hypot(M,D,N);M/=U,D/=U,N/=U;let A=Math.max(D,0),L=Math.max(M*l.x+D*l.y+N*l.z,0),P=Math.exp(-A*13),E=rr(0,.62,A)**.72,C=L**6*.75,F=[0,1,2].map(G=>{let X=["x","y","z"][G];return Ct(Ct(h[X],o[X],E),Ct(u[X],f[X],C),P)}),k=rr(.015,.16,D)*.78;if(k>0){let G=Math.max(D,-.05)+.16;g.get(M/G*.11,N/G*.11,0,x,!0),g.get(M/G*.37,N/G*.37,1,_,!0);let X=x[2]*.62+_[1]*.38,nt=rr(.55,.8,X+y)*k;for(let st=0;st<3;st++)F[st]=Ct(F[st],.96*(.9+.1*X),nt)}let O=Math.exp(900*(L-1))*1.1+L**28*.16;s[I*3]=F[0]+d.x*O,s[I*3+1]=F[1]+d.y*O,s[I*3+2]=F[2]+d.z*O}}maglia(t,e){let i=t.material,n=i.uniforms,s=t.geometry,r=s.attributes,a=t.isSprite?null:r.aCol?n.uFesta?"folla":"obj":r.aRoad?"road":r.aBone?n.uK?"ombra":"rider":r.aC?"kit":r.aTint?n.uOff&&!n.uMap?"far":"ground":null;if(!a){this.conta["? "+Object.keys(r)]=1;return}let{W:l,H:o,col:h,Z:u,stamp:f,V:d,P:p,near:m}=e,g=new Pt().copy(t.matrixWorld).elements,x=r.position.count,_=r.position.array,y=r.normal?.array,S=y instanceof Int8Array?1/127:1,w=r.normal?.itemSize||3,I=s.index.array,T=n.uSun?.value,R=n.uSunCol?.value,M=n.uSky?.value,D=n.uGnd?.value,N=n.uFog?.value,U=n.uFogSun?.value,A=n.uFogK?.value,L=(v,V,Y,Z,W)=>{let rt=V*.5+.5,Q=Math.max(v*T.x+V*T.y+Y*T.z,0);Z[W]=Ct(D.x,M.x,rt)+R.x*Q,Z[W+1]=Ct(D.y,M.y,rt)+R.y*Q,Z[W+2]=Ct(D.z,M.z,rt)+R.z*Q},P={obj:9,folla:8,kit:9,far:11,ground:16,road:16,rider:12,ombra:0}[a],E=new Float32Array(x*P),C=new Float32Array(x*3),F=[0,0,0],k=n.uB?.value,O=n.uLit?.value??1,G=n.uC?.value,X=n.uOff?.value,nt=n.uTempo?.value||0,st=(r.aCol||r.aC||r.aTint)?.array,ct=(r.aUv||r.uv)?.array,tt=r.aRoad?.array,q=r.aBone?.array;for(let v=0;v<x;v++){let V=_[v*3],Y=_[v*3+1],Z=_[v*3+2],W=y?y[v*w]*S:0,rt=y?y[v*w+1]*S:1,Q=y?y[v*w+2]*S:0;if(k){let z=q[v*2*(r.aBone.itemSize/2)]*16,J=k,Bt=J[z]*V+J[z+4]*Y+J[z+8]*Z+J[z+12],Oi=J[z+1]*V+J[z+5]*Y+J[z+9]*Z+J[z+13],Bi=J[z+2]*V+J[z+6]*Y+J[z+10]*Z+J[z+14],xn=J[z]*W+J[z+4]*rt+J[z+8]*Q,_n=J[z+1]*W+J[z+5]*rt+J[z+9]*Q,vi=J[z+2]*W+J[z+6]*rt+J[z+10]*Q;V=Bt,Y=Oi,Z=Bi,W=xn,rt=_n,Q=vi}a==="folla"&&(Y+=Math.abs(Math.sin(nt*4.6+(st[v*4+3]/255*7+Y*.37)%1*6.283))*n.uFesta.value.z);let dt=g[0]*V+g[4]*Y+g[8]*Z+g[12],pt=g[1]*V+g[5]*Y+g[9]*Z+g[13],ft=g[2]*V+g[6]*Y+g[10]*Z+g[14];if(a==="ombra"){let z=n.uPlane.value,J=z.x*dt+z.y*pt+z.z*ft-z.w,Bt=Math.max(J,0)/Math.max(z.x*T.x+z.y*T.y+z.z*T.z,.12);dt+=-T.x*Bt+z.x*.015,pt+=-T.y*Bt+z.y*.015,ft+=-T.z*Bt+z.z*.015}let mt=d[0]*dt+d[4]*pt+d[8]*ft+d[12],Mt=d[1]*dt+d[5]*pt+d[9]*ft+d[13],Vt=d[2]*dt+d[6]*pt+d[10]*ft+d[14];if(C[v*3]=mt,C[v*3+1]=Mt,C[v*3+2]=Vt,!P)continue;let At=Math.hypot(mt,Mt,Vt),pe=d[0]*mt+d[1]*Mt+d[2]*Vt,Qt=d[4]*mt+d[5]*Mt+d[6]*Vt,it=d[8]*mt+d[9]*Mt+d[10]*Vt,gt=Math.max((pe*T.x+Qt*T.y+it*T.z)/Math.max(At,.01),0);gt*=gt;let me=A.x*(1-Math.exp(-At*A.y)),re=gt*gt*gt*.75,ht=Ct(N.x,U.x,re)*me,Ot=Ct(N.y,U.y,re)*me,It=Ct(N.z,U.z,re)*me,Ht=1-me,H=v*P,gi=g[0]*W+g[4]*rt+g[8]*Q,xi=g[1]*W+g[5]*rt+g[9]*Q,_i=g[2]*W+g[6]*rt+g[10]*Q,Gt=Math.hypot(gi,xi,_i)||1;if(L(gi/Gt,xi/Gt,_i/Gt,F,0),a==="obj"||a==="folla")E[H]=st[v*4]/255*F[0]*Ht,E[H+1]=st[v*4+1]/255*F[1]*Ht,E[H+2]=st[v*4+2]/255*F[2]*Ht,E[H+3]=ct[v*2],E[H+4]=ct[v*2+1],E[H+5]=ht,E[H+6]=Ot,E[H+7]=It,a==="obj"&&(E[H+8]=st[v*4+3]);else if(a==="kit"){for(let J=0;J<3;J++)E[H+J]=st[v*4+J]*Ct(1,F[J],O)*Ht;E[H+3]=ct[v*2],E[H+4]=ct[v*2+1],E[H+5]=ht,E[H+6]=Ot,E[H+7]=It;let z=Math.floor(st[v*4+3]+.001);E[H+8]=z===1||z>3.5?1:0;for(let J=0;J<3;J++)E[H+J]/=1}else if(a==="far"){for(let Bt=0;Bt<3;Bt++)E[H+Bt]=st[v*4+Bt]/255*F[Bt]*.97*Ht;let z=V+X.x,J=Z+X.y;E[H+3]=z/900,E[H+4]=J/900,E[H+5]=z/160,E[H+6]=J/160,E[H+7]=.14*Math.exp(-At*4e-4),E[H+8]=ht,E[H+9]=Ot,E[H+10]=It}else if(a==="ground"){E[H]=V/G,E[H+1]=Z/G,E[H+2]=(V+X.x)/6,E[H+3]=(Z+X.y)/6;for(let z=0;z<4;z++)E[H+4+z]=st[v*4+z]/255;for(let z=0;z<3;z++)E[H+8+z]=F[z]*Ht;E[H+11]=.62*Math.exp(-At*.018)+.12,E[H+12]=ht,E[H+13]=Ot,E[H+14]=It}else if(a==="road"){let z=v*4;E[H]=tt[z],E[H+1]=tt[z+1],E[H+2]=tt[z+2],E[H+3]=tt[z+3],E[H+4]=V/G,E[H+5]=Z/G;for(let J=0;J<3;J++)E[H+6+J]=F[J];E[H+9]=Math.exp(-At*.03),E[H+10]=ht,E[H+11]=Ot,E[H+12]=It,E[H+13]=Ht}else if(a==="rider"){let z=q[v*2*(r.aBone.itemSize/2)];E[H]=gi/Gt,E[H+1]=xi/Gt,E[H+2]=_i/Gt,E[H+3]=_[v*3]+(z>=12&&z<=15?z<14?-10:10:0),E[H+4]=_[v*3+1],E[H+5]=_[v*3+2],E[H+6]=q[v*2*(r.aBone.itemSize/2)+1],E[H+7]=ht,E[H+8]=Ot,E[H+9]=It,E[H+10]=Ht,E[H+11]=z}}let et=n.uMap?.value?Vn(n.uMap.value):null,xt=n.uNoise?.value?Vn(n.uNoise.value):null,bt=n.uFac?.value?Vn(n.uFac.value):null,jt=n.uBib?.value?Vn(n.uBib.value):null,$=[0,0,0,0],Oe=[0,0,0,0],ut=[0,0,0,1],Jn=n.uPal?.value,Kn=n.uPat?.value,Er=n.uA?.value>.5||i.transparent,Cc=i.polygonOffset?1.0012:1,pi=Math.log2,Ni=(v,V,Y)=>Math.max(0,Math.min(1,(V-Math.abs(v))/Y+.5))*Math.min(1,2*V/Y),mi=v=>v-Math.floor(v),Ic={obj:(v,V)=>{let Y=v[0],Z=v[1],W=v[2],rt=Math.round(v[8]);return rt>0&&(bt[rt-1].get(v[3],v[4],pi(V*256),$,!0),Y*=$[0],Z*=$[1],W*=$[2]),ut[0]=Y+v[5],ut[1]=Z+v[6],ut[2]=W+v[7],1},folla:(v,V)=>(et.get(v[3],v[4],pi(V*1024),$,!0),$[3]<.42?0:(ut[0]=$[0]/$[3]*v[0]+v[5],ut[1]=$[1]/$[3]*v[1]+v[6],ut[2]=$[2]/$[3]*v[2]+v[7],1)),kit:(v,V)=>(v[8]>.5&&et?et.get(v[3],v[4],pi(V*Math.min(et.L[0][1],et.L[0][2]*1.5)),$,!1):$[0]=$[1]=$[2]=$[3]=1,Er&&$[3]<.04?0:(ut[0]=v[0]*$[0]+v[5],ut[1]=v[1]*$[1]+v[6],ut[2]=v[2]*$[2]+v[7],ut[3]=Er?$[3]:1,1)),far:v=>{xt.get(v[3],v[4],0,$,!0),xt.get(v[5],v[6],1,Oe,!0);let V=.82+.24*$[1]+v[7]*Oe[0];return ut[0]=v[0]*V+v[8],ut[1]=v[1]*V+v[9],ut[2]=v[2]*V+v[10],1},ground:(v,V)=>{et.get(v[0],v[1],pi(V*et.L[0][1]),$,!1);let Y=$[0]*1.2,Z=$[1]*1.2,W=$[2]*1.2,rt=$[3];if(v[7]>0){xt.get(v[2]/12,v[3]/12,0,Oe,!0);let dt=rt*(.8+.4*Oe[1]);Y=Ct(Y,v[4]*dt,v[7]),Z=Ct(Z,v[5]*dt,v[7]),W=Ct(W,v[6]*dt,v[7])}xt.get(v[2],v[3],pi(V*G/6*256),Oe,!0);let Q=Ct(1,.62+.76*Oe[0],v[11]);return ut[0]=Y*v[8]*Q+v[12],ut[1]=Z*v[9]*Q+v[13],ut[2]=W*v[10]*Q+v[14],1},road:(v,V)=>{let Y=v[0],Z=v[1],W=v[2],rt=Math.abs(Y),Q=Math.max(V*G,.004),dt=Math.round(v[3]),pt=dt&7,ft=dt&8,mt=dt&16;xt.get(Y/2.6,Z/2.6,pi(V*G/2.6*256),$,!0);let Mt=$[0];xt.get(Y*1.7/31,Z/31,0,$,!0);let Vt=$[0],At=$[1],pe=(Mt-.5)*v[9],Qt=0,it=(.9+.2*At)*(1+pe*.42),gt=[.468*it,.474*it,.49*it],me=Ni(rt-W*.42,.32,.5),re=(ht,Ot)=>{for(let It=0;It<3;It++)gt[It]=Ct(gt[It],ht[It],Ot)};if(gt=gt.map(ht=>ht*(1-.06*me)),pt===0)ft&&(Qt=Ni(rt-(W-.24),.065,Q),W>2.75&&W<4.35&&(Qt=Math.max(Qt,Ni(Y,.06,Q)*(mi(Z/7.5)<=.42?1:0))));else if(pt===1)ft&&W>3.3&&(Qt=Ni(Y,.06,Q)*(mi(Z/7.5)<=.42?1:0)),re([.66,.645,.61],Ni(rt-W,.16,Q));else if(pt===2)gt=gt.map(ht=>ht*.96),re([.56,.52,.4],rr(W-.75,W,rt+(Vt-.5)*.9)*.75);else if(pt===3)it=(.82+.3*At)*(1+pe*.5),gt=[.735*it,.655*it,.505*it];else if(pt===4)it=.86+.28*At,gt=[.5*it,.475*it,.455*it];else if(pt===6)it=mt?.84+.2*Mt:(.88+.24*At)*(1+pe*.4),gt=mt?[.9*it,.9*it,.87*it]:[.735*it,.725*it,.7*it],!mt&&Math.abs(mi(Z)-.5)>.485-Q&&(gt=gt.map(ht=>ht*.78));else if(pt===7){let ht=Y/.6,Ot=Z/.9+.5*(Math.floor(ht)&1),It=mi(Math.sin(Math.floor(ht)*12.98+Math.floor(Ot)*78.23)*4375.85),Ht=Math.max(0,Math.min(1,1.3-Q*3.6));it=(.88+.24*At)*(1+pe*.45)*Ct(1,.93+.14*It,Ht),Math.max(Math.abs(mi(ht)-.5),Math.abs(mi(Ot)-.5))>.475-Q&&(it*=1-.24*Ht),gt=[.665*it,.65*it,.625*it]}else it=(.9+.18*At)*(1+pe*.3),gt=[.6*it,.355*it,.3*it],ft&&(Qt=Ni(rt-(W-.14),.05,Q));Qt>0&&re([.93,.93,.9].map(ht=>ht*(.86+.18*Mt)),Qt*(.8+.2*Mt)),et.get(v[4],v[5],pi(V*et.L[0][1]),$,!1);for(let ht=0;ht<3;ht++)ut[ht]=gt[ht]*(mt&&pt!==6?[.62,.6,.55][ht]:v[6+ht]*$[3])*v[13]+v[10+ht];return 1},rider:v=>{let V=Math.round(v[6]),Y=[Jn[V].x,Jn[V].y,Jn[V].z];if(V===1){let W=Math.abs(v[3])>5,rt=W?v[3]-Math.sign(v[3])*10:v[3],Q=0;if(Kn===1&&!W)Q=Math.abs(v[4]-.3)<.055?1:0;else if(Kn===2){let pt=(W?Math.atan2(rt,v[5])*.9549:Math.atan2(v[3]*.72,v[5])*1.7507)+.25;Q=Math.abs(mi(pt)-.5)>.25?1:0}else Kn===3?Q=v[3]>0?1:0:Kn===6&&!W&&(Q=v[4]>.27?1:0);let dt=Jn[2];Q&&(Y=[dt.x,dt.y,dt.z]),this.nome&&this.nome(v,n,Y)}V===13&&jt&&(jt.get(v[3]/.156+.5,(v[4]-.185)/.14,0,$,!1),Y=[$[0],$[1],$[2]]);let Z=Math.hypot(v[0],v[1],v[2])||1;L(v[0]/Z,v[1]/Z,v[2]/Z,F,0);for(let W=0;W<3;W++)ut[W]=Y[W]*F[W]*v[10]+v[7+W];return 1},ombra:()=>(ut[0]=ut[1]=ut[2]=0,ut[3]=n.uK.value,1)}[a],Pc=i.side===ie,Ze={obj:3,folla:3,kit:3,ground:0,road:4}[a]??-1,gn=new Float32Array(P||1),Wd=[],jn=p[0]*l/2,Qn=p[5]*o/2,so=0,ro=(v,V,Y)=>{let Z=-1/v[2],W=-1/V[2],rt=-1/Y[2],Q=l/2+v[0]*jn*Z,dt=o/2-v[1]*Qn*Z,pt=l/2+V[0]*jn*W,ft=o/2-V[1]*Qn*W,mt=l/2+Y[0]*jn*rt,Mt=o/2-Y[1]*Qn*rt,Vt=(pt-Q)*(Mt-dt)-(mt-Q)*(ft-dt);if(!Vt||Vt>0&&!Pc)return;let At=Math.max(0,Math.ceil(Math.min(Q,pt,mt)-.5)),pe=Math.min(l-1,Math.floor(Math.max(Q,pt,mt)-.5)),Qt=Math.max(0,Math.ceil(Math.min(dt,ft,Mt)-.5)),it=Math.min(o-1,Math.floor(Math.max(dt,ft,Mt)-.5));if(At>pe||Qt>it)return;so++;let gt=1/Vt,me=(ft-Mt)*gt,re=(mt-pt)*gt,ht=(Mt-dt)*gt,Ot=(Q-mt)*gt,It=me*Z+ht*W-(me+ht)*rt,Ht=re*Z+Ot*W-(re+Ot)*rt,H=0,gi=0,xi=0,_i=0;if(Ze>=0){let Gt=(z,J,Bt)=>J*v[z]*Z+Bt*V[z]*W-(J+Bt)*Y[z]*rt;H=Gt(3+Ze,me,ht),gi=Gt(3+Ze,re,Ot),xi=Gt(4+Ze,me,ht),_i=Gt(4+Ze,re,Ot)}for(let Gt=Qt;Gt<=it;Gt++)for(let z=At;z<=pe;z++){let J=z+.5-mt,Bt=Gt+.5-Mt,Oi=J*me+Bt*re,Bi=J*ht+Bt*Ot,xn=1-Oi-Bi;if(Oi<0||Bi<0||xn<0)continue;let _n=Oi*Z+Bi*W+xn*rt,vi=Gt*l+z;if(_n*Cc<=u[vi])continue;let $e=1/_n,Dc=Oi*Z*$e,Nc=Bi*W*$e,Uc=xn*rt*$e;for(let Yt=0;Yt<P;Yt++)gn[Yt]=v[3+Yt]*Dc+V[3+Yt]*Nc+Y[3+Yt]*Uc;let ts=0;if(Ze>=0){let Yt=gn[Ze],es=gn[Ze+1];ts=Math.max(Math.hypot((H-Yt*It)*$e,(xi-es*It)*$e),Math.hypot((gi-Yt*Ht)*$e,(_i-es*Ht)*$e)),a!=="road"&&(ts=Math.min(ts,1.6*Math.sqrt(Math.abs((H-Yt*It)*(_i-es*Ht)-(gi-Yt*Ht)*(xi-es*It)))*$e*1.6+1e-9))}if(a==="road"&&(gn[3]=v[6]),ut[3]=1,!Ic(gn,ts))continue;let Be=vi*3;if(a==="ombra"){if(f[vi])continue;f[vi]=1}if(Er){let Yt=ut[3];h[Be]=Ct(h[Be],ut[0],Yt),h[Be+1]=Ct(h[Be+1],ut[1],Yt),h[Be+2]=Ct(h[Be+2],ut[2],Yt)}else u[vi]=_n,h[Be]=ut[0],h[Be+1]=ut[1],h[Be+2]=ut[2]}},Tr=v=>{let V=new Float32Array(3+P);V[0]=C[v*3],V[1]=C[v*3+1],V[2]=C[v*3+2];for(let Y=0;Y<P;Y++)V[3+Y]=E[v*P+Y];return V},Lc=(v,V)=>{let Y=(-m-v[2])/(V[2]-v[2]),Z=new Float32Array(v.length);for(let W=0;W<Z.length;W++)Z[W]=v[W]+(V[W]-v[W])*Y;return Z[2]=-m,Z};a==="ombra"&&f.fill(0);let Ui=l/2/jn*1.02,Fi=o/2/Qn*1.02;for(let v=0;v<I.length;v+=3){let V=I[v]*3,Y=I[v+1]*3,Z=I[v+2]*3,W=C[V+2],rt=C[Y+2],Q=C[Z+2];if(W>-m&&rt>-m&&Q>-m||C[V]>-W*Ui&&C[Y]>-rt*Ui&&C[Z]>-Q*Ui||C[V]<W*Ui&&C[Y]<rt*Ui&&C[Z]<Q*Ui||C[V+1]>-W*Fi&&C[Y+1]>-rt*Fi&&C[Z+1]>-Q*Fi||C[V+1]<W*Fi&&C[Y+1]<rt*Fi&&C[Z+1]<Q*Fi)continue;let dt=[Tr(I[v]),Tr(I[v+1]),Tr(I[v+2])];if(a==="obj"&&dt[0][11]>20.5){let ft=[0,1,2].map(it=>_[Y+it]-_[V+it]),mt=[0,1,2].map(it=>_[Z+it]-_[V+it]),Mt=Math.abs(ft[1]*mt[2]-ft[2]*mt[1]),Vt=Math.abs(ft[2]*mt[0]-ft[0]*mt[2]),At=Math.abs(ft[0]*mt[1]-ft[1]*mt[0]),[pe,Qt]=Vt>Math.max(Mt,At)?[0,2]:Mt>At?[2,1]:[0,1];[V,Y,Z].forEach((it,gt)=>{dt[gt][6]=_[it+pe]*.45,dt[gt][7]=_[it+Qt]*.45})}if(W<=-m&&rt<=-m&&Q<=-m){ro(...dt);continue}let pt=[];for(let ft=0;ft<3;ft++){let mt=dt[ft],Mt=dt[(ft+1)%3],Vt=mt[2]<=-m,At=Mt[2]<=-m;Vt&&pt.push(mt),Vt!==At&&pt.push(Lc(mt,Mt))}for(let ft=1;ft+1<pt.length;ft++)ro(pt[0],pt[ft],pt[ft+1])}this.conta[a]=(this.conta[a]||0)+so}};var zt={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},Wn=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,gl=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${zt.lightDecl} ${zt.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,xl=Wn+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,_l=`in vec4 aCol; in vec2 aUv; ${zt.lightDecl} ${zt.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,vl=Wn+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,yl=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${zt.lightDecl} ${zt.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,Ml=Wn+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",Sl=`in vec4 aRoad; uniform float uC; ${zt.lightDecl} ${zt.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,bl=Wn+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
float band(highp float d, highp float h, highp float aa){ return clamp((h-abs(d))/aa+.5,0.,1.)*min(1.,2.*h/aa); }
void main(){ highp float x=vA.x, s=vA.y, w=vA.z, ax=abs(x), aa=max(fwidth(x),.004); int k=vLook&7; bool mk=(vLook&8)!=0, tun=(vLook&16)!=0;
 float n=texture(uNoise,vQ.xy).r; vec2 g=texture(uNoise,vQ.zw).rg; float p=0., d=(n-.5)*vN;
 vec3 c=vec3(.468,.474,.490)*((.90+.20*g.g)*(1.+d*.42)); float track=band(ax-w*.42,.32,.5); c*=1.-.06*track;
 if(k==0){ if(mk){ p=band(ax-(w-.24),.065,aa); if(w>2.75&&w<4.35) p=max(p,band(x,.06,aa)*step(fract(s/7.5),.42)); } }
 else if(k==1){ if(mk && w>3.3) p=band(x,.06,aa)*step(fract(s/7.5),.42); c=mix(c,vec3(.66,.645,.61),band(ax-w,.16,aa)); }
 else if(k==2){ c*=.96; c=mix(c,vec3(.56,.52,.40),smoothstep(w-.75,w,ax+(g.r-.5)*.9)*.75); }
 else if(k==3){ c=vec3(.735,.655,.505)*((.82+.30*g.g)*(1.+d*.5)); c=mix(c,vec3(.52,.58,.32),band(x,.34,.4)*.55*step(1.2,w)); c*=1.+.07*track; }
 else if(k==4){ highp vec2 q=vec2(x,s)/.13; q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); float j=smoothstep(.36,.5,max(f.x,f.y)); c=vec3(.50,.475,.455)*(.86+.28*g.g); highp float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); c*=mix(1.,(.84+.32*h)*(1.-.42*j),clamp(1.4-e*1.6,0.,1.)); }
 else if(k==6){ if(tun) c=vec3(.90,.90,.87)*(.84+.2*n); else { highp float j=abs(fract(s)-.5), e=fwidth(s); c=vec3(.735,.725,.700)*((.88+.24*g.g)*(1.+d*.4)); c*=1.-.30*smoothstep(.485-e,.5,j)*clamp(1.2-e*5.,0.,1.); } }
 else if(k==7){ highp vec2 q=vec2(x/.60,s/.90); q.y+=.5*mod(floor(q.x),2.); vec2 f=abs(fract(q)-.5); float e=max(fwidth(q.x),fwidth(q.y)); highp float h=fract(sin(dot(floor(q),vec2(12.98,78.23)))*4375.85); float v=clamp(1.3-e*2.2,0.,1.); c=vec3(.665,.650,.625)*((.88+.24*g.g)*(1.+d*.45))*mix(1.,.93+.14*h,v); c*=1.-.24*smoothstep(.475-e,.5,max(f.x,f.y))*v; }
 else { c=vec3(.60,.355,.300)*((.90+.18*g.g)*(1.+d*.3)); if(mk) p=band(ax-(w-.14),.05,aa); }
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,El=`in vec4 aTint; ${zt.lightDecl} ${zt.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,Tl=Wn+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,Al=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,wl=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var Et={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},ar=16,or=.336,Ba=[0,.272,0],Rl=[0,or,.412],Cl=[0,or,-.578],za=.172,lr=[.088,1.045,.168],Il=.435,Pl=.445,cr=[.185,.475,0],Ll=.3,Dl=.275,hr=[.204,.95,-.562],Nl=.88;var on=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],Jt=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],ka=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],Va=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],Xn=c=>Jt(c,1/(Math.hypot(...c)||1));var ui=(c,t)=>[c[0]+t[0],c[1]+t[1],c[2]+t[2]];var Fl=[];function Ol(c){c.forEach((t,e)=>{let i=new Lt;i.setAttribute("position",new K(t.P,3)),i.setAttribute("normal",new K(t.N,4,!0)),i.setAttribute("aBone",new K(t.S,4)),i.setIndex(new K(t.I,1)),i.boundingSphere=new Ne(new b(0,.9,0),1.6),Fl[e]=i})}var Ha=(c=0)=>Fl[c],sd=`
in vec2 aBone; uniform mat4 uB[${ar}]; ${zt.lightDecl} ${zt.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,rd=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; uniform float uGhost; ${zt.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 col=col*vFog.a+vFog.rgb; o=vec4(mix(col,vec3(.75,.9,1.),uGhost*.55),1.-uGhost*.55); }`,ad=`in vec2 aBone; uniform mat4 uB[${ar}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,od="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",Ue=class{constructor(t,e,{ghost:i=!1}={}){this.group=new qe,this.bones=new Float32Array(ar*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null},uGhost:{value:i?1:0}},this.mat=new ce({glslVersion:we,vertexShader:sd,fragmentShader:rd,uniforms:this.u,side:ie,transparent:i}),this.mesh=new qt(Ha(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new le(0,1,0,0)},uK:t.shadowK},this.shadow=new qt(Ha(1),new ce({glslVersion:we,vertexShader:ad,fragmentShader:od,uniforms:this.su,transparent:!0,depthWrite:!1,side:ie,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:Pa,stencilRef:0,stencilZPass:Ia})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.shadow.visible=!i,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new b(...Pi(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new b(.12,.125,.135),new b(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new b(1,1,1),...ld(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=cd(t.numero??"",t.nome||"")}lontano(t){let e=Ha(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,n=0,s=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/or*t)%(2*Math.PI),this.stand+=(n-this.stand)*Math.min(1,t*2.5);let r=this.bones,a=this.phase,l=this.stand,o=this.build,h=Math.sin(a)*(.012+.05*l)*Math.min(1,i/50),u=Math.abs(Math.sin(a))*.012*l,f=(X,nt,st,ct,tt)=>{let q=X*16;r[q]=st[0],r[q+1]=st[1],r[q+2]=st[2],r[q+3]=0,r[q+4]=ct[0],r[q+5]=ct[1],r[q+6]=ct[2],r[q+7]=0,r[q+8]=tt[0],r[q+9]=tt[1],r[q+10]=tt[2],r[q+11]=0,r[q+12]=nt[0],r[q+13]=nt[1],r[q+14]=nt[2],r[q+15]=1},d=-Math.sin(a)*.14*l,p=Math.cos(d),m=Math.sin(d),g=X=>[X[0]*p-X[1]*m,X[0]*m+X[1]*p,X[2]],x=g([1,0,0]),_=g([0,1,0]),y=[0,0,1];f(Et.telaio,[0,0,0],x,_,y);let S=(X,nt,st)=>{let ct=Math.cos(nt),tt=Math.sin(nt);f(st,g(X),x,[_[0]*ct,_[1]*ct,tt],[-_[0]*tt,-_[1]*tt,ct])};S(Cl,-this.wheel,Et.ruotaA),S(Rl,-this.wheel,Et.ruotaP),S(Ba,-a,Et.guarnitura);let w=lr[1]+l*.085+u,I=lr[2]-l*.2,T=Nl+l*.16+Math.min(.12,e*0),R=h*.6,M=[0,Math.sin(T),-Math.cos(T)],D=[0,Math.cos(T),Math.sin(T)],N=(...X)=>{for(let nt of X)r.fill(0,nt*16,nt*16+15)},U=h*.9,A=[Math.cos(U),Math.sin(U),0],L=Xn(on(M,Jt(A,ka(M,A)))),P=Va(A,L),E=[R,w,I];f(Et.busto,E,Jt(A,o),L,Jt(P,o));let C=X=>ui(E,ui(ui(Jt(A,X[0]*o),Jt(L,X[1])),Jt(P,X[2]*o))),F=C([0,.588,-.018]),k=.16+l*.05,O=Math.cos(k),G=Math.sin(k);f(Et.testa,F,[1,0,0],[0,O,-G],[0,G,O]);for(let[X,nt,st,ct,tt]of[[-1,Et.cosciaS,Et.gambaS,Et.piedeS,Math.PI],[1,Et.cosciaD,Et.gambaD,Et.piedeD,0]]){let q=a+tt,et=g([X*.105,Ba[1]-Math.cos(q)*za,Math.sin(q)*za]),xt=.16-.26*Math.cos(q-.5)*.5-l*.05,bt=Math.cos(xt),jt=Math.sin(xt),$=ui(et,[0,.088*bt+.098*jt,.098*bt-.088*jt]);f(ct,$,[1,0,0],[0,bt,-jt],[0,jt,bt]);let Oe=ui(E,[X*lr[0]*(.7+.3*o),-.012,.004]),ut=Ul(Oe,$,Il*1,Pl,[X*.05,.25,-1]);ur(f,nt,Oe,ut,o),ur(f,st,ut,$,.55+.45*o)}for(let[X,nt,st]of[[-1,Et.braccioS,Et.avambrS],[1,Et.braccioD,Et.avambrD]]){let ct=C([X*cr[0],cr[1]-.03,cr[2]+.004]),tt=g([X*hr[0],hr[1],hr[2]]),q=Ul(ct,tt,Ll,Dl,[X*.75,-.55,.25]);ur(f,nt,ct,q,.6+.4*o),ur(f,st,q,tt,1)}this.firstPerson&&N(Et.busto,Et.testa,Et.braccioS,Et.braccioD)}place(t,e,i,n,s,r,a){let l=this.group;l.position.set(t,e,i),l.rotation.set(Math.atan(r),Math.atan2(-n,-s),a,"YXZ"),l.scale.setScalar(this.size);let o=Math.hypot(1,r),h=-n*r/o,u=1/o,f=-s*r/o;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function Ul(c,t,e,i,n){let s=on(t,c),r=Math.hypot(...s),a=Jt(s,1/r);r=Math.min(r,(e+i)*.9995);let l=(e*e-i*i+r*r)/(2*r),o=Math.sqrt(Math.max(0,e*e-l*l)),h=Xn(on(n,Jt(a,ka(n,a))));return ui(c,ui(Jt(a,l),Jt(h,o)))}function ur(c,t,e,i,n){let s=Xn(on(e,i)),r=Xn(on([1,0,0],Jt(s,s[0]))),a=Va(r,s);c(t,e,Jt(r,n),s,Jt(a,n))}var Pi=c=>{let t=parseInt(c.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function ld(c){let t=([r,a,l])=>.2126*r**2.2+.7152*a**2.2+.0722*l**2.2,e=[c.maglia,...c.motivo?[c.maglia2]:[]].map(r=>t(Pi(r))),i=r=>{let a=t(Pi(r));return Math.min(...e.map(l=>(Math.max(a,l)+.05)/(Math.min(a,l)+.05)))},n=["#ffffff","#111214","#ffd21a","#c8102e"].sort((r,a)=>i(a)-i(r))[0],s=t(Pi(n))<.4;return[n,s?"#ffffff":"#111214"].map(r=>new b(...Pi(r)))}function cd(c,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(c).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[s,r]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(s,r,3,0,7),i.fill();i.restore();let n=new Ti(e);return n.colorSpace=Ri,n.anisotropy=4,n}var fr=(c,t)=>({...c,nome:(c.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var ln={value:0},hd=`in vec4 aC; ${zt.lightDecl} uniform float uLit; uniform highp float uTempo; ${zt.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,ud="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",fd=[0,0,1,1],Nt=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,n,s,r,a=0,l=fd){let o=this.p.length/3;this.p.push(...t,...e,...i,...n);for(let h=0;h<4;h++)this.n.push(...s),this.c.push(r[0],r[1],r[2],a);this.u.push(l[0],l[1],l[2],l[1],l[2],l[3],l[0],l[3]),this.i.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,i,n,s,r,a){this.quad([t,e,r],[n,e,r],[n,s,r],[t,s,r],[0,0,1],a),this.quad([n,e,i],[t,e,i],[t,s,i],[n,s,i],[0,0,-1],a),this.quad([n,e,r],[n,e,i],[n,s,i],[n,s,r],[1,0,0],a),this.quad([t,e,i],[t,e,r],[t,s,r],[t,s,i],[-1,0,0],a),this.quad([t,s,r],[n,s,r],[n,s,i],[t,s,i],[0,1,0],a)}tubo(t,e,i=7,n=0){let s=this.p.length/3,r=this.i.length,a=null;t.forEach(({p:l,a:o,b:h=o},u)=>{let f=zl(Bl(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));a=zl(a?Bl(a,kl(f,dd(a,f))):Ga(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=Ga(f,a);for(let p=0;p<i;p++){let m=p/i*2*Math.PI,g=Math.cos(m)*o,x=Math.sin(m)*h;this.p.push(l[0]+a[0]*g+d[0]*x,l[1]+a[1]*g+d[1]*x,l[2]+a[2]*g+d[2]*x),this.n.push(0,0,0),this.c.push(...e,n),this.u.push(0,0)}});for(let l=0;l<t.length-1;l++)for(let o=0;o<i;o++){let h=s+l*i+o,u=s+l*i+(o+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(s,r)}palla(t,e,i,n=0,s=8,r=5,a=Math.PI){let l=this.p.length/3,o=this.i.length;for(let h=0;h<=r;h++)for(let u=0;u<s;u++){let f=a*h/r,d=u/s*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,n),this.u.push(0,0)}for(let h=0;h<r;h++)for(let u=0;u<s;u++){let f=l+h*s+u,d=l+h*s+(u+1)%s;this.i.push(f,d,f+s,d,d+s,f+s)}this.liscia(l,o)}liscia(t,e){let i=this.p,n=this.n;for(let s=e;s<this.i.length;s+=3){let[r,a,l]=[this.i[s]*3,this.i[s+1]*3,this.i[s+2]*3],o=Ga([i[a]-i[r],i[a+1]-i[r+1],i[a+2]-i[r+2]],[i[l]-i[r],i[l+1]-i[r+1],i[l+2]-i[r+2]]);for(let h of[r,a,l])for(let u=0;u<3;u++)n[h+u]+=o[u]}for(let s=t*3;s<n.length;s+=3){let r=Math.hypot(n[s],n[s+1],n[s+2])||1;for(let a=0;a<3;a++)n[s+a]/=r}}mesh(t,e,i={}){let n=new Lt;n.setAttribute("position",new ee(this.p,3)),n.setAttribute("normal",new ee(this.n,3)),n.setAttribute("aC",new ee(this.c,4)),n.setAttribute("uv",new ee(this.u,2)),n.setIndex(this.i);let s=new qt(n,i.mat||new ce({glslVersion:we,vertexShader:hd,fragmentShader:ud,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:ln},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??wi,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(s.renderOrder=6),s}},Bl=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],kl=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],dd=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],Ga=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],zl=c=>kl(c,1/(Math.hypot(...c)||1));function ne(c,t,e,i=4){let n=document.createElement("canvas");n.width=c,n.height=t,e(n.getContext("2d"),c,t);let s=new Ti(n);return s.colorSpace=Ri,s.anisotropy=i,s}var Dt=(c,t,e=!0)=>`${c} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,Wa=c=>{c.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},Re=(c,t,e=0,i=0)=>(c.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),c.rotation.y=Math.atan2(-t.tx,-t.tz),c);function Xa(c,t,e,i,n){let s=vt(t,e),r=(s.width||6)/2+.9,a=new Nt,l=[.043,.341,.643],o=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-r-.55:r,d=f+.55;a.box(f,-.8,-.28,d,5.1,.28,o);for(let p=0;p<5;p++)a.box(f-.012,p,-.292,d+.012,p+.5,.292,l)}a.box(-r-.55,5.1,-.3,r+.55,6.45,.3,l),a.quad([-r-.4,5.2,.312],[r+.4,5.2,.312],[r+.4,6.35,.312],[-r-.4,6.35,.312],[0,0,1],[1,1,1],1),a.quad([r+.4,5.2,-.312],[-r-.4,5.2,-.312],[-r-.4,6.35,-.312],[r+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=ne(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Dt(700,92),u.fillText(i,f/2,n?d*.42:d*.53,f-60),n&&(u.font=Dt(600,34),u.fillText(n,f/2,d*.8,f-80))});return Re(a.mesh(c,h),s)}function Vl(c,t,e,i,n,s=1){let r=vt(t,e);s<0&&(r.tx=-r.tx,r.tz=-r.tz);let a=new Nt,l=[.55,.57,.59];a.box(-.035,-.6,-.03,.035,1.55,.03,l),a.box(-.36,1.2,0,.36,1.98,.04,l),a.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let o=n>=.03,h=ne(192,208,(u,f,d)=>{u.fillStyle=o?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Dt(600,44),u.fillText("km",f/2,40),u.font=Dt(700,92),u.fillText(String(i),f/2,100,f-30),u.font=Dt(600,44),u.fillText(`${(n*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return Re(a.mesh(c,h),r,(r.width||6)/2+1.35,0)}function qn(c,t){let e=ne(256,72,(n,s,r)=>{n.font=Dt(600,40);let a=Math.min(s-8,n.measureText(c).width+(t?n.measureText(" "+t).width*.8:0)+36);n.fillStyle="rgba(38,40,43,.78)",n.beginPath(),n.roundRect((s-a)/2,8,a,52,6),n.fill(),n.fillStyle="#fff",n.textBaseline="middle",n.textAlign="left";let l=(s-a)/2+18;if(n.fillText(c,l,36),t){let o=n.measureText(c+" ").width;n.font=Dt(500,32),n.fillStyle="#c4c9ce",n.fillText(t,l+o,37)}}),i=new Nn(new rn({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function Hl(c){let t=()=>{let i=new Nt;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>ne(4,4,()=>{});return[t().mesh(c,e()),t().mesh(c,e(),{alpha:!0,decal:!0,side:ie}),qn("","")]}var pd=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function ye(c,t,e,i,n,s,r,a=1.15){c.font=Dt(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(a,n/c.measureText(t).width);c.save(),c.translate(e,i+s*.05),c.scale(l,1),c.fillText(t,0,0),c.restore()}function dr(c,t,e,i,n){let s=t.fondo==="#0b57a4";c.fillStyle=s?"#fff":"#0b57a4",c.beginPath(),c.roundRect(e,i,n,n,n*.14),c.fill(),ye(c,"P",e+n/2,i+n/2,n,n*.92,s?"#0b57a4":"#fff")}function Gl(c,t,e,i,n,s){c.strokeStyle=s,c.lineWidth=Math.max(2,n*.1),c.lineJoin=c.lineCap="round",c.beginPath(),c.moveTo(t,e);for(let[r,a]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])c.lineTo(t+i*r,e+n*.6*a);c.stroke()}function cn(c,t,e,i,n,s){let r=pd[(t%4+4)%4],a=r.segno==="P",l=n/s;if(c.save(),c.beginPath(),c.rect(e,i,n,s),c.clip(),c.fillStyle=r.fondo,c.fillRect(e,i,n,s),l>4){let o=a?s*.74:0,h=s*.13;a&&(dr(c,r,e+h*2,i+h,o),dr(c,r,e+n-h*2-o,i+h,o));let u=o+h*4,f=n-2*u,d=r.corto.join(" ");t%4===0?(ye(c,r.corto[0],e+n*.27,i+s/2,n*.47,s*.86,r.testo),ye(c,r.corto[1],e+n*.76,i+s/2,n*.42,s*.86,r.forte)):ye(c,d,e+n/2,i+s/2,f,s*.86,r.testo)}else if(l<1)a?(dr(c,r,e+n*.29,i+s*.09,n*.42),ye(c,r.righe[0],e+n/2,i+s*.5,n*.88,s*.155,r.testo,1),ye(c,r.righe[1],e+n/2,i+s*.65,n*.88,s*.17,r.testo,1),c.fillStyle=r.testo,c.fillRect(e,i+s*.8,n,s*.2),ye(c,r.sotto||"P",e+n/2,i+s*.9,n*.84,s*.13,r.fondo,1)):(Gl(c,e+n*.08,i+s*.22,n*.84,s*.17,r.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>ye(c,h,e+n/2,i+s*(.42+u*.125),n*.86,s*.135,u>1?r.forte:r.testo,1)),c.fillStyle=r.testo,c.fillRect(e,i+s*.875,n,s*.125),ye(c,r.sotto,e+n/2,i+s*.9375,n*.92,s*.07,r.fondo,1));else{let o=r.sotto?s*.23:0,h=s-o,u=a?Math.min(h*.7,n*.27):0,f=a?e+n*.05+u:e,d=e+n-f;a?dr(c,r,e+n*.045,i+(h-u)/2,u):(c.globalAlpha=.3,Gl(c,e,i+h*.6,n,h*.72,r.forte),c.globalAlpha=1),ye(c,r.righe[0],f+d/2,i+h*.29,d*.9,h*.44,r.testo),ye(c,r.righe[1],f+d/2,i+h*.72,d*.9,h*.44,r.forte),o&&(c.fillStyle=r.testo,c.fillRect(e,i+h,n,o),ye(c,r.sotto,e+n/2,i+h+o/2,n*.93,o*.78,r.fondo==="#ffcc00"?"#ffcc00":r.fondo))}c.restore()}var Wl={poster:c=>[c%2*512,Math.floor(c/2)*256,512,256],manifesto:c=>[c*256,512,256,384],transenna:c=>[c*256,900,256,100]},Xl=c=>{for(let t of Object.values(Wl))for(let e=0;e<4;e++)cn(c,e,...t(e))},hn=(c,t)=>{let[e,i,n,s]=Wl[c]((t%4+4)%4),r=1.5;return[(e+r)/1024,1-(i+s-r)/1024,(e+n-r)/1024,1-(i+r)/1024]};var Me=c=>{let t=Math.sin(c*127.1+11.7)*43758.5453;return t-Math.floor(t)},Yn=c=>{let t=(c||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function tc(c){let t=Math.max(1,Math.round(4/c.ds)),e=[],i=[],n=c.length,s=c.closed&&n<2500,r=u=>Math.max(0,Math.min(c.n-1,Math.round(u/c.ds))),a=u=>c.G[r(u)]>.035;if(c.circuito){for(let u=60,f=0;u<n-60;u+=270){let d=r(u);c.F[d]&yn||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(s){for(let u of[.1,.36,.62,.87])i.push({s:n*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<n-60;f++){let d=r(u);!(c.F[d]&yn)&&c.T[d]!==po.sterrato&&i.push({s:u,v:f}),u+=c.F[d]&vn?130:(a(u)?190:330)+Me(f)*90}for(let u=115,f=0;u<n-70;f++){let d=Math.round(r(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*c.ds,m=p%1e3;d<c.n-8*t&&m>26&&m<974&&!(c.F[d]&(yn|vn))&&e.push({i:d,s:p,v:e.length,lato:Me(f+50)<.68?1:-1}),u=p+(a(p)?210:340)+Me(f+9)*110}let l=u=>{let f=u*c.ds%1e3;return u>0&&u<c.n-8*t&&f>26&&f<974&&!(c.F[u]&(yn|vn))},o=e.slice(),h=0;for(let u=0;u+1<o.length;u++){let f=o[u].i,d=o[u+1].i;if((d-f)*c.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,l(p)&&(e.push({i:p,s:p*c.ds,v:1e3+h,pub:h%4,lato:Me(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var pr="#0b57a4",ql="#f7c600",mr="#c8102e",fi="#1b1d1f",Yl="#f3efe4";function se(c,t,e,i,n,s,r,a=1.25){c.font=Dt(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(a,n/c.measureText(t).width);c.save(),c.translate(e,i),c.scale(l,1),c.fillText(t,0,0),c.restore()}function Ye(c,t,e,i,n,s,r,a=1){c.font=Dt(700,s),c.textAlign="left",c.textBaseline="middle";let l=[...t],o=l.map(d=>c.measureText(d).width),h=o.reduce((d,p)=>d+p,0),u=Math.min(1.35,n/h),f=-h/2;c.save(),c.translate(e,i),c.scale(u,1),c.fillStyle=c.strokeStyle=r,c.lineJoin="round",l.forEach((d,p)=>{let m=Me(p*3+a*17),g=Me(p*5+a*31);c.save(),c.translate(f+o[p]/2,(m-.5)*s*.07),c.rotate((g-.5)*.1),c.lineWidth=s*(.02+.035*m),c.globalAlpha=.9+.1*g,c.fillText(d,-o[p]/2,0),c.strokeText(d,-o[p]/2,0),c.restore(),f+=o[p]}),c.restore()}var Za=(c,t,e,i)=>{c.beginPath(),c.moveTo(t,e+i),c.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),c.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),c.fill()},Zl=(c,t,e,i,n)=>{for(let s=0;s<9;s++){let r=t+i*(s+.5)/9,a=c.createLinearGradient(r-i/18,0,r+i/18,0);a.addColorStop(0,"rgba(60,54,44,0)"),a.addColorStop(.5,`rgba(60,54,44,${.06+.07*Me(s)})`),a.addColorStop(1,"rgba(60,54,44,0)"),c.fillStyle=a,c.fillRect(r-i/18,e,i/9,n)}},ue=1024,ec={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},Li=c=>{let[t,e,i,n]=ec[c],s=1.5;return[(t+s)/ue,1-(e+n-s)/ue,(t+i-s)/ue,1-(e+s)/ue]};function md(c){return ne(ue,ue,t=>{let e=(r,a)=>{let[l,o,h,u]=ec[r];t.save(),t.beginPath(),t.rect(l,o,h,u),t.clip(),t.translate(l,o),a(h,u),t.restore()},i=(r,a,l)=>{t.fillStyle=r,t.fillRect(0,0,a,l)};e("c0",(r,a)=>{i(pr,r,a),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,r-26,a-26,18),t.stroke(),c?(se(t,"FORZA",r/2,58,r-90,62,"#fff"),se(t,c+"!",r/2,139,r-66,132,"#fff",1.5)):se(t,"FORZA!",r/2,a/2+6,r-80,170,"#fff",1.5)}),e("c1",(r,a)=>{i(ql,r,a),t.fillStyle=fi;for(let l of[0,r-58]){t.save(),t.beginPath(),t.rect(l,0,58,a),t.clip();for(let o=-80;o<a+60;o+=54)t.beginPath(),t.moveTo(l,o+58),t.lineTo(l+58,o),t.lineTo(l+58,o+27),t.lineTo(l,o+85),t.fill();t.restore()}c?(se(t,"VAI",r/2,60,330,76,fi),se(t,c,r/2,145,r-142,128,fi,1.5)):se(t,"VAI COS\xCC",r/2,a/2+6,r-150,170,fi,1.5)}),e("c2",(r,a)=>{i("#fbfaf6",r,a),["#0a8a4e","#fbfaf6",mr].forEach((l,o)=>{t.fillStyle=l,t.fillRect(o*r/3,a-30,r/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,a-32,r,2),c?(se(t,`DAI ${c}`,r/2,62,r-44,104,mr,1.4),se(t,"DAI DAI DAI!",r/2,142,r-60,78,fi,1.3)):se(t,"DAI DAI DAI!",r/2,a/2-8,r-60,150,mr,1.5)}),e("c3",(r,a)=>{i("#e6408f",r,a),t.fillStyle="rgba(255,255,255,.16)";for(let l=0;l<12;l++){t.beginPath(),t.moveTo(r/2,a*1.2);let o=Math.PI*(1+l/12),h=o+Math.PI/24;t.lineTo(r/2+Math.cos(o)*600,a*1.2+Math.sin(o)*600),t.lineTo(r/2+Math.cos(h)*600,a*1.2+Math.sin(h)*600),t.fill()}c?(se(t,"GRANDE",r/2,58,r-110,72,"#fff"),se(t,c,r/2,143,r-56,134,"#fff",1.5)):se(t,"SPINGI!",r/2,a/2+6,r-80,170,"#fff",1.5)}),e("l0",(r,a)=>{i(Yl,r,a),Zl(t,0,0,r,a),c?(Ye(t,c,r/2,50,r-40,92,"#14509a",2),Ye(t,"NON MOLLARE",r/2,120,r-60,62,"#14509a",5)):Ye(t,"NON MOLLARE",r/2,a/2+4,r-40,112,"#14509a",2)}),e("l1",(r,a)=>{i(Yl,r,a),Zl(t,0,0,r,a),c?(Ye(t,"TUTTI CON",r/2-30,42,r-190,60,fi,7),Ye(t,c,r/2,110,r-40,92,"#b3122a",9),t.fillStyle="#b3122a",Za(t,r-62,42,24)):Ye(t,"SEI TUTTI NOI",r/2,a/2+4,r-40,108,"#b3122a",9)}),e("arco",(r,a)=>{i("#fbfaf6",r,a),t.fillStyle=pr,t.fillRect(0,0,r,11),t.fillRect(0,a-11,r,11),se(t,c?`${c}, SEI TUTTI NOI!`:"NON SI MOLLA!",r/2,a/2+5,r-60,112,pr,1.4)});let n=c?[["W",c],[c,null],["SPINGI",c],["DAI",c]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],s=[["#ffffff",mr],["#ffd6e6","#b3122a"],["#ffe14a",fi],["#d9f1ff","#14509a"]];n.forEach(([r,a],l)=>e("m"+l,(o,h)=>{i(s[l][0],o,h);let u=s[l][1];a?(Ye(t,r,o/2,48,o-60,72,u,l+3),Ye(t,a,o/2,118,o-26,84,u,l+13)):(Ye(t,r,o/2,56,o-26,88,u,l+3),t.fillStyle=u,Za(t,o/2,126,26))})),[[pr,"#fff"],[ql,fi]].forEach(([r,a],l)=>e("b"+l,(o,h)=>{i(r,o,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),se(t,c||(l?"VAI!":"FORZA"),o/2+16,h/2+5,o-96,116,a,1.5)}))},4)}var gd=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],xd=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],_d=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],qa=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function vd(c){return ne(ue,ue,t=>{let e=ue/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",gd.forEach((i,n)=>{let s=n?i:c;if(!s)return;let r=n%4*e,a=Math.floor(n/4)*e;if(t.save(),t.beginPath(),t.rect(r+2,a+2,e-4,e-4),t.clip(),t.translate(r+e/2,a+e/2),s==="\u2665")Za(t,0,4,84);else if(s==="^"){t.lineWidth=30;for(let l of[-70,0,70])t.beginPath(),t.moveTo(-84,l+34),t.lineTo(0,l-26),t.lineTo(84,l+34),t.stroke()}else t.font=Dt(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(s).width),1.06),t.fillText(s,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*ue,Math.random()*ue,1+Math.random()*3,1+Math.random()*7)},8)}var fe=[1,1,1],un=[.6,.62,.64],yd=[.62,.5,.36],Md=(c,t,e,i,n,s,r,a=1)=>{c.quad([t,e,s],[i,e,s],[i,n,s],[t,n,s],[0,0,1],fe,a,r),c.quad([i,e,s-.03],[t,e,s-.03],[t,n,s-.03],[i,n,s-.03],[0,0,-1],fe,a,r)};function ic(c,t,e,i,n,s,r,a,l=9){for(let o=0;o<l;o++){let h=o/l,u=(o+1)/l,f=m=>t+(i-t)*m,d=m=>r[0]+(r[2]-r[0])*m,p=6+a;c.quad([f(h),e,s],[f(u),e,s],[f(u),n,s],[f(h),n,s],[0,0,1],fe,p,[d(h),r[1],d(u),r[3]]),c.quad([f(u),e,s-.02],[f(h),e,s-.02],[f(h),n,s-.02],[f(u),n,s-.02],[0,0,-1],fe,p,[d(1-u),r[1],d(1-h),r[3]])}}var _r=c=>[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255),$l=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(_r),Jl=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(_r),Kl=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(_r),jl=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(_r);function gr(c,t,e,i,n,s,r=1){let a=n==="lato"?0:2+Math.min(.98,s),l=x=>Me(i*13+x),o=$l[Math.floor(l(1)*$l.length)],h=Jl[(i*4+Math.floor(l(2)*3))%Jl.length],u=Kl[(i*2+Math.floor(l(3)*2))%Kl.length],f=jl[Math.floor(l(4)*jl.length)],d=.94+.12*l(5),p=.92+.2*l(6),m=(x,_,y)=>[t+x*p,_*d,e+y],g=(x,_,y)=>c.tubo(x,_,y,a);for(let x of[-1,1])g([{p:m(x*.1,.1,0),a:.052},{p:m(x*.095,.48,.02),a:.062},{p:m(x*.085,.9,0),a:.088}],u,6),g([{p:m(x*.1,.05,-.08),a:.045},{p:m(x*.105,.045,.06),a:.05},{p:m(x*.11,.03,.17),a:.03}],[.9,.9,.88],5);g([{p:m(0,.84,0),a:.175,b:.12},{p:m(0,1.02,0),a:.165,b:.115},{p:m(0,1.24,0),a:.2,b:.125},{p:m(0,1.4,0),a:.205,b:.105},{p:m(0,1.47,0),a:.1,b:.075}],h,8),g([{p:m(0,1.44,0),a:.052},{p:m(0,1.56,.01),a:.05}],o,6),c.palla(m(0,1.645,.015),[.088,.115,.1],o,a),c.palla(m(0,1.668,-.008),[.099,.115,.108],f,a,8,3,Math.PI*.52);for(let x of[-1,1]){let[_,y]=n==="su"?[[x*.33,1.58,.03],[x*(.27+.12*l(7)),1.86,.07]]:n==="cartello"?[[x*.31,1.5,.1],[x*.3,1.8,.13]]:n==="mani"?[[x*.27,1.22,.14],[x*.045,1.38,.3]]:x===r?[[x*.31,1.4,.1],[x*.37,1.64,.12]]:[[x*.25,1.17,.05],[x*.19,1.02,.18]];g([{p:m(x*.185,1.39,0),a:.058},{p:m(..._),a:.045}],h,6),g([{p:m(..._),a:.042},{p:m(...y),a:.033}],o,5),c.palla(m(y[0],y[1]+.035,y[2]),[.042,.05,.036],o,a,5,4)}}var Ya=(c,t,e,i=-.1,n=.035,s=un)=>c.box(t-n,-.5,i-n,t+n,e,i+n,s),Sd={cartellone(c,t,e){let i=Math.min(t*.05,t*3.25),n=i+3.2;Ya(c,i+.35,2.05),Ya(c,n-.35,2.05),c.box(i-.04,.7,-.055,n+.04,2.13,-.012,un),c.quad([i,.74,.005],[n,.74,.005],[n,2.09,.005],[i,2.09,.005],[0,0,1],fe,1,Li("c"+e%4)),c.quad([n,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[n,2.09,-.15],[0,0,-1],fe,1,Li("c"+(e+1)%4))},lenzuolo(c,t,e){let i=t*1.65;gr(c,i-1.6,-.06,e*7+1,"lato",0,1),gr(c,i+1.6,-.06,e*7+2,"lato",0,-1),ic(c,i-1.36,.86,i+1.36,1.72,.05,Li("l"+e%2),.45),e%3&&gr(c,i+.2,-.75,e*7+3,"su",Me(e))},tifosi(c,t,e){let i=3+e%2;for(let n=0;n<i;n++){let s=t*(.45+n*.78),r=(Me(e*5+n)-.5)*.7,a=Me(e*3+n),l=n===1||n===3&&e%3===0;if(gr(c,s,r,e*11+n,l?"cartello":Me(e+n*7)<.55?"su":"mani",a),l){let h=r+.16,u=Li("m"+(e+n)%4),f=4+Math.min(.98,a);c.quad([s-.46,1.74,h],[s+.46,1.74,h],[s+.46,1.74+.6,h],[s-.46,1.74+.6,h],[0,0,1],fe,f,u),c.quad([s+.46,1.74,h-.012],[s-.46,1.74,h-.012],[s-.46,1.74+.6,h-.012],[s+.46,1.74+.6,h-.012],[0,0,-1],yd,2+Math.min(.98,a))}}},bandiere(c,t,e){for(let i=0;i<2;i++){let n=t*(.7+i*1.7),s=Li("b"+(e+i)%2);Ya(c,n-.36,3.5,0,.018,[.2,.21,.22]);let a=7,l=o=>.72*(o>.82?Math.sqrt(Math.max(0,1-((o-.82)/.18)**2))*.8+.2:1);for(let o=0;o<a;o++){let h=o/a,u=(o+1)/a,f=m=>.62+2.86*m,d=m=>s[0]+(s[2]-s[0])*m,p=m=>n-.34+l(m);for(let m of[1,-1]){let g=[[n-.34,f(h),m*.006],[p(h),f(h),m*.006],[p(u),f(u),m*.006],[n-.34,f(u),m*.006]],x=m>0?g:[g[1],g[0],g[3],g[2]],_=c.p.length/3;c.quad(...x,[0,0,m],fe,6.4);let y=(T,R)=>s[3]-(s[3]-s[1])*(m>0?T:1-T),S=l(h)/.72,w=l(u)/.72,I=m>0?[[d(h),y(0)],[d(h),y(S)],[d(u),y(w)],[d(u),y(0)]]:[[d(h),y(S)],[d(h),y(0)],[d(u),y(0)],[d(u),y(w)]];c.u.splice(_*2,8,...I.flat())}}}}},Ql=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function nc(c,t,e,i,n,s=r=>Li("c"+(e+r+4)%4)){for(let r=-1;r<=1;r++){let a=r*2.36,l=a-1.14,o=a+1.14,h=s(r);c.box(l,1.02,-.02,o,1.07,.02,un);for(let u of[l,o-.04])c.box(u,0,-.02,u+.04,1.04,.02,un),c.box(u,0,-.27,u+.04,.035,.27,un);Md(c,l+.05,.14,o-.05,1,.035,h),c.quad([o-.05,.14,-.035],[l+.05,.14,-.035],[l+.05,1,-.035],[o-.05,1,-.035],[0,0,-1],fe,1,h)}}var $a=[.4,.43,.46],bd=[.52,.55,.58];function sc(c,t,e,i,n,s){c.quad([t,e,0],[i,e,0],[i,n,0],[t,n,0],[0,0,1],fe,1,s);let r=.07;c.box(t-r,e-r,-.12,i+r,n+r,-.015,bd)}function Ed(c,t,e){let i=t*3.1,n=[.36,.39,.42];sc(c,i-3,2.1,i+3,5.1,hn("poster",e));for(let s of[-1.9,1.9])c.box(i+s-.11,-.8,-.34,i+s+.11,5,-.12,n);for(let s of[-2,0,2])c.box(i+s-.02,5.17,-.1,i+s+.02,5.3,.62,n),c.box(i+s-.16,5.22,.5,i+s+.16,5.31,.7,[.9,.9,.86])}function Td(c,t,e){let i=t*1.7;sc(c,i-1.6,.8,i+1.6,2.4,hn("poster",e));for(let n of[-1.1,1.1])c.box(i+n-.04,-.5,-.2,i+n+.04,2.35,-.12,$a)}function Ad(c,t,e){let i=t*.75,n=hn("manifesto",e),s=hn("manifesto",e+1);c.box(i-.68,.42,-.1,i+.68,2.52,.1,$a),c.box(i-.45,-.4,-.08,i+.45,.42,.08,$a),c.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],fe,1,n),c.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],fe,1,s)}function wd(c,t){nc(c,0,0,0,0,e=>hn("transenna",t+e+4))}var Fe=null;function rc(c,t){let e=Yn(t);if(Fe?.N===e)return Fe;Fe?.tc.dispose(),Fe?.tv.dispose(),Fe={N:e,tc:md(e),tv:vd(e),tp:Fe?.tp||ne(ue,ue,Xl,8)};for(let i of[Fe.tc,Fe.tv,Fe.tp])c.renderer.initTexture(i);return Fe}var xr=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:n,tc:s,tv:r,tp:a}=rc(t,i);this.N=n;let l=()=>{let f=new Nt;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],fe,1),f},o=l().mesh(t.light,s,{lit:.74}),h=l().mesh(t.light,r,{alpha:!0,decal:!0,side:ie});this.mc=o.material,this.mv=h.material;let u=l().mesh(t.light,a,{lit:.72});this.mp=u.material;for(let f of[o,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,n=this.w.posti.size;if(i===this.qui&&n===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=n,this.ep=this.w.epoch;let s=this.route.length,r=a=>this.route.closed?Math.min(Math.abs(a),s-Math.abs(a)):Math.abs(a);this.cura("s",this.piano.scritte,130,170,t,e,r,a=>this.scritta(a,e)),this.cura("c",this.piano.cart,330,380,t,e,r,a=>{let l=this.w.posti.get(a.v);return l?this.cartello(a,l,e):null})}cura(t,e,i,n,s,r,a,l){for(let o of e){let h=t+o.v,u=this.vivi.get(h),f=a(o.s-s);if(u&&(f>n||u.dir!==r)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=l(o);d&&(d.dir=r,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let n=this.N?xd:_d,s=n[e%n.length],r=s.length*4,a=3.3*s.length,l=vt(this.route,t).width||6,o=l>5?Math.min(3.1,l*.44):Math.min(3.1,l*.8),h=l>5?1.35:0,u=[],f=new Nt,d=this.route,p=d.length;for(let _=0;_<=r;_++){let y=t+i*a*_/r;y=d.closed?(y%p+p)%p:Math.max(0,Math.min(p,y));let S=vt(d,y),w=S.tx*i,I=S.tz*i;for(let T of[-o/2,o/2])u.push([S.x-I*(h+T),S.y+.012+(S.flags&vn?.04:0),S.z+w*(h+T)])}let m=u[0],g=qa[e%qa.length];for(let _=0;_<r;_++){let y=s[_>>2],S=y%4/4,w=1-(Math.floor(y/4)+1)/4,I=_%4/4,T=[S,w+I/4,S+.25,w+(I+.25)/4],R=[u[_*2],u[_*2+1],u[_*2+3],u[_*2+2]].map(M=>[M[0]-m[0],M[1]-m[1],M[2]-m[2]]);f.quad(...R,[0,1,0],y===9?[.86,.16,.24]:y===0||s.length<3?g:qa[0],1,T)}let x=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return x.position.set(...m),x}cartello({i:t,s:e,v:i,pub:n},[s,r,a],l){let o=vt(this.route,e),h=new Nt,u=l*s,f=(o.width||6)/2;if(l<0&&(o.tx=-o.tx,o.tz=-o.tz),n!==void 0){let p=Re((r===1?wd(h,n):r===3?Ed(h,u,n):r===4?Ad(h,u,n):Td(h,u,n),h.mesh(this.w.light,null,{mat:this.mp})),o,u*(f+(r===1?.55:r===3?1.5:.75)),a-o.y);return p.rotation.y-=u*(r===1?Math.PI/2:.2),p}if(r===2){let p=f+.95;for(let m of[-1,1])h.box(m*p-.05,-.8,-.05,m*p+.05,5.95,.05,un);return ic(h,-p+.05,4.75,p-.05,5.85,.06,Li("arco"),.35,14),Re(h.mesh(this.w.light,null,{mat:this.mc}),o,0,0)}if(r===1){nc(h,u,i);let p=Re(h.mesh(this.w.light,null,{mat:this.mc}),o,u*(f+.55),a-o.y);return p.rotation.y-=u*Math.PI/2,p}Sd[Ql[i%Ql.length]](h,u,i);let d=Re(h.mesh(this.w.light,null,{mat:this.mc}),o,u*(f+.75),a-o.y);return d.rotation.y-=u*.2,d}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose()}};te.enabled=!1;var fn=c=>new b(...Pi(c)),Ja=(c,t)=>fn(c).multiplyScalar(t),ac="palmride.nitida.",oc="palmride.ritmo";for(let c of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+c)}catch{}var lc=c=>{try{return localStorage.getItem(c)}catch{return null}},cc=(c,t)=>{try{localStorage.setItem(c,t)}catch{}},Ka=(c,t=1)=>(c.format=nr,c.wrapS=c.wrapT=Rn,c.magFilter=zn,c.minFilter=kn,c.generateMipmaps=!0,c.anisotropy=t,c),Rd=(c,t)=>c.groupOrder-t.groupOrder||c.renderOrder-t.renderOrder||c.z-t.z||c.id-t.id,hc=c=>new Promise(t=>setTimeout(t,c)),ja=class{constructor(t,e,{quality:i="auto",rate:n="auto",hz:s=60}={}){this.call=e,this.canvas=t;let r=this.renderer=new Gn({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});r.outputColorSpace=Pn,r.autoClear=!1,r.info.autoReset=!1,r.shadowMap.enabled=!1,r.setOpaqueSort(Rd),r.debug.checkShaderErrors=!1,this.scene=new ai,this.scene.matrixWorldAutoUpdate=!0,this.camera=new Ai(56,1.6,.3,46e3),this.noise=Ka(new Un(null,256,256)),this.fac=Ka(new Ln(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,Ol(f.corpi)});let a=f=>({value:f}),l=()=>new b;this.light={uSun:a(l()),uSunCol:a(l()),uSky:a(l()),uGnd:a(l()),uFog:a(l()),uFogSun:a(l()),uFogK:a(new at)},this.shadowK=a(.4),this.night=a(0),this.shared={light:this.light,shadowK:this.shadowK};let o=(f,d,p,m={})=>new ce({glslVersion:we,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},...m});this.matObj=o(_l,vl,{uFac:a(this.fac),uNight:this.night}),this.festa=a(new b(0,0,.03)),this.tempo=ln,this.gente=Ka(new ve,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=ei,this.matFolla=o(yl,Ml,{uMap:a(this.gente),uTempo:ln,uFesta:this.festa}),this.matFar=o(El,Tl,{uNoise:a(this.noise),uOff:a(new at)}),this.sky=new qt(Cd(),new ce({glslVersion:we,vertexShader:Al,fragmentShader:wl,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:a(l()),uHor:a(l()),uDisc:a(l()),uNoise:a(this.noise),uT:a(0),uCloud:a(0)},side:an,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=o,this.U=a,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=r.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=ao(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new oo,this.rhythm.hz=s,this.regia=new lo,this.rate=n,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=Ar[t]||Ar.mattina,i=co(t),n=this.light;this.lightName=t,this.sunV=i,n.uSun.value.set(i.x,i.y,i.z),n.uSunCol.value.copy(Ja(...e.sun)),n.uSky.value.copy(Ja(...e.sky)),n.uGnd.value.copy(Ja(...e.gnd)),n.uFog.value.copy(fn(e.fog)),n.uFogSun.value.copy(fn(e.fogSun)),n.uFogK.value.set(...e.haze);let s=this.sky.material.uniforms;s.uTop.value.copy(fn(e.top)),s.uHor.value.copy(fn(e.hor)),s.uDisc.value.copy(fn(e.disc)),s.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,n]=(lc(oc)||"").split("@"),s=this.rate==="auto"&&Date.now()-n<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:s,tentativi:s===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let r=+lc(ac+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,r||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,n=this.canvas;(n.width!==Math.floor(t*this.scale)||n.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=tc(t),this.quote=t.H,this.firma=i;let n=++this.epoch,s=t.frame,r=this.sunV,a=h=>Float64Array.from(h),l={n:t.n,ds:t.ds,known:t.known,X:a(t.X),Z:a(t.Z),H:a(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F)},o=2*Math.PI*6378137/2**17;return this.C=o*s.k,this.cx0=(s.mx0+Math.PI*6378137)/o,this.cy0=(Math.PI*6378137-s.my0)/o,this.avvio=this.call("world",{epoch:n,lon0:s.lon0,lat0:s.lat0,route:l,sun:{dx:-r.x/Math.hypot(r.x,r.z),dz:-r.z/Math.hypot(r.x,r.z),cot:r.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,n){let s=++this.turno,r=async()=>{for(;s===this.turno&&!n();)await hc(400);return s!==this.turno};if(await this.trame,this.provini||(this.provini=i(this),await this.renderer.compileAsync(this.provini,this.camera)),await r())return!1;this.setLight(e),await this.start(t);let a=vt(t,0);this.camera.position.set(a.x-a.tx*5,a.y+2,a.z-a.tz*5),this.camera.lookAt(a.x+a.tx*9,a.y+1,a.z+a.tz*9);let l=!1;for(let o=0;o<2e3;o++){if(await r())return!1;if(this.stream(a.x,a.z,a.tx,a.tz),this.integrate(1),this.fresh.length){if(!l&&this.cells.size>2&&(l=!0,await this.renderer.compileAsync(this.scene,this.camera),s!==this.turno))return!1;this.carica()}if(this.missing===0&&this.far&&!this.ready.length)return!0;await hc(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new le),i=this.deposito||=new ai;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let s of t.meshes)this.scene.remove(s),s.geometry.dispose(),s.material!==this.matObj&&s.material!==this.matFolla&&(s.material.uniforms.uMap.value=null,this.liberi[s.renderOrder===10?"suolo":"strada"].push(s.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,n=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);n.length<10?n.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,n){if(!this.route||!this.C)return;let s=Math.ceil(this.radius/this.C)+1,r=Math.floor(t/this.C+this.cx0),a=Math.floor(e/this.C+this.cy0),l=[];for(let f=-s;f<=s;f++)for(let d=-s;d<=s;d++){let p=r+d,m=a+f,[g,x]=this.cellCenter(p,m),_=g-t,y=x-e,S=Math.hypot(_,y);if(S>this.radius+this.C*.4)continue;let w=p+"/"+m;this.cells.has(w)||this.pending.has(w)||l.push([S<this.C?S-1e4:S*(1.25-.55*(_*i+y*n)/(S||1)),p,m,w])}l.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of l){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let m=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:m}).then(g=>{if(m!==this.epoch){g.bitmap?.close?.();return}if(this.volo--,g.error||g.stale){this.pending.delete(p),g.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,g])})}let o=0;for(let f of l)this.pending.has(f[3])||o++;this.missing=o+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,m]=f.split("/"),[g,x]=this.cellCenter(+p,+m);Math.hypot(g-t,x-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+n*120;this.call("far",{x:d,z:p,epoch:f}).then(m=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!m.error&&!m.stale&&!m.fail&&this.setFar(m))})}}setFar(t){let e=new Lt;e.setAttribute("position",new K(t.P,3)),e.setAttribute("normal",new K(t.N,4,!0)),e.setAttribute("aTint",new K(t.C,4,!0)),e.setIndex(new K(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new qt(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),uc(this.far)}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,n]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?n.bitmap.close?.():this.addCell(i,n)}}tela(t){let e=t.bitmap.width,n=this.liberi.tele.get(e)?.pop();return n?n.source.data=t.bitmap:(n=new ve(t.bitmap),n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=kn,n.magFilter=zn),n.anisotropy=t.dist<26?4:this.tier?2:1,n.needsUpdate=!0,n}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},n=e.C,s=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let r=1e9,a=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let m=e.ground.P[p];m<r&&(r=m),m>a&&(a=m)}let l=new Ne(new b(n/2,(r+a)/2+8,n/2),Math.hypot(n*.72,(a-r)/2+24)),o=p=>(p%72+72)%72,h=(p,m,g)=>{p.boundingSphere=l;let x=new qt(p,m);x.position.set(e.ox,0,e.oz),x.renderOrder=g,x.frustumCulled=!1,uc(x),this.scene.add(x),i.meshes.push(x),this.fresh.push(x)},u=new Lt;u.setAttribute("position",new K(e.ground.P,3)),u.setAttribute("normal",new K(e.ground.N,4,!0)),u.setAttribute("aTint",new K(e.ground.C,4,!0)),u.setIndex(new K(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(gl,xl,{uMap:f(null),uNoise:f(this.noise),uC:f(n),uOff:f(new at)},{side:ie});if(d.uniforms.uMap.value=s,d.uniforms.uC.value=n,d.uniforms.uOff.value.set(o(e.ox),o(e.oz)),h(u,d,10),e.objects){let p=e.objects,m=new Lt;m.setAttribute("position",new K(p.P,3)),m.setAttribute("normal",new K(p.N,4,!0)),m.setAttribute("aCol",new K(p.C,4,!0)),m.setAttribute("aUv",new K(p.U,2)),m.setIndex(new K(p.I,1)),h(m,this.matObj,2)}if(e.folla){let p=e.folla,m=new Lt;m.setAttribute("position",new K(p.P,3)),m.setAttribute("normal",new K(p.N,4,!0)),m.setAttribute("aCol",new K(p.C,4,!0)),m.setAttribute("aUv",new K(p.U,2)),m.setIndex(new K(p.I,1)),h(m,this.matFolla,1)}if(e.road){let p=e.road,m=new Lt;m.setAttribute("position",new K(p.P,3)),m.setAttribute("normal",new K(p.N,4,!0)),m.setAttribute("aRoad",new K(p.A,4)),m.setIndex(new K(p.I,1));let g=this.liberi.strada.pop()||this.mk(Sl,bl,{uMap:f(null),uNoise:f(this.noise),uC:f(n)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});g.uniforms.uMap.value=s,g.uniforms.uC.value=n,h(m,g,4)}if(e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,...m]of e.posti)this.posti.set(p,m);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(cc(oc,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||cc(ac+e.goal,e.scale.toFixed(2))))}};function uc(c){c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1}function Cd(){let c=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];c.forEach((s,r)=>{let a=s*Math.PI/180;for(let l=0;l<=t;l++){let o=l/t*2*Math.PI;if(e.push(Math.cos(a)*Math.cos(o)*10,Math.sin(a)*10,Math.cos(a)*Math.sin(o)*10),r&&l){let h=r*(t+1)+l,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let n=new Lt;return n.setAttribute("position",new ee(e,3)),n.setIndex(i),n}var Id=[1,1,1],fc=c=>`${Math.floor(c/60)}:${String(Math.floor(c)%60).padStart(2,"0")}`,vr=(c,t=0)=>c.toFixed(t).replace(".",","),Qa=[0,1,2,3,4,5,6,7].map(c=>[c%2*896,198+Math.floor(c/2)*78,896,76]),dc=([c,t,e,i])=>[(c+2)/2048,1-(t+i-2)/512,(c+e-2)/2048,1-(t+2)/512];function Pd(c,t,e){return ne(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),m=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${m})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=Dt(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let n=[...c.testo],s=n.map(f=>i.measureText(f).width),r=s.reduce((f,d)=>f+d,0),a=(e-56)/r,l=28,o=c.key==="allianz"?"#16171a":"#6f1222";n.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,m=Math.sin(d*7.3+1)*.5;i.save(),i.translate(l+s[d]*a/2,100+p*9),i.rotate(m*.05),i.scale(a,1),i.fillStyle=i.strokeStyle=o,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-s[d]/2,0),i.strokeText(f,-s[d]/2,0),i.restore(),l+=s[d]*a});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];Qa.forEach(([f,d,p,m],g)=>{if(g%2)cn(i,g>>1,f,d,p,m);else{let[x,_,y]=h[g>>1];i.fillStyle=_,i.fillRect(f,d,p,m),i.font=Dt(700,74),i.fillStyle=y,i.textAlign="center",i.textBaseline="middle";let S=i.measureText(x).width,w=S<p*.36?2:1;for(let I=0;I<w;I++)i.save(),i.translate(f+p*(I+.5)/w,d+m/2+4),i.scale(Math.min(1.25,(p/w-50)/S),1),i.fillText(x,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let x=0;x<p;x+=4)i.fillRect(f+x,d,1,m)}),(c.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let m=200+p*150;if(i.fillStyle=f,i.fillRect(1800,m,240,146),i.fillStyle=d,c.key==="allianz")for(let g=0;g<240;g+=60)i.fillRect(1800+g+30,m,30,146);else p&&i.fillRect(1800,m+49,240,48)})},8)}var Zn=class{constructor(t,e,i,n){let s=this.S=fo(i.key,e.frame,i.y),r=Yn(n);this.w=t,this.zone=i,this.N=r,this.ola=null;let a=(M,D,N)=>{let[U,A]=s.mondo(M,D);return[U-s.x,N,A-s.z]},l=(M,D,N,U,A,L,P,E=Id)=>{let C=[N[0]-D[0],N[1]-D[1],N[2]-D[2]],F=[A[0]-D[0],A[1]-D[1],A[2]-D[2]],k=[C[1]*F[2]-C[2]*F[1],C[2]*F[0]-C[0]*F[2],C[0]*F[1]-C[1]*F[0]],O=Math.hypot(...k)||1;M.quad(D,N,U,A,k.map(G=>G/O),E,L,P)},o=new Nt,h=s.teli[0][3]-s.teli[0][2],u=Math.min(s.teli[0][4],h*s.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[M,D,N,U]of s.teli){let A=wr(s,M,D,u),L=A.length-1;for(let P=0;P<L;P++){let[E,C]=[A[P+1],A[P]],F=O=>(1-O/L)*f/2048,k=[F(P+1),1-190/512,F(P),1-2/512];l(o,a(...E,N),a(...C,N),a(...C,U),a(...E,U),6.28,k),l(o,a(...C,N),a(...E,N),a(...E,U),a(...C,U),0,void 0,[.86,.84,.8])}if(s.key==="filadelfia"&&M!=="W")for(let P=0;P<=L;P+=Math.max(1,Math.round(L/8)))this.palo(o,a(...A[P],0),.05,2.6,U+.12)}let d=s.key!=="filadelfia";for(let M of d?["N","S"]:["E"])for(let D=0;D<7;D++){let[N,U]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][D],A=d?.52+U:.35,L=wr(s,M,A,62),P=Math.round((.5+N)*(L.length-1)),E=L[P],C=L[Math.min(L.length-1,P+1)],F=L[Math.max(0,P-1)],k=Math.hypot(C[0]-F[0],C[1]-F[1]),O=D%2?1:-1,G=(C[0]-F[0])/k*O,X=(C[1]-F[1])/k*O,nt={olimpico:10.6+(A-.5)/.43*8.9,allianz:13.2+(A-.36)/.54*17.8,filadelfia:2.1}[s.key]+1.3,st=200+150*(D%2),ct=[1802/2048,1-(st+144)/512,2038/2048,1-(st+2)/512],tt=et=>ct[0]+(ct[2]-ct[0])*et,q=et=>[E[0]+G*et*2.4,E[1]+X*et*2.4];this.palo(o,a(...E,0),.025,nt-1.3,nt+1.9);for(let et=0;et<5;et++){let xt=et/5,bt=(et+1)/5,jt=6.05+.18*et;l(o,a(...q(xt),nt+.35),a(...q(bt),nt+.35),a(...q(bt),nt+1.85),a(...q(xt),nt+1.85),jt,[tt(xt),ct[1],tt(bt),ct[3]]),l(o,a(...q(bt),nt+.35),a(...q(xt),nt+.35),a(...q(xt),nt+1.85),a(...q(bt),nt+1.85),jt,[tt(bt),ct[1],tt(xt),ct[3]])}}let p=this.tex=Pd(s,r,f);t.renderer.initTexture(p);let m=M=>(M.position.set(s.x,i.y,s.z),t.scene.add(M),M.updateMatrixWorld(!0),M.matrixAutoUpdate=!1,M);this.fermo=m(o.mesh(t.light,p,{lit:.82}));let g=new Nt,x=55.4,_=36.7,y=[];for(let M=i.a;M<=i.b;M++)y.push(s.locale(e.X[M],e.Z[M]));let S=0,w=(M,D,N,U)=>{let A=Math.hypot(N-M,U-D),L=Math.round(A/8.2),P=(N-M)/A,E=(U-D)/A;for(let C=0;C<L;C++,S++){let F=C/L*A+.06,k=(C+1)/L*A-.06,O=[M+P*F,D+E*F],G=[M+P*k,D+E*k],X=[(O[0]+G[0])/2,(O[1]+G[1])/2];if(y.some(q=>Math.hypot(q[0]-X[0],q[1]-X[1])<2.6))continue;let nt=dc(Qa[S%8]),st=dc(Qa[(S+3)%8]),ct=[E*.09,-P*.09],tt=(q,et,xt)=>a(q[0]+ct[0]*et,q[1]+ct[1]*et,xt);l(g,tt(O,1,.08),tt(G,1,.08),tt(G,1,.98),tt(O,1,.98),1,nt),l(g,tt(G,-1,.08),tt(O,-1,.08),tt(O,-1,.98),tt(G,-1,.98),1,st),l(g,tt(O,1,.98),tt(G,1,.98),tt(G,-1,.98),tt(O,-1,.98),0,void 0,[.14,.15,.17])}};w(-x+5,_,x-5,_),w(x,_-5,x,-_+5),w(x-5,-_,-x+5,-_),w(-x,-_+5,-x,_-5),this.led=m(g.mesh(t.light,p,{lit:.3})),this.tela=ne(384,224,()=>{},4),this.tela.generateMipmaps=!0;let I=new Nt,T={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[s.key],R=T[2]*1.17;for(let M of[-1,1]){let D=M*T[0],N=(k,O,G=0)=>a(D+M*G,k,O),U=[[T[2],T[1]],[-T[2],T[1]],[-T[2],T[1]+R],[T[2],T[1]+R]].map(([k,O])=>N(-k*M,O));l(I,...U,1,[0,0,1,1]);let A=.35,L=[[T[2]+A,T[1]-A],[-T[2]-A,T[1]-A],[-T[2]-A,T[1]+R+A],[T[2]+A,T[1]+R+A]],P=k=>L.map(([O,G])=>N(-O*M,G,k)),E=P(.05),C=P(.75),F=[.15,.16,.18];l(I,...E,0,void 0,F),l(I,C[1],C[0],C[3],C[2],0,void 0,F);for(let k=0;k<4;k++){let O=(k+1)%4;l(I,E[O],E[k],C[k],C[O],0,void 0,F)}if(s.key==="filadelfia")for(let k of[-4.6,4.6])this.palo(I,N(k,0,.4),.16,0,T[1])}this.schermi=m(I.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,n,s){t.box(e[0]-i,n,e[2]-i,e[0]+i,s,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),n=i<420;if(this.fermo.visible!==n&&(this.fermo.visible=this.led.visible=this.schermi.visible=n),!n)return!1;let s=this.w.festa.value,r=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(s.z+=(.015+.075*r*r-s.z)*.05,this.ola!==null){let a=(e-this.ola)/7e3;a>2?(this.ola=null,s.y=0):(s.x=a%1,s.y=.62*Math.min(1,a*6,(2-a)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}schermo(t){let e=this.tela.image,i=e.getContext("2d"),n=384,s=224,r=t.corto,a=r?t.t-t.tGiro:t.t,l=(f,d,p,m,g,x,_="left",y=700)=>{i.font=Dt(y,m),i.fillStyle=x,i.textAlign=_,i.textBaseline="middle",i.fillText(g,f,d,p)};i.fillStyle="#07131f",i.fillRect(0,0,n,s),i.fillStyle="#0b57a4",i.fillRect(0,0,n,52),l(16,28,230,40,this.N||"PALMRIDE","#ffffff"),r&&l(n-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right"),l(n/2,104,n-30,96,fc(a),"#ffffff","center");let o=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,h=[[vr(t.bike.v*3.6,1),"km/h"],t.kind?[vr(t.watts),"W"]:null,o!==null?[vr(o),"rpm"]:null,t.tBest?[fc(t.tBest),"migliore"]:t.hr?[vr(t.hr),"bpm"]:null].filter(Boolean),u=n/h.length;h.forEach(([f,d],p)=>{l(u*(p+.5),172,u-8,44,f,p===1?"#ffd21a":"#dfe7ee","center"),l(u*(p+.5),205,u-8,22,d,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){for(let t of[this.fermo,this.led,this.schermi])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},pc=(c,t,e)=>{let i=new Set;return t.zone.filter(n=>uo[n.key]&&!i.has(n.key)&&i.add(n.key)).map(n=>new Zn(c,t,n,e))};var $n=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(n,s,r)=>{let a=new n(this.cap*r);return a.set(s),a};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,n,s,r,a,l=0,o=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=n*127,this.N[d+1]=s*127,this.N[d+2]=r*127,this.C[d]=a[0],this.C[d+1]=a[1],this.C[d+2]=a[2],this.C[d+3]=l,this.U[p]=o,this.U[p+1]=h,u}t(t,e,i){let n=this.ni;this.I[n]=t,this.I[n+1]=e,this.I[n+2]=i,this.ni=n+3}quad(t,e,i,n,s,r,a=0,l=null){this.room(4,6);let o=this.nv,h=l||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],s[0],s[1],s[2],r,a,h[0],h[1]),this.v(e[0],e[1],e[2],s[0],s[1],s[2],r,a,h[2],h[3]),this.v(i[0],i[1],i[2],s[0],s[1],s[2],r,a,h[4],h[5]),this.v(n[0],n[1],n[2],s[0],s[1],s[2],r,a,h[6],h[7]),this.t(o,o+1,o+2),this.t(o,o+2,o+3)}tri(t,e,i,n,s=0,r=!0,a=null){this.room(3,3);let l=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),o=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(l,o,h)||1;l/=u,o/=u,h/=u,(a?l*(t[0]-a[0])+o*(t[1]-a[1])+h*(t[2]-a[2])<0:r&&o<0)&&(l=-l,o=-o,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],l,o,h,n,s),this.v(e[0],e[1],e[2],l,o,h,n,s),this.v(i[0],i[1],i[2],l,o,h,n,s),this.t(d,d+1,d+2)}box(t,e,i,n,s,r,a,l,o,h=o){let u=-s,f=n,d=(m,g,x)=>[t+n*m*a+u*g*r,e+x*l,i+s*m*a+f*g*r],p=(m,g,x)=>this.quad(d(m[0],m[1],0),d(g[0],g[1],0),d(g[0],g[1],1),d(m[0],m[1],1),x,o);p([1,1],[1,-1],[n,0,s]),p([-1,-1],[-1,1],[-n,0,-s]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},Ld=21;function Ut(c){let t=[],e=[];for(let[i,n]of c){let s=t.length;t.push(...i);for(let r of n)e.push(s+r[0],s+r[1],s+r[2])}return{V:t,I:e}}var de=(()=>{let c=(1+Math.sqrt(5))/2,t=Math.hypot(1,c);return{v:[[-1,c,0],[1,c,0],[-1,-c,0],[1,-c,0],[0,-1,c],[0,1,c],[0,-1,-c],[0,1,-c],[c,0,-1],[c,0,1],[-c,0,-1],[-c,0,1]].map(n=>n.map(s=>s/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),mc=(()=>{let c=de.v.map(n=>[...n]),t=new Map,e=[],i=(n,s)=>{let r=n<s?n*99+s:s*99+n,a=t.get(r);if(a===void 0){let l=[0,1,2].map(h=>(c[n][h]+c[s][h])/2),o=Math.hypot(...l);a=c.length,c.push(l.map(h=>h/o)),t.set(r,a)}return a};for(let[n,s,r]of de.f){let a=i(n,s),l=i(s,r),o=i(r,n);e.push([n,a,o],[a,s,l],[o,l,r],[a,l,o])}return{v:c,f:e}})(),Di={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function Ft(c,t,e,i,n,s,r,a=0,l=1){return[c.v.map((h,u)=>{let f=1+a*Math.sin(u*12.9898+l*78.233);return[t+h[0]*n*f,e+h[1]*s*f,i+h[2]*r*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),c===Di?0:2]}),c.f]}function dn(c,t,e,i,n=1){let s=[],r=[];for(let a=0;a<i;a++){let l=a/i*2*Math.PI;s.push([Math.cos(l)*e,c,Math.sin(l)*e,Math.cos(l)*.85,.5,Math.sin(l)*.85,.66*n,2])}s.push([0,t,0,0,1,0,1.12*n,2]);for(let a=0;a<i;a++)r.push([a,i,(a+1)%i]);return[s,r]}function di(c,t,e){let i=[],n=[];for(let s=0;s<2;s++)for(let r=0;r<e;r++){let a=r/e*2*Math.PI;i.push([Math.cos(a)*t,s?c:-.04,Math.sin(a)*t,Math.cos(a),0,Math.sin(a),s?.8:1,1])}for(let s=0;s<e;s++){let r=(s+1)%e;n.push([s,s+e,r],[r,s+e,r+e])}return[i,n]}function gc(){let c=[],t=[];for(let s=0;s<=4;s++)for(let r=0;r<5;r++){let a=r/5*2*Math.PI,l=s/4*.82,o=.028-.01*s/4,h=.05*(s/4)**2;c.push([h+Math.cos(a)*o,l-(s?0:.03),Math.sin(a)*o,Math.cos(a),0,Math.sin(a),s%2?.9:1.05,1])}for(let s=0;s<4;s++)for(let r=0;r<5;r++){let a=s*5+r,l=s*5+(r+1)%5;t.push([a,a+5,l],[l,a+5,l+5])}let n=11;for(let s=0;s<n;s++){let r=s/n*2*Math.PI+.2,a=Math.cos(r),l=Math.sin(r),o=s%2?.1:.17,h=c.length,u=.045;[[0,.82,.3],[.16,.82+o,1],[.3,.82+o*.55,.85],[.41,.82-.1+o*.3,.06]].forEach(([f,d,p])=>{for(let m of[-1,1])c.push([.05+a*f-l*u*p*m,d-.012,l*f+a*u*p*m,.3*a,.95,.3*l,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[c,t]}var xc={latifoglia:[Ut([di(.44,.021,5),Ft(mc,0,.62,0,.3,.26,.3,.11,1),Ft(de,.14,.77,.08,.2,.19,.2,.1,2),Ft(de,-.15,.74,-.07,.19,.17,.19,.1,5)]),Ut([di(.42,.025,3),Ft(de,0,.66,0,.31,.34,.31,.12,3)]),Ut([Ft(Di,0,.56,0,.33,.44,.33)])],conifera:[Ut([di(.2,.028,4),dn(.12,.6,.215,7,.92),dn(.36,.82,.165,7),dn(.6,1,.115,6,1.06)]),Ut([di(.18,.03,3),dn(.12,.72,.21,6,.95),dn(.48,1,.14,5,1.05)]),Ut([dn(.04,1,.2,5)])],cipresso:[Ut([di(.1,.02,4),Ft(de,0,.54,0,.088,.46,.088,.05,4)]),Ut([Ft(de,0,.52,0,.088,.48,.088)]),Ut([Ft(Di,0,.5,0,.1,.5,.1)])],pino:[Ut([di(.72,.024,5),Ft(de,0,.84,0,.34,.13,.34,.12,5),Ft(de,.06,.92,-.05,.2,.09,.2,.1,6)]),Ut([di(.72,.028,3),Ft(de,0,.86,0,.34,.14,.34,.1,5)]),Ut([Ft(Di,0,.84,0,.36,.18,.36)])],cespuglio:[Ut([Ft(de,0,.35,0,.55,.55,.55,.14,7)]),Ut([Ft(Di,0,.35,0,.6,.6,.6)]),Ut([Ft(Di,0,.35,0,.6,.6,.6)])],viale:[Ut([di(.42,.016,5),Ft(mc,0,.665,0,.215,.285,.215,.13,3),Ft(de,.09,.8,.06,.15,.165,.15,.12,2),Ft(de,-.1,.6,-.08,.14,.135,.14,.12,6)])],palma:[Ut([gc()]),Ut([gc()]),Ut([Ft(Di,0,.86,0,.3,.12,.3)])]};function _c(c,t,e,i,n,s,r,a,l,o){let h=t.V.length,u=Math.cos(a),f=Math.sin(a),d=c.nv,p=s*r,m=[0,0,0];c.room(h,t.I.length);for(let g=0;g<h;g++){let x=t.V[g],_=x[7]===2,y=_?x[6]*1.27:x[6],S=x[7]===1?o:l;m[0]=Math.min(255,S[0]*y),m[1]=Math.min(255,S[1]*y),m[2]=Math.min(255,S[2]*y),c.v(e+(x[0]*u-x[2]*f)*p,i+x[1]*s,n+(x[0]*f+x[2]*u)*p,x[3]*u-x[5]*f,x[4],x[3]*f+x[5]*u,m,_?Ld:0)}for(let g=0;g<t.I.length;g+=3)c.t(d+t.I[g],d+t.I[g+1],d+t.I[g+2])}var vc=[214,44,40],yc=[246,247,248],Dd=[214,219,224],Se=[1,1,1],pn=c=>{let t=Math.sin(c*127.1+4.7)*43758.5453;return t-Math.floor(t)};var to=c=>{let t=Math.hypot(...c)||1;return c.map(e=>e/t)},Nd=16,Ud=8;function kt(c,t,e,i,n,s,r,a=0,l=null,o=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=n[0]-e[0],p=n[1]-e[1],m=n[2]-e[2],g=to([u*m-f*p,f*d-h*m,h*p-u*d]);g[0]*s[0]+g[1]*s[1]+g[2]*s[2]>=0?c.quad(t,e,i,n,o||g,r,a,l):c.quad(n,i,e,t,o||g.map(x=>-x),r,a,l&&[l[6],l[7],l[4],l[5],l[2],l[3],l[0],l[1]])}var eo=40,Kt={nome:c=>[0,c*eo,512,eo],metri:c=>[520+c*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:c=>[520+c%2*250,250+Math.floor(c/2)*80,246,77],ponte:c=>[0,648+c*74,1024,72],arco:[0,946,1024,76]},mn=([c,t,e,i],n=1.2)=>[(c+n)/1024,1-(t+i-n)/1024,(c+e-n)/1024,1-(t+n)/1024],Fd=c=>ne(1024,1024,t=>{let e=(a,l,o,h,u,f,d="center")=>{t.font=Dt(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(a).width);t.save(),t.translate(l,o+u*.05),t.scale(p,1),t.fillText(a,0,0),t.restore()};c.curve.forEach(([,a],l)=>{let[o,h,u,f]=Kt.nome(l);t.fillStyle="#ffffff",t.fillRect(o,h,u,f),t.fillStyle="#c8202a",t.fillRect(o,h,62,f),e(String(l+1),o+31,h+f/2,50,36,"#fff"),e(a.toUpperCase(),o+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((a,l)=>{let[o,h,u,f]=Kt.metri(l);t.fillStyle="#fff",t.fillRect(o,h,u,f),t.fillStyle="#17181b",t.fillRect(o+6,h+6,u-12,f-12),e(a,o+u/2,h+f/2,u-22,96,"#fff")});{let[a,l,o,h]=Kt.rosso;t.fillStyle="#d2222a",t.fillRect(a,l,o,h/2),t.fillStyle="#fff",t.fillRect(a,l+h/2,o,h/2)}{let[a,l,o,h]=Kt.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(a+u*o/8,l+f*h/6,o/8+1,h/6+1)}for(let a=0;a<4;a++)cn(t,a,...Kt.pannello(a)),cn(t,a,...Kt.ponte(a));let[i,n,s,r]=Kt.arco;t.fillStyle="#c8202a",t.fillRect(i,n,s,r);for(let a=0;a<6;a++)for(let l=0;l<4;l++)for(let o of[0,1])t.fillStyle=(a+l)%2?"#111":"#fff",t.fillRect(o?s-114+a*19:a*19,n+l*19,19,19);e(`GRAN PREMIO DI ${c.nome.toUpperCase()}`,s/2,n+r/2,s-280,66,"#fff")},8),yr=class{constructor(t,e,i){let n=this.C=ns[e.circuito],s=e.length,r=Math.round(s/280);this.w=t,this.route=e,this.N=Yn(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=Fd(n),t.renderer.initTexture(this.tex);let a=this.zone(e);for(let l=0;l<r;l++)this.tratti.push(this.tratto(l*s/r,(l+1)*s/r,a));this.semaforo(),this.schermone()}zone(t){let e=[],i=.011764705882352941;for(let n=0;n<t.n-1;n++){let s=Math.abs(t.K[n])>i?Math.sign(t.K[n]):0,r=e[e.length-1];s&&(r&&r[2]===s&&n*t.ds-r[1]<7?r[1]=n*t.ds:e.push([n*t.ds,n*t.ds,s]))}return e.filter(n=>n[1]-n[0]>5)}tratto(t,e,i){let n=this.route,s=n.length,r=vt(n,(t+e)/2),a=new $n(6e3),l=new $n(3e3),o=new Nt,h=new Nt,u=this.C,f={},d=(R,M,D)=>(vt(n,R,f),[f.x-f.tz*M-r.x,f.y+D-r.y,f.z+f.tx*M-r.z]),p=R=>vt(n,R,f).width/2,m=(R,M)=>(vt(n,R,f),[-f.tz*M,0,f.tx*M]),g=R=>R>=t-1e-6&&R<e-1e-6,x=(R,M)=>u.tribune.some(D=>D[2]===M&&R>D[0]-2&&R<D[1]+2),_=3,y=Math.max(1,Math.round((e-t)/_)),S=(e-t)/y;for(let R=0;R<y;R++){let M=t+R*S,D=M+S,N=p(M)+.55,U=p(D)+.55,A=i.find(C=>M>C[0]-14&&M<C[1]+10),L=A?Math.floor(M/_)%2?vc:yc:Dd;for(let C of[-1,1]){let F=d(M,C*N,0),k=d(D,C*U,0),O=d(D,C*U,1.02),G=d(M,C*N,1.02),X=m(M,-C);kt(a,F,k,O,G,X,L,Nd,[0,0,1,0,1,1,0,1]),x(M,C)||kt(a,F,k,O,G,X.map(nt=>-nt),[128,134,139])}let P=Math.floor(M/60),E=M-P*60;if(E>=20&&E<35&&!A){let C=P%2?1:-1,F=.49,k=mn(Kt.pannello(P%4)),O=[d(M+.04,C*(N-.55+F),.05),d(D-.04,C*(U-.55+F),.05),d(D-.04,C*(U-.55+F),.98),d(M+.04,C*(N-.55+F),.98)],G=m(M,-C);C<0?o.quad(...O,G,Se,1,k):o.quad(O[1],O[0],O[3],O[2],G,Se,1,k)}}for(let[R,M,D]of i)for(let[N,U,A]of[[R-4,M+4,D],[M-3,M+15,-D]])for(let L=Math.ceil(N/1.2)*1.2;L<U;L+=1.2){let P=(L%s+s)%s;if(!g(P))continue;let E=p(P),C=p(P+1.2),F=Math.round(L/1.2)%2?vc:yc;kt(a,d(P,A*(E-.42),.022),d(P+1.2,A*(C-.42),.022),d(P+1.2,A*(C+.45),.075),d(P,A*(E+.45),.075),[0,1,0],F)}let w=(R,M,D,N)=>{let U=(R%s+s)%s;g(U)&&h.quad(d(U,D,.012),d(U,N,.012),d(U+M-R,N,.012),d(U+M-R,D,.012),[0,1,0],[.96,.96,.95])};{let R=p(0)-.25;w(-.3,.3,-R,R);for(let M=1;M<=20;M++){let D=-8*M,N=(M%2?1:-1)*2.35;w(D,D+.16,N-1.25,N+1.25);for(let U of[-1.25,1.13])w(D-1.1,D,N+U,N+U+.12)}}this.C.curve.forEach(([R],M)=>{let D=i.find(L=>R>L[0]-25&&R<L[1]+25),N=D?-D[2]:1,U=R-26,A=(L,P,E,C,F,k)=>{let O=vt(n,L),G=[-O.tx,0,-O.tz],X=-O.tz*N,nt=O.tx*N,st=O.width/2+1.15+C/2,ct=[O.x+X*st-r.x,O.y-r.y,O.z+nt*st-r.z],tt=[-O.tz,0,O.tx],q=(et,xt,bt=0)=>[ct[0]+tt[0]*et+G[0]*bt,ct[1]+xt,ct[2]+tt[2]*et+G[2]*bt];o.quad(q(-C/2,P,.02),q(C/2,P,.02),q(C/2,E,.02),q(-C/2,E,.02),G,Se,1,mn(F)),o.quad(q(C/2,P),q(-C/2,P),q(-C/2,E),q(C/2,E),G.map(et=>-et),[.4,.42,.45]);for(let et of[-C*.38,C*.38])o.quad(q(et-.03,-.3,.01),q(et+.03,-.3,.01),q(et+.03,k,.01),q(et-.03,k,.01),G,[.55,.57,.6])};if(g(U)&&!x(U,N)&&A(U,1.35,1.35+2.7*eo/512*1.6,2.7,Kt.nome(M),1.4),[0,4,9,10,13].includes(M))for(let[L,P]of[[0,100],[1,50]]){let E=R-P;g(E)&&!x(E,N)&&A(E,1.15,1.95,.8,Kt.metri(L),1.2)}});for(let[R,M]of[610,2010,2300].entries())g(M)&&this.ponte(o,M,r,mn(Kt.ponte(R===1?0:R+1)));for(let R of u.tribune)this.tribuna(a,l,o,R,t,e,d,m,p);if(u.barche.forEach(([R,M,D,N],U)=>{for(let A=R,L=0;A<M;L++){let P=pn(U*31+L),E=24+22*P,C=5.6+E*.075;g(A)&&this.barca(a,d(A,D*(p(A)+N),0),m(A,D),E,C/2,L+U*9,-vt(n,A).y-.15),A+=C+1.6+2*pn(L+50)}}),u.palme){for(let[R,M,D,N]of[[8,196,-1,14],[3104,3292,-1,14],[862,936,1,12],[2210,2390,1,18]])for(let U=R,A=0;U<M;U+=N,A++)if(g(U)){let L=d(U,D*(p(U)+2.1),0);_c(a,xc.palma[0],L[0],L[1]-.1,L[2],8.5+3*pn(A+R),1,pn(A*3)*6,[92,136,60],[128,106,82])}}let I=new qe;I.position.set(r.x,r.y,r.z);let T=(R,M,D)=>{let N=R.done();if(!N)return;let U=new Lt;U.setAttribute("position",new K(N.P,3)),U.setAttribute("normal",new K(N.N,4,!0)),U.setAttribute("aCol",new K(N.C,4,!0)),U.setAttribute("aUv",new K(N.U,2)),U.setIndex(new K(N.I,1));let A=new qt(U,M);A.renderOrder=D,I.add(A)};T(a,this.w.matObj,2),T(l,this.w.matFolla,1),o.p.length&&I.add(o.mesh(this.w.light,this.tex,{lit:.62,side:wi})),h.p.length&&I.add(h.mesh(this.w.light,this.tex,{decal:!0,side:ie})),this.w.scene.add(I),I.updateMatrixWorld(!0);for(let R of[I,...I.children])R.matrixAutoUpdate=!1;return I}ponte(t,e,i,n){let s=vt(this.route,e),r=s.width/2+1.1,a=[-s.tz,0,s.tx],l=[-s.tx,0,-s.tz],o=(u,f,d=0)=>[s.x-i.x+a[0]*u+l[0]*d,s.y-i.y+f,s.z-i.z+a[2]*u+l[2]*d],h=[.3,.32,.35];t.quad(o(-r,5,.22),o(r,5,.22),o(r,6.35,.22),o(-r,6.35,.22),l,Se,1,n),t.quad(o(r,5,-.22),o(-r,5,-.22),o(-r,6.35,-.22),o(r,6.35,-.22),l.map(u=>-u),Se,1,n),t.quad(o(-r,5,-.22),o(r,5,-.22),o(r,5,.22),o(-r,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=o(u*r,0);for(let[d,p,m,g,x]of[[[-.16,.16],[.16,.16],0,0,l],[[.16,-.16],[-.16,-.16],0,0,l.map(_=>-_)],[[.16,.16],[.16,-.16],0,0,a],[[-.16,-.16],[-.16,.16],0,0,a.map(_=>-_)]]){let _=(y,S)=>o(u*r+y[0],S,y[1]);t.quad(_(d,-.4),_(p,-.4),_(p,6.35),_(d,6.35),x,h)}}}tribuna(t,e,i,[n,s,r,a,l],o,h,u,f,d){let p=Math.max(1,Math.round((s-n)/6)),m=(s-n)/p,g=2,x=.44,_=.84,y=(w,I)=>r*(d(w)+a+I*_),S=w=>g+w*x;for(let w=0;w<p;w++){let I=n+w*m,T=I+m;if(I<o||I>=h)continue;let R=f(I,-r),M=R.map(A=>-A),D=to([R[0]*x,_,R[2]*x]),N=Math.floor(w/2)%2?[255,255,255]:[236,84,78],U=(A,L,P,E)=>[u(I,y(I,A),L),u(T,y(T,A),L),u(T,y(T,P),E),u(I,y(I,P),E)];kt(t,...U(0,S(0),l,S(l)),[0,1,0],N,Ud,[0,0,m/8,0,m/8,l/8,0,l/8],D),kt(t,...U(l,-.6,l,S(l)+1.1),M,[70,92,128]),kt(t,...U(l,S(l),l,S(l)+1.1),R,[226,230,234]),kt(t,...U(0,-.6,0,g),R,[226,230,234]);for(let[A,L]of[[w===0,I],[w===p-1,T]])if(A){let P=u(L,y(L,0),-.6),E=u(L,y(L,l),-.6),C=u(L,y(L,l),S(l)+1.1),F=u(L,y(L,0),g),k=u(L+(L===I?-1:1),0,0),O=u(L,0,0);kt(t,P,E,C,F,[k[0]-O[0],0,k[2]-O[2]],[206,212,218])}{let A=mn(Kt.pannello(Math.floor(w/3)%4));for(let L of[0,1]){let P=I+m*L/2+.03,E=I+m*(L+1)/2-.03,C=[u(P,y(P,0)-r*.05,1.04),u(E,y(E,0)-r*.05,1.04),u(E,y(E,0)-r*.05,1.96),u(P,y(P,0)-r*.05,1.96)];r<0?i.quad(...C,R,Se,1,A):i.quad(C[1],C[0],C[3],C[2],R,Se,1,A)}}for(let A=0;A<l;A++){let L=S(A+.4),P=[u(I,y(I,A+.4),L-.03),u(T,y(T,A+.4),L-.03),u(T,y(T,A+.4),L+1.22),u(I,y(I,A+.4),L+1.22)],E=pn(w*7+A*13+n),C=Math.floor(E*20)/20,F=C+m/10,k=Math.floor(pn(w*3+A*5+n)*8),O=k/8+.002,G=(k+1)/8-.002,X=255*(1-.14*A/l)*(.9+.1*E);kt(e,...P,R,[X,X,X],Math.round(254*((n+w*m)/this.route.length)),[C,G,F,G,F,O,C,O],to([R[0],.55,R[2]]))}if(w%2===0){let A=u(I,y(I,l),0),L=S(l)+1.1,P=mn(w%4?Kt.scacchi:Kt.rosso),E=f(I,1),C=[-E[2],0,E[0]],F=(k,O)=>[A[0]+C[0]*k,A[1]+O,A[2]+C[2]*k];i.box(A[0]-.03,A[1]+L-.4,A[2]-.03,A[0]+.03,A[1]+L+2.6,A[2]+.03,[.7,.72,.75]);for(let k=0;k<4;k++){let O=k/4,G=(k+1)/4,X=st=>P[0]+(P[2]-P[0])*st,nt=6.1+.2*k;i.quad(F(O*1.7,L+1.3),F(G*1.7,L+1.3),F(G*1.7,L+2.55),F(O*1.7,L+2.55),E,Se,nt,[X(O),P[1],X(G),P[3]]),i.quad(F(G*1.7,L+1.3),F(O*1.7,L+1.3),F(O*1.7,L+2.55),F(G*1.7,L+2.55),E.map(st=>-st),Se,nt,[X(G),P[1],X(O),P[3]])}}}}barca(t,e,i,n,s,r,a){let l=[-i[2],0,i[0]],o=(g,x,_)=>[e[0]+i[0]*g*n+l[0]*x*s,e[1]+a+_,e[2]+i[2]*g*n+l[2]*x*s],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][r%5],f=[252,252,252],d=[74,98,122];for(let g=0;g+1<h.length;g++){let[x,_,y]=h[g],[S,w,I]=h[g+1];for(let T of[-1,1])kt(t,o(x,T*_*.86,-.3),o(S,T*w*.86,-.3),o(S,T*w,I),o(x,T*_,y),l.map(R=>R*T),u);kt(t,o(x,-_,y),o(S,-w,I),o(S,w,I),o(x,_,y),[0,1,0],[214,190,156])}kt(t,o(0,-.8,-.3),o(0,.8,-.3),o(0,.94,1.7),o(0,-.94,1.7),i.map(g=>-g),u);let p=1.9,m=n>34?3:2;for(let g=0;g<m;g++){let x=.14+g*.07,_=.68-g*.13,y=.82-g*.15,S=g===2?1.7:2.25,w=.05,I=(T,R,M,D,N=0)=>{for(let U of[-1,1])kt(t,o(x-N,U*M,T),o(_+N,U*M,T),o(_-w+N,U*M,R),o(x-N,U*M,R),l.map(A=>A*U),D);kt(t,o(_+N,-M,T),o(_+N,M,T),o(_-w+N,M,R),o(_-w+N,-M,R),i,D)};I(p,p+S,y,f),I(p+S*.42,p+S*.76,y+.012,d,.002),kt(t,o(x,-y,p),o(x,y,p),o(x,y,p+S),o(x,-y,p+S),i.map(T=>-T),f),kt(t,o(x-.002,-y*.8,p+.1),o(x-.002,y*.8,p+.1),o(x-.002,y*.8,p+S*.8),o(x-.002,-y*.8,p+S*.8),i.map(T=>-T),d),kt(t,o(x-.05,-y-.06,p+S),o(_,-y-.06,p+S),o(_,y+.06,p+S),o(x-.05,y+.06,p+S),[0,1,0],f),p+=S}for(let g of[-1,1])t.box(...o(.34,g*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...o(.34,0,p+1.3),i[0],i[2],s*.36,.36,.16,[236,239,242]),t.box(...o(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...o(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=vt(t,e),n=i.width/2+1.2,s=new Nt,r=[.16,.17,.2],a=mn(Kt.arco),l=new Nt;for(let o of[-1,1])s.box(o*n-.22,-.8,-.22,o*n+.22,6.9,.22,r);s.box(-n-.22,5.6,-.3,n+.22,6.95,.3,r),s.quad([-n,5.68,.31],[n,5.68,.31],[n,6.87,.31],[-n,6.87,.31],[0,0,1],Se,1,a),s.quad([n,5.68,-.31],[-n,5.68,-.31],[-n,6.87,-.31],[n,6.87,-.31],[0,0,-1],Se,1,a);for(let o=0;o<5;o++){let h=(o-2)*.95;s.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[s,[.26,.05,.05],.168],[l,[1,.12,.08],.176]]){let g=(x,_)=>[h+Math.cos(x/10*2*Math.PI)*_,u+Math.sin(x/10*2*Math.PI)*_,p];for(let x=0;x<10;x+=2)f.quad([h,u,p],g(x,.22),g(x+1,.22),g(x+2,.22),[0,0,1],d)}}this.portale=Re(s.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=Re(l.mesh(this.w.light,this.tex,{lit:0}),i);for(let o of[this.portale,this.luci])this.w.scene.add(o),o.updateMatrixWorld(!0),o.matrixAutoUpdate=!1}schermone(){let t=this.route,e=vt(t,168),i=new Nt,n=4.2,s=n*1.17,r=3.4;this.tela=ne(384,224,()=>{},4),i.quad([-n,r,.02],[n,r,.02],[n,r+s,.02],[-n,r+s,.02],[0,0,1],Se,1),i.box(-n-.25,r-.25,-.6,n+.25,r+s+.25,0,[.14,.15,.17]);for(let l of[-2.6,2.6])i.box(l-.14,-.6,-.45,l+.14,r,-.17,[.5,.52,.55]);let a=this.video=Re(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+7.2);a.rotation.y-=.16,this.w.scene.add(a),a.updateMatrixWorld(!0),a.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,n=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*n*n-i.z)*.05,this.ola!==null){let r=(e-this.ola)/7e3;r>1?(this.ola=null,i.y=0):(i.x=r%1,i.y=.62*Math.min(1,r*6,(1-r)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let s=t.p;if(e-this.quando>990){this.quando=e;for(let r of this.tratti)r.visible=Math.hypot(r.position.x-s.x,r.position.z-s.z)<560;Math.hypot(this.video.position.x-s.x,this.video.position.z-s.z)<320&&Zn.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video])this.w.scene.remove(e),t(e);this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var Mc=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],Sc=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],bc=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function Bd(c){let t=new qe,e={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"};for(let i of[new Ue(c.shared,e),new Ue(c.shared,e,{ghost:!0})])t.add(i.group);return t.add(...Hl(c.light)),t}var Ec=c=>!!c.closed&&(c.length<2500||!!c.circuito),io=class{constructor(t){Object.assign(this,t),this.look=fr(this.look,this.athlete);let e=this.athlete;this.bike=new Cr({kg:e.kg,cda:Rr(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=Ec(this.route),this.state="carico",this.manual=null,this.hrp=new So,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=mo(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?go(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&_o(this.plan),this.rec=new vo({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.ghost?.giro||0,this.measured=0,this.camPos=new b,this.camLook=new b}locate(t,e){let i=this.route.length,n,s=1;if(this.route.closed)n=(t%i+i)%i;else{let r=(t%(2*i)+2*i)%(2*i);r<=i?n=r:(n=2*i-r,s=-1)}return vt(this.route,n,e),e.s=n,e.dir=s,s<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,n=this.route.length,s=i.s+i.dir*t;if(this.route.closed)vt(this.route,s,e);else{let r=Math.max(0,Math.min(n,s));vt(this.route,r,e);let a=s-r;e.x+=e.tx*a,e.z+=e.tz*a}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new Ue(e.shared,this.look),i.add(this.me.group),this.others=[];let n=this.route.length;for(let o=0;o<(this.opts.compagni|0);o++)this.others.push(this.mate(o,Math.min(n*.4,14+o*30+Math.random()*18)*(this.route.closed&&o%3===2?-.5:1)));this.ghost&&this.insegui(this.ghost),this.props=[];let s=o=>(i.add(o),this.props.push(o),o);this.route.circuito||s(Xa(e.light,this.route,Math.min(14,n*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||s(Xa(e.light,this.route,n-3,"ARRIVO",this.route.name)),this.opts.tifo!==!1&&this.tifa(!0),this.arene=pc(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(new yr(e,this.route,this.athlete.nome)),this.locate(0,this.p={});let r=this.p,a=performance.now(),l=0;for(;;){e.stream(r.x,r.z,r.tx,r.tz),e.integrate(4);let o=[...e.cells.keys()].length;l=Math.max(l,o+(e.missing||0));let h=o>=Math.min(l,26)&&e.far;if(t?.(Math.min(1,o/Math.min(l||1,26)*.92+(e.far?.08:0))),h||performance.now()-a>45e3&&o>6)break;if(performance.now()-a>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}for(let o of this.route.zone)e.names.push({name:o.name,from:o.a+4,to:o.b-4});if(this.route.circuito){let o=this.route.ds;for(let[h,u]of ns[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/o),to:Math.round((h+f*.7)/o),curva:!0})}}e.names.sort((o,h)=>o.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}insegui(t){this.ghost=t,this.gh||(this.gh=new Ue(this.world.shared,this.look,{ghost:!0}),this.world.scene.add(this.gh.group));let e=this.gh.sub;e&&(this.gh.group.remove(e),e.material.map.dispose(),e.material.dispose()),this.gh.sub=t.giro?qn("Migliore",ho(t.giro)):qn("Tu",t.label),this.gh.group.add(this.gh.sub),this.ghS=null}mate(t,e){let i=58+Math.random()*24,n=Sc[t%Sc.length],s=Mc[(t*5+Math.floor(Math.random()*3))%Mc.length],r=this.athlete.ftp/this.athlete.kg,a=Math.max(1.3,r*(.55+.38*Math.random())),l=()=>Math.random(),o={pelle:bc[Math.floor(l()*bc.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(l()*4)],maglia:n[0],maglia2:n[1],motivo:n[2],pantaloni:"#15171a",casco:l()<.5?"#f2f2f0":n[0],scarpe:"#f4f4f2",calze:l()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(l()*5)],cerchi:"#26282c",corporatura:l()*.7,altezza:l(),numero:String(11+t*7),nome:s.toUpperCase()},h=new Ue(this.world.shared,o),u=qn(s,`${a.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new Cr({kg:i,cda:Rr(168,i)});return f.v=0,{r:h,b:f,S:e,name:s,wkg:a,base:a,lane:1+t%3*.45,lat:1.2,cad:82+l()*12,label:u,k:l()*9}}effort(t){let e=this.sensors,i=performance.now(),n=e.read("hr"),s=e.read("power"),r=e.read("speed"),a=e.read("cadence");this.hr=n?n.v:null;let l=0;if(n&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,n.v)),this.manual!==null?(l=this.manual,this.kind="manuale"):s?(l=s.v,this.kind="misurata"):r?(l=r.v>.4?(Lr[this.cfg().rullo]||Lr.kurt).f(r.v):0,this.kind="dalla velocit\xE0"):n?(l=this.hrp.value(this.athlete,t,a?a.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=l,this.watts+=(l-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),l===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!n){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*l/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=a?a.v:null;let o=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=a?a.v:o&&this.tc?this.tc:o;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;ln.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let n=this.route,s=this.locate(this.S,this.p),r=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let a=0;for(let f of this.others)a=Math.max(a,Pr(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(a-this.draft)*Math.min(1,e*2);let l=Ir(n,s.s,r.v,s.dir);if(!n.closed){let f=s.dir>0?n.length-s.s:s.s;l=Math.min(l,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let o=r.v;r.step(e,this.watts,{grade:s.grade,rho:Mo(s.y),type:s.type,draft:this.draft,vmax:l}),this.S+=(o+r.v)/2*e,this.gradeNow=s.grade,this.braking=r.v>l+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);let h=r.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,r.v*1.5),{}),d=s.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let m=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(m?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&xo(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,n=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let r=n?n.i:-1;this.plan&&(r!==this.seg?(this.seg=r,this.onEvent("blocco",n)):n&&n.left<=4&&n.left>=2&&n.next&&this.onEvent("conto",n.left-1),this.wt++),this.tc=n?.cad||0,this.richiamo(n),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:n&&n.watts!==null?n.watts*this.bias:NaN,tc:n?.cad??NaN,seg:n?n.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||this.onEvent("arrivo",this.t));let a=this.route.length;if(this.corto&&this.S>=(this.giro+1)*a){let l=this.t-1+((this.giro+1)*a-this.prima)/Math.max(1e-6,this.S-this.prima),o=l-this.tGiro,h=this.tGiro,u=!this.tBest||o<this.tBest,f=!!this.record&&o<this.record,d=this.record||this.tBest;this.giro++,this.tGiro=l;for(let p of this.arene)p.parti();u&&(this.tBest=o),(this.opts.fantasma!==!1&&!this.record||f)&&(this.record=o,this.opts.fantasma!==!1&&this.insegui(yo(this.rec.c,{n:this.giro,t0:h,sec:o,metri:a}))),this.ghS=null,this.onEvent("giro",{n:this.giro,t:o,meglio:u&&this.giro>1,record:f,dal:d?o-d:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),n=t.S-this.S;t.k+=e*.12;let s=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,r=t.base*t.b.kg*Math.max(.05,s),a=Pr(-n-1.6,0),l=Ir(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(r=0,t.b.v=0),t.b.step(e,r,{grade:i.grade,rho:1.18,type:i.type,draft:a,vmax:l}),t.S+=t.b.v*e,Math.abs(n)>420){let p=n>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let o=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let m=p.S-t.S;m>0&&m<5&&Math.abs(p.lat-t.lat)<.8&&(o=p.lat-1.05)}t.lat+=(Math.max(-.4,o)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(n)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,r<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(n)<45&&n>-3,t.r.shadow.visible=Math.abs(n)<60,t.r.lontano(Math.abs(n)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,n=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let s=Math.min(1.35,n-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(s=f.lat-1)}this.lat+=(s-this.lat)*Math.min(1,t*(this.turn?1.5:1));let r=e.x-e.tz*this.lat,a=e.z+e.tx*this.lat,l=e.tx,o=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[l,o]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;if(this.me.pose(t,i.v,this.cad,u),this.me.place(r,e.y,a,l,o,e.grade,this.lean),this.pos={x:r,y:e.y,z:a,tx:l,tz:o},this.gh){let f=this.ghostAt(this.t+this.acc);if(f===null)this.gh.group.visible=!1;else{let d=Math.max(0,(this.ghostAt(this.t+this.acc+2)??f)-f)/2;this.ghS=(this.ghS??f)+(f-(this.ghS??f))*Math.min(1,t*3);let p=this.locate(this.ghS,this.gq||={});this.gh.group.visible=Math.abs(this.ghS-this.S)<300,this.gh.pose(t,d,d>1?84:0),this.gh.place(p.x-p.tz*(this.lat-.95),p.y,p.z+p.tx*(this.lat-.95),p.tx,p.tz,p.grade,0),this.gapGhost=this.S-this.ghS}}}ghostAt(t){let e=this.ghost,i=e.t.length,n=0;if(e.giro)t=Math.max(0,t-this.tGiro),n=Math.floor(t/e.giro),t-=n*e.giro,n=(n+this.giro)*this.route.length;else if(t>=e.t[i-1])return null;let s=0,r=i-1;for(;r-s>1;){let l=s+r>>1;e.t[l]<=t?s=l:r=l}let a=(t-e.t[s])/Math.max(1e-6,e.t[r]-e.t[s]);return n+e.d[s]-e.d[0]+(e.d[r]-e.d[s])*a}camera(t,e=!1){let i=this.p,n=this.world.camera,s=this.lat,r=this.cp||=new b,a=this.cq||=new b,l=this.cA||={},o=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let x=Math.exp(-t*.55);this.orbit.a*=x,this.orbit.h*=x}let f=!!this.turn,d=(x,_,y,S)=>{this.along(x,l),S.set(l.x-l.tz*_,l.y+y,l.z+l.tx*_)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let x=this.orbit.a,_=2+this.orbit.h*5,y=5.4+this.orbit.h*5,S=Math.cos(x),w=Math.sin(x),I=o.tx*S-o.tz*w,T=o.tz*S+o.tx*w;r.set(o.x-I*y,o.y+_,o.z-T*y),a.set(o.x+I*2,o.y+1.1,o.z+T*2),u=8}else this.cam===0?(d(-5.3,s,2.15,r),d(11,s,1.15,a)):this.cam===1?(d(-12,s*.4,6.2,r),d(15,s*.6,.2,a)):this.cam===2?(r.set(o.x-o.tx*.3,o.y+1.43,o.z-o.tz*.3),d(12,s,.55,a),h=68,u=14):this.cam===3?(r.set(o.x-o.tz*3.6+o.tx*.7,o.y+1.5,o.z+o.tx*3.6+o.tz*.7),a.set(o.x+o.tx*.5,o.y+.92,o.z+o.tz*.5),u=12,(i.width||6)<5.4&&r.lerp(a,.18)):(d(4.6,s-.5,1.55,r),a.set(o.x,o.y+1,o.z),u=9);let p=e?1:1-Math.exp(-t*u),m=this.camPos.distanceToSquared(r)>900;if(m?(this.camPos.copy(r),this.camLook.copy(a)):(this.camPos.lerp(r,p),this.camLook.lerp(a,p)),!e&&t&&!m){let x=this.bike.v*t*(1-p);this.camPos.x+=o.tx*x,this.camPos.z+=o.tz*x,this.camLook.x+=o.tx*x,this.camLook.z+=o.tz*x}n.position.copy(this.camPos),n.lookAt(this.camLook);let g=h+Math.min(9,this.bike.v*.45)+(n.aspect<1?14:0);Math.abs(n.fov-g)>.05&&(n.fov+=(g-n.fov)*Math.min(1,t*2+(e?1:0)),n.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.tifo=t?new xr(this.world,this.route,this.athlete.nome):null,t&&this.p&&this.tifo.aggiorna(this.p.s,this.p.dir)}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir);let t=this.route.length,e=this.world.scene,i=this.p.s,n=Math.floor(this.S/40)*this.p.dir;if(n!==this.sceneAt){this.sceneAt=n;for(let s=1;s*1e3<t-80;s++){let r=Math.abs(s*1e3-i),a=this.signs.get(s);if(r<330&&!a){let l=vt(this.route,s*1e3).y,o=Math.max(0,Math.min(t,s*1e3+this.p.dir*1e3)),h=(vt(this.route,o).y-l)/Math.max(1,Math.abs(o-s*1e3)),u=Vl(this.world.light,this.route,s*1e3,this.p.dir>0?s:Math.round(t/1e3-s),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(s,u)}else a&&(r>420||a.dir!==this.p.dir)&&(e.remove(a),Wa(a),this.signs.delete(s))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let n of this.names){if(n.from>t+4*e)break;t>=n.from-6*e&&t<=n.to+10*e&&(this.lastStreet=n)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,this.gh,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),Wa(e));this.tifo?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var Rc={};Fc(Rc,{hide:()=>Gd,init:()=>Vd,render:()=>wc,show:()=>Hd});var zd={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},Tc=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],kd=(c,t)=>[`<rect width="50" height="50" fill="${c}"/>`,`<rect width="50" height="50" fill="${c}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${c}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${c}"/><rect width="50" height="20" fill="${t}"/>`],no,Tt=null,Mr=0,Sr=!1,br=()=>fr(ze.get("look"),ze.get("atleta"));function Vd(c){no=c}function Ac(){let c=ze.get("look"),t=ze.get("atleta"),e=Je("#garage");e.innerHTML="";let i=o=>{ze.patch("look",o),Tt?.r.setLook(br()),Ac()},n=(o,h)=>{let u=ge(`<div class="tinta"><span>${o}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},s=ge(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${is(t.nome)}" aria-label="Nome" autocomplete="off">`);s.onchange=()=>{ze.patch("atleta",{nome:s.value.trim(),anonimo:!s.value.trim()}),i({})},n("Nome",[s]).querySelector("div").append(ge(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let r=ge(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${is(c.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);r.onchange=()=>{let o=r.value.trim();i({nome:o.toUpperCase()===(t.nome||"").toUpperCase()?null:o})},n("Nome sulla maglia",[r]);let a=ge(`<input type="text" maxlength="3" inputmode="numeric" value="${is(c.numero)}" aria-label="Numero" style="width:96px">`);a.onchange=()=>i({numero:a.value.replace(/\D/g,"")}),n("Numero",[a]);let l=ge('<div class="motivi"></div>');kd(c.maglia,c.maglia2).forEach((o,h)=>{let u=ge(`<button type="button" aria-label="${Tc[h]}" title="${Tc[h]}" aria-pressed="${c.motivo===h}"><svg viewBox="0 0 50 50">${o}</svg></button>`);u.onclick=()=>i({motivo:h}),l.append(u)}),n("Disegno maglia",[l]);for(let[o,[h,u,f]]of Object.entries(zd)){let d=ge('<div class="campioni"></div>');for(let p of u){let m=ge(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${c[o]===p}"></button>`);m.onclick=()=>i({[o]:p}),d.append(m)}if(f){let p=ge(`<input type="color" value="${c[o]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[o]:p.value}),d.append(p)}n(h,[d])}for(let[o,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=ge(`<input type="range" min="0" max="1" step="0.05" value="${c[o]}" aria-label="${h}">`);u.oninput=()=>{ze.patch("look",{[o]:+u.value}),Tt?.r.setLook(br())},n(h,[u])}}function Hd(){Ac();let c=no.world();if(Sr=!0,Je("#menu").classList.add("vetro"),Je("#gl").classList.remove("spento"),!Tt){let i=new ai,n=new Ue(c.shared,br());i.add(n.group);let s={uA:{value:new b(.8,.83,.85)},uB:{value:new b(.62,.66,.69)}},r=new qt(new On(40,48).rotateX(-Math.PI/2),new ce({glslVersion:we,uniforms:s,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(r),Tt={s:i,r:n,cam:new Ai(34,1,.1,80),a:.75,h:.32,va:.25};let a=Je("#vetrina"),l=null;a.onpointerdown=o=>{l=[o.clientX,o.clientY],a.setPointerCapture(o.pointerId),Tt.va=0},a.onpointermove=o=>{l&&(Tt.a-=(o.clientX-l[0])*.009,Tt.h=Math.max(.05,Math.min(1.2,Tt.h+(o.clientY-l[1])*.005)),l=[o.clientX,o.clientY])},a.onpointerup=a.onpointercancel=()=>{l=null}}Tt.r.setLook(br()),Tt.light=c.lightName,c.setLight("giorno");let t=performance.now(),e=i=>{if(!Sr||(Mr=requestAnimationFrame(e),i-t<30))return;let n=Math.min(.05,(i-t)/1e3);t=i,wc(c,n)};cancelAnimationFrame(Mr),Mr=requestAnimationFrame(e)}function wc(c,t){let e=c.renderer,i=Je("#vetrina").getBoundingClientRect(),n=innerHeight;Tt.a+=Tt.va*t,Tt.r.pose(t,7,74),Tt.r.place(0,0,0,0,-1,0,0);let s=4.5,r=Tt.cam;r.aspect=i.width/i.height,r.fov=r.aspect<.9?46:34,r.position.set(Math.sin(Tt.a)*s*Math.cos(Tt.h),.85+Math.sin(Tt.h)*s,Math.cos(Tt.a)*s*Math.cos(Tt.h)),r.lookAt(0,.84,0),r.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,n-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(Tt.s,r),e.setViewport(0,0,innerWidth,innerHeight)}function Gd(){Sr&&(Sr=!1,cancelAnimationFrame(Mr),Je("#menu").classList.remove("vetro"),Je("#gl").classList.add("spento"),no.world().setLight(ze.get("corsa").luce))}export{io as Ride,ja as World,Rc as ciclista,Ec as corto,rc as disegniTifo,Bd as provini};
