import{$ as ph,A as jo,C as lh,E as Rr,G as ch,H as Fs,K as ne,L as hh,O as uh,P as fh,Q as dh,b as Pd,e as ih,ea as mh,g as nh,ga as gh,h as sh,ha as Qo,i as $i,ia as tl,ja as el,k as Ko,ka as il,l as rh,la as xh,ma as nl,q as ah,s as wr,t as on,v as di,y as Us,z as oh}from"./chunk-ZOSWR3XR.js";var Xh=0,Dl=1,qh=2;var or=1,Yh=2,vs=3,xi=0,Ue=1,me=2,Fn=0,ys=1,Ul=2,Fl=3,Ol=4,Zh=5;var On=100,$h=101,Jh=102,Kh=103,jh=104,Qh=200,tu=201,eu=202,iu=203,Bl=204,zl=205,nu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,ra=0,aa=1,oa=2,cs=3,la=4,ca=5,ha=6,ua=7,kl=0,fu=1,du=2,Hi=0,Vl=1,Hl=2,Gl=3,Wl=4,Xl=5,ql=6,Yl=7;var Zl=300,sn=301,vn=302,lr=303,cr=304,hs=1e3,mi=1001,fa=1002,ce=1003,Oa=1004;var $l=1005;var Ie=1006,pu=1007;var Gi=1008;var ii=1009,Jl=1010,Kl=1011,Ms=1012,Ba=1013,Pi=1014,_i=1015,Li=1016,za=1017,ka=1018,Bn=1020,jl=35902,Ql=35899,tc=1021,ec=1022,ni=1023,Bi=1026,Wi=1027,ic=1028,Va=1029,yn=1030,Ha=1031;var Ga=1033,hr=33776,ur=33777,fr=33778,dr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,$a=37492,Ja=37496,Ka=37488,ja=37489,pr=37490,Qa=37491,to=37808,eo=37809,io=37810,no=37811,so=37812,ro=37813,ao=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,fo=37820,po=37821,mo=36492,go=36494,xo=36495,_o=36283,vo=36284,mr=36285,yo=36286;var Ws=2300,da=2301,na=2302,Rl=2303,Cl=2400,Il=2401,Pl=2402;var mu=3200;var nc=0,gu=1,si="",je="srgb",Ln="srgb-linear",Xs="linear",Kt="srgb";var sa=7680;var sc=7682;var rc=514;var xu=519,_u=512,vu=513,yu=514,ac=515,Mu=516,Su=517,oc=518,lc=519,cc=35044;var ri="300 es",gi=2e3,qs=2001;function Ld(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Dd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bu(){let n=Ys("canvas");return n.style.display="block",n}var _h={},us=null;function Zs(...n){let t="THREE."+n.shift();us?us("log",t,...n):console.log(t,...n)}function Eu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Nt(...n){n=Eu(n);let t="THREE."+n.shift();if(us)us("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ct(...n){n=Eu(n);let t="THREE."+n.shift();if(us)us("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Oi(...n){let t=n.join(" ");t in _h||(_h[t]=!0,Nt(...n))}function Tu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Au={[ra]:ra,[oa]:ha,[la]:la,[cs]:ca,[aa]:aa,[ha]:oa,[ua]:ua,[ca]:cs},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,pa=180/Math.PI;function zn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function Ud(n,t){return(n%t+t)%t}function rl(n,t,e){return(1-e)*n+e*t}function Mo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function So(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ru(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=So(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ki=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new H,vh=new ki,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],S=s[1],T=s[4],E=s[7],R=s[2],b=s[5],x=s[8];return r[0]=a*_+o*S+c*R,r[3]=a*g+o*T+c*b,r[6]=a*m+o*E+c*x,r[1]=l*_+h*S+u*R,r[4]=l*g+h*T+u*b,r[7]=l*m+h*E+u*x,r[2]=f*_+d*S+p*R,r[5]=f*g+d*T+p*b,r[8]=f*m+d*E+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new Ut,yh=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let n={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=en(s.r),s.g=en(s.g),s.b=en(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ln]:{primaries:t,whitePoint:i,transfer:Xs,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Kt,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var Gt=Fd();function en(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xn,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xn===void 0&&(Xn=Ys("canvas")),Xn.width=t.width,Xn.height=t.height;let s=Xn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=en(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(en(e[i]/255)*255):e[i]=en(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Bd=0,cl=new H,Pe=class n extends zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mi,s=mi,r=Ie,a=Gi,o=ni,c=ii,l=n.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=zn(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Zl;Pe.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,E=(d+1)/2,R=(m+1)/2,b=(h+f)/4,x=(u+_)/4,M=(p+g)/4;return T>E&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=x/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=b/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=M/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends ga{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nn=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qn.setFromMatrixColumn(t,0).length(),r=1/qn.setFromMatrixColumn(t,1).length(),a=1/qn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,i){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ln.crossVectors(i,Je),ln.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ln.crossVectors(i,Je)),ln.normalize(),Cr.crossVectors(Je,ln),s[0]=ln.x,s[4]=Cr.x,s[8]=Je.x,s[1]=ln.y,s[5]=Cr.y,s[9]=Je.y,s[2]=ln.z,s[6]=Cr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],S=i[3],T=i[7],E=i[11],R=i[15],b=s[0],x=s[4],M=s[8],I=s[12],C=s[1],L=s[5],U=s[9],w=s[13],N=s[2],O=s[6],k=s[10],D=s[14],X=s[3],z=s[7],V=s[11],Q=s[15];return r[0]=a*b+o*C+c*N+l*X,r[4]=a*x+o*L+c*O+l*z,r[8]=a*M+o*U+c*k+l*V,r[12]=a*I+o*w+c*D+l*Q,r[1]=h*b+u*C+f*N+d*X,r[5]=h*x+u*L+f*O+d*z,r[9]=h*M+u*U+f*k+d*V,r[13]=h*I+u*w+f*D+d*Q,r[2]=p*b+_*C+g*N+m*X,r[6]=p*x+_*L+g*O+m*z,r[10]=p*M+_*U+g*k+m*V,r[14]=p*I+_*w+g*D+m*Q,r[3]=S*b+T*C+E*N+R*X,r[7]=S*x+T*L+E*O+R*z,r[11]=S*M+T*U+E*k+R*V,r[15]=S*I+T*w+E*D+R*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],S=c*d-l*f,T=o*d-l*u,E=o*f-c*u,R=a*d-l*h,b=a*f-c*h,x=a*u-o*h;return e*(_*S-g*T+m*E)-i*(p*S-g*R+m*b)+s*(p*T-_*R+m*x)-r*(p*E-_*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],S=e*o-i*a,T=e*c-s*a,E=e*l-r*a,R=i*c-s*o,b=i*l-r*o,x=s*l-r*c,M=h*_-u*p,I=h*g-f*p,C=h*m-d*p,L=u*g-f*_,U=u*m-d*_,w=f*m-d*g,N=S*w-T*U+E*L+R*C-b*I+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*w-c*U+l*L)*O,t[1]=(s*U-i*w-r*L)*O,t[2]=(_*x-g*b+m*R)*O,t[3]=(f*b-u*x-d*R)*O,t[4]=(c*C-a*w-l*I)*O,t[5]=(e*w-s*C+r*I)*O,t[6]=(g*E-p*x-m*T)*O,t[7]=(h*x-f*E+d*T)*O,t[8]=(a*U-o*C+l*M)*O,t[9]=(i*C-e*U-r*M)*O,t[10]=(p*b-_*E+m*S)*O,t[11]=(u*E-h*b-d*S)*O,t[12]=(o*I-a*L-c*M)*O,t[13]=(e*L-i*I+s*M)*O,t[14]=(_*T-p*R-g*S)*O,t[15]=(h*R-u*T+f*S)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,S=c*l,T=c*h,E=c*u,R=i.x,b=i.y,x=i.z;return s[0]=(1-(_+m))*R,s[1]=(d+E)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-E)*b,s[5]=(1-(f+m))*b,s[6]=(g+S)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(g-S)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qn.set(s[0],s[1],s[2]).length(),o=qn.set(s[4],s[5],s[6]).length(),c=qn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let l=1/a,h=1/o,u=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=gi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===qs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===gi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===qs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qn=new H,Ti=new le,zd=new H(0,0,0),kd=new H(1,1,1),ln=new H,Cr=new H,Je=new H,Sh=new le,bh=new ki,fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vd=0,Eh=new H,Yn=new ki,Ji=new le,Ir=new H,Os=new H,Hd=new H,Gd=new ki,Th=new H(1,0,0),Ah=new H(0,1,0),wh=new H(0,0,1),Rh={type:"added"},Wd={type:"removed"},Zn={type:"childadded",child:null},hl={type:"childremoved",child:null},ul=!0,fl=!0,Ii=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new fn,i=new ki,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ut}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=ul,this.matrixWorldAutoUpdate=fl,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.premultiply(Yn),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ir.copy(t):Ir.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Os,Ir,this.up):Ji.lookAt(Ir,Os,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Yn.setFromRotationMatrix(Ji),this.quaternion.premultiply(Yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fl=t}};Ii.DEFAULT_UP=new H(0,1,0);var Qe=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},wn={h:0,s:0,l:0};function dl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Gt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Gt.workingColorSpace){if(t=Ud(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=dl(a,r,t+1/3),this.g=dl(a,r,t),this.b=dl(a,r,t-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Gt.workingToColorSpace(Ve.copy(this),t),Math.round(Xt(Ve.r*255,0,255))*65536+Math.round(Xt(Ve.g*255,0,255))*256+Math.round(Xt(Ve.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=je){Gt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(wn),Ai.s===0&&(Ai.h=wn.h),wn.s===0&&(wn.h=Ai.h);let i=rl(Ai.h,wn.h,e),s=rl(Ai.s,wn.s,e),r=rl(Ai.l,wn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Yt;Yt.NAMES=Cu;var dn=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new H,Ki=new H,pl=new H,ji=new H,$n=new H,Jn=new H,Ch=new H,ml=new H,gl=new H,xl=new H,_l=new jt,vl=new jt,yl=new jt,ps=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),Ki.subVectors(i,e),pl.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(Ki),c=wi.dot(pl),l=Ki.dot(Ki),h=Ki.dot(pl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(a,ji.y),c.addScaledVector(o,ji.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return _l.setScalar(0),vl.setScalar(0),yl.setScalar(0),_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,i),yl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(yl,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),Ki.subVectors(t,e),wi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),wi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$n.subVectors(s,i),Jn.subVectors(r,i),ml.subVectors(t,i);let c=$n.dot(ml),l=Jn.dot(ml);if(c<=0&&l<=0)return e.copy(i);gl.subVectors(t,s);let h=$n.dot(gl),u=Jn.dot(gl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector($n,a);xl.subVectors(t,r);let d=$n.dot(xl),p=Jn.dot(xl);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Jn,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Ch.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ch,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(i).addScaledVector($n,a).addScaledVector(Jn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bs),Lr.subVectors(this.max,Bs),Kn.subVectors(t.a,Bs),jn.subVectors(t.b,Bs),Qn.subVectors(t.c,Bs),!Ml(qd,Kn,jn,Qn,Lr)))return!1;cn.subVectors(jn,Kn),hn.subVectors(Qn,jn),Rn.subVectors(Kn,Qn);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Rn.z,Rn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Rn.z,0,-Rn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Rn.y,Rn.x,0];return Ml(e,Kn,jn,Qn,Lr)?(Nr.crossVectors(cn,hn),e=[Nr.x,Nr.y,Nr.z],Ml(e,Kn,jn,Qn,Lr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new H,new H,new H,new H,new H,new H,new H,new H],Ri=new H,Pr=new pn,Kn=new H,jn=new H,Qn=new H,cn=new H,hn=new H,Rn=new H,Bs=new H,Lr=new H,Nr=new H,Cn=new H,qd=[1,0,0,0,1,0,0,0,1];function Ml(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cn.fromArray(n,r);let o=s.x*Math.abs(Cn.x)+s.y*Math.abs(Cn.y)+s.z*Math.abs(Cn.z),c=t.dot(Cn),l=e.dot(Cn),h=i.dot(Cn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ve=new H,Dr=new Dt,Yd=0,Ot=class extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cc,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?So(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ru(t,this.array)}};var Js=class extends Ot{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ks=class extends Ot{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Ot{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zd=new pn,zs=new H,Sl=new H,Vi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Sl)),this.expandByPoint(zs.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$d=0,pi=new le,bl=new Ii,ts=new H,Ke=new pn,ks=new pn,Ui=new H,Ur=new H,Fr=new H,he=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?Ks:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,Ke.min),Fr.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ur.addVectors(Ke.min,ks.min),Fr.addVectors(Ke.max,ks.max),Ke.expandByPoint(Ur),Ke.expandByPoint(Fr)):(Ke.expandByPoint(ks.min),Ke.expandByPoint(ks.max))}Ke.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ui.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(t,l),Ui.add(ts)),s=Math.max(s,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new H,c[I]=new H;let h=new H,u=new H,f=new H,d=new Dt,p=new Dt,_=new Dt,g=new H,m=new H;function S(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),o[I].add(g),o[C].add(g),o[L].add(g),c[I].add(m),c[C].add(m),c[L].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,C=T.length;I<C;++I){let L=T[I],U=L.start,w=L.count;for(let N=U,O=Math.min(t.count,U+w);N<O;N+=3)S(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let E=new H,R=new H,b=new H,x=new H;function M(I){b.fromBufferAttribute(s,I),x.copy(b);let C=o[I];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),R.crossVectors(x,C);let U=R.dot(c[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,U)}for(let I=0,C=i.count;I<C;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ot(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ih(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ih(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ih(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zn()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var We=new H,js=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?So(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ot(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ru(t,this.data.array)}},El=new H,Jd=new H,Kd=new Ut,Ci=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=El.subVectors(i,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jd=0,mn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ms=class extends mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},es,Vs=new H,is=new H,ns=new H,ss=new Dt,Hs=new Dt,Iu=new le,Or=new H,Gs=new H,Br=new H,Ph=new Dt,Tl=new Dt,Lh=new Dt,Qs=class extends Ii{constructor(t=new ms){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _a(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new js(i,3,0,!1)),es.setAttribute("uv",new js(i,2,3,!1))}this.geometry=es,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ns.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;zr(Or.set(-.5,-.5,0),ns,a,is,s,r),zr(Gs.set(.5,-.5,0),ns,a,is,s,r),zr(Br.set(.5,.5,0),ns,a,is,s,r),Ph.set(0,0),Tl.set(1,0),Lh.set(1,1);let o=t.ray.intersectTriangle(Or,Gs,Br,!1,Vs);if(o===null&&(zr(Gs.set(-.5,.5,0),ns,a,is,s,r),Tl.set(0,1),o=t.ray.intersectTriangle(Or,Br,Gs,!1,Vs),o===null))return;let c=t.ray.origin.distanceTo(Vs);c<t.near||c>t.far||e.push({distance:c,point:Vs.clone(),uv:ps.getInterpolation(Vs,Or,Gs,Br,Ph,Tl,Lh,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zr(n,t,e,i,s,r){ss.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hs.x=r*ss.x-s*ss.y,Hs.y=s*ss.x+r*ss.y):Hs.copy(ss),n.copy(t),n.x+=Hs.x,n.y+=Hs.y,n.applyMatrix4(Iu)}var tn=new H,Al=new H,kr=new H,Vr=new H,va=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Al.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=Vr.dot(this.direction),c=-Vr.dot(kr),l=Vr.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Al).addScaledVector(kr,f),d}intersectSphere(t,e){if(t.radius<0)return null;tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),s=tn.dot(tn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=i.x-a.x,S=i.y-a.y,T=i.z-a.z,E=Math.abs(c),R=Math.abs(l),b=Math.abs(h),x,M,I,C,L,U,w,N,O,k,D,X;if(E>=R&&E>=b?(I=c,U=u,O=p,X=m,c>=0?(x=l,M=h,C=f,L=d,w=_,N=g,k=S,D=T):(x=h,M=l,C=d,L=f,w=g,N=_,k=T,D=S)):R>=b?(I=l,U=f,O=_,X=S,l>=0?(x=h,M=c,C=d,L=u,w=g,N=p,k=T,D=m):(x=c,M=h,C=u,L=d,w=p,N=g,k=m,D=T)):(I=h,U=d,O=g,X=T,h>=0?(x=c,M=l,C=u,L=f,w=p,N=_,k=m,D=S):(x=l,M=c,C=f,L=u,w=_,N=p,k=S,D=m)),I===0)return null;let z=x/I,V=M/I,Q=1/I,tt=C-z*U,yt=L-V*U,Z=w-z*O,it=N-V*O,ot=k-z*X,et=D-V*X,at=ot*it-et*Z,At=tt*et-yt*ot,qt=Z*yt-it*tt;if(s){if(at<0||At<0||qt<0)return null}else if((at<0||At<0||qt<0)&&(at>0||At>0||qt>0))return null;let wt=at+At+qt;if(wt===0)return null;let Zt=Q*(at*U+At*O+qt*X);return(wt>0?Zt<0:Zt>0)?null:this.at(Zt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ya=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new le,In=new va,Hr=new Vi,Dh=new H,Gr=new H,Wr=new H,Xr=new H,Uh=new H,Fh=new H,Oh=new H,qr=new Dt,Yr=new Dt,Zr=new Dt,wl=new jt,$r=new jt,Bh=new H,Jr=new H,ue=class extends Ii{constructor(t=new he,e=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){$r.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(wl.fromBufferAttribute(a[l],e),o?$r.addScaledVector(wl,u):$r.addScaledVector(wl.sub(i),u))}i.add($r)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),In.copy(t.ray).recast(t.near),!(Hr.containsPoint(In.origin)===!1&&(In.intersectSphere(Hr,Dh)===null||In.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),In.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&In.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],S=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=S,R=T;E<R;E+=3){let b=o.getX(E),x=o.getX(E+1),M=o.getX(E+2);s=Kr(this,m,t,i,l,h,u,b,x,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let S=o.getX(g),T=o.getX(g+1),E=o.getX(g+2);s=Kr(this,a,t,i,l,h,u,S,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],S=Math.max(g.start,d.start),T=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=S,R=T;E<R;E+=3){let b=E,x=E+1,M=E+2;s=Kr(this,m,t,i,l,h,u,b,x,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let S=g,T=g+1,E=g+2;s=Kr(this,a,t,i,l,h,u,S,T,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qd(n,t,e,i,s,r,a,o){let c;if(t.side===Ue?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===xi,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Jr);return l<e.near||l>e.far?null:{distance:l,point:Jr.clone(),object:n}}function Kr(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Gr),n.getVertexAttribute("position",c,Wr),n.getVertexAttribute("position",l,Xr);let h=Qd(n,t,e,i,Gr,Wr,Xr,Bh);if(h){let u=new H;ps.getBarycoord(Bh,Gr,Wr,Xr,u),s&&(n.getVertexAttribute("uv",o,qr),n.getVertexAttribute("uv",c,Yr),n.getVertexAttribute("uv",l,Zr),h.uv=new Dt().addScaledVector(qr,u.x).addScaledVector(Yr,u.y).addScaledVector(Zr,u.z)),r&&(n.getVertexAttribute("uv1",o,qr),n.getVertexAttribute("uv1",c,Yr),n.getVertexAttribute("uv1",l,Zr),h.uv1=new Dt().addScaledVector(qr,u.x).addScaledVector(Yr,u.y).addScaledVector(Zr,u.z)),a&&(n.getVertexAttribute("normal",o,Uh),n.getVertexAttribute("normal",c,Fh),n.getVertexAttribute("normal",l,Oh),h.normal=new H().addScaledVector(Uh,u.x).addScaledVector(Fh,u.y).addScaledVector(Oh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new H,materialIndex:0};ps.getNormal(Gr,Wr,Xr,f.normal),h.face=f,h.barycoord=u}return h}var gs=class extends Pe{constructor(t=null,e=1,i=1,s,r,a,o,c,l=ce,h=ce,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=new Vi,tp=new Dt(.5,.5),jr=new H,Dn=class{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],S=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(l-a,d-h,m-p,R-S).normalize(),s[1].setComponents(l+a,d+h,m+p,R+S).normalize(),s[2].setComponents(l+o,d+u,m+_,R+T).normalize(),s[3].setComponents(l-o,d-u,m-_,R-T).normalize(),i)s[4].setComponents(c,f,g,E).normalize(),s[5].setComponents(l-c,d-f,m-g,R-E).normalize();else if(s[4].setComponents(l-c,d-f,m-g,R-E).normalize(),e===gi)s[5].setComponents(l+c,d+f,m+g,R+E).normalize();else if(e===qs)s[5].setComponents(c,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(t){Pn.center.set(0,0,0);let e=tp.distanceTo(t.center);return Pn.radius=.7071067811865476+e,Pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new le,Ma=class n{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Dn),i[s].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Dn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var tr=class extends Pe{constructor(t=[],e=sn,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends Pe{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nn=class extends Pe{constructor(t,e,i=Pi,s,r,a,o=ce,c=ce,l,h=Bi,u=1){if(h!==Bi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},er=class extends nn{constructor(t,e=Pi,i=sn,s,r,a=ce,o=ce,c,l=Bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xs=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function p(_,g,m,S,T,E,R,b,x,M,I){let C=E/x,L=R/M,U=E/2,w=R/2,N=b/2,O=x+1,k=M+1,D=0,X=0,z=new H;for(let V=0;V<k;V++){let Q=V*L-w;for(let tt=0;tt<O;tt++){let yt=tt*C-U;z[_]=yt*S,z[g]=Q*T,z[m]=N,l.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[m]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push(tt/x),u.push(1-V/M),D+=1}}for(let V=0;V<M;V++)for(let Q=0;Q<x;Q++){let tt=f+Q+O*V,yt=f+Q+O*(V+1),Z=f+(Q+1)+O*(V+1),it=f+(Q+1)+O*V;c.push(tt,yt,it),c.push(yt,Z,it),X+=6}o.addGroup(d,X,I),d+=X,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var nr=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,h=new Dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var sr=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let S=m*f-a;for(let T=0;T<l;T++){let E=T*u-r;p.push(E,-S,0),_.push(0,0,1),g.push(T/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){let T=S+l*m,E=S+l*(m+1),R=S+1+l*(m+1),b=S+1+l*m;d.push(T,E,b),d.push(E,R,b)}this.setIndex(d),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function kn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kh(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=kn(n[e]);for(let s in i)t[s]=i[s]}return t}function kh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ep(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var Pu={clone:kn,merge:He},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kn(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sa=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ba=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var gn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends gn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Il:r=t,o=2*e-i;break;case Pl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Il:a=t,c=2*i-e;break;case Pl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,S=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,T=(-1-d)*g+(1.5+d)*_+.5*p,E=d*g-d*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+S*a[l+R]+T*a[c+R]+E*a[u+R];return r}},Aa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},wa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ra=class extends gn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[l+p],g=a[c+p],m=d*f+p*2,S=u[m],T=u[m+1],E=t*f+p*2,R=h[E],b=h[E+1],x=rp(i,e,S,R,s);r[p]=Lu(x,_,T,b,g)}return r}};function Lu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function sp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function rp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Lu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=sp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qr(t.settings)&&(i.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Nt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qr(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qr(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ct("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ct("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ct("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=da;var xn=class extends ei{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=Ws;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};Ca.prototype.ValueTypeName="color";var Ia=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ki.slerpFlat(r,0,a,l-o,a,l,c);return r}},rr=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends ei{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=Ws;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="vector";var Na=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nu=new Na,Da=class{constructor(t){this.manager=t!==void 0?t:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=new H,ea=new ki,Fi=new H,ar=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ta,ea,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ta,ea,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,ea,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},un=new H,Gh=new Dt,Wh=new Dt,De=class extends ar{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(un.x,un.y).multiplyScalar(-t/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(un.x,un.y).multiplyScalar(-t/un.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ua=class extends ar{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var as=-90,os=1,_s=class extends Ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(as,os,t,e);s.layers=this.layers,this.add(s);let r=new De(as,os,t,e);r.layers=this.layers,this.add(r);let a=new De(as,os,t,e);a.layers=this.layers,this.add(a);let o=new De(as,os,t,e);o.layers=this.layers,this.add(o);let c=new De(as,os,t,e);c.layers=this.layers,this.add(c);let l=new De(as,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fa=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uc="\\[\\]\\.:\\/",ap=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",op="[^"+uc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",fc),cp=/(WCOD+)?/.source.replace("WCOD",op),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),fp=new RegExp("^"+lp+cp+hp+up+"$"),dp=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],Ll=class{constructor(t,e,i){let s=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ap,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(i)||ia.includes(e.objectIndex)||ia.includes(s)||ia.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=Ll;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X_=new Float32Array(1);var Nl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function dc(n,t,e,i){let s=pp(i);switch(e){case tc:return n*t;case ic:return n*t/s.components*s.byteLength;case Va:return n*t/s.components*s.byteLength;case yn:return n*t*2/s.components*s.byteLength;case Ha:return n*t*2/s.components*s.byteLength;case ec:return n*t*3/s.components*s.byteLength;case ni:return n*t*4/s.components*s.byteLength;case Ga:return n*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fr:case dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case Za:case $a:case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case pr:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mo:case go:case xo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _o:case vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mr:case yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(n){switch(n){case ii:case Jl:return{byteLength:1,components:1};case Ms:case Kl:case Li:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case Pi:case Ba:case _i:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gp(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ANISOTROPY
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:wp,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Ip,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:zp,common:kp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:lm,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:im,gradientmap_pars_fragment:nm,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:Sm,map_fragment:bm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Nm,normal_fragment_begin:Dm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:$m,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:i0,skinning_pars_vertex:n0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:f0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:_0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:E0,distance_frag:T0,equirect_vert:A0,equirect_frag:w0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:I0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:N0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:V0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:$0},_r=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:Fn});r.uniforms.tEquirect.value=e;let a=new ue(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Ie),new _s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},To=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _s(1,10,null),this._boxMesh=new ue(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===sn||t.mapping===vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ao(n,t,e){return new _r(n,{minFilter:Gi,generateMipmaps:t,type:Li,colorSpace:Ln,depthBuffer:e})}function bs(n,t,e){return new ye({name:n,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Ue,blending:Fn,depthTest:!1,depthWrite:!1})}function Du(n){return bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(n){return bs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J0=256,Fu=256,K0=512,gc=class{constructor(t){this._cubeMapGenerator=new To(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mo(6/r),16),J0),o=Math.min(2*a,Fu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ao(a,!1,!1),i.texture.minFilter=Ie);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===sn||t.mapping===vn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Mo(s),Fu),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j0(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},qi={basic:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:He([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:He([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Yt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:He([_t.points,_t.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:He([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:He([_t.common,_t.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:He([_t.sprite,_t.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:He([_t.common,_t.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:He([_t.lights,_t.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};qi.physical={uniforms:He([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var bo={r:0,b:0,g:0},Q0=new le,nf=new Ut;nf.set(-1,0,0,0,1,0,0,0,1);function tg(n,t,e,i,s,r){let a=new Yt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let x=b.mapping;(x===sn||x===vn||x===lr||x===cr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=t.get(b)}return b}function g(R){let b=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let M=R.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new gc(n)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(R){let b=!1,x=_(R);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(R,b){let x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new ue(new xs(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:kn(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=Gt.getTransfer(x.colorSpace)!==Kt,(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ue(new sr(2,2),new ye({name:"BackgroundMaterial",uniforms:kn(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(x.colorSpace)!==Kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function T(R,b){R.getRGB(bo,hc(n)),e.buffers.color.setClear(bo.r,bo.g,bo.b,b,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:S,dispose:E}}function eg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,U,w,N,O){let k=!1,D=u(L,N,w,U);r!==D&&(r=D,l(r.object)),k=d(L,N,w,O),k&&p(L,N,w,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,E(L,U,w,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,U,w,N){let O=N.wireframe===!0,k=i[U.id];k===void 0&&(k={},i[U.id]=k);let D=L.isInstancedMesh===!0?L.id:0,X=k[D];X===void 0&&(X={},k[D]=X);let z=X[w.id];z===void 0&&(z={},X[w.id]=z);let V=z[O];return V===void 0&&(V=f(c()),z[O]=V),V}function f(L){let U=[],w=[],N=[];for(let O=0;O<e;O++)U[O]=0,w[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:w,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,U,w,N){let O=r.attributes,k=U.attributes,D=0,X=w.getAttributes();for(let z in X)if(X[z].location>=0){let Q=O[z],tt=k[z];if(tt===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),Q===void 0||Q.attribute!==tt||tt&&Q.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(L,U,w,N){let O={},k=U.attributes,D=0,X=w.getAttributes();for(let z in X)if(X[z].location>=0){let Q=k[z];Q===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let tt={};tt.attribute=Q,Q&&Q.data&&(tt.data=Q.data),O[z]=tt,D++}r.attributes=O,r.attributesNum=D,r.index=N}function _(){let L=r.newAttributes;for(let U=0,w=L.length;U<w;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let w=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;w[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),O[L]!==U&&(n.vertexAttribDivisor(L,U),O[L]=U)}function S(){let L=r.newAttributes,U=r.enabledAttributes;for(let w=0,N=U.length;w<N;w++)U[w]!==L[w]&&(n.disableVertexAttribArray(w),U[w]=0)}function T(L,U,w,N,O,k,D){D===!0?n.vertexAttribIPointer(L,U,w,O,k):n.vertexAttribPointer(L,U,w,N,O,k)}function E(L,U,w,N){_();let O=N.attributes,k=w.getAttributes(),D=U.defaultAttributeValues;for(let X in k){let z=k[X];if(z.location>=0){let V=O[X];if(V===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let Q=V.normalized,tt=V.itemSize,yt=t.get(V);if(yt===void 0)continue;let Z=yt.buffer,it=yt.type,ot=yt.bytesPerElement,et=it===n.INT||it===n.UNSIGNED_INT||V.gpuType===Ba;if(V.isInterleavedBufferAttribute){let at=V.data,At=at.isInterleavedBuffer===!0?at.stride:at.itemSize,qt=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let wt=0;wt<z.locationSize;wt++)m(z.location+wt,at.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<z.locationSize;wt++)g(z.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let wt=0;wt<z.locationSize;wt++)T(z.location+wt,tt/z.locationSize,it,Q,At*ot,(qt+tt/z.locationSize*wt)*ot,et)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)m(z.location+at,V.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<z.locationSize;at++)g(z.location+at);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let at=0;at<z.locationSize;at++)T(z.location+at,tt/z.locationSize,it,Q,tt*ot,tt/z.locationSize*at*ot,et)}}else if(D!==void 0){let Q=D[X];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(z.location,Q);break;case 3:n.vertexAttrib3fv(z.location,Q);break;case 4:n.vertexAttrib4fv(z.location,Q);break;default:n.vertexAttrib1fv(z.location,Q)}}}}S()}function R(){I();for(let L in i){let U=i[L];for(let w in U){let N=U[w];for(let O in N){let k=N[O];for(let D in k)h(k[D].object),delete k[D];delete N[O]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let w in U){let N=U[w];for(let O in N){let k=N[O];for(let D in k)h(k[D].object),delete k[D];delete N[O]}}delete i[L.id]}function x(L){for(let U in i){let w=i[U];for(let N in w){let O=w[N];if(O[L.id]===void 0)continue;let k=O[L.id];for(let D in k)h(k[D].object),delete k[D];delete O[L.id]}}}function M(L){for(let U in i){let w=i[U],N=L.isInstancedMesh===!0?L.id:0,O=w[N];if(O!==void 0){for(let k in O){let D=O[k];for(let X in D)h(D[X].object),delete D[X];delete O[k]}delete w[N],Object.keys(w).length===0&&delete i[U]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function ig(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ni&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==_i&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:b}}function sg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ci,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let S=r?0:i,T=S*4,E=m.clippingState||null;c.value=E,E=h(p,f,T,d);for(let R=0;R!==T;++R)E[R]=e[R];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,E=d;T!==_;++T,E+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Ou=256,rg=3,ag=20,sf=256,rf=16,og=3,lg=new H,cg=new Yt,wo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=lg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(cg));let g=new _s(i,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,Mo(t))}_fromTexture(t,e){t.mapping===sn||t.mapping===vn?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ao(t,!1,!1),i=Math.log2(t)-rg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ao(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=ug());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-og)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hg(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function ug(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function fg(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ag}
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
	`)}function dg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===lr||d===cr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new _r(p.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===lr||d===cr,_=d===sn||d===vn;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new wo(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return p&&S&&S.height>0||_&&S&&c(S)?(i===null&&(i=new wo(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===lr?f.mapping=sn:d===cr&&(f.mapping=vn),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function pg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function mg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=_!==null?_.count:g.count-1,T=g.count>=65535?Ks:Js,E=new T(Math.ceil(S/3)*6,1),R=E.array;if(_!==null){let x=_.array;m=_.version;for(let M=0,I=0;M<S;M+=3){let C=x[M+0],L=x[M+1],U=x[M+2];R[I++]=C,R[I++]=L,R[I++]=L,R[I++]=U,R[I++]=U,R[I++]=C}}else{m=g.version;for(let x=0,M=0;x<S;x+=3){let I=x+0,C=x+1,L=x+2;R[M++]=I,R[M++]=C,R[M++]=C,R[M++]=L,R[M++]=L,R[M++]=I}}E.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,E)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function gg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function xg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _g(n,t,e){let i=new WeakMap,s=new jt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let E=o.attributes.position.count*T,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*R*4*u),x=new Nn(b,E,R,u);x.type=_i,x.needsUpdate=!0;let M=T*4;for(let C=0;C<u;C++){let L=g[C],U=m[C],w=S[C],N=E*R*4*C;for(let O=0;O<L.count;O++){let k=O*M;d===!0&&(s.fromBufferAttribute(L,O),b[N+k+0]=s.x,b[N+k+1]=s.y,b[N+k+2]=s.z,b[N+k+3]=0),p===!0&&(s.fromBufferAttribute(U,O),b[N+k+4]=s.x,b[N+k+5]=s.y,b[N+k+6]=s.z,b[N+k+7]=0),_===!0&&(s.fromBufferAttribute(w,O),b[N+k+8]=s.x,b[N+k+9]=s.y,b[N+k+10]=s.z,b[N+k+11]=w.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Dt(E,R)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function vg(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yg={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function Mg(n,t,e,i,s,r){let a=new ti(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new he;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let u=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,u),d=new Ua(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,S=null,T=[],E=!1,R=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let M=0;M<T.length;M++){let I=T[M];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new ti(x,M,{type:Li,depthBuffer:!1,stencilBuffer:!1}),c=new ti(x,M,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new nn(x,M),r===!0&&(l.format=Wi,l.type=Bn)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<T.length;C++){let L=T[C];L.setSize&&L.setSize(x,M),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,x){if(g||b.toneMapping===Hi&&T.length===0)return!1;if(S=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return E===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),M=(x-R)/1e3;R=x;let I=a,C=o;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(b,C,I,M),U.needsSwap!==!1&&(I=C,C=C===o?c:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},Gt.getTransfer(p)===Kt&&(u.defines.SRGB_TRANSFER="");let L=yg[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(S),b.render(f,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var af=new Pe,of=new nn(1,1),lf=new er(1),cf=new Nn,hf=new xa,uf=new tr,Bu=[],zu=[],ku=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function Es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Co(n,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function Ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;Hu.set(i),n.uniformMatrix2fv(this.addr,!1,Hu),Ee(e,i)}}function wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),Ee(e,i)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,i))return;ku.set(i),n.uniformMatrix4fv(this.addr,!1,ku),Ee(e,i)}}function Cg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function Pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function Io(n){return n.version===0&&(n.compareFunction=lc,n.needsUpdate=!0),n}function Og(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Io(of):r=af,e.setTexture2D(t||r,s)}function Bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hf,s)}function zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Io(lf):r=uf,e.setTextureCube(t||r,s)}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cf,s)}function Vg(n){switch(n){case 5126:return Sg;case 35664:return bg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return wg;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ng;case 36294:return Dg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Hg(n,t){n.uniform1fv(this.addr,t)}function Gg(n,t){let e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function Wg(n,t){let e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function Xg(n,t){let e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function qg(n,t){let e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yg(n,t){let e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Zg(n,t){let e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $g(n,t){n.uniform1iv(this.addr,t)}function Jg(n,t){n.uniform2iv(this.addr,t)}function Kg(n,t){n.uniform3iv(this.addr,t)}function jg(n,t){n.uniform4iv(this.addr,t)}function Qg(n,t){n.uniform1uiv(this.addr,t)}function tx(n,t){n.uniform2uiv(this.addr,t)}function ex(n,t){n.uniform3uiv(this.addr,t)}function ix(n,t){n.uniform4uiv(this.addr,t)}function nx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Io(of):a=af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hf,r[a])}function rx(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Io(lf):a=uf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ax(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function ox(n){switch(n){case 5126:return Hg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return tx;case 36295:return ex;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}var xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},_c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Gu(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){let i=n.name,s=i.length;for(pc.lastIndex=0;;){let r=pc.exec(i),a=pc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gu(e,l===void 0?new xc(o,n,t):new _c(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Gu(e,u)),e=u}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);lx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Wu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cx=37297,hx=0;function ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Xu=new Ut;function fx(n){Gt._getMatrix(Xu,Gt.workingColorSpace,n);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(n)){case Xs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ux(n.getShaderSource(t),o)}else return r}function dx(n,t){let e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[Vl]:"Linear",[Hl]:"Reinhard",[Gl]:"Cineon",[Wl]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function mx(n,t){let e=px[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new H;function gx(){Gt.getLuminanceCoefficients(Eo);let n=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function _x(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xr(n){return n!==""}function Yu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(n){return n.replace(yx,Mx)}function Mx(n,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(n){return n.replace(Sx,bx)}function bx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[or]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Tx(n){return Ex[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[vn]:"ENVMAP_MODE_REFRACTION"};function wx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[kl]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function Cx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ix(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Tx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),u=Cx(e),f=xx(e),d=_x(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xr).join(`
`),g.length>0&&(g+=`
`)):(_=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),g=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?kt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=yc(a),a=Yu(a,e),a=Zu(a,e),o=yc(o),o=Yu(o,e),o=Zu(o,e),a=$u(a),o=$u(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ri?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ri?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+_+a,T=m+g+o,E=Wu(s,s.VERTEX_SHADER,S),R=Wu(s,s.FRAGMENT_SHADER,T);s.attachShader(p,E),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(E)||"",w=s.getShaderInfoLog(R)||"",N=L.trim(),O=U.trim(),k=w.trim(),D=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,E,R);else{let z=qu(s,E,"vertex"),V=qu(s,R,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+z+`
`+V)}else N!==""?Nt("WebGLProgram: Program Info Log:",N):(O===""||k==="")&&(X=!1);X&&(C.diagnostics={runnable:D,programLog:N,vertexShader:{log:O,prefix:_},fragmentShader:{log:k,prefix:g}})}s.deleteShader(E),s.deleteShader(R),x=new Ss(s,p),M=vx(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,cx)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=R,this}var Px=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sc(t),e.set(t,i)),i}},Sc=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Lx(n){return n===yn||n===pr||n===mr}function Nx(n,t,e,i,s,r){let a=new $s,o=new Mc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,C,L,U){let w=C.fog,N=L.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||O,k),X=f[x.type],z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&Nt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=V!==void 0?V.length:0,tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let yt,Z,it,ot;if(X){let xt=qi[X];yt=xt.vertexShader,Z=xt.fragmentShader}else{yt=x.vertexShader,Z=x.fragmentShader;let xt=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,xt,zt),it=xt.id,ot=zt.id}let et=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,qt=L.isBatchedMesh===!0,wt=!!x.map,Zt=!!x.matcap,Qt=!!D,Vt=Qt&&D.isPMREMTexture===!0,Le=!!x.aoMap,fe=!!x.lightMap,ci=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,Si=!!x.displacementMap,Ne=!!x.emissiveMap,$e=!!x.metalnessMap,hi=!!x.roughnessMap,ui=x.anisotropy>0,B=x.clearcoat>0,fi=x.diffuseRoughness>0,ae=x.dispersion>0,oe=x.retroreflectivity>0,ut=x.iridescence>0,Me=x.sheen>0,It=x.transmission>0,Ft=ui&&!!x.anisotropyMap,A=B&&!!x.clearcoatMap,v=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,nt=fi&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,ct=ut&&!!x.iridescenceThicknessMap,ft=Me&&!!x.sheenColorMap,J=Me&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,Mt=!!x.specularIntensityMap,P=It&&!!x.transmissionMap,$=It&&!!x.thicknessMap,st=!!x.gradientMap,lt=!!x.alphaMap,mt=x.alphaTest>0,gt=!!x.alphaHash,Pt=!!x.extensions,rt=Hi;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Bt=Vt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Tt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:Z,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:qt,batchingColor:qt&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Zt,envMap:Qt,envMapMode:Qt&&D.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Bt.length-1:null,envMapSize:Vt?Bt[0].width:null,aoMap:Le,lightMap:fe,bumpMap:ci,normalMap:re,displacementMap:Si,emissiveMap:Ne,normalMapObjectSpace:re&&x.normalMapType===gu,normalMapTangentSpace:re&&x.normalMapType===nc,packedNormalMap:re&&x.normalMapType===nc&&Lx(x.normalMap.format),metalnessMap:$e,roughnessMap:hi,anisotropy:ui,anisotropyMap:Ft,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:fi,diffuseRoughnessMap:nt,dispersion:ae,retroreflection:oe,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Me,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:Mt,transmission:It,transmissionMap:P,thicknessMap:$,gradientMap:st,opaque:x.transparent===!1&&x.blending===ys&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:gt,combine:x.combine,mapUv:wt&&d(x.map.channel),aoMapUv:Le&&d(x.aoMap.channel),lightMapUv:fe&&d(x.lightMap.channel),bumpMapUv:ci&&d(x.bumpMap.channel),normalMapUv:re&&d(x.normalMap.channel),displacementMapUv:Si&&d(x.displacementMap.channel),emissiveMapUv:Ne&&d(x.emissiveMap.channel),metalnessMapUv:$e&&d(x.metalnessMap.channel),roughnessMapUv:hi&&d(x.roughnessMap.channel),anisotropyMapUv:Ft&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ht&&d(x.specularColorMap.channel),specularIntensityMapUv:Mt&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:lt&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(re||ui),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(wt||lt),fog:!!w,useFog:x.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Gt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===me,flipSided:x.side===Ue,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&x.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let M=f[x.type],I;if(M){let C=qi[M];I=Pu.clone(C.uniforms)}else I=x.uniforms;return I}function T(x,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new Ix(n,M,x,s),l.push(I),h.set(M,I)),I}function E(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:l,dispose:b}}function Dx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ju(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let S=n[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=p,S.materialVariant=a(f),S.groupOrder=_,S.renderOrder=f.renderOrder,S.z=g,S.group=m),t++,S}function c(f,d,p,_,g,m,S){S.reversedDepth===!0&&(g=-g);let T=o(f,d,p,_,g,m);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(f,d,p,_,g,m){let S=o(f,d,p,_,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||Ux),i.length>1&&i.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ju,n.set(i,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Yt};break;case"SpotLight":e={position:new H,direction:new H,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var zx=0;function kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vx(n){let t=new Ox,e=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new le,a=new le;function o(l){let h=0,u=0,f=0,d=0,p=0,_=0,g=0,m=0,S=0,T=0,E=0,R=0,b=0,x=0,M=0,I=0;l.sort(kx);for(let L=0,U=l.length;L<U;L++){let w=l[L],N=w.color,O=w.intensity,k=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===yn?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=N.r*O,u+=N.g*O,f+=N.b*O;else if(w.isSunLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,V=e.get(w);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=D;let Q=z.getViewportCount();for(let tt=0;tt<Q;tt++)i.sunShadowMatrix[_+tt]=z.getMatrix(tt),i.sunShadowCascade[_+tt]=z._cascadeData[tt];_+=Q,p++}i.sun[d]=X,d++}else if(w.isDirectionalLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,V=e.get(w);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=w.shadow.matrix,R++}i.directional[g]=X,g++}else if(w.isSpotLight){let X=t.get(w);X.position.setFromMatrixPosition(w.matrixWorld),X.color.copy(N).multiplyScalar(O),X.distance=k,X.coneCos=Math.cos(w.angle),X.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),X.decay=w.decay,i.spot[S]=X;let z=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,z.updateMatrices(w),w.castShadow&&I++),i.spotLightMatrix[S]=z.matrix,w.castShadow){let V=e.get(w);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[S]=V,i.spotShadowMap[S]=D,x++}S++}else if(w.isRectAreaLight){let X=t.get(w);X.color.copy(N).multiplyScalar(O),X.halfWidth.set(w.width*.5,0,0),X.halfHeight.set(0,w.height*.5,0),i.rectArea[T]=X,T++}else if(w.isPointLight){let X=t.get(w);if(X.color.copy(w.color).multiplyScalar(w.intensity),X.distance=w.distance,X.decay=w.decay,w.castShadow){let z=w.shadow,V=e.get(w);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=X,m++}else if(w.isHemisphereLight){let X=t.get(w);X.skyColor.copy(w.color).multiplyScalar(O),X.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[E]=X,E++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==E||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=g,i.spot.length=S,i.rectArea.length=T,i.point.length=m,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=E,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=M,i.version=zx++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){let E=l[S];if(E.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(E.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Qu(n){let t=new Vx(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qu(n),t.set(s,[o])):r>=a.length?(o=new Qu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],qx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],tf=new le,gr=new H,mc=new H;function Yx(n,t,e){let i=new Dn,s=new Dt,r=new Dt,a=new jt,o=new ba,c=new Ea,l={},h=e.maxTextureSize,u={[xi]:Ue,[Ue]:xi,[me]:me},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let m=this.type;this.render=function(b,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Yh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Fn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let w=m!==this.type;w&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=b.length;N<O;N++){let k=b[N],D=k.shadow;if(D===void 0){Nt("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();s.multiply(X),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,D.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||w===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===vs){if(k.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new ti(s.x,s.y,{format:yn,type:Li,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new nn(s.x,s.y,_i),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Bi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ce,D.map.depthTexture.magFilter=ce}else k.isPointLight?(D.map=new _r(s.x),D.map.depthTexture=new er(s.x,Pi)):(D.map=new ti(s.x,s.y),D.map.depthTexture=new nn(s.x,s.y,Pi)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Bi,this.type===or?(D.map.depthTexture.compareFunction=z?oc:ac,D.map.depthTexture.minFilter=Ie,D.map.depthTexture.magFilter=Ie):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ce,D.map.depthTexture.magFilter=ce);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let V=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,M);let Q=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let tt=0;tt<V;tt++){let yt=D.getCamera(tt);if(k.isPointLight){let Z=D.camera,it=D.matrix,ot=k.distance||Z.far;ot!==Z.far&&(Z.far=ot,Z.updateProjectionMatrix()),gr.setFromMatrixPosition(k.matrixWorld),Z.position.copy(gr),mc.copy(Z.position),mc.add(Xx[tt]),Z.up.copy(qx[tt]),Z.lookAt(mc),Z.updateMatrixWorld(),it.makeTranslation(-gr.x,-gr.y,-gr.z),tf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(tf,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(D.map),n.clear());let Z=D.getViewport(tt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=D.getFrustum(tt),E(x,M,yt,k,Q,this.type)}D.isPointLightShadow!==!0&&this.type===vs&&S(D,M),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,C,L)};function S(b,x){let M=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(s.x,s.y,{format:yn,type:Li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,d,_,null)}function T(b,x,M,I){let C=null,L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,w=x.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let O=N[w];O===void 0&&(O=C.clone(),N[w]=O,x.addEventListener("dispose",R)),C=O}if(C.visible=x.visible,C.wireframe=x.wireframe,I===vs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=M}return C}function E(b,x,M,I,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===vs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let N=t.update(b),O=b.material;if(Array.isArray(O)){let k=N.groups;for(let D=0,X=k.length;D<X;D++){let z=k[D],V=O[z.materialIndex];if(V&&V.visible){let Q=T(b,V,I,L);b.onBeforeShadow(n,b,x,M,N,Q,z),n.renderBufferDirect(M,null,N,Q,b,z),b.onAfterShadow(n,b,x,M,N,Q,z)}}}else if(O.visible){let k=T(b,O,I,L);b.onBeforeShadow(n,b,x,M,N,k,null),n.renderBufferDirect(M,null,N,k,b,null),b.onAfterShadow(n,b,x,M,N,k,null)}}let w=b.children;for(let N=0,O=w.length;N<O;N++)E(w[N],x,M,I,C,L)}function R(b){b.target.removeEventListener("dispose",R);for(let M in l){let I=l[M],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Zx(n,t){function e(){let P=!1,$=new jt,st=null,lt=new jt(0,0,0,0);return{setMask:function(mt){st!==mt&&!P&&(n.colorMask(mt,mt,mt,mt),st=mt)},setLocked:function(mt){P=mt},setClear:function(mt,gt,Pt,rt,Bt){Bt===!0&&(mt*=rt,gt*=rt,Pt*=rt),$.set(mt,gt,Pt,rt),lt.equals($)===!1&&(n.clearColor(mt,gt,Pt,rt),lt.copy($))},reset:function(){P=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,st=null,lt=null,mt=null;return{setReversed:function(gt){if($!==gt){let Pt=t.get("EXT_clip_control");gt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let rt=mt;mt=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(gt){gt?at(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(gt){st!==gt&&!P&&(n.depthMask(gt),st=gt)},setFunc:function(gt){if($&&(gt=Au[gt]),lt!==gt){switch(gt){case ra:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case la:n.depthFunc(n.EQUAL);break;case ca:n.depthFunc(n.GEQUAL);break;case ha:n.depthFunc(n.GREATER);break;case ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=gt}},setLocked:function(gt){P=gt},setClear:function(gt){mt!==gt&&(mt=gt,$&&(gt=1-gt),n.clearDepth(gt))},reset:function(){P=!1,st=null,lt=null,mt=null,$=!1}}}function s(){let P=!1,$=null,st=null,lt=null,mt=null,gt=null,Pt=null,rt=null,Bt=null;return{setTest:function(Tt){P||(Tt?at(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!P&&(n.stencilMask(Tt),$=Tt)},setFunc:function(Tt,xt,zt){(st!==Tt||lt!==xt||mt!==zt)&&(n.stencilFunc(Tt,xt,zt),st=Tt,lt=xt,mt=zt)},setOp:function(Tt,xt,zt){(gt!==Tt||Pt!==xt||rt!==zt)&&(n.stencilOp(Tt,xt,zt),gt=Tt,Pt=xt,rt=zt)},setLocked:function(Tt){P=Tt},setClear:function(Tt){Bt!==Tt&&(n.clearStencil(Tt),Bt=Tt)},reset:function(){P=!1,$=null,st=null,lt=null,mt=null,gt=null,Pt=null,rt=null,Bt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,S=null,T=null,E=null,R=null,b=null,x=null,M=new Yt(0,0,0),I=0,C=!1,L=null,U=null,w=null,N=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=X>=2);let V=null,Q={},tt=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Z=new jt().fromArray(tt),it=new jt().fromArray(yt);function ot(P,$,st,lt){let mt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(P,gt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<st;Pt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D($+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return gt}let et={};et[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(cs),re(!1),Si(Dl),at(n.CULL_FACE),fe(Fn);function at(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function At(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function qt(P,$){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===$&&f[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),f[n.DRAW_FRAMEBUFFER]=$,f[n.READ_FRAMEBUFFER]=$,!0):f[P]===$?!1:(n.bindFramebuffer(P,$),f[P]=$,!0)}function wt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function Zt(P,$){let st=p,lt=!1;if(P){st=d.get($),st===void 0&&(st=[],d.set($,st));let mt=P.textures;if(st.length!==mt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Pt=mt.length;gt<Pt;gt++)st[gt]=n.COLOR_ATTACHMENT0+gt;st.length=mt.length,lt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,lt=!0);lt&&n.drawBuffers(st)}function Qt(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let Vt={[On]:n.FUNC_ADD,[$h]:n.FUNC_SUBTRACT,[Jh]:n.FUNC_REVERSE_SUBTRACT};Vt[Kh]=n.MIN,Vt[jh]=n.MAX;let Le={[Qh]:n.ZERO,[tu]:n.ONE,[eu]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[ou]:n.SRC_ALPHA_SATURATE,[ru]:n.DST_COLOR,[nu]:n.DST_ALPHA,[iu]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[au]:n.ONE_MINUS_DST_COLOR,[su]:n.ONE_MINUS_DST_ALPHA,[lu]:n.CONSTANT_COLOR,[cu]:n.ONE_MINUS_CONSTANT_COLOR,[hu]:n.CONSTANT_ALPHA,[uu]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(P,$,st,lt,mt,gt,Pt,rt,Bt,Tt){if(P===Fn){g===!0&&(At(n.BLEND),g=!1);return}if(g===!1&&(at(n.BLEND),g=!0),P!==Zh){if(P!==m||Tt!==C){if((S!==On||R!==On)&&(n.blendEquation(n.FUNC_ADD),S=On,R=On),Tt)switch(P){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ct("WebGLState: Invalid blending: ",P);break}else switch(P){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ul:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",P);break}T=null,E=null,b=null,x=null,M.set(0,0,0),I=0,m=P,C=Tt}return}mt=mt||$,gt=gt||st,Pt=Pt||lt,($!==S||mt!==R)&&(n.blendEquationSeparate(Vt[$],Vt[mt]),S=$,R=mt),(st!==T||lt!==E||gt!==b||Pt!==x)&&(n.blendFuncSeparate(Le[st],Le[lt],Le[gt],Le[Pt]),T=st,E=lt,b=gt,x=Pt),(rt.equals(M)===!1||Bt!==I)&&(n.blendColor(rt.r,rt.g,rt.b,Bt),M.copy(rt),I=Bt),m=P,C=!1}function ci(P,$){P.side===me?At(n.CULL_FACE):at(n.CULL_FACE);let st=P.side===Ue;$&&(st=!st),re(st),P.blending===ys&&P.transparent===!1?fe(Fn):fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function Si(P){P!==Xh?(at(n.CULL_FACE),P!==U&&(P===Dl?n.cullFace(n.BACK):P===qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),U=P}function Ne(P){P!==w&&(D&&n.lineWidth(P),w=P)}function $e(P,$,st){P?(at(n.POLYGON_OFFSET_FILL),(N!==$||O!==st)&&(N=$,O=st,a.getReversed()&&($=-$,st=-st),n.polygonOffset($,st))):At(n.POLYGON_OFFSET_FILL)}function hi(P){P?at(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function ui(P){P===void 0&&(P=n.TEXTURE0+k-1),V!==P&&(n.activeTexture(P),V=P)}function B(P,$,st){st===void 0&&(V===null?st=n.TEXTURE0+k-1:st=V);let lt=Q[st];lt===void 0&&(lt={type:void 0,texture:void 0},Q[st]=lt),(lt.type!==P||lt.texture!==$)&&(V!==st&&(n.activeTexture(st),V=st),n.bindTexture(P,$||et[P]),lt.type=P,lt.texture=$)}function fi(){let P=Q[V];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function ut(){try{n.texSubImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function Me(){try{n.texSubImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function It(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function v(){try{n.texStorage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function G(){try{n.texImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function nt(){try{n.texImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function j(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function ct(P,$){u[P]!==$&&(n.pixelStorei(P,$),u[P]=$)}function ft(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function J(P){it.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),it.copy(P))}function K(P,$){let st=l.get($);st===void 0&&(st=new WeakMap,l.set($,st));let lt=st.get(P);lt===void 0&&(lt=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,lt,lt),st.set(P,lt))}function ht(P,$,st){let mt=l.get($).get(P);c[mt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,st),c[mt]=st)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,Q={},f={},c={},d=new WeakMap,p=[],_=null,g=!1,m=null,S=null,T=null,E=null,R=null,b=null,x=null,M=new Yt(0,0,0),I=0,C=!1,L=null,U=null,w=null,N=null,O=null,Z.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:At,bindFramebuffer:qt,getBoundFramebuffer:wt,drawBuffers:Zt,useProgram:Qt,setBlending:fe,setMaterial:ci,setFlipSided:re,setCullFace:Si,setLineWidth:Ne,setPolygonOffset:$e,setScissorTest:hi,activeTexture:ui,bindTexture:B,unbindTexture:fi,compressedTexImage2D:ae,compressedTexImage3D:oe,texImage2D:G,texImage3D:nt,pixelStorei:ct,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:v,texSubImage2D:ut,texSubImage3D:Me,compressedTexSubImage2D:It,compressedTexSubImage3D:Ft,scissor:ft,viewport:J,reset:Mt}}function $x(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return g?new OffscreenCanvas(A,v):Ys("canvas")}function S(A,v,G){let nt=1,j=Ft(A);if((j.width>G||j.height>G)&&(nt=G/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(nt*j.width),ft=Math.floor(nt*j.height);f===void 0&&(f=m(ct,ft));let J=v?m(ct,ft):f;return J.width=ct,J.height=ft,J.getContext("2d").drawImage(A,0,0,ct,ft),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+ft+")."),J}else return"data"in A&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,v,G,nt,j,ct=!1){if(A!==null){if(n[A]!==void 0)return n[A];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),G===n.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),v===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),G===n.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),G===n.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),v===n.RGBA){let K=ct?Xs:Gt.getTransfer(j);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===Kt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),G===n.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(A,v){let G;return A?v===null||v===Pi||v===Bn?G=n.DEPTH24_STENCIL8:v===_i?G=n.DEPTH32F_STENCIL8:v===Ms&&(G=n.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pi||v===Bn?G=n.DEPTH_COMPONENT24:v===_i?G=n.DEPTH_COMPONENT32F:v===Ms&&(G=n.DEPTH_COMPONENT16),G}function M(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ce&&A.minFilter!==Ie?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function I(A){let v=new WeakRef(A);i.get(A).__ref=v,p.add(v),_.register(A,v,v)}function C(A){let v=i.get(A).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function L(A){w(A.target)}function U(A){N(A.target)}function w(A){A.removeEventListener("dispose",L),C(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function N(A){A.removeEventListener("dispose",U),C(A),X(A)}function O(){for(let A of p){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):w(v))}p.clear(),u.clear()}function k(A){let v=i.get(A);if(v.__webglInit===void 0)return;let G=A.source,nt=d.get(G);if(nt){let j=nt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&D(A),Object.keys(nt).length===0&&d.delete(G)}i.remove(A)}function D(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let G=A.source,nt=d.get(G);delete nt[v.__cacheKey],a.memory.textures--}function X(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&w(G),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ct=0;ct<v.__webglFramebuffer[j].length;ct++)n.deleteFramebuffer(v.__webglFramebuffer[j][ct]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=A.textures;for(let j=0,ct=nt.length;j<ct;j++){let ft=i.get(nt[j]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(nt[j])}i.remove(A)}let z=0;function V(){z=0}function Q(){return z}function tt(A){z=A}function yt(){let A=z;return A>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,A}function Z(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function it(A,v){let G=i.get(A);if(A.isVideoTexture&&Me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let nt=A.image;if(nt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function ot(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){fe(G,A,v);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function et(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){fe(G,A,v);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function at(A,v){let G=i.get(A);if(A.version>0&&G.__version!==A.version){ci(G,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let At={[hs]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[fa]:n.MIRRORED_REPEAT},qt={[ce]:n.NEAREST,[Oa]:n.NEAREST_MIPMAP_NEAREST,[$l]:n.NEAREST_MIPMAP_LINEAR,[Ie]:n.LINEAR,[pu]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},wt={[_u]:n.NEVER,[lc]:n.ALWAYS,[vu]:n.LESS,[ac]:n.LEQUAL,[yu]:n.EQUAL,[oc]:n.GEQUAL,[Mu]:n.GREATER,[Su]:n.NOTEQUAL};function Zt(A,v){let G=v.magFilter,nt=v.minFilter;if(v.type===_i&&v.format!==Bi&&v.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((G!==ce||nt!==ce&&nt!==Oa)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ce,nt=nt!==ce&&nt!==Ie&&v.mipmaps.length>0?Oa:ce),n.texParameteri(A,n.TEXTURE_WRAP_S,At[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,At[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,At[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,qt[G]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,qt[nt]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ce||v.minFilter!==$l&&v.minFilter!==Gi||v.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Qt(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",L),I(v));let nt=v.source,j=d.get(nt);j===void 0&&(j={},d.set(nt,j));let ct=Z(v);if(ct!==A.__cacheKey){j[ct]===void 0&&(j[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ct].usedTimes++;let ft=j[A.__cacheKey];ft!==void 0&&(j[A.__cacheKey].usedTimes--,ft.usedTimes===0&&D(v)),A.__cacheKey=ct,A.__webglTexture=j[ct].texture}return G}function Vt(A,v,G){return Math.floor(Math.floor(A/G)/v)}function Le(A,v,G,nt){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,nt,v.data);else{ct.sort((Mt,P)=>Mt.start-P.start);let ft=0;for(let Mt=1;Mt<ct.length;Mt++){let P=ct[ft],$=ct[Mt],st=P.start+P.count,lt=Vt($.start,v.width,4),mt=Vt(P.start,v.width,4);$.start<=st+1&&lt===mt&&Vt($.start+$.count-1,v.width,4)===lt?P.count=Math.max(P.count,$.start+$.count-P.start):(++ft,ct[ft]=$)}ct.length=ft+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Mt=0,P=ct.length;Mt<P;Mt++){let $=ct[Mt],st=Math.floor($.start/4),lt=Math.ceil($.count/4),mt=st%v.width,gt=Math.floor(st/v.width),Pt=lt,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,mt,gt,Pt,rt,G,nt,v.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function fe(A,v,G){let nt=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=n.TEXTURE_3D);let j=Qt(A,v),ct=v.source;e.bindTexture(nt,A.__webglTexture,n.TEXTURE0+G);let ft=i.get(ct);if(ct.version!==ft.__version||j===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let rt=Gt.getPrimaries(Gt.workingColorSpace),Bt=v.colorSpace===si?null:Gt.getPrimaries(v.colorSpace),Tt=v.colorSpace===si||rt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let K=S(v.image,!1,s.maxTextureSize);K=It(v,K);let ht=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),P=b(v.internalFormat,ht,Mt,v.normalized,v.colorSpace,v.isVideoTexture);Zt(nt,v);let $,st=v.mipmaps,lt=v.isVideoTexture!==!0,mt=ft.__version===void 0||j===!0,gt=ct.dataReady,Pt=M(v,K);if(v.isDepthTexture)P=x(v.format===Wi,v.type),mt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,ht,Mt,null));else if(v.isDataTexture)if(st.length>0){lt&&mt&&e.texStorage2D(n.TEXTURE_2D,Pt,P,st[0].width,st[0].height);for(let rt=0,Bt=st.length;rt<Bt;rt++)$=st[rt],lt?gt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ht,Mt,$.data):e.texImage2D(n.TEXTURE_2D,rt,P,$.width,$.height,0,ht,Mt,$.data);v.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(n.TEXTURE_2D,Pt,P,K.width,K.height),gt&&Le(v,K,ht,Mt)):e.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,ht,Mt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,P,st[0].width,st[0].height,K.depth);for(let rt=0,Bt=st.length;rt<Bt;rt++)if($=st[rt],v.format!==ni)if(ht!==null)if(lt){if(gt)if(v.layerUpdates.size>0){let Tt=dc($.width,$.height,v.format,v.type);for(let xt of v.layerUpdates){let zt=$.data.subarray(xt*Tt/$.data.BYTES_PER_ELEMENT,(xt+1)*Tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,xt,$.width,$.height,1,ht,zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,ht,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,P,$.width,$.height,K.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,ht,Mt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,P,$.width,$.height,K.depth,0,ht,Mt,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&mt&&e.texStorage2D(n.TEXTURE_2D,Pt,P,st[0].width,st[0].height);for(let rt=0,Bt=st.length;rt<Bt;rt++)$=st[rt],v.format!==ni?ht!==null?lt?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ht,$.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,P,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?gt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,$.width,$.height,ht,Mt,$.data):e.texImage2D(n.TEXTURE_2D,rt,P,$.width,$.height,0,ht,Mt,$.data)}else if(v.isDataArrayTexture)if(lt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,P,K.width,K.height,K.depth),gt)if(v.layerUpdates.size>0){let rt=dc(K.width,K.height,v.format,v.type);for(let Bt of v.layerUpdates){let Tt=K.data.subarray(Bt*rt/K.data.BYTES_PER_ELEMENT,(Bt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,K.width,K.height,1,ht,Mt,Tt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Mt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ht,Mt,K.data);else if(v.isData3DTexture)lt?(mt&&e.texStorage3D(n.TEXTURE_3D,Pt,P,K.width,K.height,K.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Mt,K.data)):e.texImage3D(n.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ht,Mt,K.data);else if(v.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(n.TEXTURE_2D,Pt,P,K.width,K.height);else{let rt=K.width,Bt=K.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,P,rt,Bt,0,ht,Mt,null),rt>>=1,Bt>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(v),rt.onpaint=zt=>{let _e=zt.changedElements;for(let bi of u)_e.includes(bi.image)&&(bi.needsUpdate=!0)},rt.requestPaint();return}let Bt;try{Bt=rt.getElementImageDefaultSize(K)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;rt.requestPaint();return}let Tt=Math.ceil(Bt.width),xt=Math.ceil(Bt.height);if(Tt===0||xt===0)return;(mt||A.__width!==Tt||A.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Tt,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&mt){let rt=Ft(st[0]);e.texStorage2D(n.TEXTURE_2D,Pt,P,rt.width,rt.height)}for(let rt=0,Bt=st.length;rt<Bt;rt++)$=st[rt],lt?gt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,Mt,$):e.texImage2D(n.TEXTURE_2D,rt,P,ht,Mt,$);v.generateMipmaps=!1}else if(lt){if(mt){let rt=Ft(K);e.texStorage2D(n.TEXTURE_2D,Pt,P,rt.width,rt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Mt,K)}else e.texImage2D(n.TEXTURE_2D,0,P,ht,Mt,K);T(v)&&v.mipmapsAutoUpdate===!0&&E(nt),ft.__version=ct.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ci(A,v,G){if(v.image.length!==6)return;let nt=Qt(A,v),j=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let ct=i.get(j);if(j.version!==ct.__version||nt===!0){e.activeTexture(n.TEXTURE0+G);let ft=Gt.getPrimaries(Gt.workingColorSpace),J=v.colorSpace===si?null:Gt.getPrimaries(v.colorSpace),K=v.colorSpace===si||ft===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,Mt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let xt=0;xt<6;xt++)!ht&&!Mt?P[xt]=S(v.image[xt],!0,s.maxCubemapSize):P[xt]=Mt?v.image[xt].image:v.image[xt],P[xt]=It(v,P[xt]);let $=P[0],st=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),mt=b(v.internalFormat,st,lt,v.normalized,v.colorSpace),gt=v.isVideoTexture!==!0,Pt=ct.__version===void 0||nt===!0,rt=j.dataReady,Bt=M(v,$);Zt(n.TEXTURE_CUBE_MAP,v);let Tt;if(v.isDepthTexture){if(mt=x(v.format===Wi,v.type),Pt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,$.width,$.height,0,st,lt,null)}else if(ht){gt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,mt,$.width,$.height);for(let xt=0;xt<6;xt++){Tt=P[xt].mipmaps;for(let zt=0;zt<Tt.length;zt++){let _e=Tt[zt];v.format!==ni?st!==null?gt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,_e.width,_e.height,st,_e.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,_e.width,_e.height,0,_e.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,_e.width,_e.height,st,lt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,mt,_e.width,_e.height,0,st,lt,_e.data)}}}else{if(Tt=v.mipmaps,gt&&Pt){Tt.length>0&&Bt++;let xt=Ft(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){gt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,P[xt].width,P[xt].height,st,lt,P[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,P[xt].width,P[xt].height,0,st,lt,P[xt].data);for(let zt=0;zt<Tt.length;zt++){let bi=Tt[zt].image[xt].image;gt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,bi.width,bi.height,st,lt,bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,bi.width,bi.height,0,st,lt,bi.data)}}else{gt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,st,lt,P[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,st,lt,P[xt]);for(let zt=0;zt<Tt.length;zt++){let _e=Tt[zt];gt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,st,lt,_e.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,mt,st,lt,_e.image[xt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ct.__version=j.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function re(A,v,G,nt,j,ct){let ft=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=b(G.internalFormat,ft,J,G.normalized,G.colorSpace),ht=i.get(v),Mt=i.get(G);if(Mt.__renderTarget=v,!ht.__hasExternalTextures){let P=Math.max(1,v.width>>ct),$=Math.max(1,v.height>>ct);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,K,P,$,v.depth,0,ft,J,null):e.texImage2D(j,ct,K,P,$,0,ft,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,j,Mt.__webglTexture,0,oe(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,j,Mt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(A,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let nt=v.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ct=x(v.stencilBuffer,j),ft=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(v),ct,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(v),ct,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ct,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,A)}else{let nt=v.textures;for(let j=0;j<nt.length;j++){let ct=nt[j],ft=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),K=b(ct.internalFormat,ft,J,ct.normalized,ct.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(v),K,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(v),K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(A,v,G){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let ct=nt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),nt?at(v.depthTexture,0):it(v.depthTexture,0);let ft=j.__webglTexture,J=oe(v),K=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ht=v.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bi)ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ft,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ft,0);else if(v.depthTexture.format===Wi)ut(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ft,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(A){let v=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=nt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ne(v.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],A,0):Ne(v.__webglFramebuffer,A,0);else if(G){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=n.createRenderbuffer(),Si(v.__webglDepthbuffer[nt],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Si(v.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function hi(A,v,G){let nt=i.get(A);v!==void 0&&re(nt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&$e(A)}function ui(A){let v=A.texture,G=i.get(A),nt=i.get(v);A.addEventListener("dispose",U),I(A);let j=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=v.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<v.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ft)for(let J=0,K=j.length;J<K;J++){let ht=i.get(j[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ut(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),P=b(K.internalFormat,ht,Mt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=oe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Si(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)re(G.__webglFramebuffer[J][K],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else re(G.__webglFramebuffer[J],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(v)?E(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,K=j.length;J<K;J++){let ht=j[J],Mt=i.get(ht),P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Mt.__webglTexture),Zt(P,ht),re(G.__webglFramebuffer,A,ht,n.COLOR_ATTACHMENT0+J,P,0),T(ht)&&E(P)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),Zt(J,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)re(G.__webglFramebuffer[K],A,v,n.COLOR_ATTACHMENT0,J,K);else re(G.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,J,0);T(v)?E(J):v.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&$e(A)}function B(A){let v=A.textures;for(let G=0,nt=v.length;G<nt;G++){let j=v[G];if(T(j)&&j.mipmapsAutoUpdate===!0){let ct=R(A),ft=i.get(j).__webglTexture;e.bindTexture(ct,ft),E(ct),e.unbindTexture()}}}let fi=[];function ae(A){if(A.samples>0){if(ut(A)===!1){let v=A.textures,G=A.width,nt=A.height,j=n.COLOR_BUFFER_BIT,ct=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(A),J=v.length>1;if(J)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Mt=i.get(v[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Mt,0)}n.blitFramebuffer(0,0,G,nt,0,0,G,nt,j,n.NEAREST),c===!0&&(fi.length=0,fi.push(n.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fi.push(ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let Mt=i.get(v[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function oe(A){return Math.min(s.maxSamples,A.samples)}function ut(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Me(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function It(A,v){let G=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ln&&G!==si&&(Gt.getTransfer(G)===Kt?(nt!==ni||j!==ii)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",G)),v}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=V,this.getTextureUnits=Q,this.setTextureUnits=tt,this.setTexture2D=it,this.setTexture2DArray=ot,this.setTexture3D=et,this.setTextureCube=at,this.rebindTextures=hi,this.setupRenderTarget=ui,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=O}function Jx(n,t){function e(i,s=si){let r,a=Gt.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jl)return n.BYTE;if(i===Kl)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===Ba)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===tc)return n.ALPHA;if(i===ec)return n.RGB;if(i===ni)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===ic)return n.RED;if(i===Va)return n.RED_INTEGER;if(i===yn)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===hr||i===ur||i===fr||i===dr)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===$a||i===Ja||i===Ka||i===ja||i===pr||i===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===$a)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return r.COMPRESSED_R11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pr)return r.COMPRESSED_RG11_EAC;if(i===Qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===to||i===eo||i===io||i===no||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===to)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===io)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===so)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ro)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ao)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fo)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===po)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mo)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===vo||i===mr||i===yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new bc,m={},S=e.getContextAttributes(),T=null,E=null,R=[],b=[],x=new Dt,M=null,I=null,C=new De;C.viewport=new jt;let L=new De;L.viewport=new jt;let U=[C,L],w=new Fa,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=R[Z];return it===void 0&&(it=new ds,R[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=R[Z];return it===void 0&&(it=new ds,R[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=R[Z];return it===void 0&&(it=new ds,R[Z]=it),it.getHandSpace()};function k(Z){let it=b.indexOf(Z.inputSource);if(it===-1)return;let ot=R[it];ot!==void 0&&(ot.update(Z.inputSource,Z.frame,l||a),ot.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<R.length;Z++){let it=b[Z];it!==null&&(b[Z]=null,R[Z].disconnect(it))}N=null,O=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,E=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,et=null,at=null;S.depth&&(at=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=S.stencil?Wi:Bi,et=S.stencil?Bn:Pi);let At={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new ti(f.textureWidth,f.textureHeight,{format:ni,type:ii,depthTexture:new nn(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new ti(d.framebufferWidth,d.framebufferHeight,{format:ni,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Z){for(let it=0;it<Z.removed.length;it++){let ot=Z.removed[it],et=b.indexOf(ot);et>=0&&(b[et]=null,R[et].disconnect(ot))}for(let it=0;it<Z.added.length;it++){let ot=Z.added[it],et=b.indexOf(ot);if(et===-1){for(let At=0;At<R.length;At++)if(At>=b.length){b.push(ot),et=At;break}else if(b[At]===null){b[At]=ot,et=At;break}if(et===-1)break}let at=R[et];at&&at.connect(ot)}}function z(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,ot=Z.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),w.near=L.near=C.near=it,w.far=L.far=C.far=ot,(N!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,O=w.far),w.layers.mask=Z.layers.mask|6,C.layers.mask=w.layers.mask&-5,L.layers.mask=w.layers.mask&-3;let et=Z.parent,at=w.cameras;z(w,et);for(let At=0;At<at.length;At++)z(at[At],et);w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,w,et)};function V(Z,it,ot){ot===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(ot.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(Z){return m[Z]};let Q=null;function tt(Z,it){if(h=it.getViewerPose(l||a),p=it,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let et=!1;ot.length!==w.cameras.length&&(w.cameras.length=0,et=!0);for(let wt=0;wt<ot.length;wt++){let Zt=ot[wt],Qt=null;if(d!==null)Qt=d.getViewport(Zt);else{let Le=u.getViewSubImage(f,Zt);Qt=Le.viewport,wt===0&&(t.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(E))}let Vt=U[wt];Vt===void 0&&(Vt=new De,Vt.layers.enable(wt),Vt.viewport=new jt,U[wt]=Vt),Vt.matrix.fromArray(Zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),wt===0&&(w.matrix.copy(Vt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),et===!0&&w.cameras.push(Vt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let wt=u.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<ot.length;wt++){let Zt=ot[wt].camera;if(Zt){let Qt=m[Zt];Qt||(Qt=new ir,m[Zt]=Qt);let Vt=u.getCameraImage(Zt);Qt.sourceTexture=Vt}}}}for(let ot=0;ot<R.length;ot++){let et=b[ot],at=R[ot];et!==null&&at!==void 0&&at.update(et,it,l||a)}Q&&Q(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let yt=new ef;yt.setAnimationLoop(tt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Qx=new le,ff=new Ut;ff.set(-1,0,0,0,1,0,0,0,1);function t_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,hc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,S,T):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ue&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ue&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,E=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ff),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ue&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e_(n,t,e,i){let s={},r={};function a(S,T){let E=T.program;i.uniformBlockBinding(S,E,s[S.id])}function o(S,T){let E=s[S.id];E===void 0&&(p(S),E=c(S),s[S.id]=E,S.addEventListener("dispose",g));let R=T.program;i.updateUBOMapping(S,R);let b=t.render.frame;r[S.id]!==b&&(l(S),r[S.id]=b)}function c(S){let T=n.createBuffer(),E=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(S){let T=s[S.id],E=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,x=E.length;b<x;b++){let M=E[b];if(Array.isArray(M))for(let I=0,C=M.length;I<C;I++)h(M[I],b,I,R);else h(M,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,E,R){if(f(S,T,E,R)===!0){let b=S.__offset,x=S.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let C=x[I],L=_(C,!0);u(C,S.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}function u(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function f(S,T,E,R){let b=S.value,x=T+"_"+E;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let M=R[x],I=!1;for(let C=0;C<b.length;C++)d(b[C],M,C)===!0&&(I=!0);return I}return d(b,R,x)}function d(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{let R=T[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function p(S){let T=S.uniforms,E=0,R=16;for(let x=0,M=T.length;x<M;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,L=I.length;C<L;C++){let U=I[C],w=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(T[x])||Array.isArray(U.value),O=E;for(let D=0,X=w.length;D<X;D++){let z=w[D],V=_(z,N),Q=E%R,tt=Q%V.boundary,yt=Q+tt;E+=tt,yt!==0&&R-yt<V.storage&&(E+=R-yt),D===0&&(O=E),E+=V.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((E-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let b=E%R;return b>0&&(E+=R-b),S.__size=E,S.__cache={},this}function _(S,T){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(S){let T=S.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function n_(){return Xi===null&&(Xi=new gs(i_,16,16,yn,Li),Xi.name="DFG_LUT",Xi.minFilter=Ie,Xi.magFilter=Ie,Xi.wrapS=mi,Xi.wrapT=mi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Ro=class{constructor(t={}){let{canvas:e=bu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Ga,Ha,Va]),m=new Set([ii,Pi,Ms,Bn,za,ka]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,w=null,N=null,O=null;this._outputColorSpace=je;let k=0,D=0,X=null,z=-1,V=null,Q=new jt,tt=new jt,yt=null,Z=new Yt(0),it=0,ot=e.width,et=e.height,at=1,At=null,qt=null,wt=new jt(0,0,ot,et),Zt=new jt(0,0,ot,et),Qt=!1,Vt=new Dn,Le=new Ma,fe=!1,ci=!1,re=new le,Si=new H,Ne=new jt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hi=!1;function ui(){return X===null?at:1}let B=i;function fi(y,F){return e.getContext(y,F)}let ae,oe,ut,Me,It,Ft,A,v,G,nt,j,ct,ft,J,K,ht,Mt,P,$,st,lt,mt,gt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let F="webgl2";if(B=fi(F,y),B===null)throw fi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct("WebGLRenderer: "+y.message),y}function Pt(){ae=new pg(B),ae.init(),lt=new Jx(B,ae),oe=new ng(B,ae,t,lt),ut=new Zx(B,ae),oe.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),w=B.createFramebuffer(),N=B.createFramebuffer(),O=B.createFramebuffer(),Me=new xg(B),It=new Dx,Ft=new $x(B,ae,ut,It,oe,lt,Me),A=new dg(C),v=new gp(B),mt=new eg(B,v),G=new mg(B,v,Me,mt),nt=new vg(B,G,v,mt,Me),P=new _g(B,oe,Ft),K=new sg(It),j=new Nx(C,A,ae,oe,mt,K),ct=new t_(C,It),ft=new Fx,J=new Hx(ae),Mt=new tg(C,A,ut,nt,p,c),ht=new Yx(C,nt,oe),gt=new e_(B,Me,oe,ut),$=new ig(B,ae,Me),st=new gg(B,ae,Me),Me.programs=j.programs,C.capabilities=oe,C.extensions=ae,C.properties=It,C.renderLists=ft,C.shadowMap=ht,C.state=ut,C.info=Me}_!==ii&&(I=new Mg(_,e.width,e.height,o,s,r));let rt=new Ec(C,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=ae.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ae.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(y){y===void 0||y===at||(at=y,this.setSize(ot,et,!1))},this.getSize=function(y){return y.set(ot,et)},this.setSize=function(y,F,Y=!0){if(rt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=y,et=F,e.width=Math.floor(y*at),e.height=Math.floor(F*at),Y===!0&&(e.style.width=y+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(ot*at,et*at).floor()},this.setDrawingBufferSize=function(y,F,Y){ot=y,et=F,at=Y,e.width=Math.floor(y*Y),e.height=Math.floor(F*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(_===ii){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Q)},this.getViewport=function(y){return y.copy(wt)},this.setViewport=function(y,F,Y,W){y.isVector4?wt.set(y.x,y.y,y.z,y.w):wt.set(y,F,Y,W),ut.viewport(Q.copy(wt).multiplyScalar(ui()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,F,Y,W){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,F,Y,W),ut.scissor(tt.copy(Zt).multiplyScalar(ui()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(y){ut.setScissorTest(Qt=y)},this.setOpaqueSort=function(y){At=y},this.setTransparentSort=function(y){qt=y},this.getClearColor=function(y){return y.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,Y=!0){let W=0;if(y){let q=!1;if(X!==null){let dt=X.texture.format;q=g.has(dt)}if(q){let dt=X.texture.type,St=m.has(dt),pt=Mt.getClearColor(),vt=Mt.getClearAlpha(),Rt=pt.r,Lt=pt.g,Wt=pt.b;St?(S[0]=Rt,S[1]=Lt,S[2]=Wt,S[3]=vt,B.clearBufferuiv(B.COLOR,0,S)):(T[0]=Rt,T[1]=Lt,T[2]=Wt,T[3]=vt,B.clearBufferiv(B.COLOR,0,T))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),Mt.dispose(),ft.dispose(),J.dispose(),Ft.dispose(),It.dispose(),A.dispose(),nt.dispose(),G.dispose(),mt.dispose(),gt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",qc),rt.removeEventListener("sessionend",Yc),En.stop()};function Bt(y){y.preventDefault(),Zs("WebGLRenderer: Context Lost."),L=!0}function Tt(){Zs("WebGLRenderer: Context Restored."),L=!1;let y=Me.autoReset,F=ht.enabled,Y=ht.autoUpdate,W=ht.needsUpdate,q=ht.type;Pt(),Me.autoReset=y,ht.enabled=F,ht.autoUpdate=Y,ht.needsUpdate=W,ht.type=q}function xt(y){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){let F=y.target;F.removeEventListener("dispose",zt),_e(F)}function _e(y){bi(y),It.remove(y)}function bi(y){let F=It.get(y).programs;F!==void 0&&(F.forEach(function(Y){j.releaseProgram(Y)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,Y,W,q,dt){F===null&&(F=$e);let St=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=Rd(y,F,Y,W,q);ut.setMaterial(W,St);let vt=Y.index,Rt=1;if(W.wireframe===!0){if(vt=G.getWireframeAttribute(Y),vt===void 0)return;Rt=2}let Lt=Y.drawRange,Wt=Y.attributes.position,Et=Lt.start*Rt,Ht=(Lt.start+Lt.count)*Rt;dt!==null&&(Et=Math.max(Et,dt.start*Rt),Ht=Math.min(Ht,(dt.start+dt.count)*Rt)),vt!==null?(Et=Math.max(Et,0),Ht=Math.min(Ht,vt.count)):Wt!=null&&(Et=Math.max(Et,0),Ht=Math.min(Ht,Wt.count));let de=Ht-Et;if(de<0||de===1/0)return;mt.setup(q,W,pt,Y,vt);let ee,te=$;if(vt!==null&&(ee=v.get(vt),te=st,te.setIndex(ee)),q.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*ui()),te.setMode(B.LINES)):te.setMode(B.TRIANGLES);else if(q.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),ut.setLineWidth(Be*ui()),q.isLineSegments?te.setMode(B.LINES):q.isLineLoop?te.setMode(B.LINE_LOOP):te.setMode(B.LINE_STRIP)}else q.isPoints?te.setMode(B.POINTS):q.isSprite&&te.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Be=q._multiDrawStarts,bt=q._multiDrawCounts,Ge=q._multiDrawCount,Jt=vt?v.get(vt).bytesPerElement:1,Tn=It.get(W).currentProgram.getUniforms();for(let ze=0;ze<Ge;ze++)Tn.setValue(B,"_gl_DrawID",ze),te.render(Be[ze]/Jt,bt[ze])}else if(q.isInstancedMesh)te.renderInstances(Et,de,q.count);else if(Y.isInstancedBufferGeometry){let Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,Be);te.renderInstances(Et,de,bt)}else te.render(Et,de)};function Xc(y,F,Y,W){U!==null&&y.isNodeMaterial&&U.setObject(W,y),fe===!0&&K.setState(y,Y,!1),y.transparent===!0&&y.side===me&&y.forceSinglePass===!1?(y.side=Ue,y.needsUpdate=!0,Ds(y,F,W),y.side=xi,y.needsUpdate=!0,Ds(y,F,W),y.side=me):Ds(y,F,W)}this.compile=function(y,F,Y=null){Y===null&&(Y=y),U!==null&&U.renderStart(y,F,Y),b=J.get(Y),b.init(F),M.push(b),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),y!==Y&&y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),ci=this.localClippingEnabled,fe=K.init(this.clippingPlanes,ci),fe===!0&&K.setGlobalState(this.clippingPlanes,F),U!==null&&ht.render(b.state.shadowsArray,Y,F);let W=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let dt=q.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let pt=dt[St];Xc(pt,Y,F,q),W.add(pt)}else Xc(dt,Y,F,q),W.add(dt)}),b=M.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(y,F,Y=null){let W=this.compile(y,F,Y);return new Promise(q=>{function dt(){if(W.forEach(function(St){let vt=It.get(St).currentProgram;(vt===void 0||vt.isReady())&&W.delete(St)}),W.size===0){q(y);return}setTimeout(dt,10)}ae.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let $o=null;function Ad(y){$o&&$o(y)}function qc(){En.stop()}function Yc(){En.start()}let En=new ef;En.setAnimationLoop(Ad),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(y){$o=y,rt.setAnimationLoop(y),y===null?En.stop():En.start()},rt.addEventListener("sessionstart",qc),rt.addEventListener("sessionend",Yc),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(y,F);let Y=rt.enabled===!0&&rt.isPresenting===!0,W=I!==null&&(X===null||Y)&&I.begin(C,X);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,F,X),b=J.get(y,M.length),b.init(F),b.state.textureUnits=Ft.getTextureUnits(),M.push(b),re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Le.setFromArrayCamera(F):Vt.setFromProjectionMatrix(re,gi,F.reversedDepth),ci=this.localClippingEnabled,fe=K.init(this.clippingPlanes,ci),R=ft.get(y,x.length),R.init(),x.push(R),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&Jo(St,F,-1/0,C.sortObjects)}Jo(y,F,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(At,qt),hi=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,hi&&Mt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),fe===!0&&K.beginShadows();let q=b.state.shadowsArray;if(ht.render(q,y,F),fe===!0&&K.endShadows(),(W&&I.hasRenderPass())===!1){let St=R.opaque,pt=R.transmissive;if(b.setupLights(),F.isArrayCamera){let vt=F.cameras;if(pt.length>0)for(let Rt=0,Lt=vt.length;Rt<Lt;Rt++){let Wt=vt[Rt];$c(St,pt,y,Wt)}hi&&Mt.render(y);for(let Rt=0,Lt=vt.length;Rt<Lt;Rt++){let Wt=vt[Rt];Zc(R,y,Wt,Wt.viewport)}}else pt.length>0&&$c(St,pt,y,F),hi&&Mt.render(y),Zc(R,y,F)}X!==null&&D===0&&(Ft.updateMultisampleRenderTarget(X),Ft.updateRenderTargetMipmap(X)),W&&I.end(C),y.isScene===!0&&y.onAfterRender(C,y,F),mt.resetDefaultState(),z=-1,V=null,M.pop(),M.length>0?(b=M[M.length-1],Ft.setTextureUnits(b.state.textureUnits),fe===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,U!==null&&U.renderEnd()};function Jo(y,F,Y,W){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let St=F.isArrayCamera?Le:Vt;if(!y.frustumCulled||y.intersectsFrustum(St)){W&&Ne.setFromMatrixPosition(y.matrixWorld).applyMatrix4(re);let pt=nt.update(y),vt=y.material;vt.visible&&R.push(y,pt,vt,Y,Ne.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let St=F.isArrayCamera?Le:Vt;if(!y.frustumCulled||y.intersectsFrustum(St)){let pt=nt.update(y),vt=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ne.copy(y.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ne.copy(pt.boundingSphere.center)),Ne.applyMatrix4(y.matrixWorld).applyMatrix4(re)),Array.isArray(vt)){let Rt=pt.groups;for(let Lt=0,Wt=Rt.length;Lt<Wt;Lt++){let Et=Rt[Lt],Ht=vt[Et.materialIndex];Ht&&Ht.visible&&R.push(y,pt,Ht,Y,Ne.z,Et,F)}}else vt.visible&&R.push(y,pt,vt,Y,Ne.z,null,F)}}}let dt=y.children;for(let St=0,pt=dt.length;St<pt;St++)Jo(dt[St],F,Y,W)}function Zc(y,F,Y,W){let{opaque:q,transmissive:dt,transparent:St}=y;b.setupLightsView(Y),fe===!0&&K.setGlobalState(C.clippingPlanes,Y),W&&ut.viewport(Q.copy(W)),q.length>0&&Tr(q,F,Y),dt.length>0&&Tr(dt,F,Y),St.length>0&&Tr(St,F,Y),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function $c(y,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Et=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new ti(1,1,{generateMipmaps:!0,type:Et?Li:ii,minFilter:Gi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let dt=b.state.transmissionRenderTarget[W.id],St=W.viewport||Q;dt.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),vt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(Z),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),hi&&Mt.render(Y);let Lt=C.toneMapping;C.toneMapping=Hi;let Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),fe===!0&&K.setGlobalState(C.clippingPlanes,W),Tr(y,Y,W),Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Ht=0,de=F.length;Ht<de;Ht++){let ee=F[Ht],{object:te,geometry:Be,material:bt,group:Ge}=ee;if(bt.side===me&&te.layers.test(W.layers)){let Jt=bt.side;bt.side=Ue,bt.needsUpdate=!0,Jc(te,Y,W,Be,bt,Ge),bt.side=Jt,bt.needsUpdate=!0,Et=!0}}Et===!0&&(Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt))}C.setRenderTarget(pt,vt,Rt),C.setClearColor(Z,it),Wt!==void 0&&(W.viewport=Wt),C.toneMapping=Lt}function Tr(y,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,dt=y.length;q<dt;q++){let St=y[q],{object:pt,geometry:vt,group:Rt}=St,Lt=St.material;Lt.allowOverride===!0&&W!==null&&(Lt=W),pt.layers.test(Y.layers)&&Jc(pt,F,Y,vt,Lt,Rt)}}function Jc(y,F,Y,W,q,dt){U!==null&&q.isNodeMaterial&&U.setObject(y,q),y.onBeforeRender(C,F,Y,W,q,dt),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(C,F,Y,W,y,dt),q.transparent===!0&&q.side===me&&q.forceSinglePass===!1?(q.side=Ue,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,y,dt),q.side=xi,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,y,dt),q.side=me):C.renderBufferDirect(Y,F,W,q,y,dt),y.onAfterRender(C,F,Y,W,q,dt)}function Kc(y){let F=0;for(let Y of y)Y.texture!==null&&F++;return F}function Ds(y,F,Y){F.isScene!==!0&&(F=$e);let W=It.get(y),q=b.state.lights,dt=b.state.shadowsArray,St=q.state.version,pt=j.getParameters(y,q.state,dt,F,Y,b.state.lightProbeGridArray),vt=j.getProgramCacheKey(pt),Rt=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=A.get(y.envMap||W.environment,Lt),W.envMapRotation=W.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Rt===void 0&&(y.addEventListener("dispose",zt),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let Wt=Rt.get(vt);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===St)return Qc(y,pt),Wt}else pt.uniforms=j.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,Y,pt),y.onBeforeCompile(pt,C),Wt=j.acquireProgram(pt,vt),Rt.set(vt,Wt),W.uniforms=pt.uniforms;let Et=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Et.clippingPlanes=K.uniform),Qc(y,pt),W.needsLights=Id(y),W.lightsStateVersion=St,W.needsLights&&(Et.ambientLightColor.value=q.state.ambient,Et.sunLights.value=q.state.sun,Et.sunLightShadows.value=q.state.sunShadow,Et.directionalLights.value=q.state.directional,Et.directionalLightShadows.value=q.state.directionalShadow,Et.spotLights.value=q.state.spot,Et.spotLightShadows.value=q.state.spotShadow,Et.rectAreaLights.value=q.state.rectArea,Et.ltc_1.value=q.state.rectAreaLTC1,Et.ltc_2.value=q.state.rectAreaLTC2,Et.pointLights.value=q.state.point,Et.pointLightShadows.value=q.state.pointShadow,Et.hemisphereLights.value=q.state.hemi,Et.sunShadowMatrix.value=q.state.sunShadowMatrix,Et.sunShadowCascade.value=q.state.sunShadowCascade,Et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Et.spotLightMatrix.value=q.state.spotLightMatrix,Et.spotLightMap.value=q.state.spotLightMap,Et.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Kc(b.state.lightProbeGridArray),W.currentProgram=Wt,W.uniformsList=null,Wt}function wd(y,F,Y,W,q){let dt=It.get(y),St=dt.currentProgram.id+","+W+","+q,pt=dt.programVariants.get(St);return pt===void 0?(pt=Ds(y,F,Y),dt.programVariants.set(St,pt)):(dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=W,dt.toneMapping=q),pt}function jc(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=Ss.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Qc(y,F){let Y=It.get(y);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Rd(y,F,Y,W,q){F.isScene!==!0&&(F=$e),Ft.resetTextureUnits();let dt=F.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,pt=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Gt.workingColorSpace,vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=A.get(W.envMap||St,vt),Lt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!Y.morphAttributes.position,Ht=!!Y.morphAttributes.normal,de=!!Y.morphAttributes.color,ee=Hi;W.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ee=C.toneMapping);let te=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Be=te!==void 0?te.length:0,bt=It.get(W),Ge=b.state.lights;if(fe===!0&&(ci===!0||y!==V)){let ie=y===V&&W.id===z;K.setState(W,y,ie)}let Jt=!1,Tn=!1;W.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ge.state.version||q.isBatchedMesh&&bt.batching===!1||!q.isBatchedMesh&&bt.batching===!0||q.isBatchedMesh&&bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&bt.instancing===!1||!q.isInstancedMesh&&bt.instancing===!0||q.isSkinnedMesh&&bt.skinning===!1||!q.isSkinnedMesh&&bt.skinning===!0||q.isInstancedMesh&&bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&bt.instancingMorph===!1&&q.morphTexture!==null||bt.envMap!==Rt||W.fog===!0&&bt.fog!==dt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Wt||bt.morphTargets!==Et||bt.morphNormals!==Ht||bt.morphColors!==de||bt.morphTargetsCount!==Be||bt.numLightProbeGrids!==Kc(b.state.lightProbeGridArray)?Jt=!0:(bt.outputColorSpace!==pt||bt.toneMapping!==ee)&&(Tn=!0):(Jt=!0,bt.__version=W.version);let ze=bt.currentProgram;(Jt===!0||Tn===!0)&&(ze=Tn===!0?wd(W,F,q,pt,ee):Ds(W,F,q),U&&W.isNodeMaterial&&U.onUpdateProgram(W,ze,bt));let Ar=!1,an=!1,An=!1,$t=ze.getUniforms(),Ce=bt.uniforms;if(ut.useProgram(ze.program)&&(Ar=!0,an=!0,An=!0),W.id!==z&&(z=W.id,an=!0),Ar||V!==y){ut.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),$t.setValue(B,"projectionMatrix",y.projectionMatrix),$t.setValue(B,"viewMatrix",y.matrixWorldInverse);let Se=$t.map.cameraPosition;Se!==void 0&&Se.setValue(B,Si.setFromMatrixPosition(y.matrixWorld)),oe.logarithmicDepthBuffer&&$t.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$t.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),V!==y&&(V=y,an=!0,An=!0)}if(bt.needsLights&&(Ge.state.sunShadowMap.length>0&&$t.setValue(B,"sunShadowMap",Ge.state.sunShadowMap,Ft),Ge.state.directionalShadowMap.length>0&&$t.setValue(B,"directionalShadowMap",Ge.state.directionalShadowMap,Ft),Ge.state.spotShadowMap.length>0&&$t.setValue(B,"spotShadowMap",Ge.state.spotShadowMap,Ft),Ge.state.pointShadowMap.length>0&&$t.setValue(B,"pointShadowMap",Ge.state.pointShadowMap,Ft)),q.isSkinnedMesh){$t.setOptional(B,q,"bindMatrix"),$t.setOptional(B,q,"bindMatrixInverse");let ie=q.skeleton;ie&&(ie.boneTexture===null&&ie.computeBoneTexture(),$t.setValue(B,"boneTexture",ie.boneTexture,Ft))}q.isBatchedMesh&&($t.setOptional(B,q,"batchingTexture"),$t.setValue(B,"batchingTexture",q._matricesTexture,Ft),$t.setOptional(B,q,"batchingIdTexture"),$t.setValue(B,"batchingIdTexture",q._indirectTexture,Ft),$t.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&$t.setValue(B,"batchingColorTexture",q._colorsTexture,Ft));let Ei=Y.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&P.update(q,Y,ze),(an||bt.receiveShadow!==q.receiveShadow)&&(bt.receiveShadow=q.receiveShadow,$t.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Ce.envMapIntensity.value=F.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=n_()),an){if($t.setValue(B,"toneMappingExposure",C.toneMappingExposure),bt.needsLights&&Cd(Ce,An),dt&&W.fog===!0&&ct.refreshFogUniforms(Ce,dt),ct.refreshMaterialUniforms(Ce,W,at,et,b.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ie=E,Se=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(ie.textures[Se]=Di.texture,ie.min[Se]=Di.boundingBox.min,ie.max[Se]=Di.boundingBox.max,ie.resolution[Se]=Di.resolution,ie.intensity[Se]=Di.intensity,Se++);for(let Di in ie)ie[Di].length=Se;Ce.probesSH.value=ie.textures,Ce.probesMin.value=ie.min,Ce.probesMax.value=ie.max,Ce.probesResolution.value=ie.resolution,Ce.probesIntensity.value=ie.intensity}Ss.upload(B,jc(bt),Ce,Ft)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ss.upload(B,jc(bt),Ce,Ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$t.setValue(B,"center",q.center),$t.setValue(B,"modelViewMatrix",q.modelViewMatrix),$t.setValue(B,"normalMatrix",q.normalMatrix),$t.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ie=W.uniformsGroups;for(let Se=0,Di=ie.length;Se<Di;Se++){let eh=ie[Se];gt.update(eh,ze),gt.bind(eh,ze)}}return ze}function Cd(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Id(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(y,F,Y){let W=It.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),It.get(y.texture).__webglTexture=F,It.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let Y=It.get(y);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,Y=0){X=y,k=F,D=Y;let W=null,q=!1,dt=!1;if(y){let pt=It.get(y);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,pt.__webglFramebuffer),Q.copy(y.viewport),tt.copy(y.scissor),yt=y.scissorTest,ut.viewport(Q),ut.scissor(tt),ut.setScissorTest(yt),z=-1;return}else if(pt.__webglFramebuffer===void 0)Ft.setupRenderTarget(y);else if(pt.__hasExternalTextures)Ft.rebindTextures(y,It.get(y.texture).__webglTexture,It.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Lt=y.depthTexture;if(pt.__boundDepthTexture!==Lt){if(Lt!==null&&It.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(y)}}let vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Rt=It.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?W=Rt[F][Y]:W=Rt[F],q=!0):y.samples>0&&Ft.useMultisampledRTT(y)===!1?W=It.get(y).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[Y]:W=Rt,Q.copy(y.viewport),tt.copy(y.scissor),yt=y.scissorTest}else Q.copy(wt).multiplyScalar(at).round(),tt.copy(Zt).multiplyScalar(at).round(),yt=Qt;if(Y!==0&&(W=w),ut.bindFramebuffer(B.FRAMEBUFFER,W)&&ut.drawBuffers(y,W),ut.viewport(Q),ut.scissor(tt),ut.setScissorTest(yt),q){let pt=It.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,Y)}else if(dt){let pt=F;for(let vt=0;vt<y.textures.length;vt++){let Rt=It.get(y.textures[vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+vt,Rt.__webglTexture,Y,pt)}}else if(y!==null&&Y!==0){let pt=It.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,Y)}z=-1};function th(y){let F=It.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=oe.textureFormatReadable(y.format),F.__typeReadable=oe.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,Y,W,q,dt,St,pt=0){if(!(y&&y.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt){let Rt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,vt);try{let Lt=y.textures[pt],Wt=Lt.format,Et=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let Ht=th(Lt);if(Ht.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-q&&B.readPixels(F,Y,W,q,lt.convert(Wt),lt.convert(Et),dt)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(y,F,Y,W,q,dt,St,pt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt)if(F>=0&&F<=y.width-W&&Y>=0&&Y<=y.height-q){let Rt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,vt);let Lt=y.textures[pt],Wt=Lt.format,Et=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let Ht=th(Lt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.bufferData(B.PIXEL_PACK_BUFFER,dt.byteLength,B.STREAM_READ),B.readPixels(F,Y,W,q,lt.convert(Wt),lt.convert(Et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,Rt);let ee=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Tu(B,ee,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,dt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(de),B.deleteSync(ee),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(y.image.width*W),dt=Math.floor(y.image.height*W),St=F!==null?F.x:0,pt=F!==null?F.y:0;Ft.setTexture2D(y,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,St,pt,q,dt),ut.unbindTexture()},this.copyTextureToTexture=function(y,F,Y=null,W=null,q=0,dt=0){let St,pt,vt,Rt,Lt,Wt,Et,Ht,de,ee=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(Y!==null)St=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,vt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,Lt=Y.min.y,Wt=Y.isBox3?Y.min.z:0;else{let $t=Math.pow(2,-q);St=Math.floor(y.width*$t),pt=Math.floor(y.height*$t),y.isDataArrayTexture?vt=ee.depth:y.isData3DTexture?vt=Math.floor(ee.depth*$t):vt=1,Rt=0,Lt=0,Wt=0}W!==null?(Et=W.x,Ht=W.y,de=W.z):(Et=0,Ht=0,de=0);let te=lt.convert(F.format),Be=lt.convert(F.type),bt;F.isData3DTexture?(Ft.setTexture3D(F,0),bt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ft.setTexture2DArray(F,0),bt=B.TEXTURE_2D_ARRAY):(Ft.setTexture2D(F,0),bt=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Ge=ut.getParameter(B.UNPACK_ROW_LENGTH),Jt=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),Tn=ut.getParameter(B.UNPACK_SKIP_PIXELS),ze=ut.getParameter(B.UNPACK_SKIP_ROWS),Ar=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,ee.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Wt);let an=y.isDataArrayTexture||y.isData3DTexture,An=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let $t=It.get(y),Ce=It.get(F),Ei=It.get($t.__renderTarget),ie=It.get(Ce.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Se=0;Se<vt;Se++)an&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(y).__webglTexture,q,Wt+Se),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.get(F).__webglTexture,dt,de+Se)),B.blitFramebuffer(Rt,Lt,Rt+St,Lt+pt,Et,Ht,Et+St,Ht+pt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||It.has(y)){let $t=It.get(y),Ce=It.get(F);ut.bindFramebuffer(B.READ_FRAMEBUFFER,N),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Ei=0;Ei<vt;Ei++)an?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,q,Wt+Ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,q),An?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,dt,de+Ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,dt),q!==0?B.blitFramebuffer(Rt,Lt,Rt+St,Lt+pt,Et,Ht,Et+St,Ht+pt,B.COLOR_BUFFER_BIT,B.NEAREST):An?B.copyTexSubImage3D(bt,dt,Et,Ht,de+Ei,Rt,Lt,St,pt):B.copyTexSubImage2D(bt,dt,Et,Ht,Rt,Lt,St,pt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else An?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(bt,dt,Et,Ht,de,St,pt,vt,te,Be,ee.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(bt,dt,Et,Ht,de,ee.width,ee.height,vt,te,ee.data):B.texSubImage3D(bt,dt,Et,Ht,de,St,pt,vt,te,Be,ee):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,dt,Et,Ht,St,pt,te,Be,ee.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,dt,Et,Ht,ee.width,ee.height,te,ee.data):B.texSubImage2D(B.TEXTURE_2D,dt,Et,Ht,St,pt,te,Be,ee);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Jt),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Tn),ut.pixelStorei(B.UNPACK_SKIP_ROWS,ze),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Ar),dt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(bt),ut.unbindTexture()},this.initRenderTarget=function(y){It.get(y).__webglFramebuffer===void 0&&Ft.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ft.setTextureCube(y,0):y.isData3DTexture?Ft.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ft.setTexture2DArray(y,0):Ft.setTexture2D(y,0),ut.unbindTexture()},this.resetState=function(){k=0,D=0,X=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}};var Fe={lightDecl:"uniform mediump vec3 uSun, uSunCol, uSky, uGnd; vec3 light(vec3 n){ return mix(uGnd,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.); }",fogDecl:`uniform mediump vec3 uFog, uFogSun; uniform highp vec2 uFogK; out mediump vec4 vFog;
float fog(vec3 p){ float d=length(p), s=max(dot((vec4(p,0.)*viewMatrix).xyz,uSun)/max(d,.01),0.); s*=s; float f=uFogK.x*(1.-exp(-d*uFogK.y)); vFog=vec4(mix(uFog,uFogSun,s*s*s*.75)*f,1.-f); return d; }`},vr=`precision mediump float; precision mediump sampler2D; precision mediump sampler2DArray;
in vec4 vFog; out vec4 o;
`,df=`in vec4 aTint; uniform float uC; uniform vec2 uOff; ${Fe.lightDecl} ${Fe.fogDecl} out vec2 vUv; out vec2 vW; out vec4 vT; out vec3 vL; out float vN;
void main(){ vUv=position.xz/uC; vW=(position.xz+uOff)/6.; vT=aTint; vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.62*exp(-fog(mv.xyz)*.018)+.12; vL*=vFog.a; gl_Position=projectionMatrix*mv; }`,pf=vr+`in highp vec2 vUv, vW; in vec4 vT; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
void main(){ vec4 m=texture(uMap,vUv); vec3 c=m.rgb*1.2; if(vT.a>0.) c=mix(c,vT.rgb*(m.a*(.80+.40*texture(uNoise,vW/12.).g)),vT.a); o=vec4(c*vL*mix(1.,.62+.76*texture(uNoise,vW).r,vN)+vFog.rgb,1.); }`,mf=`in vec4 aCol; in vec2 aUv; ${Fe.lightDecl} ${Fe.fogDecl} out vec3 vC; out highp vec3 vUv; flat out float vLay;
void main(){ vLay=floor(aCol.a*255.+.5); vUv=vLay>20.5?position*.45:vec3(aUv,0.); vec4 mv=modelViewMatrix*vec4(position,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,gf=vr+`in vec3 vC; in highp vec3 vUv; flat in float vLay; uniform sampler2DArray uFac; uniform float uNight;
void main(){ vec3 c=vC; if(vLay>20.5){ highp vec3 n=abs(cross(dFdx(vUv),dFdy(vUv))); c*=texture(uFac,vec3(n.y>max(n.x,n.z)?vUv.xz:n.x>n.z?vUv.zy:vUv.xy,20.)).rgb; } else if(vLay>.5){ vec4 t=texture(uFac,vec3(vUv.xy,vLay-1.)); c*=t.rgb; if(uNight>0.){ highp vec2 q=floor(vUv.xy); highp float h=fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); bool faro=vLay==14.; c+=(faro?vec3(1.9,1.75,1.45):vec3(1.,.72,.36)*step(.52,h))*((1.-t.a)*uNight*vFog.a); } } o=vec4(c+vFog.rgb,1.); }`,xf=`in vec4 aCol; in vec2 aUv; uniform highp float uTempo; uniform vec3 uFesta; ${Fe.lightDecl} ${Fe.fogDecl} out vec3 vC; out highp vec2 vUv;
void main(){ highp float g=aCol.a, f=fract(g*7.+position.y*.37); highp vec3 p=position; highp float o=abs(fract(g-uFesta.x+.5)-.5); p.y+=abs(sin(uTempo*4.6+f*6.283))*uFesta.z+exp(-o*o*700.)*uFesta.y; vUv=aUv; vec4 mv=modelViewMatrix*vec4(p,1.); fog(mv.xyz); vC=aCol.rgb*light(normalize(normal))*vFog.a; gl_Position=projectionMatrix*mv; }`,_f=vr+"in vec3 vC; in highp vec2 vUv; uniform sampler2D uMap; void main(){ vec4 t=texture(uMap,vUv); if(t.a<.42) discard; o=vec4(t.rgb/t.a*vC+vFog.rgb,1.); }",vf=`in vec4 aRoad; uniform float uC; ${Fe.lightDecl} ${Fe.fogDecl} out vec3 vA; flat out int vLook; out vec2 vUv; out vec4 vQ; out vec3 vL; out float vN;
void main(){ vA=aRoad.xyz; vLook=int(aRoad.w+.5); vUv=position.xz/uC; vQ=vec4(aRoad.xy/2.6,aRoad.x*1.7/31.,aRoad.y/31.); vL=light(normalize(normal)); vec4 mv=modelViewMatrix*vec4(position,1.); vN=exp(-fog(mv.xyz)*.03); gl_Position=projectionMatrix*mv; }`,yf=vr+`in highp vec3 vA; flat in int vLook; in highp vec2 vUv; in highp vec4 vQ; in vec3 vL; in float vN; uniform sampler2D uMap, uNoise;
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
 if(p>0.) c=mix(c,vec3(.93,.93,.90)*(.86+.18*n),p*(.80+.2*n)); c*=tun&&k!=6?vec3(.62,.60,.55):vL*texture(uMap,vUv).a; o=vec4(c*vFog.a+vFog.rgb,1.); }`,Mf=`in vec4 aTint; ${Fe.lightDecl} ${Fe.fogDecl} out vec3 vC; out vec4 vW; out float vN; uniform vec2 uOff;
void main(){ vec2 w=position.xz+uOff; vW=vec4(w/900.,w/160.); vec4 mv=modelViewMatrix*vec4(position,1.); vN=.14*exp(-fog(mv.xyz)*.0004); vC=aTint.rgb*light(normalize(normal))*(.97*vFog.a); gl_Position=projectionMatrix*mv; }`,Sf=vr+`in vec3 vC; in highp vec4 vW; in float vN; uniform sampler2D uNoise;
void main(){ o=vec4(vC*(.82+.24*texture(uNoise,vW.xy).g+vN*texture(uNoise,vW.zw).r)+vFog.rgb,1.); }`,bf=`uniform vec3 uTop, uHor, uFog, uFogSun, uSun; uniform mediump vec3 uDisc; uniform float uT; out vec3 vD, vC, vK; out vec4 vU; out float vA;
void main(){ vec3 d=normalize(position); vD=d; float h=max(d.y,0.), s=max(dot(d,uSun),0.); vC=mix(mix(uHor,uTop,pow(smoothstep(0.,.62,h),.72)),mix(uFog,uFogSun,pow(s,6.)*.75),exp(-h*13.));
 vec2 u=d.xz/(max(d.y,-.05)+.16); vU=vec4(u*.11+uT,u*.37-uT*.6); vA=smoothstep(.015,.16,d.y)*.78; vK=mix(vec3(.97),uDisc,.28); vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position=p.xyww; }`,Ef=`precision mediump float; precision mediump sampler2D; in highp vec3 vD; in vec3 vC, vK; in highp vec4 vU; in float vA; uniform highp vec3 uSun; uniform vec3 uDisc; uniform sampler2D uNoise; uniform float uCloud; out vec4 o;
void main(){ vec3 c=vC; if(vA>0.){ float a=texture(uNoise,vU.xy).b*.62+texture(uNoise,vU.zw).g*.38; c=mix(c,vK*(.90+.10*a),smoothstep(.55,.80,a+uCloud)*vA); }
 highp float s=max(dot(normalize(vD),uSun),0.); float q=s*s; q*=q; float r=q*q; c+=uDisc*(exp(900.*(s-1.))*1.1+r*r*r*q*.16); o=vec4(c,1.); }`;var ge={telaio:0,ruotaA:1,ruotaP:2,guarnitura:3,cosciaS:4,gambaS:5,piedeS:6,cosciaD:7,gambaD:8,piedeD:9,busto:10,testa:11,braccioS:12,avambrS:13,braccioD:14,avambrD:15},Po=16,Lo=.336,Tc=[0,.272,0],Tf=[0,Lo,.412],Af=[0,Lo,-.578],Ac=.172,No=[.088,1.045,.168],wf=.435,Rf=.445,Do=[.185,.475,0],Cf=.3,If=.275,Uo=[.204,.95,-.562],Pf=.88;var Ts=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Xe=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],wc=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Rc=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],yr=n=>Xe(n,1/(Math.hypot(...n)||1));var Mn=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]];var Nf=[];function Df(n){n.forEach((t,e)=>{let i=new he;i.setAttribute("position",new Ot(t.P,3)),i.setAttribute("normal",new Ot(t.N,4,!0)),i.setAttribute("aBone",new Ot(t.S,4)),i.setIndex(new Ot(t.I,1)),i.boundingSphere=new Vi(new H(0,.9,0),1.6),Nf[e]=i})}var Cc=(n=0)=>Nf[n],r_=`
in vec2 aBone; uniform mat4 uB[${Po}]; ${Fe.lightDecl} ${Fe.fogDecl} out vec3 vN; out vec3 vR; out vec3 vV; flat out int vS;
void main(){ int b=int(aBone.x+.5); vS=int(aBone.y+.5); mat4 M=uB[b]; vec4 p=M*vec4(position,1.); vec3 n=mat3(M)*normal; vR=position; if(b==12||b==13||b==14||b==15) vR.x+=b<14?-10.:10.; 
 vec4 mv=modelViewMatrix*p; vN=normalize(mat3(modelMatrix)*n); vV=-(vec4(mv.xyz,0.)*viewMatrix).xyz; fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,a_=`
precision highp float; in vec3 vN; in vec3 vR; in vec3 vV; flat in int vS; in mediump vec4 vFog; uniform vec3 uPal[16]; uniform int uPat; uniform sampler2D uBib; uniform float uGhost; ${Fe.lightDecl} out vec4 o;
void main(){ vec3 c=uPal[vS]; float sp=0.; 
 if(vS==1){ vec3 r=vR; bool arm=abs(r.x)>5.; float ax=arm?r.x-sign(r.x)*10.:r.x; float k=0.; float w=max(fwidth(ax)+fwidth(r.y),.0015);
  if(uPat==1 && !arm) k=smoothstep(-w,w,.055-abs(r.y-.30)); else if(uPat==2){ float s=(arm?atan(ax,r.z)*.9549:atan(r.x*.72,r.z)*1.7507)+.25; float q=max(fwidth(s),.02); q=q>.5?.02:q; k=smoothstep(-q,q,abs(fract(s)-.5)-.25); } else if(uPat==3) k=arm?(r.x>0.?1.:0.):smoothstep(-w,w,r.x);
  else if(uPat==4 && !arm) k=smoothstep(-w,w,.05-abs(r.x*.75+r.y-.26)); else if(uPat==5){ vec2 q=(arm?vec2(r.z,r.y):vec2(r.x,r.y))*15.; q.x+=.5*mod(floor(q.y),2.); k=smoothstep(.36,.30,length(fract(q)-.5)); } else if(uPat==6 && !arm) k=smoothstep(-w,w,r.y-.27);
  c=mix(c,uPal[2],k); }
 bool bib=vS==13; vec3 t=texture(uBib,bib?vec2((vR.x/.156+.5)*.625,(vR.y-.185)*3.90625):vec2(vR.x/.32+.5,.6875+(vR.y-.338)*2.97619)).rgb;
 if(bib) c=t; else if(vS==1 && vR.z>0. && abs(vR.x)<.158 && vR.y>.339 && vR.y<.442) c=mix(mix(c,uPal[15],t.g),uPal[14],t.r); // nome: rosso il corpo delle lettere, verde il bordo
 vec3 n=normalize(vN), v=normalize(vV); if(vS==4||vS==7||vS==10||vS==12||vS==9) sp=vS==10?.9:.4;
 vec3 l=light(n); vec3 h=normalize(v+uSun); vec3 col=c*l+uSunCol*sp*pow(max(dot(n,h),0.),vS==10?60.:28.); col+=uSky*.16*pow(1.-max(dot(n,v),0.),3.);
 col=col*vFog.a+vFog.rgb; o=vec4(mix(col,vec3(.75,.9,1.),uGhost*.55),1.-uGhost*.55); }`,o_=`in vec2 aBone; uniform mat4 uB[${Po}]; uniform vec3 uSun; uniform vec4 uPlane; void main(){ vec4 p=modelMatrix*(uB[int(aBone.x+.5)]*vec4(position,1.)); float d=dot(uPlane.xyz,p.xyz)-uPlane.w; p.xyz-=uSun*(max(d,0.)/max(dot(uPlane.xyz,uSun),.12)); p.xyz+=uPlane.xyz*.015; gl_Position=projectionMatrix*viewMatrix*p; }`,l_="precision mediump float; uniform float uK; out vec4 o; void main(){ o=vec4(0.,0.,0.,uK); }",Yi=class{constructor(t,e,{ghost:i=!1}={}){this.group=new Qe,this.bones=new Float32Array(Po*16),this.u={...t.light,uB:{value:this.bones},uPal:{value:[]},uPat:{value:0},uBib:{value:null},uGhost:{value:i?1:0}},this.mat=new ye({glslVersion:ri,vertexShader:r_,fragmentShader:a_,uniforms:this.u,side:me,transparent:i}),this.mesh=new ue(Cc(),this.mat),this.group.add(this.mesh),this.su={uB:this.u.uB,uSun:t.light.uSun,uPlane:{value:new jt(0,1,0,0)},uK:t.shadowK},this.shadow=new ue(Cc(1),new ye({glslVersion:ri,vertexShader:o_,fragmentShader:l_,uniforms:this.su,transparent:!0,depthWrite:!1,side:me,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,stencilWrite:!0,stencilFunc:rc,stencilRef:0,stencilZPass:sc})),this.shadow.frustumCulled=!1,this.shadow.renderOrder=5,this.shadow.visible=!i,this.group.add(this.shadow),this.phase=Math.random()*6,this.roll=0,this.wheel=0,this.stand=0,this.size=1,this.setLook(e),this.pose(0,0,0)}setLook(t){let e=i=>new H(...Hn(i));this.look=t,this.u.uPal.value=[e(t.pelle),e(t.maglia),e(t.maglia2),e(t.pantaloni),e(t.casco),e(t.scarpe),e(t.calze),e(t.telaio),new H(.12,.125,.135),new H(.62,.64,.67),e(t.occhiali||"#1d232b"),e(t.capelli),e(t.cerchi||"#26282c"),new H(1,1,1),...c_(t)],this.u.uPat.value=t.motivo|0,this.size=.94+.12*(t.altezza??.5),this.build=.92+.2*(t.corporatura??.4),this.u.uBib.value?.dispose(),this.u.uBib.value=h_(t.numero??"",t.nome||"")}lontano(t){let e=Cc(t?1:0);this.mesh.geometry!==e&&(this.mesh.geometry=e)}pose(t,e,i,s=0,r=0){this.phase=(this.phase+i/60*2*Math.PI*t)%(2*Math.PI),this.wheel=(this.wheel+e/Lo*t)%(2*Math.PI),this.stand+=(s-this.stand)*Math.min(1,t*2.5);let a=this.bones,o=this.phase,c=this.stand,l=this.build,h=Math.sin(o)*(.012+.05*c)*Math.min(1,i/50),u=Math.abs(Math.sin(o))*.012*c,f=(tt,yt,Z,it,ot)=>{let et=tt*16;a[et]=Z[0],a[et+1]=Z[1],a[et+2]=Z[2],a[et+3]=0,a[et+4]=it[0],a[et+5]=it[1],a[et+6]=it[2],a[et+7]=0,a[et+8]=ot[0],a[et+9]=ot[1],a[et+10]=ot[2],a[et+11]=0,a[et+12]=yt[0],a[et+13]=yt[1],a[et+14]=yt[2],a[et+15]=1},d=-Math.sin(o)*.14*c,p=Math.cos(d),_=Math.sin(d),g=tt=>[tt[0]*p-tt[1]*_,tt[0]*_+tt[1]*p,tt[2]],m=g([1,0,0]),S=g([0,1,0]),T=[0,0,1];f(ge.telaio,[0,0,0],m,S,T);let E=(tt,yt,Z)=>{let it=Math.cos(yt),ot=Math.sin(yt);f(Z,g(tt),m,[S[0]*it,S[1]*it,ot],[-S[0]*ot,-S[1]*ot,it])};E(Af,-this.wheel,ge.ruotaA),E(Tf,-this.wheel,ge.ruotaP),E(Tc,-o,ge.guarnitura);let R=No[1]+c*.085+u,b=No[2]-c*.2,x=Pf+c*.16+Math.min(.12,e*0),M=h*.6,I=[0,Math.sin(x),-Math.cos(x)],C=[0,Math.cos(x),Math.sin(x)],L=(...tt)=>{for(let yt of tt)a.fill(0,yt*16,yt*16+15)},U=h*.9,w=[Math.cos(U),Math.sin(U),0],N=yr(Ts(I,Xe(w,wc(I,w)))),O=Rc(w,N),k=[M,R,b];f(ge.busto,k,Xe(w,l),N,Xe(O,l));let D=tt=>Mn(k,Mn(Mn(Xe(w,tt[0]*l),Xe(N,tt[1])),Xe(O,tt[2]*l))),X=D([0,.588,-.018]),z=.16+c*.05,V=Math.cos(z),Q=Math.sin(z);f(ge.testa,X,[1,0,0],[0,V,-Q],[0,Q,V]);for(let[tt,yt,Z,it,ot]of[[-1,ge.cosciaS,ge.gambaS,ge.piedeS,Math.PI],[1,ge.cosciaD,ge.gambaD,ge.piedeD,0]]){let et=o+ot,at=g([tt*.105,Tc[1]-Math.cos(et)*Ac,Math.sin(et)*Ac]),At=.16-.26*Math.cos(et-.5)*.5-c*.05,qt=Math.cos(At),wt=Math.sin(At),Zt=Mn(at,[0,.088*qt+.098*wt,.098*qt-.088*wt]);f(it,Zt,[1,0,0],[0,qt,-wt],[0,wt,qt]);let Qt=Mn(k,[tt*No[0]*(.7+.3*l),-.012,.004]),Vt=Lf(Qt,Zt,wf*1,Rf,[tt*.05,.25,-1]);Fo(f,yt,Qt,Vt,l),Fo(f,Z,Vt,Zt,.55+.45*l)}for(let[tt,yt,Z]of[[-1,ge.braccioS,ge.avambrS],[1,ge.braccioD,ge.avambrD]]){let it=D([tt*Do[0],Do[1]-.03,Do[2]+.004]),ot=g([tt*Uo[0],Uo[1],Uo[2]]),et=Lf(it,ot,Cf,If,[tt*.75,-.55,.25]);Fo(f,yt,it,et,.6+.4*l),Fo(f,Z,et,ot,1)}this.firstPerson&&L(ge.busto,ge.testa,ge.braccioS,ge.braccioD)}place(t,e,i,s,r,a,o){let c=this.group;c.position.set(t,e,i),c.rotation.set(Math.atan(a),Math.atan2(-s,-r),o,"YXZ"),c.scale.setScalar(this.size);let l=Math.hypot(1,a),h=-s*a/l,u=1/l,f=-r*a/l;this.su.uPlane.value.set(h,u,f,h*t+u*e+f*i)}dispose(){this.mat.dispose(),this.shadow.material.dispose(),this.u.uBib.value?.dispose()}};function Lf(n,t,e,i,s){let r=Ts(t,n),a=Math.hypot(...r),o=Xe(r,1/a);a=Math.min(a,(e+i)*.9995);let c=(e*e-i*i+a*a)/(2*a),l=Math.sqrt(Math.max(0,e*e-c*c)),h=yr(Ts(s,Xe(o,wc(s,o))));return Mn(n,Mn(Xe(o,c),Xe(h,l)))}function Fo(n,t,e,i,s){let r=yr(Ts(e,i)),a=yr(Ts([1,0,0],Xe(r,r[0]))),o=Rc(a,r);n(t,e,Xe(a,s),r,Xe(o,s))}var Hn=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]};function c_(n){let t=([a,o,c])=>.2126*a**2.2+.7152*o**2.2+.0722*c**2.2,e=[n.maglia,...n.motivo?[n.maglia2]:[]].map(a=>t(Hn(a))),i=a=>{let o=t(Hn(a));return Math.min(...e.map(c=>(Math.max(o,c)+.05)/(Math.min(o,c)+.05)))},s=["#ffffff","#111214","#ffd21a","#c8102e"].sort((a,o)=>i(o)-i(a))[0],r=t(Hn(s))<.4;return[s,r?"#ffffff":"#111214"].map(a=>new H(...Hn(a)))}function h_(n,t){let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,256,256),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",t&&(i.font='700 84px "Barlow Condensed", sans-serif',i.save(),i.translate(128,44),i.scale(Math.min(1.5,236/i.measureText(t).width),1),i.strokeStyle="#0f0",i.lineWidth=13,i.strokeText(t,0,0),i.fillStyle="#f00",i.fillText(t,0,0),i.restore()),i.save(),i.translate(0,116),i.scale(1.25,1.25),i.fillStyle="#fbfbf8",i.fillRect(0,0,134,112),i.fillStyle="#111",i.font='700 92px "Barlow Condensed", sans-serif',i.fillText(String(n).slice(0,3),64,60,116),i.fillStyle="#9a9a96";for(let[r,a]of[[8,8],[120,8],[8,104],[120,104]])i.beginPath(),i.arc(r,a,3,0,7),i.fill();i.restore();let s=new Un(e);return s.colorSpace=si,s.anisotropy=4,s}var Oo=(n,t)=>({...n,nome:(n.nome??t.nome??"").trim().toUpperCase().slice(0,14)});var As={value:0},u_=`in vec4 aC; ${Fe.lightDecl} uniform float uLit; uniform highp float uTempo; ${Fe.fogDecl} out vec3 vC; out vec2 vU; out float vT; void main(){ float k=floor(aC.a+.001), f=aC.a-k; vec3 q=position;
 if(k>5.5) q+=normal*(sin(uTempo*3.1+position.x*1.7+position.y*1.1)*.13*f); else if(k>1.5) q.y+=pow(abs(sin(uTempo*3.6+f*6.283)),1.4)*.11;
 vC=aC.rgb*mix(vec3(1.),light(normalize(mat3(modelMatrix)*normal)),uLit); vT=k==1.||k>3.5?1.:0.; vU=uv; vec4 mv=modelViewMatrix*vec4(q,1.); fog(mv.xyz); gl_Position=projectionMatrix*mv; }`,f_="precision mediump float; in vec3 vC; in highp vec2 vU; in float vT; in vec4 vFog; uniform sampler2D uMap; uniform float uA; out vec4 o; void main(){ vec4 t=vT>.5?texture(uMap,vU):vec4(1.); if(uA>.5&&t.a<.04) discard; o=vec4(vC*t.rgb*vFog.a+vFog.rgb,uA>.5?t.a:1.); }",d_=[0,0,1,1],Ae=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}quad(t,e,i,s,r,a,o=0,c=d_){let l=this.p.length/3;this.p.push(...t,...e,...i,...s);for(let h=0;h<4;h++)this.n.push(...r),this.c.push(a[0],a[1],a[2],o);this.u.push(c[0],c[1],c[2],c[1],c[2],c[3],c[0],c[3]),this.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,i,s,r,a,o){this.quad([t,e,a],[s,e,a],[s,r,a],[t,r,a],[0,0,1],o),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],[0,0,-1],o),this.quad([s,e,a],[s,e,i],[s,r,i],[s,r,a],[1,0,0],o),this.quad([t,e,i],[t,e,a],[t,r,a],[t,r,i],[-1,0,0],o),this.quad([t,r,a],[s,r,a],[s,r,i],[t,r,i],[0,1,0],o)}tubo(t,e,i=7,s=0){let r=this.p.length/3,a=this.i.length,o=null;t.forEach(({p:c,a:l,b:h=l},u)=>{let f=Ff(Uf(t[Math.min(t.length-1,u+1)].p,t[Math.max(0,u-1)].p));o=Ff(o?Uf(o,Of(f,p_(o,f))):Ic(f,Math.abs(f[2])<.9?[0,0,1]:[1,0,0]));let d=Ic(f,o);for(let p=0;p<i;p++){let _=p/i*2*Math.PI,g=Math.cos(_)*l,m=Math.sin(_)*h;this.p.push(c[0]+o[0]*g+d[0]*m,c[1]+o[1]*g+d[1]*m,c[2]+o[2]*g+d[2]*m),this.n.push(0,0,0),this.c.push(...e,s),this.u.push(0,0)}});for(let c=0;c<t.length-1;c++)for(let l=0;l<i;l++){let h=r+c*i+l,u=r+c*i+(l+1)%i;this.i.push(h,u,h+i,u,u+i,h+i)}this.liscia(r,a)}palla(t,e,i,s=0,r=8,a=5,o=Math.PI){let c=this.p.length/3,l=this.i.length;for(let h=0;h<=a;h++)for(let u=0;u<r;u++){let f=o*h/a,d=u/r*2*Math.PI;this.p.push(t[0]+Math.sin(f)*Math.cos(d)*e[0],t[1]+Math.cos(f)*e[1],t[2]+Math.sin(f)*Math.sin(d)*e[2]),this.n.push(0,0,0),this.c.push(...i,s),this.u.push(0,0)}for(let h=0;h<a;h++)for(let u=0;u<r;u++){let f=c+h*r+u,d=c+h*r+(u+1)%r;this.i.push(f,d,f+r,d,d+r,f+r)}this.liscia(c,l)}liscia(t,e){let i=this.p,s=this.n;for(let r=e;r<this.i.length;r+=3){let[a,o,c]=[this.i[r]*3,this.i[r+1]*3,this.i[r+2]*3],l=Ic([i[o]-i[a],i[o+1]-i[a+1],i[o+2]-i[a+2]],[i[c]-i[a],i[c+1]-i[a+1],i[c+2]-i[a+2]]);for(let h of[a,o,c])for(let u=0;u<3;u++)s[h+u]+=l[u]}for(let r=t*3;r<s.length;r+=3){let a=Math.hypot(s[r],s[r+1],s[r+2])||1;for(let o=0;o<3;o++)s[r+o]/=a}}mesh(t,e,i={}){let s=new he;s.setAttribute("position",new pe(this.p,3)),s.setAttribute("normal",new pe(this.n,3)),s.setAttribute("aC",new pe(this.c,4)),s.setAttribute("uv",new pe(this.u,2)),s.setIndex(this.i);let r=new ue(s,i.mat||new ye({glslVersion:ri,vertexShader:u_,fragmentShader:f_,uniforms:{...t,uMap:{value:e},uA:{value:i.alpha?1:0},uLit:{value:i.lit??1},uTempo:As},transparent:!!i.alpha,depthWrite:!i.alpha,side:i.side??xi,polygonOffset:!!i.decal,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));return i.decal&&(r.renderOrder=6),r}},Uf=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Of=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],p_=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ic=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ff=n=>Of(n,1/(Math.hypot(...n)||1));function Ye(n,t,e,i=4){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new Un(s);return r.colorSpace=si,r.anisotropy=i,r}var Te=(n,t,e=!0)=>`${n} ${t}px ${e?'"Barlow Condensed"':'"Barlow"'}, sans-serif`,Pc=n=>{n.traverse?.(t=>{t.geometry&&(t.geometry.dispose(),t.material.uniforms?.uMap?.value?.dispose?.(),t.material.dispose())})},Ni=(n,t,e=0,i=0)=>(n.position.set(t.x-t.tz*e,t.y+i,t.z+t.tx*e),n.rotation.y=Math.atan2(-t.tx,-t.tz),n);function Lc(n,t,e,i,s){let r=ne(t,e),a=(r.width||6)/2+.9,o=new Ae,c=[.043,.341,.643],l=[.97,.97,.96];for(let u of[-1,1]){let f=u<0?-a-.55:a,d=f+.55;o.box(f,-.8,-.28,d,5.1,.28,l);for(let p=0;p<5;p++)o.box(f-.012,p,-.292,d+.012,p+.5,.292,c)}o.box(-a-.55,5.1,-.3,a+.55,6.45,.3,c),o.quad([-a-.4,5.2,.312],[a+.4,5.2,.312],[a+.4,6.35,.312],[-a-.4,6.35,.312],[0,0,1],[1,1,1],1),o.quad([a+.4,5.2,-.312],[-a-.4,5.2,-.312],[-a-.4,6.35,-.312],[a+.4,6.35,-.312],[0,0,-1],[1,1,1],1);let h=Ye(1024,144,(u,f,d)=>{u.fillStyle="#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(8,8,f-16,d-16,14),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Te(700,92),u.fillText(i,f/2,s?d*.42:d*.53,f-60),s&&(u.font=Te(600,34),u.fillText(s,f/2,d*.8,f-80))});return Ni(o.mesh(n,h),r)}function Bf(n,t,e,i,s,r=1){let a=ne(t,e);r<0&&(a.tx=-a.tx,a.tz=-a.tz);let o=new Ae,c=[.55,.57,.59];o.box(-.035,-.6,-.03,.035,1.55,.03,c),o.box(-.36,1.2,0,.36,1.98,.04,c),o.quad([-.35,1.21,.045],[.35,1.21,.045],[.35,1.97,.045],[-.35,1.97,.045],[0,0,1],[1,1,1],1);let l=s>=.03,h=Ye(192,208,(u,f,d)=>{u.fillStyle=l?"#6f4426":"#0b57a4",u.fillRect(0,0,f,d),u.strokeStyle="#fff",u.lineWidth=5,u.beginPath(),u.roundRect(7,7,f-14,d-14,12),u.stroke(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.font=Te(600,44),u.fillText("km",f/2,40),u.font=Te(700,92),u.fillText(String(i),f/2,100,f-30),u.font=Te(600,44),u.fillText(`${(s*100).toFixed(1).replace(".",",")}%`,f/2,170,f-30)});return Ni(o.mesh(n,h),a,(a.width||6)/2+1.35,0)}function Mr(n,t){let e=Ye(256,72,(s,r,a)=>{s.font=Te(600,40);let o=Math.min(r-8,s.measureText(n).width+(t?s.measureText(" "+t).width*.8:0)+36);s.fillStyle="rgba(38,40,43,.78)",s.beginPath(),s.roundRect((r-o)/2,8,o,52,6),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.textAlign="left";let c=(r-o)/2+18;if(s.fillText(n,c,36),t){let l=s.measureText(n+" ").width;s.font=Te(500,32),s.fillStyle="#c4c9ce",s.fillText(t,c+l,37)}}),i=new Qs(new ms({map:e,transparent:!0,depthWrite:!1}));return i.scale.set(1.5,.42,1),i.position.y=2.15,i.renderOrder=60,i}function zf(n){let t=()=>{let i=new Ae;return i.quad([0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,1,1],1),i},e=()=>Ye(4,4,()=>{});return[t().mesh(n,e()),t().mesh(n,e(),{alpha:!0,decal:!0,side:me}),Mr("","")]}var m_=[{righe:["DAVIDE PALMIERI","SPORT SCIENTIST"],sotto:"IL N\xB01 PER LA TUA PREPARAZIONE ATLETICA",corto:["DAVIDE PALMIERI","SPORT SCIENTIST"],fondo:"#0a2342",testo:"#ffffff",forte:"#ffd21a",segno:"battito"},{righe:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],sotto:"DAVIDE PALMIERI, SPORT SCIENTIST",corto:["IL N\xB01 PER LA TUA","PREPARAZIONE ATLETICA"],fondo:"#d6322b",testo:"#ffffff",forte:"#ffffff",segno:"battito"},{righe:["AUTORIMESSA","DUE TORRI"],sotto:"PORTA NUOVA",corto:["AUTORIMESSA DUE TORRI","PORTA NUOVA"],fondo:"#ffcc00",testo:"#17181b",forte:"#17181b",segno:"P"},{righe:["AUTORIMESSA","MONTEVIDEO"],sotto:"",corto:["AUTORIMESSA","MONTEVIDEO"],fondo:"#0b57a4",testo:"#ffffff",forte:"#ffffff",segno:"P"}];function vi(n,t,e,i,s,r,a,o=1.15){n.font=Te(700,r),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle";let c=Math.min(o,s/n.measureText(t).width);n.save(),n.translate(e,i+r*.05),n.scale(c,1),n.fillText(t,0,0),n.restore()}function Bo(n,t,e,i,s){let r=t.fondo==="#0b57a4";n.fillStyle=r?"#fff":"#0b57a4",n.beginPath(),n.roundRect(e,i,s,s,s*.14),n.fill(),vi(n,"P",e+s/2,i+s/2,s,s*.92,r?"#0b57a4":"#fff")}function kf(n,t,e,i,s,r){n.strokeStyle=r,n.lineWidth=Math.max(2,s*.1),n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(t,e);for(let[a,o]of[[.34,0],[.4,-.22],[.46,0],[.5,.24],[.55,-1],[.6,.52],[.65,0],[.74,-.26],[.82,0],[1,0]])n.lineTo(t+i*a,e+s*.6*o);n.stroke()}function ws(n,t,e,i,s,r){let a=m_[(t%4+4)%4],o=a.segno==="P",c=s/r;if(n.save(),n.beginPath(),n.rect(e,i,s,r),n.clip(),n.fillStyle=a.fondo,n.fillRect(e,i,s,r),c>4){let l=o?r*.74:0,h=r*.13;o&&(Bo(n,a,e+h*2,i+h,l),Bo(n,a,e+s-h*2-l,i+h,l));let u=l+h*4,f=s-2*u,d=a.corto.join(" ");t%4===0?(vi(n,a.corto[0],e+s*.27,i+r/2,s*.47,r*.86,a.testo),vi(n,a.corto[1],e+s*.76,i+r/2,s*.42,r*.86,a.forte)):vi(n,d,e+s/2,i+r/2,f,r*.86,a.testo)}else if(c<1)o?(Bo(n,a,e+s*.29,i+r*.09,s*.42),vi(n,a.righe[0],e+s/2,i+r*.5,s*.88,r*.155,a.testo,1),vi(n,a.righe[1],e+s/2,i+r*.65,s*.88,r*.17,a.testo,1),n.fillStyle=a.testo,n.fillRect(e,i+r*.8,s,r*.2),vi(n,a.sotto||"P",e+s/2,i+r*.9,s*.84,r*.13,a.fondo,1)):(kf(n,e+s*.08,i+r*.22,s*.84,r*.17,a.forte),(t%4?["IL N\xB01","PER LA TUA","PREPARAZIONE","ATLETICA"]:["DAVIDE","PALMIERI","SPORT","SCIENTIST"]).forEach((h,u)=>vi(n,h,e+s/2,i+r*(.42+u*.125),s*.86,r*.135,u>1?a.forte:a.testo,1)),n.fillStyle=a.testo,n.fillRect(e,i+r*.875,s,r*.125),vi(n,a.sotto,e+s/2,i+r*.9375,s*.92,r*.07,a.fondo,1));else{let l=a.sotto?r*.23:0,h=r-l,u=o?Math.min(h*.7,s*.27):0,f=o?e+s*.05+u:e,d=e+s-f;o?Bo(n,a,e+s*.045,i+(h-u)/2,u):(n.globalAlpha=.3,kf(n,e,i+h*.6,s,h*.72,a.forte),n.globalAlpha=1),vi(n,a.righe[0],f+d/2,i+h*.29,d*.9,h*.44,a.testo),vi(n,a.righe[1],f+d/2,i+h*.72,d*.9,h*.44,a.forte),l&&(n.fillStyle=a.testo,n.fillRect(e,i+h,s,l),vi(n,a.sotto,e+s/2,i+h+l/2,s*.93,l*.78,a.fondo==="#ffcc00"?"#ffcc00":a.fondo))}n.restore()}var Vf={poster:n=>[n%2*512,Math.floor(n/2)*256,512,256],manifesto:n=>[n*256,512,256,384],transenna:n=>[n*256,900,256,100]},Hf=n=>{for(let t of Object.values(Vf))for(let e=0;e<4;e++)ws(n,e,...t(e))},Rs=(n,t)=>{let[e,i,s,r]=Vf[n]((t%4+4)%4),a=1.5;return[(e+a)/1024,1-(i+r-a)/1024,(e+s-a)/1024,1-(i+a)/1024]};var yi=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},Sr=n=>{let t=(n||"").trim().toUpperCase().replace(/\s+/g," ");return t.length>12?t.split(" ")[0].slice(0,14):t};function Kf(n){let t=Math.max(1,Math.round(4/n.ds)),e=[],i=[],s=n.length,r=n.closed&&s<2500,a=u=>Math.max(0,Math.min(n.n-1,Math.round(u/n.ds))),o=u=>n.G[a(u)]>.035;if(n.circuito){for(let u=60,f=0;u<s-60;u+=270){let d=a(u);n.F[d]&Fs||i.push({s:u,v:f++})}return{cart:e,scritte:i}}if(r){for(let u of[.1,.36,.62,.87])i.push({s:s*u,v:i.length});return{cart:e,scritte:i}}for(let u=45,f=0;u<s-60;f++){let d=a(u);!(n.F[d]&Fs)&&n.T[d]!==ch.sterrato&&i.push({s:u,v:f}),u+=n.F[d]&Us?130:(o(u)?190:330)+yi(f)*90}for(let u=115,f=0;u<s-70;f++){let d=Math.round(a(u)/t);d+=((4-d)%8+8)%8,d%24===12&&(d+=8),d*=t;let p=d*n.ds,_=p%1e3;d<n.n-8*t&&_>26&&_<974&&!(n.F[d]&(Fs|Us))&&e.push({i:d,s:p,v:e.length,lato:yi(f+50)<.68?1:-1}),u=p+(o(p)?210:340)+yi(f+9)*110}let c=u=>{let f=u*n.ds%1e3;return u>0&&u<n.n-8*t&&f>26&&f<974&&!(n.F[u]&(Fs|Us))},l=e.slice(),h=0;for(let u=0;u+1<l.length;u++){let f=l[u].i,d=l[u+1].i;if((d-f)*n.ds<120)continue;let p=Math.round((f+d)/2/t);p+=((4-p)%8+8)%8,p%24===12&&(p+=8),p*=t,c(p)&&(e.push({i:p,s:p*n.ds,v:1e3+h,pub:h%4,lato:yi(h+90)<.6?1:-1}),h++)}return{cart:e,scritte:i}}var zo="#0b57a4",Gf="#f7c600",ko="#c8102e",Sn="#1b1d1f",Wf="#f3efe4";function Ze(n,t,e,i,s,r,a,o=1.25){n.font=Te(700,r),n.fillStyle=a,n.textAlign="center",n.textBaseline="middle";let c=Math.min(o,s/n.measureText(t).width);n.save(),n.translate(e,i),n.scale(c,1),n.fillText(t,0,0),n.restore()}function rn(n,t,e,i,s,r,a,o=1){n.font=Te(700,r),n.textAlign="left",n.textBaseline="middle";let c=[...t],l=c.map(d=>n.measureText(d).width),h=l.reduce((d,p)=>d+p,0),u=Math.min(1.35,s/h),f=-h/2;n.save(),n.translate(e,i),n.scale(u,1),n.fillStyle=n.strokeStyle=a,n.lineJoin="round",c.forEach((d,p)=>{let _=yi(p*3+o*17),g=yi(p*5+o*31);n.save(),n.translate(f+l[p]/2,(_-.5)*r*.07),n.rotate((g-.5)*.1),n.lineWidth=r*(.02+.035*_),n.globalAlpha=.9+.1*g,n.fillText(d,-l[p]/2,0),n.strokeText(d,-l[p]/2,0),n.restore(),f+=l[p]}),n.restore()}var Uc=(n,t,e,i)=>{n.beginPath(),n.moveTo(t,e+i),n.bezierCurveTo(t-i*1.7,e-i*.15,t-i*.9,e-i*1.25,t,e-i*.35),n.bezierCurveTo(t+i*.9,e-i*1.25,t+i*1.7,e-i*.15,t,e+i),n.fill()},Xf=(n,t,e,i,s)=>{for(let r=0;r<9;r++){let a=t+i*(r+.5)/9,o=n.createLinearGradient(a-i/18,0,a+i/18,0);o.addColorStop(0,"rgba(60,54,44,0)"),o.addColorStop(.5,`rgba(60,54,44,${.06+.07*yi(r)})`),o.addColorStop(1,"rgba(60,54,44,0)"),n.fillStyle=o,n.fillRect(a-i/18,e,i/9,s)}},ai=1024,jf={c0:[0,0,512,216],c1:[512,0,512,216],c2:[0,216,512,216],c3:[512,216,512,216],l0:[0,432,512,158],l1:[512,432,512,158],arco:[0,590,1024,140],m0:[0,730,256,168],m1:[256,730,256,168],m2:[512,730,256,168],m3:[768,730,256,168],b0:[0,898,512,126],b1:[512,898,512,126]},Gn=n=>{let[t,e,i,s]=jf[n],r=1.5;return[(t+r)/ai,1-(e+s-r)/ai,(t+i-r)/ai,1-(e+r)/ai]};function g_(n){return Ye(ai,ai,t=>{let e=(a,o)=>{let[c,l,h,u]=jf[a];t.save(),t.beginPath(),t.rect(c,l,h,u),t.clip(),t.translate(c,l),o(h,u),t.restore()},i=(a,o,c)=>{t.fillStyle=a,t.fillRect(0,0,o,c)};e("c0",(a,o)=>{i(zo,a,o),t.strokeStyle="#fff",t.lineWidth=8,t.beginPath(),t.roundRect(13,13,a-26,o-26,18),t.stroke(),n?(Ze(t,"FORZA",a/2,58,a-90,62,"#fff"),Ze(t,n+"!",a/2,139,a-66,132,"#fff",1.5)):Ze(t,"FORZA!",a/2,o/2+6,a-80,170,"#fff",1.5)}),e("c1",(a,o)=>{i(Gf,a,o),t.fillStyle=Sn;for(let c of[0,a-58]){t.save(),t.beginPath(),t.rect(c,0,58,o),t.clip();for(let l=-80;l<o+60;l+=54)t.beginPath(),t.moveTo(c,l+58),t.lineTo(c+58,l),t.lineTo(c+58,l+27),t.lineTo(c,l+85),t.fill();t.restore()}n?(Ze(t,"VAI",a/2,60,330,76,Sn),Ze(t,n,a/2,145,a-142,128,Sn,1.5)):Ze(t,"VAI COS\xCC",a/2,o/2+6,a-150,170,Sn,1.5)}),e("c2",(a,o)=>{i("#fbfaf6",a,o),["#0a8a4e","#fbfaf6",ko].forEach((c,l)=>{t.fillStyle=c,t.fillRect(l*a/3,o-30,a/3+1,30)}),t.fillStyle="rgba(0,0,0,.12)",t.fillRect(0,o-32,a,2),n?(Ze(t,`DAI ${n}`,a/2,62,a-44,104,ko,1.4),Ze(t,"DAI DAI DAI!",a/2,142,a-60,78,Sn,1.3)):Ze(t,"DAI DAI DAI!",a/2,o/2-8,a-60,150,ko,1.5)}),e("c3",(a,o)=>{i("#e6408f",a,o),t.fillStyle="rgba(255,255,255,.16)";for(let c=0;c<12;c++){t.beginPath(),t.moveTo(a/2,o*1.2);let l=Math.PI*(1+c/12),h=l+Math.PI/24;t.lineTo(a/2+Math.cos(l)*600,o*1.2+Math.sin(l)*600),t.lineTo(a/2+Math.cos(h)*600,o*1.2+Math.sin(h)*600),t.fill()}n?(Ze(t,"GRANDE",a/2,58,a-110,72,"#fff"),Ze(t,n,a/2,143,a-56,134,"#fff",1.5)):Ze(t,"SPINGI!",a/2,o/2+6,a-80,170,"#fff",1.5)}),e("l0",(a,o)=>{i(Wf,a,o),Xf(t,0,0,a,o),n?(rn(t,n,a/2,50,a-40,92,"#14509a",2),rn(t,"NON MOLLARE",a/2,120,a-60,62,"#14509a",5)):rn(t,"NON MOLLARE",a/2,o/2+4,a-40,112,"#14509a",2)}),e("l1",(a,o)=>{i(Wf,a,o),Xf(t,0,0,a,o),n?(rn(t,"TUTTI CON",a/2-30,42,a-190,60,Sn,7),rn(t,n,a/2,110,a-40,92,"#b3122a",9),t.fillStyle="#b3122a",Uc(t,a-62,42,24)):rn(t,"SEI TUTTI NOI",a/2,o/2+4,a-40,108,"#b3122a",9)}),e("arco",(a,o)=>{i("#fbfaf6",a,o),t.fillStyle=zo,t.fillRect(0,0,a,11),t.fillRect(0,o-11,a,11),Ze(t,n?`${n}, SEI TUTTI NOI!`:"NON SI MOLLA!",a/2,o/2+5,a-60,112,zo,1.4)});let s=n?[["W",n],[n,null],["SPINGI",n],["DAI",n]]:[["DAI","DAI"],["VAI",null],["SPINGI",null],["FORZA",null]],r=[["#ffffff",ko],["#ffd6e6","#b3122a"],["#ffe14a",Sn],["#d9f1ff","#14509a"]];s.forEach(([a,o],c)=>e("m"+c,(l,h)=>{i(r[c][0],l,h);let u=r[c][1];o?(rn(t,a,l/2,48,l-60,72,u,c+3),rn(t,o,l/2,118,l-26,84,u,c+13)):(rn(t,a,l/2,56,l-26,88,u,c+3),t.fillStyle=u,Uc(t,l/2,126,26))})),[[zo,"#fff"],[Gf,Sn]].forEach(([a,o],c)=>e("b"+c,(l,h)=>{i(a,l,h),t.fillStyle="rgba(255,255,255,.22)",t.fillRect(0,0,40,h),Ze(t,n||(c?"VAI!":"FORZA"),l/2+16,h/2+5,l-96,116,o,1.5)}))},4)}var x_=["","FORZA","VAI","DAI","SU","GRANDE","SPINGI","NON","MOLLARE","\u2665","^","W","ORA","TUTTI","CON","!!!"],__=[[1,0],[2,0],[0,9],[3,3,0],[5,0],[0,7,8],[6,0],[11,0],[13,14,0],[10,0,10],[4,4,0],[12,0,15]],v_=[[1],[2,2,2],[3,3],[7,8],[4,4,4],[10,9],[6],[2,10]],Nc=[[.95,.95,.93],[.95,.95,.93],[.98,.82,.16],[.95,.95,.93],[.98,.56,.72]];function y_(n){return Ye(ai,ai,t=>{let e=ai/4;t.fillStyle=t.strokeStyle="#fff",t.lineJoin="round",x_.forEach((i,s)=>{let r=s?i:n;if(!r)return;let a=s%4*e,o=Math.floor(s/4)*e;if(t.save(),t.beginPath(),t.rect(a+2,o+2,e-4,e-4),t.clip(),t.translate(a+e/2,o+e/2),r==="\u2665")Uc(t,0,4,84);else if(r==="^"){t.lineWidth=30;for(let c of[-70,0,70])t.beginPath(),t.moveTo(-84,c+34),t.lineTo(0,c-26),t.lineTo(84,c+34),t.stroke()}else t.font=Te(700,262),t.textAlign="center",t.textBaseline="middle",t.scale(Math.min(1.5,(e-14)/t.measureText(r).width),1.06),t.fillText(r,0,14);t.restore()}),t.globalCompositeOperation="destination-out";for(let i=0;i<9e3;i++)t.globalAlpha=Math.random()*.5,t.fillRect(Math.random()*ai,Math.random()*ai,1+Math.random()*3,1+Math.random()*7)},8)}var oi=[1,1,1],Cs=[.6,.62,.64],M_=[.62,.5,.36],S_=(n,t,e,i,s,r,a,o=1)=>{n.quad([t,e,r],[i,e,r],[i,s,r],[t,s,r],[0,0,1],oi,o,a),n.quad([i,e,r-.03],[t,e,r-.03],[t,s,r-.03],[i,s,r-.03],[0,0,-1],oi,o,a)};function Qf(n,t,e,i,s,r,a,o,c=9){for(let l=0;l<c;l++){let h=l/c,u=(l+1)/c,f=_=>t+(i-t)*_,d=_=>a[0]+(a[2]-a[0])*_,p=6+o;n.quad([f(h),e,r],[f(u),e,r],[f(u),s,r],[f(h),s,r],[0,0,1],oi,p,[d(h),a[1],d(u),a[3]]),n.quad([f(u),e,r-.02],[f(h),e,r-.02],[f(h),s,r-.02],[f(u),s,r-.02],[0,0,-1],oi,p,[d(1-u),a[1],d(1-h),a[3]])}}var Go=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255),qf=["#f1c8a4","#d9a07a","#c08a63","#8a5638","#e8bd9a"].map(Go),Yf=["#c8102e","#f7c600","#0b57a4","#ffffff","#1f8a5b","#e6408f","#2b2d31","#f08a24","#8fc7ea"].map(Go),Zf=["#2c3a55","#1f2226","#8a7a62","#4a5563","#5b2f3a"].map(Go),$f=["#2b211b","#4a3526","#8b6a3f","#1d1a18","#a8a39c","#6b3a22"].map(Go);function Vo(n,t,e,i,s,r,a=1){let o=s==="lato"?0:2+Math.min(.98,r),c=m=>yi(i*13+m),l=qf[Math.floor(c(1)*qf.length)],h=Yf[(i*4+Math.floor(c(2)*3))%Yf.length],u=Zf[(i*2+Math.floor(c(3)*2))%Zf.length],f=$f[Math.floor(c(4)*$f.length)],d=.94+.12*c(5),p=.92+.2*c(6),_=(m,S,T)=>[t+m*p,S*d,e+T],g=(m,S,T)=>n.tubo(m,S,T,o);for(let m of[-1,1])g([{p:_(m*.1,.1,0),a:.052},{p:_(m*.095,.48,.02),a:.062},{p:_(m*.085,.9,0),a:.088}],u,6),g([{p:_(m*.1,.05,-.08),a:.045},{p:_(m*.105,.045,.06),a:.05},{p:_(m*.11,.03,.17),a:.03}],[.9,.9,.88],5);g([{p:_(0,.84,0),a:.175,b:.12},{p:_(0,1.02,0),a:.165,b:.115},{p:_(0,1.24,0),a:.2,b:.125},{p:_(0,1.4,0),a:.205,b:.105},{p:_(0,1.47,0),a:.1,b:.075}],h,8),g([{p:_(0,1.44,0),a:.052},{p:_(0,1.56,.01),a:.05}],l,6),n.palla(_(0,1.645,.015),[.088,.115,.1],l,o),n.palla(_(0,1.668,-.008),[.099,.115,.108],f,o,8,3,Math.PI*.52);for(let m of[-1,1]){let[S,T]=s==="su"?[[m*.33,1.58,.03],[m*(.27+.12*c(7)),1.86,.07]]:s==="cartello"?[[m*.31,1.5,.1],[m*.3,1.8,.13]]:s==="mani"?[[m*.27,1.22,.14],[m*.045,1.38,.3]]:m===a?[[m*.31,1.4,.1],[m*.37,1.64,.12]]:[[m*.25,1.17,.05],[m*.19,1.02,.18]];g([{p:_(m*.185,1.39,0),a:.058},{p:_(...S),a:.045}],h,6),g([{p:_(...S),a:.042},{p:_(...T),a:.033}],l,5),n.palla(_(T[0],T[1]+.035,T[2]),[.042,.05,.036],l,o,5,4)}}var Dc=(n,t,e,i=-.1,s=.035,r=Cs)=>n.box(t-s,-.5,i-s,t+s,e,i+s,r),b_={cartellone(n,t,e){let i=Math.min(t*.05,t*3.25),s=i+3.2;Dc(n,i+.35,2.05),Dc(n,s-.35,2.05),n.box(i-.04,.7,-.055,s+.04,2.13,-.012,Cs),n.quad([i,.74,.005],[s,.74,.005],[s,2.09,.005],[i,2.09,.005],[0,0,1],oi,1,Gn("c"+e%4)),n.quad([s,.74,-.15],[i,.74,-.15],[i,2.09,-.15],[s,2.09,-.15],[0,0,-1],oi,1,Gn("c"+(e+1)%4))},lenzuolo(n,t,e){let i=t*1.65;Vo(n,i-1.6,-.06,e*7+1,"lato",0,1),Vo(n,i+1.6,-.06,e*7+2,"lato",0,-1),Qf(n,i-1.36,.86,i+1.36,1.72,.05,Gn("l"+e%2),.45),e%3&&Vo(n,i+.2,-.75,e*7+3,"su",yi(e))},tifosi(n,t,e){let i=3+e%2;for(let s=0;s<i;s++){let r=t*(.45+s*.78),a=(yi(e*5+s)-.5)*.7,o=yi(e*3+s),c=s===1||s===3&&e%3===0;if(Vo(n,r,a,e*11+s,c?"cartello":yi(e+s*7)<.55?"su":"mani",o),c){let h=a+.16,u=Gn("m"+(e+s)%4),f=4+Math.min(.98,o);n.quad([r-.46,1.74,h],[r+.46,1.74,h],[r+.46,1.74+.6,h],[r-.46,1.74+.6,h],[0,0,1],oi,f,u),n.quad([r+.46,1.74,h-.012],[r-.46,1.74,h-.012],[r-.46,1.74+.6,h-.012],[r+.46,1.74+.6,h-.012],[0,0,-1],M_,2+Math.min(.98,o))}}},bandiere(n,t,e){for(let i=0;i<2;i++){let s=t*(.7+i*1.7),r=Gn("b"+(e+i)%2);Dc(n,s-.36,3.5,0,.018,[.2,.21,.22]);let o=7,c=l=>.72*(l>.82?Math.sqrt(Math.max(0,1-((l-.82)/.18)**2))*.8+.2:1);for(let l=0;l<o;l++){let h=l/o,u=(l+1)/o,f=_=>.62+2.86*_,d=_=>r[0]+(r[2]-r[0])*_,p=_=>s-.34+c(_);for(let _ of[1,-1]){let g=[[s-.34,f(h),_*.006],[p(h),f(h),_*.006],[p(u),f(u),_*.006],[s-.34,f(u),_*.006]],m=_>0?g:[g[1],g[0],g[3],g[2]],S=n.p.length/3;n.quad(...m,[0,0,_],oi,6.4);let T=(x,M)=>r[3]-(r[3]-r[1])*(_>0?x:1-x),E=c(h)/.72,R=c(u)/.72,b=_>0?[[d(h),T(0)],[d(h),T(E)],[d(u),T(R)],[d(u),T(0)]]:[[d(h),T(E)],[d(h),T(0)],[d(u),T(0)],[d(u),T(R)]];n.u.splice(S*2,8,...b.flat())}}}}},Jf=["cartellone","tifosi","bandiere","cartellone","lenzuolo"];function td(n,t,e,i,s,r=a=>Gn("c"+(e+a+4)%4)){for(let a=-1;a<=1;a++){let o=a*2.36,c=o-1.14,l=o+1.14,h=r(a);n.box(c,1.02,-.02,l,1.07,.02,Cs);for(let u of[c,l-.04])n.box(u,0,-.02,u+.04,1.04,.02,Cs),n.box(u,0,-.27,u+.04,.035,.27,Cs);S_(n,c+.05,.14,l-.05,1,.035,h),n.quad([l-.05,.14,-.035],[c+.05,.14,-.035],[c+.05,1,-.035],[l-.05,1,-.035],[0,0,-1],oi,1,h)}}var Fc=[.4,.43,.46],E_=[.52,.55,.58];function ed(n,t,e,i,s,r){n.quad([t,e,0],[i,e,0],[i,s,0],[t,s,0],[0,0,1],oi,1,r);let a=.07;n.box(t-a,e-a,-.12,i+a,s+a,-.015,E_)}function T_(n,t,e){let i=t*3.1,s=[.36,.39,.42];ed(n,i-3,2.1,i+3,5.1,Rs("poster",e));for(let r of[-1.9,1.9])n.box(i+r-.11,-.8,-.34,i+r+.11,5,-.12,s);for(let r of[-2,0,2])n.box(i+r-.02,5.17,-.1,i+r+.02,5.3,.62,s),n.box(i+r-.16,5.22,.5,i+r+.16,5.31,.7,[.9,.9,.86])}function A_(n,t,e){let i=t*1.7;ed(n,i-1.6,.8,i+1.6,2.4,Rs("poster",e));for(let s of[-1.1,1.1])n.box(i+s-.04,-.5,-.2,i+s+.04,2.35,-.12,Fc)}function w_(n,t,e){let i=t*.75,s=Rs("manifesto",e),r=Rs("manifesto",e+1);n.box(i-.68,.42,-.1,i+.68,2.52,.1,Fc),n.box(i-.45,-.4,-.08,i+.45,.42,.08,Fc),n.quad([i-.6,.56,.105],[i+.6,.56,.105],[i+.6,2.36,.105],[i-.6,2.36,.105],[0,0,1],oi,1,s),n.quad([i+.6,.56,-.105],[i-.6,.56,-.105],[i-.6,2.36,-.105],[i+.6,2.36,-.105],[0,0,-1],oi,1,r)}function R_(n,t){td(n,0,0,0,0,e=>Rs("transenna",t+e+4))}var Zi=null;function id(n,t){let e=Sr(t);if(Zi?.N===e)return Zi;Zi?.tc.dispose(),Zi?.tv.dispose(),Zi={N:e,tc:g_(e),tv:y_(e),tp:Zi?.tp||Ye(ai,ai,Hf,8)};for(let i of[Zi.tc,Zi.tv,Zi.tp])n.renderer.initTexture(i);return Zi}var Ho=class{constructor(t,e,i){this.w=t,this.route=e,this.piano=t.piano,this.vivi=new Map,this.qui=null;let{N:s,tc:r,tv:a,tp:o}=id(t,i);this.N=s;let c=()=>{let f=new Ae;return f.quad([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,1,0],oi,1),f},l=c().mesh(t.light,r,{lit:.74}),h=c().mesh(t.light,a,{alpha:!0,decal:!0,side:me});this.mc=l.material,this.mv=h.material;let u=c().mesh(t.light,o,{lit:.72});this.mp=u.material;for(let f of[l,h,u])f.geometry.dispose();this.mv.uniforms.uA.value=1}aggiorna(t,e){let i=Math.floor(t/25)*e,s=this.w.posti.size;if(i===this.qui&&s===this.visti&&this.w.epoch===this.ep)return;this.qui=i,this.visti=s,this.ep=this.w.epoch;let r=this.route.length,a=o=>this.route.closed?Math.min(Math.abs(o),r-Math.abs(o)):Math.abs(o);this.cura("s",this.piano.scritte,130,170,t,e,a,o=>this.scritta(o,e)),this.cura("c",this.piano.cart,330,380,t,e,a,o=>{let c=this.w.posti.get(o.v);return c?this.cartello(o,c,e):null})}cura(t,e,i,s,r,a,o,c){for(let l of e){let h=t+l.v,u=this.vivi.get(h),f=o(l.s-r);if(u&&(f>s||u.dir!==a)&&this.togli(h,u),f<i&&!this.vivi.has(h)){let d=c(l);d&&(d.dir=a,this.w.scene.add(d),d.updateMatrixWorld(!0),d.matrixAutoUpdate=!1,this.vivi.set(h,d))}}}togli(t,e){this.w.scene.remove(e),e.geometry.dispose(),this.vivi.delete(t)}scritta({s:t,v:e},i){let s=this.N?__:v_,r=s[e%s.length],a=r.length*4,o=3.3*r.length,c=ne(this.route,t).width||6,l=c>5?Math.min(3.1,c*.44):Math.min(3.1,c*.8),h=c>5?1.35:0,u=[],f=new Ae,d=this.route,p=d.length;for(let S=0;S<=a;S++){let T=t+i*o*S/a;T=d.closed?(T%p+p)%p:Math.max(0,Math.min(p,T));let E=ne(d,T),R=E.tx*i,b=E.tz*i;for(let x of[-l/2,l/2])u.push([E.x-b*(h+x),E.y+.012+(E.flags&Us?.04:0),E.z+R*(h+x)])}let _=u[0],g=Nc[e%Nc.length];for(let S=0;S<a;S++){let T=r[S>>2],E=T%4/4,R=1-(Math.floor(T/4)+1)/4,b=S%4/4,x=[E,R+b/4,E+.25,R+(b+.25)/4],M=[u[S*2],u[S*2+1],u[S*2+3],u[S*2+2]].map(I=>[I[0]-_[0],I[1]-_[1],I[2]-_[2]]);f.quad(...M,[0,1,0],T===9?[.86,.16,.24]:T===0||r.length<3?g:Nc[0],1,x)}let m=f.mesh(this.w.light,null,{mat:this.mv,decal:!0});return m.position.set(..._),m}cartello({i:t,s:e,v:i,pub:s},[r,a,o],c){let l=ne(this.route,e),h=new Ae,u=c*r,f=(l.width||6)/2;if(c<0&&(l.tx=-l.tx,l.tz=-l.tz),s!==void 0){let p=Ni((a===1?R_(h,s):a===3?T_(h,u,s):a===4?w_(h,u,s):A_(h,u,s),h.mesh(this.w.light,null,{mat:this.mp})),l,u*(f+(a===1?.55:a===3?1.5:.75)),o-l.y);return p.rotation.y-=u*(a===1?Math.PI/2:.2),p}if(a===2){let p=f+.95;for(let _ of[-1,1])h.box(_*p-.05,-.8,-.05,_*p+.05,5.95,.05,Cs);return Qf(h,-p+.05,4.75,p-.05,5.85,.06,Gn("arco"),.35,14),Ni(h.mesh(this.w.light,null,{mat:this.mc}),l,0,0)}if(a===1){td(h,u,i);let p=Ni(h.mesh(this.w.light,null,{mat:this.mc}),l,u*(f+.55),o-l.y);return p.rotation.y-=u*Math.PI/2,p}b_[Jf[i%Jf.length]](h,u,i);let d=Ni(h.mesh(this.w.light,null,{mat:this.mc}),l,u*(f+.75),o-l.y);return d.rotation.y-=u*.2,d}dispose(){for(let[t,e]of[...this.vivi])this.togli(t,e);this.mc.dispose(),this.mv.dispose(),this.mp.dispose()}};Gt.enabled=!1;var Is=n=>new H(...Hn(n)),Oc=(n,t)=>Is(n).multiplyScalar(t),nd="palmride.nitida.",sd="palmride.ritmo";for(let n of[30,60,90,120,144])try{localStorage.removeItem("palmride.nitidezza."+n)}catch{}var rd=n=>{try{return localStorage.getItem(n)}catch{return null}},ad=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Bc=(n,t=1)=>(n.format=ni,n.wrapS=n.wrapT=hs,n.magFilter=Ie,n.minFilter=Gi,n.generateMipmaps=!0,n.anisotropy=t,n),C_=(n,t)=>n.groupOrder-t.groupOrder||n.renderOrder-t.renderOrder||n.z-t.z||n.id-t.id,od=n=>new Promise(t=>setTimeout(t,n)),zc=class{constructor(t,e,{quality:i="auto",rate:s="auto",hz:r=60}={}){this.call=e,this.canvas=t;let a=this.renderer=new Ro({canvas:t,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});a.outputColorSpace=Ln,a.autoClear=!1,a.info.autoReset=!1,a.shadowMap.enabled=!1,a.setOpaqueSort(C_),a.debug.checkShaderErrors=!1,this.scene=new dn,this.scene.matrixWorldAutoUpdate=!0,this.camera=new De(56,1.6,.3,46e3),this.noise=Bc(new gs(null,256,256)),this.fac=Bc(new Nn(null,256,256,1),4),this.trame=e("trame").then(f=>{if(f.error)throw new Error(f.error);this.noise.image={data:f.noise,width:256,height:256},this.fac.image={data:f.fac,width:256,height:256,depth:f.strati},this.noise.needsUpdate=this.fac.needsUpdate=!0,Df(f.corpi)});let o=f=>({value:f}),c=()=>new H;this.light={uSun:o(c()),uSunCol:o(c()),uSky:o(c()),uGnd:o(c()),uFog:o(c()),uFogSun:o(c()),uFogK:o(new Dt)},this.shadowK=o(.4),this.night=o(0),this.shared={light:this.light,shadowK:this.shadowK};let l=(f,d,p,_={})=>new ye({glslVersion:ri,vertexShader:f,fragmentShader:d,uniforms:{...this.light,...p},..._});this.matObj=l(mf,gf,{uFac:o(this.fac),uNight:this.night}),this.festa=o(new H(0,0,.03)),this.tempo=As,this.gente=Bc(new Pe,2),this.gente.flipY=!1,this.gente.premultiplyAlpha=!0,this.gente.wrapT=mi,this.matFolla=l(xf,_f,{uMap:o(this.gente),uTempo:As,uFesta:this.festa}),this.matFar=l(Mf,Sf,{uNoise:o(this.noise),uOff:o(new Dt)}),this.sky=new ue(I_(),new ye({glslVersion:ri,vertexShader:bf,fragmentShader:Ef,uniforms:{uSun:this.light.uSun,uFog:this.light.uFog,uFogSun:this.light.uFogSun,uTop:o(c()),uHor:o(c()),uDisc:o(c()),uNoise:o(this.noise),uT:o(0),uCloud:o(0)},side:Ue,depthWrite:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.scene.add(this.sky),this.mk=l,this.U=o,this.cells=new Map,this.pending=new Map,this.ready=[],this.fresh=[],this.far=null,this.farAt=null,this.epoch=0,this.liberi={suolo:[],strada:[],tele:new Map},this.volo=0,this.names=[],this.posti=new Map,this.piano={cart:[],scritte:[]},this.stats={fps:60,calls:0,tris:0,chunkMs:[]},this.lavoro=0,this.turno=0;let h=a.getContext(),u=h.getExtension("WEBGL_debug_renderer_info");this.tier=ih(u?h.getParameter(u.UNMASKED_RENDERER_WEBGL):""),this.rhythm=new nh,this.rhythm.hz=r,this.regia=new sh,this.rate=s,this.acceso=!1,this.setLight("mattina"),this.setQuality(i)}setLight(t){let e=Ko[t]||Ko.mattina,i=rh(t),s=this.light;this.lightName=t,this.sunV=i,s.uSun.value.set(i.x,i.y,i.z),s.uSunCol.value.copy(Oc(...e.sun)),s.uSky.value.copy(Oc(...e.sky)),s.uGnd.value.copy(Oc(...e.gnd)),s.uFog.value.copy(Is(e.fog)),s.uFogSun.value.copy(Is(e.fogSun)),s.uFogK.value.set(...e.haze);let r=this.sky.material.uniforms;r.uTop.value.copy(Is(e.top)),r.uHor.value.copy(Is(e.hor)),r.uDisc.value.copy(Is(e.disc)),r.uCloud.value=e.cloud,this.shadowK.value=e.shadow,this.night.value=e.night}setQuality(t){this.quality=t,[this.radius,this.detail,this.maxScale,this.minScale]=t==="fluida"?[560,1,.8,.55]:t==="bella"?[980,3,1.5,.9]:this.tier===0?[600,1,1.1,.55]:[760,2,1.15,.6],this.setRate(this.rate)}setRate(t){this.rate=t||"auto";let e=this.rhythm.hz,[i,s]=(rd(sd)||"").split("@"),r=this.rate==="auto"&&Date.now()-s<(+i>30?30:7)*864e5?+i:0;this.regia.avvia({rate:this.rate,tier:this.tier,hz:e,min:this.minScale,max:Math.min(this.maxScale,devicePixelRatio||1),memo:r,tentativi:r===30?0:2,fissa:this.quality==="bella"}),this.rhythm.set(this.regia.goal);let a=+rd(nd+this.regia.goal);this.quality==="bella"?this.regia.scale=this.regia.max:this.regia.scale=Math.max(this.minScale,Math.min(this.regia.max,a||(this.tier===0?.85:9))),this.scale=this.regia.scale,this.resize()}accendi(t){this.acceso=t,this.resize()}resize(){if(!this.acceso){this.canvas.width!==8&&this.renderer.setDrawingBufferSize(8,8,1);return}let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight;if(!t||!e)return;let i=this.renderer,s=this.canvas;(s.width!==Math.floor(t*this.scale)||s.height!==Math.floor(e*this.scale)||i.getPixelRatio()!==this.scale)&&i.setDrawingBufferSize(t,e,this.scale),this.camera.aspect=t/e,this.camera.fov=t>e?54:70,this.camera.updateProjectionMatrix()}async start(t){let e=t.circuito?"misto":t.zone.length?"stadi":null;e&&this.tifosi!==e&&(this.tifosi=e,this.tribune=this.call("folla",{tipo:e}).then(h=>{this.gente.image=h.bitmap,this.gente.needsUpdate=!0})),await this.trame,await this.tribune;let i=[this.lightName,this.detail,t.zone.map(h=>h.y)].join();if(this.route===t&&this.quote===t.H&&this.firma===i)return this.avvio;this.clear(),this.route=t,this.piano=Kf(t),this.quote=t.H,this.firma=i;let s=++this.epoch,r=t.frame,a=this.sunV,o=h=>Float64Array.from(h),c={n:t.n,ds:t.ds,known:t.known,X:o(t.X),Z:o(t.Z),H:o(t.H),G:Float32Array.from(t.G),W:Float32Array.from(t.W),T:Uint8Array.from(t.T),F:Uint8Array.from(t.F)},l=2*Math.PI*6378137/2**17;return this.C=l*r.k,this.cx0=(r.mx0+Math.PI*6378137)/l,this.cy0=(Math.PI*6378137-r.my0)/l,this.avvio=this.call("world",{epoch:s,lon0:r.lon0,lat0:r.lat0,route:c,sun:{dx:-a.x/Math.hypot(a.x,a.z),dz:-a.z/Math.hypot(a.x,a.z),cot:a.cot,shadow:this.shadowK.value},detail:this.detail,quote:Object.fromEntries(t.zone.map(h=>[h.key,h.y])),tifo:this.piano.cart})}async anticipa(t,e,i,s){let r=++this.turno,a=async()=>{for(;r===this.turno&&!s();)await od(400);return r!==this.turno};if(await this.trame,this.provini||(this.provini=i(this),await this.renderer.compileAsync(this.provini,this.camera)),await a())return!1;this.setLight(e),await this.start(t);let o=ne(t,0);this.camera.position.set(o.x-o.tx*5,o.y+2,o.z-o.tz*5),this.camera.lookAt(o.x+o.tx*9,o.y+1,o.z+o.tz*9);let c=!1;for(let l=0;l<2e3;l++){if(await a())return!1;if(this.stream(o.x,o.z,o.tx,o.tz),this.integrate(1),this.fresh.length){if(!c&&this.cells.size>2&&(c=!0,await this.renderer.compileAsync(this.scene,this.camera),r!==this.turno))return!1;this.carica()}if(this.missing===0&&this.orizzonte&&!this.ready.length)return!0;await od(this.ready.length?24:60)}return!1}smetti(){this.turno++}carica(){let t=this.renderer,e=t.getViewport(new jt),i=this.deposito||=new dn;i.matrixWorldAutoUpdate=!1,i.children=this.fresh,t.setViewport(0,0,1,1),t.render(i,this.camera),t.setViewport(e),i.children=[],this.visti()}visti(){for(let t of this.fresh)t.frustumCulled=!0;this.fresh=[]}clear(){for(let t of this.cells.values())this.drop(t);for(let[,t]of this.ready)t.bitmap?.close?.();this.cells.clear(),this.pending.clear(),this.volo=0,this.ready.length=0,this.fresh=[],this.names.length=0,this.posti.clear(),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose(),this.far=null),this.farAt=null,this.farBusy=!1,this.route=null,this.epoch++}drop(t){for(let r of t.meshes)this.scene.remove(r),r.geometry.dispose(),r.material!==this.matObj&&r.material!==this.matFolla&&(r.material.uniforms.uMap.value=null,this.liberi[r.renderOrder===10?"suolo":"strada"].push(r.material));let e=t.tex;if(!e)return;e.image?.close?.();let i=t.lato,s=this.liberi.tele.get(i)||this.liberi.tele.set(i,[]).get(i);s.length<10?s.push(e):e.dispose()}cellCenter(t,e){return[(t+.5-this.cx0)*this.C,(e+.5-this.cy0)*this.C]}stream(t,e,i,s){if(!this.route||!this.C)return;let r=Math.ceil(this.radius/this.C)+1,a=Math.floor(t/this.C+this.cx0),o=Math.floor(e/this.C+this.cy0),c=[];for(let f=-r;f<=r;f++)for(let d=-r;d<=r;d++){let p=a+d,_=o+f,[g,m]=this.cellCenter(p,_),S=g-t,T=m-e,E=Math.hypot(S,T);if(E>this.radius+this.C*.4)continue;let R=p+"/"+_;this.cells.has(R)||this.pending.has(R)||c.push([E<this.C?E-1e4:E*(1.25-.55*(S*i+T*s)/(E||1)),p,_,R])}c.sort((f,d)=>f[0]-d[0]);for(let[,f,d,p]of c){if(this.volo>=6)break;this.volo++,this.pending.set(p,1);let _=this.epoch;this.call("chunk",{cx:f,cy:d,epoch:_}).then(g=>{if(_!==this.epoch){g.bitmap?.close?.();return}if(this.volo--,g.error||g.stale){this.pending.delete(p),g.error&&this.cells.set(p,{meshes:[],fail:performance.now()});return}this.ready.push([p,g])})}let l=0;for(let f of c)this.pending.has(f[3])||l++;this.missing=l+this.pending.size;let h=this.radius+this.C*.95,u=performance.now();for(let[f,d]of this.cells){if(d.fail&&u-d.fail>15e3){this.cells.delete(f);continue}if(d.bare&&u-d.bare>4e4&&navigator.onLine){this.drop(d),this.cells.delete(f);continue}let[p,_]=f.split("/"),[g,m]=this.cellCenter(+p,+_);Math.hypot(g-t,m-e)>h&&(this.drop(d),this.cells.delete(f))}if(!this.farBusy&&(!this.farAt||Math.hypot(t-this.farAt[0],e-this.farAt[1])>240||!this.far&&u-this.farKo>2e4)){this.farBusy=!0;let f=this.epoch,d=t+i*120,p=e+s*120;this.call("far",{x:d,z:p,epoch:f}).then(_=>{f===this.epoch&&(this.farBusy=!1,this.farAt=[t,e],!_.error&&!_.stale&&!_.fail?this.setFar(_):this.farKo=performance.now())})}}setFar(t){let e=new he;e.setAttribute("position",new Ot(t.P,3)),e.setAttribute("normal",new Ot(t.N,4,!0)),e.setAttribute("aTint",new Ot(t.C,4,!0)),e.setIndex(new Ot(t.I,1)),this.far&&(this.scene.remove(this.far),this.far.geometry.dispose()),this.far=new ue(e,this.matFar),this.far.position.set(t.x,0,t.z),this.far.frustumCulled=!1,this.far.renderOrder=20,this.matFar.uniforms.uOff.value.set((t.x%7200+7200)%7200,(t.z%7200+7200)%7200),this.scene.add(this.far),ld(this.far)}get orizzonte(){return!!this.far||!!this.farAt&&!this.farBusy}integrate(t=1){for(let e=0;e<t&&this.ready.length;e++){let[i,s]=this.ready.shift();this.pending.delete(i),this.cells.has(i)?s.bitmap.close?.():this.addCell(i,s)}}tela(t){let e=t.bitmap.width,s=this.liberi.tele.get(e)?.pop();return s?s.source.data=t.bitmap:(s=new Pe(t.bitmap),s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=!0,s.minFilter=Gi,s.magFilter=Ie),s.anisotropy=t.dist<26?4:this.tier?2:1,s.needsUpdate=!0,s}addCell(t,e){let i={meshes:[],bare:e.bare?performance.now():0,lato:e.bitmap.width},s=e.C,r=i.tex=this.tela(e);this.stats.chunkMs.push(e.ms),this.stats.chunkMs.length>200&&this.stats.chunkMs.shift();let a=1e9,o=-1e9;for(let p=1;p<e.ground.P.length;p+=3){let _=e.ground.P[p];_<a&&(a=_),_>o&&(o=_)}let c=new Vi(new H(s/2,(a+o)/2+8,s/2),Math.hypot(s*.72,(o-a)/2+24)),l=p=>(p%72+72)%72,h=(p,_,g)=>{p.boundingSphere=c;let m=new ue(p,_);m.position.set(e.ox,0,e.oz),m.renderOrder=g,m.frustumCulled=!1,ld(m),this.scene.add(m),i.meshes.push(m),this.fresh.push(m)},u=new he;u.setAttribute("position",new Ot(e.ground.P,3)),u.setAttribute("normal",new Ot(e.ground.N,4,!0)),u.setAttribute("aTint",new Ot(e.ground.C,4,!0)),u.setIndex(new Ot(e.ground.I,1));let f=this.U,d=this.liberi.suolo.pop()||this.mk(df,pf,{uMap:f(null),uNoise:f(this.noise),uC:f(s),uOff:f(new Dt)},{side:me});if(d.uniforms.uMap.value=r,d.uniforms.uC.value=s,d.uniforms.uOff.value.set(l(e.ox),l(e.oz)),h(u,d,10),e.objects){let p=e.objects,_=new he;_.setAttribute("position",new Ot(p.P,3)),_.setAttribute("normal",new Ot(p.N,4,!0)),_.setAttribute("aCol",new Ot(p.C,4,!0)),_.setAttribute("aUv",new Ot(p.U,2)),_.setIndex(new Ot(p.I,1)),h(_,this.matObj,2)}if(e.folla){let p=e.folla,_=new he;_.setAttribute("position",new Ot(p.P,3)),_.setAttribute("normal",new Ot(p.N,4,!0)),_.setAttribute("aCol",new Ot(p.C,4,!0)),_.setAttribute("aUv",new Ot(p.U,2)),_.setIndex(new Ot(p.I,1)),h(_,this.matFolla,1)}if(e.road){let p=e.road,_=new he;_.setAttribute("position",new Ot(p.P,3)),_.setAttribute("normal",new Ot(p.N,4,!0)),_.setAttribute("aRoad",new Ot(p.A,4)),_.setIndex(new Ot(p.I,1));let g=this.liberi.strada.pop()||this.mk(vf,yf,{uMap:f(null),uNoise:f(this.noise),uC:f(s)},{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});g.uniforms.uMap.value=r,g.uniforms.uC.value=s,h(_,g,4)}if(e.names)for(let p of e.names)this.names.push(p);if(e.posti)for(let[p,..._]of e.posti)this.posti.set(p,_);this.cells.set(t,i)}render(t){let e=this.renderer;this.sky.material.uniforms.uT.value=t*35e-5,this.sky.position.copy(this.camera.position),e.info.reset(),e.clear(!0,!0,!0),e.render(this.scene,this.camera),this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles,this.fresh.length&&this.visti()}guasto(){let t=this.renderer.getContext();return this.renderer.info.programs.some(e=>!t.getProgramParameter(e.program,t.LINK_STATUS))&&!t.isContextLost()}pace(t){let e=this.regia,i=e.passo(t,this.lavoro,this.pending.size>2);this.stats.fps=e.fps||this.stats.fps,i&&(e.goal!==this.rhythm.goal&&this.rhythm.set(e.goal),e.corta&&(this.radius=Math.min(this.radius,460)),e.esito&&!e.prova&&(ad(sd,`${e.esito}@${Date.now()}`),e.esito=0),Math.abs(e.scale-this.scale)>.004&&(this.scale=e.scale,this.resize(),e.prova||ad(nd+e.goal,e.scale.toFixed(2))))}};function ld(n){n.updateMatrixWorld(!0),n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1}function I_(){let n=[-60,-12,-3,0,.8,1.7,2.7,3.9,5.3,7,9,11.5,14.5,18,23,29,37,47,60,75,90],t=48,e=[],i=[];n.forEach((r,a)=>{let o=r*Math.PI/180;for(let c=0;c<=t;c++){let l=c/t*2*Math.PI;if(e.push(Math.cos(o)*Math.cos(l)*10,Math.sin(o)*10,Math.cos(o)*Math.sin(l)*10),a&&c){let h=a*(t+1)+c,u=h-t-1;i.push(u-1,h-1,u,u,h-1,h)}}});let s=new he;return s.setAttribute("position",new pe(e,3)),s.setIndex(i),s}var P_=[1,1,1],cd=n=>`${Math.floor(n/60)}:${String(Math.floor(n)%60).padStart(2,"0")}`,Wo=(n,t=0)=>n.toFixed(t).replace(".",","),kc=[0,1,2,3,4,5,6,7].map(n=>[n%2*896,198+Math.floor(n/2)*78,896,76]),hd=([n,t,e,i])=>[(n+2)/2048,1-(t+i-2)/512,(n+e-2)/2048,1-(t+2)/512];function L_(n,t,e){return Ye(2048,512,i=>{i.fillStyle="#f4f1e8",i.fillRect(0,0,2048,192);for(let f=0;f<40;f++){let d=f*52+20*Math.sin(f*2.7),p=i.createLinearGradient(d-26,0,d+26,0),_=.05+.06*Math.abs(Math.sin(f*5.1));p.addColorStop(0,"rgba(70,62,50,0)"),p.addColorStop(.5,`rgba(70,62,50,${_})`),p.addColorStop(1,"rgba(70,62,50,0)"),i.fillStyle=p,i.fillRect(d-26,0,52,192)}i.font=Te(700,168),i.textBaseline="middle",i.textAlign="left",i.lineJoin="round";let s=[...n.testo],r=s.map(f=>i.measureText(f).width),a=r.reduce((f,d)=>f+d,0),o=(e-56)/a,c=28,l=n.key==="allianz"?"#16171a":"#6f1222";s.forEach((f,d)=>{let p=Math.sin(d*12.9)*.5,_=Math.sin(d*7.3+1)*.5;i.save(),i.translate(c+r[d]*o/2,100+p*9),i.rotate(_*.05),i.scale(o,1),i.fillStyle=i.strokeStyle=l,i.lineWidth=3+3*Math.abs(p),i.fillText(f,-r[d]/2,0),i.strokeText(f,-r[d]/2,0),i.restore(),c+=r[d]*o});let h=[[t?`FORZA ${t}`:"FORZA","#0a1f3d","#ffffff"],[t?`VAI ${t} VAI`:"VAI VAI VAI","#0d5c3a","#ffffff"],[t?`${t} NON MOLLARE`:"NON MOLLARE","#b3122a","#ffffff"],[t?`DAI ${t}`:"DAI DAI DAI","#17181b","#ffd21a"]];kc.forEach(([f,d,p,_],g)=>{if(g%2)ws(i,g>>1,f,d,p,_);else{let[m,S,T]=h[g>>1];i.fillStyle=S,i.fillRect(f,d,p,_),i.font=Te(700,74),i.fillStyle=T,i.textAlign="center",i.textBaseline="middle";let E=i.measureText(m).width,R=E<p*.36?2:1;for(let b=0;b<R;b++)i.save(),i.translate(f+p*(b+.5)/R,d+_/2+4),i.scale(Math.min(1.25,(p/R-50)/E),1),i.fillText(m,0,0),i.restore()}i.fillStyle="rgba(0,0,0,.14)";for(let m=0;m<p;m+=4)i.fillRect(f+m,d,1,_)}),(n.key==="allianz"?[["#f4f5f6","#17181b"],["#17181b","#f4f5f6"]]:[["#7f1a2b","#7f1a2b"],["#7f1a2b","#f1ece0"]]).forEach(([f,d],p)=>{let _=200+p*150;if(i.fillStyle=f,i.fillRect(1800,_,240,146),i.fillStyle=d,n.key==="allianz")for(let g=0;g<240;g+=60)i.fillRect(1800+g+30,_,30,146);else p&&i.fillRect(1800,_+49,240,48)})},8)}var br=class{constructor(t,e,i,s){let r=this.S=lh(i.key,e.frame,i.y),a=Sr(s);this.w=t,this.zone=i,this.N=a,this.ola=null;let o=(I,C,L)=>{let[U,w]=r.mondo(I,C);return[U-r.x,L,w-r.z]},c=(I,C,L,U,w,N,O,k=P_)=>{let D=[L[0]-C[0],L[1]-C[1],L[2]-C[2]],X=[w[0]-C[0],w[1]-C[1],w[2]-C[2]],z=[D[1]*X[2]-D[2]*X[1],D[2]*X[0]-D[0]*X[2],D[0]*X[1]-D[1]*X[0]],V=Math.hypot(...z)||1;I.quad(C,L,U,w,z.map(Q=>Q/V),k,N,O)},l=new Ae,h=r.teli[0][3]-r.teli[0][2],u=Math.min(r.teli[0][4],h*r.testo.length*.5+1.6),f=Math.min(2048,Math.round(u/h*192));for(let[I,C,L,U]of r.teli){let w=jo(r,I,C,u),N=w.length-1;for(let O=0;O<N;O++){let[k,D]=[w[O+1],w[O]],X=V=>(1-V/N)*f/2048,z=[X(O+1),1-190/512,X(O),1-2/512];c(l,o(...k,L),o(...D,L),o(...D,U),o(...k,U),6.28,z),c(l,o(...D,L),o(...k,L),o(...k,U),o(...D,U),0,void 0,[.86,.84,.8])}if(r.key==="filadelfia"&&I!=="W")for(let O=0;O<=N;O+=Math.max(1,Math.round(N/8)))this.palo(l,o(...w[O],0),.05,2.6,U+.12)}let d=r.key!=="filadelfia";for(let I of d?["N","S"]:["E"])for(let C=0;C<7;C++){let[L,U]=[[-.36,.06],[-.24,.13],[-.12,.05],[0,.17],[.12,.07],[.24,.12],[.36,.05]][C],w=d?.52+U:.35,N=jo(r,I,w,62),O=Math.round((.5+L)*(N.length-1)),k=N[O],D=N[Math.min(N.length-1,O+1)],X=N[Math.max(0,O-1)],z=Math.hypot(D[0]-X[0],D[1]-X[1]),V=C%2?1:-1,Q=(D[0]-X[0])/z*V,tt=(D[1]-X[1])/z*V,yt={olimpico:10.6+(w-.5)/.43*8.9,allianz:13.2+(w-.36)/.54*17.8,filadelfia:2.1}[r.key]+1.3,Z=200+150*(C%2),it=[1802/2048,1-(Z+144)/512,2038/2048,1-(Z+2)/512],ot=at=>it[0]+(it[2]-it[0])*at,et=at=>[k[0]+Q*at*2.4,k[1]+tt*at*2.4];this.palo(l,o(...k,0),.025,yt-1.3,yt+1.9);for(let at=0;at<5;at++){let At=at/5,qt=(at+1)/5,wt=6.05+.18*at;c(l,o(...et(At),yt+.35),o(...et(qt),yt+.35),o(...et(qt),yt+1.85),o(...et(At),yt+1.85),wt,[ot(At),it[1],ot(qt),it[3]]),c(l,o(...et(qt),yt+.35),o(...et(At),yt+.35),o(...et(At),yt+1.85),o(...et(qt),yt+1.85),wt,[ot(qt),it[1],ot(At),it[3]])}}let p=this.tex=L_(r,a,f);t.renderer.initTexture(p);let _=I=>(I.position.set(r.x,i.y,r.z),t.scene.add(I),I.updateMatrixWorld(!0),I.matrixAutoUpdate=!1,I);this.fermo=_(l.mesh(t.light,p,{lit:.82}));let g=new Ae,m=55.4,S=36.7,T=[];for(let I=i.a;I<=i.b;I++)T.push(r.locale(e.X[I],e.Z[I]));let E=0,R=(I,C,L,U)=>{let w=Math.hypot(L-I,U-C),N=Math.round(w/8.2),O=(L-I)/w,k=(U-C)/w;for(let D=0;D<N;D++,E++){let X=D/N*w+.06,z=(D+1)/N*w-.06,V=[I+O*X,C+k*X],Q=[I+O*z,C+k*z],tt=[(V[0]+Q[0])/2,(V[1]+Q[1])/2];if(T.some(et=>Math.hypot(et[0]-tt[0],et[1]-tt[1])<2.6))continue;let yt=hd(kc[E%8]),Z=hd(kc[(E+3)%8]),it=[k*.09,-O*.09],ot=(et,at,At)=>o(et[0]+it[0]*at,et[1]+it[1]*at,At);c(g,ot(V,1,.08),ot(Q,1,.08),ot(Q,1,.98),ot(V,1,.98),1,yt),c(g,ot(Q,-1,.08),ot(V,-1,.08),ot(V,-1,.98),ot(Q,-1,.98),1,Z),c(g,ot(V,1,.98),ot(Q,1,.98),ot(Q,-1,.98),ot(V,-1,.98),0,void 0,[.14,.15,.17])}};R(-m+5,S,m-5,S),R(m,S-5,m,-S+5),R(m-5,-S,-m+5,-S),R(-m,-S+5,-m,S-5),this.led=_(g.mesh(t.light,p,{lit:.3})),this.tela=Ye(384,224,()=>{},4),this.tela.generateMipmaps=!0;let b=new Ae,x={olimpico:[100.5,15.4,7.2],allianz:[67,26.4,7.6],filadelfia:[71,8.4,6]}[r.key],M=x[2]*1.17;for(let I of[-1,1]){let C=I*x[0],L=(z,V,Q=0)=>o(C+I*Q,z,V),U=[[x[2],x[1]],[-x[2],x[1]],[-x[2],x[1]+M],[x[2],x[1]+M]].map(([z,V])=>L(-z*I,V));c(b,...U,1,[0,0,1,1]);let w=.35,N=[[x[2]+w,x[1]-w],[-x[2]-w,x[1]-w],[-x[2]-w,x[1]+M+w],[x[2]+w,x[1]+M+w]],O=z=>N.map(([V,Q])=>L(-V*I,Q,z)),k=O(.05),D=O(.75),X=[.15,.16,.18];c(b,...k,0,void 0,X),c(b,D[1],D[0],D[3],D[2],0,void 0,X);for(let z=0;z<4;z++){let V=(z+1)%4;c(b,k[V],k[z],D[z],D[V],0,void 0,X)}if(r.key==="filadelfia")for(let z of[-4.6,4.6])this.palo(b,L(z,0,.4),.16,0,x[1])}this.schermi=_(b.mesh(t.light,this.tela,{lit:0})),this.quando=0}palo(t,e,i,s,r){t.box(e[0]-i,s,e[2]-i,e[0]+i,r,e[2]+i,[.62,.64,.67])}parti(){this.ola=performance.now()}aggiorna(t,e){let i=Math.hypot(t.p.x-this.S.x,t.p.z-this.S.z),s=i<420;if(this.fermo.visible!==s&&(this.fermo.visible=this.led.visible=this.schermi.visible=s),!s)return!1;let r=this.w.festa.value,a=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(r.z+=(.015+.075*a*a-r.z)*.05,this.ola!==null){let o=(e-this.ola)/7e3;o>2?(this.ola=null,r.y=0):(r.x=o%1,r.y=.62*Math.min(1,o*6,(2-o)*4))}return e-this.quando>990&&(this.quando=e,this.schermo(t)),!0}schermo(t){let e=this.tela.image,i=e.getContext("2d"),s=384,r=224,a=t.corto,o=a?t.t-t.tGiro:t.t,c=(f,d,p,_,g,m,S="left",T=700)=>{i.font=Te(T,_),i.fillStyle=m,i.textAlign=S,i.textBaseline="middle",i.fillText(g,f,d,p)};i.fillStyle="#07131f",i.fillRect(0,0,s,r),i.fillStyle="#0b57a4",i.fillRect(0,0,s,52),c(16,28,230,40,this.N||"PALMRIDE","#ffffff"),a&&c(s-16,28,130,36,`GIRO ${t.giro+1}`,"#ffd21a","right"),c(s/2,104,s-30,96,cd(o),"#ffffff","center");let l=t.cadReal!==null?t.cadReal:t.kind==="manuale"?t.cad:null,h=[[Wo(t.bike.v*3.6,1),"km/h"],t.kind?[Wo(t.watts),"W"]:null,l!==null?[Wo(l),"rpm"]:null,t.tBest?[cd(t.tBest),"migliore"]:t.hr?[Wo(t.hr),"bpm"]:null].filter(Boolean),u=s/h.length;h.forEach(([f,d],p)=>{c(u*(p+.5),172,u-8,44,f,p===1?"#ffd21a":"#dfe7ee","center"),c(u*(p+.5),205,u-8,22,d,"#8fa6b8","center",600)}),this.tela.needsUpdate=!0}dispose(){for(let t of[this.fermo,this.led,this.schermi])this.w.scene.remove(t),t.geometry.dispose(),t.material.dispose();this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}},ud=(n,t,e)=>{let i=new Set;return t.zone.filter(s=>oh[s.key]&&!i.has(s.key)&&i.add(s.key)).map(s=>new br(n,t,s,e))};var Er=class{constructor(t=4096){this.nv=0,this.ni=0,this.cap=t,this.icap=t*2,this.P=new Float32Array(t*3),this.N=new Int8Array(t*4),this.C=new Uint8Array(t*4),this.U=new Float32Array(t*2),this.I=new Uint32Array(this.icap)}room(t,e){if(this.nv+t>this.cap){for(;this.nv+t>this.cap;)this.cap*=2;let i=(s,r,a)=>{let o=new s(this.cap*a);return o.set(r),o};this.P=i(Float32Array,this.P,3),this.N=i(Int8Array,this.N,4),this.C=i(Uint8Array,this.C,4),this.U=i(Float32Array,this.U,2)}if(this.ni+e>this.icap){for(;this.ni+e>this.icap;)this.icap*=2;let i=new Uint32Array(this.icap);i.set(this.I),this.I=i}}v(t,e,i,s,r,a,o,c=0,l=0,h=0){let u=this.nv++,f=u*3,d=u*4,p=u*2;return this.P[f]=t,this.P[f+1]=e,this.P[f+2]=i,this.N[d]=s*127,this.N[d+1]=r*127,this.N[d+2]=a*127,this.C[d]=o[0],this.C[d+1]=o[1],this.C[d+2]=o[2],this.C[d+3]=c,this.U[p]=l,this.U[p+1]=h,u}t(t,e,i){let s=this.ni;this.I[s]=t,this.I[s+1]=e,this.I[s+2]=i,this.ni=s+3}quad(t,e,i,s,r,a,o=0,c=null){this.room(4,6);let l=this.nv,h=c||[0,0,0,0,0,0,0,0];this.v(t[0],t[1],t[2],r[0],r[1],r[2],a,o,h[0],h[1]),this.v(e[0],e[1],e[2],r[0],r[1],r[2],a,o,h[2],h[3]),this.v(i[0],i[1],i[2],r[0],r[1],r[2],a,o,h[4],h[5]),this.v(s[0],s[1],s[2],r[0],r[1],r[2],a,o,h[6],h[7]),this.t(l,l+1,l+2),this.t(l,l+2,l+3)}tri(t,e,i,s,r=0,a=!0,o=null){this.room(3,3);let c=(e[1]-t[1])*(i[2]-t[2])-(e[2]-t[2])*(i[1]-t[1]),l=(e[2]-t[2])*(i[0]-t[0])-(e[0]-t[0])*(i[2]-t[2]),h=(e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0]),u=Math.hypot(c,l,h)||1;c/=u,l/=u,h/=u,(o?c*(t[0]-o[0])+l*(t[1]-o[1])+h*(t[2]-o[2])<0:a&&l<0)&&(c=-c,l=-l,h=-h,[e,i]=[i,e]);let d=this.nv;this.v(t[0],t[1],t[2],c,l,h,s,r),this.v(e[0],e[1],e[2],c,l,h,s,r),this.v(i[0],i[1],i[2],c,l,h,s,r),this.t(d,d+1,d+2)}box(t,e,i,s,r,a,o,c,l,h=l){let u=-r,f=s,d=(_,g,m)=>[t+s*_*o+u*g*a,e+m*c,i+r*_*o+f*g*a],p=(_,g,m)=>this.quad(d(_[0],_[1],0),d(g[0],g[1],0),d(g[0],g[1],1),d(_[0],_[1],1),m,l);p([1,1],[1,-1],[s,0,r]),p([-1,-1],[-1,1],[-s,0,-r]),p([-1,1],[1,1],[u,0,f]),p([1,-1],[-1,-1],[-u,0,-f]),this.quad(d(1,1,1),d(1,-1,1),d(-1,-1,1),d(-1,1,1),[0,1,0],h)}done(){let t=this.nv;return t?{P:this.P.slice(0,t*3),N:this.N.slice(0,t*4),C:this.C.slice(0,t*4),U:this.U.slice(0,t*2),I:t<65536?Uint16Array.from(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni)}:null}},N_=21;function we(n){let t=[],e=[];for(let[i,s]of n){let r=t.length;t.push(...i);for(let a of s)e.push(r+a[0],r+a[1],r+a[2])}return{V:t,I:e}}var li=(()=>{let n=(1+Math.sqrt(5))/2,t=Math.hypot(1,n);return{v:[[-1,n,0],[1,n,0],[-1,-n,0],[1,-n,0],[0,-1,n],[0,1,n],[0,-1,-n],[0,1,-n],[n,0,-1],[n,0,1],[-n,0,-1],[-n,0,1]].map(s=>s.map(r=>r/t)),f:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}})(),fd=(()=>{let n=li.v.map(s=>[...s]),t=new Map,e=[],i=(s,r)=>{let a=s<r?s*99+r:r*99+s,o=t.get(a);if(o===void 0){let c=[0,1,2].map(h=>(n[s][h]+n[r][h])/2),l=Math.hypot(...c);o=n.length,n.push(c.map(h=>h/l)),t.set(a,o)}return o};for(let[s,r,a]of li.f){let o=i(s,r),c=i(r,a),l=i(a,s);e.push([s,o,l],[o,r,c],[l,c,a],[o,c,l])}return{v:n,f:e}})(),Wn={v:[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]],f:[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]]};function Re(n,t,e,i,s,r,a,o=0,c=1){return[n.v.map((h,u)=>{let f=1+o*Math.sin(u*12.9898+c*78.233);return[t+h[0]*s*f,e+h[1]*r*f,i+h[2]*a*f,h[0],h[1]*.9+.1,h[2],.72+.34*(h[1]*.5+.5),n===Wn?0:2]}),n.f]}function Ps(n,t,e,i,s=1){let r=[],a=[];for(let o=0;o<i;o++){let c=o/i*2*Math.PI;r.push([Math.cos(c)*e,n,Math.sin(c)*e,Math.cos(c)*.85,.5,Math.sin(c)*.85,.66*s,2])}r.push([0,t,0,0,1,0,1.12*s,2]);for(let o=0;o<i;o++)a.push([o,i,(o+1)%i]);return[r,a]}function bn(n,t,e){let i=[],s=[];for(let r=0;r<2;r++)for(let a=0;a<e;a++){let o=a/e*2*Math.PI;i.push([Math.cos(o)*t,r?n:-.04,Math.sin(o)*t,Math.cos(o),0,Math.sin(o),r?.8:1,1])}for(let r=0;r<e;r++){let a=(r+1)%e;s.push([r,r+e,a],[a,r+e,a+e])}return[i,s]}function dd(){let n=[],t=[];for(let r=0;r<=4;r++)for(let a=0;a<5;a++){let o=a/5*2*Math.PI,c=r/4*.82,l=.028-.01*r/4,h=.05*(r/4)**2;n.push([h+Math.cos(o)*l,c-(r?0:.03),Math.sin(o)*l,Math.cos(o),0,Math.sin(o),r%2?.9:1.05,1])}for(let r=0;r<4;r++)for(let a=0;a<5;a++){let o=r*5+a,c=r*5+(a+1)%5;t.push([o,o+5,c],[c,o+5,c+5])}let s=11;for(let r=0;r<s;r++){let a=r/s*2*Math.PI+.2,o=Math.cos(a),c=Math.sin(a),l=r%2?.1:.17,h=n.length,u=.045;[[0,.82,.3],[.16,.82+l,1],[.3,.82+l*.55,.85],[.41,.82-.1+l*.3,.06]].forEach(([f,d,p])=>{for(let _ of[-1,1])n.push([.05+o*f-c*u*p*_,d-.012,c*f+o*u*p*_,.3*o,.95,.3*c,.8+.4*p,0])});for(let f=0;f<3;f++){let d=h+f*2;t.push([d,d+2,d+1],[d+1,d+2,d+3],[d,d+1,d+2],[d+1,d+3,d+2])}}return[n,t]}var pd={latifoglia:[we([bn(.44,.021,5),Re(fd,0,.62,0,.3,.26,.3,.11,1),Re(li,.14,.77,.08,.2,.19,.2,.1,2),Re(li,-.15,.74,-.07,.19,.17,.19,.1,5)]),we([bn(.42,.025,3),Re(li,0,.66,0,.31,.34,.31,.12,3)]),we([Re(Wn,0,.56,0,.33,.44,.33)])],conifera:[we([bn(.2,.028,4),Ps(.12,.6,.215,7,.92),Ps(.36,.82,.165,7),Ps(.6,1,.115,6,1.06)]),we([bn(.18,.03,3),Ps(.12,.72,.21,6,.95),Ps(.48,1,.14,5,1.05)]),we([Ps(.04,1,.2,5)])],cipresso:[we([bn(.1,.02,4),Re(li,0,.54,0,.088,.46,.088,.05,4)]),we([Re(li,0,.52,0,.088,.48,.088)]),we([Re(Wn,0,.5,0,.1,.5,.1)])],pino:[we([bn(.72,.024,5),Re(li,0,.84,0,.34,.13,.34,.12,5),Re(li,.06,.92,-.05,.2,.09,.2,.1,6)]),we([bn(.72,.028,3),Re(li,0,.86,0,.34,.14,.34,.1,5)]),we([Re(Wn,0,.84,0,.36,.18,.36)])],cespuglio:[we([Re(li,0,.35,0,.55,.55,.55,.14,7)]),we([Re(Wn,0,.35,0,.6,.6,.6)]),we([Re(Wn,0,.35,0,.6,.6,.6)])],viale:[we([bn(.42,.016,5),Re(fd,0,.665,0,.215,.285,.215,.13,3),Re(li,.09,.8,.06,.15,.165,.15,.12,2),Re(li,-.1,.6,-.08,.14,.135,.14,.12,6)])],palma:[we([dd()]),we([dd()]),we([Re(Wn,0,.86,0,.3,.12,.3)])]};function md(n,t,e,i,s,r,a,o,c,l){let h=t.V.length,u=Math.cos(o),f=Math.sin(o),d=n.nv,p=r*a,_=[0,0,0];n.room(h,t.I.length);for(let g=0;g<h;g++){let m=t.V[g],S=m[7]===2,T=S?m[6]*1.27:m[6],E=m[7]===1?l:c;_[0]=Math.min(255,E[0]*T),_[1]=Math.min(255,E[1]*T),_[2]=Math.min(255,E[2]*T),n.v(e+(m[0]*u-m[2]*f)*p,i+m[1]*r,s+(m[0]*f+m[2]*u)*p,m[3]*u-m[5]*f,m[4],m[3]*f+m[5]*u,_,S?N_:0)}for(let g=0;g<t.I.length;g+=3)n.t(d+t.I[g],d+t.I[g+1],d+t.I[g+2])}var gd=[214,44,40],xd=[246,247,248],D_=[214,219,224],Mi=[1,1,1],Ls=n=>{let t=Math.sin(n*127.1+4.7)*43758.5453;return t-Math.floor(t)};var Vc=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},U_=16,F_=8;function Oe(n,t,e,i,s,r,a,o=0,c=null,l=null){let h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2],d=s[0]-e[0],p=s[1]-e[1],_=s[2]-e[2],g=Vc([u*_-f*p,f*d-h*_,h*p-u*d]);g[0]*r[0]+g[1]*r[1]+g[2]*r[2]>=0?n.quad(t,e,i,s,l||g,a,o,c):n.quad(s,i,e,t,l||g.map(m=>-m),a,o,c&&[c[6],c[7],c[4],c[5],c[2],c[3],c[0],c[1]])}var Hc=40,qe={nome:n=>[0,n*Hc,512,Hc],metri:n=>[520+n*132,0,128,128],rosso:[520,140,128,96],scacchi:[652,140,128,96],pannello:n=>[520+n%2*250,250+Math.floor(n/2)*80,246,77],ponte:n=>[0,648+n*74,1024,72],arco:[0,946,1024,76]},Ns=([n,t,e,i],s=1.2)=>[(n+s)/1024,1-(t+i-s)/1024,(n+e-s)/1024,1-(t+s)/1024],O_=n=>Ye(1024,1024,t=>{let e=(o,c,l,h,u,f,d="center")=>{t.font=Te(700,u),t.fillStyle=f,t.textBaseline="middle",t.textAlign=d;let p=Math.min(1,h/t.measureText(o).width);t.save(),t.translate(c,l+u*.05),t.scale(p,1),t.fillText(o,0,0),t.restore()};n.curve.forEach(([,o],c)=>{let[l,h,u,f]=qe.nome(c);t.fillStyle="#ffffff",t.fillRect(l,h,u,f),t.fillStyle="#c8202a",t.fillRect(l,h,62,f),e(String(c+1),l+31,h+f/2,50,36,"#fff"),e(o.toUpperCase(),l+78,h+f/2,u-92,35,"#17181b","left")}),["100","50"].forEach((o,c)=>{let[l,h,u,f]=qe.metri(c);t.fillStyle="#fff",t.fillRect(l,h,u,f),t.fillStyle="#17181b",t.fillRect(l+6,h+6,u-12,f-12),e(o,l+u/2,h+f/2,u-22,96,"#fff")});{let[o,c,l,h]=qe.rosso;t.fillStyle="#d2222a",t.fillRect(o,c,l,h/2),t.fillStyle="#fff",t.fillRect(o,c+h/2,l,h/2)}{let[o,c,l,h]=qe.scacchi;for(let u=0;u<8;u++)for(let f=0;f<6;f++)t.fillStyle=(u+f)%2?"#111":"#fff",t.fillRect(o+u*l/8,c+f*h/6,l/8+1,h/6+1)}for(let o=0;o<4;o++)ws(t,o,...qe.pannello(o)),ws(t,o,...qe.ponte(o));let[i,s,r,a]=qe.arco;t.fillStyle="#c8202a",t.fillRect(i,s,r,a);for(let o=0;o<6;o++)for(let c=0;c<4;c++)for(let l of[0,1])t.fillStyle=(o+c)%2?"#111":"#fff",t.fillRect(l?r-114+o*19:o*19,s+c*19,19,19);e(`GRAN PREMIO DI ${n.nome.toUpperCase()}`,r/2,s+a/2,r-280,66,"#fff")},8),Xo=class{constructor(t,e,i){let s=this.C=Rr[e.circuito],r=e.length,a=Math.round(r/280);this.w=t,this.route=e,this.N=Sr(i),this.ola=null,this.quando=0,this.tratti=[],this.tex=O_(s),t.renderer.initTexture(this.tex);let o=this.zone(e);for(let c=0;c<a;c++)this.tratti.push(this.tratto(c*r/a,(c+1)*r/a,o));this.semaforo(),this.schermone()}zone(t){let e=[],i=.011764705882352941;for(let s=0;s<t.n-1;s++){let r=Math.abs(t.K[s])>i?Math.sign(t.K[s]):0,a=e[e.length-1];r&&(a&&a[2]===r&&s*t.ds-a[1]<7?a[1]=s*t.ds:e.push([s*t.ds,s*t.ds,r]))}return e.filter(s=>s[1]-s[0]>5)}tratto(t,e,i){let s=this.route,r=s.length,a=ne(s,(t+e)/2),o=new Er(6e3),c=new Er(3e3),l=new Ae,h=new Ae,u=this.C,f={},d=(M,I,C)=>(ne(s,M,f),[f.x-f.tz*I-a.x,f.y+C-a.y,f.z+f.tx*I-a.z]),p=M=>ne(s,M,f).width/2,_=(M,I)=>(ne(s,M,f),[-f.tz*I,0,f.tx*I]),g=M=>M>=t-1e-6&&M<e-1e-6,m=(M,I)=>u.tribune.some(C=>C[2]===I&&M>C[0]-2&&M<C[1]+2),S=3,T=Math.max(1,Math.round((e-t)/S)),E=(e-t)/T;for(let M=0;M<T;M++){let I=t+M*E,C=I+E,L=p(I)+.55,U=p(C)+.55,w=i.find(D=>I>D[0]-14&&I<D[1]+10),N=w?Math.floor(I/S)%2?gd:xd:D_;for(let D of[-1,1]){let X=d(I,D*L,0),z=d(C,D*U,0),V=d(C,D*U,1.02),Q=d(I,D*L,1.02),tt=_(I,-D);Oe(o,X,z,V,Q,tt,N,U_,[0,0,1,0,1,1,0,1]),m(I,D)||Oe(o,X,z,V,Q,tt.map(yt=>-yt),[128,134,139])}let O=Math.floor(I/60),k=I-O*60;if(k>=20&&k<35&&!w){let D=O%2?1:-1,X=.49,z=Ns(qe.pannello(O%4)),V=[d(I+.04,D*(L-.55+X),.05),d(C-.04,D*(U-.55+X),.05),d(C-.04,D*(U-.55+X),.98),d(I+.04,D*(L-.55+X),.98)],Q=_(I,-D);D<0?l.quad(...V,Q,Mi,1,z):l.quad(V[1],V[0],V[3],V[2],Q,Mi,1,z)}}for(let[M,I,C]of i)for(let[L,U,w]of[[M-4,I+4,C],[I-3,I+15,-C]])for(let N=Math.ceil(L/1.2)*1.2;N<U;N+=1.2){let O=(N%r+r)%r;if(!g(O))continue;let k=p(O),D=p(O+1.2),X=Math.round(N/1.2)%2?gd:xd;Oe(o,d(O,w*(k-.42),.022),d(O+1.2,w*(D-.42),.022),d(O+1.2,w*(D+.45),.075),d(O,w*(k+.45),.075),[0,1,0],X)}let R=(M,I,C,L)=>{let U=(M%r+r)%r;g(U)&&h.quad(d(U,C,.012),d(U,L,.012),d(U+I-M,L,.012),d(U+I-M,C,.012),[0,1,0],[.96,.96,.95])};{let M=p(0)-.25;R(-.3,.3,-M,M);for(let I=1;I<=20;I++){let C=-8*I,L=(I%2?1:-1)*2.35;R(C,C+.16,L-1.25,L+1.25);for(let U of[-1.25,1.13])R(C-1.1,C,L+U,L+U+.12)}}this.C.curve.forEach(([M],I)=>{let C=i.find(N=>M>N[0]-25&&M<N[1]+25),L=C?-C[2]:1,U=M-26,w=(N,O,k,D,X,z)=>{let V=ne(s,N),Q=[-V.tx,0,-V.tz],tt=-V.tz*L,yt=V.tx*L,Z=V.width/2+1.15+D/2,it=[V.x+tt*Z-a.x,V.y-a.y,V.z+yt*Z-a.z],ot=[-V.tz,0,V.tx],et=(at,At,qt=0)=>[it[0]+ot[0]*at+Q[0]*qt,it[1]+At,it[2]+ot[2]*at+Q[2]*qt];l.quad(et(-D/2,O,.02),et(D/2,O,.02),et(D/2,k,.02),et(-D/2,k,.02),Q,Mi,1,Ns(X)),l.quad(et(D/2,O),et(-D/2,O),et(-D/2,k),et(D/2,k),Q.map(at=>-at),[.4,.42,.45]);for(let at of[-D*.38,D*.38])l.quad(et(at-.03,-.3,.01),et(at+.03,-.3,.01),et(at+.03,z,.01),et(at-.03,z,.01),Q,[.55,.57,.6])};if(g(U)&&!m(U,L)&&w(U,1.35,1.35+2.7*Hc/512*1.6,2.7,qe.nome(I),1.4),[0,4,9,10,13].includes(I))for(let[N,O]of[[0,100],[1,50]]){let k=M-O;g(k)&&!m(k,L)&&w(k,1.15,1.95,.8,qe.metri(N),1.2)}});for(let[M,I]of[610,2010,2300].entries())g(I)&&this.ponte(l,I,a,Ns(qe.ponte(M===1?0:M+1)));for(let M of u.tribune)this.tribuna(o,c,l,M,t,e,d,_,p);if(u.barche.forEach(([M,I,C,L],U)=>{for(let w=M,N=0;w<I;N++){let O=Ls(U*31+N),k=24+22*O,D=5.6+k*.075;g(w)&&this.barca(o,d(w,C*(p(w)+L),0),_(w,C),k,D/2,N+U*9,-ne(s,w).y-.15),w+=D+1.6+2*Ls(N+50)}}),u.palme){for(let[M,I,C,L]of[[8,196,-1,14],[3104,3292,-1,14],[862,936,1,12],[2210,2390,1,18]])for(let U=M,w=0;U<I;U+=L,w++)if(g(U)){let N=d(U,C*(p(U)+2.1),0);md(o,pd.palma[0],N[0],N[1]-.1,N[2],8.5+3*Ls(w+M),1,Ls(w*3)*6,[92,136,60],[128,106,82])}}let b=new Qe;b.position.set(a.x,a.y,a.z);let x=(M,I,C)=>{let L=M.done();if(!L)return;let U=new he;U.setAttribute("position",new Ot(L.P,3)),U.setAttribute("normal",new Ot(L.N,4,!0)),U.setAttribute("aCol",new Ot(L.C,4,!0)),U.setAttribute("aUv",new Ot(L.U,2)),U.setIndex(new Ot(L.I,1));let w=new ue(U,I);w.renderOrder=C,b.add(w)};x(o,this.w.matObj,2),x(c,this.w.matFolla,1),l.p.length&&b.add(l.mesh(this.w.light,this.tex,{lit:.62,side:xi})),h.p.length&&b.add(h.mesh(this.w.light,this.tex,{decal:!0,side:me})),this.w.scene.add(b),b.updateMatrixWorld(!0);for(let M of[b,...b.children])M.matrixAutoUpdate=!1;return b}ponte(t,e,i,s){let r=ne(this.route,e),a=r.width/2+1.1,o=[-r.tz,0,r.tx],c=[-r.tx,0,-r.tz],l=(u,f,d=0)=>[r.x-i.x+o[0]*u+c[0]*d,r.y-i.y+f,r.z-i.z+o[2]*u+c[2]*d],h=[.3,.32,.35];t.quad(l(-a,5,.22),l(a,5,.22),l(a,6.35,.22),l(-a,6.35,.22),c,Mi,1,s),t.quad(l(a,5,-.22),l(-a,5,-.22),l(-a,6.35,-.22),l(a,6.35,-.22),c.map(u=>-u),Mi,1,s),t.quad(l(-a,5,-.22),l(a,5,-.22),l(a,5,.22),l(-a,5,.22),[0,-1,0],h);for(let u of[-1,1]){let f=l(u*a,0);for(let[d,p,_,g,m]of[[[-.16,.16],[.16,.16],0,0,c],[[.16,-.16],[-.16,-.16],0,0,c.map(S=>-S)],[[.16,.16],[.16,-.16],0,0,o],[[-.16,-.16],[-.16,.16],0,0,o.map(S=>-S)]]){let S=(T,E)=>l(u*a+T[0],E,T[1]);t.quad(S(d,-.4),S(p,-.4),S(p,6.35),S(d,6.35),m,h)}}}tribuna(t,e,i,[s,r,a,o,c],l,h,u,f,d){let p=Math.max(1,Math.round((r-s)/6)),_=(r-s)/p,g=2,m=.44,S=.84,T=(R,b)=>a*(d(R)+o+b*S),E=R=>g+R*m;for(let R=0;R<p;R++){let b=s+R*_,x=b+_;if(b<l||b>=h)continue;let M=f(b,-a),I=M.map(w=>-w),C=Vc([M[0]*m,S,M[2]*m]),L=Math.floor(R/2)%2?[255,255,255]:[236,84,78],U=(w,N,O,k)=>[u(b,T(b,w),N),u(x,T(x,w),N),u(x,T(x,O),k),u(b,T(b,O),k)];Oe(t,...U(0,E(0),c,E(c)),[0,1,0],L,F_,[0,0,_/8,0,_/8,c/8,0,c/8],C),Oe(t,...U(c,-.6,c,E(c)+1.1),I,[70,92,128]),Oe(t,...U(c,E(c),c,E(c)+1.1),M,[226,230,234]),Oe(t,...U(0,-.6,0,g),M,[226,230,234]);for(let[w,N]of[[R===0,b],[R===p-1,x]])if(w){let O=u(N,T(N,0),-.6),k=u(N,T(N,c),-.6),D=u(N,T(N,c),E(c)+1.1),X=u(N,T(N,0),g),z=u(N+(N===b?-1:1),0,0),V=u(N,0,0);Oe(t,O,k,D,X,[z[0]-V[0],0,z[2]-V[2]],[206,212,218])}{let w=Ns(qe.pannello(Math.floor(R/3)%4));for(let N of[0,1]){let O=b+_*N/2+.03,k=b+_*(N+1)/2-.03,D=[u(O,T(O,0)-a*.05,1.04),u(k,T(k,0)-a*.05,1.04),u(k,T(k,0)-a*.05,1.96),u(O,T(O,0)-a*.05,1.96)];a<0?i.quad(...D,M,Mi,1,w):i.quad(D[1],D[0],D[3],D[2],M,Mi,1,w)}}for(let w=0;w<c;w++){let N=E(w+.4),O=[u(b,T(b,w+.4),N-.03),u(x,T(x,w+.4),N-.03),u(x,T(x,w+.4),N+1.22),u(b,T(b,w+.4),N+1.22)],k=Ls(R*7+w*13+s),D=Math.floor(k*20)/20,X=D+_/10,z=Math.floor(Ls(R*3+w*5+s)*8),V=z/8+.002,Q=(z+1)/8-.002,tt=255*(1-.14*w/c)*(.9+.1*k);Oe(e,...O,M,[tt,tt,tt],Math.round(254*((s+R*_)/this.route.length)),[D,Q,X,Q,X,V,D,V],Vc([M[0],.55,M[2]]))}if(R%2===0){let w=u(b,T(b,c),0),N=E(c)+1.1,O=Ns(R%4?qe.scacchi:qe.rosso),k=f(b,1),D=[-k[2],0,k[0]],X=(z,V)=>[w[0]+D[0]*z,w[1]+V,w[2]+D[2]*z];i.box(w[0]-.03,w[1]+N-.4,w[2]-.03,w[0]+.03,w[1]+N+2.6,w[2]+.03,[.7,.72,.75]);for(let z=0;z<4;z++){let V=z/4,Q=(z+1)/4,tt=Z=>O[0]+(O[2]-O[0])*Z,yt=6.1+.2*z;i.quad(X(V*1.7,N+1.3),X(Q*1.7,N+1.3),X(Q*1.7,N+2.55),X(V*1.7,N+2.55),k,Mi,yt,[tt(V),O[1],tt(Q),O[3]]),i.quad(X(Q*1.7,N+1.3),X(V*1.7,N+1.3),X(V*1.7,N+2.55),X(Q*1.7,N+2.55),k.map(Z=>-Z),Mi,yt,[tt(Q),O[1],tt(V),O[3]])}}}}barca(t,e,i,s,r,a,o){let c=[-i[2],0,i[0]],l=(g,m,S)=>[e[0]+i[0]*g*s+c[0]*m*r,e[1]+o+S,e[2]+i[2]*g*s+c[2]*m*r],h=[[0,.94,1.7],[.12,1,1.75],[.55,1,2.1],[.8,.7,2.7],[1,.03,3.5]],u=[[250,251,252],[252,252,252],[246,244,238],[250,251,252],[44,70,118]][a%5],f=[252,252,252],d=[74,98,122];for(let g=0;g+1<h.length;g++){let[m,S,T]=h[g],[E,R,b]=h[g+1];for(let x of[-1,1])Oe(t,l(m,x*S*.86,-.3),l(E,x*R*.86,-.3),l(E,x*R,b),l(m,x*S,T),c.map(M=>M*x),u);Oe(t,l(m,-S,T),l(E,-R,b),l(E,R,b),l(m,S,T),[0,1,0],[214,190,156])}Oe(t,l(0,-.8,-.3),l(0,.8,-.3),l(0,.94,1.7),l(0,-.94,1.7),i.map(g=>-g),u);let p=1.9,_=s>34?3:2;for(let g=0;g<_;g++){let m=.14+g*.07,S=.68-g*.13,T=.82-g*.15,E=g===2?1.7:2.25,R=.05,b=(x,M,I,C,L=0)=>{for(let U of[-1,1])Oe(t,l(m-L,U*I,x),l(S+L,U*I,x),l(S-R+L,U*I,M),l(m-L,U*I,M),c.map(w=>w*U),C);Oe(t,l(S+L,-I,x),l(S+L,I,x),l(S-R+L,I,M),l(S-R+L,-I,M),i,C)};b(p,p+E,T,f),b(p+E*.42,p+E*.76,T+.012,d,.002),Oe(t,l(m,-T,p),l(m,T,p),l(m,T,p+E),l(m,-T,p+E),i.map(x=>-x),f),Oe(t,l(m-.002,-T*.8,p+.1),l(m-.002,T*.8,p+.1),l(m-.002,T*.8,p+E*.8),l(m-.002,-T*.8,p+E*.8),i.map(x=>-x),d),Oe(t,l(m-.05,-T-.06,p+E),l(S,-T-.06,p+E),l(S,T+.06,p+E),l(m-.05,T+.06,p+E),[0,1,0],f),p+=E}for(let g of[-1,1])t.box(...l(.34,g*.3,p),i[0],i[2],.07,.3,1.3,[226,230,234]);t.box(...l(.34,0,p+1.3),i[0],i[2],r*.36,.36,.16,[236,239,242]),t.box(...l(.34,0,p+1.46),i[0],i[2],.36,.36,.5,[250,251,252]),t.box(...l(.33,.12,p+1.46),i[0],i[2],.03,.03,1.9,[150,156,162])}semaforo(){let t=this.route,e=5,i=ne(t,e),s=i.width/2+1.2,r=new Ae,a=[.16,.17,.2],o=Ns(qe.arco),c=new Ae;for(let l of[-1,1])r.box(l*s-.22,-.8,-.22,l*s+.22,6.9,.22,a);r.box(-s-.22,5.6,-.3,s+.22,6.95,.3,a),r.quad([-s,5.68,.31],[s,5.68,.31],[s,6.87,.31],[-s,6.87,.31],[0,0,1],Mi,1,o),r.quad([s,5.68,-.31],[-s,5.68,-.31],[-s,6.87,-.31],[s,6.87,-.31],[0,0,-1],Mi,1,o);for(let l=0;l<5;l++){let h=(l-2)*.95;r.box(h-.3,4.35,-.12,h+.3,5.6,.16,[.06,.065,.075]);for(let u of[4.68,5.24])for(let[f,d,p]of[[r,[.26,.05,.05],.168],[c,[1,.12,.08],.176]]){let g=(m,S)=>[h+Math.cos(m/10*2*Math.PI)*S,u+Math.sin(m/10*2*Math.PI)*S,p];for(let m=0;m<10;m+=2)f.quad([h,u,p],g(m,.22),g(m+1,.22),g(m+2,.22),[0,0,1],d)}}this.portale=Ni(r.mesh(this.w.light,this.tex,{lit:.7}),i),this.luci=Ni(c.mesh(this.w.light,this.tex,{lit:0}),i);for(let l of[this.portale,this.luci])this.w.scene.add(l),l.updateMatrixWorld(!0),l.matrixAutoUpdate=!1}schermone(){let t=this.route,e=ne(t,168),i=new Ae,s=4.2,r=s*1.17,a=3.4;this.tela=Ye(384,224,()=>{},4),i.quad([-s,a,.02],[s,a,.02],[s,a+r,.02],[-s,a+r,.02],[0,0,1],Mi,1),i.box(-s-.25,a-.25,-.6,s+.25,a+r+.25,0,[.14,.15,.17]);for(let c of[-2.6,2.6])i.box(c-.14,-.6,-.45,c+.14,a,-.17,[.5,.52,.55]);let o=this.video=Ni(i.mesh(this.w.light,this.tela,{lit:0}),e,e.width/2+7.2);o.rotation.y-=.16,this.w.scene.add(o),o.updateMatrixWorld(!0),o.matrixAutoUpdate=!1}parti(){this.ola=performance.now()}aggiorna(t,e){let i=this.w.festa.value,s=Math.min(1,t.watts/(t.athlete.ftp*1.1));if(i.z+=(.02+.075*s*s-i.z)*.05,this.ola!==null){let a=(e-this.ola)/7e3;a>1?(this.ola=null,i.y=0):(i.x=a%1,i.y=.62*Math.min(1,a*6,(1-a)*4))}this.luci.visible=t.state!=="corsa"&&t.t===0;let r=t.p;if(e-this.quando>990){this.quando=e;for(let a of this.tratti)a.visible=Math.hypot(a.position.x-r.x,a.position.z-r.z)<560;Math.hypot(this.video.position.x-r.x,this.video.position.z-r.z)<320&&br.prototype.schermo.call(this,t)}return!0}dispose(){let t=e=>{e.geometry.dispose(),e.material!==this.w.matObj&&e.material!==this.w.matFolla&&e.material.dispose()};for(let e of this.tratti)this.w.scene.remove(e),e.children.forEach(t);for(let e of[this.portale,this.luci,this.video])this.w.scene.remove(e),t(e);this.tex.dispose(),this.tela.dispose(),this.w.festa.value.set(0,0,.03)}};var _d=["Alma","Bice","Dino","Ettore","Gemma","Gino","Ivo","Lia","Nives","Olmo","Pia","Tullio"],vd=[["#f2c200","#1d1f22",1],["#e9573f","#ffffff",3],["#1e9e8a","#0f3d3a",0],["#ffffff","#c8102e",5],["#7a4fb0","#f3d34a",4],["#0b57a4","#ffffff",1],["#ef8fb0","#3a1c2b",0],["#2b2d31","#e88f2a",6]],yd=["#f1c8a4","#d9a07a","#b97c55","#8a5638","#5d3a28"];function z_(n){let t=new Qe,e={pelle:"#d9a07a",capelli:"#3a2a1e",maglia:"#ffffff",maglia2:"#111111",motivo:2,pantaloni:"#15171a",casco:"#f2f2f0",scarpe:"#f4f4f2",calze:"#ffffff",telaio:"#0b57a4",cerchi:"#26282c",numero:"1"};for(let i of[new Yi(n.shared,e),new Yi(n.shared,e,{ghost:!0})])t.add(i.group);return t.add(...zf(n.light)),t}var Md=n=>!!n.closed&&(n.length<2500||!!n.circuito),Gc=class{constructor(t){Object.assign(this,t),this.look=Oo(this.look,this.athlete);let e=this.athlete;this.bike=new tl({kg:e.kg,cda:Qo(e.cm,e.kg)}),this.S=0,this.t=0,this.giro=0,this.tGiro=0,this.tBest=0,this.corto=Md(this.route),this.state="carico",this.manual=null,this.hrp=new xh,this.lastHr=null,this.watts=0,this.kind=null,this.cad=0,this.lat=1.35,this.flip=1,this.yaw=null,this.draft=0,this.acc=0,this.cam=this.opts.camera||0,this.orbit={a:0,h:0},this.climbs=hh(this.route),this.names=[],this.signs=new Map,this.done=0,this.boost=0,this.plan=this.workout?uh(this.workout,e.ftp):null,this.wt=0,this.seg=-1,this.bias=1,this.giri=0,this.solo=!!this.plan&&dh(this.plan),this.rec=new ph({name:this.route.name,key:this.route.key,km:this.route.length/1e3,workout:this.plan?{name:this.plan.name,segs:this.plan.segs}:null,weight:e.kg,ftp:e.ftp,hrMax:e.hrMax,giro:this.corto?this.route.length:null}),this.prima=0,this.record=this.ghost?.giro||0,this.measured=0,this.camPos=new H,this.camLook=new H}locate(t,e){let i=this.route.length,s,r=1;if(this.route.closed)s=(t%i+i)%i;else{let a=(t%(2*i)+2*i)%(2*i);a<=i?s=a:(s=2*i-a,r=-1)}return ne(this.route,s,e),e.s=s,e.dir=r,r<0&&(e.tx=-e.tx,e.tz=-e.tz,e.grade=-e.grade,e.curv=-e.curv),e}along(t,e){let i=this.p,s=this.route.length,r=i.s+i.dir*t;if(this.route.closed)ne(this.route,r,e);else{let a=Math.max(0,Math.min(s,r));ne(this.route,a,e);let o=r-a;e.x+=e.tx*o,e.z+=e.tz*o}return i.dir<0&&(e.tx=-e.tx,e.tz=-e.tz),e}async start(t){let e=this.world,i=e.scene;await e.start(this.route),this.names=e.names,this.me=new Yi(e.shared,this.look),i.add(this.me.group),this.others=[];let s=this.route.length;for(let l=0;l<(this.opts.compagni|0);l++)this.others.push(this.mate(l,Math.min(s*.4,14+l*30+Math.random()*18)*(this.route.closed&&l%3===2?-.5:1)));this.ghost&&this.insegui(this.ghost),this.props=[];let r=l=>(i.add(l),this.props.push(l),l);this.route.circuito||r(Lc(e.light,this.route,Math.min(14,s*.1),this.route.closed?"PARTENZA E ARRIVO":"PARTENZA",this.route.name)),this.route.closed||r(Lc(e.light,this.route,s-3,"ARRIVO",this.route.name)),this.opts.tifo!==!1&&this.tifa(!0),this.arene=ud(e,this.route,this.athlete.nome),this.route.circuito&&this.arene.push(new Xo(e,this.route,this.athlete.nome)),this.locate(0,this.p={});let a=this.p,o=performance.now(),c=0;for(;;){e.stream(a.x,a.z,a.tx,a.tz),e.integrate(4);let l=[...e.cells.keys()].length;c=Math.max(c,l+(e.missing||0));let h=c>0&&l>=Math.min(c,26)&&(e.orizzonte||performance.now()-o>8e3);if(t?.(Math.min(1,l/Math.min(c||1,26)*.92+(e.orizzonte?.08:0))),h||performance.now()-o>45e3&&l>6)break;if(performance.now()-o>9e4)throw new Error("Le mappe di questa zona non arrivano. Controlla la rete e riprova.");if(this.dead)return;await new Promise(u=>setTimeout(u,30))}for(let l of this.route.zone)e.names.push({name:l.name,from:l.a+4,to:l.b-4});if(this.route.circuito){let l=this.route.ds;for(let[h,u]of Rr[this.route.circuito].curve){let f=u==="Tunnel"?190:42;e.names.push({name:u,from:Math.round((h-f)/l),to:Math.round((h+f*.7)/l),curva:!0})}}e.names.sort((l,h)=>l.from-h.from),this.state="fermo",this.last=performance.now(),this.place(0),this.camera(1,!0)}insegui(t){this.ghost=t,this.gh||(this.gh=new Yi(this.world.shared,this.look,{ghost:!0}),this.world.scene.add(this.gh.group));let e=this.gh.sub;e&&(this.gh.group.remove(e),e.material.map.dispose(),e.material.dispose()),this.gh.sub=t.giro?Mr("Migliore",ah(t.giro)):Mr("Tu",t.label),this.gh.group.add(this.gh.sub),this.ghS=null}mate(t,e){let i=58+Math.random()*24,s=vd[t%vd.length],r=_d[(t*5+Math.floor(Math.random()*3))%_d.length],a=this.athlete.ftp/this.athlete.kg,o=Math.max(1.3,a*(.55+.38*Math.random())),c=()=>Math.random(),l={pelle:yd[Math.floor(c()*yd.length)],capelli:["#1d1713","#3a2a1e","#8a5a2b","#c9a066"][Math.floor(c()*4)],maglia:s[0],maglia2:s[1],motivo:s[2],pantaloni:"#15171a",casco:c()<.5?"#f2f2f0":s[0],scarpe:"#f4f4f2",calze:c()<.5?"#ffffff":"#1c1e21",telaio:["#1d1f22","#c8102e","#e8e9ea","#1e9e8a","#f2c200"][Math.floor(c()*5)],cerchi:"#26282c",corporatura:c()*.7,altezza:c(),numero:String(11+t*7),nome:r.toUpperCase()},h=new Yi(this.world.shared,l),u=Mr(r,`${o.toFixed(1).replace(".",",")} W/kg`);h.group.add(u),this.world.scene.add(h.group);let f=new tl({kg:i,cda:Qo(168,i)});return f.v=0,{r:h,b:f,S:e,name:r,wkg:o,base:o,lane:1+t%3*.45,lat:1.2,cad:82+c()*12,label:u,k:c()*9}}effort(t){let e=this.sensors,i=performance.now(),s=e.read("hr"),r=e.read("power"),a=e.read("speed"),o=e.read("cadence");this.hr=s?s.v:null;let c=0;if(s&&i-(this.hrAt||0)>900&&(this.hrAt=i,this.hrp.push(i/1e3,s.v)),this.manual!==null?(c=this.manual,this.kind="manuale"):r?(c=r.v,this.kind="misurata"):a?(c=a.v>.4?(nl[this.cfg().rullo]||nl.kurt).f(a.v):0,this.kind="dalla velocit\xE0"):s?(c=this.hrp.value(this.athlete,t,o?o.v>15:!0),this.kind="dalla FC"):this.kind=null,this.target=c,this.watts+=(c-this.watts)*Math.min(1,t*(this.kind==="misurata"?5:3)),c===0&&this.watts<3&&(this.watts=0),this.kind==="manuale"&&!s){let u=this.athlete,f=u.hrRest+(u.hrThr-u.hrRest)*(10.8*c/u.kg+3.5)/(10.8*u.ftp/u.kg+3.5);this.demoHr=(this.demoHr??u.hrRest+18)+(Math.min(u.hrMax,Math.max(u.hrRest+14,f))-(this.demoHr??u.hrRest+18))*Math.min(1,t/32)}this.cadReal=o?o.v:null;let l=this.watts<8?0:Math.max(52,91-Math.max(0,this.p?.grade||0)*230+Math.min(8,this.watts/60)),h=o?o.v:l&&this.tc?this.tc:l;this.cad+=(h-this.cad)*Math.min(1,t*4)}frame(t){let e=performance.now();this.passo(t),this.world&&(this.world.lavoro=performance.now()-e)}passo(t){if(this.dead||this.state==="carico")return;let e=Math.min(.25,(t-this.last)/1e3);if(this.last=t,e<=0)return;As.value=t/1e3%3600;let i=this.state!=="pausa";if(i&&this.world.pace(e),!i){this.camera(e),this.world.integrate(1),this.world.render(t/1e3);return}this.effort(e);let s=this.route,r=this.locate(this.S,this.p),a=this.bike;this.state==="fermo"&&this.watts>12&&(this.state="corsa",this.onEvent("via"));let o=0;for(let f of this.others)o=Math.max(o,il(f.S-this.S-1.6,f.lat-this.lat));this.draft+=(o-this.draft)*Math.min(1,e*2);let c=el(s,r.s,a.v,r.dir);if(!s.closed){let f=r.dir>0?s.length-r.s:r.s;c=Math.min(c,Math.sqrt(6+2*2.2*Math.max(0,f-4)))}let l=a.v;a.step(e,this.watts,{grade:r.grade,rho:gh(r.y),type:r.type,draft:this.draft,vmax:c}),this.S+=(l+a.v)/2*e,this.gradeNow=r.grade,this.braking=a.v>c+.3;for(let f of this.others)this.moveMate(f,e);this.place(e),this.camera(e),this.scenery();for(let f of this.arene)f.aggiorna(this,t);let h=a.v>.35;if(this.state==="corsa"&&!h&&this.watts<5&&(this.state="fermo"),this.state==="corsa")for(this.acc+=e;this.acc>=1;)this.acc-=1,this.second();if(t-(this.sent||0)>1e3){this.sent=t;let f=this.along(Math.max(4,a.v*1.5),{}),d=r.dir*f.grade,p=this.goal();if(this.cfg().erg&&p&&p.watts!==null){let _=this.cadReal!==null&&this.cadReal<Math.min(50,(p.cad||90)-12);this.molla=Math.max(0,Math.min(1,(this.molla||0)+(_?.34:-.25))),this.sensors.drive({watts:p.watts*this.bias*(1-.45*this.molla)})}else this.sensors.drive({grade:(d>0?d:d*.5)*this.cfg().pendenza/100})}let u=this.world;t-(this.str||0)>260&&(this.str=t,u.stream(this.p.x,this.p.z,this.p.tx,this.p.tz),u.names.length!==this.nn&&(this.nn=u.names.length,u.names.sort((f,d)=>f.from-d.from))),u.integrate(1),u.render(t/1e3),t-(this.ui||0)>230&&(this.ui=t,this.onTick(this))}goal(){let t=this.plan&&fh(this.plan,this.wt);return t?.cad&&(t.cad=Math.max(30,t.cad+this.giri)),t}second(){this.t++;let t=Date.now()/1e3;this.ts=this.ts&&Math.abs(t-this.ts-1)<3?this.ts+1:Math.round(t);let e=this.p,i=this.route.frame,s=this.goal();this.kind==="misurata"&&this.measured++,(this.hr!==null||this.kind&&this.kind!=="manuale")&&(this.vere=(this.vere||0)+1);let a=s?s.i:-1;this.plan&&(a!==this.seg?(this.seg=a,this.onEvent("blocco",s)):s&&s.left<=4&&s.left>=2&&s.next&&this.onEvent("conto",s.left-1),this.wt++),this.tc=s?.cad||0,this.richiamo(s),this.rec.push({ts:this.ts,d:this.S,lat:i.lat(e.z),lon:i.lon(e.x),alt:e.y,v:this.bike.v,hr:this.hr,w:this.kind?this.watts:NaN,cad:this.cadReal??NaN,g:e.grade,tw:s&&s.watts!==null?s.watts*this.bias:NaN,tc:s?.cad??NaN,seg:s?s.i:NaN}),this.S>=this.route.length&&!this.done&&(this.done=this.t,this.rec.meta.finish=this.t,this.corto||this.onEvent("arrivo",this.t));let o=this.route.length;if(this.corto&&this.S>=(this.giro+1)*o){let c=this.t-1+((this.giro+1)*o-this.prima)/Math.max(1e-6,this.S-this.prima),l=c-this.tGiro,h=this.tGiro,u=!this.tBest||l<this.tBest,f=!!this.record&&l<this.record,d=this.record||this.tBest;this.giro++,this.tGiro=c;for(let p of this.arene)p.parti();u&&(this.tBest=l),(this.opts.fantasma!==!1&&!this.record||f)&&(this.record=l,this.opts.fantasma!==!1&&this.insegui(mh(this.rec.c,{n:this.giro,t0:h,sec:l,metri:o}))),this.ghS=null,this.onEvent("giro",{n:this.giro,t:l,meglio:u&&this.giro>1,record:f,dal:d?l-d:null})}this.prima=this.S,this.t%20===0&&this.onEvent("salva")}richiamo(t){let e=t&&t.watts===null&&t.cad&&this.cadReal!==null&&this.wt-t.seg.from>8?this.cadReal-t.cad:0;this.fuori=Math.abs(e)>5?(this.fuori||0)+1:0,this.fuori>=10&&this.t-(this.detto??-99)>=25&&t.left>6&&(this.detto=this.t,this.onEvent("giri",{su:e<0,cad:t.cad}))}moveMate(t,e){let i=this.locate(t.S,t.p||={}),s=t.S-this.S;t.k+=e*.12;let r=1+.13*Math.sin(t.k)+Math.max(0,i.grade)*2.2-Math.max(0,-i.grade)*5,a=t.base*t.b.kg*Math.max(.05,r),o=il(-s-1.6,0),c=el(this.route,i.s,t.b.v,i.dir);if(this.state==="fermo"&&this.t===0&&(a=0,t.b.v=0),t.b.step(e,a,{grade:i.grade,rho:1.18,type:i.type,draft:o,vmax:c}),t.S+=t.b.v*e,Math.abs(s)>420){let p=s>0?-1:1;t.S=this.S+p*(240+Math.random()*120),t.S<0&&(t.S=this.S+300),t.base=Math.max(1.2,Math.min(5.5,this.watts/this.athlete.kg*(p>0?.8:1.16)||t.wkg)),t.b.v=this.bike.v}let l=t.lane;for(let p of[...this.others,{S:this.S,lat:this.lat}])if(p!==t){let _=p.S-t.S;_>0&&_<5&&Math.abs(p.lat-t.lat)<.8&&(l=p.lat-1.05)}t.lat+=(Math.max(-.4,l)-t.lat)*Math.min(1,e*.9);let h=(i.width||6)/2,u=Math.min(t.lat,h-.45),f=Math.abs(s)>260;if(t.r.group.visible=!f,f)return;let d=Math.max(-.5,Math.min(.5,-Math.atan(t.b.v**2*i.curv/9.81)));t.r.pose(e,t.b.v,a<30?0:t.cad-Math.max(0,i.grade)*160,i.grade>.085?.7+.3*Math.sin(t.k*2):0),t.r.place(i.x-i.tz*u,i.y,i.z+i.tx*u,i.tx,i.tz,i.grade,d),t.label.visible=Math.abs(s)<45&&s>-3,t.r.shadow.visible=Math.abs(s)<60,t.r.lontano(Math.abs(s)>16)}place(t){let e=this.locate(this.S,this.p),i=this.bike,s=(e.width||6)/2;e.dir!==this.flip&&(this.flip=e.dir,this.lat=-this.lat,this.turn=1);let r=Math.min(1.35,s-.5);for(let f of this.others){let d=f.S-this.S;d>.2&&d<6&&Math.abs(f.lat-this.lat)<.75&&i.v>f.b.v+.35&&(r=f.lat-1)}this.lat+=(r-this.lat)*Math.min(1,t*(this.turn?1.5:1));let a=e.x-e.tz*this.lat,o=e.z+e.tx*this.lat,c=e.tx,l=e.tz;if(this.turn){this.turn=Math.max(0,this.turn-t/1.9);let f=Math.PI*this.turn*this.turn,d=Math.cos(f),p=Math.sin(f);[c,l]=[e.tx*d-e.tz*p,e.tz*d+e.tx*p],this.turn||(this.turn=0)}let h=Math.max(-.55,Math.min(.55,-Math.atan(i.v*i.v*e.curv/9.81)));this.lean=(this.lean||0)+(h-(this.lean||0))*Math.min(1,t*4+(t?0:1));let u=e.grade>.09&&this.watts>this.athlete.ftp*.7||this.watts>this.athlete.ftp*1.55?1:0;if(this.me.pose(t,i.v,this.cad,u),this.me.place(a,e.y,o,c,l,e.grade,this.lean),this.pos={x:a,y:e.y,z:o,tx:c,tz:l},this.gh){let f=this.ghostAt(this.t+this.acc);if(f===null)this.gh.group.visible=!1;else{let d=Math.max(0,(this.ghostAt(this.t+this.acc+2)??f)-f)/2;this.ghS=(this.ghS??f)+(f-(this.ghS??f))*Math.min(1,t*3);let p=this.locate(this.ghS,this.gq||={});this.gh.group.visible=Math.abs(this.ghS-this.S)<300,this.gh.pose(t,d,d>1?84:0),this.gh.place(p.x-p.tz*(this.lat-.95),p.y,p.z+p.tx*(this.lat-.95),p.tx,p.tz,p.grade,0),this.gapGhost=this.S-this.ghS}}}ghostAt(t){let e=this.ghost,i=e.t.length,s=0;if(e.giro)t=Math.max(0,t-this.tGiro),s=Math.floor(t/e.giro),t-=s*e.giro,s=(s+this.giro)*this.route.length;else if(t>=e.t[i-1])return null;let r=0,a=i-1;for(;a-r>1;){let c=r+a>>1;e.t[c]<=t?r=c:a=c}let o=(t-e.t[r])/Math.max(1e-6,e.t[a]-e.t[r]);return s+e.d[r]-e.d[0]+(e.d[a]-e.d[r])*o}camera(t,e=!1){let i=this.p,s=this.world.camera,r=this.lat,a=this.cp||=new H,o=this.cq||=new H,c=this.cA||={},l=this.pos||{x:i.x,y:i.y,z:i.z,tx:i.tx,tz:i.tz},h=54,u=6;if(!this.dragging){let m=Math.exp(-t*.55);this.orbit.a*=m,this.orbit.h*=m}let f=!!this.turn,d=(m,S,T,E)=>{this.along(m,c),E.set(c.x-c.tz*S,c.y+T,c.z+c.tx*S)};if(Math.abs(this.orbit.a)>.02||this.orbit.h>.05||f){let m=this.orbit.a,S=2+this.orbit.h*5,T=5.4+this.orbit.h*5,E=Math.cos(m),R=Math.sin(m),b=l.tx*E-l.tz*R,x=l.tz*E+l.tx*R;a.set(l.x-b*T,l.y+S,l.z-x*T),o.set(l.x+b*2,l.y+1.1,l.z+x*2),u=8}else this.cam===0?(d(-5.3,r,2.15,a),d(11,r,1.15,o)):this.cam===1?(d(-12,r*.4,6.2,a),d(15,r*.6,.2,o)):this.cam===2?(a.set(l.x-l.tx*.3,l.y+1.43,l.z-l.tz*.3),d(12,r,.55,o),h=68,u=14):this.cam===3?(a.set(l.x-l.tz*3.6+l.tx*.7,l.y+1.5,l.z+l.tx*3.6+l.tz*.7),o.set(l.x+l.tx*.5,l.y+.92,l.z+l.tz*.5),u=12,(i.width||6)<5.4&&a.lerp(o,.18)):(d(4.6,r-.5,1.55,a),o.set(l.x,l.y+1,l.z),u=9);let p=e?1:1-Math.exp(-t*u),_=this.camPos.distanceToSquared(a)>900;if(_?(this.camPos.copy(a),this.camLook.copy(o)):(this.camPos.lerp(a,p),this.camLook.lerp(o,p)),!e&&t&&!_){let m=this.bike.v*t*(1-p);this.camPos.x+=l.tx*m,this.camPos.z+=l.tz*m,this.camLook.x+=l.tx*m,this.camLook.z+=l.tz*m}s.position.copy(this.camPos),s.lookAt(this.camLook);let g=h+Math.min(9,this.bike.v*.45)+(s.aspect<1?14:0);Math.abs(s.fov-g)>.05&&(s.fov+=(g-s.fov)*Math.min(1,t*2+(e?1:0)),s.updateProjectionMatrix()),this.me&&(this.me.firstPerson=this.cam===2&&Math.abs(this.orbit.a)<=.02&&this.orbit.h<=.05&&!f)}tifa(t){this.tifo?.dispose(),this.tifo=t?new Ho(this.world,this.route,this.athlete.nome):null,t&&this.p&&this.tifo.aggiorna(this.p.s,this.p.dir)}scenery(){this.tifo?.aggiorna(this.p.s,this.p.dir);let t=this.route.length,e=this.world.scene,i=this.p.s,s=Math.floor(this.S/40)*this.p.dir;if(s!==this.sceneAt){this.sceneAt=s;for(let r=1;r*1e3<t-80;r++){let a=Math.abs(r*1e3-i),o=this.signs.get(r);if(a<330&&!o){let c=ne(this.route,r*1e3).y,l=Math.max(0,Math.min(t,r*1e3+this.p.dir*1e3)),h=(ne(this.route,l).y-c)/Math.max(1,Math.abs(l-r*1e3)),u=Bf(this.world.light,this.route,r*1e3,this.p.dir>0?r:Math.round(t/1e3-r),h,this.p.dir);u.dir=this.p.dir,e.add(u),this.signs.set(r,u)}else o&&(a>420||o.dir!==this.p.dir)&&(e.remove(o),Pc(o),this.signs.delete(r))}}}street(){let t=this.p.i,e=Math.max(1,Math.round(4/this.route.ds));for(let s of this.names){if(s.from>t+4*e)break;t>=s.from-6*e&&t<=s.to+10*e&&(this.lastStreet=s)}let i=this.lastStreet;return i&&t<=i.to+40*e&&t>=i.from-40*e?i:null}pause(){this.state!=="pausa"&&(this.back=this.state,this.state="pausa",this.molla=1,this.sensors.libera())}resume(){this.state==="pausa"&&(this.state=this.back,this.last=performance.now())}skip(){let t=this.goal();t&&(this.wt=t.seg.to)}finish(){let t=this.rec.n,e=this.rec.meta;return e.power=t&&this.measured>t*.9?"misurata":this.rec.c.w.some(Number.isFinite)?"stimata":null,e.how=this.kind,e.vera=(this.vere||0)>t/2,e.laps=this.S/this.route.length,this.rec.pack()}dispose(){this.dead=!0,this.sensors.libera();let t=this.world.scene;for(let e of[this.me,this.gh,...(this.others||[]).map(i=>i.r)])e&&(t.remove(e.group),e.dispose());for(let e of[...this.props||[],...this.signs.values()])e&&(t.remove(e),Pc(e));this.tifo?.dispose();for(let e of this.arene||[])e.dispose();this.world.clear()}};var Td={};Pd(Td,{hide:()=>W_,init:()=>H_,render:()=>Ed,show:()=>G_});var k_={pelle:["Pelle",["#f5d3b3","#e8b48c","#d9a07a","#b97c55","#8a5638","#5d3a28"]],capelli:["Capelli",["#1d1713","#3a2a1e","#7a4d28","#c9a066","#a8452a","#a9a9a6"]],maglia:["Maglia",["#ffffff","#111111","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],maglia2:["Secondo colore",["#111111","#ffffff","#c8102e","#0b57a4","#1e9e8a","#007a4b","#f2c200","#ef8fb0","#7a4fb0"],1],pantaloni:["Pantaloncini",["#15171a","#ffffff","#0f2f5c","#5a1420","#24483a"],1],casco:["Casco",["#f2f2f0","#15171a","#c8102e","#0b57a4","#f2c200","#1e9e8a"],1],scarpe:["Scarpe",["#f4f4f2","#15171a","#c8102e","#f2c200"],1],calze:["Calze",["#ffffff","#15171a","#c8102e","#0b57a4","#f2c200"],1],occhiali:["Occhiali",["#1d232b","#a03a1e","#1f5f8a","#2c7a4b"]],telaio:["Telaio",["#0b57a4","#15171a","#f2f2f0","#c8102e","#1e9e8a","#f2c200","#7a4fb0","#8d9399"],1],cerchi:["Cerchi",["#26282c","#b9bec3","#c8102e","#0b57a4"],1]},Sd=["Tinta unita","Fascia","Righe","Met\xE0 e met\xE0","Banda obliqua","Pois","Spalle a contrasto"],V_=(n,t)=>[`<rect width="50" height="50" fill="${n}"/>`,`<rect width="50" height="50" fill="${n}"/><rect y="18" width="50" height="14" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[4,18,32,46].map(e=>`<rect x="${e}" width="7" height="50" fill="${t}"/>`).join("")}`,`<rect width="25" height="50" fill="${n}"/><rect x="25" width="25" height="50" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/><path d="M0 34L50 2V20L0 52z" fill="${t}"/>`,`<rect width="50" height="50" fill="${n}"/>${[[12,12],[38,12],[25,25],[12,38],[38,38]].map(([e,i])=>`<circle cx="${e}" cy="${i}" r="6" fill="${t}"/>`).join("")}`,`<rect width="50" height="50" fill="${n}"/><rect width="50" height="20" fill="${t}"/>`],Wc,xe=null,qo=0,Yo=!1,Zo=()=>Oo($i.get("look"),$i.get("atleta"));function H_(n){Wc=n}function bd(){let n=$i.get("look"),t=$i.get("atleta"),e=on("#garage");e.innerHTML="";let i=l=>{$i.patch("look",l),xe?.r.setLook(Zo()),bd()},s=(l,h)=>{let u=di(`<div class="tinta"><span>${l}</span><div></div></div>`);return u.lastChild.append(...h),e.append(u),u},r=di(`<input type="text" maxlength="14" placeholder="Il tuo nome" value="${wr(t.nome)}" aria-label="Nome" autocomplete="off">`);r.onchange=()=>{$i.patch("atleta",{nome:r.value.trim(),anonimo:!r.value.trim()}),i({})},s("Nome",[r]).querySelector("div").append(di(`<small class="tenue">Lo trovi sui cartelloni, sull'asfalto e sulla schiena della maglia.</small>`));let a=di(`<input type="text" maxlength="14" placeholder="Nessuna scritta" value="${wr(n.nome??t.nome)}" aria-label="Nome sulla maglia" autocomplete="off">`);a.onchange=()=>{let l=a.value.trim();i({nome:l.toUpperCase()===(t.nome||"").toUpperCase()?null:l})},s("Nome sulla maglia",[a]);let o=di(`<input type="text" maxlength="3" inputmode="numeric" value="${wr(n.numero)}" aria-label="Numero" style="width:96px">`);o.onchange=()=>i({numero:o.value.replace(/\D/g,"")}),s("Numero",[o]);let c=di('<div class="motivi"></div>');V_(n.maglia,n.maglia2).forEach((l,h)=>{let u=di(`<button type="button" aria-label="${Sd[h]}" title="${Sd[h]}" aria-pressed="${n.motivo===h}"><svg viewBox="0 0 50 50">${l}</svg></button>`);u.onclick=()=>i({motivo:h}),c.append(u)}),s("Disegno maglia",[c]);for(let[l,[h,u,f]]of Object.entries(k_)){let d=di('<div class="campioni"></div>');for(let p of u){let _=di(`<button type="button" style="--t:${p}" aria-label="${h} ${p}" aria-pressed="${n[l]===p}"></button>`);_.onclick=()=>i({[l]:p}),d.append(_)}if(f){let p=di(`<input type="color" value="${n[l]}" aria-label="${h}, altro colore">`);p.onchange=()=>i({[l]:p.value}),d.append(p)}s(h,[d])}for(let[l,h]of[["corporatura","Corporatura"],["altezza","Statura"]]){let u=di(`<input type="range" min="0" max="1" step="0.05" value="${n[l]}" aria-label="${h}">`);u.oninput=()=>{$i.patch("look",{[l]:+u.value}),xe?.r.setLook(Zo())},s(h,[u])}}function G_(){bd();let n=Wc.world();if(Yo=!0,on("#menu").classList.add("vetro"),on("#gl").classList.remove("spento"),!xe){let i=new dn,s=new Yi(n.shared,Zo());i.add(s.group);let r={uA:{value:new H(.8,.83,.85)},uB:{value:new H(.62,.66,.69)}},a=new ue(new nr(40,48).rotateX(-Math.PI/2),new ye({glslVersion:ri,uniforms:r,vertexShader:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec3 vP; uniform vec3 uA,uB; out vec4 o; void main(){ float r=length(vP.xz); vec3 c=mix(vec3(.50,.51,.53),uA,smoothstep(1.7,1.74,r)); float d=abs(vP.x+1.05); c=mix(c,vec3(.95),step(d,.06)*step(r,1.7)); c*=1.-.10*exp(-r*r*1.6); o=vec4(mix(c,uA,smoothstep(4.,16.,r)),1.); }"}));i.add(a),xe={s:i,r:s,cam:new De(34,1,.1,80),a:.75,h:.32,va:.25};let o=on("#vetrina"),c=null;o.onpointerdown=l=>{c=[l.clientX,l.clientY],o.setPointerCapture(l.pointerId),xe.va=0},o.onpointermove=l=>{c&&(xe.a-=(l.clientX-c[0])*.009,xe.h=Math.max(.05,Math.min(1.2,xe.h+(l.clientY-c[1])*.005)),c=[l.clientX,l.clientY])},o.onpointerup=o.onpointercancel=()=>{c=null}}xe.r.setLook(Zo()),xe.light=n.lightName,n.setLight("giorno");let t=performance.now(),e=i=>{if(!Yo||(qo=requestAnimationFrame(e),i-t<30))return;let s=Math.min(.05,(i-t)/1e3);t=i,Ed(n,s)};cancelAnimationFrame(qo),qo=requestAnimationFrame(e)}function Ed(n,t){let e=n.renderer,i=on("#vetrina").getBoundingClientRect(),s=innerHeight;xe.a+=xe.va*t,xe.r.pose(t,7,74),xe.r.place(0,0,0,0,-1,0,0);let r=4.5,a=xe.cam;a.aspect=i.width/i.height,a.fov=a.aspect<.9?46:34,a.position.set(Math.sin(xe.a)*r*Math.cos(xe.h),.85+Math.sin(xe.h)*r,Math.cos(xe.a)*r*Math.cos(xe.h)),a.lookAt(0,.84,0),a.updateProjectionMatrix(),e.setScissorTest(!1),e.setClearColor(13423833,1),e.setViewport(i.left,s-i.bottom,i.width,i.height),e.clear(!0,!0,!0),e.render(xe.s,a),e.setViewport(0,0,innerWidth,innerHeight)}function W_(){Yo&&(Yo=!1,cancelAnimationFrame(qo),on("#menu").classList.remove("vetro"),on("#gl").classList.add("spento"),Wc.world().setLight($i.get("corsa").luce))}export{Gc as Ride,zc as World,Td as ciclista,Md as corto,id as disegniTifo,z_ as provini};
