import{A as Go,B as jr,D as Wo,F as Ms,H as qo,I as On,L as xt,M as Xo,P as Yo,Q as $o,R as Zo,aa as Jo,b as bh,e as Bo,g as zo,ga as Ko,h as ko,ha as Qr,i as Ze,ia as ta,ja as ea,k as Kr,ka as ia,l as Ho,la as jo,ma as na,s as ys,t as oi,v as Te,y as Fn,z as Vo}from"./chunk-WJUN3X4I.js";var Tl=1;var Al=3,Vi=0,Mn=1,Nt=2;var wl=1;var Rl=100;var Cl=204,Il=205;var Ra=0,Ca=1,Ia=2,Qs=3,Pa=4,La=5,Da=6,Na=7,Xa=0,Pl=1,Ll=2;var Ya=1,$a=2,Za=3,Ja=4,Ka=5,ja=6,Qa=7;var to=300;var Dl=302;var Bi=1e3,fi=1001,Ua=1002,qn=1003;var es=1006;var is=1008;var Nl=1009;var Ul=1015;var Mr=1023;var Xn=2300,tr=2301,Js=2302,Fa=2303,Oa=2400,Ba=2401,za=2402;var Gi="",we="srgb",Yn="srgb-linear",ka="linear",Ks="srgb";var js=7680;var ns=7682;var ss=514;var Fl=519;var eo=35044,io=35048;var Ut="300 es",di=2e3,er=2001;function Eh(c){for(let t=c.length-1;t>=0;--t)if(c[t]>=65535)return!0;return!1}var Th={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Th.Float16Array=Float16Array);function Ah(c){return ArrayBuffer.isView(c)&&!(c instanceof DataView)}function Ha(c){return document.createElementNS("http://www.w3.org/1999/xhtml",c)}var Qo={},xn=null;function Va(...c){let t="THREE."+c.shift();xn?xn("log",t,...c):console.log(t,...c)}function Ol(c){let t=c[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=c[1];e&&e.isStackTrace?c[0]+=" "+e.getLocation():c[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return c}function kt(...c){c=Ol(c);let t="THREE."+c.shift();if(xn)xn("warn",t,...c);else{let e=c[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...c)}}function Tt(...c){c=Ol(c);let t="THREE."+c.shift();if(xn)xn("error",t,...c);else{let e=c[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...c)}}function pi(...c){let t=c.join(" ");t in Qo||(Qo[t]=!0,kt(...c))}var wh={[Ra]:Ra,[Ia]:Da,[Pa]:Pa,[Qs]:La,[Ca]:Ca,[Da]:Ia,[Na]:Na,[La]:Qs},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Ga=180/Math.PI;function Wi(){let c=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ie[c&255]+ie[c>>8&255]+ie[c>>16&255]+ie[c>>24&255]+"-"+ie[t&255]+ie[t>>8&255]+"-"+ie[t>>16&15|64]+ie[t>>24&255]+"-"+ie[e&63|128]+ie[e>>8&255]+"-"+ie[e>>16&255]+ie[e>>24&255]+ie[i&255]+ie[i>>8&255]+ie[i>>16&255]+ie[i>>24&255]).toLowerCase()}function pt(c,t,e){return Math.max(t,Math.min(e,c))}function Rh(c,t){return(c%t+t)%t}function ra(c,t,e){return(1-e)*c+e*t}function Sr(c){switch(c.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bl(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=Sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(c/e,-1)}function zl(c,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return c;let e=Sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(c*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pt(this.x,t.x,e.x),this.y=pt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pt(this.x,t,e),this.y=pt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let l=i[n+0],o=i[n+1],h=i[n+2],u=i[n+3],f=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(u!==m||l!==f||o!==d||h!==p){let g=l*f+o*d+h*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);x=Math.sin(x*v)/_,a=Math.sin(a*v)/_,l=l*x+f*a,o=o*x+d*a,h=h*x+p*a,u=u*x+m*a}else{l=l*x+f*a,o=o*x+d*a,h=h*x+p*a,u=u*x+m*a;let v=1/Math.sqrt(l*l+o*o+h*h+u*u);l*=v,o*=v,h*=v,u*=v}}t[e]=l,t[e+1]=o,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){let a=i[n],l=i[n+1],o=i[n+2],h=i[n+3],u=s[r],f=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+h*u+l*d-o*f,t[e+1]=l*p+h*f+o*u-a*d,t[e+2]=o*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-o*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,o=a(i/2),h=a(n/2),u=a(s/2),f=l(i/2),d=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u+f*d*p;break;case"YZX":this._x=f*h*u+o*d*p,this._y=o*d*u+f*h*p,this._z=o*h*p-f*d*u,this._w=o*h*u-f*d*p;break;case"XZY":this._x=f*h*u-o*d*p,this._y=o*d*u-f*h*p,this._z=o*h*p+f*d*u,this._w=o*h*u+f*d*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-o)*d,this._z=(r-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(s+o)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-o)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(r-n)/d,this._x=(s+o)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,l=e._y,o=e._z,h=e._w;return this._x=i*h+r*a+n*o-s*l,this._y=n*h+r*l+s*a-i*o,this._z=s*h+r*o+i*l-n*a,this._w=r*h-i*a-n*l-s*o,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,r=-r,a=-a);let l=1-e;if(a<.9995){let o=Math.acos(a),h=Math.sin(o);l=Math.sin(l*o)/h,e=Math.sin(e*o)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,l=t.w,o=2*(r*n-a*i),h=2*(a*e-s*n),u=2*(s*i-r*e);return this.x=e+l*o+r*u-a*h,this.y=i+l*h+a*o-s*u,this.z=n+l*u+s*h-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pt(this.x,t.x,e.x),this.y=pt(this.y,t.y,e.y),this.z=pt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pt(this.x,t,e),this.y=pt(this.y,t,e),this.z=pt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*r-i*l,this.z=i*a-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new A,tl=new Ge,lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,r,a,l,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,o)}set(t,e,i,n,s,r,a,l,o){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],l=i[6],o=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=n[0],g=n[3],x=n[6],v=n[1],_=n[4],y=n[7],S=n[2],w=n[5],I=n[8];return s[0]=r*m+a*v+l*S,s[3]=r*g+a*_+l*w,s[6]=r*x+a*y+l*I,s[1]=o*m+h*v+u*S,s[4]=o*g+h*_+u*w,s[7]=o*x+h*y+u*I,s[2]=f*m+d*v+p*S,s[5]=f*g+d*_+p*w,s[8]=f*x+d*y+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8];return e*r*h-e*a*o-i*s*h+i*a*l+n*s*o-n*r*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],u=h*r-a*o,f=a*l-h*s,d=o*s-r*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(n*o-h*i)*m,t[2]=(a*i-n*r)*m,t[3]=f*m,t[4]=(h*e-n*l)*m,t[5]=(n*s-a*e)*m,t[6]=d*m,t[7]=(i*l-o*e)*m,t[8]=(r*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){let l=Math.cos(s),o=Math.sin(s);return this.set(i*l,i*o,-i*(l*r+o*a)+r+t,-n*o,n*l,-n*(-o*r+l*a)+a+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oa.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oa=new lt,el=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ch(){let c={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ks&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ks&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?ka:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return c.define({[Yn]:{primaries:t,whitePoint:i,transfer:ka,toXYZ:el,fromXYZ:il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:t,whitePoint:i,transfer:Ks,toXYZ:el,fromXYZ:il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:we}}}),c}var ue=Ch();function ei(c){return c<.04045?c*.0773993808:Math.pow(c*.9478672986+.0521327014,2.4)}function gn(c){return c<.0031308?c*12.92:1.055*Math.pow(c,.41666)-.055}var tn,ir=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tn===void 0&&(tn=Ha("canvas")),tn.width=t.width,tn.height=t.height;let n=tn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=tn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=ei(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ih=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(la(n[r].image)):s.push(la(n[r]))}else s=la(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function la(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap?ir.getDataURL(c):c.data?{data:Array.from(c.data),width:c.width,height:c.height,type:c.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Ph=0,ca=new A,Re=class c extends mi{constructor(t=c.DEFAULT_IMAGE,e=c.DEFAULT_MAPPING,i=fi,n=fi,s=es,r=is,a=Mr,l=Nl,o=c.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Wi(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==to)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=to;Re.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,o=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(o+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(o+1)/2,y=(d+1)/2,S=(x+1)/2,w=(h+f)/4,I=(u+m)/4,U=(p+g)/4;return _>y&&_>S?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=w/i,s=I/i):y>S?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=U/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=I/s,n=U/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((o+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pt(this.x,t.x,e.x),this.y=pt(this.y,t.y,e.y),this.z=pt(this.z,t.z,e.z),this.w=pt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pt(this.x,t,e),this.y=pt(this.y,t,e),this.z=pt(this.z,t,e),this.w=pt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var $n=class extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qn,this.minFilter=qn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wt=class c{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g)}set(t,e,i,n,s,r,a,l,o,h,u,f,d,p,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=s,x[5]=r,x[9]=a,x[13]=l,x[2]=o,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new c().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/en.setFromMatrixColumn(t,0).length(),s=1/en.setFromMatrixColumn(t,1).length(),r=1/en.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=r*h,d=r*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=o,e[1]=d+p*o,e[5]=f-m*o,e[9]=-a*l,e[2]=m-f*o,e[6]=p+d*o,e[10]=r*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=o*h,m=o*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=r*o,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=r*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=o*h,m=o*u;e[0]=f-m*a,e[4]=-r*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*h,e[9]=m-f*a,e[2]=-r*o,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let f=r*h,d=r*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*o-d,e[8]=f*o+m,e[1]=l*u,e[5]=m*o+f,e[9]=d*o-p,e[2]=-o,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let f=r*l,d=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-o*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=r*l,d=r*o,p=a*l,m=a*o;e[0]=l*h,e[4]=-u,e[8]=o*h,e[1]=f*u+m,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lh,t,Dh)}lookAt(t,e,i){let n=this.elements;return me.subVectors(t,e),me.lengthSq()===0&&(me.z=1),me.normalize(),li.crossVectors(i,me),li.lengthSq()===0&&(Math.abs(i.z)===1?me.x+=1e-4:me.z+=1e-4,me.normalize(),li.crossVectors(i,me)),li.normalize(),Ss.crossVectors(me,li),n[0]=li.x,n[4]=Ss.x,n[8]=me.x,n[1]=li.y,n[5]=Ss.y,n[9]=me.y,n[2]=li.z,n[6]=Ss.z,n[10]=me.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],l=i[8],o=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],g=i[10],x=i[14],v=i[3],_=i[7],y=i[11],S=i[15],w=n[0],I=n[4],U=n[8],F=n[12],W=n[1],Y=n[5],C=n[9],E=n[13],T=n[2],R=n[6],M=n[10],B=n[14],P=n[3],k=n[7],H=n[11],L=n[15];return s[0]=r*w+a*W+l*T+o*P,s[4]=r*I+a*Y+l*R+o*k,s[8]=r*U+a*C+l*M+o*H,s[12]=r*F+a*E+l*B+o*L,s[1]=h*w+u*W+f*T+d*P,s[5]=h*I+u*Y+f*R+d*k,s[9]=h*U+u*C+f*M+d*H,s[13]=h*F+u*E+f*B+d*L,s[2]=p*w+m*W+g*T+x*P,s[6]=p*I+m*Y+g*R+x*k,s[10]=p*U+m*C+g*M+x*H,s[14]=p*F+m*E+g*B+x*L,s[3]=v*w+_*W+y*T+S*P,s[7]=v*I+_*Y+y*R+S*k,s[11]=v*U+_*C+y*M+S*H,s[15]=v*F+_*E+y*B+S*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],l=t[9],o=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],x=t[15],v=l*d-o*f,_=a*d-o*u,y=a*f-l*u,S=r*d-o*h,w=r*f-l*h,I=r*u-a*h;return e*(m*v-g*_+x*y)-i*(p*v-g*S+x*w)+n*(p*_-m*S+x*I)-s*(p*y-m*w+g*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],a=t[9],l=t[2],o=t[6],h=t[10];return e*(r*h-a*o)-i*(s*h-a*l)+n*(s*o-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],o=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],v=e*a-i*r,_=e*l-n*r,y=e*o-s*r,S=i*l-n*a,w=i*o-s*a,I=n*o-s*l,U=h*m-u*p,F=h*g-f*p,W=h*x-d*p,Y=u*g-f*m,C=u*x-d*m,E=f*x-d*g,T=v*E-_*C+y*Y+S*W-w*F+I*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=(a*E-l*C+o*Y)*R,t[1]=(n*C-i*E-s*Y)*R,t[2]=(m*I-g*w+x*S)*R,t[3]=(f*w-u*I-d*S)*R,t[4]=(l*W-r*E-o*F)*R,t[5]=(e*E-n*W+s*F)*R,t[6]=(g*y-p*I-x*_)*R,t[7]=(h*I-f*y+d*_)*R,t[8]=(r*C-a*W+o*U)*R,t[9]=(i*W-e*C-s*U)*R,t[10]=(p*w-m*y+x*v)*R,t[11]=(u*y-h*w-d*v)*R,t[12]=(a*F-r*Y-l*U)*R,t[13]=(e*Y-i*F+n*U)*R,t[14]=(m*_-p*S-g*v)*R,t[15]=(h*S-u*_+f*v)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,l=t.z,o=s*r,h=s*a;return this.set(o*r+i,o*a-n*l,o*l+n*a,0,o*a+n*l,h*a+i,h*l-n*r,0,o*l-n*a,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,o=s+s,h=r+r,u=a+a,f=s*o,d=s*h,p=s*u,m=r*h,g=r*u,x=a*u,v=l*o,_=l*h,y=l*u,S=i.x,w=i.y,I=i.z;return n[0]=(1-(m+x))*S,n[1]=(d+y)*S,n[2]=(p-_)*S,n[3]=0,n[4]=(d-y)*w,n[5]=(1-(f+x))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(p+_)*I,n[9]=(g-v)*I,n[10]=(1-(f+m))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=en.set(n[0],n[1],n[2]).length(),a=en.set(n[4],n[5],n[6]).length(),l=en.set(n[8],n[9],n[10]).length();s<0&&(r=-r),De.copy(this);let o=1/r,h=1/a,u=1/l;return De.elements[0]*=o,De.elements[1]*=o,De.elements[2]*=o,De.elements[4]*=h,De.elements[5]*=h,De.elements[6]*=h,De.elements[8]*=u,De.elements[9]*=u,De.elements[10]*=u,e.setFromRotationMatrix(De),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,r,a=di,l=!1){let o=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,m;if(l)p=s/(r-s),m=r*s/(r-s);else if(a===di)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===er)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=di,l=!1){let o=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,m;if(l)p=1/(r-s),m=r/(r-s);else if(a===di)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===er)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},en=new A,De=new Wt,Lh=new A(0,0,0),Dh=new A(1,1,1),li=new A,Ss=new A,me=new A,nl=new Wt,sl=new Ge,gi=class c{constructor(t=0,e=0,i=0,n=c.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],r=n[4],a=n[8],l=n[1],o=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,o)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nh=0,rl=new A,nn=new Ge,Je=new Wt,bs=new A,Bn=new A,Uh=new A,Fh=new Ge,al=new A(1,0,0),ol=new A(0,1,0),ll=new A(0,0,1),cl={type:"added"},Oh={type:"removed"},sn={type:"childadded",child:null},ha={type:"childremoved",child:null},ua=!0,fa=!0,We=class c extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let t=new A,e=new gi,i=new Ge,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=fa,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.multiply(nn),this}rotateOnWorldAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.premultiply(nn),this}rotateX(t){return this.rotateOnAxis(al,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(al,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bs.copy(t):bs.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(Bn,bs,this.up):Je.lookAt(bs,Bn,this.up),this.quaternion.setFromRotationMatrix(Je),n&&(Je.extractRotation(n.matrixWorld),nn.setFromRotationMatrix(Je),this.quaternion.premultiply(nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Tt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),sn.child=t,this.dispatchEvent(sn),sn.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Oh),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),sn.child=t,this.dispatchEvent(sn),sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,Uh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Fh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let o=0,h=l.length;o<h;o++){let u=l[o];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,o=this.material.length;l<o;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),o=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),o.length>0&&(i.textures=o),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){let l=[];for(let o in a){let h=a[o];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa=t}};We.DEFAULT_UP=new A(0,1,0);var Oe=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}};var kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ne={h:0,s:0,l:0},Di={h:0,s:0,l:0};function da(c,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?c+(t-c)*6*e:e<1/2?t:e<2/3?c+(t-c)*6*(2/3-e):c}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=Rh(t,1),e=pt(e,0,1),i=pt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=da(r,s,t+1/3),this.g=da(r,s,t),this.b=da(r,s,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=we){function i(s){s!==void 0&&parseFloat(s)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let i=kl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ue.workingToColorSpace(ne.copy(this),t),Math.round(pt(ne.r*255,0,255))*65536+Math.round(pt(ne.g*255,0,255))*256+Math.round(pt(ne.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ne.copy(this),e);let i=ne.r,n=ne.g,s=ne.b,r=Math.max(i,n,s),a=Math.min(i,n,s),l,o,h=(a+r)/2;if(a===r)l=0,o=0;else{let u=r-a;switch(o=h<=.5?u/(r+a):u/(2-r-a),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=o,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=we){ue.workingToColorSpace(ne.copy(this),t);let e=ne.r,i=ne.g,n=ne.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ne),this.setHSL(Ne.h+t,Ne.s+e,Ne.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ne),t.getHSL(Di),Ne.s===0&&(Ne.h=Di.h),Di.s===0&&(Di.h=Ne.h);let i=ra(Ne.h,Di.h,e),n=ra(Ne.s,Di.s,e),s=ra(Ne.l,Di.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new It;It.NAMES=kl;var xi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ue=new A,Ke=new A,pa=new A,je=new A,rn=new A,an=new A,hl=new A,ma=new A,ga=new A,xa=new A,va=new xe,_a=new xe,ya=new xe,vn=class c{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ue.subVectors(t,e),n.cross(Ue);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ue.subVectors(n,e),Ke.subVectors(i,e),pa.subVectors(t,e);let r=Ue.dot(Ue),a=Ue.dot(Ke),l=Ue.dot(pa),o=Ke.dot(Ke),h=Ke.dot(pa),u=r*o-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(o*l-a*h)*f,p=(r*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getInterpolation(t,e,i,n,s,r,a,l){return this.getBarycoord(t,e,i,n,je)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,je.x),l.addScaledVector(r,je.y),l.addScaledVector(a,je.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return va.setScalar(0),_a.setScalar(0),ya.setScalar(0),va.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,i),ya.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(va,s.x),r.addScaledVector(_a,s.y),r.addScaledVector(ya,s.z),r}static isFrontFacing(t,e,i,n){return Ue.subVectors(i,e),Ke.subVectors(t,e),Ue.cross(Ke).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ue.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),Ue.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return c.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return c.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return c.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return c.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return c.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,r,a;rn.subVectors(n,i),an.subVectors(s,i),ma.subVectors(t,i);let l=rn.dot(ma),o=an.dot(ma);if(l<=0&&o<=0)return e.copy(i);ga.subVectors(t,n);let h=rn.dot(ga),u=an.dot(ga);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*o;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(rn,r);xa.subVectors(t,s);let d=rn.dot(xa),p=an.dot(xa);if(p>=0&&d<=p)return e.copy(s);let m=d*o-l*p;if(m<=0&&o>=0&&p<=0)return a=o/(o-p),e.copy(i).addScaledVector(an,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return hl.subVectors(s,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(hl,a);let x=1/(g+m+f);return r=m*x,a=f*x,e.copy(i).addScaledVector(rn,r).addScaledVector(an,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Fe):Fe.fromBufferAttribute(s,r),Fe.applyMatrix4(t.matrixWorld),this.expandByPoint(Fe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Es.copy(i.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fe),Fe.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zn),Ts.subVectors(this.max,zn),on.subVectors(t.a,zn),ln.subVectors(t.b,zn),cn.subVectors(t.c,zn),!Ma(Bh,on,ln,cn,Ts)))return!1;ci.subVectors(ln,on),hi.subVectors(cn,ln),Ni.subVectors(on,cn);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ni.z,Ni.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ni.z,0,-Ni.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ni.y,Ni.x,0];return Ma(e,on,ln,cn,Ts)?(As.crossVectors(ci,hi),e=[As.x,As.y,As.z],Ma(e,on,ln,cn,Ts)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qe=[new A,new A,new A,new A,new A,new A,new A,new A],Fe=new A,Es=new vi,on=new A,ln=new A,cn=new A,ci=new A,hi=new A,Ni=new A,zn=new A,Ts=new A,As=new A,Ui=new A,Bh=[1,0,0,0,1,0,0,0,1];function Ma(c,t,e,i,n){for(let s=0,r=c.length-3;s<=r;s+=3){Ui.fromArray(c,s);let a=n.x*Math.abs(Ui.x)+n.y*Math.abs(Ui.y)+n.z*Math.abs(Ui.z),l=t.dot(Ui),o=e.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(l,o,h),Math.min(l,o,h))>a)return!1}return!0}var zt=new A,ws=new dt,zh=0,ot=class extends mi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eo,this.updateRanges=[],this.gpuType=Ul,this.version=0,this._normalizationScale=t!==void 0?Sr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix3(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix4(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zt.fromBufferAttribute(this,e),zt.applyNormalMatrix(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zt.fromBufferAttribute(this,e),zt.transformDirection(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zl(t,this.array)}};var rr=class extends ot{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ar=class extends ot{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends ot{constructor(t,e,i){super(new Float32Array(t),e,i)}},kh=new vi,kn=new A,Sa=new A,qe=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kn.subVectors(t,this.center);let e=kn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(kn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kn.copy(t.center).add(Sa)),this.expandByPoint(kn.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hh=0,Ae=new Wt,ba=new We,hn=new A,ge=new vi,Hn=new vi,ke=new A,Rs=new A,Cs=new A,Dt=class c extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ae.makeRotationFromQuaternion(t),this.applyMatrix4(Ae),this}rotateX(t){return Ae.makeRotationX(t),this.applyMatrix4(Ae),this}rotateY(t){return Ae.makeRotationY(t),this.applyMatrix4(Ae),this}rotateZ(t){return Ae.makeRotationZ(t),this.applyMatrix4(Ae),this}translate(t,e,i){return Ae.makeTranslation(t,e,i),this.applyMatrix4(Ae),this}scale(t,e,i){return Ae.makeScale(t,e,i),this.applyMatrix4(Ae),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hn).negate(),this.translate(hn.x,hn.y,hn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];ge.setFromBufferAttribute(s),this.morphTargetsRelative?(Rs.addVectors(this.boundingBox.min,ge.min),Cs.addVectors(this.boundingBox.max,ge.max),this.boundingBox.expandByPoint(Rs),this.boundingBox.expandByPoint(Cs)):(this.boundingBox.expandByPoint(ge.min),this.boundingBox.expandByPoint(ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(ge.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Rs.addVectors(ge.min,Hn.min),Cs.addVectors(ge.max,Hn.max),ge.expandByPoint(Rs),ge.expandByPoint(Cs)):(ge.expandByPoint(Hn.min),ge.expandByPoint(Hn.max))}ge.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)ke.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ke));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],l=this.morphTargetsRelative;for(let o=0,h=a.count;o<h;o++)ke.fromBufferAttribute(a,o),l&&(hn.fromBufferAttribute(t,o),ke.add(hn)),n=Math.max(n,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],l=[],o=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new A,l[F]=new A;let h=new A,u=new A,f=new A,d=new dt,p=new dt,m=new dt,g=new A,x=new A;function v(F,W,Y){o[F]=o[W]=o[Y]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,W),f.fromBufferAttribute(i,Y),d.fromBufferAttribute(s,F),p.fromBufferAttribute(s,W),m.fromBufferAttribute(s,Y),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(C),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(C),a[F].add(g),a[W].add(g),a[Y].add(g),l[F].add(x),l[W].add(x),l[Y].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let F=0,W=_.length;F<W;++F){let Y=_[F],C=Y.start,E=Y.count;for(let T=C,R=Math.min(t.count,C+E);T<R;T+=3)v(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new A,S=new A,w=new A,I=new A;function U(F){w.fromBufferAttribute(n,F),I.copy(w);let W=a[F];y.copy(W),y.sub(w.multiplyScalar(w.dot(W))).normalize(),y.lengthSq()===0&&(Math.abs(I.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(I,y).normalize()),S.crossVectors(I,W);let C=S.dot(l[F])<0?-1:1;r.setXYZW(F,y.x,y.y,y.z,C)}for(let F=0,W=i.count;F<W;++F)o[F]&&U(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ot(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new A,s=new A,r=new A,a=new A,l=new A,o=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,g),a.add(h),l.add(h),o.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){let o=a.array,h=a.itemSize,u=a.normalized,f=new o.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let x=0;x<h;x++)f[p++]=o[d++]}return new ot(f,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new c,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],o=t(l,i);e.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let l=[],o=s[a];for(let h=0,u=o.length;h<u;h++){let f=o[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let o=r[a];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let o in l)l[o]!==void 0&&(t[o]=l[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let o=i[l];t.data.attributes[l]=o.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let o=this.morphAttributes[l],h=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let o in n){let h=n[o];this.setAttribute(o,h.clone(e))}let s=t.morphAttributes;for(let o in s){let h=[],u=s[o];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[o]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,h=r.length;o<h;o++){let u=r[o];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eo,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ul(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ul(c){return c.buffer._uuid===void 0&&(c.buffer._uuid=Wi()),c.byteOffset===0&&c.byteLength===c.buffer.byteLength?c.buffer._uuid:c.buffer._uuid+":"+c.byteOffset+":"+c.byteLength}var oe=new A,Zn=class c{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Sr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ot(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bl(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zl(t,this.data.array)}},Ea=new A,Vh=new A,Gh=new lt,Ve=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ea.subVectors(i,e).cross(Vh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gh.getNormalMatrix(t),n=this.coplanarPoint(Ea).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wh=0,_n=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=wl,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Il,this.blendEquation=Rl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let r=[];for(let a in s){let l=s[a];delete l.metadata,r.push(l)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ve().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yn=class extends _n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},un,Vn=new A,fn=new A,dn=new A,pn=new dt,Gn=new dt,Hl=new Wt,Is=new A,Wn=new A,Ps=new A,fl=new dt,Ta=new dt,dl=new dt,Jn=class extends We{constructor(t=new yn){if(super(),this.isSprite=!0,this.type="Sprite",un===void 0){un=new Dt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new or(e,5);un.setIndex([0,1,2,0,2,3]),un.setAttribute("position",new Zn(i,3,0,!1)),un.setAttribute("uv",new Zn(i,2,3,!1))}this.geometry=un,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fn.setFromMatrixScale(this.matrixWorld),Hl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fn.multiplyScalar(-dn.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let r=this.center;Ls(Is.set(-.5,-.5,0),dn,r,fn,n,s),Ls(Wn.set(.5,-.5,0),dn,r,fn,n,s),Ls(Ps.set(.5,.5,0),dn,r,fn,n,s),fl.set(0,0),Ta.set(1,0),dl.set(1,1);let a=t.ray.intersectTriangle(Is,Wn,Ps,!1,Vn);if(a===null&&(Ls(Wn.set(-.5,.5,0),dn,r,fn,n,s),Ta.set(0,1),a=t.ray.intersectTriangle(Is,Ps,Wn,!1,Vn),a===null))return;let l=t.ray.origin.distanceTo(Vn);l<t.near||l>t.far||e.push({distance:l,point:Vn.clone(),uv:vn.getInterpolation(Vn,Is,Wn,Ps,fl,Ta,dl,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ls(c,t,e,i,n,s){pn.subVectors(c,e).addScalar(.5).multiply(i),n!==void 0?(Gn.x=s*pn.x-n*pn.y,Gn.y=n*pn.x+s*pn.y):Gn.copy(pn),c.copy(t),c.x+=Gn.x,c.y+=Gn.y,c.applyMatrix4(Hl)}var ti=new A,Aa=new A,Ds=new A,Ns=new A,lr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Aa.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(Aa);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ds),a=Ns.dot(this.direction),l=-Ns.dot(Ds),o=Ns.lengthSq(),h=Math.abs(1-r*r),u,f,d,p;if(h>0)if(u=r*l-a,f=r*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+o}else f=s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;else f=-s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;else f<=-p?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+o):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+o):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+o);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Aa).addScaledVector(Ds,f),d}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let i=ti.dot(this.direction),n=ti.dot(ti)-i*i,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,l,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(i=(t.min.x-f.x)*o,n=(t.max.x-f.x)*o):(i=(t.max.x-f.x)*o,n=(t.min.x-f.x)*o),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,n,s){let r=this.origin,a=this.direction,l=a.x,o=a.y,h=a.z,u=t.x-r.x,f=t.y-r.y,d=t.z-r.z,p=e.x-r.x,m=e.y-r.y,g=e.z-r.z,x=i.x-r.x,v=i.y-r.y,_=i.z-r.z,y=Math.abs(l),S=Math.abs(o),w=Math.abs(h),I,U,F,W,Y,C,E,T,R,M,B,P;if(y>=S&&y>=w?(F=l,C=u,R=p,P=x,l>=0?(I=o,U=h,W=f,Y=d,E=m,T=g,M=v,B=_):(I=h,U=o,W=d,Y=f,E=g,T=m,M=_,B=v)):S>=w?(F=o,C=f,R=m,P=v,o>=0?(I=h,U=l,W=d,Y=u,E=g,T=p,M=_,B=x):(I=l,U=h,W=u,Y=d,E=p,T=g,M=x,B=_)):(F=h,C=d,R=g,P=_,h>=0?(I=l,U=o,W=u,Y=f,E=p,T=m,M=x,B=v):(I=o,U=l,W=f,Y=u,E=m,T=p,M=v,B=x)),F===0)return null;let k=I/F,H=U/F,L=1/F,N=W-k*C,q=Y-H*C,V=E-k*R,et=T-H*R,K=M-k*P,D=B-H*P,G=K*et-D*V,O=N*D-q*K,$=V*q-et*N;if(n){if(G<0||O<0||$<0)return null}else if((G<0||O<0||$<0)&&(G>0||O>0||$>0))return null;let rt=G+O+$;if(rt===0)return null;let z=L*(G*C+O*R+$*P);return(rt>0?z<0:z>0)?null:this.at(z/rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cr=class extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pl=new Wt,Fi=new lr,Us=new qe,ml=new A,Fs=new A,Os=new A,Bs=new A,gl=new A,xl=new A,vl=new A,zs=new dt,ks=new dt,Hs=new dt,wa=new xe,Vs=new xe,_l=new A,Gs=new A,Pt=class extends We{constructor(t=new Dt,e=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],r=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Vs.setScalar(0);for(let o=0,h=r.length;o<h;o++){let u=l[o];u!==0&&(wa.fromBufferAttribute(r[o],e),a?Vs.addScaledVector(wa,u):Vs.addScaledVector(wa.sub(i),u))}i.add(Vs)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(Us.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Us,ml)===null||Fi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(pl),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let n,s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,o=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let w=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);n=Ws(this,x,t,i,o,h,u,w,I,U),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);n=Ws(this,r,t,i,o,h,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,m=f.length;p<m;p++){let g=f[p],x=r[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let w=y,I=y+1,U=y+2;n=Ws(this,x,t,i,o,h,u,w,I,U),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,x=m;g<x;g+=3){let v=g,_=g+1,y=g+2;n=Ws(this,r,t,i,o,h,u,v,_,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function qh(c,t,e,i,n,s,r,a){let l;if(t.side===Mn?l=i.intersectTriangle(r,s,n,!0,a):l=i.intersectTriangle(n,s,r,t.side===Vi,a),l===null)return null;Gs.copy(a),Gs.applyMatrix4(c.matrixWorld);let o=e.ray.origin.distanceTo(Gs);return o<e.near||o>e.far?null:{distance:o,point:Gs.clone(),object:c}}function Ws(c,t,e,i,n,s,r,a,l,o){c.getVertexAttribute("position",a,Fs),c.getVertexAttribute("position",l,Os),c.getVertexAttribute("position",o,Bs);let h=qh(c,t,e,i,Fs,Os,Bs,_l);if(h){let u=new A;vn.getBarycoord(_l,Fs,Os,Bs,u),n&&(c.getVertexAttribute("uv",a,zs),c.getVertexAttribute("uv",l,ks),c.getVertexAttribute("uv",o,Hs),h.uv=new dt().addScaledVector(zs,u.x).addScaledVector(ks,u.y).addScaledVector(Hs,u.z)),s&&(c.getVertexAttribute("uv1",a,zs),c.getVertexAttribute("uv1",l,ks),c.getVertexAttribute("uv1",o,Hs),h.uv1=new dt().addScaledVector(zs,u.x).addScaledVector(ks,u.y).addScaledVector(Hs,u.z)),r&&(c.getVertexAttribute("normal",a,gl),c.getVertexAttribute("normal",l,xl),c.getVertexAttribute("normal",o,vl),h.normal=new A().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:o,normal:new A,materialIndex:0};vn.getNormal(Fs,Os,Bs,f.normal),h.face=f,h.barycoord=u}return h}var Kn=class extends Re{constructor(t=null,e=1,i=1,n,s,r,a,l,o=qn,h=qn,u,f){super(null,r,a,l,o,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends ot{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Oi=new qe,Xh=new dt(.5,.5),qs=new A,jn=class{constructor(t=new Ve,e=new Ve,i=new Ve,n=new Ve,s=new Ve,r=new Ve){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],o=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],_=s[13],y=s[14],S=s[15];if(n[0].setComponents(o-r,d-h,x-p,S-v).normalize(),n[1].setComponents(o+r,d+h,x+p,S+v).normalize(),n[2].setComponents(o+a,d+u,x+m,S+_).normalize(),n[3].setComponents(o-a,d-u,x-m,S-_).normalize(),i)n[4].setComponents(l,f,g,y).normalize(),n[5].setComponents(o-l,d-f,x-g,S-y).normalize();else if(n[4].setComponents(o-l,d-f,x-g,S-y).normalize(),e===di)n[5].setComponents(o+l,d+f,x+g,S+y).normalize();else if(e===er)n[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=Xh.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(qs.x=n.normal.x>0?t.max.x:t.min.x,qs.y=n.normal.y>0?t.max.y:t.min.y,qs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Re{constructor(t,e,i,n,s,r,a,l,o){super(t,e,i,n,s,r,a,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class c extends Dt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],r=[],a=[],l=[],o=new A,h=new dt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;o.x=t*Math.cos(d),o.y=t*Math.sin(d),r.push(o.x,o.y,o.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function no(c){let t={};for(let e in c){t[e]={};for(let i in c[e]){let n=c[e][i];if(yl(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(yl(n[0])){let s=[];for(let r=0,a=n.length;r<a;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function le(c){let t={};for(let e=0;e<c.length;e++){let i=no(c[e]);for(let n in i)t[n]=i[n]}return t}function yl(c){return c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)}function Yh(c){let t=[];for(let e=0;e<c.length;e++)t.push(c[e].clone());return t}var $h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$h,this.fragmentShader=Zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};function mn(c,t){return!c||c.constructor===t?c:typeof t.BYTES_PER_ELEMENT=="number"?new t(c):Array.prototype.slice.call(c)}function Xs(c){return c!==void 0&&c.inTangents!==void 0&&c.outTangents!==void 0}var yi=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let r;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}r=i,i=0;break e}break i}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hr=class extends yi{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oa,endingEnd:Oa}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,r=t+1,a=n[s],l=n[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ba:s=t,a=2*e-i;break;case za:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ba:r=t,l=2*i-e;break;case za:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}let o=(i-e)*.5,h=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),m=p*p,g=m*p,x=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let S=0;S!==a;++S)s[S]=x*r[h+S]+v*r[o+S]+_*r[l+S]+y*r[u+S];return s}},ur=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)s[f]=r[o+f]*u+r[l+f]*h;return s}},fr=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},dr=class extends yi{interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,o=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),m=1-p;for(let g=0;g!==a;++g)s[g]=r[o+g]*m+r[l+g]*p;return s}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=r[o+p],g=r[l+p],x=d*f+p*2,v=u[x],_=u[x+1],y=t*f+p*2,S=h[y],w=h[y+1],I=Kh(i,e,v,S,n);s[p]=Vl(I,m,_,w,g)}return s}};function Vl(c,t,e,i,n){let s=1-c;return s*s*s*t+3*s*s*c*e+3*s*c*c*i+c*c*c*n}function Jh(c,t,e,i,n){let s=1-c;return 3*s*s*(e-t)+6*s*c*(i-e)+3*c*c*(n-i)}function Kh(c,t,e,i,n){let s=(c-t)/(n-t);for(let r=0;r<8;r++){let a=Vl(s,t,e,i,n)-c;if(Math.abs(a)<1e-10)break;let l=Jh(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ve=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mn(e,this.TimeBufferType),this.values=mn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mn(t.times,Array),values:mn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Xs(t.settings)&&(i.settings={inTangents:mn(t.settings.inTangents,Array),outTangents:mn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xn:e=this.InterpolantFactoryMethodDiscrete;break;case tr:e=this.InterpolantFactoryMethodLinear;break;case Js:e=this.InterpolantFactoryMethodSmooth;break;case Fa:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xn;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Js;case this.InterpolantFactoryMethodBezier:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Xs(this.settings)&&(Ml(this.settings.inTangents,t),Ml(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Xs(this.settings)&&(Sl(this.settings.inTangents,t),Sl(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Tt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Tt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){Tt("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(n!==void 0&&Ah(n))for(let a=0,l=n.length;a!==l;++a){let o=n[a];if(isNaN(o)){Tt("KeyframeTrack: Value is not a valid number.",this,a,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Js,s=t.length-1,r=1;for(let a=1;a<s;++a){let l=!1,o=t[a],h=t[a+1];if(o!==h&&(a!==1||o!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let u=a*i,f=r*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*i,l=r*i,o=0;o!==i;++o)e[l+o]=e[a+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Xs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ml(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]+=t}function Sl(c,t){for(let e=0,i=c.length;e!==i;e+=2)c[e]*=t}ve.prototype.ValueTypeName="";ve.prototype.TimeBufferType=Float32Array;ve.prototype.ValueBufferType=Float32Array;ve.prototype.DefaultInterpolation=tr;var Mi=class extends ve{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Xn;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends ve{constructor(t,e,i,n){super(t,e,i,n)}};pr.prototype.ValueTypeName="color";var mr=class extends ve{constructor(t,e,i,n){super(t,e,i,n)}};mr.prototype.ValueTypeName="number";var gr=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),o=t*a;for(let h=o+a;o!==h;o+=4)Ge.slerpFlat(s,0,r,o-a,r,o,l);return s}},ts=class extends ve{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new gr(this.times,this.values,this.getValueSize(),t)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends ve{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Xn;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends ve{constructor(t,e,i,n){super(t,e,i,n)}};xr.prototype.ValueTypeName="vector";var vr=class{constructor(t,e,i){let n=this,s=!1,r=0,a=0,l,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,a),r===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let d=o[u],p=o[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gl=new vr,_r=class{constructor(t){this.manager=t!==void 0?t:Gl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new A,$s=new Ge,He=new A,yr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ys,$s,He),He.x===1&&He.y===1&&He.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ys,$s,He.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ys,$s,He),He.x===1&&He.y===1&&He.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ys,$s,He.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},ui=new A,bl=new dt,El=new dt,ki=class extends yr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,bl,El),e.subVectors(El,bl)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,o=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/o,n*=r.width/l,i*=r.height/o}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hi=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var so="\\[\\]\\.:\\/",jh=new RegExp("["+so+"]","g"),ro="[^"+so+"]",Qh="[^"+so.replace("\\.","")+"]",tu=/((?:WC+[\/:])*)/.source.replace("WC",ro),eu=/(WCOD+)?/.source.replace("WCOD",Qh),iu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ro),nu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ro),su=new RegExp("^"+tu+eu+iu+nu+"$"),ru=["material","materials","bones","map"],Zs=["__proto__","constructor","prototype"],Wa=class{constructor(t,e,i){let n=i||wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},wt=class c{constructor(t,e,i){this.path=e,this.parsedPath=i||c.parseTrackName(e),this.node=c.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new c.Composite(t,e,i):new c(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jh,"")}static parseTrackName(t){let e=su.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ru.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=c.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zs.includes(i)||Zs.includes(e.objectIndex)||Zs.includes(n)||Zs.includes(s)){Tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let o=e.objectIndex;switch(i){case"materials":if(!t.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(o!==void 0){if(t[o]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[n];if(r===void 0){let o=e.nodeName;Tt("PropertyBinding: Trying to update property for track: "+o+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(r[s]===void 0){Tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Wa;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=new Float32Array(1);var qa=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pu=`#ifdef USE_BATCHING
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
#endif`,mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,yu=`#ifdef USE_BUMPMAP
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Pu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ku=`#ifdef USE_ANISOTROPY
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
#endif`,ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`uniform sampler2D dfgLUT;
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
}`,rf=`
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gf=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,td=`#ifdef USE_TRANSMISSION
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
#endif`,ed=`#ifdef USE_TRANSMISSION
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
#endif`,id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ad=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,od=`uniform sampler2D t2D;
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
}`,ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cd=`uniform float backgroundBlurriness;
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
}`,hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ud=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`#include <common>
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
}`,dd=`#if DEPTH_PACKING == 3200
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
}`,pd=`#define DISTANCE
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
}`,md=`#define DISTANCE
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
}`,gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`uniform float scale;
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
}`,_d=`uniform vec3 diffuse;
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
}`,yd=`#include <common>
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
}`,Md=`uniform vec3 diffuse;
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
}`,Sd=`#define LAMBERT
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
}`,bd=`#define LAMBERT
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
}`,Ed=`#define MATCAP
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
}`,Td=`#define MATCAP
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
}`,Ad=`#define NORMAL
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
}`,wd=`#define NORMAL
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
}`,Rd=`#define PHONG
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
}`,Cd=`#define PHONG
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
}`,Id=`#define STANDARD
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
}`,Pd=`#define STANDARD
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
}`,Ld=`#define TOON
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
}`,Dd=`#define TOON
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
}`,Nd=`uniform float size;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Od=`uniform vec3 color;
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
}`,Bd=`uniform float rotation;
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
}`,zd=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:au,alphahash_pars_fragment:ou,alphamap_fragment:lu,alphamap_pars_fragment:cu,alphatest_fragment:hu,alphatest_pars_fragment:uu,aomap_fragment:fu,aomap_pars_fragment:du,batching_pars_vertex:pu,batching_vertex:mu,begin_vertex:gu,beginnormal_vertex:xu,bsdfs:vu,iridescence_fragment:_u,bumpmap_pars_fragment:yu,clipping_planes_fragment:Mu,clipping_planes_pars_fragment:Su,clipping_planes_pars_vertex:bu,clipping_planes_vertex:Eu,color_fragment:Tu,color_pars_fragment:Au,color_pars_vertex:wu,color_vertex:Ru,common:Cu,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Pu,displacementmap_vertex:Lu,emissivemap_fragment:Du,emissivemap_pars_fragment:Nu,colorspace_fragment:Uu,colorspace_pars_fragment:Fu,envmap_fragment:Ou,envmap_common_pars_fragment:Bu,envmap_pars_fragment:zu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:Ku,envmap_vertex:Hu,fog_vertex:Vu,fog_pars_vertex:Gu,fog_fragment:Wu,fog_pars_fragment:qu,gradientmap_pars_fragment:Xu,lightmap_pars_fragment:Yu,lights_lambert_fragment:$u,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ju,lights_toon_fragment:ju,lights_toon_pars_fragment:Qu,lights_phong_fragment:tf,lights_phong_pars_fragment:ef,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:rf,lights_fragment_maps:af,lights_fragment_end:of,lightprobes_pars_fragment:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:ff,map_fragment:df,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:xf,metalnessmap_pars_fragment:vf,morphinstance_vertex:_f,morphcolor_vertex:yf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Sf,morphtarget_vertex:bf,normal_fragment_begin:Ef,normal_fragment_maps:Tf,normal_pars_fragment:Af,normal_pars_vertex:wf,normal_vertex:Rf,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:Nf,packing:Uf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:Bf,dithering_pars_fragment:zf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Wf,shadowmask_pars_fragment:qf,skinbase_vertex:Xf,skinning_pars_vertex:Yf,skinning_vertex:$f,skinnormal_vertex:Zf,specularmap_fragment:Jf,specularmap_pars_fragment:Kf,tonemapping_fragment:jf,tonemapping_pars_fragment:Qf,transmission_fragment:td,transmission_pars_fragment:ed,uv_pars_fragment:id,uv_pars_vertex:nd,uv_vertex:sd,worldpos_vertex:rd,background_vert:ad,background_frag:od,backgroundCube_vert:ld,backgroundCube_frag:cd,cube_vert:hd,cube_frag:ud,depth_vert:fd,depth_frag:dd,distance_vert:pd,distance_frag:md,equirect_vert:gd,equirect_frag:xd,linedashed_vert:vd,linedashed_frag:_d,meshbasic_vert:yd,meshbasic_frag:Md,meshlambert_vert:Sd,meshlambert_frag:bd,meshmatcap_vert:Ed,meshmatcap_frag:Td,meshnormal_vert:Ad,meshnormal_frag:wd,meshphong_vert:Rd,meshphong_frag:Cd,meshphysical_vert:Id,meshphysical_frag:Pd,meshtoon_vert:Ld,meshtoon_frag:Dd,points_vert:Nd,points_frag:Ud,shadow_vert:Fd,shadow_frag:Od,sprite_vert:Bd,sprite_frag:zd};var X={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Wl={basic:{uniforms:le([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:le([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:le([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:le([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:le([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new It(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:le([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:le([X.points,X.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:le([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:le([X.common,X.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:le([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:le([X.sprite,X.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:le([X.common,X.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:le([X.lights,X.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Wl.physical={uniforms:le([Wl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var kd=new lt;kd.set(-1,0,0,0,1,0,0,0,1);var H1={[Ya]:"LINEAR_TONE_MAPPING",[$a]:"REINHARD_TONE_MAPPING",[Za]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[ja]:"AGX_TONE_MAPPING",[Qa]:"NEUTRAL_TONE_MAPPING",[Ka]:"CUSTOM_TONE_MAPPING"};var V1=new Float32Array(16),G1=new Float32Array(9),W1=new Float32Array(4);var q1={[Ya]:"Linear",[$a]:"Reinhard",[Za]:"Cineon",[Ja]:"ACESFilmic",[ja]:"AgX",[Qa]:"Neutral",[Ka]:"Custom"};var X1={[Tl]:"SHADOWMAP_TYPE_PCF",[Al]:"SHADOWMAP_TYPE_VSM"};var Y1={[Dl]:"ENVMAP_MODE_REFRACTION"};var $1={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[Pl]:"ENVMAP_BLENDING_MIX",[Ll]:"ENVMAP_BLENDING_ADD"};var Hd=new lt;Hd.set(-1,0,0,0,1,0,0,0,1);var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var as=class{constructor(t,e,i,n,s){this.L=[[t,e,i]],this.flip=n;let[r,a,l]=this.L[0];for(;a>1&&l>1;){let o=a>>1,h=l>>1,u=new Uint8ClampedArray(o*h*4);for(let f=0;f<h;f++)for(let d=0;d<o;d++)for(let p=0;p<4;p++){let m=(f*2*a+d*2)*4+p;u[(f*o+d)*4+p]=(r[m]+r[m+4]+r[m+a*4]+r[m+a*4+4])/4}this.L.push([r=u,a=o,l=h])}}get(t,e,i,n,s){let[r,a,l]=this.L[Math.max(0,Math.min(this.L.length-1,Math.round(i)))];this.flip&&(e=1-e),s&&(t-=Math.floor(t),e-=Math.floor(e));let o=t*a-.5,h=e*l-.5,u=Math.floor(o),f=Math.floor(h),d=o-u,p=h-f,m=s?(U,F)=>(U%F+F)%F:(U,F)=>U<0?0:U>=F?F-1:U,g=m(u,a),x=m(u+1,a),v=m(f,l)*a,_=m(f+1,l)*a,y=(v+g)*4,S=(v+x)*4,w=(_+g)*4,I=(_+x)*4;for(let U=0;U<4;U++)n[U]=((r[y+U]*(1-d)+r[S+U]*d)*(1-p)+(r[w+U]*(1-d)+r[I+U]*d)*p)/255}},ql=new WeakMap,oo=document.createElement("canvas"),ao=oo.getContext("2d",{willReadFrequently:!0});function rs(c){if(!c||!c.image)return null;let t=c.image,e=ql.get(t);if(e&&e.v===c.version)return e.t;let i;if(t.depth){i=[];let n=t.width*t.height*4;for(let s=0;s<t.depth;s++)i.push(new as(t.data.subarray(s*n,(s+1)*n),t.width,t.height,!1))}else if(t.data)i=new as(t.data,t.width,t.height,!1);else{oo.width=t.width,oo.height=t.height,ao.clearRect(0,0,t.width,t.height),ao.drawImage(t,0,0);let n=ao.getImageData(0,0,t.width,t.height).data;if(c.premultiplyAlpha)for(let s=0;s<n.length;s+=4){let r=n[s+3]/255;n[s]*=r,n[s+1]*=r,n[s+2]*=r}i=new as(n,t.width,t.height,c.flipY)}return ql.set(t,{t:i,v:c.version}),i}var Gd={getExtension:()=>({UNMASKED_RENDERER_WEBGL:1}),getParameter:()=>"Adreno (TM) 615",isContextLost:()=>!1,getProgramParameter:()=>!0,LINK_STATUS:1},br=(c,t,e)=>(e=Math.max(0,Math.min(1,(e-c)/(t-c))),e*e*(3-2*e)),Ht=(c,t,e)=>c+(t-c)*e,os=class{constructor({canvas:t}){this.domElement=this.canvas=t,this.info={autoReset:!1,programs:[],render:{calls:0,triangles:0},reset(){this.render.calls=this.render.triangles=0}},this.debug={},this.shadowMap={},this.pr=1}getContext(){return Gd}setOpaqueSort(){}getPixelRatio(){return this.pr}getViewport(t){return t}setViewport(){}setScissorTest(){}setClearColor(){}clear(){}initTexture(){}async compileAsync(){}setDrawingBufferSize(t,e,i){this.pr=i,this.canvas.width=Math.floor(t*i),this.canvas.height=Math.floor(e*i)}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld();let i=new jn().setFromProjectionMatrix(new Wt().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),n=[],s=r=>{if(r.visible){r.isMesh&&r.geometry?.index&&(!r.frustumCulled||i.intersectsObject(r))&&(n.push(r),this.info.render.calls++,this.info.render.triangles+=r.geometry.index.count/3);for(let a of r.children)s(a)}};s(t),window.SCATTA&&n.length>3&&(window.SCATTA=!1,this.disegna(n,e))}disegna(t,e){let i=this.canvas.width,n=this.canvas.height,s=this.canvas.getContext("2d"),r=s.createImageData(i,n),a=new Float32Array(i*n*3),l=new Float32Array(i*n),o=new Uint8Array(i*n),h=e.matrixWorldInverse.elements,u=e.projectionMatrix.elements,f=e.near;this.conta={},t.sort((p,m)=>(p.material.transparent?1:0)-(m.material.transparent?1:0)||p.renderOrder-m.renderOrder);let d=t.find(p=>p.material.side===Mn);for(let p of t)p!==d&&this.maglia(p,{W:i,H:n,col:a,Z:l,stamp:o,V:h,P:u,near:f});d&&this.cielo(d,e,{W:i,H:n,col:a,Z:l});for(let p=0;p<i*n;p++)r.data[p*4]=a[p*3]*255,r.data[p*4+1]=a[p*3+1]*255,r.data[p*4+2]=a[p*3+2]*255,r.data[p*4+3]=255;s.putImageData(r,0,0)}cielo(t,e,{W:i,H:n,col:s,Z:r}){let a=t.material.uniforms,l=a.uSun.value,o=a.uTop.value,h=a.uHor.value,u=a.uFog.value,f=a.uFogSun.value,d=a.uDisc.value,p=e.matrixWorld.elements,m=e.projectionMatrix.elements,g=rs(a.uNoise.value),x=[0,0,0,0],v=[0,0,0,0],_=a.uCloud.value;for(let y=0;y<n;y++)for(let S=0;S<i;S++){let w=y*i+S;if(r[w])continue;let I=((S+.5)/i*2-1)/m[0],U=(1-(y+.5)/n*2)/m[5],F=p[0]*I+p[4]*U-p[8],W=p[1]*I+p[5]*U-p[9],Y=p[2]*I+p[6]*U-p[10],C=Math.hypot(F,W,Y);F/=C,W/=C,Y/=C;let E=Math.max(W,0),T=Math.max(F*l.x+W*l.y+Y*l.z,0),R=Math.exp(-E*13),M=br(0,.62,E)**.72,B=T**6*.75,P=[0,1,2].map(L=>{let N=["x","y","z"][L];return Ht(Ht(h[N],o[N],M),Ht(u[N],f[N],B),R)}),k=br(.015,.16,W)*.78;if(k>0){let L=Math.max(W,-.05)+.16;g.get(F/L*.11,Y/L*.11,0,x,!0),g.get(F/L*.37,Y/L*.37,1,v,!0);let N=x[2]*.62+v[1]*.38,q=br(.55,.8,N+_)*k;for(let V=0;V<3;V++)P[V]=Ht(P[V],.96*(.9+.1*N),q)}let H=Math.exp(900*(T-1))*1.1+T**28*.16;s[w*3]=P[0]+d.x*H,s[w*3+1]=P[1]+d.y*H,s[w*3+2]=P[2]+d.z*H}}maglia(t,e){let i=t.material,n=i.uniforms,s=t.geometry,r=s.attributes,a=t.isSprite?null:r.aCol?n.uFesta?"folla":"obj":r.aRoad?"road":r.aBone?n.uK?"ombra":"rider":r.aC?"kit":r.aTint?n.uOff&&!n.uMap?"far":"ground":null;if(!a){this.conta["? "+Object.keys(r)]=1;return}let{W:l,H:o,col:h,Z:u,stamp:f,V:d,P:p,near:m}=e,g=new Wt().copy(t.matrixWorld).elements,x=r.position.count,v=r.position.array,_=r.normal?.array,y=_ instanceof Int8Array?1/127:1,S=r.normal?.itemSize||3,w=s.index.array,I=n.uSun?.value,U=n.uSunCol?.value,F=n.uSky?.value,W=n.uGnd?.value,Y=n.uFog?.value,C=n.uFogSun?.value,E=n.uFogK?.value,T=(b,j,nt,st,tt)=>{let ft=j*.5+.5,ct=Math.max(b*I.x+j*I.y+nt*I.z,0);st[tt]=Ht(W.x,F.x,ft)+U.x*ct,st[tt+1]=Ht(W.y,F.y,ft)+U.y*ct,st[tt+2]=Ht(W.z,F.z,ft)+U.z*ct},R={obj:9,folla:8,kit:9,far:11,ground:16,road:16,rider:12,ombra:0}[a],M=new Float32Array(x*R),B=new Float32Array(x*3),P=[0,0,0],k=n.uB?.value,H=n.uLit?.value??1,L=n.uC?.value,N=n.uOff?.value,q=n.uTempo?.value||0,V=(r.aCol||r.aC||r.aTint)?.array,et=(r.aUv||r.uv)?.array,K=r.aRoad?.array,D=r.aBone?.array;for(let b=0;b<x;b++){let j=v[b*3],nt=v[b*3+1],st=v[b*3+2],tt=_?_[b*S]*y:0,ft=_?_[b*S+1]*y:1,ct=_?_[b*S+2]*y:0;if(k){let J=D[b*2*(r.aBone.itemSize/2)]*16,at=k,Kt=at[J]*j+at[J+4]*nt+at[J+8]*st+at[J+12],ji=at[J+1]*j+at[J+5]*nt+at[J+9]*st+at[J+13],Qi=at[J+2]*j+at[J+6]*nt+at[J+10]*st+at[J+14],Nn=at[J]*tt+at[J+4]*ft+at[J+8]*ct,Un=at[J+1]*tt+at[J+5]*ft+at[J+9]*ct,Li=at[J+2]*tt+at[J+6]*ft+at[J+10]*ct;j=Kt,nt=ji,st=Qi,tt=Nn,ft=Un,ct=Li}a==="folla"&&(nt+=Math.abs(Math.sin(q*4.6+(V[b*4+3]/255*7+nt*.37)%1*6.283))*n.uFesta.value.z);let _t=g[0]*j+g[4]*nt+g[8]*st+g[12],St=g[1]*j+g[5]*nt+g[9]*st+g[13],vt=g[2]*j+g[6]*nt+g[10]*st+g[14];if(a==="ombra"){let J=n.uPlane.value,at=J.x*_t+J.y*St+J.z*vt-J.w,Kt=Math.max(at,0)/Math.max(J.x*I.x+J.y*I.y+J.z*I.z,.12);_t+=-I.x*Kt+J.x*.015,St+=-I.y*Kt+J.y*.015,vt+=-I.z*Kt+J.z*.015}let bt=d[0]*_t+d[4]*St+d[8]*vt+d[12],Ct=d[1]*_t+d[5]*St+d[9]*vt+d[13],Qt=d[2]*_t+d[6]*St+d[10]*vt+d[14];if(B[b*3]=bt,B[b*3+1]=Ct,B[b*3+2]=Qt,!R)continue;let Bt=Math.hypot(bt,Ct,Qt),be=d[0]*bt+d[1]*Ct+d[2]*Qt,he=d[4]*bt+d[5]*Ct+d[6]*Qt,ht=d[8]*bt+d[9]*Ct+d[10]*Qt,Et=Math.max((be*I.x+he*I.y+ht*I.z)/Math.max(Bt,.01),0);Et*=Et;let Ee=E.x*(1-Math.exp(-Bt*E.y)),pe=Et*Et*Et*.75,gt=Ht(Y.x,C.x,pe)*Ee,Jt=Ht(Y.y,C.y,pe)*Ee,Gt=Ht(Y.z,C.z,pe)*Ee,te=1-Ee,Q=b*R,Ci=g[0]*tt+g[4]*ft+g[8]*ct,Ii=g[1]*tt+g[5]*ft+g[9]*ct,Pi=g[2]*tt+g[6]*ft+g[10]*ct,ee=Math.hypot(Ci,Ii,Pi)||1;if(T(Ci/ee,Ii/ee,Pi/ee,P,0),a==="obj"||a==="folla")M[Q]=V[b*4]/255*P[0]*te,M[Q+1]=V[b*4+1]/255*P[1]*te,M[Q+2]=V[b*4+2]/255*P[2]*te,M[Q+3]=et[b*2],M[Q+4]=et[b*2+1],M[Q+5]=gt,M[Q+6]=Jt,M[Q+7]=Gt,a==="obj"&&(M[Q+8]=V[b*4+3]);else if(a==="kit"){for(let at=0;at<3;at++)M[Q+at]=V[b*4+at]*Ht(1,P[at],H)*te;M[Q+3]=et[b*2],M[Q+4]=et[b*2+1],M[Q+5]=gt,M[Q+6]=Jt,M[Q+7]=Gt;let J=Math.floor(V[b*4+3]+.001);M[Q+8]=J===1||J>3.5?1:0;for(let at=0;at<3;at++)M[Q+at]/=1}else if(a==="far"){for(let Kt=0;Kt<3;Kt++)M[Q+Kt]=V[b*4+Kt]/255*P[Kt]*.97*te;let J=j+N.x,at=st+N.y;M[Q+3]=J/900,M[Q+4]=at/900,M[Q+5]=J/160,M[Q+6]=at/160,M[Q+7]=.14*Math.exp(-Bt*4e-4),M[Q+8]=gt,M[Q+9]=Jt,M[Q+10]=Gt}else if(a==="ground"){M[Q]=j/L,M[Q+1]=st/L,M[Q+2]=(j+N.x)/6,M[Q+3]=(st+N.y)/6;for(let J=0;J<4;J++)M[Q+4+J]=V[b*4+J]/255;for(let J=0;J<3;J++)M[Q+8+J]=P[J]*te;M[Q+11]=.62*Math.exp(-Bt*.018)+.12,M[Q+12]=gt,M[Q+13]=Jt,M[Q+14]=Gt}else if(a==="road"){let J=b*4;M[Q]=K[J],M[Q+1]=K[J+1],M[Q+2]=K[J+2],M[Q+3]=K[J+3],M[Q+4]=j/L,M[Q+5]=st/L;for(let at=0;at<3;at++)M[Q+6+at]=P[at];M[Q+9]=Math.exp(-Bt*.03),M[Q+10]=gt,M[Q+11]=Jt,M[Q+12]=Gt,M[Q+13]=te}else if(a==="rider"){let J=D[b*2*(r.aBone.itemSize/2)];M[Q]=Ci/ee,M[Q+1]=Ii/ee,M[Q+2]=Pi/ee,M[Q+3]=v[b*3]+(J>=12&&J<=15?J<14?-10:10:0),M[Q+4]=v[b*3+1],M[Q+5]=v[b*3+2],M[Q+6]=D[b*2*(r.aBone.itemSize/2)+1],M[Q+7]=gt,M[Q+8]=Jt,M[Q+9]=Gt,M[Q+10]=te,M[Q+11]=J}}let G=n.uMap?.value?rs(n.uMap.value):null,O=n.uNoise?.value?rs(n.uNoise.value):null,$=n.uFac?.value?rs(n.uFac.value):null,rt=n.uBib?.value?rs(n.uBib.value):null,z=[0,0,0,0],it=[0,0,0,0],Z=[0,0,0,1],ut=n.uPal?.value,Mt=n.uPat?.value,Lt=n.uA?.value>.5||i.transparent,re=i.polygonOffset?1.0012:1,Zt=Math.log2,Se=(b,j,nt)=>Math.max(0,Math.min(1,(j-Math.abs(b))/nt+.5))*Math.min(1,2*j/nt),Ri=b=>b-Math.floor(b),xh={obj:(b,j)=>{let nt=b[0],st=b[1],tt=b[2],ft=Math.round(b[8]);return ft>0&&($[ft-1].get(b[3],b[4],Zt(j*256),z,!0),nt*=z[0],st*=z[1],tt*=z[2]),Z[0]=nt+b[5],Z[1]=st+b[6],Z[2]=tt+b[7],1},folla:(b,j)=>(G.get(b[3],b[4],Zt(j*1024),z,!0),z[3]<.42?0:(Z[0]=z[0]/z[3]*b[0]+b[5],Z[1]=z[1]/z[3]*b[1]+b[6],Z[2]=z[2]/z[3]*b[2]+b[7],1)),kit:(b,j)=>(b[8]>.5&&G?G.get(b[3],b[4],Zt(j*Math.min(G.L[0][1],G.L[0][2]*1.5)),z,!1):z[0]=z[1]=z[2]=z[3]=1,Lt&&z[3]<.04?0:(Z[0]=b[0]*z[0]+b[5],Z[1]=b[1]*z[1]+b[6],Z[2]=b[2]*z[2]+b[7],Z[3]=Lt?z[3]:1,1)),far:b=>{O.get(b[3],b[4],0,z,!0),O.get(b[5],b[6],1,it,!0);let j=.82+.24*z[1]+b[7]*it[0];return Z[0]=b[0]*j+b[8],Z[1]=b[1]*j+b[9],Z[2]=b[2]*j+b[10],1},ground:(b,j)=>{G.get(b[0],b[1],Zt(j*G.L[0][1]),z,!1);let nt=z[0]*1.2,st=z[1]*1.2,tt=z[2]*1.2,ft=z[3];if(b[7]>0){O.get(b[2]/12,b[3]/12,0,it,!0);let _t=ft*(.8+.4*it[1]);nt=Ht(nt,b[4]*_t,b[7]),st=Ht(st,b[5]*_t,b[7]),tt=Ht(tt,b[6]*_t,b[7])}O.get(b[2],b[3],Zt(j*L/6*256),it,!0);let ct=Ht(1,.62+.76*it[0],b[11]);return Z[0]=nt*b[8]*ct+b[12],Z[1]=st*b[9]*ct+b[13],Z[2]=tt*b[10]*ct+b[14],1},road:(b,j)=>{let nt=b[0],st=b[1],tt=b[2],ft=Math.abs(nt),ct=Math.max(j*L,.004),_t=Math.round(b[3]),St=_t&7,vt=_t&8,bt=_t&16;O.get(nt/2.6,st/2.6,Zt(j*L/2.6*256),z,!0);let Ct=z[0];O.get(nt*1.7/31,st/31,0,z,!0);let Qt=z[0],Bt=z[1],be=(Ct-.5)*b[9],he=0,ht=(.9+.2*Bt)*(1+be*.42),Et=[.468*ht,.474*ht,.49*ht],Ee=Se(ft-tt*.42,.32,.5),pe=(gt,Jt)=>{for(let Gt=0;Gt<3;Gt++)Et[Gt]=Ht(Et[Gt],gt[Gt],Jt)};if(Et=Et.map(gt=>gt*(1-.06*Ee)),St===0)vt&&(he=Se(ft-(tt-.24),.065,ct),tt>2.75&&tt<4.35&&(he=Math.max(he,Se(nt,.06,ct)*(Ri(st/7.5)<=.42?1:0))));else if(St===1)vt&&tt>3.3&&(he=Se(nt,.06,ct)*(Ri(st/7.5)<=.42?1:0)),pe([.66,.645,.61],Se(ft-tt,.16,ct));else if(St===2)Et=Et.map(gt=>gt*.96),pe([.56,.52,.4],br(tt-.75,tt,ft+(Qt-.5)*.9)*.75);else if(St===3)ht=(.82+.3*Bt)*(1+be*.5),Et=[.735*ht,.655*ht,.505*ht];else if(St===4)ht=.86+.28*Bt,Et=[.5*ht,.475*ht,.455*ht];else if(St===6)ht=bt?.84+.2*Ct:(.88+.24*Bt)*(1+be*.4),Et=bt?[.9*ht,.9*ht,.87*ht]:[.735*ht,.725*ht,.7*ht],!bt&&Math.abs(Ri(st)-.5)>.485-ct&&(Et=Et.map(gt=>gt*.78));else if(St===7){let gt=nt/.6,Jt=st/.9+.5*(Math.floor(gt)&1),Gt=Ri(Math.sin(Math.floor(gt)*12.98+Math.floor(Jt)*78.23)*4375.85),te=Math.max(0,Math.min(1,1.3-ct*3.6));ht=(.88+.24*Bt)*(1+be*.45)*Ht(1,.93+.14*Gt,te),Math.max(Math.abs(Ri(gt)-.5),Math.abs(Ri(Jt)-.5))>.475-ct&&(ht*=1-.24*te),Et=[.665*ht,.65*ht,.625*ht]}else ht=(.9+.18*Bt)*(1+be*.3),Et=[.6*ht,.355*ht,.3*ht],vt&&(he=Se(ft-(tt-.14),.05,ct));he>0&&pe([.93,.93,.9].map(gt=>gt*(.86+.18*Ct)),he*(.8+.2*Ct)),G.get(b[4],b[5],Zt(j*G.L[0][1]),z,!1);for(let gt=0;gt<3;gt++)Z[gt]=Et[gt]*(bt&&St!==6?[.62,.6,.55][gt]:b[6+gt]*z[3])*b[13]+b[10+gt];return 1},rider:b=>{let j=Math.round(b[6]),nt=[ut[j].x,ut[j].y,ut[j].z];if(j===1){let tt=Math.abs(b[3])>5,ft=tt?b[3]-Math.sign(b[3])*10:b[3],ct=0;if(Mt===1&&!tt)ct=Math.abs(b[4]-.3)<.055?1:0;else if(Mt===2){let St=(tt?Math.atan2(ft,b[5])*.9549:Math.atan2(b[3]*.72,b[5])*1.7507)+.25;ct=Math.abs(Ri(St)-.5)>.25?1:0}else Mt===3?ct=b[3]>0?1:0:Mt===6&&!tt&&(ct=b[4]>.27?1:0);let _t=ut[2];ct&&(nt=[_t.x,_t.y,_t.z]),this.nome&&this.nome(b,n,nt)}j===13&&rt&&(rt.get(b[3]/.156+.5,(b[4]-.185)/.14,0,z,!1),nt=[z[0],z[1],z[2]]);let st=Math.hypot(b[0],b[1],b[2])||1;T(b[0]/st,b[1]/st,b[2]/st,P,0);for(let tt=0;tt<3;tt++)Z[tt]=nt[tt]*P[tt]*b[10]+b[7+tt];return 1},ombra:()=>(Z[0]=Z[1]=Z[2]=0,Z[3]=n.uK.value,1)}[a],vh=i.side===Nt,ri={obj:3,folla:3,kit:3,ground:0,road:4}[a]??-1,Dn=new Float32Array(R||1),Xp=[],gs=p[0]*l/2,xs=p[5]*o/2,Fo=0,Oo=(b,j,nt)=>{let st=-1/b[2],tt=-1/j[2],ft=-1/nt[2],ct=l/2+b[0]*gs*st,_t=o/2-b[1]*xs*st,St=l/2+j[0]*gs*tt,vt=o/2-j[1]*xs*tt,bt=l/2+nt[0]*gs*ft,Ct=o/2-nt[1]*xs*ft,Qt=(St-ct)*(Ct-_t)-(bt-ct)*(vt-_t);if(!Qt||Qt>0&&!vh)return;let Bt=Math.max(0,Math.ceil(Math.min(ct,St,bt)-.5)),be=Math.min(l-1,Math.floor(Math.max(ct,St,bt)-.5)),he=Math.max(0,Math.ceil(Math.min(_t,vt,Ct)-.5)),ht=Math.min(o-1,Math.floor(Math.max(_t,vt,Ct)-.5));if(Bt>be||he>ht)return;Fo++;let Et=1/Qt,Ee=(vt-Ct)*Et,pe=(bt-St)*Et,gt=(Ct-_t)*Et,Jt=(ct-bt)*Et,Gt=Ee*st+gt*tt-(Ee+gt)*ft,te=pe*st+Jt*tt-(pe+Jt)*ft,Q=0,Ci=0,Ii=0,Pi=0;if(ri>=0){let ee=(J,at,Kt)=>at*b[J]*st+Kt*j[J]*tt-(at+Kt)*nt[J]*ft;Q=ee(3+ri,Ee,gt),Ci=ee(3+ri,pe,Jt),Ii=ee(4+ri,Ee,gt),Pi=ee(4+ri,pe,Jt)}for(let ee=he;ee<=ht;ee++)for(let J=Bt;J<=be;J++){let at=J+.5-bt,Kt=ee+.5-Ct,ji=at*Ee+Kt*pe,Qi=at*gt+Kt*Jt,Nn=1-ji-Qi;if(ji<0||Qi<0||Nn<0)continue;let Un=ji*st+Qi*tt+Nn*ft,Li=ee*l+J;if(Un*re<=u[Li])continue;let ai=1/Un,yh=ji*st*ai,Mh=Qi*tt*ai,Sh=Nn*ft*ai;for(let ae=0;ae<R;ae++)Dn[ae]=b[3+ae]*yh+j[3+ae]*Mh+nt[3+ae]*Sh;let vs=0;if(ri>=0){let ae=Dn[ri],_s=Dn[ri+1];vs=Math.max(Math.hypot((Q-ae*Gt)*ai,(Ii-_s*Gt)*ai),Math.hypot((Ci-ae*te)*ai,(Pi-_s*te)*ai)),a!=="road"&&(vs=Math.min(vs,1.6*Math.sqrt(Math.abs((Q-ae*Gt)*(Pi-_s*te)-(Ci-ae*te)*(Ii-_s*Gt)))*ai*1.6+1e-9))}if(a==="road"&&(Dn[3]=b[6]),Z[3]=1,!xh(Dn,vs))continue;let $e=Li*3;if(a==="ombra"){if(f[Li])continue;f[Li]=1}if(Lt){let ae=Z[3];h[$e]=Ht(h[$e],Z[0],ae),h[$e+1]=Ht(h[$e+1],Z[1],ae),h[$e+2]=Ht(h[$e+2],Z[2],ae)}else u[Li]=Un,h[$e]=Z[0],h[$e+1]=Z[1],h[$e+2]=Z[2]}},Jr=b=>{let j=new Float32Array(3+R);j[0]=B[b*3],j[1]=B[b*3+1],j[2]=B[b*3+2];for(let nt=0;nt<R;nt++)j[3+nt]=M[b*R+nt];return j},_h=(b,j)=>{let nt=(-m-b[2])/(j[2]-b[2]),st=new Float32Array(b.length);for(let tt=0;tt<st.length;tt++)st[tt]=b[tt]+(j[tt]-b[tt])*nt;return st[2]=-m,st};a==="ombra"&&f.fill(0);let Ji=l/2/gs*1.02,Ki=o/2/xs*1.02;for(let b=0;b<w.length;b+=3){let j=w[b]*3,nt=w[b+1]*3,st=w[b+2]*3,tt=B[j+2],ft=B[nt+2],ct=B[st+2];if(tt>-m&&ft>-m&&ct>-m||B[j]>-tt*Ji&&B[nt]>-ft*Ji&&B[st]>-ct*Ji||B[j]<tt*Ji&&B[nt]<ft*Ji&&B[st]<ct*Ji||B[j+1]>-tt*Ki&&B[nt+1]>-ft*Ki&&B[st+1]>-ct*Ki||B[j+1]<tt*Ki&&B[nt+1]<ft*Ki&&B[st+1]<ct*Ki)continue;let _t=[Jr(w[b]),Jr(w[b+1]),Jr(w[b+2])];if(a==="obj"&&_t[0][11]>20.5){let vt=[0,1,2].map(ht=>v[nt+ht]-v[j+ht]),bt=[0,1,2].map(ht=>v[st+ht]-v[j+ht]),Ct=Math.abs(vt[1]*bt[2]-vt[2]*bt[1]),Qt=Math.abs(vt[2]*bt[0]-vt[0]*bt[2]),Bt=Math.abs(vt[0]*bt[1]-vt[1]*bt[0]),[be,he]=Qt>Math.max(Ct,Bt)?[0,2]:Ct>Bt?[2,1]:[0,1];[j,nt,st].forEach((ht,Et)=>{_t[Et][6]=v[ht+be]*.45,_t[Et][7]=v[ht+he]*.45})}if(tt<=-m&&ft<=-m&&ct<=-m){Oo(..._t);continue}let St=[];for(let vt=0;vt<3;vt++){let bt=_t[vt],Ct=_t[(vt+1)%3],Qt=bt[2]<=-m,Bt=Ct[2]<=-m;Qt&&St.push(bt),Qt!==Bt&&St.push(_h(bt,Ct))}for(let vt=1;vt+1<St.length;vt++)Oo(St[0],St[vt],St[vt+1])}this.conta[a]=(this.conta[a]||0)+Fo}};var yt={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},ls=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,Xl=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${yt.lightDecl} ${yt.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,Yl=ls+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,$l=`in vec4 aCol; in vec2 aUv; ${yt.lightDecl} ${yt.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,Zl=ls+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,Jl=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${yt.lightDecl} ${yt.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,Kl=ls+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",jl=`in vec4 aRoad; uniform float uC; ${yt.lightDecl} ${yt.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,Ql=ls+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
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
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,tc=`in vec4 aTint; ${yt.lightDecl} ${yt.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,ec=ls+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,ic=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,nc=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var Ft={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},Er=16,Tr=.336,lo=[0,.272,0],sc=[0,Tr,.412],rc=[0,Tr,-.578],co=.172,Ar=[.088,1.045,.168],ac=.435,oc=.445,wr=[.185,.475,0],lc=.3,cc=.275,Rr=[.204,.95,-.562],hc=.88;var Sn=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],ce=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],ho=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],uo=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],cs=c=>ce(c,1/(Math.hypot(...c)||1));var bi=(c,t)=>[c[0]+t[0],c[1]+t[1],c[2]+t[2]];var fc=[];function dc(c){c.forEach((t,e)=>{let i=new Dt;i.setAttribute("position",new ot(t.P,3)),i.setAttribute("normal",new ot(t.N,4,!0)),i.setAttribute("aBone",new ot(t.S,4)),i.setIndex(new ot(t.I,1)),i.boundingSphere=new qe(new A(0,.9,0),1.6),fc[e]=i})}var fo=(c=0)=>fc[c],qd=`
in vec2 aBone; uniform mat4 uB[${Er}]; ${yt.lightDecl} ${yt.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Xd=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; ${yt.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 o=vec4(col*vFog.a+vFog.rgb,1.); }`,Yd=`in vec2 aBone; uniform mat4 uB[${Er}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,$d="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",Ei=class{constructor(t,e){this.group=new Oe,this.bones=new Float32Array(Er*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null}},this.mat=new Rt({glslVersion:Ut,vertexShader:qd,fragmentShader:Xd,uniforms:this.u,side:Nt}),this.mesh=new Pt(fo(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new xe(0,1,0,0)},uK:t.shadowK},this.shadow=new Pt(fo(1),new Rt({glslVersion:Ut,vertexShader:Yd,fragmentShader:$d,uniforms:this.su,transparent:!0,depthWrite:!1,side:Nt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:ss,stencilRef:0,stencilZPass:ns})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new A(...qi(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new A(.12,.125,.135),new A(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new A(1,1,1),...Zd(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=Jd(t.numero??"",t.nome||"")}lontano(t){let e=fo(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,n=0,s=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/Tr*t)%(2*Math.PI),this.stand+=(n-this.stand)*Math.min(1,t*2.5);let r=this.bones,a=this.phase,l=this.stand,o=this.build,h=Math.sin(a)*(.012+.05*l)*Math.min(1,i/50),u=Math.abs(Math.sin(a))*.012*l,f=(N,q,V,et,K)=>{let D=N*16;r[D]=V[0],r[D+1]=V[1],r[D+2]=V[2],r[D+3]=0,r[D+4]=et[0],r[D+5]=et[1],r[D+6]=et[2],r[D+7]=0,r[D+8]=K[0],r[D+9]=K[1],r[D+10]=K[2],r[D+11]=0,r[D+12]=q[0],r[D+13]=q[1],r[D+14]=q[2],r[D+15]=1},d=-Math.sin(a)*.14*l,p=Math.cos(d),m=Math.sin(d),g=N=>[N[0]*p-N[1]*m,N[0]*m+N[1]*p,N[2]],x=g([1,0,0]),v=g([0,1,0]),_=[0,0,1];f(Ft.telaio,[0,0,0],x,v,_);let y=(N,q,V)=>{let et=Math.cos(q),K=Math.sin(q);f(V,g(N),x,[v[0]*et,v[1]*et,K],[-v[0]*K,-v[1]*K,et])};y(rc,-this.wheel,Ft.ruotaA),y(sc,-this.wheel,Ft.ruotaP),y(lo,-a,Ft.guarnitura);let S=Ar[1]+l*.085+u,w=Ar[2]-l*.2,I=hc+l*.16+Math.min(.12,e*0),U=h*.6,F=[0,Math.sin(I),-Math.cos(I)],W=[0,Math.cos(I),Math.sin(I)],Y=(...N)=>{for(let q of N)r.fill(0,q*16,q*16+15)},C=h*.9,E=[Math.cos(C),Math.sin(C),0],T=cs(Sn(F,ce(E,ho(F,E)))),R=uo(E,T),M=[U,S,w];f(Ft.busto,M,ce(E,o),T,ce(R,o));let B=N=>bi(M,bi(bi(ce(E,N[0]*o),ce(T,N[1])),ce(R,N[2]*o))),P=B([0,.588,-.018]),k=.16+l*.05,H=Math.cos(k),L=Math.sin(k);f(Ft.testa,P,[1,0,0],[0,H,-L],[0,L,H]);for(let[N,q,V,et,K]of[[-1,Ft.cosciaS,Ft.gambaS,Ft.piedeS,Math.PI],[1,Ft.cosciaD,Ft.gambaD,Ft.piedeD,0]]){let D=a+K,G=g([N*.105,lo[1]-Math.cos(D)*co,Math.sin(D)*co]),O=.16-.26*Math.cos(D-.5)*.5-l*.05,$=Math.cos(O),rt=Math.sin(O),z=bi(G,[0,.088*$+.098*rt,.098*$-.088*rt]);f(et,z,[1,0,0],[0,$,-rt],[0,rt,$]);let it=bi(M,[N*Ar[0]*(.7+.3*o),-.012,.004]),Z=uc(it,z,ac*1,oc,[N*.05,.25,-1]);Cr(f,q,it,Z,o),Cr(f,V,Z,z,.55+.45*o)}for(let[N,q,V]of[[-1,Ft.braccioS,Ft.avambrS],[1,Ft.braccioD,Ft.avambrD]]){let et=B([N*wr[0],wr[1]-.03,wr[2]+.004]),K=g([N*Rr[0],Rr[1],Rr[2]]),D=uc(et,K,lc,cc,[N*.75,-.55,.25]);Cr(f,q,et,D,.6+.4*o),Cr(f,V,D,K,1)}this.firstPerson&&Y(Ft.busto,Ft.testa,Ft.braccioS,Ft.braccioD)}place(t,e,i,n,s,r,a){let l=this.group;l.position.set(t,e,i),l.rotation.set(Math.atan(r),Math.atan2(-n,-s),a,"YXZ"),l.scale.setScalar(this.size);let o=Math.hypot(1,r),h=-n*r/o,u=1/o,f=-s*r/o;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function uc(c,t,e,i,n){let s=Sn(t,c),r=Math.hypot(...s),a=ce(s,1/r);r=Math.min(r,(e+i)*.9995);let l=(e*e-i*i+r*r)/(2*r),o=Math.sqrt(Math.max(0,e*e-l*l)),h=cs(Sn(n,ce(a,ho(n,a))));return bi(c,bi(ce(a,l),ce(h,o)))}function Cr(c,t,e,i,n){let s=cs(Sn(e,i)),r=cs(Sn([1,0,0],ce(s,s[0]))),a=uo(r,s);c(t,e,ce(r,n),s,ce(a,n))}var qi=c=>{let t=parseInt(c.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function Zd(c){let t=([r,a,l])=>.2126*r**2.2+.7152*a**2.2+.0722*l**2.2,e=[c.maglia,...c.motivo?[c.maglia2]:[]].map(r=>t(qi(r))),i=r=>{let a=t(qi(r));return Math.min(...e.map(l=>(Math.max(a,l)+.05)/(Math.min(a,l)+.05)))},n=["#ffffff","#111214","#ffd21a","#c8102e"].sort((r,a)=>i(a)-i(r))[0],s=t(qi(n))<.4;return[n,s?"#ffffff":"#111214"].map(r=>new A(...qi(r)))}function Jd(c,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(c).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[s,r]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(s,r,3,0,7),i.fill();i.restore();let n=new zi(e);return n.colorSpace=Gi,n.anisotropy=4,n}var Ir=(c,t)=>({...c,nome:(c.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var bn={value:0},Kd=`in vec4 aC; ${yt.lightDecl} uniform float uLit; uniform highp float uTempo; ${yt.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,jd="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",Qd=[0,0,1,1],At=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,n,s,r,a=0,l=Qd){let o=this.p.length/3;this.p.push(...t,...e,...i,...n);for(let h=0;h<4;h++)this.n.push(...s),this.c.push(r[0],r[1],r[2],a);this.u.push(l[0],l[1],l[2],l[1],l[2],l[3],l[0],l[3]),this.i.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,i,n,s,r,a){this.quad([t,e,r],[n,e,r],[n,s,r],[t,s,r],[0,0,1],a),this.quad([n,e,i],[t,e,i],[t,s,i],[n,s,i],[0,0,-1],a),this.quad([n,e,r],[n,e,i],[n,s,i],[n,s,r],[1,0,0],a),this.quad([t,e,i],[t,e,r],[t,s,r],[t,s,i],[-1,0,0],a),this.quad([t,s,r],[n,s,r],[n,s,i],[t,s,i],[0,1,0],a)}tubo(t,e,i=7,n=0){let s=this.p.length/3,r=this.i.length,a=null;t.forEach(({p:l,a:o,b:h=o},u)=>{let f=mc(pc(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));a=mc(a?pc(a,gc(f,tp(a,f))):po(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=po(f,a);for(let p=0;p<i;p++){let m=p/i*2*Math.PI,g=Math.cos(m)*o,x=Math.sin(m)*h;this.p.push(l[0]+a[0]*g+d[0]*x,l[1]+a[1]*g+d[1]*x,l[2]+a[2]*g+d[2]*x),this.n.push(0,0,0),this.c.push(...e,n),this.u.push(0,0)}});for(let l=0;l<t.length-1;l++)for(let o=0;o<i;o++){let h=s+l*i+o,u=s+l*i+(o+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(s,r)}palla(t,e,i,n=0,s=8,r=5,a=Math.PI){let l=this.p.length/3,o=this.i.length;for(let h=0;h<=r;h++)for(let u=0;u<s;u++){let f=a*h/r,d=u/s*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,n),this.u.push(0,0)}for(let h=0;h<r;h++)for(let u=0;u<s;u++){let f=l+h*s+u,d=l+h*s+(u+1)%s;this.i.push(f,d,f+s,d,d+s,f+s)}this.liscia(l,o)}liscia(t,e){let i=this.p,n=this.n;for(let s=e;s<this.i.length;s+=3){let[r,a,l]=[this.i[s]*3,this.i[s+1]*3,this.i[s+2]*3],o=po([i[a]-i[r],i[a+1]-i[r+1],i[a+2]-i[r+2]],[i[l]-i[r],i[l+1]-i[r+1],i[l+2]-i[r+2]]);for(let h of[r,a,l])for(let u=0;u<3;u++)n[h+u]+=o[u]}for(let s=t*3;s<n.length;s+=3){let r=Math.hypot(n[s],n[s+1],n[s+2])||1;for(let a=0;a<3;a++)n[s+a]/=r}}mesh(t,e,i={}){let n=new Dt;n.setAttribute("position",new qt(this.p,3)),n.setAttribute("normal",new qt(this.n,3)),n.setAttribute("aC",new qt(this.c,4)),n.setAttribute("uv",new qt(this.u,2)),n.setIndex(this.i);let s=new Pt(n,i.mat||new Rt({glslVersion:Ut,vertexShader:Kd,fragmentShader:jd,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:bn},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??Vi,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(s.renderOrder=6),s}},pc=(c,t)=>[c[0]-t[0],c[1]-t[1],c[2]-t[2]],gc=(c,t)=>[c[0]*t,c[1]*t,c[2]*t],tp=(c,t)=>c[0]*t[0]+c[1]*t[1]+c[2]*t[2],po=(c,t)=>[c[1]*t[2]-c[2]*t[1],c[2]*t[0]-c[0]*t[2],c[0]*t[1]-c[1]*t[0]],mc=c=>gc(c,1/(Math.hypot(...c)||1));function se(c,t,e,i=4){let n=document.createElement("canvas");n.width=c,n.height=t,e(n.getContext("2d"),c,t);let s=new zi(n);return s.colorSpace=Gi,s.anisotropy=i,s}var Xt=(c,t,e=!0)=>`${c} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,mo=c=>{c.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},Be=(c,t,e=0,i=0)=>(c.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),c.rotation.y=Math.atan2(-t.tx,-t.tz),c);function go(c,t,e,i,n){let s=xt(t,e),r=(s.width||6)/2+.9,a=new At,l=[.043,.341,.643],o=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-r-.55:r,d=f+.55;a.box(f,-.8,-.28,d,5.1,.28,o);for(let p=0;p<5;p++)a.box(f-.012,p,-.292,d+.012,p+.5,.292,l)}a.box(-r-.55,5.1,-.3,r+.55,6.45,.3,l),a.quad([-r-.4,5.2,.312],[r+.4,5.2,.312],[r+.4,6.35,.312],[-r-.4,6.35,.312],[0,0,1],[1,1,1],1),a.quad([r+.4,5.2,-.312],[-r-.4,5.2,-.312],[-r-.4,6.35,-.312],[r+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=se(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Xt(700,92),u.fillText(i,f/2,n?d*.42:d*.53,f-60),n&&(u.font=Xt(600,34),u.fillText(n,f/2,d*.8,f-80))});return Be(a.mesh(c,h),s)}function xc(c,t,e,i,n,s=1){let r=xt(t,e);s<0&&(r.tx=-r.tx,r.tz=-r.tz);let a=new At,l=[.55,.57,.59];a.box(-.035,-.6,-.03,.035,1.55,.03,l),a.box(-.36,1.2,0,.36,1.98,.04,l),a.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let o=n>=.03,h=se(192,208,(u,f,d)=>{u.fillStyle=o?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Xt(600,44),u.fillText("km",f/2,40),u.font=Xt(700,92),u.fillText(String(i),f/2,100,f-30),u.font=Xt(600,44),u.fillText(`${(n*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return Be(a.mesh(c,h),r,(r.width||6)/2+1.35,0)}function xo(c,t){let e=se(256,72,(n,s,r)=>{n.font=Xt(600,40);let a=Math.min(s-8,n.measureText(c).width+(t?n.measureText(" "+t).width*.8:0)+36);n.fillStyle="rgba(38,40,43,.78)",n.beginPath(),n.roundRect((s-a)/2,8,a,52,6),n.fill(),n.fillStyle="#fff",n.textBaseline="middle",n.textAlign="left";let l=(s-a)/2+18;if(n.fillText(c,l,36),t){let o=n.measureText(c+" ").width;n.font=Xt(500,32),n.fillStyle="#c4c9ce",n.fillText(t,l+o,37)}}),i=new Jn(new yn({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function vc(c){let t=()=>{let i=new At;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>se(4,4,()=>{});return[t().mesh(c,e()),t().mesh(c,e(),{alpha:!0,decal:!0,side:Nt}),xo("","")]}var ep=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function Ie(c,t,e,i,n,s,r,a=1.15){c.font=Xt(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(a,n/c.measureText(t).width);c.save(),c.translate(e,i+s*.05),c.scale(l,1),c.fillText(t,0,0),c.restore()}function Pr(c,t,e,i,n){let s=t.fondo==="#0b57a4";c.fillStyle=s?"#fff":"#0b57a4",c.beginPath(),c.roundRect(e,i,n,n,n*.14),c.fill(),Ie(c,"P",e+n/2,i+n/2,n,n*.92,s?"#0b57a4":"#fff")}function _c(c,t,e,i,n,s){c.strokeStyle=s,c.lineWidth=Math.max(2,n*.1),c.lineJoin=c.lineCap="round",c.beginPath(),c.moveTo(t,e);for(let[r,a]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])c.lineTo(t+i*r,e+n*.6*a);c.stroke()}function En(c,t,e,i,n,s){let r=ep[(t%4+4)%4],a=r.segno==="P",l=n/s;if(c.save(),c.beginPath(),c.rect(e,i,n,s),c.clip(),c.fillStyle=r.fondo,c.fillRect(e,i,n,s),l>4){let o=a?s*.74:0,h=s*.13;a&&(Pr(c,r,e+h*2,i+h,o),Pr(c,r,e+n-h*2-o,i+h,o));let u=o+h*4,f=n-2*u,d=r.corto.join(" ");t%4===0?(Ie(c,r.corto[0],e+n*.27,i+s/2,n*.47,s*.86,r.testo),Ie(c,r.corto[1],e+n*.76,i+s/2,n*.42,s*.86,r.forte)):Ie(c,d,e+n/2,i+s/2,f,s*.86,r.testo)}else if(l<1)a?(Pr(c,r,e+n*.29,i+s*.09,n*.42),Ie(c,r.righe[0],e+n/2,i+s*.5,n*.88,s*.155,r.testo,1),Ie(c,r.righe[1],e+n/2,i+s*.65,n*.88,s*.17,r.testo,1),c.fillStyle=r.testo,c.fillRect(e,i+s*.8,n,s*.2),Ie(c,r.sotto||"P",e+n/2,i+s*.9,n*.84,s*.13,r.fondo,1)):(_c(c,e+n*.08,i+s*.22,n*.84,s*.17,r.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>Ie(c,h,e+n/2,i+s*(.42+u*.125),n*.86,s*.135,u>1?r.forte:r.testo,1)),c.fillStyle=r.testo,c.fillRect(e,i+s*.875,n,s*.125),Ie(c,r.sotto,e+n/2,i+s*.9375,n*.92,s*.07,r.fondo,1));else{let o=r.sotto?s*.23:0,h=s-o,u=a?Math.min(h*.7,n*.27):0,f=a?e+n*.05+u:e,d=e+n-f;a?Pr(c,r,e+n*.045,i+(h-u)/2,u):(c.globalAlpha=.3,_c(c,e,i+h*.6,n,h*.72,r.forte),c.globalAlpha=1),Ie(c,r.righe[0],f+d/2,i+h*.29,d*.9,h*.44,r.testo),Ie(c,r.righe[1],f+d/2,i+h*.72,d*.9,h*.44,r.forte),o&&(c.fillStyle=r.testo,c.fillRect(e,i+h,n,o),Ie(c,r.sotto,e+n/2,i+h+o/2,n*.93,o*.78,r.fondo==="#ffcc00"?"#ffcc00":r.fondo))}c.restore()}var yc={poster:c=>[c%2*512,Math.floor(c/2)*256,512,256],manifesto:c=>[c*256,512,256,384],transenna:c=>[c*256,900,256,100]},Mc=c=>{for(let t of Object.values(yc))for(let e=0;e<4;e++)En(c,e,...t(e))},Tn=(c,t)=>{let[e,i,n,s]=yc[c]((t%4+4)%4),r=1.5;return[(e+r)/1024,1-(i+s-r)/1024,(e+n-r)/1024,1-(i+r)/1024]};var Pe=c=>{let t=Math.sin(c*127.1+11.7)*43758.5453;return t-Math.floor(t)},hs=c=>{let t=(c||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function Ic(c){let t=Math.max(1,Math.round(4/c.ds)),e=[],i=[],n=c.length,s=c.closed&&n<2500,r=u=>Math.max(0,Math.min(c.n-1,Math.round(u/c.ds))),a=u=>c.G[r(u)]>.035;if(c.circuito){for(let u=60,f=0;u<n-60;u+=270){let d=r(u);c.F[d]&On||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(s){for(let u of[.1,.36,.62,.87])i.push({s:n*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<n-60;f++){let d=r(u);!(c.F[d]&On)&&c.T[d]!==qo.sterrato&&i.push({s:u,v:f}),u+=c.F[d]&Fn?130:(a(u)?190:330)+Pe(f)*90}for(let u=115,f=0;u<n-70;f++){let d=Math.round(r(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*c.ds,m=p%1e3;d<c.n-8*t&&m>26&&m<974&&!(c.F[d]&(On|Fn))&&e.push({i:d,s:p,v:e.length,lato:Pe(f+50)<.68?1:-1}),u=p+(a(p)?210:340)+Pe(f+9)*110}let l=u=>{let f=u*c.ds%1e3;return u>0&&u<c.n-8*t&&f>26&&f<974&&!(c.F[u]&(On|Fn))},o=e.slice(),h=0;for(let u=0;u+1<o.length;u++){let f=o[u].i,d=o[u+1].i;if((d-f)*c.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,l(p)&&(e.push({i:p,s:p*c.ds,v:1e3+h,pub:h%4,lato:Pe(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var Lr="#0b57a4",Sc="#f7c600",Dr="#c8102e",Ti="#1b1d1f",bc="#f3efe4";function fe(c,t,e,i,n,s,r,a=1.25){c.font=Xt(700,s),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let l=Math.min(a,n/c.measureText(t).width);c.save(),c.translate(e,i),c.scale(l,1),c.fillText(t,0,0),c.restore()}function ii(c,t,e,i,n,s,r,a=1){c.font=Xt(700,s),c.textAlign="left",c.textBaseline="middle";let l=[...t],o=l.map(d=>c.measureText(d).width),h=o.reduce((d,p)=>d+p,0),u=Math.min(1.35,n/h),f=-h/2;c.save(),c.translate(e,i),c.scale(u,1),c.fillStyle=c.strokeStyle=r,c.lineJoin="round",l.forEach((d,p)=>{let m=Pe(p*3+a*17),g=Pe(p*5+a*31);c.save(),c.translate(f+o[p]/2,(m-.5)*s*.07),c.rotate((g-.5)*.1),c.lineWidth=s*(.02+.035*m),c.globalAlpha=.9+.1*g,c.fillText(d,-o[p]/2,0),c.strokeText(d,-o[p]/2,0),c.restore(),f+=o[p]}),c.restore()}var yo=(c,t,e,i)=>{c.beginPath(),c.moveTo(t,e+i),c.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),c.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),c.fill()},Ec=(c,t,e,i,n)=>{for(let s=0;s<9;s++){let r=t+i*(s+.5)/9,a=c.createLinearGradient(r-i/18,0,r+i/18,0);a.addColorStop(0,"rgba(60,54,44,0)"),a.addColorStop(.5,`rgba(60,54,44,${.06+.07*Pe(s)})`),a.addColorStop(1,"rgba(60,54,44,0)"),c.fillStyle=a,c.fillRect(r-i/18,e,i/9,n)}},_e=1024,Pc={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},Xi=c=>{let[t,e,i,n]=Pc[c],s=1.5;return[(t+s)/_e,1-(e+n-s)/_e,(t+i-s)/_e,1-(e+s)/_e]};function ip(c){return se(_e,_e,t=>{let e=(r,a)=>{let[l,o,h,u]=Pc[r];t.save(),t.beginPath(),t.rect(l,o,h,u),t.clip(),t.translate(l,o),a(h,u),t.restore()},i=(r,a,l)=>{t.fillStyle=r,t.fillRect(0,0,a,l)};e("c0",(r,a)=>{i(Lr,r,a),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,r-26,a-26,18),t.stroke(),c?(fe(t,"FORZA",r/2,58,r-90,62,"#fff"),fe(t,c+"!",r/2,139,r-66,132,"#fff",1.5)):fe(t,"FORZA!",r/2,a/2+6,r-80,170,"#fff",1.5)}),e("c1",(r,a)=>{i(Sc,r,a),t.fillStyle=Ti;for(let l of[0,r-58]){t.save(),t.beginPath(),t.rect(l,0,58,a),t.clip();for(let o=-80;o<a+60;o+=54)t.beginPath(),t.moveTo(l,o+58),t.lineTo(l+58,o),t.lineTo(l+58,o+27),t.lineTo(l,o+85),t.fill();t.restore()}c?(fe(t,"VAI",r/2,60,330,76,Ti),fe(t,c,r/2,145,r-142,128,Ti,1.5)):fe(t,"VAI COS\xCC",r/2,a/2+6,r-150,170,Ti,1.5)}),e("c2",(r,a)=>{i("#fbfaf6",r,a),["#0a8a4e","#fbfaf6",Dr].forEach((l,o)=>{t.fillStyle=l,t.fillRect(o*r/3,a-30,r/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,a-32,r,2),c?(fe(t,`DAI ${c}`,r/2,62,r-44,104,Dr,1.4),fe(t,"DAI DAI DAI!",r/2,142,r-60,78,Ti,1.3)):fe(t,"DAI DAI DAI!",r/2,a/2-8,r-60,150,Dr,1.5)}),e("c3",(r,a)=>{i("#e6408f",r,a),t.fillStyle="rgba(255,255,255,.16)";for(let l=0;l<12;l++){t.beginPath(),t.moveTo(r/2,a*1.2);let o=Math.PI*(1+l/12),h=o+Math.PI/24;t.lineTo(r/2+Math.cos(o)*600,a*1.2+Math.sin(o)*600),t.lineTo(r/2+Math.cos(h)*600,a*1.2+Math.sin(h)*600),t.fill()}c?(fe(t,"GRANDE",r/2,58,r-110,72,"#fff"),fe(t,c,r/2,143,r-56,134,"#fff",1.5)):fe(t,"SPINGI!",r/2,a/2+6,r-80,170,"#fff",1.5)}),e("l0",(r,a)=>{i(bc,r,a),Ec(t,0,0,r,a),c?(ii(t,c,r/2,50,r-40,92,"#14509a",2),ii(t,"NON MOLLARE",r/2,120,r-60,62,"#14509a",5)):ii(t,"NON MOLLARE",r/2,a/2+4,r-40,112,"#14509a",2)}),e("l1",(r,a)=>{i(bc,r,a),Ec(t,0,0,r,a),c?(ii(t,"TUTTI CON",r/2-30,42,r-190,60,Ti,7),ii(t,c,r/2,110,r-40,92,"#b3122a",9),t.fillStyle="#b3122a",yo(t,r-62,42,24)):ii(t,"SEI TUTTI NOI",r/2,a/2+4,r-40,108,"#b3122a",9)}),e("arco",(r,a)=>{i("#fbfaf6",r,a),t.fillStyle=Lr,t.fillRect(0,0,r,11),t.fillRect(0,a-11,r,11),fe(t,c?`${c}, SEI TUTTI NOI!`:"NON SI MOLLA!",r/2,a/2+5,r-60,112,Lr,1.4)});let n=c?[["W",c],[c,null],["SPINGI",c],["DAI",c]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],s=[["#ffffff",Dr],["#ffd6e6","#b3122a"],["#ffe14a",Ti],["#d9f1ff","#14509a"]];n.forEach(([r,a],l)=>e("m"+l,(o,h)=>{i(s[l][0],o,h);let u=s[l][1];a?(ii(t,r,o/2,48,o-60,72,u,l+3),ii(t,a,o/2,118,o-26,84,u,l+13)):(ii(t,r,o/2,56,o-26,88,u,l+3),t.fillStyle=u,yo(t,o/2,126,26))})),[[Lr,"#fff"],[Sc,Ti]].forEach(([r,a],l)=>e("b"+l,(o,h)=>{i(r,o,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),fe(t,c||(l?"VAI!":"FORZA"),o/2+16,h/2+5,o-96,116,a,1.5)}))},4)}var np=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],sp=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],rp=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],vo=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function ap(c){return se(_e,_e,t=>{let e=_e/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",np.forEach((i,n)=>{let s=n?i:c;if(!s)return;let r=n%4*e,a=Math.floor(n/4)*e;if(t.save(),t.beginPath(),t.rect(r+2,a+2,e-4,e-4),t.clip(),t.translate(r+e/2,a+e/2),s==="\u2665")yo(t,0,4,84);else if(s==="^"){t.lineWidth=30;for(let l of[-70,0,70])t.beginPath(),t.moveTo(-84,l+34),t.lineTo(0,l-26),t.lineTo(84,l+34),t.stroke()}else t.font=Xt(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(s).width),1.06),t.fillText(s,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*_e,Math.random()*_e,1+Math.random()*3,1+Math.random()*7)},8)}var ye=[1,1,1],An=[.6,.62,.64],op=[.62,.5,.36],lp=(c,t,e,i,n,s,r,a=1)=>{c.quad([t,e,s],[i,e,s],[i,n,s],[t,n,s],[0,0,1],ye,a,r),c.quad([i,e,s-.03],[t,e,s-.03],[t,n,s-.03],[i,n,s-.03],[0,0,-1],ye,a,r)};function Lc(c,t,e,i,n,s,r,a,l=9){for(let o=0;o<l;o++){let h=o/l,u=(o+1)/l,f=m=>t+(i-t)*m,d=m=>r[0]+(r[2]-r[0])*m,p=6+a;c.quad([f(h),e,s],[f(u),e,s],[f(u),n,s],[f(h),n,s],[0,0,1],ye,p,[d(h),r[1],d(u),r[3]]),c.quad([f(u),e,s-.02],[f(h),e,s-.02],[f(h),n,s-.02],[f(u),n,s-.02],[0,0,-1],ye,p,[d(1-u),r[1],d(1-h),r[3]])}}var Fr=c=>[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255),Tc=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(Fr),Ac=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(Fr),wc=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(Fr),Rc=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(Fr);function Nr(c,t,e,i,n,s,r=1){let a=n==="lato"?0:2+Math.min(.98,s),l=x=>Pe(i*13+x),o=Tc[Math.floor(l(1)*Tc.length)],h=Ac[(i*4+Math.floor(l(2)*3))%Ac.length],u=wc[(i*2+Math.floor(l(3)*2))%wc.length],f=Rc[Math.floor(l(4)*Rc.length)],d=.94+.12*l(5),p=.92+.2*l(6),m=(x,v,_)=>[t+x*p,v*d,e+_],g=(x,v,_)=>c.tubo(x,v,_,a);for(let x of[-1,1])g([{p:m(x*.1,.1,0),a:.052},{p:m(x*.095,.48,.02),a:.062},{p:m(x*.085,.9,0),a:.088}],u,6),g([{p:m(x*.1,.05,-.08),a:.045},{p:m(x*.105,.045,.06),a:.05},{p:m(x*.11,.03,.17),a:.03}],[.9,.9,.88],5);g([{p:m(0,.84,0),a:.175,b:.12},{p:m(0,1.02,0),a:.165,b:.115},{p:m(0,1.24,0),a:.2,b:.125},{p:m(0,1.4,0),a:.205,b:.105},{p:m(0,1.47,0),a:.1,b:.075}],h,8),g([{p:m(0,1.44,0),a:.052},{p:m(0,1.56,.01),a:.05}],o,6),c.palla(m(0,1.645,.015),[.088,.115,.1],o,a),c.palla(m(0,1.668,-.008),[.099,.115,.108],f,a,8,3,Math.PI*.52);for(let x of[-1,1]){let[v,_]=n==="su"?[[x*.33,1.58,.03],[x*(.27+.12*l(7)),1.86,.07]]:n==="cartello"?[[x*.31,1.5,.1],[x*.3,1.8,.13]]:n==="mani"?[[x*.27,1.22,.14],[x*.045,1.38,.3]]:x===r?[[x*.31,1.4,.1],[x*.37,1.64,.12]]:[[x*.25,1.17,.05],[x*.19,1.02,.18]];g([{p:m(x*.185,1.39,0),a:.058},{p:m(...v),a:.045}],h,6),g([{p:m(...v),a:.042},{p:m(..._),a:.033}],o,5),c.palla(m(_[0],_[1]+.035,_[2]),[.042,.05,.036],o,a,5,4)}}var _o=(c,t,e,i=-.1,n=.035,s=An)=>c.box(t-n,-.5,i-n,t+n,e,i+n,s),cp={cartellone(c,t,e){let i=Math.min(t*.05,t*3.25),n=i+3.2;_o(c,i+.35,2.05),_o(c,n-.35,2.05),c.box(i-.04,.7,-.055,n+.04,2.13,-.012,An),c.quad([i,.74,.005],[n,.74,.005],[n,2.09,.005],[i,2.09,.005],[0,0,1],ye,1,Xi("c"+e%4)),c.quad([n,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[n,2.09,-.15],[0,0,-1],ye,1,Xi("c"+(e+1)%4))},lenzuolo(c,t,e){let i=t*1.65;Nr(c,i-1.6,-.06,e*7+1,"lato",0,1),Nr(c,i+1.6,-.06,e*7+2,"lato",0,-1),Lc(c,i-1.36,.86,i+1.36,1.72,.05,Xi("l"+e%2),.45),e%3&&Nr(c,i+.2,-.75,e*7+3,"su",Pe(e))},tifosi(c,t,e){let i=3+e%2;for(let n=0;n<i;n++){let s=t*(.45+n*.78),r=(Pe(e*5+n)-.5)*.7,a=Pe(e*3+n),l=n===1||n===3&&e%3===0;if(Nr(c,s,r,e*11+n,l?"cartello":Pe(e+n*7)<.55?"su":"mani",a),l){let h=r+.16,u=Xi("m"+(e+n)%4),f=4+Math.min(.98,a);c.quad([s-.46,1.74,h],[s+.46,1.74,h],[s+.46,1.74+.6,h],[s-.46,1.74+.6,h],[0,0,1],ye,f,u),c.quad([s+.46,1.74,h-.012],[s-.46,1.74,h-.012],[s-.46,1.74+.6,h-.012],[s+.46,1.74+.6,h-.012],[0,0,-1],op,2+Math.min(.98,a))}}},bandiere(c,t,e){for(let i=0;i<2;i++){let n=t*(.7+i*1.7),s=Xi("b"+(e+i)%2);_o(c,n-.36,3.5,0,.018,[.2,.21,.22]);let a=7,l=o=>.72*(o>.82?Math.sqrt(Math.max(0,1-((o-.82)/.18)**2))*.8+.2:1);for(let o=0;o<a;o++){let h=o/a,u=(o+1)/a,f=m=>.62+2.86*m,d=m=>s[0]+(s[2]-s[0])*m,p=m=>n-.34+l(m);for(let m of[1,-1]){let g=[[n-.34,f(h),m*.006],[p(h),f(h),m*.006],[p(u),f(u),m*.006],[n-.34,f(u),m*.006]],x=m>0?g:[g[1],g[0],g[3],g[2]],v=c.p.length/3;c.quad(...x,[0,0,m],ye,6.4);let _=(I,U)=>s[3]-(s[3]-s[1])*(m>0?I:1-I),y=l(h)/.72,S=l(u)/.72,w=m>0?[[d(h),_(0)],[d(h),_(y)],[d(u),_(S)],[d(u),_(0)]]:[[d(h),_(y)],[d(h),_(0)],[d(u),_(0)],[d(u),_(S)]];c.u.splice(v*2,8,...w.flat())}}}}},Cc=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function Dc(c,t,e,i,n,s=r=>Xi("c"+(e+r+4)%4)){for(let r=-1;r<=1;r++){let a=r*2.36,l=a-1.14,o=a+1.14,h=s(r);c.box(l,1.02,-.02,o,1.07,.02,An);for(let u of[l,o-.04])c.box(u,0,-.02,u+.04,1.04,.02,An),c.box(u,0,-.27,u+.04,.035,.27,An);lp(c,l+.05,.14,o-.05,1,.035,h),c.quad([o-.05,.14,-.035],[l+.05,.14,-.035],[l+.05,1,-.035],[o-.05,1,-.035],[0,0,-1],ye,1,h)}}var Mo=[.4,.43,.46],hp=[.52,.55,.58];function Nc(c,t,e,i,n,s){c.quad([t,e,0],[i,e,0],[i,n,0],[t,n,0],[0,0,1],ye,1,s);let r=.07;c.box(t-r,e-r,-.12,i+r,n+r,-.015,hp)}function up(c,t,e){let i=t*3.1,n=[.36,.39,.42];Nc(c,i-3,2.1,i+3,5.1,Tn("poster",e));for(let s of[-1.9,1.9])c.box(i+s-.11,-.8,-.34,i+s+.11,5,-.12,n);for(let s of[-2,0,2])c.box(i+s-.02,5.17,-.1,i+s+.02,5.3,.62,n),c.box(i+s-.16,5.22,.5,i+s+.16,5.31,.7,[.9,.9,.86])}function fp(c,t,e){let i=t*1.7;Nc(c,i-1.6,.8,i+1.6,2.4,Tn("poster",e));for(let n of[-1.1,1.1])c.box(i+n-.04,-.5,-.2,i+n+.04,2.35,-.12,Mo)}function dp(c,t,e){let i=t*.75,n=Tn("manifesto",e),s=Tn("manifesto",e+1);c.box(i-.68,.42,-.1,i+.68,2.52,.1,Mo),c.box(i-.45,-.4,-.08,i+.45,.42,.08,Mo),c.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],ye,1,n),c.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],ye,1,s)}function pp(c,t){Dc(c,0,0,0,0,e=>Tn("transenna",t+e+4))}var Xe=null;function Uc(c,t){let e=hs(t);if(Xe?.N===e)return Xe;Xe?.tc.dispose(),Xe?.tv.dispose(),Xe={N:e,tc:ip(e),tv:ap(e),tp:Xe?.tp||se(_e,_e,Mc,8)};for(let i of[Xe.tc,Xe.tv,Xe.tp])c.renderer.initTexture(i);return Xe}var Ur=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:n,tc:s,tv:r,tp:a}=Uc(t,i);this.N=n;let l=()=>{let f=new At;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],ye,1),f},o=l().mesh(t.light,s,{lit:.74}),h=l().mesh(t.light,r,{alpha:!0,decal:!0,side:Nt});this.mc=o.material,this.mv=h.material;let u=l().mesh(t.light,a,{lit:.72});this.mp=u.material;for(let f of[o,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,n=this.w.posti.size;if(i===this.qui&&n===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=n,this.ep=this.w.epoch;let s=this.route.length,r=a=>this.route.closed?Math.min(Math.abs(a),s-Math.abs(a)):Math.abs(a);this.cura("s",this.piano.scritte,130,170,t,e,r,a=>this.scritta(a,e)),this.cura("c",this.piano.cart,330,380,t,e,r,a=>{let l=this.w.posti.get(a.v);return l?this.cartello(a,l,e):null})}cura(t,e,i,n,s,r,a,l){for(let o of e){let h=t+o.v,u=this.vivi.get(h),f=a(o.s-s);if(u&&(f>n||u.dir!==r)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=l(o);d&&(d.dir=r,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let n=this.N?sp:rp,s=n[e%n.length],r=s.length*4,a=3.3*s.length,l=xt(this.route,t).width||6,o=l>5?Math.min(3.1,l*.44):Math.min(3.1,l*.8),h=l>5?1.35:0,u=[],f=new At,d=this.route,p=d.length;for(let v=0;v<=r;v++){let _=t+i*a*v/r;_=d.closed?(_%p+p)%p:Math.max(0,Math.min(p,_));let y=xt(d,_),S=y.tx*i,w=y.tz*i;for(let I of[-o/2,o/2])u.push([y.x-w*(h+I),y.y+.012+(y.flags&Fn?.04:0),y.z+S*(h+I)])}let m=u[0],g=vo[e%vo.length];for(let v=0;v<r;v++){let _=s[v>>2],y=_%4/4,S=1-(Math.floor(_/4)+1)/4,w=v%4/4,I=[y,S+w/4,y+.25,S+(w+.25)/4],U=[u[v*2],u[v*2+1],u[v*2+3],u[v*2+2]].map(F=>[F[0]-m[0],F[1]-m[1],F[2]-m[2]]);f.quad(...U,[0,1,0],_===9?[.86,.16,.24]:_===0||s.length<3?g:vo[0],1,I)}let x=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return x.position.set(...m),x}cartello({i:t,s:e,v:i,pub:n},[s,r,a],l){let o=xt(this.route,e),h=new At,u=l*s,f=(o.width||6)/2;if(l<0&&(o.tx=-o.tx,o.tz=-o.tz),n!==void 0){let p=Be((r===1?pp(h,n):r===3?up(h,u,n):r===4?dp(h,u,n):fp(h,u,n),h.mesh(this.w.light,null,{mat:this.mp})),o,u*(f+(r===1?.55:r===3?1.5:.75)),a-o.y);return p.rotation.y-=u*(r===1?Math.PI/2:.2),p}if(r===2){let p=f+.95;for(let m of[-1,1])h.box(m*p-.05,-.8,-.05,m*p+.05,5.95,.05,An);return Lc(h,-p+.05,4.75,p-.05,5.85,.06,Xi("arco"),.35,14),Be(h.mesh(this.w.light,null,{mat:this.mc}),o,0,0)}if(r===1){Dc(h,u,i);let p=Be(h.mesh(this.w.light,null,{mat:this.mc}),o,u*(f+.55),a-o.y);return p.rotation.y-=u*Math.PI/2,p}cp[Cc[i%Cc.length]](h,u,i);let d=Be(h.mesh(this.w.light,null,{mat:this.mc}),o,u*(f+.75),a-o.y);return d.rotation.y-=u*.2,d}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose()}};ue.enabled=!1;var wn=c=>new A(...qi(c)),So=(c,t)=>wn(c).multiplyScalar(t),Fc="palmride.nitida.",Oc="palmride.ritmo";for(let c of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+c)}catch{}var Bc=c=>{try{return localStorage.getItem(c)}catch{return null}},zc=(c,t)=>{try{localStorage.setItem(c,t)}catch{}},bo=(c,t=1)=>(c.format=Mr,c.wrapS=c.wrapT=Bi,c.magFilter=es,c.minFilter=is,c.generateMipmaps=!0,c.anisotropy=t,c),mp=(c,t)=>c.groupOrder-t.groupOrder||c.renderOrder-t.renderOrder||c.z-t.z||c.id-t.id,kc=c=>new Promise(t=>setTimeout(t,c)),Eo=class{constructor(t,e,{quality:i="auto",rate:n="auto",hz:s=60}={}){this.call=e,this.canvas=t;let r=this.renderer=new os({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});r.outputColorSpace=Yn,r.autoClear=!1,r.info.autoReset=!1,r.shadowMap.enabled=!1,r.setOpaqueSort(mp),r.debug.checkShaderErrors=!1,this.scene=new xi,this.scene.matrixWorldAutoUpdate=!0,this.camera=new ki(56,1.6,.3,46e3),this.noise=bo(new Kn(null,256,256)),this.fac=bo(new $n(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,dc(f.corpi)});let a=f=>({value:f}),l=()=>new A;this.light={uSun:a(l()),uSunCol:a(l()),uSky:a(l()),uGnd:a(l()),uFog:a(l()),uFogSun:a(l()),uFogK:a(new dt)},this.shadowK=a(.4),this.night=a(0),this.shared={light:this.light,shadowK:this.shadowK};let o=(f,d,p,m={})=>new Rt({glslVersion:Ut,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},...m});this.matObj=o($l,Zl,{uFac:a(this.fac),uNight:this.night}),this.festa=a(new A(0,0,.03)),this.tempo=bn,this.gente=bo(new Re,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=fi,this.matFolla=o(Jl,Kl,{uMap:a(this.gente),uTempo:bn,uFesta:this.festa}),this.matFar=o(tc,ec,{uNoise:a(this.noise),uOff:a(new dt)}),this.sky=new Pt(gp(),new Rt({glslVersion:Ut,vertexShader:ic,fragmentShader:nc,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:a(l()),uHor:a(l()),uDisc:a(l()),uNoise:a(this.noise),uT:a(0),uCloud:a(0)},side:Mn,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=o,this.U=a,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=r.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=Bo(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new zo,this.rhythm.hz=s,this.regia=new ko,this.rate=n,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=Kr[t]||Kr.mattina,i=Ho(t),n=this.light;this.lightName=t,this.sunV=i,n.uSun.value.set(i.x,i.y,i.z),n.uSunCol.value.copy(So(...e.sun)),n.uSky.value.copy(So(...e.sky)),n.uGnd.value.copy(So(...e.gnd)),n.uFog.value.copy(wn(e.fog)),n.uFogSun.value.copy(wn(e.fogSun)),n.uFogK.value.set(...e.haze);let s=this.sky.material.uniforms;s.uTop.value.copy(wn(e.top)),s.uHor.value.copy(wn(e.hor)),s.uDisc.value.copy(wn(e.disc)),s.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,n]=(Bc(Oc)||"").split("@"),s=this.rate==="auto"&&Date.now()-n<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:s,tentativi:s===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let r=+Bc(Fc+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,r||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,n=this.canvas;(n.width!==Math.floor(t*this.scale)||n.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=Ic(t),this.quote=t.H,this.firma=i;let n=++this.epoch,s=t.frame,r=this.sunV,a=h=>Float64Array.from(h),l={n:t.n,ds:t.ds,known:t.known,X:a(t.X),Z:a(t.Z),H:a(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F)},o=2*Math.PI*6378137/2**17;return this.C=o*s.k,this.cx0=(s.mx0+Math.PI*6378137)/o,this.cy0=(Math.PI*6378137-s.my0)/o,this.avvio=this.call("world",{epoch:n,lon0:s.lon0,lat0:s.lat0,route:l,sun:{dx:-r.x/Math.hypot(r.x,r.z),dz:-r.z/Math.hypot(r.x,r.z),cot:r.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,n){let s=++this.turno,r=async()=>{for(;s===this.turno&&!n();)await kc(400);return s!==this.turno};await this.trame;let a=`${+!!t.zone.length}${+!!t.circuito}`;if((this.provini||={})[a]||(this.provini[a]=i(this,t),await this.renderer.compileAsync(this.provini[a],this.camera)),await r())return!1;this.setLight(e),await this.start(t);let l=xt(t,0);this.camera.position.set(l.x-l.tx*5,l.y+2,l.z-l.tz*5),this.camera.lookAt(l.x+l.tx*9,l.y+1,l.z+l.tz*9);let o=!1;for(let h=0;h<2e3;h++){if(await r())return!1;if(this.stream(l.x,l.z,l.tx,l.tz),this.integrate(1),this.fresh.length){if(!o&&this.cells.size>2&&(o=!0,await this.renderer.compileAsync(this.scene,this.camera),s!==this.turno))return!1;this.carica()}if(this.missing===0&&this.orizzonte&&!this.ready.length)return!0;await kc(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new xe),i=this.deposito||=new xi;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let s of t.meshes)this.scene.remove(s),s.geometry.dispose(),s.material!==this.matObj&&s.material!==this.matFolla&&(s.material.uniforms.uMap.value=null,this.liberi[s.renderOrder===10?"suolo":"strada"].push(s.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,n=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);n.length<10?n.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,n){if(!this.route||!this.C)return;let s=Math.ceil(this.radius/this.C)+1,r=Math.floor(t/this.C+this.cx0),a=Math.floor(e/this.C+this.cy0),l=[];for(let f=-s;f<=s;f++)for(let d=-s;d<=s;d++){let p=r+d,m=a+f,[g,x]=this.cellCenter(p,m),v=g-t,_=x-e,y=Math.hypot(v,_);if(y>this.radius+this.C*.4)continue;let S=p+"/"+m;this.cells.has(S)||this.pending.has(S)||l.push([y<this.C?y-1e4:y*(1.25-.55*(v*i+_*n)/(y||1)),p,m,S])}l.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of l){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let m=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:m}).then(g=>{if(m!==this.epoch){g.bitmap?.close?.();return}if(this.volo--,g.error||g.stale){this.pending.delete(p),g.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,g])})}let o=0;for(let f of l)this.pending.has(f[3])||o++;this.missing=o+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,m]=f.split("/"),[g,x]=this.cellCenter(+p,+m);Math.hypot(g-t,x-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240||!this.far&&u-this.farKo>2e4)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+n*120;this.call("far",{x:d,z:p,epoch:f}).then(m=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!m.error&&!m.stale&&!m.fail?this.setFar(m):this.farKo=performance.now())})}}setFar(t){let e=new Dt;e.setAttribute("position",new ot(t.P,3)),e.setAttribute("normal",new ot(t.N,4,!0)),e.setAttribute("aTint",new ot(t.C,4,!0)),e.setIndex(new ot(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new Pt(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),Hc(this.far)}get orizzonte(){return!!this.far||!!this.farAt&&!this.farBusy}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,n]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?n.bitmap.close?.():this.addCell(i,n)}}tela(t){let e=t.bitmap.width,n=this.liberi.tele.get(e)?.pop();return n?n.source.data=t.bitmap:(n=new Re(t.bitmap),n.flipY=!1,n.premultiplyAlpha=!0,n.generateMipmaps=!0,n.minFilter=is,n.magFilter=es),n.anisotropy=t.dist<26?4:this.tier?2:1,n.needsUpdate=!0,n}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},n=e.C,s=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let r=1e9,a=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let m=e.ground.P[p];m<r&&(r=m),m>a&&(a=m)}let l=new qe(new A(n/2,(r+a)/2+8,n/2),Math.hypot(n*.72,(a-r)/2+24)),o=p=>(p%72+72)%72,h=(p,m,g)=>{p.boundingSphere=l;let x=new Pt(p,m);x.position.set(e.ox,0,e.oz),x.renderOrder=g,x.frustumCulled=!1,Hc(x),this.scene.add(x),i.meshes.push(x),this.fresh.push(x)},u=new Dt;u.setAttribute("position",new ot(e.ground.P,3)),u.setAttribute("normal",new ot(e.ground.N,4,!0)),u.setAttribute("aTint",new ot(e.ground.C,4,!0)),u.setIndex(new ot(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(Xl,Yl,{uMap:f(null),uNoise:f(this.noise),uC:f(n),uOff:f(new dt)},{side:Nt});if(d.uniforms.uMap.value=s,d.uniforms.uC.value=n,d.uniforms.uOff.value.set(o(e.ox),o(e.oz)),h(u,d,10),e.objects){let p=e.objects,m=new Dt;m.setAttribute("position",new ot(p.P,3)),m.setAttribute("normal",new ot(p.N,4,!0)),m.setAttribute("aCol",new ot(p.C,4,!0)),m.setAttribute("aUv",new ot(p.U,2)),m.setIndex(new ot(p.I,1)),h(m,this.matObj,2)}if(e.folla){let p=e.folla,m=new Dt;m.setAttribute("position",new ot(p.P,3)),m.setAttribute("normal",new ot(p.N,4,!0)),m.setAttribute("aCol",new ot(p.C,4,!0)),m.setAttribute("aUv",new ot(p.U,2)),m.setIndex(new ot(p.I,1)),h(m,this.matFolla,1)}if(e.road){let p=e.road,m=new Dt;m.setAttribute("position",new ot(p.P,3)),m.setAttribute("normal",new ot(p.N,4,!0)),m.setAttribute("aRoad",new ot(p.A,4)),m.setIndex(new ot(p.I,1));let g=this.liberi.strada.pop()||this.mk(jl,Ql,{uMap:f(null),uNoise:f(this.noise),uC:f(n)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});g.uniforms.uMap.value=s,g.uniforms.uC.value=n,h(m,g,4)}if(e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,...m]of e.posti)this.posti.set(p,m);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(zc(Oc,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||zc(Fc+e.goal,e.scale.toFixed(2))))}};function Hc(c){c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1}function gp(){let c=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];c.forEach((s,r)=>{let a=s*Math.PI/180;for(let l=0;l<=t;l++){let o=l/t*2*Math.PI;if(e.push(Math.cos(a)*Math.cos(o)*10,Math.sin(a)*10,Math.cos(a)*Math.sin(o)*10),r&&l){let h=r*(t+1)+l,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let n=new Dt;return n.setAttribute("position",new qt(e,3)),n.setIndex(i),n}var Vc=(c,t,e)=>new ot(c,t,e),Rn=class{constructor(t,e,i,n,s,{raggio:r=420,vicino:a=60}={}){this.w=t,this.max=e,this.raggio2=r*r,this.vicino2=a*a,this.o=s,this.gruppo=new Oe,this.gruppo.position.set(s.x,s.y,s.z),this.parti=[i,n].map((l,o)=>{let h=new Hi;for(let[m,g,x,v]of l.attributi)h.setAttribute(m,Vc(g,x,v));h.setIndex(Vc(l.indici,1));let u=o?this.parti0.D:[new Float32Array(e*4),new Float32Array(e*4)],f=o?this.parti0.A:u.map(m=>{let g=new _i(m,4);return g.setUsage(io),g});h.setAttribute("iA",f[0]),h.setAttribute("iB",f[1]),h.instanceCount=0;let d=new Pt(h,l.materiale);d.frustumCulled=!1,d.renderOrder=o?5:0,this.gruppo.add(d);let p={g:h,m:d,D:u,A:f};return o||(this.parti0=p),p}),t.scene.add(this.gruppo),this.gruppo.updateMatrixWorld(!0),this.gruppo.matrixAutoUpdate=!1,this.vicine=[],this.lontane=[]}inizia(){let t=this.w.camera,e=t.matrixWorld.elements;this.vicine.length=this.lontane.length=0,this.cx=t.position.x-this.o.x,this.cy=t.position.y-this.o.y,this.cz=t.position.z-this.o.z;let i=Math.hypot(e[8],e[10])||1;this.dx=-e[8]/i,this.dz=-e[10]/i}metti(t,e,i,n,s,r,a,l,o=!0){let h=t-this.cx,u=i-this.cz,f=h*h+u*u,d=h*this.dx+u*this.dz;f>this.raggio2||d<-4||f>200&&d*d<f*.27||(o&&f<this.vicino2?this.vicine:this.lontane).push(t,e,i,n,s,r,a,l)}fine(){let[t,e]=this.parti0.D,i=Math.min(this.max,(this.vicine.length+this.lontane.length)/8),n=Math.min(i,this.vicine.length/8),s=0;for(let r of[this.vicine,this.lontane])for(let a=0;a<r.length&&s<i;a+=8,s++)for(let l=0;l<4;l++)t[s*4+l]=r[a+l],e[s*4+l]=r[a+4+l];if(this.parti[0].g.instanceCount=i,this.parti[1].g.instanceCount=n,this.parti[0].m.visible=i>0,this.parti[1].m.visible=n>0,i)for(let r of this.parti0.A)r.needsUpdate=!0}dispose(){this.w.scene.remove(this.gruppo);for(let{g:t,m:e}of this.parti)t.dispose(),e.material.dispose()}},Or=(c,t,e=1)=>new Rt({glslVersion:Ut,vertexShader:t,fragmentShader:`precision mediump float; uniform float uK2; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK2*${e.toFixed(2)}); }`,side:Nt,uniforms:{uSun:c.light.uSun,uK2:c.shadowK},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:ss,stencilRef:0,stencilZPass:ns}),Br="uniform vec3 uSun; void main(){ vec3 p=position, n=normal; posa(p,n); float d=max(0.,p.y-iA.y); vec4 w=modelMatrix*vec4(p,1.); w.xyz-=uSun*(d/max(uSun.y,.12)); w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }";var xp=.93,vp=.49,_p=1.43,yp=1.155;function Gc(c=!1){let t=[],e=[],i=[],n=(l,o,h,u=!0)=>{let f=c?Math.min(4,o):o,d=c?[h[0],h[h.length-1]]:h,p=t.length/3;if(d.forEach(([y,S,w,I,U,F],W)=>{let Y=W&&d[W-1][5]!==F&&W<d.length-1;for(let C=0;C<(Y?2:1);C++)for(let E=0;E<f;E++){let T=(E+.5)/f*2*Math.PI;t.push(S+Math.sin(T)*I,y,w+Math.cos(T)*U),e.push(l,Y&&!C?d[W-1][5]:F,0,0)}if(W)for(let C=0;C<f;C++){let E=p-f+C,T=p-f+(C+1)%f;i.push(E,T,E+f,T,T+f,E+f)}p+=(Y?2:1)*f}),c||!u)return;let m=t.length/3,[g,x,v,,,_]=d[d.length-1];t.push(x,g+.012,v),e.push(l,_,0,0);for(let y=0;y<f;y++)i.push(m-f+y,m-f+(y+1)%f,m)};n(0,6,[[.86,0,0,.165,.12,2],[1.02,0,0,.16,.115,1],[1.38,0,0,.205,.12,1],[1.48,0,-.005,.085,.07,1]]),n(0,6,[[1.46,0,0,.055,.058,0],[1.6,0,.018,.076,.092,0],[1.71,0,.012,.088,.106,5],[1.79,0,-.004,.052,.066,5]]);for(let[l,o]of[[-1,1],[1,3]]){let h=l*.095;n(o,5,[[.47,h,.004,.058,.062,0],[.64,h,0,.098,.102,2],[.93,h*.95,0,.104,.114,2]]),n(o+1,5,[[.07,h,-.012,.04,.044,3],[.32,h,-.016,.056,.064,3],[.5,h,.002,.058,.062,0]],!1),n(o+1,4,[[0,h,.05,.06,.175,4],[.1,h,.01,.05,.11,4]]);let u=l*.215;n(o+4,4,[[1.14,u*1.07,0,.044,.048,0],[1.25,u*1.04,0,.064,.068,1],[1.4,u*.94,0,.064,.07,1],[1.475,u*.8,0,.04,.052,1]]),n(o+5,4,[[.84,u*1.1,.005,.03,.04,0],[1.155,u*1.07,0,.044,.048,0]],!1)}let s=t.length/3,r=new Float32Array(s*3);for(let l=0;l<i.length;l+=3){let[o,h,u]=[i[l]*3,i[l+1]*3,i[l+2]*3],f=[0,1,2].map(m=>t[h+m]-t[o+m]),d=[0,1,2].map(m=>t[u+m]-t[o+m]),p=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]];for(let m of[o,h,u])for(let g=0;g<3;g++)r[m+g]+=p[g]}let a=new Int8Array(s*4);for(let l=0;l<s;l++){let o=Math.hypot(r[l*3],r[l*3+1],r[l*3+2])||1;for(let h=0;h<3;h++)a[l*4+h]=r[l*3+h]/o*127}return{P:Float32Array.from(t),N:a,S:Uint8Array.from(e),I:Uint16Array.from(i)}}var Yc=`in vec4 aP, iA, iB; const float AN=${xp}, GI=${vp}, SP=${_p}, GO=${yp};
vec3 gira(vec3 p, float y, float s, float c){ p.y-=y; return vec3(p.x, y+p.y*c-p.z*s, p.y*s+p.z*c); }
void posa(inout vec3 p, inout vec3 n){ int L=int(aP.x+.5); float a=iB.y, g=iB.z, f=iB.x+((L==3||L==4||L==7||L==8)?3.14159:0.), s, c;
 if(L>0&&L<5){ float t=-(.10+.72*sin(f))*a; if(L==2||L==4){ float k=(.20+1.15*max(0.,cos(f)))*a; s=sin(k); c=cos(k); p=gira(p,GI,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,AN,s,c); n=gira(n,0.,s,c); }
 else if(L>4){ float t=mix(.75*sin(f)*a,-2.9,g), k=mix(-1.45*a-.12,-.2,g); if(L==6||L==8){ s=sin(k); c=cos(k); p=gira(p,GO,s,c); n=gira(n,0.,s,c); } s=sin(t); c=cos(t); p=gira(p,SP,s,c); n=gira(n,0.,s,c); }
 if(L==0||L>4){ s=sin(.16*a); c=cos(.16*a); p=gira(p,AN,s,c); n=gira(n,0.,s,c); } p.y+=abs(cos(iB.x))*.045*a+max(0.,sin(iB.x*1.3))*.22*step(.5,g); p*=.95+.09*fract(iB.w*3.);
 s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }`,Mp=`${Yc} ${yt.lightDecl} ${yt.fogDecl} uniform vec3 uK[32]; uniform float uM[8]; out vec3 vL; out highp vec2 vR; flat out vec3 vC, vD; flat out float vT;
const vec3 PE[5]=vec3[5](vec3(.93,.75,.62),vec3(.85,.64,.49),vec3(.72,.51,.37),vec3(.49,.33,.23),vec3(.95,.80,.69)), CA[5]=vec3[5](vec3(.13,.10,.08),vec3(.22,.15,.10),vec3(.40,.27,.17),vec3(.10,.09,.09),vec3(.62,.48,.28));
void main(){ int t=int(aP.y+.5), k=int(iB.w); float r=fract(iB.w); vec3 p=position, n=normal; vR=vec2(position.x,position.y); posa(p,n); float m=uM[k]; bool tu=m>3.5; if(tu) m-=4.; vT=t==1?m:0.; vD=uK[k*4+1];
 vC=t==0?PE[int(r*4.99)]:t==5?CA[int(fract(r*13.)*4.99)]:t==1?uK[k*4]:t==2?uK[k*4+2]:t==3?uK[k*4+3]:vec3(.09,.09,.10)+(tu?0.:step(.6,fract(r*29.)))*vec3(.75,.78,.70); if(tu){ if(t==0&&aP.x>.5) vC=aP.x<4.5?uK[k*4+2]:uK[k*4]; else if(t==5) vC=vD; }
 vec4 mv=modelViewMatrix*vec4(p,1.); vL=light(normalize(mat3(modelMatrix)*n)); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Sp=`precision mediump float; in vec3 vL; in highp vec2 vR; flat in vec3 vC, vD; flat in float vT; in vec4 vFog; out vec4 o;
void main(){ vec3 c=vC; if(vT>1.5) c=mix(c,vD,step(abs(vR.y-1.17),.035)); else if(vT>.5) c=mix(c,vD,step(.5,fract(vR.x*10.5+.25))); o=vec4(c*vL*vFog.a+vFog.rgb,1.); }`,Wc=null,qc=null,zr=c=>new A(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255)),Xc=c=>({attributi:[["position",c.P,3],["normal",c.N,4,!0],["aP",c.S,4]],indici:c.I}),Ai=class extends Rn{constructor(t,e,i,n,s){Wc||=Gc(),qc||=Gc(!0);let r=[],a=new Float32Array(8);for(let l=0;l<8;l++){let o=i[Math.min(l,i.length-1)];r.push(zr(o[0]),zr(o[1]),zr(o[2]),zr(o[3])),a[l]=o[4]||0}super(t,e,{...Xc(Wc),materiale:new Rt({glslVersion:Ut,vertexShader:Mp,fragmentShader:Sp,uniforms:{...t.light,uK:{value:r},uM:{value:a}}})},{...Xc(qc),materiale:Or(t,Yc+Br)},n,s)}uno(t,e,i,n,s=0,r=0,a=0,l=0,o=0){this.metti(t,e,i,n,s,r,a,l+Math.min(.99,o))}};var bp=[[[-49.5,0],[-30,-22],[-35,-8],[-35,8],[-30,22],[-13,-13],[-19,0],[-13,13],[7,-21],[11,0],[7,21]],[[-49.5,0],[-31,-21],[-36,-7],[-36,7],[-31,21],[-11,-23],[-16,-7],[-16,7],[-11,23],[6,-7],[4,8]]],ze=(c,t,e)=>c<t?t:c>e?e:c,To=(c,t)=>Math.hypot(c.u-t.u,c.v-t.v),kr=class{constructor(t=Math.random){this.r=t,this.G=[];for(let e of[0,1])bp[e].forEach(([i,n],s)=>this.G.push({s:e,n:s,bu:i,bv:n,u:0,v:0,vu:0,vv:0,dir:0,fase:t()*6,gesto:0}));this.arbitro={u:4,v:6,vu:0,vv:0,dir:0,fase:0},this.palla={u:0,v:0,h:0},this.gol=[0,0],this.t=0,this.inizio(0,!0)}squadra(t){return t?this.G.slice(11):this.G.slice(0,11)}verso(t){return t?-1:1}posto(t){let e=this.verso(t.s),i=this.palla;if(this.stato==="centro")return[Math.min(-1.5,t.bu*.82+(t.n>7?-9:0))*e,t.bv];if(!t.n)return[e*-ze(50.5-Math.max(0,i.u*e)*.16,41,50.5),ze(i.v*.16,-3,3)];let n=this.s===t.s?7:-4;return[ze((t.bu+n)*.86*e+i.u*.52,-50,50),ze(t.bv*.84+i.v*.34,-32.5,32.5)]}inizio(t,e=!1){if(this.stato="centro",this.attesa=e?1.5:7,this.s=t,this.c=this.G[t*11+9],this.volo=null,Object.assign(this.palla,{u:0,v:0,h:0}),e)for(let i of this.G)[i.u,i.v]=this.posto(i)}calcia(t,e,i,n,s){let r=this.palla,a=Math.hypot(t-r.u,e-r.v);this.volo={u0:r.u,v0:r.v,u:t,v:e,t:0,d:Math.max(.15,a/i),alto:n,poi:s,h1:s.h||0},this.c=null}passa(){let t=this.c,e=this.verso(t.s),i=this.squadra(1-t.s),n=null;for(let u of this.squadra(t.s)){if(u===t)continue;let f=To(u,t);if(f<5||f>42||!u.n&&(t.u*e>-20||this.r()<.6))continue;let d=Math.min(9,...i.map(m=>To(m,u))),p=(u.u-t.u)*e*.09+d*.34-Math.abs(f-16)*.05+this.r()*2.4;(!n||p>n[0])&&(n=[p,u,f])}if(!n)return;let[,s,r]=n,a=r/15,l=ze(s.u+s.vu*a*.7,-51,51),o=ze(s.v+s.vv*a*.7,-33,33);if(this.r()<.1+r*.004){let u=this.r()*6.28,f=ze(l+Math.cos(u)*5,-51,51),d=ze(o+Math.sin(u)*5,-33,33),p=this.G.filter(m=>m.s!==t.s).reduce((m,g)=>Math.hypot(g.u-f,g.v-d)<Math.hypot(m.u-f,m.v-d)?g:m);this.calcia(f,d,14,r>24?3.5:.1,{a:p})}else this.calcia(l,o,r>24?17:15,r>24?4:.1,{a:s})}tira(){let t=this.c,e=this.verso(t.s),i=this.r(),n=(this.r()-.5)*6.4,s=Math.hypot(52.5*e-t.u,t.v),r=.34-s*.007;this.tiri=(this.tiri||0)+1,i<r?this.calcia(e*53.6,n,25,.4,{gol:t,h:.2+this.r()*1.7}):i<.74?this.calcia(e*50.8,ze(n,-3,3),24,.3,{a:this.G[(1-t.s)*11],para:!0,h:.9}):this.calcia(e*55.4,(n>0?1:-1)*(4.4+this.r()*5),24,1,{fuori:1-t.s,h:this.r()*2.5})}passo(t){this.t+=t;let e=this.palla,i=null;if(this.volo){let h=this.volo;h.t+=t/h.d;let u=Math.min(1,h.t);if(e.u=h.u0+(h.u-h.u0)*u,e.v=h.v0+(h.v-h.v0)*u,e.h=4*h.alto*u*(1-u)+h.h1*u,u===1){this.volo=null;let f=h.poi;f.gol?(this.gol[f.gol.s]++,this.festa=f.gol,this.stato="gol",this.attesa=7,i="gol"):f.fuori!==void 0?(this.stato="rinvio",this.attesa=2.6,this.s=f.fuori):(this.c=f.a,this.s=f.a.s,this.pensa=f.para?1.6:.5+this.r()*1.5,this.stato="gioco",f.para||(e.h=0))}}this.stato==="gol"&&(this.attesa-=t)<0?this.inizio(1-this.festa.s):this.stato==="centro"&&(this.attesa-=t)<0?(this.stato="gioco",this.pensa=.1):this.stato==="rinvio"&&(this.attesa-=t)<0&&(this.stato="gioco",this.c=this.G[this.s*11],Object.assign(e,{u:-47*this.verso(this.s),v:this.c.v*.5,h:0}),this.c.u=e.u-this.verso(this.s)*.6,this.c.v=e.v,this.pensa=.4);let n=this.c,s=n?this.verso(n.s):0;if(n&&this.stato==="gioco"){this.pensa-=t;let h=Math.hypot(52.5*s-n.u,n.v*1.3);this.pensa<0&&(n.n&&h<27&&this.r()<.62?this.tira():this.passa(),this.c&&(this.pensa=.5))}let r=1-this.s,a=this.stato==="gioco"?this.squadra(r).filter(h=>h.n).sort((h,u)=>(h.u-e.u)**2+(h.v-e.v)**2-(u.u-e.u)**2-(u.v-e.v)**2).slice(0,2):[];for(let h of this.G){let[u,f]=this.posto(h),d=0,p=0,m=this.volo?.poi.a;if(this.stato==="gol")h.s===this.festa.s&&h.n?(u=this.verso(h.s)*46+h.n%4*1.3-2,f=(this.festa.v<0?-1:1)*28+h.n%3*1.5,d=6.2,p=1):(u=h.u*.7,f=h.v,d=1.6);else if(h===n&&this.stato==="gioco")u=h.u+s*9,f=ze(h.v+Math.sin(this.t*.9+h.n)*5+(Math.abs(h.u)>38?-h.v*.25:0),-31,31),d=h.n?5.4:.4;else if(h===m)u=this.volo.u,f=this.volo.v,d=7;else if(a[0]===h)u=e.u-(s||0)*-1.2,f=e.v,d=6.6;else if(a[1]===h)u=e.u+(s||0)*4,f=e.v+2,d=5.4;else{let g=Math.hypot(u-h.u,f-h.v);d=g<.8?0:g<5?1.8:this.stato==="centro"?3.6:4.8}this.muovi(h,u,f,d,t),h.gesto+=(p-h.gesto)*Math.min(1,t*5)}for(let h=0;h<22;h++)for(let u=h+1;u<22;u++){let f=this.G[h],d=this.G[u],p=f.u-d.u,m=f.v-d.v,g=p*p+m*m;if(g<.8&&g>1e-6){let x=Math.sqrt(g),v=(.9-x)*.5;f.u+=p/x*v,f.v+=m/x*v,d.u-=p/x*v,d.v-=m/x*v}}if(n&&this.stato==="gioco"&&this.c===n){e.h=n.n||this.pensa<.4?0:.95;let h=Math.hypot(n.vu,n.vv)||1,u=.55+.25*Math.abs(Math.sin(n.fase));e.u=n.u+n.vu/h*u,e.v=n.v+n.vv/h*u;for(let f of a)if(To(f,e)<1.1&&this.r()<t*.9){this.c=f,this.s=f.s,this.pensa=.6+this.r();break}}let l=this.arbitro,o=Math.hypot(e.u-l.u,e.v-l.v);return this.muovi(l,e.u*.8-6,e.v*.6+8,o>16?5:o>9?2.6:.8,t),i}muovi(t,e,i,n,s){let r=e-t.u,a=i-t.v,l=Math.hypot(r,a),o=l<.4?0:Math.min(n,l*1.6),h=Math.min(1,s*3.2);t.vu+=((l?r/l*o:0)-t.vu)*h,t.vv+=((l?a/l*o:0)-t.vv)*h,t.u+=t.vu*s,t.v+=t.vv*s;let u=Math.hypot(t.vu,t.vv),f=this.palla,p=(u>.7?Math.atan2(t.vv,t.vu):Math.atan2(f.v-t.v,f.u-t.u))-t.dir;p-=Math.round(p/6.2832)*6.2832,t.dir+=p*Math.min(1,s*7),t.corsa=ze(u/5.6,0,1.1),t.fase=(t.fase+s*(u>.2?5.5+u*1.05:0))%(2*Math.PI*10)}};var us=c=>new A(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255));function $c(c,t){let e=new Hi,i=new Float32Array(c*4);for(let n=0;n<i.length;n++){let s=Math.sin(n*78.233+1.7)*43758.5453;i[n]=s-Math.floor(s)}return e.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute("iR",new _i(i,4)),t&&e.setAttribute("iA",new _i(t,3)),e.instanceCount=c,e}var fs=class{constructor(t){this.w=t,this.u={uT:{value:0},uC:{value:[us("#ffffff"),us("#ffffff"),us("#ffffff")]}},this.mesh=new Pt($c(420),new Rt({glslVersion:Ut,side:Nt,uniforms:this.u,vertexShader:`in vec4 iR; uniform highp float uT; uniform vec3 uC[3]; flat out vec3 vC;
void main(){ float f=iR.w*6.283, y=4.+15.*iR.y-uT*(1.7+1.1*iR.w), g=step(y,.04), a=mix(uT*(2.5+6.*iR.w)+f,0.,g), b=mix(uT*(1.5+4.*iR.x),0.,g)+f, s=sin(a), c=cos(a); y=max(y,.04); vec3 q=vec3(position.x*.055,position.y*.10*s,position.y*.10*c); vC=uC[int(iR.w*2.99)]*(.70+.30*abs(c)); s=sin(b); c=cos(b); q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q+vec3((iR.x-.5)*42.+sin(uT*1.3+f)*.7*(1.-g),y,(iR.z-.5)*42.+cos(uT*1.1+f)*.7*(1.-g)),1.); }`,fragmentShader:"precision mediump float; flat in vec3 vC; out vec4 o; void main(){ o=vec4(vC,1.); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.scene.add(this.mesh)}lancia(t,e,i,n,s){this.mesh.position.set(t,e,i),n.forEach((r,a)=>this.u.uC.value[a].copy(us(r))),this.da=s,this.mesh.visible=!0}aggiorna(t){if(!this.mesh.visible)return;let e=Math.max(0,(t-this.da)/1e3);this.u.uT.value=e,e>14&&(this.mesh.visible=!1)}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Cn=class{constructor(t,e,i,n){let r=new Float32Array(i.length*12*3);i.forEach((a,l)=>{for(let o=0;o<12;o++)r.set(a,(l*12+o)*3)}),this.w=t,this.fine=0,this.u={...t.light,uT:{value:0},uA:{value:0},uC:{value:us(n)}},this.mesh=new Pt($c(i.length*12,r),new Rt({glslVersion:Ut,transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:`in vec4 iR; in vec3 iA; uniform highp float uT; uniform float uA; uniform vec3 uC; ${yt.lightDecl} ${yt.fogDecl} out vec2 vU; out vec4 vC;
void main(){ float l=fract(uT*(.085+.035*iR.x)+iR.y), r=mix(.7,6.4,sqrt(l)); vec4 mv=modelViewMatrix*vec4(iA+vec3(l*l*9.+(iR.z-.5)*3.*l,l*15.,l*l*3.+(iR.w-.5)*3.*l),1.); mv.xy+=position.xy*r; fog(mv.xyz); vU=position.xy; vC=vec4(uC*(uSky*.55+uSunCol*.42+.12)*vFog.a+vFog.rgb,uA*smoothstep(0.,.10,l)*(1.-l)*.95); gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in vec2 vU; in vec4 vC; out vec4 o; void main(){ float d=1.-dot(vU,vU); if(d<=0.) discard; o=vec4(vC.rgb,vC.a*d*d); }"})),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=8,this.mesh.position.set(e.x,e.y,e.z),t.scene.add(this.mesh)}accendi(t,e){e>this.fine&&(this.da=e),this.fine=e+t*1e3}aggiorna(t,e){let i=e&&t<this.fine+3e3&&t>=this.da;this.mesh.visible=!!i,i&&(this.u.uT.value=t/1e3%1e3,this.u.uA.value=Math.min(1,(t-this.da)/2500,Math.max(0,(this.fine+3e3-t)/5e3)))}dispose(){this.w.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Ep=[1,1,1],Zc=c=>`${Math.floor(c/60)}:${String(Math.floor(c)%60).padStart(2,"0")}`,Hr=(c,t=0)=>c.toFixed(t).replace(".",","),Vr=[0,1,2,3,4,5,6,7].map(c=>[c%2*896,198+Math.floor(c/2)*78,896,76]),Ao=([c,t,e,i])=>[(c+2)/2048,1-(t+i-2)/512,(c+e-2)/2048,1-(t+2)/512];function Tp(c,t,e){return se(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),m=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${m})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=Xt(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let n=[...c.testo],s=n.map(f=>i.measureText(f).width),r=s.reduce((f,d)=>f+d,0),a=(e-56)/r,l=28,o=c.key==="allianz"?"#16171a":"#6f1222";n.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,m=Math.sin(d*7.3+1)*.5;i.save(),i.translate(l+s[d]*a/2,100+p*9),i.rotate(m*.05),i.scale(a,1),i.fillStyle=i.strokeStyle=o,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-s[d]/2,0),i.strokeText(f,-s[d]/2,0),i.restore(),l+=s[d]*a});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];Vr.forEach(([f,d,p,m],g)=>{if(g%2)En(i,g>>1,f,d,p,m);else{let[x,v,_]=h[g>>1];i.fillStyle=v,i.fillRect(f,d,p,m),i.font=Xt(700,74),i.fillStyle=_,i.textAlign="center",i.textBaseline="middle";let y=i.measureText(x).width,S=y<p*.36?2:1;for(let w=0;w<S;w++)i.save(),i.translate(f+p*(w+.5)/S,d+m/2+4),i.scale(Math.min(1.25,(p/S-50)/y),1),i.fillText(x,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let x=0;x<p;x+=4)i.fillRect(f+x,d,1,m)}),(c.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let m=200+p*150;if(i.fillStyle=f,i.fillRect(1800,m,240,146),i.fillStyle=d,c.key==="allianz")for(let g=0;g<240;g+=60)i.fillRect(1800+g+30,m,30,146);else p&&i.fillRect(1800,m+49,240,48)})},8)}var Ap=[["#8a1538","#ffffff","#f4f3ef","#1b1b1d",0],["#f3f4f5","#2c5aa8","#2c5aa8","#f3f4f5",1],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e88a1f","#ffffff","#b8650f","#e88a1f",0],["#d7e63a","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#4a1220","#ffffff","#23262b","#23262b",0]],wp=[["#f4f4f2","#17181b","#17181b","#f4f4f2",1],["#f2c21a","#1b4f9c","#1b4f9c","#f2c21a",0],["#2f9e58","#ffffff","#1f6e3d","#2f9e58",0],["#e4572e","#ffffff","#a63a1a","#e4572e",0],["#5ec5e8","#17181b","#17181b","#17181b",0],["#ff7a1a","#eef3f3","#23262b","#23262b",2],["#17181b","#ffffff","#23262b","#23262b",0]],ds=class{constructor(t,e,i,n){let s=this.S=Wo(i.key,e.frame,i.y),r=hs(n);this.w=t,this.zone=i,this.N=r,this.ola=null;let a=(P,k,H)=>{let[L,N]=s.mondo(P,k);return[L-s.x,H,N-s.z]},l=(P,k,H,L,N,q,V,et=Ep)=>{let K=[H[0]-k[0],H[1]-k[1],H[2]-k[2]],D=[N[0]-k[0],N[1]-k[1],N[2]-k[2]],G=[K[1]*D[2]-K[2]*D[1],K[2]*D[0]-K[0]*D[2],K[0]*D[1]-K[1]*D[0]],O=Math.hypot(...G)||1;P.quad(k,H,L,N,G.map($=>$/O),et,q,V)},o=new At,h=s.teli[0][3]-s.teli[0][2],u=Math.min(s.teli[0][4],h*s.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[P,k,H,L]of s.teli){let N=jr(s,P,k,u),q=N.length-1;for(let V=0;V<q;V++){let[et,K]=[N[V+1],N[V]],D=O=>(1-O/q)*f/2048,G=[D(V+1),1-190/512,D(V),1-2/512];l(o,a(...et,H),a(...K,H),a(...K,L),a(...et,L),6.28,G),l(o,a(...K,H),a(...et,H),a(...et,L),a(...K,L),0,void 0,[.86,.84,.8])}if(s.key==="filadelfia"&&P!=="W")for(let V=0;V<=q;V+=Math.max(1,Math.round(q/8)))this.palo(o,a(...N[V],0),.05,2.6,L+.12)}let d=[],p=s.key!=="filadelfia";for(let P of p?["N","S"]:["E"])for(let k=0;k<7;k++){let[H,L]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][k],N=p?.52+L:.35,q=jr(s,P,N,62),V=Math.round((.5+H)*(q.length-1)),et=q[V],K=q[Math.min(q.length-1,V+1)],D=q[Math.max(0,V-1)],G=Math.hypot(K[0]-D[0],K[1]-D[1]),O=k%2?1:-1,$=(K[0]-D[0])/G*O,rt=(K[1]-D[1])/G*O,z={olimpico:10.6+(N-.5)/.43*8.9,allianz:13.2+(N-.36)/.54*17.8,filadelfia:2.1}[s.key]+1.3,it=200+150*(k%2),Z=[1802/2048,1-(it+144)/512,2038/2048,1-(it+2)/512],ut=Lt=>Z[0]+(Z[2]-Z[0])*Lt,Mt=Lt=>[et[0]+$*Lt*2.4,et[1]+rt*Lt*2.4];this.palo(o,a(...et,0),.025,z-1.3,z+1.9),P!=="S"&&d.push(a(...K,z-.2));for(let Lt=0;Lt<5;Lt++){let re=Lt/5,Zt=(Lt+1)/5,Se=6.05+.18*Lt;l(o,a(...Mt(re),z+.35),a(...Mt(Zt),z+.35),a(...Mt(Zt),z+1.85),a(...Mt(re),z+1.85),Se,[ut(re),Z[1],ut(Zt),Z[3]]),l(o,a(...Mt(Zt),z+.35),a(...Mt(re),z+.35),a(...Mt(re),z+1.85),a(...Mt(Zt),z+1.85),Se,[ut(Zt),Z[1],ut(re),Z[3]])}}let m=this.tex=Tp(s,r,f);t.renderer.initTexture(m);let g=P=>(P.position.set(s.x,i.y,s.z),t.scene.add(P),P.updateMatrixWorld(!0),P.matrixAutoUpdate=!1,P);this.fermo=g(o.mesh(t.light,m,{lit:.82}));let x=new At,v=55.4,_=36.7,y=[];for(let P=i.a;P<=i.b;P++)y.push(s.locale(e.X[P],e.Z[P]));let S=0,w=(P,k,H,L)=>{let N=Math.hypot(H-P,L-k),q=Math.round(N/8.2),V=(H-P)/N,et=(L-k)/N;for(let K=0;K<q;K++,S++){let D=K/q*N+.06,G=(K+1)/q*N-.06,O=[P+V*D,k+et*D],$=[P+V*G,k+et*G],rt=[(O[0]+$[0])/2,(O[1]+$[1])/2];if(y.some(Mt=>Math.hypot(Mt[0]-rt[0],Mt[1]-rt[1])<2.6))continue;let z=Ao(Vr[S%8]),it=Ao(Vr[(S+3)%8]),Z=[et*.09,-V*.09],ut=(Mt,Lt,re)=>a(Mt[0]+Z[0]*Lt,Mt[1]+Z[1]*Lt,re);l(x,ut(O,1,.08),ut($,1,.08),ut($,1,.98),ut(O,1,.98),1,z),l(x,ut($,-1,.08),ut(O,-1,.08),ut(O,-1,.98),ut($,-1,.98),1,it),l(x,ut(O,1,.98),ut($,1,.98),ut($,-1,.98),ut(O,-1,.98),0,void 0,[.14,.15,.17])}};w(-v+5,_,v-5,_),w(v,_-5,v,-_+5),w(v-5,-_,-v+5,-_),w(-v,-_+5,-v,_-5);let I={allianz:1.1,olimpico:1.3,filadelfia:1}[s.key],U=(P,k,H)=>!y.some(L=>Math.hypot(L[0]-P,L[1]-k)<H),F=[],W=0;for(let P=0;P<8;P++){let H=Array.from({length:61},(N,q)=>Go(s.dentro,P,q/60)),L=H[0];for(let N=1;N<=60;N++){let q=H[N],V=Math.hypot(q[0]-L[0],q[1]-L[1]);if(V<6.4)continue;let et=[(q[0]+L[0])/2,(q[1]+L[1])/2],K=[(q[0]-L[0])/V,(q[1]-L[1])/V],D=[K[1],-K[0]],G=et[0]*D[0]+et[1]*D[1]>0?-1:1,O=[D[0]*G,D[1]*G];if(W++,W%2&&U(...et,4.4)){let $=(it,Z)=>a(it[0]+O[0]*.06,it[1]+O[1]*.06,Z),rt=Ao(Vr[W%8]),z=O[0]*K[1]-O[1]*K[0]>0?[q,L]:[L,q];l(x,$(z[0],.16),$(z[1],.16),$(z[1],I-.14),$(z[0],I-.14),1,rt,[.8,.8,.8])}W%5===0&&U(et[0]+O[0]*.9,et[1]+O[1]*.9,2.3)&&F.push([et[0]+O[0]*.9,et[1]+O[1]*.9,Math.atan2(-O[1],-O[0])]),L=q}}this.led=g(x.mesh(t.light,m,{lit:.3}));let Y=s.key==="allianz"?wp:Ap;if(s.key==="olimpico")for(let P of[-14,14])F.push([P-6.8,-47.6,1.4,6],[P+7.2,-48.4,1.7,6]);this.addetti=F,this.partita=new kr,this.nomi=s.key==="allianz"?"BIANCONERI":"GRANATA",this.gente=new Ai(t,23+F.length,Y,{x:s.x,y:i.y-.115,z:s.z},{raggio:330,vicino:75}),this.dir=P=>{let k=Math.cos(P),H=Math.sin(P);return Math.atan2(k*s.ux+H*s.vx,k*s.uz+H*s.vz)},F.forEach(P=>{let k=a(P[0],P[1],0);P.c=[k[0],k[2],this.dir(P[2])]});let C=new At;C.palla([0,0,0],[.13,.13,.13],[.97,.97,.97],0,9,6),this.pallone=g(C.mesh(t.light,m,{lit:.75})),this.pallone.matrixAutoUpdate=!0;let E=new At,T=.15;for(let P=0;P<8;P+=2){let k=H=>[Math.cos(H/8*6.2832)*T,0,-Math.sin(H/8*6.2832)*T];E.quad([0,0,0],k(P),k(P+1),k(P+2),[0,1,0],[.1,.2,.07])}this.macchia=g(E.mesh(t.light,m,{lit:0,decal:!0})),this.macchia.matrixAutoUpdate=!0,this.P=a,this.boato=0,this.prima=0,this.fumo=new Cn(t,{x:s.x,y:i.y,z:s.z},d,s.key==="allianz"?"#e9ecef":"#a3283f"),this.tela=se(384,224,()=>{},4),this.tela.generateMipmaps=!0;let R=new At,M={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[s.key],B=M[2]*1.17;for(let P of[-1,1]){let k=P*M[0],H=(G,O,$=0)=>a(k+P*$,G,O),L=[[M[2],M[1]],[-M[2],M[1]],[-M[2],M[1]+B],[M[2],M[1]+B]].map(([G,O])=>H(-G*P,O));l(R,...L,1,[0,0,1,1]);let N=.35,q=[[M[2]+N,M[1]-N],[-M[2]-N,M[1]-N],[-M[2]-N,M[1]+B+N],[M[2]+N,M[1]+B+N]],V=G=>q.map(([O,$])=>H(-O*P,$,G)),et=V(.05),K=V(.75),D=[.15,.16,.18];l(R,...et,0,void 0,D),l(R,K[1],K[0],K[3],K[2],0,void 0,D);for(let G=0;G<4;G++){let O=(G+1)%4;l(R,et[O],et[G],K[G],K[O],0,void 0,D)}if(s.key==="filadelfia")for(let G of[-4.6,4.6])this.palo(R,H(G,0,.4),.16,0,M[1])}this.schermi=g(R.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,n,s){t.box(e[0]-i,n,e[2]-i,e[0]+i,s,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),n=i<420;if(this.fermo.visible!==n)for(let a of this.tutto())a.visible=n;if(this.fumo.aggiorna(e,n),!n)return t.boato=0,!1;!this.saluto&&t.state==="corsa"&&(this.saluto=!0,this.fumo.accendi(16,e));{let a=Math.min(.1,Math.max(0,(e-this.prima)/1e3));this.prima=e,this.gioca(a)}t.boato=this.boato;let s=this.w.festa.value,r=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(s.z+=(.015+.075*r*r+.2*this.boato-s.z)*.05,this.ola!==null){let a=(e-this.ola)/7e3;a>2?(this.ola=null,s.y=0):(s.x=a%1,s.y=.62*Math.min(1,a*6,(2-a)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}tutto(){return[this.fermo,this.led,this.schermi,this.gente.gruppo,this.pallone,this.macchia]}gioca(t){let e=this.partita,i=this.gente,n=this.P,s=e.gol[0];e.passo(t)==="gol"&&(this.nostro=e.gol[0]>s,this.segna=this.prima,this.boato=this.nostro?1:.2,this.nostro&&(this.ola=this.segna+2500,this.fumo.accendi(15,this.segna))),this.boato=Math.max(0,this.boato-t/7),i.inizia(),e.G.forEach((h,u)=>{let f=n(h.u,h.v,0);i.uno(f[0],0,f[2],this.dir(h.dir),h.fase,h.corsa,h.gesto,h.n?h.s:2+h.s,(u*.61+.07)%1)});let r=e.arbitro,a=n(r.u,r.v,0);i.uno(a[0],0,a[2],this.dir(r.dir),r.fase,r.corsa,0,4,.33),this.addetti.forEach((h,u)=>i.uno(h.c[0],0,h.c[1],h.c[2],0,0,0,h[3]||5,(u*.37+.11)%1)),i.fine();let l=e.palla,o=n(l.u,l.v,0);this.pallone.position.set(this.S.x+o[0],this.zone.y+.02+l.h,this.S.z+o[2]),this.macchia.position.set(this.S.x+o[0],this.zone.y-.09,this.S.z+o[2])}schermo(t){let e=this.tela.image,i=e.getContext("2d"),n=384,s=224,r=t.corto,a=r?t.t-t.tGiro:t.t,l=(m,g,x,v,_,y,S="left",w=700)=>{i.font=Xt(w,v),i.fillStyle=y,i.textAlign=S,i.textBaseline="middle",i.fillText(_,m,g,x)};i.fillStyle="#07131f",i.fillRect(0,0,n,s),i.fillStyle="#0b57a4",i.fillRect(0,0,n,52);let o=this.quando,h=this.segna&&o-this.segna<7e3;if(this.partita&&(h||Math.floor(o/6e3)%2)?l(n/2,28,n-20,36,`${this.nomi} ${this.partita.gol[0]} \u2013 ${this.partita.gol[1]} OSPITI`,"#ffd21a","center"):(l(16,28,230,40,this.N||"PALMRIDE","#ffffff"),r&&l(n-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right")),h){l(n/2,134,n-40,this.nostro?150:90,this.nostro?"GOL!":"Gol ospiti",Math.floor(o/900)%2?"#ffffff":"#ffd21a","center"),this.tela.needsUpdate=!0;return}l(n/2,104,n-30,96,Zc(a),"#ffffff","center");let f=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,d=[[Hr(t.bike.v*3.6,1),"km/h"],t.kind?[Hr(t.watts),"W"]:null,f!==null?[Hr(f),"rpm"]:null,t.tBest?[Zc(t.tBest),"migliore"]:t.hr?[Hr(t.hr),"bpm"]:null].filter(Boolean),p=n/d.length;d.forEach(([m,g],x)=>{l(p*(x+.5),172,p-8,44,m,x===1?"#ffd21a":"#dfe7ee","center"),l(p*(x+.5),205,p-8,22,g,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){this.gente.dispose(),this.fumo.dispose();for(let t of[this.fermo,this.led,this.schermi,this.pallone,this.macchia])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},Jc=(c,t,e)=>{let i=new Set;return t.zone.filter(n=>Vo[n.key]&&!i.has(n.key)&&i.add(n.key)).map(n=>new ds(c,t,n,e))};var ps=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(n,s,r)=>{let a=new n(this.cap*r);return a.set(s),a};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,n,s,r,a,l=0,o=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=n*127,this.N[d+1]=s*127,this.N[d+2]=r*127,this.C[d]=a[0],this.C[d+1]=a[1],this.C[d+2]=a[2],this.C[d+3]=l,this.U[p]=o,this.U[p+1]=h,u}t(t,e,i){let n=this.ni;this.I[n]=t,this.I[n+1]=e,this.I[n+2]=i,this.ni=n+3}quad(t,e,i,n,s,r,a=0,l=null){this.room(4,6);let o=this.nv,h=l||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],s[0],s[1],s[2],r,a,h[0],h[1]),this.v(e[0],e[1],e[2],s[0],s[1],s[2],r,a,h[2],h[3]),this.v(i[0],i[1],i[2],s[0],s[1],s[2],r,a,h[4],h[5]),this.v(n[0],n[1],n[2],s[0],s[1],s[2],r,a,h[6],h[7]),this.t(o,o+1,o+2),this.t(o,o+2,o+3)}tri(t,e,i,n,s=0,r=!0,a=null){this.room(3,3);let l=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),o=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(l,o,h)||1;l/=u,o/=u,h/=u,(a?l*(t[0]-a[0])+o*(t[1]-a[1])+h*(t[2]-a[2])<0:r&&o<0)&&(l=-l,o=-o,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],l,o,h,n,s),this.v(e[0],e[1],e[2],l,o,h,n,s),this.v(i[0],i[1],i[2],l,o,h,n,s),this.t(d,d+1,d+2)}box(t,e,i,n,s,r,a,l,o,h=o){let u=-s,f=n,d=(m,g,x)=>[t+n*m*a+u*g*r,e+x*l,i+s*m*a+f*g*r],p=(m,g,x)=>this.quad(d(m[0],m[1],0),d(g[0],g[1],0),d(g[0],g[1],1),d(m[0],m[1],1),x,o);p([1,1],[1,-1],[n,0,s]),p([-1,-1],[-1,1],[-n,0,-s]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},Rp=21;function Yt(c){let t=[],e=[];for(let[i,n]of c){let s=t.length;t.push(...i);for(let r of n)e.push(s+r[0],s+r[1],s+r[2])}return{V:t,I:e}}var Me=(()=>{let c=(1+Math.sqrt(5))/2,t=Math.hypot(1,c);return{v:[[-1,c,0],[1,c,0],[-1,-c,0],[1,-c,0],[0,-1,c],[0,1,c],[0,-1,-c],[0,1,-c],[c,0,-1],[c,0,1],[-c,0,-1],[-c,0,1]].map(n=>n.map(s=>s/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),Kc=(()=>{let c=Me.v.map(n=>[...n]),t=new Map,e=[],i=(n,s)=>{let r=n<s?n*99+s:s*99+n,a=t.get(r);if(a===void 0){let l=[0,1,2].map(h=>(c[n][h]+c[s][h])/2),o=Math.hypot(...l);a=c.length,c.push(l.map(h=>h/o)),t.set(r,a)}return a};for(let[n,s,r]of Me.f){let a=i(n,s),l=i(s,r),o=i(r,n);e.push([n,a,o],[a,s,l],[o,l,r],[a,l,o])}return{v:c,f:e}})(),Yi={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function $t(c,t,e,i,n,s,r,a=0,l=1){return[c.v.map((h,u)=>{let f=1+a*Math.sin(u*12.9898+l*78.233);return[t+h[0]*n*f,e+h[1]*s*f,i+h[2]*r*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),c===Yi?0:2]}),c.f]}function In(c,t,e,i,n=1){let s=[],r=[];for(let a=0;a<i;a++){let l=a/i*2*Math.PI;s.push([Math.cos(l)*e,c,Math.sin(l)*e,Math.cos(l)*.85,.5,Math.sin(l)*.85,.66*n,2])}s.push([0,t,0,0,1,0,1.12*n,2]);for(let a=0;a<i;a++)r.push([a,i,(a+1)%i]);return[s,r]}function wi(c,t,e){let i=[],n=[];for(let s=0;s<2;s++)for(let r=0;r<e;r++){let a=r/e*2*Math.PI;i.push([Math.cos(a)*t,s?c:-.04,Math.sin(a)*t,Math.cos(a),0,Math.sin(a),s?.8:1,1])}for(let s=0;s<e;s++){let r=(s+1)%e;n.push([s,s+e,r],[r,s+e,r+e])}return[i,n]}function jc(){let c=[],t=[];for(let s=0;s<=4;s++)for(let r=0;r<5;r++){let a=r/5*2*Math.PI,l=s/4*.82,o=.028-.01*s/4,h=.05*(s/4)**2;c.push([h+Math.cos(a)*o,l-(s?0:.03),Math.sin(a)*o,Math.cos(a),0,Math.sin(a),s%2?.9:1.05,1])}for(let s=0;s<4;s++)for(let r=0;r<5;r++){let a=s*5+r,l=s*5+(r+1)%5;t.push([a,a+5,l],[l,a+5,l+5])}let n=11;for(let s=0;s<n;s++){let r=s/n*2*Math.PI+.2,a=Math.cos(r),l=Math.sin(r),o=s%2?.1:.17,h=c.length,u=.045;[[0,.82,.3],[.16,.82+o,1],[.3,.82+o*.55,.85],[.41,.82-.1+o*.3,.06]].forEach(([f,d,p])=>{for(let m of[-1,1])c.push([.05+a*f-l*u*p*m,d-.012,l*f+a*u*p*m,.3*a,.95,.3*l,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[c,t]}var Qc={latifoglia:[Yt([wi(.44,.021,5),$t(Kc,0,.62,0,.3,.26,.3,.11,1),$t(Me,.14,.77,.08,.2,.19,.2,.1,2),$t(Me,-.15,.74,-.07,.19,.17,.19,.1,5)]),Yt([wi(.42,.025,3),$t(Me,0,.66,0,.31,.34,.31,.12,3)]),Yt([$t(Yi,0,.56,0,.33,.44,.33)])],conifera:[Yt([wi(.2,.028,4),In(.12,.6,.215,7,.92),In(.36,.82,.165,7),In(.6,1,.115,6,1.06)]),Yt([wi(.18,.03,3),In(.12,.72,.21,6,.95),In(.48,1,.14,5,1.05)]),Yt([In(.04,1,.2,5)])],cipresso:[Yt([wi(.1,.02,4),$t(Me,0,.54,0,.088,.46,.088,.05,4)]),Yt([$t(Me,0,.52,0,.088,.48,.088)]),Yt([$t(Yi,0,.5,0,.1,.5,.1)])],pino:[Yt([wi(.72,.024,5),$t(Me,0,.84,0,.34,.13,.34,.12,5),$t(Me,.06,.92,-.05,.2,.09,.2,.1,6)]),Yt([wi(.72,.028,3),$t(Me,0,.86,0,.34,.14,.34,.1,5)]),Yt([$t(Yi,0,.84,0,.36,.18,.36)])],cespuglio:[Yt([$t(Me,0,.35,0,.55,.55,.55,.14,7)]),Yt([$t(Yi,0,.35,0,.6,.6,.6)]),Yt([$t(Yi,0,.35,0,.6,.6,.6)])],viale:[Yt([wi(.42,.016,5),$t(Kc,0,.665,0,.215,.285,.215,.13,3),$t(Me,.09,.8,.06,.15,.165,.15,.12,2),$t(Me,-.1,.6,-.08,.14,.135,.14,.12,6)])],palma:[Yt([jc()]),Yt([jc()]),Yt([$t(Yi,0,.86,0,.3,.12,.3)])]};function th(c,t,e,i,n,s,r,a,l,o){let h=t.V.length,u=Math.cos(a),f=Math.sin(a),d=c.nv,p=s*r,m=[0,0,0];c.room(h,t.I.length);for(let g=0;g<h;g++){let x=t.V[g],v=x[7]===2,_=v?x[6]*1.27:x[6],y=x[7]===1?o:l;m[0]=Math.min(255,y[0]*_),m[1]=Math.min(255,y[1]*_),m[2]=Math.min(255,y[2]*_),c.v(e+(x[0]*u-x[2]*f)*p,i+x[1]*s,n+(x[0]*f+x[2]*u)*p,x[3]*u-x[5]*f,x[4],x[3]*f+x[5]*u,m,v?Rp:0)}for(let g=0;g<t.I.length;g+=3)c.t(d+t.I[g],d+t.I[g+1],d+t.I[g+2])}function Cp(c=!1){let t=[],e=[],i=[],n=[],s=(o,h,u,f,d)=>{let p=[0,1,2].map(_=>u[_]-o[_]),m=[0,1,2].map(_=>f[_]-h[_]),g=[p[1]*m[2]-p[2]*m[1],p[2]*m[0]-p[0]*m[2],p[0]*m[1]-p[1]*m[0]],x=Math.hypot(...g)||1,v=t.length/3;for(let _ of[o,h,u,f])t.push(..._),e.push(g[0]/x,g[1]/x,g[2]/x),i.push(d);n.push(v,v+1,v+2,v,v+2,v+3)},r=(o,h,u,f,d,p=3)=>{let m=(v,[_,y,S,w])=>[[_,y,v],[S,y,v],[S,w,v],[_,w,v]],g=m(o,h),x=m(u,f);s(g[1],x[1],x[2],g[2],d),s(x[0],g[0],g[3],x[3],d),s(g[3],g[2],x[2],x[3],d),s(x[0],x[1],g[1],g[0],d),p&1&&s(g[0],g[1],g[2],g[3],d),p&2&&s(x[1],x[0],x[3],x[2],d)},a=o=>{o(1),o(-1)},l=(o,h,u)=>o>0?[h,u]:[-u,-h];if(c){let o=(h,u,f,d,p=.05)=>r(u,[-f,p,f,d],h,[-f,p,f,d],0);o(-2.3,.6,.55,.62),o(.6,2.7,.16,.45),o(-1.3,.2,.18,.95,.6),o(2.25,2.8,.97,.16),o(-2.85,-2.35,.52,.98,.78),a(h=>{for(let[u,f,d]of[[1.7,.64,.96],[-1.92,.56,.98]]){let[p,m]=l(h,f,d);r(u+.33,[p,.02,m,.55],u-.33,[p,.02,m,.55],0),r(u+.16,[p,.55,m,.71],u-.16,[p,.55,m,.71],0)}})}else{r(1.05,[-.42,.05,.42,.09],-2.25,[-.74,.05,.74,.09],0),r(2.62,[-.1,.17,.1,.26],1.25,[-.19,.15,.19,.5],1,1),r(1.25,[-.19,.15,.19,.5],.35,[-.33,.1,.33,.61],1,0),r(.35,[-.33,.1,.33,.61],-.55,[-.37,.1,.37,.67],1,0),s([-.21,.622,.34],[.21,.622,.34],[.24,.678,-.42],[-.24,.678,-.42],0),r(2.1,[-.075,.352,.075,.4],1,[-.1,.53,.1,.565],2,0),a(o=>{let[h,u]=l(o,.33,.72),[f,d]=l(o,.33,.76),[p,m]=l(o,.16,.4);r(.22,[h,.17,u,.52],-.75,[f,.1,d,.5],1,1),r(-.75,[f,.1,d,.5],-1.95,[p,.1,m,.3],2,2);let[g,x]=l(o,.38,.69);s([g,.23,.226],[x,.23,.226],[x,.48,.226],[g,.48,.226],0)}),r(-.45,[-.13,.6,.13,.98],-1.3,[-.15,.4,.15,.82],1,1),r(-1.3,[-.15,.4,.15,.82],-2.35,[-.06,.28,.06,.46],1,2),s([-.09,.74,-.444],[.09,.74,-.444],[.09,.95,-.444],[-.09,.95,-.444],0),r(.46,[-.022,.6,.022,.66],.2,[-.022,.83,.022,.89],0,0),a(o=>{let[h,u]=l(o,0,.17),[f,d]=l(o,.2,.25),[p,m]=l(o,.27,.32);r(.23,[h,.835,u,.885],.02,[f,.835,d,.885],0,0),r(.02,[f,.835,d,.885],-.5,[p,.74,m,.79],0,0)});{let h=t.length/3,u=7,f=4;for(let d=0;d<=f;d++)for(let p=0;p<u;p++){let m=Math.PI*d/f,g=p/u*6.2832,x=[Math.sin(m)*Math.cos(g),Math.cos(m),Math.sin(m)*Math.sin(g)];t.push(x[0]*.135,.785+x[1]*.135,-.17+x[2]*.135*1.1),e.push(...x),i.push(d===2?0:6)}for(let d=0;d<f;d++)for(let p=0;p<u;p++){let m=h+d*u+p,g=h+d*u+(p+1)%u;n.push(m,g,m+u,g,g+u,m+u)}}r(2.8,[-.97,.07,.97,.095],2.42,[-.97,.1,.97,.125],2),a(o=>{let[h,u]=l(o,.14,.95);r(2.52,[h,.15,u,.17],2.22,[h,.23,u,.25],1);let[f,d]=l(o,.95,.975);r(2.8,[f,.06,d,.2],2.12,[f,.06,d,.32],1)}),r(-2.36,[-.5,.8,.5,.825],-2.66,[-.5,.84,.5,.865],2),r(-2.62,[-.5,.9,.5,.92],-2.84,[-.5,.98,.5,1],1),a(o=>{let[h,u]=l(o,.5,.525);r(-2.26,[h,.46,u,.98],-2.88,[h,.4,u,1.02],1)}),r(-2.2,[-.02,.35,.02,.82],-2.5,[-.02,.35,.02,.84],0,0),r(-2.3,[-.1,.24,.1,.36],-2.62,[-.07,.26,.07,.34],0),s([.045,.265,-2.63],[-.045,.265,-2.63],[-.045,.335,-2.63],[.045,.335,-2.63],5);for(let[o,h,u]of[[1.7,.8,.155],[-1.92,.77,.205]])a(f=>{let m=f*(h-u),g=f*(h+u),x=(S,w)=>[Math.sin(S/9*6.2832)*w,Math.cos(S/9*6.2832)*w],v=(S,w,I)=>{let[U,F]=x(w,I);return[S,.36+F,o+U]};for(let S=0;S<9;S++){let w=(I,U,F,W,Y)=>f<0?s(I,U,F,W,Y):s(W,F,U,I,Y);w(v(m,S,.36),v(g,S,.36),v(g,S+1,.36),v(m,S+1,.36),3),w(v(g,S,.36),v(g,S,.27),v(g,S+1,.27),v(g,S+1,.36),3),w(v(g+f*.002,S,.3),v(g+f*.002,S,.275),v(g+f*.002,S+1,.275),v(g+f*.002,S+1,.3),7),w(v(g,S,.27),v(g-f*.05,S,0),v(g-f*.05,S+1,0),v(g,S+1,.27),4),S%2===0&&S<8&&w([m,.36,o],v(m,S,.36),v(m,S+1,.36),v(m,S+2,.36),0)}let _=o>0?.24:.22,y=(S,w,I)=>{let[U,F]=l(f,_,_+.03),[W,Y]=l(f,h-u-.02,h-u+.02),C=[[U,S,w+.03],[U,S,w-.03],[W,I,o-.025],[Y,I,o+.025]];s(...C,0),s(C[3],C[2],C[1],C[0],0)};y(.42,o-.28,.46),y(.42,o+.28,.46),y(.2,o-.24,.24),y(.2,o+.24,.24)})}return{P:Float32Array.from(t),N:Int8Array.from(e.length/3*4?Array.from({length:e.length/3*4},(o,h)=>h%4===3?0:e[(h>>2)*3+h%4]*127):[]),S:Uint8Array.from(i),I:Uint16Array.from(n)}}var eh="in vec4 aS; in vec4 iA, iB; void posa(inout vec3 p, inout vec3 n){ float s=sin(iB.x), c=cos(iB.x); p=vec3(p.x,p.y*c+p.z*s,p.z*c-p.y*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); s=sin(iA.w); c=cos(iA.w); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s); }",Ip=`${eh} ${yt.lightDecl} ${yt.fogDecl} uniform vec3 uC[15]; out vec3 vN, vV; flat out vec3 vC; flat out float vG;
void main(){ int t=int(aS.x+.5), k=int(iB.y+.5); vec3 p=position, n=normal; posa(p,n); vG=t==1||t==2||t==6?1.:t==4?.6:t==5?-1.:.18; vC=t==1?uC[k*3]:t==2?uC[k*3+1]:t==6?uC[k*3+2]:t==3?vec3(.085,.085,.09):t==4?vec3(.30,.31,.33):t==5?vec3(1.,.10,.06)*(.35+.65*iB.z):t==7?vec3(.93,.80,.18):vec3(.10,.105,.115);
 vec4 mv=modelViewMatrix*vec4(p,1.); vN=mat3(modelMatrix)*n; vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,Pp=`precision highp float; in vec3 vN, vV; flat in vec3 vC; flat in float vG; in mediump vec4 vFog; ${yt.lightDecl} out vec4 o;
void main(){ vec3 n=normalize(vN), v=normalize(vV), c=vC; if(vG>=0.){ float f=1.-max(dot(n,v),0.); vec3 h=normalize(v+uSun); c=c*light(n)+uSunCol*vG*.9*pow(max(dot(n,h),0.),42.)+uSky*vG*(.10+.55*f*f*f); } o=vec4(c*vFog.a+vFog.rgb,1.); }`,Ye=[["SCUDERIA DELLA MOLE","#c8171e","#f4f4f2","#ffd21a"],["PO CORSE","#1d3f8f","#e8332a","#f4f4f2"],["DORA RACING","#f07f13","#1c6fb8","#17181b"],["MONVISO GP","#0f7f6e","#d6e24a","#f4f4f2"],["STURA MOTORI","#c9ced3","#12a5a0","#e8332a"]],Lp=c=>new A(...[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)/255)),wo=null;function Ro(c){let t=c.n-1,e=c.ds,i=new Float32Array(t);for(let n=0;n<t;n++){let s=0;for(let a=-3;a<=3;a++)s+=Math.abs(c.K[(n+a+t)%t])/7;let r=1/Math.max(s,1e-4);i[n]=Math.min(78,Math.sqrt(r*Math.min(38,16+r*.16)))}for(let n=0;n<2;n++){for(let s=2*t;s>0;s--){let r=s%t,a=(r+1)%t;i[r]=Math.min(i[r],Math.sqrt(i[a]*i[a]+52*e))}for(let s=0;s<2*t;s++){let r=s%t,a=(r+1)%t;i[a]=Math.min(i[a],Math.sqrt(i[r]*i[r]+2*ih(i[r])*e))}}return i}var ih=c=>Math.max(1.2,13.5-c*.155),Dp=-1.95,Pn=class{constructor(t,e,i=5,n=[]){this.route=e,this.V=Ro(e),this.ferme=n,this.auto=Array.from({length:i},(r,a)=>({S:-16*(a+1)-2.9,v:0,lat:-2.35,via:.25+a*.28})),this.via=0,this.partite=!1,this.arrivo=1e9,this.p={};let s=xt(e,0);wo||=[!1,!0].map(r=>{let a=Cp(r),l=new Uint8Array(a.S.length*4);return a.S.forEach((o,h)=>{l[h*4]=o}),{attributi:[["position",a.P,3],["normal",a.N,4,!0],["aS",l,4]],indici:a.I}}),this.copie=new Rn(t,i+n.length,{...wo[0],materiale:new Rt({glslVersion:Ut,vertexShader:Ip,fragmentShader:Pp,uniforms:{...t.light,uC:{value:Ye.flatMap(r=>r.slice(1).map(Lp))}}})},{...wo[1],materiale:Or(t,eh+Br,1.2)},{x:s.x,y:s.y,z:s.z},{raggio:520,vicino:110}),this.gruppo=this.copie.gruppo}posa(t,e,i,n,s,r=!0){let a=this.route.length,l=xt(this.route,(e%a+a)%a,this.p),o=this.copie.o;this.copie.metti(l.x-l.tz*i-o.x,l.y-o.y,l.z+l.tx*i-o.z,Math.atan2(l.tx,l.tz)+n,Math.atan(l.grade),t%Ye.length,s,0,r)}aggiorna(t,e,i,n,s){e&&(this.partite=!0);let r=this.route.length,a=this.V.length,l=[];this.partite&&(this.via+=t),this.arrivo=1e9,this.copie.inizia(),this.auto.forEach((o,h)=>{if(this.via>o.via){let f=Math.floor((o.S%r+r)%r/this.route.ds)%a,d=this.V[f],p=h?this.auto[h-1]:null;if(p){let m=p.S-o.S-5.5;m<7+o.v*.3&&(d=Math.min(d,Math.max(0,p.v-(7+o.v*.3-m)*.9)))}o.v+=Math.max(-30*t,Math.min(ih(o.v)*t,d-o.v)),o.S+=o.v*t,o.lat+=(Dp-o.lat)*Math.min(1,t*.8)}this.posa(h,o.S,o.lat,0,o.v<2||Math.floor(s/120)%2?1:0);let u=((o.S-i)%r+r)%r;u>r/2&&(u-=r),l.push({g:u,v:o.v}),u<0&&o.v>n+4&&(this.arrivo=Math.min(this.arrivo,-u/(o.v-n)))});for(let[o,h,u,f]of this.ferme)this.posa(f,o,h,u,.2,!1);return this.copie.fine(),l.sort((o,h)=>Math.abs(o.g)-Math.abs(h.g)).slice(0,2)}dispose(){this.copie.dispose()}};var Co=[1,1,1],sh=c=>[1,3,5].map(t=>parseInt(c.slice(t,t+2),16)),ms=c=>c.map(t=>t/255),nh=(c,t)=>c.map(e=>e*t),$i=c=>c.map(t=>-t),Le=[0,1,0],Gr=[0,-1,0],Io=(c,t,e,i)=>{let n=[0,1,2].map(l=>e[l]-c[l]),s=[0,1,2].map(l=>i[l]-t[l]),r=[n[1]*s[2]-n[2]*s[1],n[2]*s[0]-n[0]*s[2],n[0]*s[1]-n[1]*s[0]],a=Math.hypot(...r)||1;return r.map(l=>l/a)};function ni(c,t,e,i,n,s,r,a=0,l=void 0){let o=Io(t,e,i,n),h=o[0]*s[0]+o[1]*s[1]+o[2]*s[2]>=0,u=h?o:$i(o);c instanceof At?c.quad(...h?[t,e,i,n]:[e,t,n,i],u,r,a,l):c.quad(...h?[t,e,i,n]:[e,t,n,i],u,r,a,l||null)}var Wr=[...Ye.map(([,c,t])=>{let e="#"+sh(c).map(i=>Math.round(i*.82).toString(16).padStart(2,"0")).join("");return[c,t,e,e,4]}),["#ff6a13","#eef3f3","#ff6a13","#ff6a13",6]];function rh(c,t,e,i,n,s,r,a,l,o,h,u,f){let[d,p,m]=n.box,g=Math.round((p-d)/8),x=(p-d)/g,v=9.6,_=16,y=17,S=3.45,w=4.5,I=7.5;for(let U=0;U<g;U++){let F=d+U*x,W=F+x;if(F<s||F>=r)continue;let Y=Math.floor(U/4)%Ye.length,[,C,E]=Ye[Y].map((D,G)=>G?sh(D):D),T=l(F,-m),R=$i(T),M=(D,G,O)=>{let $=F+D*x;return a($,m*(o($)+G),O)},B=M(0,0,0),P=M(1,0,0),k=Math.hypot(P[0]-B[0],P[2]-B[2])||1,H=[(P[0]-B[0])/k,0,(P[2]-B[2])/k],L=(D,G,O,$,rt,z,it,Z,ut,Mt)=>ni(D,M(O,G,rt),M($,G,rt),M($,G,z),M(O,G,z),it,Z,ut,Mt),N=(D,G,O,$,rt,z,it,Z,ut,Mt)=>ni(D,M($,G,z),M(rt,G,z),M(rt,O,z),M($,O,z),it,Z,ut,Mt),q=(D,G,O,$,rt,z,it,Z)=>ni(D,M(G,O,rt),M(G,$,rt),M(G,$,z),M(G,O,z),it,Z),V=(D,G,O,$,rt,z,it,Z,ut=Z)=>{L(D,$,G,O,z,it,T,Z),L(D,rt,G,O,z,it,R,Z),q(D,G,$,rt,z,it,$i(H),Z),q(D,O,$,rt,z,it,H,Z),N(D,$,rt,G,O,it,Le,ut)};if(N(c,.72,2.6,0,1,.13,Le,[206,208,210],13,[0,0,2,0,2,.5,0,.5]),L(c,2.6,0,1,-.3,.13,R,[168,170,173]),N(c,2.6,v-1.4,0,1,.03,Le,[128,131,137],13,[0,0,1,0,1,.7,0,.7]),N(c,v-1.4,v+.4,0,1,.04,Le,[198,200,202],13,[0,0,2,0,2,.5,0,.5]),N(i,5.55,5.67,0,1,.045,Le,[.95,.95,.94]),U%2===0){for(let D of[.12,1.86])N(i,5.9,v-1.45,D,D+.02,.045,Le,ms(C));N(i,v-1.55,v-1.45,.12,1.88,.055,Le,ms(C))}if(U%4===1){V(c,.04,.8,1.15,1.55,.13,1.06,nh(C,.9),[70,74,80]);for(let D=0;D<5;D++)L(e,1.4,.08+D*.14,.19+D*.14,1.1,1.5,R,[[.32,.62,.86],[.2,.72,.52],[.86,.7,.24]][D%3]);L(c,1.38,.06,.78,1.08,1.52,T,[44,47,52]),N(c,.95,2.45,.02,.82,2.55,Le,C),N(c,.95,2.45,.02,.82,2.43,Gr,[206,209,212]),L(c,.95,.02,.82,2.43,2.6,T,E),L(c,2.45,.02,.82,2.43,2.6,R,E),q(c,.02,.95,2.45,2.43,2.6,$i(H),C),q(c,.82,.95,2.45,2.43,2.6,H,C);for(let D of[.04,.42,.79])L(c,1.6,D,D+.012,.13,2.45,T,[176,181,186]),L(c,1.6,D,D+.012,.13,2.45,R,[176,181,186]),q(c,D,1.55,1.65,.13,2.45,$i(H),[176,181,186])}for(let[D,G]of[[0,.075],[.925,1]])L(c,v,D,G,0,S,T,[236,238,240]);let et=nh(ms(C),.75).map(D=>D+.12),K=[.84,.85,.87];N(e,v,_,.075,.925,.05,Le,[.6,.62,.65]),L(e,_,.075,.925,0,2.05,T,et),L(e,_,.075,.925,2.05,2.35,T,ms(E)),L(e,_,.075,.925,2.35,S,T,K),q(e,.075,v,_,0,S,H,K),q(e,.925,v,_,0,S,$i(H),K),N(e,v,_,.075,.925,S,Gr,[.62,.64,.67]);for(let D of[10.6,13.4])N(e,D,D+.35,.18,.82,S-.02,Gr,[1.6,1.6,1.55]);if(U%2===0&&L(e,v-.04,.02,1.98,S,w,T,Co,1,h(u.squadra(Y))),U%4!==1)for(let[D,G]of[[.16,10.5],[.25,10.5],...U%4===3?[[.2,11.25],[.82,10.6]]:[]]){let O=M(D,G,0),$=1.34;e.tubo([{p:[O[0],O[1]+.05,O[2]],a:.35},{p:[O[0],O[1]+$,O[2]],a:.35}],[.085,.085,.09],8),e.tubo([{p:[O[0],O[1]+$,O[2]],a:.35},{p:[O[0],O[1]+$+.005,O[2]],a:.05}],[.16,.16,.17],8),e.tubo([{p:[O[0],O[1]+.63,O[2]],a:.355},{p:[O[0],O[1]+.7,O[2]],a:.355}],ms(E),8)}U%4===2&&V(c,.45,.8,11.2,11.9,.05,1.05,C,[58,62,68]),L(c,v-.05,0,1,w,w+.56,T,[176,203,217]),L(c,v-.07,0,1,w+.56,w+.63,T,[248,249,250]),N(c,v-.05,11.6,0,1,w,Le,[206,208,210]);for(let[D,G,O]of[[v+.12,U*7+3,.02],[v+.95,U*11+5,.34]]){let $=Math.abs(Math.sin(G*12.9898)*43758.5453)%1,rt=Math.floor($*20)/20,z=Math.floor($*8),it=z/8+.002,Z=(z+1)/8-.002,ut=[M(0,D,w+O),M(1,D,w+O),M(1,D,w+O+1.25),M(0,D,w+O+1.25)],Mt=[T[0]*.88,.47,T[2]*.88],Lt=Math.round(254*(F/f)),re=Io(...ut),Zt=re[0]*T[0]+re[2]*T[2]>=0,Se=[rt,Z,rt+x/10,Z,rt+x/10,it,rt,it];Zt?t.quad(...ut,Mt,[236,236,236],Lt,Se):t.quad(ut[1],ut[0],ut[3],ut[2],Mt,[236,236,236],Lt,Se)}{let D=[M(0,11.6,w),M(1,11.6,w),M(1,11.6,I),M(0,11.6,I)],G=Io(...D),O=G[0]*T[0]+G[2]*T[2]>=0;c.quad(...O?D:[D[1],D[0],D[3],D[2]],T,[226,234,240],4,[0,0,2,0,2,1,0,1])}N(c,v-.9,11.6,0,1,I,Gr,[220,224,228]),L(c,v-.9,0,1,I,I+.45,T,[246,247,248]),L(c,v-.92,0,1,I+.1,I+.2,T,C),N(c,v-.9,y,0,1,I+.45,Le,[222,226,229]),L(c,y,0,1,-3,I+.45,R,[204,209,214]),L(c,y+.02,0,1,3.2,3.5,R,C),U%2===0&&L(e,y+.06,.08,.92,.2,2.35,R,Co,1,h(u.pannello((U>>1)%4)));for(let[D,G,O,$]of[[U===0,0,$i(H),-.008],[U===g-1,1,H,1.008]])D&&(q(c,G,v-.05,y,-3,I+.45,O,[224,228,232]),q(c,$,v-.05,y,I+.1,I+.2,O,C),ni(e,M($,v+.4,2.6),M($,y-.4,2.6),M($,y-.4,4.75),M($,v+.4,4.75),O,Co,1,h(u.pannello(0))))}}function Po(c){let[t,e]=c.box,i=Math.round((e-t)/8),n=(e-t)/i,s=[],r=[];for(let a=0;a<i;a+=4){let l=a/4%Ye.length,o=h=>t+(a+h)*n;r.push([o(1.5),12.9,l]),s.push([o(1.22),1.98,0,l],[o(1.48),2.05,0,l],[o(1.66),1.95,0,l],[o(.55),8.9,0,l],[o(1.24),10.6,2,l],[o(1.78),10.9,1,l],[o(2.4),8.7,2,l],[o(2.62),9,1,l])}return{G:s,F:r}}var Ln=class{constructor(){this.p=[],this.u=[],this.i=[]}quad(t,e,i,n,s,r,a,l){let o=this.p.length/3;this.p.push(...t,...e,...i,...n),this.u.push(s,a,r,a,r,l,s,l),this.i.push(o,o+1,o+2,o,o+2,o+3)}mesh(t){let e=new Dt;e.setAttribute("position",new qt(this.p,3)),e.setAttribute("uv",new qt(this.u,2)),e.setIndex(this.i);let i=new Pt(e,t);return i.renderOrder=7,i}};function qr(c){let t=se(64,64,e=>{e.clearRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.62)";for(let i=0;i<4;i++)e.fillRect(i*16+7,0,1.6,64),e.fillRect(0,i*16+7,64,1.6);e.fillStyle="rgba(255,255,255,.95)",e.fillRect(0,38,64,3)},4);return t.wrapS=t.wrapT=Bi,new Rt({glslVersion:Ut,side:Nt,transparent:!0,depthWrite:!1,uniforms:{...c,uMap:{value:t}},vertexShader:`${yt.lightDecl} ${yt.fogDecl} out highp vec2 vU; out vec3 vC; void main(){ vU=uv; vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=vec3(.46,.49,.52)*light(vec3(0.,1.,0.))*vFog.a+vFog.rgb; gl_Position=projectionMatrix*mv; }`,fragmentShader:"precision mediump float; in highp vec2 vU; in vec3 vC; uniform sampler2D uMap; out vec4 o; void main(){ o=vec4(vC,texture(uMap,vU).a); }"})}function ah(c,t){let e=new At,i=[.95,.96,.97],n=[.8,.12,.16],s=[.1,.14,.19],r=[.35,.37,.4];e.palla([0,0,.1],[1,1.05,2.2],i,0,10,6),e.palla([0,.24,1],[.97,.84,1.6],s,0,10,6),e.tubo([{p:[0,.35,-1.2],a:.62},{p:[0,.62,-3.2],a:.3},{p:[0,.95,-6.2],a:.16}],i,7),e.box(-.05,.9,-6.8,.05,2.35,-5.9,n),e.box(-1,.84,-5.2,1,.92,-4.75,n),e.box(-.14,.9,-.2,.14,1.5,.2,r),e.palla([0,-.95,1.7],[.26,.26,.26],s,0,6,4);for(let h of[-1,1]){e.box(h*.95-.05,-1.55,-1.5,h*.95+.05,-1.45,2.1,r);for(let u of[-.7,1.1])e.box(h*.82-.04,-1.5,u-.04,h*.82+.04,-.6,u+.04,r)}let a=new At;for(let h=0;h<3;h++){let u=h*2.0944,f=Math.cos(u),d=Math.sin(u),p=(m,g)=>[f*m-d*g,0,d*m+f*g];a.quad(p(.2,.15),p(5.3,.15),p(5.3,-.15),p(.2,-.15),Le,[.2,.21,.23])}let l=e.mesh(c,t),o=a.mesh(c,t,{side:Nt});return o.position.y=1.52,l.add(o),{corpo:l,pale:o}}var oh=[214,44,40],lh=[246,247,248],Np=[214,219,224],de=[1,1,1],Zi=c=>{let t=Math.sin(c*127.1+4.7)*43758.5453;return t-Math.floor(t)};var Lo=c=>{let t=Math.hypot(...c)||1;return c.map(e=>e/t)},Up=16,Fp=8;function jt(c,t,e,i,n,s,r,a=0,l=null,o=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=n[0]-e[0],p=n[1]-e[1],m=n[2]-e[2],g=Lo([u*m-f*p,f*d-h*m,h*p-u*d]);g[0]*s[0]+g[1]*s[1]+g[2]*s[2]>=0?c.quad(t,e,i,n,o||g,r,a,l):c.quad(n,i,e,t,o||g.map(x=>-x),r,a,l&&[l[6],l[7],l[4],l[5],l[2],l[3],l[0],l[1]])}var Do=40,Vt={nome:c=>[0,c*Do,512,Do],metri:c=>[520+c*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:c=>[520+c%2*250,250+Math.floor(c/2)*80,246,77],ponte:c=>[0,648+c*74,1024,72],arco:[0,946,1024,76],squadra:c=>[520,412+c*46,500,44],blu:[800,10,60,60]},si=([c,t,e,i],n=1.2)=>[(c+n)/1024,1-(t+i-n)/1024,(c+e-n)/1024,1-(t+n)/1024],Op=c=>se(1024,1024,t=>{let e=(a,l,o,h,u,f,d="center")=>{t.font=Xt(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(a).width);t.save(),t.translate(l,o+u*.05),t.scale(p,1),t.fillText(a,0,0),t.restore()};c.curve.forEach(([,a],l)=>{let[o,h,u,f]=Vt.nome(l);t.fillStyle="#ffffff",t.fillRect(o,h,u,f),t.fillStyle="#c8202a",t.fillRect(o,h,62,f),e(String(l+1),o+31,h+f/2,50,36,"#fff"),e(a.toUpperCase(),o+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((a,l)=>{let[o,h,u,f]=Vt.metri(l);t.fillStyle="#fff",t.fillRect(o,h,u,f),t.fillStyle="#17181b",t.fillRect(o+6,h+6,u-12,f-12),e(a,o+u/2,h+f/2,u-22,96,"#fff")});{let[a,l,o,h]=Vt.rosso;t.fillStyle="#d2222a",t.fillRect(a,l,o,h/2),t.fillStyle="#fff",t.fillRect(a,l+h/2,o,h/2)}{let[a,l,o,h]=Vt.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(a+u*o/8,l+f*h/6,o/8+1,h/6+1)}Ye.forEach(([a,l,o],h)=>{let[u,f,d,p]=Vt.squadra(h);t.fillStyle=l,t.fillRect(u,f,d,p),t.fillStyle=o,t.fillRect(u,f+p-6,d,6),t.fillRect(u,f,26,p),t.fillRect(u+d-26,f,26,p),e(a,u+d/2,f+p/2-3,d-90,38,h===4?"#17181b":"#ffffff")});{let[a,l,o,h]=Vt.blu;t.fillStyle="#1550c4",t.fillRect(a,l,o,h)}for(let a=0;a<4;a++)En(t,a,...Vt.pannello(a)),En(t,a,...Vt.ponte(a));let[i,n,s,r]=Vt.arco;t.fillStyle="#c8202a",t.fillRect(i,n,s,r);for(let a=0;a<6;a++)for(let l=0;l<4;l++)for(let o of[0,1])t.fillStyle=(a+l)%2?"#111":"#fff",t.fillRect(o?s-114+a*19:a*19,n+l*19,19,19);e(`GRAN PREMIO DI ${c.nome.toUpperCase()}`,s/2,n+r/2,s-280,66,"#fff")},8);function Bp(c){let t=Ro(c),e=t.length,i=c.ds,n=[];for(let s=0;s<e;s++)if(t[s]>t[(s+1)%e]+1e-4&&t[s]>=t[(s+e-1)%e]){let r=s;for(;r<e-1&&t[r+1]<t[r];)r++;if(t[s]-t[r]>22){let a=s*i+6,l=Math.min(r*i-4,a+90);n.push([a,l,-1.95],[a+14,l-8,-1.62])}s=r}return n}var Xr=class{constructor(t,e,i,n=!0){let s=this.C=Ms[e.circuito],r=e.length,a=Math.round(r/280);this.w=t,this.route=e,this.N=hs(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=Op(s),t.renderer.initTexture(this.tex),this.filo=qr(t.light),this.frenate=Bp(e);let l=this.zone(e);for(let o=0;o<a;o++)this.tratti.push(this.tratto(o*r/a,(o+1)*r/a,l));this.semaforo(),this.schermone(),this.personale(l),this.monta(n),this.eli=ah(t.light,this.tex),t.scene.add(this.eli.corpo),this.prima=0}monta(t){this.auto?.dispose();let e=this.route,i=this.C.box[2],n=Po(this.C).F.map(([s,r,a])=>[s,i*(xt(e,s).width/2+r),i*Math.PI/2,a]);this.auto=new Pn(this.w,e,t?5:0,n)}personale(t){let e=this.route,i=this.C,n=xt(e,0),s=this.persone=[],r=new At,a=(o,h,u,f,d,p,m)=>{let g=xt(e,o),x=h*(g.width/2+u),v=[-g.tz*h,g.tx*h],_=d===2?[g.tx,g.tz]:d===1?v:[-v[0],-v[1]],y={x:g.x-g.tz*x-n.x,y:g.y+f-n.y,z:g.z+g.tx*x-n.z,dir:Math.atan2(_[0],_[1]),divisa:p,posto:m,seme:Zi(s.length*3+1)};return s.push(y),[y,g,v]};for(let[o,h,u,f]of Po(i).G)a(o,i.box[2],h,h<2.6?.13:.04,u,f,0);i.curve.forEach(([o])=>{let h=t.find(y=>o>y[0]-25&&o<y[1]+25),u=h?-h[2]:1,f=o-14;if(f>i.galleria[0]-10&&f<i.galleria[1]+10)return;let d=i.tribune.some(y=>y[2]===u&&f>y[0]-3&&f<y[1]+3),[p,m,g]=a(f,d?-u:u,1.45,-.13,0,Ye.length,1),x=(y,S)=>[p.x-g[0]*.3+m.tx*y,p.y+S,p.z-g[1]*.3+m.tz*y],v=[-g[0],0,-g[1]],_=si(Vt.blu,6);r.quad(x(-.02,1.2),x(.02,1.2),x(.02,2.95),x(-.02,2.95),v,[.85,.86,.88]);for(let y=0;y<4;y++)r.quad(x(-.02-y*.26,2.2),x(-.28-y*.26,2.2),x(-.28-y*.26,2.92),x(-.02-y*.26,2.92),v,de,6.15+.22*y,_)}),this.gente=new Ai(this.w,s.length,Wr,{x:n.x,y:n.y,z:n.z},{raggio:125,vicino:40});let l=this.bandiere=r.mesh(this.w.light,this.tex,{lit:.5,side:Nt});l.position.set(n.x,n.y,n.z),l.visible=!1,this.w.scene.add(l),l.updateMatrixWorld(!0),l.matrixAutoUpdate=!1}zone(t){let e=[],i=.011764705882352941;for(let n=0;n<t.n-1;n++){let s=Math.abs(t.K[n])>i?Math.sign(t.K[n]):0,r=e[e.length-1];s&&(r&&r[2]===s&&n*t.ds-r[1]<7?r[1]=n*t.ds:e.push([n*t.ds,n*t.ds,s]))}return e.filter(n=>n[1]-n[0]>5)}tratto(t,e,i){let n=this.route,s=n.length,r=xt(n,(t+e)/2),a=new ps(6e3),l=new ps(3e3),o=new At,h=new At,u=new Ln,f=this.C,d={},p=(C,E,T)=>(xt(n,C,d),[d.x-d.tz*E-r.x,d.y+T-r.y,d.z+d.tx*E-r.z]),m=C=>xt(n,C,d).width/2,g=(C,E)=>(xt(n,C,d),[-d.tz*E,0,d.tx*E]),x=C=>C>=t-1e-6&&C<e-1e-6,v=(C,E)=>f.tribune.some(T=>T[2]===E&&C>T[0]-2&&C<T[1]+2),_=(C,E)=>f.box[2]===E&&C>f.box[0]-6&&C<f.box[1]+6,y=(C,E)=>!(C>f.galleria[0]-6&&C<f.galleria[1]+6)&&!_(C,E)&&(f.tribune.some(T=>T[2]===E&&C>T[0]-7&&C<T[1]+7)||i.some(T=>T[2]===-E&&C>T[0]-18&&C<T[1]+18)),S=3,w=Math.max(1,Math.round((e-t)/S)),I=(e-t)/w;for(let C=0;C<w;C++){let E=t+C*I,T=E+I,R=m(E)+.55,M=m(T)+.55,B=i.find(L=>E>L[0]-14&&E<L[1]+10),P=B?Math.floor(E/S)%2?oh:lh:Np;for(let L of[-1,1]){let N=p(E,L*R,0),q=p(T,L*M,0),V=p(T,L*M,1.02),et=p(E,L*R,1.02),K=g(E,-L);if(jt(a,N,q,V,et,K,P,Up,[0,0,1,0,1,1,0,1]),v(E,L)||jt(a,N,q,V,et,K.map(D=>-D),[128,134,139]),y(E,L)){let rt=E/.8,z=T/.8,it=(Mt,Lt,re,Zt)=>p(Mt,L*(Lt+re),Zt),Z=(xt(n,E,d),[-d.tx,0,-d.tz]),ut=[146,152,158];u.quad(it(E,R,.09,1),it(T,M,.09,1),it(T,M,.09,3),it(E,R,.09,3),rt,z,1/.8,3/.8),u.quad(it(E,R,.09,3),it(T,M,.09,3),it(T,M,.09-.42,3.5),it(E,R,.09-.42,3.5),rt,z,3/.8,3/.8+.82),ni(a,it(E,R,.09,.9),it(E,R,.09+.08,.9),it(E,R,.09+.08,3),it(E,R,.09,3),Z,ut),ni(a,it(E,R,.09,.9),it(E+.08,R,.09,.9),it(E+.08,R,.09,3),it(E,R,.09,3),K,ut),ni(a,it(E,R,.09-.42,3.5-.03),it(E,R,.09,3-.03),it(E,R,.09+.06,3+.05),it(E,R,.09-.38,3.5+.05),Z,ut)}}let k=Math.floor(E/60),H=E-k*60;if(H>=20&&H<35&&!B){let L=k%2?1:-1,N=.49,q=si(Vt.pannello(k%4)),V=[p(E+.04,L*(R-.55+N),.05),p(T-.04,L*(M-.55+N),.05),p(T-.04,L*(M-.55+N),.98),p(E+.04,L*(R-.55+N),.98)],et=g(E,-L);L<0?o.quad(...V,et,de,1,q):o.quad(V[1],V[0],V[3],V[2],et,de,1,q)}}for(let[C,E,T]of i)for(let[R,M,B]of[[C-4,E+4,T],[E-3,E+15,-T]])for(let P=Math.ceil(R/1.2)*1.2;P<M;P+=1.2){let k=(P%s+s)%s;if(!x(k))continue;let H=m(k),L=m(k+1.2),N=Math.round(P/1.2)%2?oh:lh;jt(a,p(k,B*(H-.42),.022),p(k+1.2,B*(L-.42),.022),p(k+1.2,B*(L+.45),.075),p(k,B*(H+.45),.075),[0,1,0],N)}let U=(C,E,T,R,M=[.96,.96,.95],B=.012,P=T,k=R)=>{let H=(C%s+s)%s;x(H)&&h.quad(p(H,T,B),p(H,R,B),p(H+E-C,k,B),p(H+E-C,P,B),[0,1,0],M)},F=[.412,.417,.43];{let C=m(0)-.25;U(-.3,.3,-C,C);for(let E=1;E<=20;E++){let T=-8*E,R=(E%2?1:-1)*2.35;U(T,T+.16,R-1.25,R+1.25);for(let M of[-1.25,1.13])U(T-1.1,T,R+M,R+M+.12);for(let M of[-.8,.8])U(T-4.4,T+2.6,R+M-.1,R+M+.1,F,.01)}}for(let[C,E,T]of this.frenate)for(let R=C;R<E;R+=4)for(let M of[-.8,.8])U(R,Math.min(E,R+4),T+M-.1,T+M+.1,F,.01);this.C.curve.forEach(([C],E)=>{let T=i.find(P=>C>P[0]-25&&C<P[1]+25),R=T?-T[2]:1,M=C-26,B=(P,k,H,L,N,q)=>{let V=xt(n,P),et=[-V.tx,0,-V.tz],K=-V.tz*R,D=V.tx*R,G=V.width/2+1.15+L/2,O=[V.x+K*G-r.x,V.y-r.y,V.z+D*G-r.z],$=[-V.tz,0,V.tx],rt=(z,it,Z=0)=>[O[0]+$[0]*z+et[0]*Z,O[1]+it,O[2]+$[2]*z+et[2]*Z];o.quad(rt(-L/2,k,.02),rt(L/2,k,.02),rt(L/2,H,.02),rt(-L/2,H,.02),et,de,1,si(N)),o.quad(rt(L/2,k),rt(-L/2,k),rt(-L/2,H),rt(L/2,H),et.map(z=>-z),[.4,.42,.45]);for(let z of[-L*.38,L*.38])o.quad(rt(z-.03,-.3,.01),rt(z+.03,-.3,.01),rt(z+.03,q,.01),rt(z-.03,q,.01),et,[.55,.57,.6])};if(x(M)&&!v(M,R)&&B(M,1.35,1.35+2.7*Do/512*1.6,2.7,Vt.nome(E),1.4),[0,4,9,10,13].includes(E))for(let[P,k]of[[0,100],[1,50]]){let H=C-k;x(H)&&!v(H,R)&&B(H,1.15,1.95,.8,Vt.metri(P),1.2)}});for(let[C,E]of[610,2010,2300].entries())x(E)&&this.ponte(o,E,r,si(Vt.ponte(C===1?0:C+1)));for(let C of f.tribune)this.tribuna(a,l,o,C,t,e,p,g,m);if(rh(a,l,o,h,f,t,e,p,g,m,si,Vt,s),f.barche.forEach(([C,E,T,R],M)=>{for(let B=C,P=0;B<E;P++){let k=Zi(M*31+P),H=24+22*k,L=5.6+H*.075;x(B)&&this.barca(a,p(B,T*(m(B)+R),0),g(B,T),H,L/2,P+M*9,-xt(n,B).y-.15),B+=L+1.6+2*Zi(P+50)}}),f.palme){for(let[C,E,T,R]of[[8,196,-1,14],[3104,3292,-1,14],[862,936,1,12],[2210,2390,1,18]])for(let M=C,B=0;M<E;M+=R,B++)if(x(M)){let P=p(M,T*(m(M)+2.1),0);th(a,Qc.palma[0],P[0],P[1]-.1,P[2],8.5+3*Zi(B+C),1,Zi(B*3)*6,[92,136,60],[128,106,82])}}let W=new Oe;W.position.set(r.x,r.y,r.z);let Y=(C,E,T)=>{let R=C.done();if(!R)return;let M=new Dt;M.setAttribute("position",new ot(R.P,3)),M.setAttribute("normal",new ot(R.N,4,!0)),M.setAttribute("aCol",new ot(R.C,4,!0)),M.setAttribute("aUv",new ot(R.U,2)),M.setIndex(new ot(R.I,1));let B=new Pt(M,E);B.renderOrder=T,W.add(B)};Y(a,this.w.matObj,2),Y(l,this.w.matFolla,1),o.p.length&&W.add(o.mesh(this.w.light,this.tex,{lit:.62,side:Vi})),h.p.length&&W.add(h.mesh(this.w.light,this.tex,{decal:!0,side:Nt})),u.p.length&&W.add(u.mesh(this.filo)),this.w.scene.add(W),W.updateMatrixWorld(!0);for(let C of[W,...W.children])C.matrixAutoUpdate=!1;return W}ponte(t,e,i,n){let s=xt(this.route,e),r=s.width/2+1.1,a=[-s.tz,0,s.tx],l=[-s.tx,0,-s.tz],o=(u,f,d=0)=>[s.x-i.x+a[0]*u+l[0]*d,s.y-i.y+f,s.z-i.z+a[2]*u+l[2]*d],h=[.3,.32,.35];t.quad(o(-r,5,.22),o(r,5,.22),o(r,6.35,.22),o(-r,6.35,.22),l,de,1,n),t.quad(o(r,5,-.22),o(-r,5,-.22),o(-r,6.35,-.22),o(r,6.35,-.22),l.map(u=>-u),de,1,n),t.quad(o(-r,5,-.22),o(r,5,-.22),o(r,5,.22),o(-r,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=o(u*r,0);for(let[d,p,m,g,x]of[[[-.16,.16],[.16,.16],0,0,l],[[.16,-.16],[-.16,-.16],0,0,l.map(v=>-v)],[[.16,.16],[.16,-.16],0,0,a],[[-.16,-.16],[-.16,.16],0,0,a.map(v=>-v)]]){let v=(_,y)=>o(u*r+_[0],y,_[1]);t.quad(v(d,-.4),v(p,-.4),v(p,6.35),v(d,6.35),x,h)}}}tribuna(t,e,i,[n,s,r,a,l],o,h,u,f,d){let p=Math.max(1,Math.round((s-n)/6)),m=(s-n)/p,g=2,x=.44,v=.84,_=(S,w)=>r*(d(S)+a+w*v),y=S=>g+S*x;for(let S=0;S<p;S++){let w=n+S*m,I=w+m;if(w<o||w>=h)continue;let U=f(w,-r),F=U.map(E=>-E),W=Lo([U[0]*x,v,U[2]*x]),Y=Math.floor(S/2)%2?[255,255,255]:[236,84,78],C=(E,T,R,M)=>[u(w,_(w,E),T),u(I,_(I,E),T),u(I,_(I,R),M),u(w,_(w,R),M)];if(jt(t,...C(0,y(0),l,y(l)),[0,1,0],Y,Fp,[0,0,m/8,0,m/8,l/8,0,l/8],W),jt(t,...C(l,-2.4,l,y(l)+1.1),F,S%2?[222,226,230]:[206,211,217],12,[0,0,m/4,0,m/4,2,0,2]),S%3===1){let R=w-m*.35,M=I+m*.35,B=(P,k)=>u(P,_(P,l)+r*.06,k);ni(i,B(R,2),B(M,2),B(M,3.75),B(R,3.75),F,de,1,si(Vt.pannello(Math.floor(S/3)%4)))}jt(t,...C(l,y(l),l,y(l)+1.1),U,[226,230,234]),jt(t,...C(0,-.6,0,g),U,[226,230,234]);for(let[E,T]of[[S===0,w],[S===p-1,I]])if(E){let R=u(T,_(T,0),-.6),M=u(T,_(T,l),-.6),B=u(T,_(T,l),y(l)+1.1),P=u(T,_(T,0),g),k=u(T+(T===w?-1:1),0,0),H=u(T,0,0);jt(t,R,M,B,P,[k[0]-H[0],0,k[2]-H[2]],[206,212,218])}{let E=si(Vt.pannello(Math.floor(S/3)%4));for(let T of[0,1]){let R=w+m*T/2+.03,M=w+m*(T+1)/2-.03,B=[u(R,_(R,0)-r*.05,1.04),u(M,_(M,0)-r*.05,1.04),u(M,_(M,0)-r*.05,1.96),u(R,_(R,0)-r*.05,1.96)];r<0?i.quad(...B,U,de,1,E):i.quad(B[1],B[0],B[3],B[2],U,de,1,E)}}for(let E=0;E<l;E++){let T=y(E+.4),R=[u(w,_(w,E+.4),T-.03),u(I,_(I,E+.4),T-.03),u(I,_(I,E+.4),T+1.22),u(w,_(w,E+.4),T+1.22)],M=Zi(S*7+E*13+n),B=Math.floor(M*20)/20,P=B+m/10,k=Math.floor(Zi(S*3+E*5+n)*8),H=k/8+.002,L=(k+1)/8-.002,N=255*(1-.14*E/l)*(.9+.1*M);jt(e,...R,U,[N,N,N],Math.round(254*((n+S*m)/this.route.length)),[B,L,P,L,P,H,B,H],Lo([U[0],.55,U[2]]))}if(S%2===0){let E=u(w,_(w,l),0),T=y(l)+1.1,R=si(S%4?Vt.scacchi:Vt.rosso),M=f(w,1),B=[-M[2],0,M[0]],P=(k,H)=>[E[0]+B[0]*k,E[1]+H,E[2]+B[2]*k];i.box(E[0]-.03,E[1]+T-.4,E[2]-.03,E[0]+.03,E[1]+T+2.6,E[2]+.03,[.7,.72,.75]);for(let k=0;k<4;k++){let H=k/4,L=(k+1)/4,N=V=>R[0]+(R[2]-R[0])*V,q=6.1+.2*k;i.quad(P(H*1.7,T+1.3),P(L*1.7,T+1.3),P(L*1.7,T+2.55),P(H*1.7,T+2.55),M,de,q,[N(H),R[1],N(L),R[3]]),i.quad(P(L*1.7,T+1.3),P(H*1.7,T+1.3),P(H*1.7,T+2.55),P(L*1.7,T+2.55),M.map(V=>-V),de,q,[N(L),R[1],N(H),R[3]])}}}}barca(t,e,i,n,s,r,a){let l=[-i[2],0,i[0]],o=(g,x,v)=>[e[0]+i[0]*g*n+l[0]*x*s,e[1]+a+v,e[2]+i[2]*g*n+l[2]*x*s],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][r%5],f=[252,252,252],d=[74,98,122];for(let g=0;g+1<h.length;g++){let[x,v,_]=h[g],[y,S,w]=h[g+1];for(let I of[-1,1])jt(t,o(x,I*v*.86,-.3),o(y,I*S*.86,-.3),o(y,I*S,w),o(x,I*v,_),l.map(U=>U*I),u);jt(t,o(x,-v,_),o(y,-S,w),o(y,S,w),o(x,v,_),[0,1,0],[214,190,156])}jt(t,o(0,-.8,-.3),o(0,.8,-.3),o(0,.94,1.7),o(0,-.94,1.7),i.map(g=>-g),u);let p=1.9,m=n>34?3:2;for(let g=0;g<m;g++){let x=.14+g*.07,v=.68-g*.13,_=.82-g*.15,y=g===2?1.7:2.25,S=.05,w=(I,U,F,W,Y=0)=>{for(let C of[-1,1])jt(t,o(x-Y,C*F,I),o(v+Y,C*F,I),o(v-S+Y,C*F,U),o(x-Y,C*F,U),l.map(E=>E*C),W);jt(t,o(v+Y,-F,I),o(v+Y,F,I),o(v-S+Y,F,U),o(v-S+Y,-F,U),i,W)};w(p,p+y,_,f),w(p+y*.42,p+y*.76,_+.012,d,.002),jt(t,o(x,-_,p),o(x,_,p),o(x,_,p+y),o(x,-_,p+y),i.map(I=>-I),f),jt(t,o(x-.002,-_*.8,p+.1),o(x-.002,_*.8,p+.1),o(x-.002,_*.8,p+y*.8),o(x-.002,-_*.8,p+y*.8),i.map(I=>-I),d),jt(t,o(x-.05,-_-.06,p+y),o(v,-_-.06,p+y),o(v,_+.06,p+y),o(x-.05,_+.06,p+y),[0,1,0],f),p+=y}for(let g of[-1,1])t.box(...o(.34,g*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...o(.34,0,p+1.3),i[0],i[2],s*.36,.36,.16,[236,239,242]),t.box(...o(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...o(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=xt(t,e),n=i.width/2+1.2,s=new At,r=[.16,.17,.2],a=si(Vt.arco),l=new At;for(let o of[-1,1])s.box(o*n-.22,-.8,-.22,o*n+.22,6.9,.22,r);s.box(-n-.22,5.6,-.3,n+.22,6.95,.3,r),s.quad([-n,5.68,.31],[n,5.68,.31],[n,6.87,.31],[-n,6.87,.31],[0,0,1],de,1,a),s.quad([n,5.68,-.31],[-n,5.68,-.31],[-n,6.87,-.31],[n,6.87,-.31],[0,0,-1],de,1,a);for(let o=0;o<5;o++){let h=(o-2)*.95;s.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[s,[.26,.05,.05],.168],[l,[1,.12,.08],.176]]){let g=(x,v)=>[h+Math.cos(x/10*2*Math.PI)*v,u+Math.sin(x/10*2*Math.PI)*v,p];for(let x=0;x<10;x+=2)f.quad([h,u,p],g(x,.22),g(x+1,.22),g(x+2,.22),[0,0,1],d)}}this.portale=Be(s.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=Be(l.mesh(this.w.light,this.tex,{lit:0}),i);for(let o of[this.portale,this.luci])this.w.scene.add(o),o.updateMatrixWorld(!0),o.matrixAutoUpdate=!1}schermone(){let t=this.route,e=xt(t,188),i=new At,n=4.2,s=n*1.17,r=3.4;this.tela=se(384,224,()=>{},4),i.quad([-n,r,.02],[n,r,.02],[n,r+s,.02],[-n,r+s,.02],[0,0,1],de,1),i.box(-n-.25,r-.25,-.6,n+.25,r+s+.25,0,[.14,.15,.17]);for(let l of[-2.6,2.6])i.box(l-.14,-.6,-.45,l+.14,r,-.17,[.5,.52,.55]);let a=this.video=Be(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+6.4);a.rotation.y-=.16,this.w.scene.add(a),a.updateMatrixWorld(!0),a.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,n=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*n*n-i.z)*.05,this.ola!==null){let f=(e-this.ola)/7e3;f>1?(this.ola=null,i.y=0):(i.x=f%1,i.y=.62*Math.min(1,f*6,(1-f)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let s=t.p,r=Math.min(.1,Math.max(0,(e-this.prima)/1e3)),a=this.C;this.prima=e;let l=this.auto.aggiorna(r,t.state==="corsa",t.S,t.bike.v,e),o=this.auto.arrivo;t.onSuono?.(l,t.bike.v),t.blu=o<6;let h=o<9,u=this.gente;this.bandiere.visible=h,u.inizia(),this.persone.forEach((f,d)=>u.uno(f.x,f.y,f.z,f.dir,0,0,f.posto&&h?.4+.06*Math.sin(e/170+d):0,f.divisa,f.seme)),u.fine();{let f=this.eli,d=f.corpo.position,p=e/1e3,m=.55*Math.sin(p/19)-.12,g=Math.cos(m),x=Math.sin(m),v=225+25*Math.sin(p/11),_=this.volo?1-Math.exp(-r/3):1;this.volo=!0,d.x+=(s.x+(s.tx*g-s.tz*x)*v-d.x)*_,d.y+=(s.y+60+4*Math.sin(p/7)-d.y)*_,d.z+=(s.z+(s.tz*g+s.tx*x)*v-d.z)*_,f.corpo.rotation.set(.09,Math.atan2(s.x-d.x,s.z-d.z)+1.2,.05*Math.sin(p/3)),f.pale.rotation.y=p*27%6.283}if(e-this.quando>990){this.quando=e;for(let f of this.tratti)f.visible=Math.hypot(f.position.x-s.x,f.position.z-s.z)<560;t.pubblico=[...a.tribune,a.box].some(f=>s.s>f[0]-30&&s.s<f[1]+30),Math.hypot(this.video.position.x-s.x,this.video.position.z-s.z)<320&&ds.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video,this.bandiere,this.eli.pale,this.eli.corpo])this.w.scene.remove(e),t(e);this.auto.dispose(),this.gente.dispose(),this.filo.uniforms.uMap.value.dispose(),this.filo.dispose(),this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var ch=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],hh=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],uh=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function kp(c,t){let e=new Oe,i={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"},n=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],s=new Ln,r={x:0,y:0,z:0};return s.quad(...n,0,1,0,1),e.add(new Ei(c.shared,i).group,...vc(c.light),new fs(c).mesh),(t.zone.length||t.circuito)&&e.add(new Ai(c,1,Wr,r).gruppo),t.zone.length&&e.add(new Cn(c,r,[[0,0,0]],"#ffffff").mesh),t.circuito&&e.add(new Pn(c,t,1).gruppo,s.mesh(qr(c.light))),e}var fh=c=>!!c.closed&&(c.length<2500||!!c.circuito),No=class{constructor(t){Object.assign(this,t),this.look=Ir(this.look,this.athlete);let e=this.athlete;this.bike=new ta({kg:e.kg,cda:Qr(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=fh(this.route),this.state="carico",this.manual=null,this.hrp=new jo,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=Xo(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?Yo(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&Zo(this.plan),this.rec=new Jo({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.corto&&this.primato||0,this.measured=0,this.camPos=new A,this.camLook=new A}locate(t,e){let i=this.route.length,n,s=1;if(this.route.closed)n=(t%i+i)%i;else{let r=(t%(2*i)+2*i)%(2*i);r<=i?n=r:(n=2*i-r,s=-1)}return xt(this.route,n,e),e.s=n,e.dir=s,s<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,n=this.route.length,s=i.s+i.dir*t;if(this.route.closed)xt(this.route,s,e);else{let r=Math.max(0,Math.min(n,s));xt(this.route,r,e);let a=s-r;e.x+=e.tx*a,e.z+=e.tz*a}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new Ei(e.shared,this.look),i.add(this.me.group),this.others=[];let n=this.route.length;for(let o=0;o<(this.opts.compagni|0);o++)this.others.push(this.mate(o,Math.min(n*.4,14+o*30+Math.random()*18)*(this.route.closed&&o%3===2?-.5:1)));this.props=[];let s=o=>(i.add(o),this.props.push(o),o);this.route.circuito||s(go(e.light,this.route,Math.min(14,n*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||s(go(e.light,this.route,n-3,"ARRIVO",this.route.name)),this.festa=new fs(e),this.opts.tifo!==!1&&this.tifa(!0),this.arene=Jc(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(this.gp=new Xr(e,this.route,this.athlete.nome,this.opts.monoposto!==!1)),this.locate(0,this.p={});let r=this.p,a=performance.now(),l=0;for(;;){e.stream(r.x,r.z,r.tx,r.tz),e.integrate(4);let o=[...e.cells.keys()].length;l=Math.max(l,o+(e.missing||0));let h=l>0&&o>=Math.min(l,26)&&(e.orizzonte||performance.now()-a>8e3);if(t?.(Math.min(1,o/Math.min(l||1,26)*.92+(e.orizzonte?.08:0))),h||performance.now()-a>45e3&&o>6)break;if(performance.now()-a>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}for(let o of this.route.zone)e.names.push({name:o.name,from:o.a+4,to:o.b-4});if(this.route.circuito){let o=this.route.ds;for(let[h,u]of Ms[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/o),to:Math.round((h+f*.7)/o),curva:!0})}}e.names.sort((o,h)=>o.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}mate(t,e){let i=58+Math.random()*24,n=hh[t%hh.length],s=ch[(t*5+Math.floor(Math.random()*3))%ch.length],r=this.athlete.ftp/this.athlete.kg,a=Math.max(1.3,r*(.55+.38*Math.random())),l=()=>Math.random(),o={pelle:uh[Math.floor(l()*uh.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(l()*4)],maglia:n[0],maglia2:n[1],motivo:n[2],pantaloni:"#15171a",casco:l()<.5?"#f2f2f0":n[0],scarpe:"#f4f4f2",calze:l()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(l()*5)],cerchi:"#26282c",corporatura:l()*.7,altezza:l(),numero:String(11+t*7),nome:s.toUpperCase()},h=new Ei(this.world.shared,o),u=xo(s,`${a.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new ta({kg:i,cda:Qr(168,i)});return f.v=0,{r:h,b:f,S:e,name:s,wkg:a,base:a,lane:1+t%3*.45,lat:1.2,cad:82+l()*12,label:u,k:l()*9}}effort(t){let e=this.sensors,i=performance.now(),n=e.read("hr"),s=e.read("power"),r=e.read("speed"),a=e.read("cadence");this.hr=n?n.v:null;let l=0;if(n&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,n.v)),this.manual!==null?(l=this.manual,this.kind="manuale"):s?(l=s.v,this.kind="misurata"):r?(l=r.v>.4?(na[this.cfg().rullo]||na.kurt).f(r.v):0,this.kind="dalla velocit\xE0"):n?(l=this.hrp.value(this.athlete,t,a?a.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=l,this.watts+=(l-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),l===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!n){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*l/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=a?a.v:null;let o=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=a?a.v:o&&this.tc?this.tc:o;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;bn.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let n=this.route,s=this.locate(this.S,this.p),r=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let a=0;for(let f of this.others)a=Math.max(a,ia(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(a-this.draft)*Math.min(1,e*2);let l=ea(n,s.s,r.v,s.dir);if(!n.closed){let f=s.dir>0?n.length-s.s:s.s;l=Math.min(l,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let o=r.v;r.step(e,this.watts,{grade:s.grade,rho:Ko(s.y),type:s.type,draft:this.draft,vmax:l}),this.S+=(o+r.v)/2*e,this.gradeNow=s.grade,this.braking=r.v>l+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);this.festa.aggiorna(t);let h=r.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,r.v*1.5),{}),d=s.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let m=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(m?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&$o(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,n=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let r=n?n.i:-1;this.plan&&(r!==this.seg?(this.seg=r,this.onEvent("blocco",n),n||this.festeggia()):n&&n.left<=4&&n.left>=2&&n.next&&this.onEvent("conto",n.left-1),this.wt++),this.tc=n?.cad||0,this.richiamo(n),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:n&&n.watts!==null?n.watts*this.bias:NaN,tc:n?.cad??NaN,seg:n?n.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||(this.onEvent("arrivo",this.t),this.festeggia()));let a=this.route.length;if(this.corto&&this.S>=(this.giro+1)*a){let l=this.t-1+((this.giro+1)*a-this.prima)/Math.max(1e-6,this.S-this.prima),o=l-this.tGiro,h=!this.tBest||o<this.tBest,u=!!this.record&&o<this.record,f=this.record||this.tBest;this.giro++,this.tGiro=l;for(let d of this.arene)d.parti();h&&(this.tBest=o),(!this.record||u)&&(this.record=o),(u||h&&this.giro>1)&&this.festeggia(),this.onEvent("giro",{n:this.giro,t:o,meglio:h&&this.giro>1,record:u,dal:f?o-f:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}festeggia(){let t=this.along(20,{}),e=this.look;this.festa.lancia(t.x,t.y,t.z,[e.maglia,e.maglia2,"#ffd21a"],this.last)}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),n=t.S-this.S;t.k+=e*.12;let s=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,r=t.base*t.b.kg*Math.max(.05,s),a=ia(-n-1.6,0),l=ea(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(r=0,t.b.v=0),t.b.step(e,r,{grade:i.grade,rho:1.18,type:i.type,draft:a,vmax:l}),t.S+=t.b.v*e,Math.abs(n)>420){let p=n>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let o=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let m=p.S-t.S;m>0&&m<5&&Math.abs(p.lat-t.lat)<.8&&(o=p.lat-1.05)}t.lat+=(Math.max(-.4,o)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(n)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,r<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(n)<45&&n>-3,t.r.shadow.visible=Math.abs(n)<60,t.r.lontano(Math.abs(n)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,n=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let s=Math.min(1.35,n-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(s=f.lat-1)}this.lat+=(s-this.lat)*Math.min(1,t*(this.turn?1.5:1));let r=e.x-e.tz*this.lat,a=e.z+e.tx*this.lat,l=e.tx,o=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[l,o]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;this.me.pose(t,i.v,this.cad,u),this.me.place(r,e.y,a,l,o,e.grade,this.lean),this.pos={x:r,y:e.y,z:a,tx:l,tz:o}}camera(t,e=!1){let i=this.p,n=this.world.camera,s=this.lat,r=this.cp||=new A,a=this.cq||=new A,l=this.cA||={},o=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let x=Math.exp(-t*.55);this.orbit.a*=x,this.orbit.h*=x}let f=!!this.turn,d=(x,v,_,y)=>{this.along(x,l),y.set(l.x-l.tz*v,l.y+_,l.z+l.tx*v)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let x=this.orbit.a,v=2+this.orbit.h*5,_=5.4+this.orbit.h*5,y=Math.cos(x),S=Math.sin(x),w=o.tx*y-o.tz*S,I=o.tz*y+o.tx*S;r.set(o.x-w*_,o.y+v,o.z-I*_),a.set(o.x+w*2,o.y+1.1,o.z+I*2),u=8}else this.cam===0?(d(-5.3,s,2.15,r),d(11,s,1.15,a)):this.cam===1?(d(-12,s*.4,6.2,r),d(15,s*.6,.2,a)):this.cam===2?(r.set(o.x-o.tx*.3,o.y+1.43,o.z-o.tz*.3),d(12,s,.55,a),h=68,u=14):this.cam===3?(r.set(o.x-o.tz*3.6+o.tx*.7,o.y+1.5,o.z+o.tx*3.6+o.tz*.7),a.set(o.x+o.tx*.5,o.y+.92,o.z+o.tz*.5),u=12,(i.width||6)<5.4&&r.lerp(a,.18)):(d(4.6,s-.5,1.55,r),a.set(o.x,o.y+1,o.z),u=9);let p=e?1:1-Math.exp(-t*u),m=this.camPos.distanceToSquared(r)>900;if(m?(this.camPos.copy(r),this.camLook.copy(a)):(this.camPos.lerp(r,p),this.camLook.lerp(a,p)),!e&&t&&!m){let x=this.bike.v*t*(1-p);this.camPos.x+=o.tx*x,this.camPos.z+=o.tz*x,this.camLook.x+=o.tx*x,this.camLook.z+=o.tz*x}n.position.copy(this.camPos),n.lookAt(this.camLook);let g=h+Math.min(9,this.bike.v*.45)+(n.aspect<1?14:0);Math.abs(n.fov-g)>.05&&(n.fov+=(g-n.fov)*Math.min(1,t*2+(e?1:0)),n.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.tifo=t?new Ur(this.world,this.route,this.athlete.nome):null,t&&this.p&&this.tifo.aggiorna(this.p.s,this.p.dir)}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir);let t=this.route.length,e=this.world.scene,i=this.p.s,n=Math.floor(this.S/40)*this.p.dir;if(n!==this.sceneAt){this.sceneAt=n;for(let s=1;s*1e3<t-80;s++){let r=Math.abs(s*1e3-i),a=this.signs.get(s);if(r<330&&!a){let l=xt(this.route,s*1e3).y,o=Math.max(0,Math.min(t,s*1e3+this.p.dir*1e3)),h=(xt(this.route,o).y-l)/Math.max(1,Math.abs(o-s*1e3)),u=xc(this.world.light,this.route,s*1e3,this.p.dir>0?s:Math.round(t/1e3-s),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(s,u)}else a&&(r>420||a.dir!==this.p.dir)&&(e.remove(a),mo(a),this.signs.delete(s))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let n of this.names){if(n.from>t+4*e)break;t>=n.from-6*e&&t<=n.to+10*e&&(this.lastStreet=n)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),mo(e));this.tifo?.dispose(),this.festa?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var gh={};bh(gh,{hide:()=>qp,init:()=>Gp,render:()=>mh,show:()=>Wp});var Hp={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},dh=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],Vp=(c,t)=>[`<rect width="50" height="50" fill="${c}"/>`,`<rect width="50" height="50" fill="${c}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${c}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${c}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${c}"/><rect width="50" height="20" fill="${t}"/>`],Uo,Ot=null,Yr=0,$r=!1,Zr=()=>Ir(Ze.get("look"),Ze.get("atleta"));function Gp(c){Uo=c}function ph(){let c=Ze.get("look"),t=Ze.get("atleta"),e=oi("#garage");e.innerHTML="";let i=o=>{Ze.patch("look",o),Ot?.r.setLook(Zr()),ph()},n=(o,h)=>{let u=Te(`<div class="tinta"><span>${o}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},s=Te(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${ys(t.nome)}" aria-label="Nome" autocomplete="off">`);s.onchange=()=>{Ze.patch("atleta",{nome:s.value.trim(),anonimo:!s.value.trim()}),i({})},n("Nome",[s]).querySelector("div").append(Te(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let r=Te(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${ys(c.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);r.onchange=()=>{let o=r.value.trim();i({nome:o.toUpperCase()===(t.nome||"").toUpperCase()?null:o})},n("Nome sulla maglia",[r]);let a=Te(`<input type="text" maxlength="3" inputmode="numeric" value="${ys(c.numero)}" aria-label="Numero" style="width:96px">`);a.onchange=()=>i({numero:a.value.replace(/\D/g,"")}),n("Numero",[a]);let l=Te('<div class="motivi"></div>');Vp(c.maglia,c.maglia2).forEach((o,h)=>{let u=Te(`<button type="button" aria-label="${dh[h]}" title="${dh[h]}" aria-pressed="${c.motivo===h}"><svg viewBox="0 0 50 50">${o}</svg></button>`);u.onclick=()=>i({motivo:h}),l.append(u)}),n("Disegno maglia",[l]);for(let[o,[h,u,f]]of Object.entries(Hp)){let d=Te('<div class="campioni"></div>');for(let p of u){let m=Te(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${c[o]===p}"></button>`);m.onclick=()=>i({[o]:p}),d.append(m)}if(f){let p=Te(`<input type="color" value="${c[o]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[o]:p.value}),d.append(p)}n(h,[d])}for(let[o,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=Te(`<input type="range" min="0" max="1" step="0.05" value="${c[o]}" aria-label="${h}">`);u.oninput=()=>{Ze.patch("look",{[o]:+u.value}),Ot?.r.setLook(Zr())},n(h,[u])}}function Wp(){ph();let c=Uo.world();if($r=!0,oi("#menu").classList.add("vetro"),oi("#gl").classList.remove("spento"),!Ot){let i=new xi,n=new Ei(c.shared,Zr());i.add(n.group);let s={uA:{value:new A(.8,.83,.85)},uB:{value:new A(.62,.66,.69)}},r=new Pt(new Qn(40,48).rotateX(-Math.PI/2),new Rt({glslVersion:Ut,uniforms:s,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(r),Ot={s:i,r:n,cam:new ki(34,1,.1,80),a:.75,h:.32,va:.25};let a=oi("#vetrina"),l=null;a.onpointerdown=o=>{l=[o.clientX,o.clientY],a.setPointerCapture(o.pointerId),Ot.va=0},a.onpointermove=o=>{l&&(Ot.a-=(o.clientX-l[0])*.009,Ot.h=Math.max(.05,Math.min(1.2,Ot.h+(o.clientY-l[1])*.005)),l=[o.clientX,o.clientY])},a.onpointerup=a.onpointercancel=()=>{l=null}}Ot.r.setLook(Zr()),Ot.light=c.lightName,c.setLight("giorno");let t=performance.now(),e=i=>{if(!$r||(Yr=requestAnimationFrame(e),i-t<30))return;let n=Math.min(.05,(i-t)/1e3);t=i,mh(c,n)};cancelAnimationFrame(Yr),Yr=requestAnimationFrame(e)}function mh(c,t){let e=c.renderer,i=oi("#vetrina").getBoundingClientRect(),n=innerHeight;Ot.a+=Ot.va*t,Ot.r.pose(t,7,74),Ot.r.place(0,0,0,0,-1,0,0);let s=4.5,r=Ot.cam;r.aspect=i.width/i.height,r.fov=r.aspect<.9?46:34,r.position.set(Math.sin(Ot.a)*s*Math.cos(Ot.h),.85+Math.sin(Ot.h)*s,Math.cos(Ot.a)*s*Math.cos(Ot.h)),r.lookAt(0,.84,0),r.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,n-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(Ot.s,r),e.setViewport(0,0,innerWidth,innerHeight)}function qp(){$r&&($r=!1,cancelAnimationFrame(Yr),oi("#menu").classList.remove("vetro"),oi("#gl").classList.add("spento"),Uo.world().setLight(Ze.get("corsa").luce))}export{No as Ride,Eo as World,gh as ciclista,fh as corto,Uc as disegniTifo,kp as provini};
