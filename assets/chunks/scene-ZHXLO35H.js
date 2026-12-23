import{a as rp,b as sp,c as op,d as hh,e as ap,f as lp,g as fh}from"./chunk-TN5FIDOZ.js";var Op=0,Gh=1,Up=2;var pa=1,Bp=2,fo=3,qr=0,Xn=1,Ki=2,vs=0,po=1,Hh=2,Wh=3,Xh=4,kp=5;var ys=100,zp=101,Vp=102,Gp=103,Hp=104,Wp=200,Xp=201,qp=202,Yp=203,qh=204,Yh=205,$p=206,Kp=207,Zp=208,Jp=209,Qp=210,jp=211,em=212,tm=213,nm=214,Bl=0,kl=1,zl=2,so=3,Vl=4,Gl=5,Hl=6,Wl=7,$h=0,im=1,rm=2,Zi=0,Kh=1,Zh=2,Jh=3,Qh=4,jh=5,ef=6,tf=7;var nf=300,Ss=301,mo=302,Sc=303,Mc=304,Xl=1e3,Yi=1001,ql=1002,_n=1003,sm=1004;var ma=1005;var xn=1006,bc=1007;var _r=1008;var pi=1009,rf=1010,sf=1011,go=1012,Tc=1013,Bi=1014,ki=1015,zi=1016,Ec=1017,wc=1018,Ms=1020,of=35902,af=35899,lf=1021,cf=1022,Vi=1023,dr=1026,xr=1027,uf=1028,Ac=1029,Yr=1030,Cc=1031;var Rc=1033,ga=33776,_a=33777,xa=33778,va=33779,Pc=35840,Ic=35841,Dc=35842,Lc=35843,Nc=36196,Fc=37492,Oc=37496,Uc=37488,Bc=37489,ya=37490,kc=37491,zc=37808,Vc=37809,Gc=37810,Hc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,$c=37816,Kc=37817,Zc=37818,Jc=37819,Qc=37820,jc=37821,eu=36492,tu=36494,nu=36495,iu=36283,ru=36284,Sa=36285,su=36286;var Jo=2300,Yl=2301,Ol=2302,Fh=2303,Oh=2400,Uh=2401,Bh=2402;var om=3200;var hf=0,am=1,vr="",ui="srgb",Qo="srgb-linear",jo="linear",Pt="srgb";var Ul=7680;var lm=519,cm=512,um=513,hm=514,ff=515,fm=516,dm=517,df=518,pf=519,pm=35044;var mf="300 es",Ti=2e3,ea=2001;function L_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function N_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ta(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function mm(){let r=ta("canvas");return r.style.display="block",r}var cp={},oo=null;function gf(...r){let e="THREE."+r.shift();oo?oo("log",e,...r):console.log(e,...r)}function gm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function qe(...r){r=gm(r);let e="THREE."+r.shift();if(oo)oo("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Qe(...r){r=gm(r);let e="THREE."+r.shift();if(oo)oo("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Zo(...r){let e=r.join(" ");e in cp||(cp[e]=!0,qe(...r))}function _m(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var xm={[Bl]:Bl,[zl]:Hl,[Vl]:Vl,[so]:Gl,[kl]:kl,[Hl]:zl,[Wl]:Wl,[Gl]:so},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,$l=180/Math.PI;function Ma(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function xt(r,e,t){return Math.max(e,Math.min(t,r))}function F_(r,e){return(r%e+e)%e}function ph(r,e,t){return(1-t)*r+t*e}function vm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function _f(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O_(r,e){if(e.constructor===Float32Array)return r;let t=_f(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function U_(r,e){if(e.constructor===Float32Array)return r;let t=_f(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var vt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(d!==_||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*_;p<0&&(h=-h,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-a*f,e[t+2]=c*m+u*f+a*h-l*d,e[t+3]=u*m-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new K,up=new hi,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=i[0],p=i[3],g=i[6],v=i[1],T=i[4],y=i[7],M=i[2],w=i[5],x=i[8];return s[0]=o*_+a*v+l*M,s[3]=o*p+a*T+l*w,s[6]=o*g+a*y+l*x,s[1]=c*_+u*v+d*M,s[4]=c*p+u*T+d*w,s[7]=c*g+u*y+d*x,s[2]=h*_+f*v+m*M,s[5]=h*p+f*T+m*w,s[8]=h*g+f*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return Zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return Zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new tt,hp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B_(){let r={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pt&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(i.r=ro(i.r),i.g=ro(i.g),i.b=ro(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vr?jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qo]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:hp,fromXYZ:fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:hp,fromXYZ:fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),r}var _t=B_();function fr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ro(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Xs,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=ta("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k_=0,ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=Ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_h(i[o].image)):s.push(_h(i[o]))}else s=_h(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function _h(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Kl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var z_=0,xh=new K,Wn=class r extends $i{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Yi,i=Yi,s=xn,o=_r,a=Vi,l=pi,c=r.DEFAULT_ANISOTROPY,u=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Ma(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=nf;Wn.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(f+1)/2,M=(g+1)/2,w=(u+h)/4,x=(d+_)/4,S=(m+p)/4;return T>y&&T>M?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=w/n,s=x/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=w/i,s=S/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=S/s),this.set(n,i,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Wn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends Wn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends Wn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,d,h,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,d,h,f,m,_,p)}set(e,t,n,i,s,o,a,l,c,u,d,h,f,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/qs.setFromMatrixColumn(e,0).length(),s=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V_,e,G_)}lookAt(e,t,n){let i=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Lr.crossVectors(n,li),Lr.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Lr.crossVectors(n,li)),Lr.normalize(),fl.crossVectors(li,Lr),i[0]=Lr.x,i[4]=fl.x,i[8]=li.x,i[1]=Lr.y,i[5]=fl.y,i[9]=li.y,i[2]=Lr.z,i[6]=fl.z,i[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],T=n[7],y=n[11],M=n[15],w=i[0],x=i[4],S=i[8],P=i[12],C=i[1],F=i[5],O=i[9],q=i[13],D=i[2],Y=i[6],$=i[10],G=i[14],le=i[3],J=i[7],I=i[11],ne=i[15];return s[0]=o*w+a*C+l*D+c*le,s[4]=o*x+a*F+l*Y+c*J,s[8]=o*S+a*O+l*$+c*I,s[12]=o*P+a*q+l*G+c*ne,s[1]=u*w+d*C+h*D+f*le,s[5]=u*x+d*F+h*Y+f*J,s[9]=u*S+d*O+h*$+f*I,s[13]=u*P+d*q+h*G+f*ne,s[2]=m*w+_*C+p*D+g*le,s[6]=m*x+_*F+p*Y+g*J,s[10]=m*S+_*O+p*$+g*I,s[14]=m*P+_*q+p*G+g*ne,s[3]=v*w+T*C+y*D+M*le,s[7]=v*x+T*F+y*Y+M*J,s[11]=v*S+T*O+y*$+M*I,s[15]=v*P+T*q+y*G+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*f-c*h,T=a*f-c*d,y=a*h-l*d,M=o*f-c*u,w=o*h-l*u,x=o*d-a*u;return t*(_*v-p*T+g*y)-n*(m*v-p*M+g*w)+i*(m*T-_*M+g*x)-s*(m*y-_*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,T=t*l-i*o,y=t*c-s*o,M=n*l-i*a,w=n*c-s*a,x=i*c-s*l,S=u*_-d*m,P=u*p-h*m,C=u*g-f*m,F=d*p-h*_,O=d*g-f*_,q=h*g-f*p,D=v*q-T*O+y*F+M*C-w*P+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return e[0]=(a*q-l*O+c*F)*Y,e[1]=(i*O-n*q-s*F)*Y,e[2]=(_*x-p*w+g*M)*Y,e[3]=(h*w-d*x-f*M)*Y,e[4]=(l*C-o*q-c*P)*Y,e[5]=(t*q-i*C+s*P)*Y,e[6]=(p*y-m*x-g*T)*Y,e[7]=(u*x-h*y+f*T)*Y,e[8]=(o*O-a*C+c*S)*Y,e[9]=(n*C-t*O-s*S)*Y,e[10]=(m*w-_*y+g*v)*Y,e[11]=(d*y-u*w-f*v)*Y,e[12]=(a*P-o*F-l*S)*Y,e[13]=(t*F-n*P+i*S)*Y,e[14]=(_*T-m*M-p*v)*Y,e[15]=(u*M-d*T+h*v)*Y,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,m=s*d,_=o*u,p=o*d,g=a*d,v=l*c,T=l*u,y=l*d,M=n.x,w=n.y,x=n.z;return i[0]=(1-(_+g))*M,i[1]=(f+y)*M,i[2]=(m-T)*M,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(h+g))*w,i[6]=(p+v)*w,i[7]=0,i[8]=(m+T)*x,i[9]=(p-v)*x,i[10]=(1-(h+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=qs.set(i[0],i[1],i[2]).length(),a=qs.set(i[4],i[5],i[6]).length(),l=qs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ni.copy(this);let c=1/o,u=1/a,d=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,t.setFromRotationMatrix(Ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Ti,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Ti)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ea)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Ti,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Ti)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===ea)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new K,Ni=new Gt,V_=new K(0,0,0),G_=new K(1,1,1),Lr=new K,fl=new K,li=new K,dp=new Gt,pp=new hi,kr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pp.setFromEuler(this),this.setFromQuaternion(pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H_=0,mp=new K,Ys=new hi,ar=new Gt,dl=new K,Xo=new K,W_=new K,X_=new hi,gp=new K(1,0,0),_p=new K(0,1,0),xp=new K(0,0,1),vp={type:"added"},q_={type:"removed"},$s={type:"childadded",child:null},vh={type:"childremoved",child:null},In=class r extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new K,t=new kr,n=new hi,i=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new tt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(gp,e)}rotateY(e){return this.rotateOnAxis(_p,e)}rotateZ(e){return this.rotateOnAxis(xp,e)}translateOnAxis(e,t){return mp.copy(e).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gp,e)}translateY(e){return this.translateOnAxis(_p,e)}translateZ(e){return this.translateOnAxis(xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dl.copy(e):dl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Xo,dl,this.up):ar.lookAt(dl,Xo,this.up),this.quaternion.setFromRotationMatrix(ar),i&&(ar.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(ar),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),$s.child=e,this.dispatchEvent($s),$s.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q_),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,W_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,X_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new K(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _s=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y_={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},pl={h:0,s:0,l:0};function yh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=_t.workingColorSpace){if(e=F_(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yh(o,s,e+1/3),this.g=yh(o,s,e),this.b=yh(o,s,e-1/3)}return _t.colorSpaceToWorking(this,i),this}setStyle(e,t=ui){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=ym[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return _t.workingToColorSpace(Pn.copy(this),e),Math.round(xt(Pn.r*255,0,255))*65536+Math.round(xt(Pn.g*255,0,255))*256+Math.round(xt(Pn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,s=Pn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ui){_t.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(pl);let n=ph(Nr.h,pl.h,t),i=ph(Nr.s,pl.s,t),s=ph(Nr.l,pl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ke;Ke.NAMES=ym;var ra=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new K,lr=new K,Sh=new K,cr=new K,Ks=new K,Zs=new K,yp=new K,Mh=new K,bh=new K,Th=new K,Eh=new Yt,wh=new Yt,Ah=new Yt,Br=class r{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fi.subVectors(i,t),lr.subVectors(n,t),Sh.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(lr),l=Fi.dot(Sh),c=lr.dot(lr),u=lr.dot(Sh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(o,cr.y),l.addScaledVector(a,cr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Eh.setScalar(0),wh.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Eh,s.x),o.addScaledVector(wh,s.y),o.addScaledVector(Ah,s.z),o}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),lr.subVectors(e,t),Fi.cross(lr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Fi.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ks.subVectors(i,n),Zs.subVectors(s,n),Mh.subVectors(e,n);let l=Ks.dot(Mh),c=Zs.dot(Mh);if(l<=0&&c<=0)return t.copy(n);bh.subVectors(e,i);let u=Ks.dot(bh),d=Zs.dot(bh);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ks,o);Th.subVectors(e,s);let f=Ks.dot(Th),m=Zs.dot(Th);if(m>=0&&f<=m)return t.copy(s);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Zs,a);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return yp.subVectors(s,i),a=(d-u)/(d-u+(f-m)),t.copy(i).addScaledVector(yp,a);let g=1/(p+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Ks,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(s,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),gl.subVectors(this.max,qo),Js.subVectors(e.a,qo),Qs.subVectors(e.b,qo),js.subVectors(e.c,qo),Fr.subVectors(Qs,Js),Or.subVectors(js,Qs),ds.subVectors(Js,js);let t=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-ds.z,ds.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,ds.z,0,-ds.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-ds.y,ds.x,0];return!Ch(t,Js,Qs,js,gl)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,Js,Qs,js,gl))?!1:(_l.crossVectors(Fr,Or),t=[_l.x,_l.y,_l.z],Ch(t,Js,Qs,js,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new K,new K,new K,new K,new K,new K,new K,new K],Oi=new K,ml=new zr,Js=new K,Qs=new K,js=new K,Fr=new K,Or=new K,ds=new K,qo=new K,gl=new K,_l=new K,ps=new K;function Ch(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ps.fromArray(r,s);let a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new K,xl=new vt,$_=0,Et=class extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pm,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?_f(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):O_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):U_(e,this.array)}};var sa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},K_=new zr,Yo=new K,Rh=new K,Vr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Yo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Rh)),this.expandByPoint(Yo.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Z_=0,bi=new Gt,Ph=new In,eo=new K,ci=new zr,$o=new zr,gn=new K,sn=class r extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L_(e)?oa:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ci.min,$o.min),ci.expandByPoint(gn),gn.addVectors(ci.max,$o.max),ci.expandByPoint(gn)):(ci.expandByPoint($o.min),ci.expandByPoint($o.max))}ci.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),gn.add(eo)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new K,l[P]=new K;let u=new K,d=new K,h=new K,f=new vt,m=new vt,_=new vt,p=new K,g=new K;function v(P,C,F){c[P]=c[C]=c[F]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,F),d.sub(u),h.sub(u),m.sub(f),_.sub(f);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(O),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(O),a[P].add(p),a[C].add(p),a[F].add(p),l[P].add(g),l[C].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let F=T[P],O=F.start,q=F.count;for(let D=O,Y=O+q;D<Y;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new K,M=new K,w=new K,x=new K;function S(P){w.fromBufferAttribute(i,P),x.copy(w);let C=a[P];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(x,C);let O=M.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new K,s=new K,o=new K,a=new K,l=new K,c=new K,u=new K,d=new K;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[m++]=c[f++]}return new Et(h,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ih=new K,J_=new K,Q_=new tt,Ui=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ih.subVectors(n,t).cross(J_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ih),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q_.getNormalMatrix(e),i=this.coplanarPoint(Ih).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j_=0,pr=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Ma(),this.name="",this.type="Material",this.blending=po,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hr=new K,Dh=new K,vl=new K,yl=new K,co=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Dh.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),yl.copy(this.origin).sub(Dh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=yl.dot(this.direction),l=-yl.dot(vl),c=yl.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=s*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Dh).addScaledVector(vl,h),f}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);let n=hr.dot(this.direction),i=hr.dot(hr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(u),x,S,P,C,F,O,q,D,Y,$,G,le;if(y>=M&&y>=w?(P=l,O=d,Y=m,le=g,l>=0?(x=c,S=u,C=h,F=f,q=_,D=p,$=v,G=T):(x=u,S=c,C=f,F=h,q=p,D=_,$=T,G=v)):M>=w?(P=c,O=h,Y=_,le=v,c>=0?(x=u,S=l,C=f,F=d,q=p,D=m,$=T,G=g):(x=l,S=u,C=d,F=f,q=m,D=p,$=g,G=T)):(P=u,O=f,Y=p,le=T,u>=0?(x=l,S=c,C=d,F=h,q=m,D=_,$=g,G=v):(x=c,S=l,C=h,F=d,q=_,D=m,$=v,G=g)),P===0)return null;let J=x/P,I=S/P,ne=1/P,Re=C-J*O,Oe=F-I*O,ee=q-J*Y,ge=D-I*Y,be=$-J*le,Ce=G-I*le,ye=be*ge-Ce*ee,De=Re*Ce-Oe*be,St=ee*Oe-ge*Re;if(i){if(ye<0||De<0||St<0)return null}else if((ye<0||De<0||St<0)&&(ye>0||De>0||St>0))return null;let Ie=ye+De+St;if(Ie===0)return null;let Ve=ne*(ye*O+De*Y+St*le);return(Ie>0?Ve<0:Ve>0)?null:this.at(Ve/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ql=class extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sp=new Gt,ms=new co,Sl=new Vr,Mp=new K,Ml=new K,bl=new K,Tl=new K,Lh=new K,El=new K,bp=new K,wl=new K,ti=class extends In{constructor(e=new sn,t=new Ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){El.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Lh.fromBufferAttribute(d,e),o?El.addScaledVector(Lh,u):El.addScaledVector(Lh.sub(t),u))}t.add(El)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(Sl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Sl,Mp)===null||ms.origin.distanceToSquared(Mp)>(e.far-e.near)**2))&&(Sp.copy(s).invert(),ms.copy(e.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=Al(this,g,e,n,c,u,d,w,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=a.getX(p),T=a.getX(p+1),y=a.getX(p+2);i=Al(this,o,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let w=y,x=y+1,S=y+2;i=Al(this,g,e,n,c,u,d,w,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=p,T=p+1,y=p+2;i=Al(this,o,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function ex(r,e,t,n,i,s,o,a){let l;if(e.side===Xn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===qr,a),l===null)return null;wl.copy(a),wl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:r}}function Al(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ml),r.getVertexPosition(l,bl),r.getVertexPosition(c,Tl);let u=ex(r,e,t,n,Ml,bl,Tl,bp);if(u){let d=new K;Br.getBarycoord(bp,Ml,bl,Tl,d),i&&(u.uv=Br.getInterpolatedAttribute(i,a,l,c,d,new vt)),s&&(u.uv1=Br.getInterpolatedAttribute(s,a,l,c,d,new vt)),o&&(u.normal=Br.getInterpolatedAttribute(o,a,l,c,d,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new K,materialIndex:0};Br.getNormal(Ml,bl,Tl,h.normal),u.face=h,u.barycoord=d}return u}var jl=class extends Wn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=new Vr,tx=new vt(.5,.5),Cl=new K,xs=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],m=s[8],_=s[9],p=s[10],g=s[11],v=s[12],T=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-o,f-u,g-m,M-v).normalize(),i[1].setComponents(c+o,f+u,g+m,M+v).normalize(),i[2].setComponents(c+a,f+d,g+_,M+T).normalize(),i[3].setComponents(c-a,f-d,g-_,M-T).normalize(),n)i[4].setComponents(l,h,p,y).normalize(),i[5].setComponents(c-l,f-h,g-p,M-y).normalize();else if(i[4].setComponents(c-l,f-h,g-p,M-y).normalize(),t===Ti)i[5].setComponents(c+l,f+h,g+p,M+y).normalize();else if(t===ea)i[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=tx.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cl.x=i.normal.x>0?e.max.x:e.min.x,Cl.y=i.normal.y>0?e.max.y:e.min.y,Cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tp=new Gt,ec=class r{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Tp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new xs),n[i].setFromProjectionMatrix(Tp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var tc=class extends pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new K,ic=new K,Ep=new Gt,Ko=new co,Rl=new Vr,Nh=new K,wp=new K,rc=class extends In{constructor(e=new sn,t=new tc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)nc.fromBufferAttribute(t,i-1),ic.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new qt(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(i),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;Ep.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(Ep);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){let g=u.getX(_),v=u.getX(_+1),T=Pl(this,e,Ko,l,g,v,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(m-1),p=u.getX(f),g=Pl(this,e,Ko,l,_,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){let g=Pl(this,e,Ko,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pl(this,e,Ko,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(nc.fromBufferAttribute(a,i),ic.fromBufferAttribute(a,s),t.distanceSqToSegment(nc,ic,Nh,wp)>n)return;Nh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:wp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Ap=new K,Cp=new K,aa=class extends rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ap.fromBufferAttribute(t,i),Cp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ap.distanceTo(Cp);e.setAttribute("lineDistance",new qt(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sc=class extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rp=new Gt,kh=new co,Il=new Vr,Dl=new K,mr=class extends In{constructor(e=new sn,t=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(i),Il.radius+=s,e.ray.intersectsSphere(Il)===!1)return;Rp.copy(i).invert(),kh.copy(e.ray).applyMatrix4(Rp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,_=f;m<_;m++){let p=c.getX(m);Dl.fromBufferAttribute(d,p),Pp(Dl,p,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,_=f;m<_;m++)Dl.fromBufferAttribute(d,m),Pp(Dl,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pp(r,e,t,n,i,s,o){let a=kh.distanceSqToPoint(r);if(a<t){let l=new K;kh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends Wn{constructor(e=[],t=Ss,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Wn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gr=class extends Wn{constructor(e,t,n=Bi,i,s,o,a=_n,l=_n,c,u=dr,d=1){if(u!==dr&&u!==xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends gr{constructor(e,t=Bi,n=Ss,i,s,o=_n,a=_n,l,c=dr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uo=class r extends sn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function m(_,p,g,v,T,y,M,w,x,S,P){let C=y/x,F=M/S,O=y/2,q=M/2,D=w/2,Y=x+1,$=S+1,G=0,le=0,J=new K;for(let I=0;I<$;I++){let ne=I*F-q;for(let Re=0;Re<Y;Re++){let Oe=Re*C-O;J[_]=Oe*v,J[p]=ne*T,J[g]=D,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[g]=w>0?1:-1,u.push(J.x,J.y,J.z),d.push(Re/x),d.push(1-I/S),G+=1}}for(let I=0;I<S;I++)for(let ne=0;ne<x;ne++){let Re=h+ne+Y*I,Oe=h+ne+Y*(I+1),ee=h+(ne+1)+Y*(I+1),ge=h+(ne+1)+Y*I;l.push(Re,Oe,ge),l.push(Oe,ee,ge),le+=6}a.addGroup(f,le,P),f+=le,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gr=class r extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let v=g*h-o;for(let T=0;T<c;T++){let y=T*d-s;m.push(y,-v,0),_.push(0,0,1),p.push(T/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,y=v+c*(g+1),M=v+1+c*(g+1),w=v+1+c*g;f.push(T,y,w),f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};function bs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Ip(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ip(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(r){let e={};for(let t=0;t<r.length;t++){let n=bs(r[t]);for(let i in n)e[i]=n[i]}return e}function Ip(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function nx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function xf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Sm={clone:bs,merge:Dn},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new K().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ac=class extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ll(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Hr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends Hr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:s=e,a=2*t-n;break;case Bh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,l=2*n-t;break;case Bh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,p=_*m,g=-h*p+2*h*_-h*m,v=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*m+1,T=(-1-f)*p+(1.5+f)*_+.5*m,y=f*p-f*_;for(let M=0;M!==a;++M)s[M]=g*o[u+M]+v*o[c+M]+T*o[l+M]+y*o[d+M];return s}},uc=class extends Hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},hc=class extends Hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Hr{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(i-t),_=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*m;return s}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=f*h+m*2,v=d[g],T=d[g+1],y=e*h+m*2,M=u[y],w=u[y+1],x=ox(n,t,v,M,i);s[m]=Mm(x,_,T,w,p)}return s}};function Mm(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function sx(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function ox(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Mm(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=sx(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var di=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ll(e.settings)&&(n.settings={inTangents:to(e.settings.inTangents,Array),outTangents:to(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case Yl:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Yl;case this.InterpolantFactoryMethodSmooth:return Ol;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ll(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ll(this.settings)&&(Lp(this.settings.inTangents,e),Lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&N_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ol,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let _=t[d+m];if(_!==t[h+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ll(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Lp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Yl;var Wr=class extends di{constructor(e,t,n){super(e,t,n)}};Wr.prototype.ValueTypeName="bool";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Jo;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};dc.prototype.ValueTypeName="color";var pc=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};pc.prototype.ValueTypeName="number";var mc=class extends Hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)hi.slerpFlat(s,0,o,c-a,o,c,l);return s}},fa=class extends di{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends di{constructor(e,t,n){super(e,t,n)}};Xr.prototype.ValueTypeName="string";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Jo;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends di{constructor(e,t,n,i){super(e,t,n,i)}};gc.prototype.ValueTypeName="vector";var _c=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new _c,xc=class{constructor(e){this.manager=e!==void 0?e:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nl=new K,Fl=new hi,qi=new K,da=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Fl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Nl,Fl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ur=new K,Np=new vt,Fp=new vt,Hn=class extends da{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Np,Fp),t.subVectors(Fp,Np)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var vc=class extends da{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var no=-90,io=1,ho=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Hn(no,io,e,t);i.layers=this.layers,this.add(i);let s=new Hn(no,io,e,t);s.layers=this.layers,this.add(s);let o=new Hn(no,io,e,t);o.layers=this.layers,this.add(o);let a=new Hn(no,io,e,t);a.layers=this.layers,this.add(a);let l=new Hn(no,io,e,t);l.layers=this.layers,this.add(l);let c=new Hn(no,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",ax=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",lx="[^"+vf.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",yf),ux=/(WCOD+)?/.source.replace("WCOD",lx),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),dx=new RegExp("^"+cx+ux+hx+fx+"$"),px=["material","materials","bones","map"],zh=class{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);px.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=zh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HT=new Float32Array(1);var Vh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};function Sf(r,e,t,n){let i=mx(n);switch(t){case lf:return r*e;case uf:return r*e/i.components*i.byteLength;case Ac:return r*e/i.components*i.byteLength;case Yr:return r*e*2/i.components*i.byteLength;case Cc:return r*e*2/i.components*i.byteLength;case cf:return r*e*3/i.components*i.byteLength;case Vi:return r*e*4/i.components*i.byteLength;case Rc:return r*e*4/i.components*i.byteLength;case ga:case _a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Lc:return Math.max(r,16)*Math.max(e,8)/4;case Pc:case Dc:return Math.max(r,8)*Math.max(e,8)/2;case Nc:case Fc:case Uc:case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oc:case ya:case kc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case iu:case ru:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Sa:case su:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mx(r){switch(r){case pi:case rf:return{byteLength:1,components:1};case go:case sf:case zi:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case Bi:case Tc:case ki:return{byteLength:4,components:1};case of:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xm(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function _x(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gv=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Vy=`#define STANDARD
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,Xy=`uniform float size;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:Sx,alphatest_fragment:Mx,alphatest_pars_fragment:bx,aomap_fragment:Tx,aomap_pars_fragment:Ex,batching_pars_vertex:wx,batching_vertex:Ax,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Ux,color_pars_fragment:Bx,color_pars_vertex:kx,color_vertex:zx,common:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:$x,envmap_fragment:Kx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:cv,envmap_vertex:jx,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:sv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:hv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:xv,lightprobes_pars_fragment:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:Tv,map_pars_fragment:Ev,map_particle_fragment:wv,map_particle_pars_fragment:Av,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Pv,morphcolor_vertex:Iv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Nv,normal_fragment_begin:Fv,normal_fragment_maps:Ov,normal_pars_fragment:Uv,normal_pars_vertex:Bv,normal_vertex:kv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Wv,opaque_fragment:Xv,packing:qv,premultiplied_alpha_fragment:Yv,project_vertex:$v,dithering_fragment:Kv,dithering_pars_fragment:Zv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:ry,skinning_vertex:sy,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:uy,transmission_fragment:hy,transmission_pars_fragment:fy,uv_pars_fragment:dy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:_y,background_frag:xy,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:Sy,cube_frag:My,depth_vert:by,depth_frag:Ty,distance_vert:Ey,distance_frag:wy,equirect_vert:Ay,equirect_frag:Cy,linedashed_vert:Ry,linedashed_frag:Py,meshbasic_vert:Iy,meshbasic_frag:Dy,meshlambert_vert:Ly,meshlambert_frag:Ny,meshmatcap_vert:Fy,meshmatcap_frag:Oy,meshnormal_vert:Uy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Vy,meshphysical_frag:Gy,meshtoon_vert:Hy,meshtoon_frag:Wy,points_vert:Xy,points_frag:qy,shadow_vert:Yy,shadow_frag:$y,sprite_vert:Ky,sprite_frag:Zy},Pe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Qi={basic:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Dn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Dn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Dn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Dn([Pe.lights,Pe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Qi.physical={uniforms:Dn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ou={r:0,b:0,g:0},Jy=new Gt,qm=new tt;qm.set(-1,0,0,0,1,0,0,0,1);function Qy(r,e,t,n,i,s){let o=new Ke(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=e.get(T,y)}return T}function m(v){let T=!1,y=f(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),T=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(v,T){let y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new ti(new uo(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:bs(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qm),c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Pt,(u!==y||d!==y.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ti(new Gr(2,2),new on({name:"BackgroundMaterial",uniforms:bs(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_t.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(ou,xf(r)),t.buffers.color.setClear(ou.r,ou.g,ou.b,T,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:_,dispose:g}}function jy(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(F,O,q,D,Y){let $=!1,G=d(F,D,q,O);s!==G&&(s=G,c(s.object)),$=f(F,D,q,Y),$&&m(F,D,q,Y),Y!==null&&e.update(Y,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(F,O,q,D),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return r.createVertexArray()}function c(F){return r.bindVertexArray(F)}function u(F){return r.deleteVertexArray(F)}function d(F,O,q,D){let Y=D.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let G=F.isInstancedMesh===!0?F.id:0,le=$[G];le===void 0&&(le={},$[G]=le);let J=le[q.id];J===void 0&&(J={},le[q.id]=J);let I=J[Y];return I===void 0&&(I=h(l()),J[Y]=I),I}function h(F){let O=[],q=[],D=[];for(let Y=0;Y<t;Y++)O[Y]=0,q[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,O,q,D){let Y=s.attributes,$=O.attributes,G=0,le=q.getAttributes();for(let J in le)if(le[J].location>=0){let ne=Y[J],Re=$[J];if(Re===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor)),ne===void 0||ne.attribute!==Re||Re&&ne.data!==Re.data)return!0;G++}return s.attributesNum!==G||s.index!==D}function m(F,O,q,D){let Y={},$=O.attributes,G=0,le=q.getAttributes();for(let J in le)if(le[J].location>=0){let ne=$[J];ne===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let Re={};Re.attribute=ne,ne&&ne.data&&(Re.data=ne.data),Y[J]=Re,G++}s.attributes=Y,s.attributesNum=G,s.index=D}function _(){let F=s.newAttributes;for(let O=0,q=F.length;O<q;O++)F[O]=0}function p(F){g(F,0)}function g(F,O){let q=s.newAttributes,D=s.enabledAttributes,Y=s.attributeDivisors;q[F]=1,D[F]===0&&(r.enableVertexAttribArray(F),D[F]=1),Y[F]!==O&&(r.vertexAttribDivisor(F,O),Y[F]=O)}function v(){let F=s.newAttributes,O=s.enabledAttributes;for(let q=0,D=O.length;q<D;q++)O[q]!==F[q]&&(r.disableVertexAttribArray(q),O[q]=0)}function T(F,O,q,D,Y,$,G){G===!0?r.vertexAttribIPointer(F,O,q,Y,$):r.vertexAttribPointer(F,O,q,D,Y,$)}function y(F,O,q,D){_();let Y=D.attributes,$=q.getAttributes(),G=O.defaultAttributeValues;for(let le in $){let J=$[le];if(J.location>=0){let I=Y[le];if(I===void 0&&(le==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),le==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){let ne=I.normalized,Re=I.itemSize,Oe=e.get(I);if(Oe===void 0)continue;let ee=Oe.buffer,ge=Oe.type,be=Oe.bytesPerElement,Ce=ge===r.INT||ge===r.UNSIGNED_INT||I.gpuType===Tc;if(I.isInterleavedBufferAttribute){let ye=I.data,De=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,St=I.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ie=0;Ie<J.locationSize;Ie++)g(J.location+Ie,ye.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ie=0;Ie<J.locationSize;Ie++)p(J.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let Ie=0;Ie<J.locationSize;Ie++)T(J.location+Ie,Re/J.locationSize,ge,ne,De*be,(St+Re/J.locationSize*Ie)*be,Ce)}else{if(I.isInstancedBufferAttribute){for(let ye=0;ye<J.locationSize;ye++)g(J.location+ye,I.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ye=0;ye<J.locationSize;ye++)p(J.location+ye);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let ye=0;ye<J.locationSize;ye++)T(J.location+ye,Re/J.locationSize,ge,ne,Re*be,Re/J.locationSize*ye*be,Ce)}}else if(G!==void 0){let ne=G[le];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(J.location,ne);break;case 3:r.vertexAttrib3fv(J.location,ne);break;case 4:r.vertexAttrib4fv(J.location,ne);break;default:r.vertexAttrib1fv(J.location,ne)}}}}v()}function M(){P();for(let F in n){let O=n[F];for(let q in O){let D=O[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let q in O){let D=O[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F.id]}function x(F){for(let O in n){let q=n[O];for(let D in q){let Y=q[D];if(Y[F.id]===void 0)continue;let $=Y[F.id];for(let G in $)u($[G].object),delete $[G];delete Y[F.id]}}}function S(F){for(let O in n){let q=n[O],D=F.isInstancedMesh===!0?F.id:0,Y=q[D];if(Y!==void 0){for(let $ in Y){let G=Y[$];for(let le in G)u(G[le].object),delete G[le];delete Y[$]}delete q[D],Object.keys(q).length===0&&delete n[O]}}}function P(){C(),o=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function eS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function tS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Vi&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pi&&x!==ki&&!S&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:M,samples:w}}function nS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Ui,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!i||m===null||m.length===0||s&&!p)s?u(null):c();else{let v=s?0:n,T=v*4,y=g.clippingState||null;l.value=y,y=u(m,h,T,f);for(let M=0;M!==T;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,y=f;T!==_;++T,y+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Ea=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new uo(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:vs});s.uniforms.tEquirect.value=t;let o=new ti(i,s),a=t.minFilter;return t.minFilter===_r&&(t.minFilter=xn),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Tm=256,iS=3,rS=20,Ym=256,$m=16,sS=3,oS=new K,aS=new Ke,lu=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new ti(new uo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=oS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(aS));let p=new ho(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tm,vm(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===mo?this._setSize(e.image.length===0?Tm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Em(e,!1,!1),n=Math.log2(e)-iS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Em(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Am()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lS(),this._integrationMaterial=cS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/$m);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-sS)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ym*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function Em(r,e,t){return new Ea(r,{minFilter:_r,generateMipmaps:e,type:zi,colorSpace:Qo,depthBuffer:t})}function wa(r,e,t){return new on({name:r,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Xn,blending:vs,depthTest:!1,depthWrite:!1})}function lS(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ym}u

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
	`)}function cS(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$m}},`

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
	`)}function uS(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rS}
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
	`)}function wm(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Am(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Sc||f===Mc)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new Ea(m.height);return _.fromEquirectangularTexture(r,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Sc||f===Mc,_=f===Ss||f===mo;if(m||_){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new lu(r)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new lu(r)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Sc?h.mapping=Ss:f===Mc&&(h.mapping=mo),h}function l(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function fS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zo("WebGLRenderer: "+n+" extension not supported."),i}}}function dS(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,T=p.count>=65535?oa:sa,y=new T(Math.ceil(v/3)*6,1),M=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){let C=x[S+0],F=x[S+1],O=x[S+2];M[P++]=C,M[P++]=F,M[P++]=F,M[P++]=O,M[P++]=O,M[P++]=C}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,C=x+1,F=x+2;M[S++]=P,M[S++]=C,M[S++]=C,M[S++]=F,M[S++]=F,M[S++]=P}}y.version=g;let w=s.get(m);w&&e.remove(w),s.set(m,y)}function h(m){let _=s.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in i){let _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function pS(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function mS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function gS(r,e,t){let n=new WeakMap,i=new Yt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*d),x=new na(w,y,M,d);x.type=ki,x.needsUpdate=!0;let S=T*4;for(let C=0;C<d;C++){let F=p[C],O=g[C],q=v[C],D=y*M*4*C;for(let Y=0;Y<F.count;Y++){let $=Y*S;f===!0&&(i.fromBufferAttribute(F,Y),w[D+$+0]=i.x,w[D+$+1]=i.y,w[D+$+2]=i.z,w[D+$+3]=0),m===!0&&(i.fromBufferAttribute(O,Y),w[D+$+4]=i.x,w[D+$+5]=i.y,w[D+$+6]=i.z,w[D+$+7]=0),_===!0&&(i.fromBufferAttribute(q,Y),w[D+$+8]=i.x,w[D+$+9]=i.y,w[D+$+10]=i.z,w[D+$+11]=q.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new vt(y,M)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function _S(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var xS={[Kh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[Qh]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[tf]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function vS(r,e,t,n,i,s){let o=new fi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new sn;u.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qt([0,2,0,0,2,0],2));let d=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ti(u,d),f=new vc(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,T=[],y=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;let w=o.width,x=o.height;T.length>0&&a===null&&(a=new fi(w,x,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(w,x,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&T.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new gr(w,x),s===!0&&(c.format=xr,c.type=Ms)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<T.length;P++){let C=T[P];C.setSize&&C.setSize(w,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,w){if(p||M.toneMapping===Zi&&T.length===0)return!1;if(v=w,w!==null){let x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Zi,!0},this.hasRenderPass=function(){return y},this.end=function(M,w){M.toneMapping=g,p=!0;let x=o,S=a;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(M,S,x,w),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,d.defines={},_t.getTransfer(m)===Pt&&(d.defines.SRGB_TRANSFER="");let P=xS[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Km=new Wn,Zm=new gr(1,1),Jm=new ua(1),Qm=new na,jm=new Jl,e0=new la,Cm=[],Rm=[],Pm=new Float32Array(16),Im=new Float32Array(9),Dm=new Float32Array(4);function xo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Cm[i];if(s===void 0&&(s=new Float32Array(i),Cm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function un(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function hn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function uu(r,e){let t=Rm[e];t===void 0&&(t=new Int32Array(e),Rm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function yS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function SS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2fv(this.addr,e),hn(t,e)}}function MS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;r.uniform3fv(this.addr,e),hn(t,e)}}function bS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4fv(this.addr,e),hn(t,e)}}function TS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Dm.set(n),r.uniformMatrix2fv(this.addr,!1,Dm),hn(t,n)}}function ES(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Im.set(n),r.uniformMatrix3fv(this.addr,!1,Im),hn(t,n)}}function wS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Pm.set(n),r.uniformMatrix4fv(this.addr,!1,Pm),hn(t,n)}}function AS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function CS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2iv(this.addr,e),hn(t,e)}}function RS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3iv(this.addr,e),hn(t,e)}}function PS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4iv(this.addr,e),hn(t,e)}}function IS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function DS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2uiv(this.addr,e),hn(t,e)}}function LS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3uiv(this.addr,e),hn(t,e)}}function NS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4uiv(this.addr,e),hn(t,e)}}function hu(r){return r.version===0&&(r.compareFunction=pf,r.needsUpdate=!0),r}function FS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=hu(Zm):s=Km,t.setTexture2D(e||s,i)}function OS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jm,i)}function US(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=hu(Jm):s=e0,t.setTextureCube(e||s,i)}function BS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qm,i)}function kS(r){switch(r){case 5126:return yS;case 35664:return SS;case 35665:return MS;case 35666:return bS;case 35674:return TS;case 35675:return ES;case 35676:return wS;case 5124:case 35670:return AS;case 35667:case 35671:return CS;case 35668:case 35672:return RS;case 35669:case 35673:return PS;case 5125:return IS;case 36294:return DS;case 36295:return LS;case 36296:return NS;case 35678:case 36198:case 36298:case 36306:case 35682:return FS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return BS}}function zS(r,e){r.uniform1fv(this.addr,e)}function VS(r,e){let t=xo(e,this.size,2);r.uniform2fv(this.addr,t)}function GS(r,e){let t=xo(e,this.size,3);r.uniform3fv(this.addr,t)}function HS(r,e){let t=xo(e,this.size,4);r.uniform4fv(this.addr,t)}function WS(r,e){let t=xo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function XS(r,e){let t=xo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function qS(r,e){let t=xo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function YS(r,e){r.uniform1iv(this.addr,e)}function $S(r,e){r.uniform2iv(this.addr,e)}function KS(r,e){r.uniform3iv(this.addr,e)}function ZS(r,e){r.uniform4iv(this.addr,e)}function JS(r,e){r.uniform1uiv(this.addr,e)}function QS(r,e){r.uniform2uiv(this.addr,e)}function jS(r,e){r.uniform3uiv(this.addr,e)}function eM(r,e){r.uniform4uiv(this.addr,e)}function tM(r,e,t){let n=this.cache,i=e.length,s=uu(t,i);un(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=hu(Zm):o=Km;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function nM(r,e,t){let n=this.cache,i=e.length,s=uu(t,i);un(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||jm,s[o])}function iM(r,e,t){let n=this.cache,i=e.length,s=uu(t,i);un(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=hu(Jm):o=e0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function rM(r,e,t){let n=this.cache,i=e.length,s=uu(t,i);un(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Qm,s[o])}function sM(r){switch(r){case 5126:return zS;case 35664:return VS;case 35665:return GS;case 35666:return HS;case 35674:return WS;case 35675:return XS;case 35676:return qS;case 5124:case 35670:return YS;case 35667:case 35671:return $S;case 35668:case 35672:return KS;case 35669:case 35673:return ZS;case 5125:return JS;case 36294:return QS;case 36295:return jS;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return rM}}var Tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kS(t.type)}},Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sM(t.type)}},wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function Lm(r,e){r.seq.push(e),r.map[e.id]=e}function oM(r,e,t){let n=r.name,i=n.length;for(Mf.lastIndex=0;;){let s=Mf.exec(n),o=Mf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lm(t,c===void 0?new Tf(a,r,e):new Ef(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new wf(a),Lm(t,d)),t=d}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);oM(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Nm(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var aM=37297,lM=0;function cM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fm=new tt;function uM(r){_t._getMatrix(Fm,_t.workingColorSpace,r);let e=`mat3( ${Fm.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(r)){case jo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Om(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+cM(r.getShaderSource(e),a)}else return s}function hM(r,e){let t=uM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[Kh]:"Linear",[Zh]:"Reinhard",[Jh]:"Cineon",[Qh]:"ACESFilmic",[ef]:"AgX",[tf]:"Neutral",[jh]:"Custom"};function dM(r,e){let t=fM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var au=new K;function pM(){_t.getLuminanceCoefficients(au);let r=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function gM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _M(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ta(r){return r!==""}function Um(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(r){return r.replace(xM,vM)}function vM(r,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Af(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(r){return r.replace(yM,SM)}function SM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zm(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var MM={[pa]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function bM(r){return MM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[mo]:"ENVMAP_MODE_REFRACTION"};function EM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wM={[$h]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function AM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":wM[r.combine]||"ENVMAP_BLENDING_NONE"}function CM(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=EM(t),d=AM(t),h=mM(t),f=gM(s),m=i.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(_=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Zi?dM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,hM("linearToOutputTexel",t.outputColorSpace),pM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Af(o),o=Um(o,t),o=Bm(o,t),a=Af(a),a=Um(a,t),a=Bm(a,t),o=km(o),a=km(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+o,T=g+p+a,y=Nm(i,i.VERTEX_SHADER,v),M=Nm(i,i.FRAGMENT_SHADER,T);i.attachShader(m,y),i.attachShader(m,M),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function w(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(m)||"",O=i.getShaderInfoLog(y)||"",q=i.getShaderInfoLog(M)||"",D=F.trim(),Y=O.trim(),$=q.trim(),G=!0,le=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,y,M);else{let J=Om(i,y,"vertex"),I=Om(i,M,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+J+`
`+I)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(Y===""||$==="")&&(le=!1);le&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:Y,prefix:_},fragmentShader:{log:$,prefix:p}})}i.deleteShader(y),i.deleteShader(M),x=new _o(i,m),S=_M(i,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,aM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}var RM=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rf(e),t.set(e,n)),n}},Rf=class{constructor(e){this.id=RM++,this.code=e,this.usedTimes=0}};function PM(r){return r===Yr||r===ya||r===Sa}function IM(r,e,t,n,i,s){let o=new ia,a=new Cf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,C,F,O){let q=C.fog,D=F.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||Y,$),le=h[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let I=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=I!==void 0?I.length:0,Re=0;D.morphAttributes.position!==void 0&&(Re=1),D.morphAttributes.normal!==void 0&&(Re=2),D.morphAttributes.color!==void 0&&(Re=3);let Oe,ee,ge,be;if(le){let L=Qi[le];Oe=L.vertexShader,ee=L.fragmentShader}else{Oe=x.vertexShader,ee=x.fragmentShader;let L=a.getVertexShaderStage(x),ce=a.getFragmentShaderStage(x);a.update(x,L,ce),ge=L.id,be=ce.id}let Ce=r.getRenderTarget(),ye=r.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,St=F.isBatchedMesh===!0,Ie=!!x.map,Ve=!!x.matcap,Ne=!!G,ke=Ne&&G.isPMREMTexture===!0,ft=!!x.aoMap,ht=!!x.lightMap,Q=!!x.bumpMap&&x.wireframe===!1,je=!!x.normalMap,Ut=!!x.displacementMap,dt=!!x.emissiveMap,it=!!x.metalnessMap,At=!!x.roughnessMap,Ct=x.anisotropy>0,z=x.clearcoat>0,pt=x.diffuseRoughness>0,lt=x.dispersion>0,He=x.retroreflectivity>0,Se=x.iridescence>0,Ye=x.sheen>0,Le=x.transmission>0,ze=Ct&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,W=z&&!!x.clearcoatRoughnessMap,fe=pt&&!!x.diffuseRoughnessMap,ue=Se&&!!x.iridescenceMap,_e=Se&&!!x.iridescenceThicknessMap,xe=Ye&&!!x.sheenColorMap,Z=Ye&&!!x.sheenRoughnessMap,se=!!x.specularMap,me=!!x.specularColorMap,N=!!x.specularIntensityMap,re=Le&&!!x.transmissionMap,te=Le&&!!x.thicknessMap,Te=!!x.gradientMap,de=!!x.alphaMap,Me=x.alphaTest>0,pe=!!x.alphaHash,U=!!x.extensions,ae=Zi;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ae=r.toneMapping);let ie=ke?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,V={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:ee,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:St,batchingColor:St&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:Ve,envMap:Ne,envMapMode:Ne&&G.mapping,envMapPMREM:ke,envMapMaxLod:ke?ie.length-1:null,envMapSize:ke?ie[0].width:null,aoMap:ft,lightMap:ht,bumpMap:Q,normalMap:je,displacementMap:Ut,emissiveMap:dt,normalMapObjectSpace:je&&x.normalMapType===am,normalMapTangentSpace:je&&x.normalMapType===hf,packedNormalMap:je&&x.normalMapType===hf&&PM(x.normalMap.format),metalnessMap:it,roughnessMap:At,anisotropy:Ct,anisotropyMap:ze,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:pt,diffuseRoughnessMap:fe,dispersion:lt,retroreflection:He,iridescence:Se,iridescenceMap:ue,iridescenceThicknessMap:_e,sheen:Ye,sheenColorMap:xe,sheenRoughnessMap:Z,specularMap:se,specularColorMap:me,specularIntensityMap:N,transmission:Le,transmissionMap:re,thicknessMap:te,gradientMap:Te,opaque:x.transparent===!1&&x.blending===po&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:pe,combine:x.combine,mapUv:Ie&&f(x.map.channel),aoMapUv:ft&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:Q&&f(x.bumpMap.channel),normalMapUv:je&&f(x.normalMap.channel),displacementMapUv:Ut&&f(x.displacementMap.channel),emissiveMapUv:dt&&f(x.emissiveMap.channel),metalnessMapUv:it&&f(x.metalnessMap.channel),roughnessMapUv:At&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:se&&f(x.specularMap.channel),specularColorMapUv:me&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:re&&f(x.transmissionMap.channel),thicknessMapUv:te&&f(x.thicknessMap.channel),alphaMapUv:de&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(je||Ct),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ie||de),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&je===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(L=>L.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Pt,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ki,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:U&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(U&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return V.vertexUv1s=l.has(1),V.vertexUv2s=l.has(2),V.vertexUv3s=l.has(3),l.clear(),V}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x),S.push(r.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],P;if(S){let C=Qi[S];P=Sm.clone(C.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new CM(r,S,x,i),c.push(P),u.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function DM(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function LM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Vm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Gm(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,_,p,g){let v=r[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},r[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=p,v.group=g),e++,v}function l(h,f,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let T=a(h,f,m,_,p,g);m.transmission>0?n.push(T):m.transparent===!0?i.push(T):t.push(T)}function c(h,f,m,_,p,g){let v=a(h,f,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||LM),n.length>1&&n.sort(f||Vm),i.length>1&&i.sort(f||Vm)}function d(){for(let h=e,f=r.length;h<f;h++){let m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function NM(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Gm,r.set(n,[o])):i>=s.length?(o=new Gm,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function FM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ke};break;case"SpotLight":t={position:new K,direction:new K,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new K,halfWidth:new K,halfHeight:new K};break}return r[e.id]=t,t}}}function OM(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var UM=0;function BM(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function kM(r){let e=new FM,t=OM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let i=new K,s=new Gt,o=new Gt;function a(c){let u=0,d=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,v=0,T=0,y=0,M=0,w=0,x=0,S=0,P=0,C=0;c.sort(BM);for(let O=0,q=c.length;O<q;O++){let D=c[O],Y=D.color,$=D.intensity,G=D.distance,le=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yr?le=D.shadow.map.texture:le=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=Y.r*$,d+=Y.g*$,h+=Y.b*$;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],$);C++}else if(D.isSunLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,ne=t.get(D);ne.shadowIntensity=I.intensity,ne.shadowBias=I.bias,ne.shadowNormalBias=I.normalBias,ne.shadowRadius=I.radius,ne.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[m]=ne,n.sunShadowMap[m]=le;let Re=I.getViewportCount();for(let Oe=0;Oe<Re;Oe++)n.sunShadowMatrix[_+Oe]=I.getMatrix(Oe),n.sunShadowCascade[_+Oe]=I._cascadeData[Oe];_+=Re,m++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,ne=t.get(D);ne.shadowIntensity=I.intensity,ne.shadowBias=I.bias,ne.shadowNormalBias=I.normalBias,ne.shadowRadius=I.radius,ne.shadowMapSize=I.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(Y).multiplyScalar($),J.distance=G,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[v]=J;let I=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,I.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=I.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=I.intensity,ne.shadowBias=I.bias,ne.shadowNormalBias=I.normalBias,ne.shadowRadius=I.radius,ne.shadowMapSize=I.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=le,x++}v++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(Y).multiplyScalar($),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=J,T++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let I=D.shadow,ne=t.get(D);ne.shadowIntensity=I.intensity,ne.shadowBias=I.bias,ne.shadowNormalBias=I.normalBias,ne.shadowRadius=I.radius,ne.shadowMapSize=I.mapSize,ne.shadowCameraNear=I.camera.near,ne.shadowCameraFar=I.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar($),J.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[y]=J,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==T||F.hemiLength!==y||F.numSunShadows!==m||F.numDirectionalShadows!==M||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==S||F.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=v,F.rectAreaLength=T,F.hemiLength=y,F.numSunShadows=m,F.numDirectionalShadows=M,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=S,F.numLightProbes=C,n.version=UM++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),h++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Hm(r){let e=new kM(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zM(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Hm(r),e.set(i,[a])):s>=o.length?(a=new Hm(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HM=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],WM=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Wm=new Gt,ba=new K,bf=new K;function XM(r,e,t){let n=new xs,i=new vt,s=new vt,o=new Yt,a=new ac,l=new lc,c={},u=t.maxTextureSize,d={[qr]:Xn,[Xn]:qr,[Ki]:Ki},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:VM,fragmentShader:GM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ti(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let g=this.type;this.render=function(w,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Bp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),O=r.state;O.setBlending(vs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=g!==this.type;q&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=w.length;D<Y;D++){let $=w[D],G=$.shadow;if(G===void 0){qe("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let le=G.getFrameExtents();i.multiply(le),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/le.x),i.x=s.x*le.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/le.y),i.y=s.y*le.y,G.mapSize.y=s.y));let J=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===fo){if($.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fi(i.x,i.y,{format:Yr,type:zi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new gr(i.x,i.y,ki),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=dr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n}else $.isPointLight?(G.map=new Ea(i.x),G.map.depthTexture=new ua(i.x,Bi)):(G.map=new fi(i.x,i.y),G.map.depthTexture=new gr(i.x,i.y,Bi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=dr,this.type===pa?(G.map.depthTexture.compareFunction=J?df:ff,G.map.depthTexture.minFilter=xn,G.map.depthTexture.magFilter=xn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let I=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);let ne=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Re=0;Re<I;Re++){let Oe=G.getCamera(Re);if($.isPointLight){let ee=G.camera,ge=G.matrix,be=$.distance||ee.far;be!==ee.far&&(ee.far=be,ee.updateProjectionMatrix()),ba.setFromMatrixPosition($.matrixWorld),ee.position.copy(ba),bf.copy(ee.position),bf.add(HM[Re]),ee.up.copy(WM[Re]),ee.lookAt(bf),ee.updateMatrixWorld(),ge.makeTranslation(-ba.x,-ba.y,-ba.z),Wm.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Wm,ee.coordinateSystem,ee.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,Re),r.clear();else{Re===0&&(r.setRenderTarget(G.map),r.clear());let ee=G.getViewport(Re);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),O.viewport(o)}n=G.getFrustum(Re),y(x,S,Oe,$,ne,this.type)}G.isPointLightShadow!==!0&&this.type===fo&&v(G,S),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(P,C,F)};function v(w,x){let S=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new fi(i.x,i.y,{format:Yr,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(x,null,S,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(x,null,S,f,_,null)}function T(w,x,S,P){let C=null,F=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,q=x.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let Y=D[q];Y===void 0&&(Y=C.clone(),D[q]=Y,x.addEventListener("dispose",M)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,P===fo?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=r.properties.get(C);O.light=S}return C}function y(w,x,S,P,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===fo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=e.update(w),Y=w.material;if(Array.isArray(Y)){let $=D.groups;for(let G=0,le=$.length;G<le;G++){let J=$[G],I=Y[J.materialIndex];if(I&&I.visible){let ne=T(w,I,P,F);w.onBeforeShadow(r,w,x,S,D,ne,J),r.renderBufferDirect(S,null,D,ne,w,J),w.onAfterShadow(r,w,x,S,D,ne,J)}}}else if(Y.visible){let $=T(w,Y,P,F);w.onBeforeShadow(r,w,x,S,D,$,null),r.renderBufferDirect(S,null,D,$,w,null),w.onAfterShadow(r,w,x,S,D,$,null)}}let q=w.children;for(let D=0,Y=q.length;D<Y;D++)y(q[D],x,S,P,C,F)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function qM(r,e){function t(){let N=!1,re=new Yt,te=null,Te=new Yt(0,0,0,0);return{setMask:function(de){te!==de&&!N&&(r.colorMask(de,de,de,de),te=de)},setLocked:function(de){N=de},setClear:function(de,Me,pe,U,ae){ae===!0&&(de*=U,Me*=U,pe*=U),re.set(de,Me,pe,U),Te.equals(re)===!1&&(r.clearColor(de,Me,pe,U),Te.copy(re))},reset:function(){N=!1,te=null,Te.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,te=null,Te=null,de=null;return{setReversed:function(Me){if(re!==Me){let pe=e.get("EXT_clip_control");Me?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),re=Me;let U=de;de=null,this.setClear(U)}},getReversed:function(){return re},setTest:function(Me){Me?ye(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(Me){te!==Me&&!N&&(r.depthMask(Me),te=Me)},setFunc:function(Me){if(re&&(Me=xm[Me]),Te!==Me){switch(Me){case Bl:r.depthFunc(r.NEVER);break;case kl:r.depthFunc(r.ALWAYS);break;case zl:r.depthFunc(r.LESS);break;case so:r.depthFunc(r.LEQUAL);break;case Vl:r.depthFunc(r.EQUAL);break;case Gl:r.depthFunc(r.GEQUAL);break;case Hl:r.depthFunc(r.GREATER);break;case Wl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Te=Me}},setLocked:function(Me){N=Me},setClear:function(Me){de!==Me&&(de=Me,re&&(Me=1-Me),r.clearDepth(Me))},reset:function(){N=!1,te=null,Te=null,de=null,re=!1}}}function i(){let N=!1,re=null,te=null,Te=null,de=null,Me=null,pe=null,U=null,ae=null;return{setTest:function(ie){N||(ie?ye(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(ie){re!==ie&&!N&&(r.stencilMask(ie),re=ie)},setFunc:function(ie,V,L){(te!==ie||Te!==V||de!==L)&&(r.stencilFunc(ie,V,L),te=ie,Te=V,de=L)},setOp:function(ie,V,L){(Me!==ie||pe!==V||U!==L)&&(r.stencilOp(ie,V,L),Me=ie,pe=V,U=L)},setLocked:function(ie){N=ie},setClear:function(ie){ae!==ie&&(r.clearStencil(ie),ae=ie)},reset:function(){N=!1,re=null,te=null,Te=null,de=null,Me=null,pe=null,U=null,ae=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,T=null,y=null,M=null,w=null,x=null,S=new Ke(0,0,0),P=0,C=!1,F=null,O=null,q=null,D=null,Y=null,$=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,le=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=le>=2);let I=null,ne={},Re=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),ee=new Yt().fromArray(Re),ge=new Yt().fromArray(Oe);function be(N,re,te,Te){let de=new Uint8Array(4),Me=r.createTexture();r.bindTexture(N,Me),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pe=0;pe<te;pe++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(re,0,r.RGBA,1,1,Te,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(re+pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return Me}let Ce={};Ce[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(r.DEPTH_TEST),o.setFunc(so),Q(!1),je(Gh),ye(r.CULL_FACE),ft(vs);function ye(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function De(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function St(N,re){return h[N]!==re?(r.bindFramebuffer(N,re),h[N]=re,N===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=re),N===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=re),!0):!1}function Ie(N,re){let te=m,Te=!1;if(N){te=f.get(re),te===void 0&&(te=[],f.set(re,te));let de=N.textures;if(te.length!==de.length||te[0]!==r.COLOR_ATTACHMENT0){for(let Me=0,pe=de.length;Me<pe;Me++)te[Me]=r.COLOR_ATTACHMENT0+Me;te.length=de.length,Te=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,Te=!0);Te&&r.drawBuffers(te)}function Ve(N){return _!==N?(r.useProgram(N),_=N,!0):!1}let Ne={[ys]:r.FUNC_ADD,[zp]:r.FUNC_SUBTRACT,[Vp]:r.FUNC_REVERSE_SUBTRACT};Ne[Gp]=r.MIN,Ne[Hp]=r.MAX;let ke={[Wp]:r.ZERO,[Xp]:r.ONE,[qp]:r.SRC_COLOR,[qh]:r.SRC_ALPHA,[Qp]:r.SRC_ALPHA_SATURATE,[Zp]:r.DST_COLOR,[$p]:r.DST_ALPHA,[Yp]:r.ONE_MINUS_SRC_COLOR,[Yh]:r.ONE_MINUS_SRC_ALPHA,[Jp]:r.ONE_MINUS_DST_COLOR,[Kp]:r.ONE_MINUS_DST_ALPHA,[jp]:r.CONSTANT_COLOR,[em]:r.ONE_MINUS_CONSTANT_COLOR,[tm]:r.CONSTANT_ALPHA,[nm]:r.ONE_MINUS_CONSTANT_ALPHA};function ft(N,re,te,Te,de,Me,pe,U,ae,ie){if(N===vs){p===!0&&(De(r.BLEND),p=!1);return}if(p===!1&&(ye(r.BLEND),p=!0),N!==kp){if(N!==g||ie!==C){if((v!==ys||M!==ys)&&(r.blendEquation(r.FUNC_ADD),v=ys,M=ys),ie)switch(N){case po:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hh:r.blendFunc(r.ONE,r.ONE);break;case Wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Qe("WebGLState: Invalid blending: ",N);break}else switch(N){case po:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Wh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",N);break}T=null,y=null,w=null,x=null,S.set(0,0,0),P=0,g=N,C=ie}return}de=de||re,Me=Me||te,pe=pe||Te,(re!==v||de!==M)&&(r.blendEquationSeparate(Ne[re],Ne[de]),v=re,M=de),(te!==T||Te!==y||Me!==w||pe!==x)&&(r.blendFuncSeparate(ke[te],ke[Te],ke[Me],ke[pe]),T=te,y=Te,w=Me,x=pe),(U.equals(S)===!1||ae!==P)&&(r.blendColor(U.r,U.g,U.b,ae),S.copy(U),P=ae),g=N,C=!1}function ht(N,re){N.side===Ki?De(r.CULL_FACE):ye(r.CULL_FACE);let te=N.side===Xn;re&&(te=!te),Q(te),N.blending===po&&N.transparent===!1?ft(vs):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let Te=N.stencilWrite;a.setTest(Te),Te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){F!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),F=N)}function je(N){N!==Op?(ye(r.CULL_FACE),N!==O&&(N===Gh?r.cullFace(r.BACK):N===Up?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),O=N}function Ut(N){N!==q&&(G&&r.lineWidth(N),q=N)}function dt(N,re,te){N?(ye(r.POLYGON_OFFSET_FILL),(D!==re||Y!==te)&&(D=re,Y=te,o.getReversed()&&(re=-re,te=-te),r.polygonOffset(re,te))):De(r.POLYGON_OFFSET_FILL)}function it(N){N?ye(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function At(N){N===void 0&&(N=r.TEXTURE0+$-1),I!==N&&(r.activeTexture(N),I=N)}function Ct(N,re,te){te===void 0&&(I===null?te=r.TEXTURE0+$-1:te=I);let Te=ne[te];Te===void 0&&(Te={type:void 0,texture:void 0},ne[te]=Te),(Te.type!==N||Te.texture!==re)&&(I!==te&&(r.activeTexture(te),I=te),r.bindTexture(N,re||Ce[N]),Te.type=N,Te.texture=re)}function z(){let N=ne[I];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function pt(){try{r.compressedTexImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function lt(){try{r.compressedTexImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function He(){try{r.texSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Se(){try{r.texSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Ye(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function Le(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function ze(){try{r.texStorage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function R(){try{r.texStorage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function b(){try{r.texImage2D(...arguments)}catch(N){Qe("WebGLState:",N)}}function W(){try{r.texImage3D(...arguments)}catch(N){Qe("WebGLState:",N)}}function fe(N){return d[N]!==void 0?d[N]:r.getParameter(N)}function ue(N,re){d[N]!==re&&(r.pixelStorei(N,re),d[N]=re)}function _e(N){ee.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ee.copy(N))}function xe(N){ge.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function Z(N,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Te=te.get(N);Te===void 0&&(Te=r.getUniformBlockIndex(re,N.name),r.uniformBlockBinding(re,Te,Te),te.set(N,Te))}function se(N,re,te){let de=c.get(re).get(N);l[de]!==te&&(r.bindBufferBase(r.UNIFORM_BUFFER,de,te),l[de]=te)}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ne={},h={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,T=null,y=null,M=null,w=null,x=null,S=new Ke(0,0,0),P=0,C=!1,F=null,O=null,q=null,D=null,Y=null,ee.set(0,0,r.canvas.width,r.canvas.height),ge.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:De,bindFramebuffer:St,drawBuffers:Ie,useProgram:Ve,setBlending:ft,setMaterial:ht,setFlipSided:Q,setCullFace:je,setLineWidth:Ut,setPolygonOffset:dt,setScissorTest:it,activeTexture:At,bindTexture:Ct,unbindTexture:z,compressedTexImage2D:pt,compressedTexImage3D:lt,texImage2D:b,texImage3D:W,pixelStorei:ue,getParameter:fe,updateUBOMapping:Z,uniformBlockBinding:se,texStorage2D:ze,texStorage3D:R,texSubImage2D:He,texSubImage3D:Se,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Le,scissor:_e,viewport:xe,reset:me}}function YM(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):ta("canvas")}function v(R,b,W){let fe=1,ue=ze(R);if((ue.width>W||ue.height>W)&&(fe=W/Math.max(ue.width,ue.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(fe*ue.width),xe=Math.floor(fe*ue.height);h===void 0&&(h=g(_e,xe));let Z=b?g(_e,xe):h;return Z.width=_e,Z.height=xe,Z.getContext("2d").drawImage(R,0,0,_e,xe),qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+_e+"x"+xe+")."),Z}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function T(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(R,b,W,fe,ue,_e=!1){if(R!==null){if(r[R]!==void 0)return r[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;fe&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===r.RED&&(W===r.FLOAT&&(Z=r.R32F),W===r.HALF_FLOAT&&(Z=r.R16F),W===r.UNSIGNED_BYTE&&(Z=r.R8),W===r.UNSIGNED_SHORT&&xe&&(Z=xe.R16_EXT),W===r.SHORT&&xe&&(Z=xe.R16_SNORM_EXT)),b===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.R8UI),W===r.UNSIGNED_SHORT&&(Z=r.R16UI),W===r.UNSIGNED_INT&&(Z=r.R32UI),W===r.BYTE&&(Z=r.R8I),W===r.SHORT&&(Z=r.R16I),W===r.INT&&(Z=r.R32I)),b===r.RG&&(W===r.FLOAT&&(Z=r.RG32F),W===r.HALF_FLOAT&&(Z=r.RG16F),W===r.UNSIGNED_BYTE&&(Z=r.RG8),W===r.UNSIGNED_SHORT&&xe&&(Z=xe.RG16_EXT),W===r.SHORT&&xe&&(Z=xe.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RG8UI),W===r.UNSIGNED_SHORT&&(Z=r.RG16UI),W===r.UNSIGNED_INT&&(Z=r.RG32UI),W===r.BYTE&&(Z=r.RG8I),W===r.SHORT&&(Z=r.RG16I),W===r.INT&&(Z=r.RG32I)),b===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),W===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),W===r.UNSIGNED_INT&&(Z=r.RGB32UI),W===r.BYTE&&(Z=r.RGB8I),W===r.SHORT&&(Z=r.RGB16I),W===r.INT&&(Z=r.RGB32I)),b===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),W===r.UNSIGNED_INT&&(Z=r.RGBA32UI),W===r.BYTE&&(Z=r.RGBA8I),W===r.SHORT&&(Z=r.RGBA16I),W===r.INT&&(Z=r.RGBA32I)),b===r.RGB&&(W===r.UNSIGNED_SHORT&&xe&&(Z=xe.RGB16_EXT),W===r.SHORT&&xe&&(Z=xe.RGB16_SNORM_EXT),W===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),W===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),b===r.RGBA){let se=_e?jo:_t.getTransfer(ue);W===r.FLOAT&&(Z=r.RGBA32F),W===r.HALF_FLOAT&&(Z=r.RGBA16F),W===r.UNSIGNED_BYTE&&(Z=se===Pt?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT&&xe&&(Z=xe.RGBA16_EXT),W===r.SHORT&&xe&&(Z=xe.RGBA16_SNORM_EXT),W===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,b){let W;return R?b===null||b===Bi||b===Ms?W=r.DEPTH24_STENCIL8:b===ki?W=r.DEPTH32F_STENCIL8:b===go&&(W=r.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===Ms?W=r.DEPTH_COMPONENT24:b===ki?W=r.DEPTH_COMPONENT32F:b===go&&(W=r.DEPTH_COMPONENT16),W}function S(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,m.add(b),_.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function F(R){q(R.target)}function O(R){D(R.target)}function q(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",O),C(R),le(R)}function Y(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):q(b))}m.clear(),d.clear()}function $(R){let b=n.get(R);if(b.__webglInit===void 0)return;let W=R.source,fe=f.get(W);if(fe){let ue=fe[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&G(R),Object.keys(fe).length===0&&f.delete(W)}n.remove(R)}function G(R){let b=n.get(R);r.deleteTexture(b.__webglTexture);let W=R.source,fe=f.get(W);delete fe[b.__cacheKey],o.memory.textures--}function le(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&q(W),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(b.__webglFramebuffer[ue]))for(let _e=0;_e<b.__webglFramebuffer[ue].length;_e++)r.deleteFramebuffer(b.__webglFramebuffer[ue][_e]);else r.deleteFramebuffer(b.__webglFramebuffer[ue]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ue])}else{if(Array.isArray(b.__webglFramebuffer))for(let ue=0;ue<b.__webglFramebuffer.length;ue++)r.deleteFramebuffer(b.__webglFramebuffer[ue]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ue=0;ue<b.__webglColorRenderbuffer.length;ue++)b.__webglColorRenderbuffer[ue]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ue]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let fe=R.textures;for(let ue=0,_e=fe.length;ue<_e;ue++){let xe=n.get(fe[ue]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(fe[ue])}n.remove(R)}let J=0;function I(){J=0}function ne(){return J}function Re(R){J=R}function Oe(){let R=J;return R>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,R}function ee(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ge(R,b){let W=n.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let fe=R.image;if(fe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+b)}function be(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ht(W,R,b);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+b)}function Ce(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ht(W,R,b);return}t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+b)}function ye(R,b){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Q(W,R,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+b)}let De={[Xl]:r.REPEAT,[Yi]:r.CLAMP_TO_EDGE,[ql]:r.MIRRORED_REPEAT},St={[_n]:r.NEAREST,[sm]:r.NEAREST_MIPMAP_NEAREST,[ma]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[bc]:r.LINEAR_MIPMAP_NEAREST,[_r]:r.LINEAR_MIPMAP_LINEAR},Ie={[cm]:r.NEVER,[pf]:r.ALWAYS,[um]:r.LESS,[ff]:r.LEQUAL,[hm]:r.EQUAL,[df]:r.GEQUAL,[fm]:r.GREATER,[dm]:r.NOTEQUAL};function Ve(R,b){if(b.type===ki&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===bc||b.magFilter===ma||b.magFilter===_r||b.minFilter===xn||b.minFilter===bc||b.minFilter===ma||b.minFilter===_r)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,De[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,De[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,De[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,St[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==ma&&b.minFilter!==_r||b.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let fe=b.source,ue=f.get(fe);ue===void 0&&(ue={},f.set(fe,ue));let _e=ee(b);if(_e!==R.__cacheKey){ue[_e]===void 0&&(ue[_e]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ue[_e].usedTimes++;let xe=ue[R.__cacheKey];xe!==void 0&&(ue[R.__cacheKey].usedTimes--,xe.usedTimes===0&&G(b)),R.__cacheKey=_e,R.__webglTexture=ue[_e].texture}return W}function ke(R,b,W){return Math.floor(Math.floor(R/W)/b)}function ft(R,b,W,fe){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,W,fe,b.data);else{_e.sort((N,re)=>N.start-re.start);let xe=0;for(let N=1;N<_e.length;N++){let re=_e[xe],te=_e[N],Te=re.start+re.count,de=ke(te.start,b.width,4),Me=ke(re.start,b.width,4);te.start<=Te+1&&de===Me&&ke(te.start+te.count-1,b.width,4)===de?re.count=Math.max(re.count,te.start+te.count-re.start):(++xe,_e[xe]=te)}_e.length=xe+1;let Z=t.getParameter(r.UNPACK_ROW_LENGTH),se=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let N=0,re=_e.length;N<re;N++){let te=_e[N],Te=Math.floor(te.start/4),de=Math.ceil(te.count/4),Me=Te%b.width,pe=Math.floor(Te/b.width),U=de,ae=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(r.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(r.TEXTURE_2D,0,Me,pe,U,ae,W,fe,b.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Z),t.pixelStorei(r.UNPACK_SKIP_PIXELS,se),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function ht(R,b,W){let fe=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=r.TEXTURE_3D);let ue=Ne(R,b),_e=b.source;t.bindTexture(fe,R.__webglTexture,r.TEXTURE0+W);let xe=n.get(_e);if(_e.version!==xe.__version||ue===!0){if(t.activeTexture(r.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ae=_t.getPrimaries(_t.workingColorSpace),ie=b.colorSpace===vr?null:_t.getPrimaries(b.colorSpace),V=b.colorSpace===vr||ae===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,V)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let se=v(b.image,!1,i.maxTextureSize);se=Le(b,se);let me=s.convert(b.format,b.colorSpace),N=s.convert(b.type),re=w(b.internalFormat,me,N,b.normalized,b.colorSpace,b.isVideoTexture);Ve(fe,b);let te,Te=b.mipmaps,de=b.isVideoTexture!==!0,Me=xe.__version===void 0||ue===!0,pe=_e.dataReady,U=S(b,se);if(b.isDepthTexture)re=x(b.format===xr,b.type),Me&&(de?t.texStorage2D(r.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,re,se.width,se.height,0,me,N,null));else if(b.isDataTexture)if(Te.length>0){de&&Me&&t.texStorage2D(r.TEXTURE_2D,U,re,Te[0].width,Te[0].height);for(let ae=0,ie=Te.length;ae<ie;ae++)te=Te[ae],de?pe&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,te.width,te.height,me,N,te.data):t.texImage2D(r.TEXTURE_2D,ae,re,te.width,te.height,0,me,N,te.data);b.generateMipmaps=!1}else de?(Me&&t.texStorage2D(r.TEXTURE_2D,U,re,se.width,se.height),pe&&ft(b,se,me,N)):t.texImage2D(r.TEXTURE_2D,0,re,se.width,se.height,0,me,N,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){de&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,U,re,Te[0].width,Te[0].height,se.depth);for(let ae=0,ie=Te.length;ae<ie;ae++)if(te=Te[ae],b.format!==Vi)if(me!==null)if(de){if(pe)if(b.layerUpdates.size>0){let V=Sf(te.width,te.height,b.format,b.type);for(let L of b.layerUpdates){let ce=te.data.subarray(L*V/te.data.BYTES_PER_ELEMENT,(L+1)*V/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,L,te.width,te.height,1,me,ce)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,se.depth,me,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ae,re,te.width,te.height,se.depth,0,te.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?pe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,se.depth,me,N,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ae,re,te.width,te.height,se.depth,0,me,N,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{de&&Me&&t.texStorage2D(r.TEXTURE_2D,U,re,Te[0].width,Te[0].height);for(let ae=0,ie=Te.length;ae<ie;ae++)te=Te[ae],b.format!==Vi?me!==null?de?pe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ae,0,0,te.width,te.height,me,te.data):t.compressedTexImage2D(r.TEXTURE_2D,ae,re,te.width,te.height,0,te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?pe&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,te.width,te.height,me,N,te.data):t.texImage2D(r.TEXTURE_2D,ae,re,te.width,te.height,0,me,N,te.data)}else if(b.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,U,re,se.width,se.height,se.depth),pe)if(b.layerUpdates.size>0){let ae=Sf(se.width,se.height,b.format,b.type);for(let ie of b.layerUpdates){let V=se.data.subarray(ie*ae/se.data.BYTES_PER_ELEMENT,(ie+1)*ae/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,se.width,se.height,1,me,N,V)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,N,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,me,N,se.data);else if(b.isData3DTexture)de?(Me&&t.texStorage3D(r.TEXTURE_3D,U,re,se.width,se.height,se.depth),pe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,N,se.data)):t.texImage3D(r.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,me,N,se.data);else if(b.isFramebufferTexture){if(Me)if(de)t.texStorage2D(r.TEXTURE_2D,U,re,se.width,se.height);else{let ae=se.width,ie=se.height;for(let V=0;V<U;V++)t.texImage2D(r.TEXTURE_2D,V,re,ae,ie,0,me,N,null),ae>>=1,ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){let ae=r.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),se.parentNode!==ae){ae.appendChild(se),d.add(b),ae.onpaint=ie=>{let V=ie.changedElements;for(let L of d)V.includes(L.image)&&(L.needsUpdate=!0)},ae.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,se);else{let V=r.RGBA,L=r.RGBA,ce=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,V,L,ce,se)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Te.length>0){if(de&&Me){let ae=ze(Te[0]);t.texStorage2D(r.TEXTURE_2D,U,re,ae.width,ae.height)}for(let ae=0,ie=Te.length;ae<ie;ae++)te=Te[ae],de?pe&&t.texSubImage2D(r.TEXTURE_2D,ae,0,0,me,N,te):t.texImage2D(r.TEXTURE_2D,ae,re,me,N,te);b.generateMipmaps=!1}else if(de){if(Me){let ae=ze(se);t.texStorage2D(r.TEXTURE_2D,U,re,ae.width,ae.height)}pe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,N,se)}else t.texImage2D(r.TEXTURE_2D,0,re,me,N,se);T(b)&&b.mipmapsAutoUpdate===!0&&y(fe),xe.__version=_e.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,W){if(b.image.length!==6)return;let fe=Ne(R,b),ue=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+W);let _e=n.get(ue);if(ue.version!==_e.__version||fe===!0){t.activeTexture(r.TEXTURE0+W);let xe=_t.getPrimaries(_t.workingColorSpace),Z=b.colorSpace===vr?null:_t.getPrimaries(b.colorSpace),se=b.colorSpace===vr||xe===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,re=[];for(let L=0;L<6;L++)!me&&!N?re[L]=v(b.image[L],!0,i.maxCubemapSize):re[L]=N?b.image[L].image:b.image[L],re[L]=Le(b,re[L]);let te=re[0],Te=s.convert(b.format,b.colorSpace),de=s.convert(b.type),Me=w(b.internalFormat,Te,de,b.normalized,b.colorSpace),pe=b.isVideoTexture!==!0,U=_e.__version===void 0||fe===!0,ae=ue.dataReady,ie=S(b,te);Ve(r.TEXTURE_CUBE_MAP,b);let V;if(b.isDepthTexture){if(Me=x(b.format===xr,b.type),U)if(pe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Me,te.width,te.height);else for(let L=0;L<6;L++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Me,te.width,te.height,0,Te,de,null)}else if(me){pe&&U&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,Me,te.width,te.height);for(let L=0;L<6;L++){V=re[L].mipmaps;for(let ce=0;ce<V.length;ce++){let ve=V[ce];b.format!==Vi?Te!==null?pe?ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,0,0,ve.width,ve.height,Te,ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,Me,ve.width,ve.height,0,ve.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,0,0,ve.width,ve.height,Te,de,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,Me,ve.width,ve.height,0,Te,de,ve.data)}}}else{if(V=b.mipmaps,pe&&U){V.length>0&&ie++;let L=ze(re[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ie,Me,L.width,L.height)}for(let L=0;L<6;L++)if(N){pe?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,re[L].width,re[L].height,Te,de,re[L].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Me,re[L].width,re[L].height,0,Te,de,re[L].data);for(let ce=0;ce<V.length;ce++){let Ae=V[ce].image[L].image;pe?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,0,0,Ae.width,Ae.height,Te,de,Ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,Me,Ae.width,Ae.height,0,Te,de,Ae.data)}}else{pe?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Te,de,re[L]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Me,Te,de,re[L]);for(let ce=0;ce<V.length;ce++){let ve=V[ce];pe?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,0,0,Te,de,ve.image[L]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,Me,Te,de,ve.image[L])}}}T(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),_e.__version=ue.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function je(R,b,W,fe,ue,_e){let xe=s.convert(W.format,W.colorSpace),Z=s.convert(W.type),se=w(W.internalFormat,xe,Z,W.normalized,W.colorSpace),me=n.get(b),N=n.get(W);if(N.__renderTarget=b,!me.__hasExternalTextures){let re=Math.max(1,b.width>>_e),te=Math.max(1,b.height>>_e);ue===r.TEXTURE_3D||ue===r.TEXTURE_2D_ARRAY?t.texImage3D(ue,_e,se,re,te,b.depth,0,xe,Z,null):t.texImage2D(ue,_e,se,re,te,0,xe,Z,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),Se(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,ue,N.__webglTexture,0,He(b)):(ue===r.TEXTURE_2D||ue>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,fe,ue,N.__webglTexture,_e),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(R,b,W){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){let fe=b.depthTexture,ue=fe&&fe.isDepthTexture?fe.type:null,_e=x(b.stencilBuffer,ue),xe=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Se(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,He(b),_e,b.width,b.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,He(b),_e,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,_e,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,R)}else{let fe=b.textures;for(let ue=0;ue<fe.length;ue++){let _e=fe[ue],xe=s.convert(_e.format,_e.colorSpace),Z=s.convert(_e.type),se=w(_e.internalFormat,xe,Z,_e.normalized,_e.colorSpace);Se(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,He(b),se,b.width,b.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,He(b),se,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,se,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function dt(R,b,W){let fe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(b.depthTexture);ue.__renderTarget=b;let _e=fe?b.depthTexture.image[0]:b.depthTexture.image;(!ue.__webglTexture||_e.width!==b.width||_e.height!==b.height)&&(_e.width=b.width,_e.height=b.height,b.depthTexture.needsUpdate=!0),fe?ye(b.depthTexture,0):ge(b.depthTexture,0);let xe=ue.__webglTexture,Z=He(b),se=fe?r.TEXTURE_CUBE_MAP_POSITIVE_X+W:r.TEXTURE_2D,me=b.depthTexture.format===xr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===dr)Se(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,se,xe,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,me,se,xe,0);else if(b.depthTexture.format===xr)Se(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,se,xe,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,me,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let fe=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",ue)};fe.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=fe}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let fe=0;fe<6;fe++)dt(b.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?dt(b.__webglFramebuffer[0],R,0):dt(b.__webglFramebuffer,R,0);else if(W){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=r.createRenderbuffer(),Ut(b.__webglDepthbuffer[fe],R,!1);else{let ue=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[fe];r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Ut(b.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function At(R,b,W){let fe=n.get(R);b!==void 0&&je(fe.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&it(R)}function Ct(R){let b=R.texture,W=n.get(R),fe=n.get(b);R.addEventListener("dispose",O),P(R);let ue=R.textures,_e=R.isWebGLCubeRenderTarget===!0,xe=ue.length>1;if(xe||(fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture()),fe.__version=b.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let se=0;se<b.mipmaps.length;se++)W.__webglFramebuffer[Z][se]=r.createFramebuffer()}else W.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)W.__webglFramebuffer[Z]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(xe)for(let Z=0,se=ue.length;Z<se;Z++){let me=n.get(ue[Z]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&Se(R)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<ue.length;Z++){let se=ue[Z];W.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let me=s.convert(se.format,se.colorSpace),N=s.convert(se.type),re=w(se.internalFormat,me,N,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),te=He(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,re,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),Ut(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_e){t.bindTexture(r.TEXTURE_CUBE_MAP,fe.__webglTexture),Ve(r.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)je(W.__webglFramebuffer[Z][se],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,se);else je(W.__webglFramebuffer[Z],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Z=0,se=ue.length;Z<se;Z++){let me=ue[Z],N=n.get(me),re=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),Ve(re,me),je(W.__webglFramebuffer,R,me,r.COLOR_ATTACHMENT0+Z,re,0),T(me)&&y(re)}t.unbindTexture()}else{let Z=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,fe.__webglTexture),Ve(Z,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)je(W.__webglFramebuffer[se],R,b,r.COLOR_ATTACHMENT0,Z,se);else je(W.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,Z,0);T(b)?y(Z):b.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&it(R)}function z(R){let b=R.textures;for(let W=0,fe=b.length;W<fe;W++){let ue=b[W];if(T(ue)&&ue.mipmapsAutoUpdate===!0){let _e=M(R),xe=n.get(ue).__webglTexture;t.bindTexture(_e,xe),y(_e),t.unbindTexture()}}}let pt=[];function lt(R){if(R.samples>0){if(Se(R)===!1){let b=R.textures,W=R.width,fe=R.height,ue=r.COLOR_BUFFER_BIT,_e=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=n.get(R),Z=b.length>1;if(Z)for(let me=0;me<b.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let N=n.get(b[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,W,fe,0,0,W,fe,ue,r.NEAREST),l===!0&&(pt.length=0,pt.push(r.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pt.push(_e),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let me=0;me<b.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let N=n.get(b[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,N,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function He(R){return Math.min(i.maxSamples,R.samples)}function Se(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Le(R,b){let W=R.colorSpace,fe=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Qo&&W!==vr&&(_t.getTransfer(W)===Pt?(fe!==Vi||ue!==pi)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),b}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=I,this.getTextureUnits=ne,this.setTextureUnits=Re,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Ce,this.setTextureCube=ye,this.rebindTextures=At,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=je,this.useMultisampledRTT=Se,this.dispose=Y}function $M(r,e){function t(n,i=vr){let s,o=_t.getTransfer(i);if(n===pi)return r.UNSIGNED_BYTE;if(n===Ec)return r.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===of)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return r.BYTE;if(n===sf)return r.SHORT;if(n===go)return r.UNSIGNED_SHORT;if(n===Tc)return r.INT;if(n===Bi)return r.UNSIGNED_INT;if(n===ki)return r.FLOAT;if(n===zi)return r.HALF_FLOAT;if(n===lf)return r.ALPHA;if(n===cf)return r.RGB;if(n===Vi)return r.RGBA;if(n===dr)return r.DEPTH_COMPONENT;if(n===xr)return r.DEPTH_STENCIL;if(n===uf)return r.RED;if(n===Ac)return r.RED_INTEGER;if(n===Yr)return r.RG;if(n===Cc)return r.RG_INTEGER;if(n===Rc)return r.RGBA_INTEGER;if(n===ga||n===_a||n===xa||n===va)if(o===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===Dc||n===Lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===Oc||n===Uc||n===Bc||n===ya||n===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nc||n===Fc)return o===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return s.COMPRESSED_R11_EAC;if(n===Bc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return s.COMPRESSED_RG11_EAC;if(n===kc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===Qc||n===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eu||n===tu||n===nu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===eu)return o===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===ru||n===Sa||n===su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var KM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:KM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends $i{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Pf,g={},v=t.getContextAttributes(),T=null,y=null,M=[],w=[],x=new vt,S=null,P=null,C=new Hn;C.viewport=new Yt;let F=new Hn;F.viewport=new Yt;let O=[C,F],q=new yc,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ge=M[ee];return ge===void 0&&(ge=new lo,M[ee]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ee){let ge=M[ee];return ge===void 0&&(ge=new lo,M[ee]=ge),ge.getGripSpace()},this.getHand=function(ee){let ge=M[ee];return ge===void 0&&(ge=new lo,M[ee]=ge),ge.getHandSpace()};function $(ee){let ge=w.indexOf(ee.inputSource);if(ge===-1)return;let be=M[ge];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||o),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",le);for(let ee=0;ee<M.length;ee++){let ge=w[ee];ge!==null&&(w[ee]=null,M[ee].disconnect(ge))}D=null,Y=null,p.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(T),f=null,h=null,d=null,i=null,y=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let ee=P.camera;ee.fov=P.fov,ee.zoom=P.zoom,ee.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ce=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?xr:dr,Ce=v.stencil?Ms:Bi);let De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(De),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new fi(h.textureWidth,h.textureHeight,{format:Vi,type:pi,depthTexture:new gr(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fi(f.framebufferWidth,f.framebufferHeight,{format:Vi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(ee){for(let ge=0;ge<ee.removed.length;ge++){let be=ee.removed[ge],Ce=w.indexOf(be);Ce>=0&&(w[Ce]=null,M[Ce].disconnect(be))}for(let ge=0;ge<ee.added.length;ge++){let be=ee.added[ge],Ce=w.indexOf(be);if(Ce===-1){for(let De=0;De<M.length;De++)if(De>=w.length){w.push(be),Ce=De;break}else if(w[De]===null){w[De]=be,Ce=De;break}if(Ce===-1)break}let ye=M[Ce];ye&&ye.connect(be)}}function J(ee,ge){ge===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ge.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let ge=ee.near,be=ee.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(be=p.depthFar)),q.near=F.near=C.near=ge,q.far=F.far=C.far=be,(D!==q.near||Y!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,Y=q.far),q.layers.mask=ee.layers.mask|6,C.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Ce=ee.parent,ye=q.cameras;J(q,Ce);for(let De=0;De<ye.length;De++)J(ye[De],Ce);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&ee.isPerspectiveCamera&&(P={camera:ee,fov:ee.fov,zoom:ee.zoom}),I(ee,q,Ce)};function I(ee,ge,be){be===null?ee.matrix.copy(ge.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ge.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=$l*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(ee){return g[ee]};let ne=null;function Re(ee,ge){if(u=ge.getViewerPose(c||o),m=ge,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ce=!1;be.length!==q.cameras.length&&(q.cameras.length=0,Ce=!0);for(let Ie=0;Ie<be.length;Ie++){let Ve=be[Ie],Ne=null;if(f!==null)Ne=f.getViewport(Ve);else{let ft=d.getViewSubImage(h,Ve);Ne=ft.viewport,Ie===0&&(e.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(y))}let ke=O[Ie];ke===void 0&&(ke=new Hn,ke.layers.enable(Ie),ke.viewport=new Yt,O[Ie]=ke),ke.matrix.fromArray(Ve.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ve.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ie===0&&(q.matrix.copy(ke.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ce===!0&&q.cameras.push(ke)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ie=d.getDepthInformation(be[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,i.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<be.length;Ie++){let Ve=be[Ie].camera;if(Ve){let Ne=g[Ve];Ne||(Ne=new ha,g[Ve]=Ne);let ke=d.getCameraImage(Ve);Ne.sourceTexture=ke}}}}for(let be=0;be<M.length;be++){let Ce=w[be],ye=M[be];Ce!==null&&ye!==void 0&&ye.update(Ce,ge,c||o)}ne&&ne(ee,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Oe=new Xm;Oe.setAnimationLoop(Re),this.setAnimationLoop=function(ee){ne=ee},this.dispose=function(){}}},JM=new Gt,t0=new tt;t0.set(-1,0,0,0,1,0,0,0,1);function QM(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,xf(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(JM.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(t0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jM(r,e,t,n){let i={},s={};function o(v,T){let y=T.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,T){let y=i[v.id];y===void 0&&(m(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",p));let M=T.program;n.updateUBOMapping(v,M);let w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let T=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=i[v.id],y=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],w,P,M);else u(S,w,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,T,y,M){if(h(v,T,y,M)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],F=_(C,!0);d(C,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,v.__data)}}function d(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function h(v,T,y,M){let w=v.value,x=T+"_"+y;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);let S=M[x],P=!1;for(let C=0;C<w.length;C++)f(w[C],S,C)===!0&&(P=!0);return P}return f(w,M,x)}function f(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let M=T[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let T=v.uniforms,y=0,M=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=P.length;C<F;C++){let O=P[C],q=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(T[x])||Array.isArray(O.value),Y=y;for(let G=0,le=q.length;G<le;G++){let J=q[G],I=_(J,D),ne=y%M,Re=ne%I.boundary,Oe=ne+Re;y+=Re,Oe!==0&&M-Oe<I.storage&&(y+=M-Oe),G===0&&(Y=y),y+=I.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((y-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let w=y%M;return w>0&&(y+=M-w),v.__size=y,v.__cache={},this}function _(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let T=v.target;T.removeEventListener("dispose",p),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:g}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function tb(){return Ji===null&&(Ji=new jl(eb,16,16,Yr,zi),Ji.name="DFG_LUT",Ji.minFilter=xn,Ji.magFilter=xn,Ji.wrapS=Yi,Ji.wrapT=Yi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var cu=class{constructor(e={}){let{canvas:t=mm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,p=new Set([Rc,Cc,Ac]),g=new Set([pi,Bi,go,Ms,Ec,wc]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,w=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,O=null,q=null,D=null,Y=null;this._outputColorSpace=ui;let $=0,G=0,le=null,J=-1,I=null,ne=new Yt,Re=new Yt,Oe=null,ee=new Ke(0),ge=0,be=t.width,Ce=t.height,ye=1,De=null,St=null,Ie=new Yt(0,0,be,Ce),Ve=new Yt(0,0,be,Ce),Ne=!1,ke=new xs,ft=new ec,ht=!1,Q=!1,je=new Gt,Ut=new K,dt=new Yt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ct(){return le===null?ye:1}let z=n;function pt(E,B){return t.getContext(E,B)}let lt,He,Se,Ye,Le,ze,R,b,W,fe,ue,_e,xe,Z,se,me,N,re,te,Te,de,Me,pe;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",L,!1),z===null){let B="webgl2";if(z=pt(B,E),z===null)throw pt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}U()}catch(E){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",L,!1),Qe("WebGLRenderer: "+E.message),E}function U(){lt=new fS(z),lt.init(),de=new $M(z,lt),He=new tS(z,lt,e,de),Se=new qM(z,lt),He.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),q=z.createFramebuffer(),D=z.createFramebuffer(),Y=z.createFramebuffer(),Ye=new mS(z),Le=new DM,ze=new YM(z,lt,Se,Le,He,de,Ye),R=new hS(C),b=new _x(z),Me=new jy(z,b),W=new dS(z,b,Ye,Me),fe=new _S(z,W,b,Me,Ye),re=new gS(z,He,ze),se=new nS(Le),ue=new IM(C,R,lt,He,Me,se),_e=new QM(C,Le),xe=new NM,Z=new zM(lt),N=new Qy(C,R,Se,fe,m,l),me=new XM(C,fe,He),pe=new jM(z,Ye,He,Se),te=new eS(z,lt,Ye),Te=new pS(z,lt,Ye),Ye.programs=ue.programs,C.capabilities=He,C.extensions=lt,C.properties=Le,C.renderLists=xe,C.shadowMap=me,C.state=Se,C.info=Ye}_!==pi&&(P=new vS(_,t.width,t.height,a,i,s));let ae=new If(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(E){E!==void 0&&(ye=E,this.setSize(be,Ce,!1))},this.getSize=function(E){return E.set(be,Ce)},this.setSize=function(E,B,j=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=E,Ce=B,t.width=Math.floor(E*ye),t.height=Math.floor(B*ye),j===!0&&(t.style.width=E+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(be*ye,Ce*ye).floor()},this.setDrawingBufferSize=function(E,B,j){be=E,Ce=B,ye=j,t.width=Math.floor(E*j),t.height=Math.floor(B*j),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===pi){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ne)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,B,j,X){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,B,j,X),Se.viewport(ne.copy(Ie).multiplyScalar(Ct()).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,B,j,X){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,B,j,X),Se.scissor(Re.copy(Ve).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){Se.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){De=E},this.setTransparentSort=function(E){St=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,j=!0){let X=0;if(E){let A=!1;if(le!==null){let k=le.texture.format;A=p.has(k)}if(A){let k=le.texture.type,H=g.has(k),oe=N.getClearColor(),he=N.getClearAlpha(),Ee=oe.r,Xe=oe.g,rt=oe.b;H?(v[0]=Ee,v[1]=Xe,v[2]=rt,v[3]=he,z.clearBufferuiv(z.COLOR,0,v)):(T[0]=Ee,T[1]=Xe,T[2]=rt,T[3]=he,z.clearBufferiv(z.COLOR,0,T))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",L,!1),N.dispose(),xe.dispose(),Z.dispose(),ze.dispose(),Le.dispose(),R.dispose(),fe.dispose(),W.dispose(),Me.dispose(),pe.dispose(),ue.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Je),ae.removeEventListener("sessionend",we),mt.stop()};function ie(E){E.preventDefault(),gf("WebGLRenderer: Context Lost."),F=!0}function V(){gf("WebGLRenderer: Context Restored."),F=!1;let E=Ye.autoReset,B=me.enabled,j=me.autoUpdate,X=me.needsUpdate,A=me.type;U(),Ye.autoReset=E,me.enabled=B,me.autoUpdate=j,me.needsUpdate=X,me.type=A}function L(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let B=E.target;B.removeEventListener("dispose",ce),ve(B)}function ve(E){Ae(E),Le.remove(E)}function Ae(E){let B=Le.get(E).programs;B!==void 0&&(B.forEach(function(j){ue.releaseProgram(j)}),E.isShaderMaterial&&ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,j,X,A,k){B===null&&(B=it);let H=A.isMesh&&A.matrixWorld.determinantAffine()<0,oe=ei(E,B,j,X,A);Se.setMaterial(X,H);let he=j.index,Ee=1;if(X.wireframe===!0){if(he=W.getWireframeAttribute(j),he===void 0)return;Ee=2}let Xe=j.drawRange,rt=j.attributes.position,Ue=Xe.start*Ee,gt=(Xe.start+Xe.count)*Ee;k!==null&&(Ue=Math.max(Ue,k.start*Ee),gt=Math.min(gt,(k.start+k.count)*Ee)),he!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,he.count)):rt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,rt.count));let nn=gt-Ue;if(nn<0||nn===1/0)return;Me.setup(A,X,oe,j,he);let kt,Ft=te;if(he!==null&&(kt=b.get(he),Ft=Te,Ft.setIndex(kt)),A.isMesh)X.wireframe===!0?(Se.setLineWidth(X.wireframeLinewidth*Ct()),Ft.setMode(z.LINES)):Ft.setMode(z.TRIANGLES);else if(A.isLine){let An=X.linewidth;An===void 0&&(An=1),Se.setLineWidth(An*Ct()),A.isLineSegments?Ft.setMode(z.LINES):A.isLineLoop?Ft.setMode(z.LINE_LOOP):Ft.setMode(z.LINE_STRIP)}else A.isPoints?Ft.setMode(z.POINTS):A.isSprite&&Ft.setMode(z.TRIANGLES);if(A.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let An=A._multiDrawStarts,Be=A._multiDrawCounts,Gn=A._multiDrawCount,wt=he?b.get(he).bytesPerElement:1,hs=Le.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)hs.setValue(z,"_gl_DrawID",Cn),Ft.render(An[Cn]/wt,Be[Cn])}else if(A.isInstancedMesh)Ft.renderInstances(Ue,nn,A.count);else if(j.isInstancedBufferGeometry){let An=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Be=Math.min(j.instanceCount,An);Ft.renderInstances(Ue,nn,Be)}else Ft.render(Ue,nn)};function We(E,B,j,X){O!==null&&E.isNodeMaterial&&O.setObject(X,E),ht===!0&&se.setState(E,j,!1),E.transparent===!0&&E.side===Ki&&E.forceSinglePass===!1?(E.side=Xn,E.needsUpdate=!0,tn(E,B,X),E.side=qr,E.needsUpdate=!0,tn(E,B,X),E.side=Ki):tn(E,B,X)}this.compile=function(E,B,j=null){j===null&&(j=E),O!==null&&O.renderStart(E,B,j),w=Z.get(j),w.init(B),S.push(w),j.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(w.pushLight(A),A.castShadow&&w.pushShadow(A))}),E!==j&&E.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(w.pushLight(A),A.castShadow&&w.pushShadow(A))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Q=this.localClippingEnabled,ht=se.init(this.clippingPlanes,Q),ht===!0&&se.setGlobalState(this.clippingPlanes,B),O!==null&&me.render(w.state.shadowsArray,j,B);let X=new Set;return E.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let k=A.material;if(k)if(Array.isArray(k))for(let H=0;H<k.length;H++){let oe=k[H];We(oe,j,B,A),X.add(oe)}else We(k,j,B,A),X.add(k)}),w=S.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(E,B,j=null){let X=this.compile(E,B,j);return new Promise(A=>{function k(){if(X.forEach(function(H){let he=Le.get(H).currentProgram;(he===void 0||he.isReady())&&X.delete(H)}),X.size===0){A(E);return}setTimeout(k,10)}lt.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let Ge=null;function et(E){Ge&&Ge(E)}function Je(){mt.stop()}function we(){mt.start()}let mt=new Xm;mt.setAnimationLoop(et),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(E){Ge=E,ae.setAnimationLoop(E),E===null?mt.stop():mt.start()},ae.addEventListener("sessionstart",Je),ae.addEventListener("sessionend",we),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(E,B);let j=ae.enabled===!0&&ae.isPresenting===!0,X=P!==null&&(le===null||j)&&P.begin(C,le);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,le),w=Z.get(E,S.length),w.init(B),w.state.textureUnits=ze.getTextureUnits(),S.push(w),je.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ft.setFromArrayCamera(B):ke.setFromProjectionMatrix(je,Ti,B.reversedDepth),Q=this.localClippingEnabled,ht=se.init(this.clippingPlanes,Q),M=xe.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let H=C.xr.getDepthSensingMesh();H!==null&&$e(H,B,-1/0,C.sortObjects)}$e(E,B,0,C.sortObjects),M.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(De,St),At=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,At&&N.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ht===!0&&se.beginShadows();let A=w.state.shadowsArray;if(me.render(A,E,B),ht===!0&&se.endShadows(),(X&&P.hasRenderPass())===!1){let H=M.opaque,oe=M.transmissive;if(w.setupLights(),B.isArrayCamera){let he=B.cameras;if(oe.length>0)for(let Ee=0,Xe=he.length;Ee<Xe;Ee++){let rt=he[Ee];Bt(H,oe,E,rt)}At&&N.render(E);for(let Ee=0,Xe=he.length;Ee<Xe;Ee++){let rt=he[Ee];Mt(M,E,rt,rt.viewport)}}else oe.length>0&&Bt(H,oe,E,B),At&&N.render(E),Mt(M,E,B)}le!==null&&G===0&&(ze.updateMultisampleRenderTarget(le),ze.updateRenderTargetMipmap(le)),X&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),Me.resetDefaultState(),J=-1,I=null,S.pop(),S.length>0?(w=S[S.length-1],ze.setTextureUnits(w.state.textureUnits),ht===!0&&se.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,O!==null&&O.renderEnd()};function $e(E,B,j,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let H=B.isArrayCamera?ft:ke;if(!E.frustumCulled||E.intersectsFrustum(H)){X&&dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(je);let oe=fe.update(E),he=E.material;he.visible&&M.push(E,oe,he,j,dt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let H=B.isArrayCamera?ft:ke;if(!E.frustumCulled||E.intersectsFrustum(H)){let oe=fe.update(E),he=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dt.copy(E.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),dt.copy(oe.boundingSphere.center)),dt.applyMatrix4(E.matrixWorld).applyMatrix4(je)),Array.isArray(he)){let Ee=oe.groups;for(let Xe=0,rt=Ee.length;Xe<rt;Xe++){let Ue=Ee[Xe],gt=he[Ue.materialIndex];gt&&gt.visible&&M.push(E,oe,gt,j,dt.z,Ue,B)}}else he.visible&&M.push(E,oe,he,j,dt.z,null,B)}}}let k=E.children;for(let H=0,oe=k.length;H<oe;H++)$e(k[H],B,j,X)}function Mt(E,B,j,X){let{opaque:A,transmissive:k,transparent:H}=E;w.setupLightsView(j),ht===!0&&se.setGlobalState(C.clippingPlanes,j),X&&Se.viewport(ne.copy(X)),A.length>0&&bt(A,B,j),k.length>0&&bt(k,B,j),H.length>0&&bt(H,B,j),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Bt(E,B,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ue=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new fi(1,1,{generateMipmaps:!0,type:Ue?zi:pi,minFilter:_r,samples:Math.max(4,He.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let k=w.state.transmissionRenderTarget[X.id],H=X.viewport||ne;k.setSize(H.z*C.transmissionResolutionScale,H.w*C.transmissionResolutionScale);let oe=C.getRenderTarget(),he=C.getActiveCubeFace(),Ee=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(ee),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),At&&N.render(j);let Xe=C.toneMapping;C.toneMapping=Zi;let rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),ht===!0&&se.setGlobalState(C.clippingPlanes,X),bt(E,j,X),ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,nn=B.length;gt<nn;gt++){let kt=B[gt],{object:Ft,geometry:An,material:Be,group:Gn}=kt;if(Be.side===Ki&&Ft.layers.test(X.layers)){let wt=Be.side;Be.side=Xn,Be.needsUpdate=!0,zt(Ft,j,X,An,Be,Gn),Be.side=wt,Be.needsUpdate=!0,Ue=!0}}Ue===!0&&(ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k))}C.setRenderTarget(oe,he,Ee),C.setClearColor(ee,ge),rt!==void 0&&(X.viewport=rt),C.toneMapping=Xe}function bt(E,B,j){let X=B.isScene===!0?B.overrideMaterial:null;for(let A=0,k=E.length;A<k;A++){let H=E[A],{object:oe,geometry:he,group:Ee}=H,Xe=H.material;Xe.allowOverride===!0&&X!==null&&(Xe=X),oe.layers.test(j.layers)&&zt(oe,B,j,he,Xe,Ee)}}function zt(E,B,j,X,A,k){O!==null&&A.isNodeMaterial&&O.setObject(E,A),E.onBeforeRender(C,B,j,X,A,k),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),A.onBeforeRender(C,B,j,X,E,k),A.transparent===!0&&A.side===Ki&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,C.renderBufferDirect(j,B,X,A,E,k),A.side=qr,A.needsUpdate=!0,C.renderBufferDirect(j,B,X,A,E,k),A.side=Ki):C.renderBufferDirect(j,B,X,A,E,k),E.onAfterRender(C,B,j,X,A,k)}function Rt(E){let B=0;for(let j of E)j.texture!==null&&B++;return B}function tn(E,B,j){B.isScene!==!0&&(B=it);let X=Le.get(E),A=w.state.lights,k=w.state.shadowsArray,H=A.state.version,oe=ue.getParameters(E,A.state,k,B,j,w.state.lightProbeGridArray),he=ue.getProgramCacheKey(oe),Ee=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,Xe),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",ce),Ee=new Map,X.programs=Ee,X.programVariants=new Map);let rt=Ee.get(he);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===H)return Nt(E,oe),rt}else oe.uniforms=ue.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,j,oe),E.onBeforeCompile(oe,C),rt=ue.acquireProgram(oe,he),Ee.set(he,rt),X.uniforms=oe.uniforms;let Ue=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=se.uniform),Nt(E,oe),X.needsLights=Ir(E),X.lightsStateVersion=H,X.needsLights&&(Ue.ambientLightColor.value=A.state.ambient,Ue.lightProbe.value=A.state.probe,Ue.sunLights.value=A.state.sun,Ue.sunLightShadows.value=A.state.sunShadow,Ue.directionalLights.value=A.state.directional,Ue.directionalLightShadows.value=A.state.directionalShadow,Ue.spotLights.value=A.state.spot,Ue.spotLightShadows.value=A.state.spotShadow,Ue.rectAreaLights.value=A.state.rectArea,Ue.ltc_1.value=A.state.rectAreaLTC1,Ue.ltc_2.value=A.state.rectAreaLTC2,Ue.pointLights.value=A.state.point,Ue.pointLightShadows.value=A.state.pointShadow,Ue.hemisphereLights.value=A.state.hemi,Ue.sunShadowMatrix.value=A.state.sunShadowMatrix,Ue.sunShadowCascade.value=A.state.sunShadowCascade,Ue.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ue.spotLightMatrix.value=A.state.spotLightMatrix,Ue.spotLightMap.value=A.state.spotLightMap,Ue.pointShadowMatrix.value=A.state.pointShadowMatrix),X.numLightProbeGrids=Rt(w.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function Di(E,B,j,X,A){let k=Le.get(E),H=k.currentProgram.id+","+X+","+A,oe=k.programVariants.get(H);return oe===void 0?(oe=tn(E,B,j),k.programVariants.set(H,oe)):(k.currentProgram=oe,k.uniformsList=null,k.outputColorSpace=X,k.toneMapping=A),oe}function Wt(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=_o.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Nt(E,B){let j=Le.get(E);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ei(E,B,j,X,A){B.isScene!==!0&&(B=it),ze.resetTextureUnits();let k=B.fog,H=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,oe=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_t.workingColorSpace,he=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ee=R.get(X.envMap||H,he),Xe=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,rt=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,nn=!!j.morphAttributes.color,kt=Zi;X.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(kt=C.toneMapping);let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,An=Ft!==void 0?Ft.length:0,Be=Le.get(X),Gn=w.state.lights;if(ht===!0&&(Q===!0||E!==I)){let Xt=E===I&&X.id===J;se.setState(X,E,Xt)}let wt=!1,hs=!1;X.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Gn.state.version||A.isBatchedMesh&&Be.batching===!1||!A.isBatchedMesh&&Be.batching===!0||A.isBatchedMesh&&Be.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Be.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Be.instancing===!1||!A.isInstancedMesh&&Be.instancing===!0||A.isSkinnedMesh&&Be.skinning===!1||!A.isSkinnedMesh&&Be.skinning===!0||A.isInstancedMesh&&Be.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Be.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Be.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Be.instancingMorph===!1&&A.morphTexture!==null||Be.envMap!==Ee||X.fog===!0&&Be.fog!==k||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==rt||Be.morphTargets!==Ue||Be.morphNormals!==gt||Be.morphColors!==nn||Be.morphTargetsCount!==An||Be.numLightProbeGrids!==Rt(w.state.lightProbeGridArray)?wt=!0:(Be.outputColorSpace!==oe||Be.toneMapping!==kt)&&(hs=!0):(wt=!0,Be.__version=X.version);let Cn=Be.currentProgram;(wt===!0||hs===!0)&&(Cn=hs===!0?Di(X,B,A,oe,kt):tn(X,B,A),O&&X.isNodeMaterial&&O.onUpdateProgram(X,Cn,Be));let hl=!1,Dr=!1,fs=!1,Tt=Cn.getUniforms(),Mn=Be.uniforms;if(Se.useProgram(Cn.program)&&(hl=!0,Dr=!0,fs=!0),X.id!==J&&(J=X.id,Dr=!0),hl||I!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(z,"projectionMatrix",E.projectionMatrix),Tt.setValue(z,"viewMatrix",E.matrixWorldInverse);let mn=Tt.map.cameraPosition;mn!==void 0&&mn.setValue(z,Ut.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Tt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,Dr=!0,fs=!0)}if(Be.needsLights&&(Gn.state.sunShadowMap.length>0&&Tt.setValue(z,"sunShadowMap",Gn.state.sunShadowMap,ze),Gn.state.directionalShadowMap.length>0&&Tt.setValue(z,"directionalShadowMap",Gn.state.directionalShadowMap,ze),Gn.state.spotShadowMap.length>0&&Tt.setValue(z,"spotShadowMap",Gn.state.spotShadowMap,ze),Gn.state.pointShadowMap.length>0&&Tt.setValue(z,"pointShadowMap",Gn.state.pointShadowMap,ze)),A.isSkinnedMesh){Tt.setOptional(z,A,"bindMatrix"),Tt.setOptional(z,A,"bindMatrixInverse");let Xt=A.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Tt.setValue(z,"boneTexture",Xt.boneTexture,ze))}A.isBatchedMesh&&(Tt.setOptional(z,A,"batchingTexture"),Tt.setValue(z,"batchingTexture",A._matricesTexture,ze),Tt.setOptional(z,A,"batchingIdTexture"),Tt.setValue(z,"batchingIdTexture",A._indirectTexture,ze),Tt.setOptional(z,A,"batchingColorTexture"),A._colorsTexture!==null&&Tt.setValue(z,"batchingColorTexture",A._colorsTexture,ze));let Li=j.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&re.update(A,j,Cn),(Dr||Be.receiveShadow!==A.receiveShadow)&&(Be.receiveShadow=A.receiveShadow,Tt.setValue(z,"receiveShadow",A.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=tb()),Dr){if(Tt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Pr(Mn,fs),k&&X.fog===!0&&_e.refreshFogUniforms(Mn,k),_e.refreshMaterialUniforms(Mn,X,ye,Ce,w.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Xt=y,mn=0;for(let or of w.state.lightProbeGridArray)or.texture!==null&&(Xt.textures[mn]=or.texture,Xt.min[mn]=or.boundingBox.min,Xt.max[mn]=or.boundingBox.max,Xt.resolution[mn]=or.resolution,mn++);for(let or in Xt)Xt[or].length=mn;Mn.probesSH.value=Xt.textures,Mn.probesMin.value=Xt.min,Mn.probesMax.value=Xt.max,Mn.probesResolution.value=Xt.resolution}_o.upload(z,Wt(Be),Mn,ze)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_o.upload(z,Wt(Be),Mn,ze),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(z,"center",A.center),Tt.setValue(z,"modelViewMatrix",A.modelViewMatrix),Tt.setValue(z,"normalMatrix",A.normalMatrix),Tt.setValue(z,"modelMatrix",A.matrixWorld),X.uniformsGroups!==void 0){let Xt=X.uniformsGroups;for(let mn=0,or=Xt.length;mn<or;mn++){let ip=Xt[mn];pe.update(ip,Cn),pe.bind(ip,Cn)}}return Cn}function Pr(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Ir(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(E,B,j){let X=Le.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Le.get(E.texture).__webglTexture=B,Le.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let j=Le.get(E);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,j=0){le=E,$=B,G=j;let X=null,A=!1,k=!1;if(E){let oe=Le.get(E);if(oe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,oe.__webglFramebuffer),ne.copy(E.viewport),Re.copy(E.scissor),Oe=E.scissorTest,Se.viewport(ne),Se.scissor(Re),Se.setScissorTest(Oe),J=-1;return}else if(oe.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(oe.__hasExternalTextures)ze.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xe=E.depthTexture;if(oe.__boundDepthTexture!==Xe){if(Xe!==null&&Le.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}let he=E.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(k=!0);let Ee=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ee[B])?X=Ee[B][j]:X=Ee[B],A=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?X=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?X=Ee[j]:X=Ee,ne.copy(E.viewport),Re.copy(E.scissor),Oe=E.scissorTest}else ne.copy(Ie).multiplyScalar(ye).floor(),Re.copy(Ve).multiplyScalar(ye).floor(),Oe=Ne;if(j!==0&&(X=q),Se.bindFramebuffer(z.FRAMEBUFFER,X)&&Se.drawBuffers(E,X),Se.viewport(ne),Se.scissor(Re),Se.setScissorTest(Oe),A){let oe=Le.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,oe.__webglTexture,j)}else if(k){let oe=B;for(let he=0;he<E.textures.length;he++){let Ee=Le.get(E.textures[he]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+he,Ee.__webglTexture,j,oe)}}else if(E!==null&&j!==0){let oe=Le.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,oe.__webglTexture,j)}J=-1};function Xi(E){let B=Le.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=He.textureFormatReadable(E.format),B.__typeReadable=He.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,j,X,A,k,H,oe=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&H!==void 0&&(he=he[H],Array.isArray(he)&&(he=he[0])),he){Se.bindFramebuffer(z.FRAMEBUFFER,he);try{let Ee=E.textures[oe],Xe=Ee.format,rt=Ee.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+oe);let Ue=Xi(Ee);if(Ue.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&j>=0&&j<=E.height-A&&z.readPixels(B,j,X,A,de.convert(Xe),de.convert(rt),k)}finally{let Ee=le!==null?Le.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,B,j,X,A,k,H,oe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&H!==void 0&&(he=he[H],Array.isArray(he)&&(he=he[0])),he)if(B>=0&&B<=E.width-X&&j>=0&&j<=E.height-A){Se.bindFramebuffer(z.FRAMEBUFFER,he);let Ee=E.textures[oe],Xe=Ee.format,rt=Ee.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+oe);let Ue=Xi(Ee);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.bufferData(z.PIXEL_PACK_BUFFER,k.byteLength,z.STREAM_READ),z.readPixels(B,j,X,A,de.convert(Xe),de.convert(rt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let nn=le!==null?Le.get(le).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,nn);let kt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _m(z,kt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,k),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(gt),z.deleteSync(kt),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,j=0){let X=Math.pow(2,-j),A=Math.floor(E.image.width*X),k=Math.floor(E.image.height*X),H=B!==null?B.x:0,oe=B!==null?B.y:0;ze.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,H,oe,A,k),Se.unbindTexture()},this.copyTextureToTexture=function(E,B,j=null,X=null,A=0,k=0){let H,oe,he,Ee,Xe,rt,Ue,gt,nn,kt=E.isCompressedTexture?E.mipmaps[k]:E.image;if(j!==null)H=j.max.x-j.min.x,oe=j.max.y-j.min.y,he=j.isBox3?j.max.z-j.min.z:1,Ee=j.min.x,Xe=j.min.y,rt=j.isBox3?j.min.z:0;else{let Tt=Math.pow(2,-A);H=Math.floor(kt.width*Tt),oe=Math.floor(kt.height*Tt),E.isDataArrayTexture?he=kt.depth:E.isData3DTexture?he=Math.floor(kt.depth*Tt):he=1,Ee=0,Xe=0,rt=0}X!==null?(Ue=X.x,gt=X.y,nn=X.z):(Ue=0,gt=0,nn=0);let Ft=de.convert(B.format),An=de.convert(B.type),Be;B.isData3DTexture?(ze.setTexture3D(B,0),Be=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Be=z.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Be=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=Se.getParameter(z.UNPACK_ROW_LENGTH),wt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),hs=Se.getParameter(z.UNPACK_SKIP_PIXELS),Cn=Se.getParameter(z.UNPACK_SKIP_ROWS),hl=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,kt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,kt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Ee),Se.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,rt);let Dr=E.isDataArrayTexture||E.isData3DTexture,fs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Tt=Le.get(E),Mn=Le.get(B),Li=Le.get(Tt.__renderTarget),Xt=Le.get(Mn.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Li.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let mn=0;mn<he;mn++)Dr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(E).__webglTexture,A,rt+mn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,k,nn+mn)),z.blitFramebuffer(Ee,Xe,Ee+H,Xe+oe,Ue,gt,Ue+H,gt+oe,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(A!==0||E.isRenderTargetTexture||Le.has(E)){let Tt=Le.get(E),Mn=Le.get(B);Se.bindFramebuffer(z.READ_FRAMEBUFFER,D),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Y);for(let Li=0;Li<he;Li++)Dr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.__webglTexture,A,rt+Li):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,A),fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,k,nn+Li):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,k),A!==0?z.blitFramebuffer(Ee,Xe,Ee+H,Xe+oe,Ue,gt,Ue+H,gt+oe,z.COLOR_BUFFER_BIT,z.NEAREST):fs?z.copyTexSubImage3D(Be,k,Ue,gt,nn+Li,Ee,Xe,H,oe):z.copyTexSubImage2D(Be,k,Ue,gt,Ee,Xe,H,oe);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Be,k,Ue,gt,nn,H,oe,he,Ft,An,kt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Be,k,Ue,gt,nn,H,oe,he,Ft,kt.data):z.texSubImage3D(Be,k,Ue,gt,nn,H,oe,he,Ft,An,kt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,k,Ue,gt,H,oe,Ft,An,kt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,k,Ue,gt,kt.width,kt.height,Ft,kt.data):z.texSubImage2D(z.TEXTURE_2D,k,Ue,gt,H,oe,Ft,An,kt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,Gn),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,hs),Se.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,hl),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Be),Se.unbindTexture()},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){$=0,G=0,le=null,Se.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function yr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function u0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Da={duration:.5,overwrite:!1,delay:0},Yf,bn,Ht,wi=1e8,Lt=1/wi,kf=Math.PI*2,nb=kf/4,ib=0,h0=Math.sqrt,rb=Math.cos,sb=Math.sin,fn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},Mr=function(e){return typeof e=="number"},Tu=function(e){return typeof e>"u"},tr=function(e){return typeof e=="object"},ri=function(e){return e!==!1},$f=function(){return typeof window<"u"},du=function(e){return Jt(e)||fn(e)},f0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,ob=/random\([^)]+\)/g,ab=/,\s*/g,n0=/(?:-?\.?\d|\.)+/gi,Kf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,As=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Df=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Zf=/[+-]=-?[.\d]+/,lb=/[^,'"\[\]\s]+/gi,cb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,ji,zf,Jf,gi={},_u={},d0,p0=function(e){return(_u=yo(e,gi))&&Fn},Eu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},La=function(e,t){return!t&&console.warn(e)},m0=function(e,t){return e&&(gi[e]=t)&&_u&&(_u[e]=t)||gi},Na=function(){return 0},ub={suppressEvents:!0,isStart:!0,kill:!1},pu={suppressEvents:!0,kill:!1},hb={suppressEvents:!0},Qf={},Kr=[],Vf={},g0,ni={},Lf={},i0=30,mu=[],jf="",ed=function(e){var t=e[0],n,i;if(tr(t)||Jt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=mu.length;i--&&!mu[i].targetTest(t););n=mu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new rd(e[i],n)))||e.splice(i,1);return e},Zr=function(e){return e._gsap||ed(Ai(e))[0]._gsap},td=function(e,t,n){return(n=e[t])&&Jt(n)?e[t]():Tu(n)&&e.getAttribute&&e.getAttribute(t)||n},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},$t=function(e){return Math.round(e*1e7)/1e7||0},Cs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},fb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},xu=function(){var e=Kr.length,t=Kr.slice(0),n,i;for(Vf={},Kr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},nd=function(e){return!!(e._initted||e._startAt||e.add)},_0=function(e,t,n,i){Kr.length&&!bn&&xu(),e.render(t,n,i||!!(bn&&t<0&&nd(e))),Kr.length&&!bn&&xu()},x0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(lb).length<2?t:fn(e)?e.trim():e},v0=function(e){return e},_i=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},db=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},yo=function(e,t){for(var n in t)e[n]=t[n];return e},r0=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=tr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},vu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ra=function(e){var t=e.parent||Kt,n=e.keyframes?db(Nn(e.keyframes)):_i;if(ri(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},pb=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},y0=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},wu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Jr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ts=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},mb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Gf=function(e,t,n,i){return e._startAt&&(bn?e._startAt.revert(pu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},gb=function r(e){return!e||e._ts&&r(e.parent)},s0=function(e){return e._repeat?So(e._tTime,e=e.duration()+e._rDelay)*e:0},So=function(e,t){var n=Math.floor(e=$t(e/t));return e&&n===e?n-1:n},yu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Au=function(e){return e._end=$t(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Cu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=$t(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Au(e),n._dirty||Ts(n,e)),e},S0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=yu(e.rawTime(),t),(!t._dur||Ba(0,t.totalDuration(),n)-t._tTime>Lt)&&t.render(n,!0)),Ts(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Lt}},er=function(e,t,n,i){return t.parent&&Jr(t),t._start=$t((Mr(n)?n:!n&&Su(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?Ei(e,n,t):e._time)+t._delay),t._end=$t(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),y0(e,t,"_first","_last",e._sort?"_start":0),Su(t)||(e._recent=t),i||S0(e,t),e._ts<0&&Cu(e,e._tTime),e},M0=function(e,t){return(gi.ScrollTrigger||Eu("scrollTrigger",t))&&gi.ScrollTrigger.create(t,e)},b0=function(e,t,n,i,s){if(ad(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!bn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&g0!==ii.frame)return Kr.push(e),e._lazy=[s,i],1},_b=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Su=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},xb=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&_b(e)&&!(!e._initted&&Su(e))||(e._ts<0||e._dp._ts<0)&&!Su(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=Ba(0,e._tDur,t),u=So(l,a),e._yoyo&&u&1&&(o=1-o),u!==So(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||bn||i||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&b0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Lt:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Gf(e,t,n,!0),e._onUpdate&&!n&&mi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&mi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Jr(e,1),!n&&!bn&&(mi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},vb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Mo=function(e,t,n,i){var s=e._repeat,o=$t(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:$t(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Cu(e,e._tTime=e._tDur*a),e.parent&&Au(e),n||Ts(e.parent,e),e},o0=function(e){return e instanceof Ln?Ts(e):Mo(e,e._dur)},yb={_start:0,endTime:Na,totalDuration:Na},Ei=function r(e,t,n){var i=e.labels,s=e._recent||yb,o=e.duration()>=wi?s.endTime(!1):e._dur,a,l,c;return fn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Pa=function(e,t,n){var i=Mr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new en(t[0],o,t[s+1])},Qr=function(e,t){return e||e===0?t(e):t},Ba=function(e,t,n){return n<e?e:n>t?t:n},Tn=function(e,t){return!fn(e)||!(t=cb.exec(e))?"":t[1]},Sb=function(e,t,n){return Qr(n,function(i){return Ba(e,t,i)})},Hf=[].slice,T0=function(e,t){return e&&tr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&tr(e[0]))&&!e.nodeType&&e!==ji},Mb=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return fn(i)&&!t||T0(i,1)?(s=n).push.apply(s,Ai(i)):n.push(i)})||n},Ai=function(e,t,n){return Ht&&!t&&Ht.selector?Ht.selector(e):fn(e)&&!n&&(zf||!bo())?Hf.call((t||Jf).querySelectorAll(e),0):Nn(e)?Mb(e,n):T0(e)?Hf.call(e,0):e?[e]:[]},Wf=function(e){return e=Ai(e)[0]||La("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ai(t,n.querySelectorAll?n:n===e?La("Invalid scope")||Jf.createElement("div"):e)}},E0=function(e){return e.sort(function(){return .5-Math.random()})},w0=function(e){if(Jt(e))return e;var t=tr(e)?e:{each:e},n=Es(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return fn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,m){var _=(m||t).length,p=o[_],g,v,T,y,M,w,x,S,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,wi])[1],!P){for(x=-wi;x<(x=m[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(p=o[_]=[],g=l?Math.min(P,_)*u-.5:i%P,v=P===wi?0:l?_*d/P-.5:i/P|0,x=0,S=wi,w=0;w<_;w++)T=w%P-g,y=v-(w/P|0),p[w]=M=c?Math.abs(c==="y"?y:T):h0(T*T+y*y),M>x&&(x=M),M<S&&(S=M);i==="random"&&E0(p),p.max=x-S,p.min=S,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Tn(t.amount||t.each)||0,n=n&&_<0?Fb(n):n}return _=(p[h]-p.min)/p.max||0,$t(p.b+(n?n(_):_)*p.v)+p.u}},Xf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=$t(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Mr(n)?0:Tn(n))}},A0=function(e,t){var n=Nn(e),i,s;return!n&&tr(e)&&(i=n=e.radius||wi,e.values?(e=Ai(e.values),(s=!Mr(e[0]))&&(i*=i)):e=Xf(e.increment)),Qr(t,n?Jt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=wi,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-a,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:o,s||u===o||Mr(o)?u:u+Tn(o)}:Xf(e))},C0=function(e,t,n,i){return Qr(Nn(e)?!t:n===!0?!!(n=0):!i,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},bb=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},Tb=function(e,t){return function(n){return e(parseFloat(n))+(t||Tn(n))}},Eb=function(e,t,n){return P0(e,t,0,1,n)},R0=function(e,t,n){return Qr(n,function(i){return e[~~t(i)]})},wb=function r(e,t,n){var i=t-e;return Nn(e)?R0(e,r(0,e.length),t):Qr(n,function(s){return(i+(s-e)%i)%i+e})},Ab=function r(e,t,n){var i=t-e,s=i*2;return Nn(e)?R0(e,r(0,e.length-1),t):Qr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},To=function(e){return e.replace(ob,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(ab);return C0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},P0=function(e,t,n,i,s){var o=t-e,a=i-n;return Qr(s,function(l){return n+((l-e)/o*a||0)})},Cb=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=fn(e),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(m){m*=d;var _=Math.min(h,~~m);return u[_](m-_)},n=t}else i||(e=yo(Nn(e)?[]:{},e));if(!u){for(l in t)sd.call(a,e,l,"get",t[l]);s=function(m){return ud(m,a)||(o?e.p:e)}}}return Qr(n,s)},a0=function(e,t,n){var i=e.labels,s=wi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},mi=function(e,t,n){var i=e.vars,s=i[t],o=Ht,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Kr.length&&xu(),a&&(Ht=a),u=l?s.apply(c,l):s.call(c),Ht=o,u},Aa=function(e){return Jr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!bn),e.progress()<1&&mi(e,"onInterrupt"),e},vo,I0=[],D0=function(e){if(e)if(e=!e.name&&e.default||e,$f()||e.headless){var t=e.name,n=Jt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Na,render:ud,add:sd,kill:Xb,modifier:Wb,rawVars:0},o={targetTest:0,get:0,getSetter:Ru,aliases:{},register:0};if(bo(),e!==i){if(ni[t])return;_i(i,_i(vu(e,s),o)),yo(i.prototype,yo(s,vu(e,o))),ni[i.prop=t]=i,e.targetTest&&(mu.push(i),Qf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}m0(t,i),e.register&&e.register(Fn,i,Yn)}else I0.push(e)},Ot=255,Ca={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},Nf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ot+.5|0},L0=function(e,t,n){var i=e?Mr(e)?[e>>16,e>>8&Ot,e&Ot]:0:Ca.black,s,o,a,l,c,u,d,h,f,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ca[e])i=Ca[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ot,i&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(n0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Nf(l+1/3,s,o),i[1]=Nf(l,s,o),i[2]=Nf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Kf),n&&i.length<4&&(i[3]=1),i}else i=e.match(n0)||Ca.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/Ot,o=i[1]/Ot,a=i[2]/Ot,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},N0=function(e){var t=[],n=[],i=-1;return e.split(Sr).forEach(function(s){var o=s.match(As)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},l0=function(e,t,n){var i="",s=(e+i).match(Sr),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=L0(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=N0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Sr,"1").split(As),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Sr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Sr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ca)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Rb=/hsl[a]?\(/,id=function(e){var t=e.join(" "),n;if(Sr.lastIndex=0,Sr.test(t))return n=Rb.test(t),e[1]=l0(e[1],n),e[0]=l0(e[0],n,N0(e[1])),!0},Fa,ii=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,m=function _(p){var g=r()-i,v=p===!0,T,y,M,w;if((g>e||g<0)&&(n+=g-t),i+=g,M=i-n,T=M-o,(T>0||v)&&(w=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,o+=T+(T>=s?0:s-T),y=1),v||(l=c(_)),y)for(f=0;f<a.length;f++)a[f](M,h,w,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){d0&&(!zf&&$f()&&(ji=zf=window,Jf=ji.document||{},gi.gsap=Fn,(ji.gsapVersions||(ji.gsapVersions=[])).push(Fn.version),p0(_u||ji.GreenSockGlobals||!ji.gsap&&ji||{}),I0.forEach(D0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,o-d.time*1e3+1|0)},Fa=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Fa=0,c=Na},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=d.time*1e3+s},add:function(p,g,v){var T=g?function(y,M,w,x){p(y,M,w,x),d.remove(T)}:p;return d.remove(p),a[v?"unshift":"push"](T),bo(),T},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},d})(),bo=function(){return!Fa&&ii.wake()},yt={},Pb=/^[\d.\-M][\d.\-,\s]/,Ib=/["']/g,Db=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Ib,"").trim():+c,i=l.substr(a+1).trim();return t},Lb=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Nb=function(e){var t=(e+"").split("("),n=yt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Db(t[1])]:Lb(e).split(",").map(x0)):yt._CE&&Pb.test(e)?yt._CE("",e):n},Fb=function(e){return function(t){return 1-e(1-t)}},Es=function(e,t){return e&&(Jt(e)?e:yt[e]||Nb(e))||t},Rs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return qn(e,function(a){yt[a]=gi[a]=s,yt[o=a.toLowerCase()]=n;for(var l in s)yt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=yt[a+"."+l]=s[l]}),s},F0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ff=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/kf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*sb((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:F0(a);return s=kf/s,l.config=function(c,u){return r(e,c,u)},l},Of=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:F0(n);return i.config=function(s){return r(e,s)},i};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Rs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});yt.Linear.easeNone=yt.none=yt.Linear.easeIn;Rs("Elastic",Ff("in"),Ff("out"),Ff());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Rs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Rs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Rs("Circ",function(r){return-(h0(1-r*r)-1)});Rs("Sine",function(r){return r===1?1:-rb(r*nb)+1});Rs("Back",Of("in"),Of("out"),Of());yt.SteppedEase=yt.steps=gi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Lt;return function(a){return((i*Ba(0,o,a)|0)+s)*n}}};Da.ease=yt["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return jf+=r+","+r+"Params,"});var rd=function(e,t){this.id=ib++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:td,this.set=t?t.getSetter:Ru},Oa=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Mo(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),Fa||ii.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Mo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(bo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Cu(this,n),!s._dp||s.parent||S0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&er(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Lt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),_0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+s0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+s0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?So(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?yu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Lt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ba(-Math.abs(this._delay),a,s),i!==!1),Au(this),mb(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{bo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Lt,o;if(s)for(this._tTime-=Lt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Lt){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=$t(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&er(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?yu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=hb);var i=bn;return bn=n,nd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),bn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,o0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,o0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ei(this,n),ri(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Lt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Lt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Jt(n)?n:v0,l=function(){var u=i.then;i.then=null,s&&s(),Jt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Aa(this)},r})();_i(Oa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});var Ln=(function(r){u0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ri(n.sortChildren),Kt&&er(n.parent||Kt,yr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&M0(yr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Pa(0,arguments,this),this},t.from=function(i,s,o){return Pa(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Pa(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Ra(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new en(i,s,Ei(this,o),1),this},t.call=function(i,s,o){return er(this,en.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new en(i,o,Ei(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Ra(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Ra(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:$t(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,m,_,p,g,v,T,y,M,w,x;if(this!==Kt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,T=this._ts,g=!T,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(h=$t(u%p),u===l?(_=this._repeat,h=c):(M=$t(u/p),_=~~M,_&&_===M&&(h=c,_--),h>c&&(h=c)),M=So(this._tTime,p),!a&&this._tTime&&M!==_&&this._tTime-M*p-this._dur<=0&&(M=_),w&&_&1&&(h=c-h,x=1),_!==M&&!this._lock){var S=w&&M&1,P=S===(w&&_&1);if(_<M&&(S=!S),a=S?0:u%c?c:u,this._lock=1,this.render(a||(x?0:$t(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&mi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=vb(this,$t(a),$t(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!M&&(mi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-Lt);break}}f=m}else{f=this._last;for(var C=i<0?i:h;f;){if(m=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,s,o||bn&&nd(f)),h!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=C?-Lt:Lt);break}}f=m}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-Lt)._zTime=h>=a?1:-1,this._ts))return this._start=y,Au(this),this.render(i,s,o);this._onUpdate&&!s&&mi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Jr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(mi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Mr(s)||(s=Ei(this,s,i)),!(i instanceof Oa)){if(Nn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(fn(i))return this.addLabel(i,s);if(Jt(i))i=en.delayedCall(0,i);else return this}return this!==i?er(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-wi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return fn(i)?this.removeLabel(i):Jt(i)?this.killTweensOf(i):(i.parent===this&&wu(this,i),i===this._recent&&(this._recent=this._last),Ts(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=$t(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ei(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=en.delayedCall(0,s||Na,o);return a.data="isPause",this._hasPause=1,er(this,a,Ei(this,i))},t.removePause=function(i){var s=this._first;for(i=Ei(this,i);s;)s._start===i&&s.data==="isPause"&&Jr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)$r!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ai(i),l=this._first,c=Mr(s),u;l;)l instanceof en?fb(l._targets,a)&&(c?(!$r||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ei(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,m=en.to(o,_i({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Mo(m,p,0,1).render(m._time,!0,!0),f=1}u&&u.apply(m,d||[])}},s));return h?m.render(0):m},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,_i({startAt:{time:Ei(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),a0(this,Ei(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),a0(this,Ei(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=$t(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ts(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ts(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=wi,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,er(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=$t(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Mo(o,o===Kt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Kt._ts&&(_0(Kt,yu(i,Kt)),g0=ii.frame),ii.frame>=i0){i0+=si.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&si.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},e})(Oa);_i(Ln.prototype,{_lock:0,_hasPause:0,_forcing:0});var Ob=function(e,t,n,i,s,o,a){var l=new Yn(this._pt,e,t,0,1,cd,null,s),c=0,u=0,d,h,f,m,_,p,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=To(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(Df)||[];d=Df.exec(i);)m=d[0],_=i.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),m!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?Cs(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=Df.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Zf.test(i)||g)&&(l.e=0),this._pt=l,l},sd=function(e,t,n,i,s,o,a,l,c,u){Jt(i)&&(i=i(s||0,e,o));var d=e[t],h=n!=="get"?n:Jt(d)?c?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Jt(d)?c?Vb:U0:ld,m;if(fn(i)&&(~i.indexOf("random(")&&(i=To(i)),i.charAt(1)==="="&&(m=Cs(h,i)+(Tn(h)||0),(m||m===0)&&(i=m))),!u||h!==i||qf)return!isNaN(h*i)&&i!==""?(m=new Yn(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?Hb:B0,0,f),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!d&&!(t in e)&&Eu(t,i),Ob.call(this,e,t,h,i,f,l||si.stringFilter,c))},Ub=function(e,t,n,i,s){if(Jt(e)&&(e=Ia(e,s,t,n,i)),!tr(e)||e.style&&e.nodeType||Nn(e)||f0(e))return fn(e)?Ia(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Ia(e[a],s,t,n,i);return o},od=function(e,t,n,i,s,o){var a,l,c,u;if(ni[e]&&(a=new ni[e]).init(s,a.rawVars?t[e]:Ub(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Yn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==vo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},$r,qf,ad=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,T=e._overwrite==="auto"&&!Yf,y=e.timeline,M=i.easeReverse||d,w,x,S,P,C,F,O,q,D,Y,$,G,le;if(y&&(!h||!s)&&(s="none"),e._ease=Es(s,Da.ease),e._rEase=M&&(Es(M)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(q=p[0]?Zr(p[0]).harness:0,G=q&&i[q.prop],w=vu(i,Qf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!f?_.render(-1,!0):_.revert(u&&m?pu:ub),_._lazy=0),o){if(Jr(e._startAt=en.set(p,_i({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return mi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(bn||!a&&!f)&&e._startAt.revert(pu),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(a=!1),S=_i({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ri(l),immediateRender:a,stagger:0,parent:g},w),G&&(S[q.prop]=G),Jr(e._startAt=en.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(bn?e._startAt.revert(pu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&ri(l)||l&&!m,x=0;x<p.length;x++){if(C=p[x],O=C._gsap||ed(p)[x]._gsap,e._ptLookup[x]=Y={},Vf[O.id]&&Kr.length&&xu(),$=v===p?x:v.indexOf(C),q&&(D=new q).init(C,G||w,e,$,v)!==!1&&(e._pt=P=new Yn(e._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(J){Y[J]=P}),D.priority&&(F=1)),!q||G)for(S in w)ni[S]&&(D=od(S,w,e,$,C,v))?D.priority&&(F=1):Y[S]=P=sd.call(e,C,S,"get",w[S],$,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),T&&e._pt&&($r=e,Kt.killTweensOf(C,Y,e.globalTime(t)),le=!e.parent,$r=0),e._pt&&l&&(Vf[O.id]=1)}F&&hd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!le,h&&t<=0&&y.render(wi,!0,!0)},Bb=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return qf=1,e.vars[t]="+=0",ad(e,a),qf=0,l?La(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Qt(n)+Tn(d.e)),d.b&&(d.b=u.s+Tn(d.b))},kb=function(e,t){var n=e[0]?Zr(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=yo({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},zb=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Nn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ia=function(e,t,n,i,s){return Jt(e)?e.call(t,n,i,s):fn(e)&&~e.indexOf("random(")?To(e):e},Mu=jf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",O0={};qn(Mu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return O0[r]=1});Mu=Mu.split(",");var en=(function(r){u0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ra(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=i.parent||Kt,v=(Nn(n)||f0(n)?Mr(n[0]):"length"in i)?[n]:Ai(n),T,y,M,w,x,S,P,C;if(a._targets=v.length?ed(v):La("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,m||h||du(c)||du(u)){i=a.vars;var F=i.easeReverse||i.yoyoEase;if(T=a.timeline=new Ln({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),T.kill(),T.parent=T._dp=yr(a),T._start=0,h||du(c)||du(u)){if(w=v.length,P=h&&w0(h),tr(h))for(x in h)~Mu.indexOf(x)&&(C||(C={}),C[x]=h[x]);for(y=0;y<w;y++)M=vu(i,O0),M.stagger=0,F&&(M.easeReverse=F),C&&yo(M,C),S=v[y],M.duration=+Ia(c,yr(a),y,S,v),M.delay=(+Ia(u,yr(a),y,S,v)||0)-a._delay,!h&&w===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),T.to(S,M,P?P(y,S,v):0),T._ease=yt.none;T.duration()?c=u=0:a.timeline=0}else if(m){Ra(_i(T.vars.defaults,{ease:"none"})),T._ease=Es(m.ease||i.ease||"none");var O=0,q,D,Y;if(Nn(m))m.forEach(function($){return T.to(v,$,">")}),T.duration();else{M={};for(x in m)x==="ease"||x==="easeEach"||zb(x,m[x],M,m.easeEach);for(x in M)for(q=M[x].sort(function($,G){return $.t-G.t}),O=0,y=0;y<q.length;y++)D=q[y],Y={ease:D.e,duration:(D.t-(y?q[y-1].t:0))/100*c},Y[x]=D.v,T.to(v,Y,O),O+=Y.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return f===!0&&!Yf&&($r=yr(a),Kt.killTweensOf(v),$r=0),er(g,yr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!m&&a._start===$t(g._time)&&ri(d)&&gb(yr(a))&&g.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-u)||0)),p&&M0(yr(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Lt&&!u?l:i<Lt?0:i,h,f,m,_,p,g,v,T;if(!c)xb(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,T=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(h=$t(d%_),d===l?(m=this._repeat,h=c):(p=$t(d/_),m=~~p,m&&m===p?(h=c,m--):h>c&&(h=c)),g=this._yoyo&&m&1,g&&(h=c-h),p=So(this._tTime,_),h===a&&!o&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render($t(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(b0(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!p&&(mi(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;T&&T.render(i<0?i:T._dur*T._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Gf(this,i,s,o),mi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&mi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Gf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Jr(this,1),!s&&!(u&&!a)&&(d||a||g)&&(mi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Fa||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||ad(this,c),u=this._ease(c/this._dur),Bb(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Cu(this,0),this.parent||y0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Aa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!bn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,$r&&$r.vars.overwrite!==!0)._first||Aa(this),this.parent&&o!==this.timeline.totalDuration()&&Mo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ai(i):a,c=this._ptLookup,u=this._pt,d,h,f,m,_,p,g;if((!s||s==="all")&&pb(a,l))return s==="all"&&(this._pt=0),Aa(this);for(d=this._op=this._op||[],s!=="all"&&(fn(s)&&(_={},qn(s,function(v){return _[v]=1}),s=_),s=kb(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){h=c[g],s==="all"?(d[g]=s,m=h,f={}):(f=d[g]=d[g]||{},m=s);for(_ in m)p=h&&h[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&wu(this,p,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Aa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Pa(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Pa(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Kt.killTweensOf(i,s,o)},e})(Oa);_i(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(r){en[r]=function(){var e=new Ln,t=Hf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var ld=function(e,t,n){return e[t]=n},U0=function(e,t,n){return e[t](n)},Vb=function(e,t,n,i){return e[t](i.fp,n)},Gb=function(e,t,n){return e.setAttribute(t,n)},Ru=function(e,t){return Jt(e[t])?U0:Tu(e[t])&&e.setAttribute?Gb:ld},B0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Hb=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},cd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ud=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Wb=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Xb=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?wu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},qb=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},hd=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Yn=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||B0,this.d=l||this,this.set=c||ld,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=qb,this.m=n,this.mt=s,this.tween=i},r})();qn(jf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Qf[r]=1});gi.TweenMax=gi.TweenLite=en;gi.TimelineLite=gi.TimelineMax=Ln;Kt=new Ln({sortChildren:!1,defaults:Da,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=id;var ws=[],gu={},Yb=[],c0=0,$b=0,Uf=function(e){return(gu[e]||Yb).map(function(t){return t()})},Ua=function(){var e=Date.now(),t=[];e-c0>2&&(Uf("matchMediaInit"),ws.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=ji.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Uf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),c0=e,Uf("matchMedia"))},k0=(function(){function r(t,n){this.selector=n&&Wf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=$b++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Jt(n)&&(s=i,i=n,n=Jt);var o=this,a=function(){var c=Ht,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Wf(s)),Ht=o,d=i.apply(o,arguments),Jt(d)&&o._r.push(d),Ht=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Jt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ht;Ht=null,n(this),Ht=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof en&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ln?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=ws.length;o--;)ws[o].id===this.id&&ws.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ua):a.removeEventListener("change",Ua)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),Kb=(function(){function r(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){tr(n)||(n={matches:n});var o=new k0(0,s||this.scope),a=o.conditions={},l,c,u;Ht&&!o.selector&&(o.selector=Ht.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ji.matchMedia(n[c]),l&&(ws.indexOf(o)<0&&ws.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ua):l.addEventListener("change",Ua),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),bu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return D0(i)})},timeline:function(e){return new Ln(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){fn(e)&&(e=Ai(e)[0]);var s=Zr(e||{}).get,o=n?v0:x0;return n==="native"&&(n=""),e&&(t?o((ni[t]&&ni[t].get||s)(e,t,n,i)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ai(e),e.length>1){var i=e.map(function(u){return Fn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var o=ni[t],a=Zr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;vo._pt=0,d.init(e,n?u+n:u,vo,0,[e]),d.render(1,d),vo._pt&&ud(1,vo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Fn.to(e,_i((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Es(e.ease,Da.ease)),r0(Da,e||{})},config:function(e){return r0(si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ni[a]&&!gi[a]&&La(t+" effect requires "+a+" plugin.")}),Lf[t]=function(a,l,c){return n(Ai(a),_i(l||{},s),c)},o&&(Ln.prototype[t]=function(a,l,c){return this.add(Lf[t](a,tr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){yt[e]=Es(t)},parseEase:function(e,t){return arguments.length?Es(e,t):yt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ln(e),i,s;for(n.smoothChildTiming=ri(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof en&&i.vars.onComplete===i._targets[0]))&&er(n,i,i._start-i._delay),i=s;return er(Kt,n,0),n},context:function(e,t){return e?new k0(e,t):Ht},matchMedia:function(e){return new Kb(e)},matchMediaRefresh:function(){return ws.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ua()},addEventListener:function(e,t){var n=gu[e]||(gu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=gu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:wb,wrapYoyo:Ab,distribute:w0,random:C0,snap:A0,normalize:Eb,getUnit:Tn,clamp:Sb,splitColor:L0,toArray:Ai,selector:Wf,mapRange:P0,pipe:bb,unitize:Tb,interpolate:Cb,shuffle:E0},install:p0,effects:Lf,ticker:ii,updateRoot:Ln.updateRoot,plugins:ni,globalTimeline:Kt,core:{PropTween:Yn,globals:m0,Tween:en,Timeline:Ln,Animation:Oa,getCache:Zr,_removeLinkedListItem:wu,reverting:function(){return bn},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return Yf=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return bu[r]=en[r]});ii.add(Ln.updateRoot);vo=bu.to({},{duration:0});var Zb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Jb=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Zb(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Bf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(fn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}Jb(a,s)}}}},Fn=bu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)bn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Bf("roundProps",Xf),Bf("modifiers"),Bf("snap",A0))||bu;en.version=Ln.version=Fn.version="3.15.1";d0=1;$f()&&bo();var Qb=yt.Power0,jb=yt.Power1,e1=yt.Power2,t1=yt.Power3,n1=yt.Power4,i1=yt.Linear,r1=yt.Quad,s1=yt.Cubic,o1=yt.Quart,a1=yt.Quint,l1=yt.Strong,c1=yt.Elastic,u1=yt.Back,h1=yt.SteppedEase,f1=yt.Bounce,d1=yt.Sine,p1=yt.Expo,m1=yt.Circ;var z0,jr,wo,_d,Ls,g1,V0,xd,_1=function(){return typeof window<"u"},Tr={},Ds=180/Math.PI,Ao=Math.PI/180,Eo=Math.atan2,G0=1e8,vd=/([A-Z])/g,x1=/(left|right|width|margin|padding|x)/i,v1=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},dd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},y1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},S1=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},M1=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},b1=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Z0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},J0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},T1=function(e,t,n){return e.style[t]=n},E1=function(e,t,n){return e.style.setProperty(t,n)},w1=function(e,t,n){return e._gsap[t]=n},A1=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},C1=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},R1=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Zt="transform",oi=Zt+"Origin",P1=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Tr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=nr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=br(i,a)}):this.tfm[e]=o.x?o[e]:br(i,e),e===oi&&(this.tfm.zOrigin=o.zOrigin);else return nr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,t,"")),e=Zt}(s||t)&&this.props.push(e,t,s[e])},Q0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},I1=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(vd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=xd(),(!s||!s.isStart)&&!n[Zt]&&(Q0(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},j0=function(e,t){var n={target:e,props:[],revert:I1,save:P1};return e._gsap||Fn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},eg,pd=function(e,t){var n=jr.createElementNS?jr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):jr.createElement(e);return n&&n.style?n:jr.createElement(e)},xi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(vd,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Co(t)||t,1)||""},H0="O,Moz,ms,Ms,Webkit".split(","),Co=function(e,t,n){var i=t||Ls,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(H0[o]+e in s););return o<0?null:(o===3?"ms":o>=0?H0[o]:"")+e},md=function(){_1()&&window.document&&(z0=window,jr=z0.document,wo=jr.documentElement,Ls=pd("div")||{style:{}},g1=pd("div"),Zt=Co(Zt),oi=Zt+"Origin",Ls.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",eg=!!Co("perspective"),xd=Fn.core.reverting,_d=1)},W0=function(e){var t=e.ownerSVGElement,n=pd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),wo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),wo.removeChild(n),s},X0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},tg=function(e){var t,n;try{t=e.getBBox()}catch{t=W0(e),n=1}return t&&(t.width||t.height)||n||(t=W0(e)),t&&!t.width&&!t.x&&!t.y?{x:+X0(e,["x","cx","x1"])||0,y:+X0(e,["y","cy","y1"])||0,width:0,height:0}:t},ng=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&tg(e))},ts=function(e,t){if(t){var n=e.style,i;t in Tr&&t!==oi&&(t=Zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(vd,"-$1").toLowerCase())):n.removeAttribute(t)}},es=function(e,t,n,i,s,o){var a=new Yn(e._pt,t,n,0,1,o?J0:Z0);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},q0={deg:1,rad:1,turn:1},D1={grid:1,flex:1},ns=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ls.style,l=x1.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",m,_,p,g;if(i===o||!s||q0[i]||q0[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),g=e.getCTM&&ng(e),(f||o==="%")&&(Tr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Qt(f?s/m*d:s/100*m);if(a[l?"width":"height"]=d+(h?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===jr||!_.appendChild)&&(_=jr.body),p=_._gsap,p&&f&&p.width&&l&&p.time===ii.time&&!p.uncache)return Qt(s/p.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,m=e[u],v?e.style[t]=v:ts(e,t)}else(f||o==="%")&&!D1[xi(_,"display")]&&(a.position=xi(e,"position")),_===e&&(a.position="static"),_.appendChild(Ls),m=Ls[u],_.removeChild(Ls),a.position="absolute";return l&&f&&(p=Zr(_),p.time=ii.time,p.width=_[u]),Qt(h?m*s/d:m&&s?d/m*s:0)},br=function(e,t,n,i){var s;return _d||md(),t in nr&&t!=="transform"&&(t=nr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Tr[t]&&t!=="transform"?(s=Va(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Iu(xi(e,oi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Pu[t]&&Pu[t](e,t,n)||xi(e,t)||td(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ns(e,t,s,n)+n:s},L1=function(e,t,n,i){if(!n||n==="none"){var s=Co(t,e,1),o=s&&xi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=xi(e,"borderTopColor"))}var a=new Yn(this._pt,e.style,t,0,1,cd),l=0,c=0,u,d,h,f,m,_,p,g,v,T,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=xi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=xi(e,t)||i,_?e.style[t]=_:ts(e,t)),u=[n,i],id(u),n=u[0],i=u[1],h=n.match(As)||[],M=i.match(As)||[],M.length){for(;d=As.exec(i);)p=d[0],v=i.substring(l,d.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(_=h[c++]||"")&&(f=parseFloat(_)||0,y=_.substr((f+"").length),p.charAt(1)==="="&&(p=Cs(f,p)+y),g=parseFloat(p),T=p.substr((g+"").length),l=As.lastIndex-T.length,T||(T=T||si.units[t]||y,l===i.length&&(i+=T,a.e+=T)),y!==T&&(f=ns(e,t,_,T)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:g-f,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?J0:Z0;return Zf.test(i)&&(a.e=0),this._pt=a,a},Y0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},N1=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Y0[n]||n,t[1]=Y0[i]||i,t.join(" ")},F1=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Tr[a]&&(l=1,a=a==="transformOrigin"?oi:Zt),ts(n,a);l&&(ts(n,Zt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Va(n,1),o.uncache=1,Q0(i)))}},Pu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Yn(e._pt,t,n,0,0,F1);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},za=[1,0,0,1,0,0],ig={},rg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$0=function(e){var t=xi(e,Zt);return rg(t)?za:t.substr(7).match(Kf).map(Qt)},yd=function(e,t){var n=e._gsap||Zr(e),i=e.style,s=$0(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?za:s):(s===za&&!e.offsetParent&&e!==wo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,wo.appendChild(e)),s=$0(e),l?i.display=l:ts(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):wo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},gd=function(e,t,n,i,s,o){var a=e._gsap,l=s||yd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],m=l[1],_=l[2],p=l[3],g=l[4],v=l[5],T=t.split(" "),y=parseFloat(T[0])||0,M=parseFloat(T[1])||0,w,x,S,P;n?l!==za&&(x=f*p-m*_)&&(S=y*(p/x)+M*(-_/x)+(_*v-p*g)/x,P=y*(-m/x)+M*(f/x)-(f*v-m*g)/x,y=S,M=P):(w=tg(e),y=w.x+(~T[0].indexOf("%")?y/100*w.width:y),M=w.y+(~(T[1]||T[0]).indexOf("%")?M/100*w.height:M)),i||i!==!1&&a.smooth?(g=y-c,v=M-u,a.xOffset=d+(g*f+v*_)-g,a.yOffset=h+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[oi]="0px 0px",o&&(es(o,a,"xOrigin",c,y),es(o,a,"yOrigin",u,M),es(o,a,"xOffset",d,a.xOffset),es(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+M)},Va=function(e,t){var n=e._gsap||new rd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=xi(e,oi)||"0",u,d,h,f,m,_,p,g,v,T,y,M,w,x,S,P,C,F,O,q,D,Y,$,G,le,J,I,ne,Re,Oe,ee,ge;return u=d=h=_=p=g=v=T=y=0,f=m=1,n.svg=!!(e.getCTM&&ng(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Zt]!=="none"?l[Zt]:"")),i.scale=i.rotate=i.translate="none"),x=yd(e,n.svg),n.svg&&(n.uncache?(le=e.getBBox(),c=n.xOrigin-le.x+"px "+(n.yOrigin-le.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),gd(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,w=n.yOrigin||0,x!==za&&(F=x[0],O=x[1],q=x[2],D=x[3],u=Y=x[4],d=$=x[5],x.length===6?(f=Math.sqrt(F*F+O*O),m=Math.sqrt(D*D+q*q),_=F||O?Eo(O,F)*Ds:0,v=q||D?Eo(q,D)*Ds+_:0,v&&(m*=Math.abs(Math.cos(v*Ao))),n.svg&&(u-=M-(M*F+w*q),d-=w-(M*O+w*D))):(ge=x[6],Oe=x[7],I=x[8],ne=x[9],Re=x[10],ee=x[11],u=x[12],d=x[13],h=x[14],S=Eo(ge,Re),p=S*Ds,S&&(P=Math.cos(-S),C=Math.sin(-S),G=Y*P+I*C,le=$*P+ne*C,J=ge*P+Re*C,I=Y*-C+I*P,ne=$*-C+ne*P,Re=ge*-C+Re*P,ee=Oe*-C+ee*P,Y=G,$=le,ge=J),S=Eo(-q,Re),g=S*Ds,S&&(P=Math.cos(-S),C=Math.sin(-S),G=F*P-I*C,le=O*P-ne*C,J=q*P-Re*C,ee=D*C+ee*P,F=G,O=le,q=J),S=Eo(O,F),_=S*Ds,S&&(P=Math.cos(S),C=Math.sin(S),G=F*P+O*C,le=Y*P+$*C,O=O*P-F*C,$=$*P-Y*C,F=G,Y=le),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),f=Qt(Math.sqrt(F*F+O*O+q*q)),m=Qt(Math.sqrt($*$+ge*ge)),S=Eo(Y,$),v=Math.abs(S)>2e-4?S*Ds:0,y=ee?1/(ee<0?-ee:ee):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!rg(xi(e,Zt)),G&&e.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Qt(f),n.scaleY=Qt(m),n.rotation=Qt(_)+a,n.rotationX=Qt(p)+a,n.rotationY=Qt(g)+a,n.skewX=v+a,n.skewY=T+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[oi]=Iu(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?U1:eg?sg:O1,n.uncache=0,n},Iu=function(e){return(e=e.split(" "))[0]+" "+e[1]},fd=function(e,t,n){var i=Tn(t);return Qt(parseFloat(t)+parseFloat(ns(e,"x",n+"px",i)))+i},O1=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,sg(e,t)},Ps="0deg",ka="0px",Is=") ",sg=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,T=n.zOrigin,y="",M=g==="auto"&&e&&e!==1||g===!0;if(T&&(d!==Ps||u!==Ps)){var w=parseFloat(u)*Ao,x=Math.sin(w),S=Math.cos(w),P;w=parseFloat(d)*Ao,P=Math.cos(w),o=fd(v,o,x*P*-T),a=fd(v,a,-Math.sin(w)*-T),l=fd(v,l,S*P*-T+T)}p!==ka&&(y+="perspective("+p+Is),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(M||o!==ka||a!==ka||l!==ka)&&(y+=l!==ka||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Is),c!==Ps&&(y+="rotate("+c+Is),u!==Ps&&(y+="rotateY("+u+Is),d!==Ps&&(y+="rotateX("+d+Is),(h!==Ps||f!==Ps)&&(y+="skew("+h+", "+f+Is),(m!==1||_!==1)&&(y+="scale("+m+", "+_+Is),v.style[Zt]=y||"translate(0, 0)"},U1=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,T=parseFloat(o),y=parseFloat(a),M,w,x,S,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ao,c*=Ao,M=Math.cos(l)*d,w=Math.sin(l)*d,x=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=Ao,P=Math.tan(c-u),P=Math.sqrt(1+P*P),x*=P,S*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),M*=P,w*=P)),M=Qt(M),w=Qt(w),x=Qt(x),S=Qt(S)):(M=d,S=h,w=x=0),(T&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(T=ns(f,"x",o,"px"),y=ns(f,"y",a,"px")),(m||_||p||g)&&(T=Qt(T+m-(m*M+_*x)+p),y=Qt(y+_-(m*w+_*S)+g)),(i||s)&&(P=f.getBBox(),T=Qt(T+i/100*P.width),y=Qt(y+s/100*P.height)),P="matrix("+M+","+w+","+x+","+S+","+T+","+y+")",f.setAttribute("transform",P),v&&(f.style[Zt]=P)},B1=function(e,t,n,i,s){var o=360,a=fn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ds:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*G0)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*G0)%o-~~(c/o)*o)),e._pt=h=new Yn(e._pt,t,n,i,c,y1),h.e=u,h.u="deg",e._props.push(n),h},K0=function(e,t){for(var n in t)e[n]=t[n];return e},k1=function(e,t,n){var i=K0({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Zt]=t,a=Va(n,1),ts(n,Zt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Zt],o[Zt]=t,a=Va(n,1),o[Zt]=c);for(l in Tr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Tn(c),m=Tn(u),d=f!==m?ns(n,l,c,m):parseFloat(c),h=parseFloat(u),e._pt=new Yn(e._pt,a,l,d,h-d,dd),e._pt.u=m||0,e._props.push(l));K0(a,i)};qn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Pu[e>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(m){return br(a,m,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(m,_){return f[m]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,f,d)}});var Sd={name:"css",register:md,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,h,f,m,_,p,g,v,T,y,M,w,x,S,P;_d||md(),this.styles=this.styles||j0(e),S=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ni[_]&&od(_,t,n,i,e,s)))){if(f=typeof u,m=Pu[_],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=To(u)),m)m(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Sr.lastIndex=0,Sr.test(c)||(p=Tn(c),g=Tn(u),g?p!==g&&(c=ns(e,_,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),S.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],fn(c)&&~c.indexOf("random(")&&(c=To(c)),Tn(c+"")||c==="auto"||(c+=si.units[_]||Tn(br(e,_))||""),(c+"").charAt(1)==="="&&(c=br(e,_))):c=br(e,_),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),_ in nr&&(_==="autoAlpha"&&(h===1&&br(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,a.visibility),es(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=nr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),T=_ in Tr,T){if(this.styles.save(_),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=xi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=xi(e,"perspective"),C?e.style.perspective=C:ts(e,"perspective")}d=parseFloat(u)}if(y||(M=e._gsap,M.renderTransform&&!t.parseTransform||Va(e,t.parseTransform),w=t.smoothOrigin!==!1&&M.smooth,y=this._pt=new Yn(this._pt,a,Zt,0,1,M.renderTransform,M,0,-1),y.dep=1),_==="scale")this._pt=new Yn(this._pt,M,"scaleY",M.scaleY,(v?Cs(M.scaleY,v+d):d)-M.scaleY||0,dd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(oi,0,a[oi]),u=N1(u),M.svg?gd(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==M.zOrigin&&es(this,M,"zOrigin",M.zOrigin,g),es(this,a,_,Iu(c),Iu(u)));continue}else if(_==="svgOrigin"){gd(e,u,1,w,0,this);continue}else if(_ in ig){B1(this,M,_,h,v?Cs(h,v+u):u);continue}else if(_==="smoothOrigin"){es(this,M,"smooth",M.smooth,u);continue}else if(_==="force3D"){M[_]=u;continue}else if(_==="transform"){k1(this,u,e);continue}}else _ in a||(_=Co(_)||_);if(T||(d||d===0)&&(h||h===0)&&!v1.test(u)&&_ in a)p=(c+"").substr((h+"").length),d||(d=0),g=Tn(u)||(_ in si.units?si.units[_]:p),p!==g&&(h=ns(e,_,c,g)),this._pt=new Yn(this._pt,T?M:a,_,h,(v?Cs(h,v+d):d)-h,!T&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?b1:dd),this._pt.u=g||0,T&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=M1):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=S1);else if(_ in a)L1.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,s);else if(_!=="parseTransform"){Eu(_,u);continue}T||(_ in a?S.push(_,0,a[_]):typeof e[_]=="function"?S.push(_,2,e[_]()):S.push(_,1,c||e[_])),o.push(_)}}x&&hd(this)},render:function(e,t){if(t.tween._time||!xd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:br,aliases:nr,getSetter:function(e,t,n){var i=nr[t];return i&&i.indexOf(",")<0&&(t=i),t in Tr&&t!==oi&&(e._gsap.x||br(e,"x"))?n&&V0===n?t==="scale"?A1:w1:(V0=n||{})&&(t==="scale"?C1:R1):e.style&&!Tu(e.style[t])?T1:~t.indexOf("-")?E1:Ru(e,t)},core:{_removeProperty:ts,_getMatrix:yd}};Fn.utils.checkPrefix=Co;Fn.core.getStyleSaver=j0;(function(r,e,t,n){var i=qn(r+","+e+","+t,function(s){Tr[s]=1});qn(e,function(s){si.units[s]="deg",ig[s]=1}),nr[i[13]]=r+","+e,qn(n,function(s){var o=s.split(":");nr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Fn.registerPlugin(Sd);var Du=Fn.registerPlugin(Sd)||Fn,NC=Du.core.Tween;function og(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function z1(r,e,t){return e&&og(r.prototype,e),t&&og(r,t),r}var En,Fu,V1,ai,is,rs,Po,lg,Ns,Io,cg,Er,Gi,ug,hg=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},fg=1,Ro=[],at=[],Hi=[],Ha=Date.now,Md=function(e,t){return t},G1=function(){var e=Io.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,at),i.push.apply(i,Hi),at=n,Hi=i,Md=function(o,a){return t[o](a)}},Ar=function(e,t){return~Hi.indexOf(e)&&Hi[Hi.indexOf(e)+1][t]},Wa=function(e){return!!~cg.indexOf(e)},Kn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},$n=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Lu="scrollLeft",Nu="scrollTop",bd=function(){return Er&&Er.isPressed||at.cache++},Ou=function(e,t){var n=function i(s){if(s||s===0){fg&&ai.history.scrollRestoration!=="manual"&&(ai.history.scrollRestoration="manual");var o=Er&&Er.isPressed;s=i.v=Math.round(s)||(Er&&Er.iOS?1:0),e(s),i.cacheID=at.cache,o&&Md("ss",s)}else(t||at.cache!==i.cacheID||Md("ref"))&&(i.cacheID=at.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:Lu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ou(function(r){return arguments.length?ai.scrollTo(r,an.sc()):ai.pageXOffset||is[Lu]||rs[Lu]||Po[Lu]||0})},an={s:Nu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Ou(function(r){return arguments.length?ai.scrollTo(On.sc(),r):ai.pageYOffset||is[Nu]||rs[Nu]||Po[Nu]||0})},Zn=function(e,t){return(t&&t._ctx&&t._ctx.selector||En.utils.toArray)(e)[0]||(typeof e=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},H1=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},wr=function(e,t){var n=t.s,i=t.sc;Wa(e)&&(e=is.scrollingElement||rs);var s=at.indexOf(e),o=i===an.sc?1:2;!~s&&(s=at.push(e)-1),at[s+o]||Kn(e,"scroll",bd);var a=at[s+o],l=a||(at[s+o]=Ou(Ar(e,n),!0)||(Wa(e)?i:Ou(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=En.getProperty(e,"scrollBehavior")==="smooth"),l},Uu=function(e,t,n){var i=e,s=e,o=Ha(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=Ha();_||p-o>l?(s=i,i=m,a=o,o=p):n?i+=m:i=s+(m-s)/(p-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(m){var _=a,p=s,g=Ha();return(m||m===0)&&m!==i&&u(m),o===a||g-a>c?0:(i+(n?p:-p))/((n?g:o)-_)*1e3};return{update:u,reset:d,getVelocity:h}},Ga=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ag=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},dg=function(){Io=En.core.globals().ScrollTrigger,Io&&Io.core&&G1()},pg=function(e){return En=e||hg(),!Fu&&En&&typeof document<"u"&&document.body&&(ai=window,is=document,rs=is.documentElement,Po=is.body,cg=[ai,is,rs,Po],V1=En.utils.clamp,ug=En.core.context||function(){},Ns="onpointerenter"in Po?"pointer":"mouse",lg=jt.isTouch=ai.matchMedia&&ai.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ai||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=jt.eventTypes=("ontouchstart"in rs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in rs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return fg=0},500),Fu=1),Io||dg(),Fu};On.op=an;at.cache=0;var jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Fu||pg(En)||console.warn("Please gsap.registerPlugin(Observer)"),Io||dg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,v=n.onDrag,T=n.onPress,y=n.onRelease,M=n.onRight,w=n.onLeft,x=n.onUp,S=n.onDown,P=n.onChangeX,C=n.onChangeY,F=n.onChange,O=n.onToggleX,q=n.onToggleY,D=n.onHover,Y=n.onHoverEnd,$=n.onMove,G=n.ignoreCheck,le=n.isNormalizer,J=n.onGestureStart,I=n.onGestureEnd,ne=n.onWheel,Re=n.onEnable,Oe=n.onDisable,ee=n.onClick,ge=n.scrollSpeed,be=n.capture,Ce=n.allowClicks,ye=n.lockAxis,De=n.onLockAxis;this.target=a=Zn(a)||rs,this.vars=n,f&&(f=En.utils.toArray(f)),i=i||1e-9,s=s||0,m=m||1,ge=ge||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ai.getComputedStyle(Po).lineHeight)||22);var St,Ie,Ve,Ne,ke,ft,ht,Q=this,je=0,Ut=0,dt=n.passive||!u&&n.passive!==!1,it=wr(a,On),At=wr(a,an),Ct=it(),z=At(),pt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gi[0]==="pointerdown",lt=Wa(a),He=a.ownerDocument||is,Se=[0,0,0],Ye=[0,0,0],Le=0,ze=function(){return Le=Ha()},R=function(U,ae){return(Q.event=U)&&f&&H1(U.target,f)||ae&&pt&&U.pointerType!=="touch"||G&&G(U,ae)},b=function(){Q._vx.reset(),Q._vy.reset(),Ie.pause(),d&&d(Q)},W=function(){var U=Q.deltaX=ag(Se),ae=Q.deltaY=ag(Ye),ie=Math.abs(U)>=i,V=Math.abs(ae)>=i;F&&(ie||V)&&F(Q,U,ae,Se,Ye),ie&&(M&&Q.deltaX>0&&M(Q),w&&Q.deltaX<0&&w(Q),P&&P(Q),O&&Q.deltaX<0!=je<0&&O(Q),je=Q.deltaX,Se[0]=Se[1]=Se[2]=0),V&&(S&&Q.deltaY>0&&S(Q),x&&Q.deltaY<0&&x(Q),C&&C(Q),q&&Q.deltaY<0!=Ut<0&&q(Q),Ut=Q.deltaY,Ye[0]=Ye[1]=Ye[2]=0),(Ne||Ve)&&($&&$(Q),Ve&&(p&&Ve===1&&p(Q),v&&v(Q),Ve=0),Ne=!1),ft&&!(ft=!1)&&De&&De(Q),ke&&(ne(Q),ke=!1),St=0},fe=function(U,ae,ie){Se[ie]+=U,Ye[ie]+=ae,Q._vx.update(U),Q._vy.update(ae),c?St||(St=requestAnimationFrame(W)):W()},ue=function(U,ae){ye&&!ht&&(Q.axis=ht=Math.abs(U)>Math.abs(ae)?"x":"y",ft=!0),ht!=="y"&&(Se[2]+=U,Q._vx.update(U,!0)),ht!=="x"&&(Ye[2]+=ae,Q._vy.update(ae,!0)),c?St||(St=requestAnimationFrame(W)):W()},_e=function(U){if(!R(U,1)){U=Ga(U,u);var ae=U.clientX,ie=U.clientY,V=ae-Q.x,L=ie-Q.y,ce=Q.isDragging;Q.x=ae,Q.y=ie,(ce||(V||L)&&(Math.abs(Q.startX-ae)>=s||Math.abs(Q.startY-ie)>=s))&&(Ve||(Ve=ce?2:1),ce||(Q.isDragging=!0),ue(V,L))}},xe=Q.onPress=function(pe){R(pe,1)||pe&&pe.button||(Q.axis=ht=null,Ie.pause(),Q.isPressed=!0,pe=Ga(pe),je=Ut=0,Q.startX=Q.x=pe.clientX,Q.startY=Q.y=pe.clientY,Q._vx.reset(),Q._vy.reset(),Kn(le?a:He,Gi[1],_e,dt,!0),Q.deltaX=Q.deltaY=0,T&&T(Q))},Z=Q.onRelease=function(pe){if(!R(pe,1)){$n(le?a:He,Gi[1],_e,!0);var U=!isNaN(Q.y-Q.startY),ae=Q.isDragging,ie=ae&&(Math.abs(Q.x-Q.startX)>3||Math.abs(Q.y-Q.startY)>3),V=Ga(pe);!ie&&U&&(Q._vx.reset(),Q._vy.reset(),u&&Ce&&En.delayedCall(.08,function(){if(Ha()-Le>300&&!pe.defaultPrevented){if(pe.target.click)pe.target.click();else if(He.createEvent){var L=He.createEvent("MouseEvents");L.initMouseEvent("click",!0,!0,ai,1,V.screenX,V.screenY,V.clientX,V.clientY,!1,!1,!1,!1,0,null),pe.target.dispatchEvent(L)}}})),Q.isDragging=Q.isGesturing=Q.isPressed=!1,d&&ae&&!le&&Ie.restart(!0),Ve&&W(),g&&ae&&g(Q),y&&y(Q,ie)}},se=function(U){return U.touches&&U.touches.length>1&&(Q.isGesturing=!0)&&J(U,Q.isDragging)},me=function(){return(Q.isGesturing=!1)||I(Q)},N=function(U){if(!R(U)){var ae=it(),ie=At();fe((ae-Ct)*ge,(ie-z)*ge,1),Ct=ae,z=ie,d&&Ie.restart(!0)}},re=function(U){if(!R(U)){U=Ga(U,u),ne&&(ke=!0);var ae=(U.deltaMode===1?l:U.deltaMode===2?ai.innerHeight:1)*m;fe(U.deltaX*ae,U.deltaY*ae,0),d&&!le&&Ie.restart(!0)}},te=function(U){if(!R(U)){var ae=U.clientX,ie=U.clientY,V=ae-Q.x,L=ie-Q.y;Q.x=ae,Q.y=ie,Ne=!0,d&&Ie.restart(!0),(V||L)&&ue(V,L)}},Te=function(U){Q.event=U,D(Q)},de=function(U){Q.event=U,Y(Q)},Me=function(U){return R(U)||Ga(U,u)&&ee(Q)};Ie=Q._dc=En.delayedCall(h||.25,b).pause(),Q.deltaX=Q.deltaY=0,Q._vx=Uu(0,50,!0),Q._vy=Uu(0,50,!0),Q.scrollX=it,Q.scrollY=At,Q.isDragging=Q.isGesturing=Q.isPressed=!1,ug(this),Q.enable=function(pe){return Q.isEnabled||(Kn(lt?He:a,"scroll",bd),o.indexOf("scroll")>=0&&Kn(lt?He:a,"scroll",N,dt,be),o.indexOf("wheel")>=0&&Kn(a,"wheel",re,dt,be),(o.indexOf("touch")>=0&&lg||o.indexOf("pointer")>=0)&&(Kn(a,Gi[0],xe,dt,be),Kn(He,Gi[2],Z),Kn(He,Gi[3],Z),Ce&&Kn(a,"click",ze,!0,!0),ee&&Kn(a,"click",Me),J&&Kn(He,"gesturestart",se),I&&Kn(He,"gestureend",me),D&&Kn(a,Ns+"enter",Te),Y&&Kn(a,Ns+"leave",de),$&&Kn(a,Ns+"move",te)),Q.isEnabled=!0,Q.isDragging=Q.isGesturing=Q.isPressed=Ne=Ve=!1,Q._vx.reset(),Q._vy.reset(),Ct=it(),z=At(),pe&&pe.type&&xe(pe),Re&&Re(Q)),Q},Q.disable=function(){Q.isEnabled&&(Ro.filter(function(pe){return pe!==Q&&Wa(pe.target)}).length||$n(lt?He:a,"scroll",bd),Q.isPressed&&(Q._vx.reset(),Q._vy.reset(),$n(le?a:He,Gi[1],_e,!0)),$n(lt?He:a,"scroll",N,be),$n(a,"wheel",re,be),$n(a,Gi[0],xe,be),$n(He,Gi[2],Z),$n(He,Gi[3],Z),$n(a,"click",ze,!0),$n(a,"click",Me),$n(He,"gesturestart",se),$n(He,"gestureend",me),$n(a,Ns+"enter",Te),$n(a,Ns+"leave",de),$n(a,Ns+"move",te),Q.isEnabled=Q.isPressed=Q.isDragging=!1,Oe&&Oe(Q))},Q.kill=Q.revert=function(){Q.disable();var pe=Ro.indexOf(Q);pe>=0&&Ro.splice(pe,1),Er===Q&&(Er=0)},Ro.push(Q),le&&Wa(a)&&(Er=Q),Q.enable(_)},z1(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();jt.version="3.15.1";jt.create=function(r){return new jt(r)};jt.register=pg;jt.getAll=function(){return Ro.slice()};jt.getById=function(r){return Ro.filter(function(e){return e.vars.id===r})[0]};hg()&&En.registerPlugin(jt);var Fe,Fo,ut,Dt,Si,It,Ud,ju,il,Ja,qa,Bu,Un,nh,Pd,Qn,mg,gg,Oo,Dg,Td,Lg,Jn,Id,Ng,Fg,ss,Dd,Bd,Uo,kd,os,Ld,Ed,ku=1,Bn=Date.now,wd=Bn(),Pi=0,Ya=0,_g=function(e,t,n){var i=yi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},xg=function(e,t){return t&&(!yi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},W1=function r(){return Ya&&requestAnimationFrame(r)},vg=function(){return nh=1},yg=function(){return nh=0},ir=function(e){return e},$a=function(e){return Math.round(e*1e5)/1e5||0},Og=function(){return typeof window<"u"},Ug=function(){return Fe||Og()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},zs=function(e){return!!~Ud.indexOf(e)},Bg=function(e){return(e==="Height"?kd:ut["inner"+e])||Si["client"+e]||It["client"+e]},kg=function(e){return Ar(e,"getBoundingClientRect")||(zs(e)?function(){return Qu.width=ut.innerWidth,Qu.height=kd,Qu}:function(){return Cr(e)})},X1=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Ar(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Bg(s):e["client"+s])||0}},q1=function(e,t){return!t||~Hi.indexOf(e)?kg(e):function(){return Qu}},rr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ar(e,n))?o()-kg(e)()[s]:zs(e)?(Si[n]||It[n])-Bg(i):e[n]-e["offset"+i])},zu=function(e,t){for(var n=0;n<Oo.length;n+=3)(!t||~t.indexOf(Oo[n+1]))&&e(Oo[n],Oo[n+1],Oo[n+2])},yi=function(e){return typeof e=="string"},kn=function(e){return typeof e=="function"},Ka=function(e){return typeof e=="number"},Fs=function(e){return typeof e=="object"},Xa=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Do=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Lo=Math.abs,zg="left",Vg="top",zd="right",Vd="bottom",Us="width",Bs="height",Qa="Right",ja="Left",el="Top",tl="Bottom",ln="padding",Ci="margin",ko="Width",Gd="Height",dn="px",Ri=function(e){return ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Y1=function(e){var t=Ri(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Sg=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Cr=function(e,t){var n=t&&Ri(e)[Pd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},eh=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Gg=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},$1=function(e){return function(t){return Fe.utils.snap(Gg(e),t)}},Hd=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},K1=function(e){return function(t,n){return Hd(Gg(e))(t,n.direction)}},Vu=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},yn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Gu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Mg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Hu={toggleActions:"play",anticipatePin:0},th={top:0,left:0,center:.5,bottom:1,right:1},$u=function(e,t){if(yi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in th?th[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Wu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,m=Dt.createElement("div"),_=zs(n)||Ar(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?It:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+d+";color:"+T+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(y+=(i===an?zd:Vd)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+i.op.d2],Ku(m,0,i,v),m},Ku=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ko]=1,s["border"+a+ko]=0,s[n.p]=t+"px",Fe.set(e,s)},ct=[],Nd={},rl,bg=function(){return Bn()-Pi>34&&(rl||(rl=requestAnimationFrame(Rr)))},No=function(){(!Jn||!Jn.isPressed||Jn.startX>It.clientWidth)&&(at.cache++,Jn?rl||(rl=requestAnimationFrame(Rr)):Rr(),Pi||Gs("scrollStart"),Pi=Bn())},Ad=function(){Fg=ut.innerWidth,Ng=ut.innerHeight},Za=function(e){at.cache++,(e===!0||!Un&&!Lg&&!Dt.fullscreenElement&&!Dt.webkitFullscreenElement&&(!Id||Fg!==ut.innerWidth||Math.abs(ut.innerHeight-Ng)>ut.innerHeight*.25))&&ju.restart(!0)},Vs={},Z1=[],Hg=function r(){return vn(st,"scrollEnd",r)||Os(!0)},Gs=function(e){return Vs[e]&&Vs[e].map(function(t){return t()})||Z1},vi=[],Wg=function(e){for(var t=0;t<vi.length;t+=5)(!e||vi[t+4]&&vi[t+4].query===e)&&(vi[t].style.cssText=vi[t+1],vi[t].getBBox&&vi[t].setAttribute("transform",vi[t+2]||""),vi[t+3].uncache=1)},Xg=function(){at.cache++,at.forEach(function(e){return kn(e)&&(e.rec=e())})},Wd=function(e,t){var n;for(Qn=0;Qn<ct.length;Qn++)n=ct[Qn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));os=!0,t&&Wg(t),t||Gs("revert")},qg=function(e,t){at.cache++,(t||!jn)&&at.forEach(function(n){return kn(n)&&n.cacheID++&&(n.rec=0)}),yi(e)&&(Bd=e,ut.history.scrollRestoration!==e&&(ut.history.scrollRestoration=e))},jn,ks=0,Tg,J1=function(){if(Tg!==ks){var e=Tg=ks;requestAnimationFrame(function(){return e===ks&&Os(!0)})}},Yg=function(){It.appendChild(Uo),kd=!Jn&&Uo.offsetHeight||ut.innerHeight,It.removeChild(Uo)},Eg=function(e){return il(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Os=function(e,t){if(Si=Dt.documentElement,It=Dt.body,Ud=[ut,Dt,Si,It],Pi&&!e&&!os){yn(st,"scrollEnd",Hg);return}Yg(),jn=st.isRefreshing=!0,os||Xg();var n=Gs("refreshInit");Dg&&st.sort(),t||Wd(),at.forEach(function(i){kn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),os=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Ld=1,Eg(!0),ct.forEach(function(i){var s=rr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Eg(!1),Ld=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),at.forEach(function(i){kn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),qg(Bd,1),ju.pause(),ks++,jn=2,Rr(2),ct.forEach(function(i){return kn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),jn=st.isRefreshing=!1,Gs("refresh")},Fd=0,Zu=1,nl,Rr=function(e){if(e===2||!jn&&!os){st.isUpdating=!0,nl&&nl.update(0);var t=ct.length,n=Bn(),i=n-wd>=50,s=t&&ct[0].scroll();if(Zu=Fd>s?-1:1,jn||(Fd=s),i&&(Pi&&!nh&&n-Pi>200&&(Pi=0,Gs("scrollEnd")),qa=wd,wd=n),Zu<0){for(Qn=t;Qn-- >0;)ct[Qn]&&ct[Qn].update(0,i);Zu=1}else for(Qn=0;Qn<t;Qn++)ct[Qn]&&ct[Qn].update(0,i);st.isUpdating=!1}rl=0},Od=[zg,Vg,Vd,zd,Ci+tl,Ci+Qa,Ci+el,Ci+ja,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ju=Od.concat([Us,Bs,"boxSizing","max"+ko,"max"+Gd,"position",Ci,ln,ln+el,ln+Qa,ln+tl,ln+ja]),Q1=function(e,t,n){Bo(n);var i=e._gsap;if(i.spacerIsNative)Bo(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Cd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Od.length,o=t.style,a=e.style,l;s--;)l=Od[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Vd]=a[zd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Us]=eh(e,On)+dn,o[Bs]=eh(e,an)+dn,o[ln]=a[Ci]=a[Vg]=a[zg]="0",Bo(i),a[Us]=a["max"+ko]=n[Us],a[Bs]=a["max"+Gd]=n[Bs],a[ln]=n[ln],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},j1=/([A-Z])/g,Bo=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(j1,"-$1").toLowerCase())}},Xu=function(e){for(var t=Ju.length,n=e.style,i=[],s=0;s<t;s++)i.push(Ju[s],n[Ju[s]]);return i.t=e,i},eT=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Qu={left:0,top:0},wg=function(e,t,n,i,s,o,a,l,c,u,d,h,f,m){kn(e)&&(e=e(l)),yi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?$u("0"+e.substr(3),n):0));var _=f?f.time():0,p,g,v;if(f&&f.seek(0),isNaN(e)||(e=+e),Ka(e))f&&(e=Fe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&Ku(a,n,i,!0);else{kn(t)&&(t=t(l));var T=(e||"0").split(" "),y,M,w,x;v=Zn(t,l)||It,y=Cr(v)||{},(!y||!y.left&&!y.top)&&Ri(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Cr(v),x?v.style.display=x:v.style.removeProperty("display")),M=$u(T[0],y[i.d]),w=$u(T[1]||"0",n),e=y[i.p]-c[i.p]-u+M+s-w,a&&Ku(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var S=e+n,P=o._isStart;p="scroll"+i.d2,Ku(o,S,i,P&&S>20||!P&&(d?Math.max(It[p],Si[p]):o.parentNode[p])<=S+1),d&&(c=Cr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+dn))}return f&&v&&(p=Cr(v),f.seek(h),g=Cr(v),f._caScrollDist=p[i.p]-g[i.p],e=e/f._caScrollDist*h),f&&f.seek(_),f?e:Math.round(e)},tT=/(webkit|moz|length|cssText|inset)/i,Ag=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===It){e._stOrig=s.cssText,a=Ri(e);for(o in a)!+o&&!tT.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},$g=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},qu=function(e,t,n){var i={};i[t.p]="+="+n,Fe.set(e,i)},Cg=function(e,t){var n=wr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,m={};c=c||n();var _=$g(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return _(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){at.cache++,o.tween&&Rr()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Fe.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},yn(e,"wheel",n.wheelHandler),st.isTouch&&yn(e,"touchmove",n.wheelHandler),s},st=(function(){function r(t,n){Fo||r.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Dd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ya){this.update=this.refresh=this.kill=ir;return}n=Sg(yi(n)||Ka(n)||n.nodeType?{trigger:n}:n,Hu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,M=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,P=s.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:an,F=!d&&d!==0,O=Zn(n.scroller||ut),q=Fe.core.getCache(O),D=zs(O),Y=("pinType"in n?n.pinType:Ar(O,"pinType")||D&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=F&&n.toggleActions.split(" "),le="markers"in n?n.markers:Hu.markers,J=D?0:parseFloat(Ri(O)["border"+C.p2+ko])||0,I=this,ne=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Re=X1(O,D,C),Oe=q1(O,D),ee=0,ge=0,be=0,Ce=wr(O,C),ye,De,St,Ie,Ve,Ne,ke,ft,ht,Q,je,Ut,dt,it,At,Ct,z,pt,lt,He,Se,Ye,Le,ze,R,b,W,fe,ue,_e,xe,Z,se,me,N,re,te,Te,de;if(I._startClamp=I._endClamp=!1,I._dir=C,p*=45,I.scroller=O,I.scroll=x?x.time.bind(x):Ce,Ie=Ce(),os&&Ce.rec==null&&(Ce.rec=Ie),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(Dg=1,n.refreshPriority===-9999&&(nl=I)),q.tweenScroll=q.tweenScroll||{top:Cg(O,an),left:Cg(O,On)},I.tweenTo=ye=q.tweenScroll[C.p],I.scrubDuration=function(ie){se=Ka(ie)&&ie,se?Z?Z.duration(ie):Z=Fe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:se,paused:!0,onComplete:function(){return g&&g(I)}}):(Z&&Z.progress(1).kill(),Z=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(d),_e=0,l||(l=i.vars.id)),y&&((!Fs(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in It.style&&Fe.set(D?[It,Si]:O,{scrollBehavior:"auto"}),at.forEach(function(ie){return kn(ie)&&ie.target===(D?Dt.scrollingElement||Si:O)&&(ie.smooth=!1)}),St=kn(y.snapTo)?y.snapTo:y.snapTo==="labels"?$1(i):y.snapTo==="labelsDirectional"?K1(i):y.directional!==!1?function(ie,V){return Hd(y.snapTo)(ie,Bn()-ge<500?0:V.direction)}:Fe.utils.snap(y.snapTo),me=y.duration||{min:.1,max:2},me=Fs(me)?Ja(me.min,me.max):Ja(me,me),N=Fe.delayedCall(y.delay||se/2||.1,function(){var ie=Ce(),V=Bn()-ge<500,L=ye.tween;if((V||Math.abs(I.getVelocity())<10)&&!L&&!nh&&ee!==ie){var ce=(ie-Ne)/it,ve=i&&!F?i.totalProgress():ce,Ae=V?0:(ve-xe)/(Bn()-qa)*1e3||0,We=Fe.utils.clamp(-ce,1-ce,Lo(Ae/2)*Ae/.185),Ge=ce+(y.inertia===!1?0:We),et,Je,we=y,mt=we.onStart,$e=we.onInterrupt,Mt=we.onComplete;if(et=St(Ge,I),Ka(et)||(et=Ge),Je=Math.max(0,Math.round(Ne+et*it)),ie<=ke&&ie>=Ne&&Je!==ie){if(L&&!L._initted&&L.data<=Lo(Je-ie))return;y.inertia===!1&&(We=et-ce),ye(Je,{duration:me(Lo(Math.max(Lo(Ge-ve),Lo(et-ve))*.185/Ae/.05||0)),ease:y.ease||"power3",data:Lo(Je-ie),onInterrupt:function(){return N.restart(!0)&&$e&&Do(I,$e)},onComplete:function(){I.update(),ee=Ce(),i&&!F&&(Z?Z.resetTo("totalProgress",et,i._tTime/i._tDur):i.progress(et)),_e=xe=i&&!F?i.totalProgress():I.progress,v&&v(I),Mt&&Do(I,Mt)}},ie,We*it,Je-ie-We*it),mt&&Do(I,mt,ye.tween)}}else I.isActive&&ee!==ie&&N.restart(!0)}).pause()),l&&(Nd[l]=I),h=I.trigger=Zn(h||f!==!0&&f),de=h&&h._gsap&&h._gsap.stRevert,de&&(de=de(I)),f=f===!0?h:Zn(f),yi(a)&&(a={targets:h,className:a}),f&&(m===!1||m===Ci||(m=!m&&f.parentNode&&f.parentNode.style&&Ri(f.parentNode).display==="flex"?!1:ln),I.pin=f,De=Fe.core.getCache(f),De.spacer?At=De.pinState:(w&&(w=Zn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),De.spacerIsNative=!!w,w&&(De.spacerState=Xu(w))),De.spacer=pt=w||Dt.createElement("div"),pt.classList.add("pin-spacer"),l&&pt.classList.add("pin-spacer-"+l),De.pinState=At=Xu(f)),n.force3D!==!1&&Fe.set(f,{force3D:!0}),I.spacer=pt=De.spacer,ue=Ri(f),ze=ue[m+C.os2],He=Fe.getProperty(f),Se=Fe.quickSetter(f,C.a,dn),Cd(f,pt,ue),z=Xu(f)),le){Ut=Fs(le)?Sg(le,Mg):Mg,Q=Wu("scroller-start",l,O,C,Ut,0),je=Wu("scroller-end",l,O,C,Ut,0,Q),lt=Q["offset"+C.op.d2];var Me=Zn(Ar(O,"content")||O);ft=this.markerStart=Wu("start",l,Me,C,Ut,lt,0,x),ht=this.markerEnd=Wu("end",l,Me,C,Ut,lt,0,x),x&&(Te=Fe.quickSetter([ft,ht],C.a,dn)),!Y&&!(Hi.length&&Ar(O,"fixedMarkers")===!0)&&(Y1(D?It:O),Fe.set([Q,je],{force3D:!0}),b=Fe.quickSetter(Q,C.a,dn),fe=Fe.quickSetter(je,C.a,dn))}if(x){var pe=x.vars.onUpdate,U=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){I.update(0,0,1),pe&&pe.apply(x,U||[])})}if(I.previous=function(){return ct[ct.indexOf(I)-1]},I.next=function(){return ct[ct.indexOf(I)+1]},I.revert=function(ie,V){if(!V)return I.kill(!0);var L=ie!==!1||!I.enabled,ce=Un;L!==I.isReverted&&(L&&(re=Math.max(Ce(),I.scroll.rec||0),be=I.progress,te=i&&i.progress()),ft&&[ft,ht,Q,je].forEach(function(ve){return ve.style.display=L?"none":"block"}),L&&(Un=I,I.update(L)),f&&(!M||!I.isActive)&&(L?Q1(f,pt,At):Cd(f,pt,Ri(f),R)),L||I.update(L),Un=ce,I.isReverted=L)},I.refresh=function(ie,V,L,ce){if(!((Un||!I.enabled)&&!V)){if(f&&ie&&Pi){yn(r,"scrollEnd",Hg);return}!jn&&ne&&ne(I),Un=I,ye.tween&&!L&&(ye.tween.kill(),ye.tween=0),Z&&Z.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var ve=Re(),Ae=Oe(),We=x?x.duration():rr(O,C),Ge=it<=.01||!it,et=0,Je=ce||0,we=Fs(L)?L.end:n.end,mt=n.endTrigger||h,$e=Fs(L)?L.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Mt=I.pinnedContainer=n.pinnedContainer&&Zn(n.pinnedContainer,I),Bt=h&&Math.max(0,ct.indexOf(I))||0,bt=Bt,zt,Rt,tn,Di,Wt,Nt,ei,Pr,Ir,Xi,E,B,j;for(le&&Fs(L)&&(B=Fe.getProperty(Q,C.p),j=Fe.getProperty(je,C.p));bt-- >0;)Nt=ct[bt],Nt.end||Nt.refresh(0,1)||(Un=I),ei=Nt.pin,ei&&(ei===h||ei===f||ei===Mt)&&!Nt.isReverted&&(Xi||(Xi=[]),Xi.unshift(Nt),Nt.revert(!0,!0)),Nt!==ct[bt]&&(Bt--,bt--);for(kn($e)&&($e=$e(I)),$e=_g($e,"start",I),Ne=wg($e,h,ve,C,Ce(),ft,Q,I,Ae,J,Y,We,x,I._startClamp&&"_startClamp")||(f?-.001:0),kn(we)&&(we=we(I)),yi(we)&&!we.indexOf("+=")&&(~we.indexOf(" ")?we=(yi($e)?$e.split(" ")[0]:"")+we:(et=$u(we.substr(2),ve),we=yi($e)?$e:(x?Fe.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ne):Ne)+et,mt=h)),we=_g(we,"end",I),ke=Math.max(Ne,wg(we||(mt?"100% 0":We),mt,ve,C,Ce()+et,ht,je,I,Ae,J,Y,We,x,I._endClamp&&"_endClamp"))||-.001,et=0,bt=Bt;bt--;)Nt=ct[bt]||{},ei=Nt.pin,ei&&Nt.start-Nt._pinPush<=Ne&&!x&&Nt.end>0&&(zt=Nt.end-(I._startClamp?Math.max(0,Nt.start):Nt.start),(ei===h&&Nt.start-Nt._pinPush<Ne||ei===Mt)&&isNaN($e)&&(et+=zt*(1-Nt.progress)),ei===f&&(Je+=zt));if(Ne+=et,ke+=et,I._startClamp&&(I._startClamp+=et),I._endClamp&&!jn&&(I._endClamp=ke||-.001,ke=Math.min(ke,rr(O,C))),it=ke-Ne||(Ne-=.01)&&.001,Ge&&(be=Fe.utils.clamp(0,1,Fe.utils.normalize(Ne,ke,re))),I._pinPush=Je,ft&&et&&(zt={},zt[C.a]="+="+et,Mt&&(zt[C.p]="-="+Ce()),Fe.set([ft,ht],zt)),f&&!(Ld&&I.end>=rr(O,C)))zt=Ri(f),Di=C===an,tn=Ce(),Ye=parseFloat(He(C.a))+Je,!We&&ke>1&&(E=(D?Dt.scrollingElement||Si:O).style,E={style:E,value:E["overflow"+C.a.toUpperCase()]},D&&Ri(It)["overflow"+C.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+C.a.toUpperCase()]="scroll")),Cd(f,pt,zt),z=Xu(f),Rt=Cr(f,!0),Pr=Y&&wr(O,Di?On:an)(),m?(R=[m+C.os2,it+Je+dn],R.t=pt,bt=m===ln?eh(f,C)+it+Je:0,bt&&(R.push(C.d,bt+dn),pt.style.flexBasis!=="auto"&&(pt.style.flexBasis=bt+dn)),Bo(R),Mt&&ct.forEach(function(X){X.pin===Mt&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),Y&&Ce(re)):(bt=eh(f,C),bt&&pt.style.flexBasis!=="auto"&&(pt.style.flexBasis=bt+dn)),Y&&(Wt={top:Rt.top+(Di?tn-Ne:Pr)+dn,left:Rt.left+(Di?Pr:tn-Ne)+dn,boxSizing:"border-box",position:"fixed"},Wt[Us]=Wt["max"+ko]=Math.ceil(Rt.width)+dn,Wt[Bs]=Wt["max"+Gd]=Math.ceil(Rt.height)+dn,Wt[Ci]=Wt[Ci+el]=Wt[Ci+Qa]=Wt[Ci+tl]=Wt[Ci+ja]="0",Wt[ln]=zt[ln],Wt[ln+el]=zt[ln+el],Wt[ln+Qa]=zt[ln+Qa],Wt[ln+tl]=zt[ln+tl],Wt[ln+ja]=zt[ln+ja],Ct=eT(At,Wt,M),jn&&Ce(0)),i?(Ir=i._initted,Td(1),i.render(i.duration(),!0,!0),Le=He(C.a)-Ye+it+Je,W=Math.abs(it-Le)>1,Y&&W&&Ct.splice(Ct.length-2,2),i.render(0,!0,!0),Ir||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Td(0)):Le=it,E&&(E.value?E.style["overflow"+C.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+C.a));else if(h&&Ce()&&!x)for(Rt=h.parentNode;Rt&&Rt!==It;)Rt._pinOffset&&(Ne-=Rt._pinOffset,ke-=Rt._pinOffset),Rt=Rt.parentNode;Xi&&Xi.forEach(function(X){return X.revert(!1,!0)}),I.start=Ne,I.end=ke,Ie=Ve=jn?re:Ce(),!x&&!jn&&!os&&(Ie<re&&Ce(re),I.scroll.rec=0),I.revert(!1,!0),ge=Bn(),N&&(ee=-1,N.restart(!0)),Un=0,i&&F&&(i._initted||te)&&i.progress()!==te&&i.progress(te||0,!0).render(i.time(),!0,!0),(Ge||be!==I.progress||x||_||i&&!i._initted)&&(i&&!F&&(i._initted||be||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ne<-.001&&!be?Fe.utils.normalize(Ne,ke,0):be,!0),I.progress=Ge||(Ie-Ne)/it===be?0:be),f&&m&&(pt._pinOffset=Math.round(I.progress*Le)),Z&&Z.invalidate(),isNaN(B)||(B-=Fe.getProperty(Q,C.p),j-=Fe.getProperty(je,C.p),qu(Q,C,B),qu(ft,C,B-(ce||0)),qu(je,C,j),qu(ht,C,j-(ce||0))),Ge&&!jn&&I.update(),u&&!jn&&!dt&&(dt=!0,u(I),dt=!1)}},I.getVelocity=function(){return(Ce()-Ve)/(Bn()-qa)*1e3||0},I.endAnimation=function(){Xa(I.callbackAnimation),i&&(Z?Z.progress(1):i.paused()?F||Xa(i,I.direction<0,1):Xa(i,i.reversed()))},I.labelToScroll=function(ie){return i&&i.labels&&(Ne||I.refresh()||Ne)+i.labels[ie]/i.duration()*it||0},I.getTrailing=function(ie){var V=ct.indexOf(I),L=I.direction>0?ct.slice(0,V).reverse():ct.slice(V+1);return(yi(ie)?L.filter(function(ce){return ce.vars.preventOverlaps===ie}):L).filter(function(ce){return I.direction>0?ce.end<=Ne:ce.start>=ke})},I.update=function(ie,V,L){if(!(x&&!L&&!ie)){var ce=jn===!0?re:I.scroll(),ve=ie?0:(ce-Ne)/it,Ae=ve<0?0:ve>1?1:ve||0,We=I.progress,Ge,et,Je,we,mt,$e,Mt,Bt;if(V&&(Ve=Ie,Ie=x?Ce():ce,y&&(xe=_e,_e=i&&!F?i.totalProgress():Ae)),p&&f&&!Un&&!ku&&Pi&&(!Ae&&Ne<ce+(ce-Ve)/(Bn()-qa)*p?Ae=1e-4:Ae===1&&ke>ce+(ce-Ve)/(Bn()-qa)*p&&(Ae=.9999)),Ae!==We&&I.enabled){if(Ge=I.isActive=!!Ae&&Ae<1,et=!!We&&We<1,$e=Ge!==et,mt=$e||!!Ae!=!!We,I.direction=Ae>We?1:-1,I.progress=Ae,mt&&!Un&&(Je=Ae&&!We?0:Ae===1?1:We===1?2:3,F&&(we=!$e&&G[Je+1]!=="none"&&G[Je+1]||G[Je],Bt=i&&(we==="complete"||we==="reset"||we in i))),P&&($e||Bt)&&(Bt||d||!i)&&(kn(P)?P(I):I.getTrailing(P).forEach(function(tn){return tn.endAnimation()})),F||(Z&&!Un&&!ku?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo("totalProgress",Ae,i._tTime/i._tDur):(Z.vars.totalProgress=Ae,Z.invalidate().restart())):i&&i.totalProgress(Ae,!!(Un&&(ge||ie)))),f){if(ie&&m&&(pt.style[m+C.os2]=ze),!Y)Se($a(Ye+Le*Ae));else if(mt){if(Mt=!ie&&Ae>We&&ke+1>ce&&ce+1>=rr(O,C),M)if(!ie&&(Ge||Mt)){var bt=Cr(f,!0),zt=ce-Ne;Ag(f,It,bt.top+(C===an?zt:0)+dn,bt.left+(C===an?0:zt)+dn)}else Ag(f,pt);Bo(Ge||Mt?Ct:z),W&&Ae<1&&Ge||Se(Ye+(Ae===1&&!Mt?Le:0))}}y&&!ye.tween&&!Un&&!ku&&N.restart(!0),a&&($e||T&&Ae&&(Ae<1||!Ed))&&il(a.targets).forEach(function(tn){return tn.classList[Ge||T?"add":"remove"](a.className)}),o&&!F&&!ie&&o(I),mt&&!Un?(F&&(Bt&&(we==="complete"?i.pause().totalProgress(1):we==="reset"?i.restart(!0).pause():we==="restart"?i.restart(!0):i[we]()),o&&o(I)),($e||!Ed)&&(c&&$e&&Do(I,c),$[Je]&&Do(I,$[Je]),T&&(Ae===1?I.kill(!1,1):$[Je]=0),$e||(Je=Ae===1?1:3,$[Je]&&Do(I,$[Je]))),S&&!Ge&&Math.abs(I.getVelocity())>(Ka(S)?S:2500)&&(Xa(I.callbackAnimation),Z?Z.progress(1):Xa(i,we==="reverse"?1:!Ae,1))):F&&o&&!Un&&o(I)}if(fe){var Rt=x?ce/x.duration()*(x._caScrollDist||0):ce;b(Rt+(Q._isFlipped?1:0)),fe(Rt)}Te&&Te(-ce/x.duration()*(x._caScrollDist||0))}},I.enable=function(ie,V){I.enabled||(I.enabled=!0,yn(O,"resize",Za),D||yn(O,"scroll",No),ne&&yn(r,"refreshInit",ne),ie!==!1&&(I.progress=be=0,Ie=Ve=ee=Ce()),V!==!1&&I.refresh())},I.getTween=function(ie){return ie&&ye?ye.tween:Z},I.setPositions=function(ie,V,L,ce){if(x){var ve=x.scrollTrigger,Ae=x.duration(),We=ve.end-ve.start;ie=ve.start+We*ie/Ae,V=ve.start+We*V/Ae}I.refresh(!1,!1,{start:xg(ie,L&&!!I._startClamp),end:xg(V,L&&!!I._endClamp)},ce),I.update()},I.adjustPinSpacing=function(ie){if(R&&ie){var V=R.indexOf(C.d)+1;R[V]=parseFloat(R[V])+ie+dn,R[1]=parseFloat(R[1])+ie+dn,Bo(R)}},I.disable=function(ie,V){if(ie!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,V||Z&&Z.pause(),re=0,De&&(De.uncache=1),ne&&vn(r,"refreshInit",ne),N&&(N.pause(),ye.tween&&ye.tween.kill()&&(ye.tween=0)),!D)){for(var L=ct.length;L--;)if(ct[L].scroller===O&&ct[L]!==I)return;vn(O,"resize",Za),D||vn(O,"scroll",No)}},I.kill=function(ie,V){I.disable(ie,V),Z&&!V&&Z.kill(),l&&delete Nd[l];var L=ct.indexOf(I);L>=0&&ct.splice(L,1),L===Qn&&Zu>0&&Qn--,L=0,ct.forEach(function(ce){return ce.scroller===I.scroller&&(L=1)}),L||jn||os||(I.scroll.rec=0),i&&(i.scrollTrigger=null,ie&&i.revert({kill:!1}),V||i.kill()),ft&&[ft,ht,Q,je].forEach(function(ce){return ce.parentNode&&ce.parentNode.removeChild(ce)}),nl===I&&(nl=0),f&&(De&&(De.uncache=1),L=0,ct.forEach(function(ce){return ce.pin===f&&L++}),L||(De.spacer=0)),n.onKill&&n.onKill(I)},ct.push(I),I.enable(!1,!1),de&&de(I),i&&i.add&&!it){var ae=I.update;I.update=function(){I.update=ae,at.cache++,Ne||ke||I.refresh()},Fe.delayedCall(.01,I.update),it=.01,Ne=ke=0}else I.refresh();f&&J1()},r.register=function(n){return Fo||(Fe=n||Ug(),Og()&&window.document&&r.enable(),Fo=Ya),Fo},r.defaults=function(n){if(n)for(var i in n)Hu[i]=n[i];return Hu},r.disable=function(n,i){Ya=0,ct.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(ut,"wheel",No),vn(Dt,"scroll",No),clearInterval(Bu),vn(Dt,"touchcancel",ir),vn(It,"touchstart",ir),Vu(vn,Dt,"pointerdown,touchstart,mousedown",vg),Vu(vn,Dt,"pointerup,touchend,mouseup",yg),ju.kill(),zu(vn);for(var s=0;s<at.length;s+=3)Gu(vn,at[s],at[s+1]),Gu(vn,at[s],at[s+2])},r.enable=function(){if(ut=window,Dt=document,Si=Dt.documentElement,It=Dt.body,Fe){if(il=Fe.utils.toArray,Ja=Fe.utils.clamp,Dd=Fe.core.context||ir,Td=Fe.core.suppressOverwrites||ir,Bd=ut.history.scrollRestoration||"auto",Fd=ut.pageYOffset||0,Fe.core.globals("ScrollTrigger",r),It){Ya=1,Uo=document.createElement("div"),Uo.style.height="100vh",Uo.style.position="absolute",Yg(),W1(),jt.register(Fe),r.isTouch=jt.isTouch,ss=jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Id=jt.isTouch===1,yn(ut,"wheel",No),Ud=[ut,Dt,Si,It],Fe.matchMedia?(r.matchMedia=function(u){var d=Fe.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Fe.addEventListener("matchMediaInit",function(){Xg(),Wd()}),Fe.addEventListener("matchMediaRevert",function(){return Wg()}),Fe.addEventListener("matchMedia",function(){Os(0,1),Gs("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return Ad(),Ad})):console.warn("Requires GSAP 3.11.0 or later"),Ad(),yn(Dt,"scroll",No);var n=It.hasAttribute("style"),i=It.style,s=i.borderTopStyle,o=Fe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Cr(It),an.m=Math.round(a.top+an.sc())||0,On.m=Math.round(a.left+On.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(It.setAttribute("style",""),It.removeAttribute("style")),Bu=setInterval(bg,250),Fe.delayedCall(.5,function(){return ku=0}),yn(Dt,"touchcancel",ir),yn(It,"touchstart",ir),Vu(yn,Dt,"pointerdown,touchstart,mousedown",vg),Vu(yn,Dt,"pointerup,touchend,mouseup",yg),Pd=Fe.utils.checkPrefix("transform"),Ju.push(Pd),Fo=Bn(),ju=Fe.delayedCall(.2,Os).pause(),Oo=[Dt,"visibilitychange",function(){var u=ut.innerWidth,d=ut.innerHeight;Dt.hidden?(mg=u,gg=d):(mg!==u||gg!==d)&&Za()},Dt,"DOMContentLoaded",Os,ut,"load",Os,ut,"resize",Za],zu(yn),ct.forEach(function(u){return u.enable(0,1)}),l=0;l<at.length;l+=3)Gu(vn,at[l],at[l+1]),Gu(vn,at[l],at[l+2])}else if(Dt){var c=function u(){r.enable(),Dt.removeEventListener("DOMContentLoaded",u)};Dt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Ed=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Bu)||(Bu=i)&&setInterval(bg,i),"ignoreMobileResize"in n&&(Id=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(zu(vn)||zu(yn,n.autoRefreshEvents||"none"),Lg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Zn(n),o=at.indexOf(s),a=zs(s);~o&&at.splice(o,a?6:2),i&&(a?Hi.unshift(ut,i,It,i,Si,i):Hi.unshift(s,i))},r.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(yi(n)?Zn(n):n).getBoundingClientRect(),a=o[s?Us:Bs]*i||0;return s?o.right-a>0&&o.left+a<ut.innerWidth:o.bottom-a>0&&o.top+a<ut.innerHeight},r.positionInViewport=function(n,i,s){yi(n)&&(n=Zn(n));var o=n.getBoundingClientRect(),a=o[s?Us:Bs],l=i==null?a/2:i in th?th[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ut.innerWidth:(o.top+l)/ut.innerHeight},r.killAll=function(n){if(ct.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Vs.killAll||[];Vs={},i.forEach(function(s){return s()})}},r})();st.version="3.15.1";st.saveStyles=function(r){return r?il(r).forEach(function(e){if(e&&e.style){var t=vi.indexOf(e);t>=0&&vi.splice(t,5),vi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),Dd())}}):vi};st.revert=function(r,e){return Wd(!r,e)};st.create=function(r,e){return new st(r,e)};st.refresh=function(r){return r?Za(!0):(Fo||st.register())&&Os(!0)};st.update=function(r){return++at.cache&&Rr(r===!0?2:0)};st.clearScrollMemory=qg;st.maxScroll=function(r,e){return rr(r,e?On:an)};st.getScrollFunc=function(r,e){return wr(Zn(r),e?On:an)};st.getById=function(r){return Nd[r]};st.getAll=function(){return ct.filter(function(r){return r.vars.id!=="ScrollSmoother"})};st.isScrolling=function(){return!!Pi};st.snapDirectional=Hd;st.addEventListener=function(r,e){var t=Vs[r]||(Vs[r]=[]);~t.indexOf(e)||t.push(e)};st.removeEventListener=function(r,e){var t=Vs[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};st.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Fe.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(m){d.length||f.restart(!0),d.push(m.trigger),h.push(m),s<=d.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&kn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return kn(s)&&(s=s(),yn(st,"refresh",function(){return s=e.batchMax()})),il(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(st.create(c))}),t};var Rg=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Rd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(jt.isTouch?" pinch-zoom":""):"none",e===Si&&r(It,t)},Yu={auto:1,scroll:1},nT=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Fe.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==It&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Yu[(l=Ri(s)).overflowY]||Yu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!zs(s)&&(Yu[(l=Ri(s)).overflowY]||Yu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Kg=function(e,t,n,i){return jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&nT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Dt,jt.eventTypes[0],Ig,!1,!0)},onDisable:function(){return vn(Dt,jt.eventTypes[0],Ig,!0)}})},iT=/(input|label|select|textarea)/i,Pg,Ig=function(e){var t=iT.test(e.target.tagName);(t||Pg)&&(e._gsapAllow=!0,Pg=t)},rT=function(e){Fs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Zn(e.target)||Si,u=Fe.core.globals().ScrollSmoother,d=u&&u.get(),h=ss&&(e.content&&Zn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=wr(c,an),m=wr(c,On),_=1,p=(jt.isTouch&&ut.visualViewport?ut.visualViewport.scale*ut.visualViewport.width:ut.outerWidth)/ut.innerWidth,g=0,v=kn(i)?function(){return i(a)}:function(){return i||2.8},T,y,M=Kg(c,e.type,!0,s),w=function(){return y=!1},x=ir,S=ir,P=function(){l=rr(c,an),S=Ja(ss?1:0,l),n&&(x=Ja(0,rr(c,On))),T=ks},C=function(){h._gsap.y=$a(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},F=function(){if(y){requestAnimationFrame(w);var le=$a(a.deltaY/2),J=S(f.v-le);if(h&&J!==f.v+f.offset){f.offset=J-f.v;var I=$a((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=at.cache,Rr()}return!0}f.offset&&C(),y=!0},O,q,D,Y,$=function(){P(),O.isActive()&&O.vars.scrollY>l&&(f()>l?O.progress(1)&&f(l):O.resetTo("scrollY",l))};return h&&Fe.set(h,{y:"+=0"}),e.ignoreCheck=function(G){return ss&&G.type==="touchmove"&&F(G)||_>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){y=!1;var G=_;_=$a((ut.visualViewport&&ut.visualViewport.scale||1)/p),O.pause(),G!==_&&Rd(c,_>1.01?!0:n?!1:"x"),q=m(),D=f(),P(),T=ks},e.onRelease=e.onGestureStart=function(G,le){if(f.offset&&C(),!le)Y.restart(!0);else{at.cache++;var J=v(),I,ne;n&&(I=m(),ne=I+J*.05*-G.velocityX/.227,J*=Rg(m,I,ne,rr(c,On)),O.vars.scrollX=x(ne)),I=f(),ne=I+J*.05*-G.velocityY/.227,J*=Rg(f,I,ne,rr(c,an)),O.vars.scrollY=S(ne),O.invalidate().duration(J).play(.01),(ss&&O.vars.scrollY>=l||I>=l-1)&&Fe.to({},{onUpdate:$,duration:J})}o&&o(G)},e.onWheel=function(){O._ts&&O.pause(),Bn()-g>1e3&&(T=0,g=Bn())},e.onChange=function(G,le,J,I,ne){if(ks!==T&&P(),le&&n&&m(x(I[2]===le?q+(G.startX-G.x):m()+le-I[1])),J){f.offset&&C();var Re=ne[2]===J,Oe=Re?D+G.startY-G.y:f()+J-ne[1],ee=S(Oe);Re&&Oe!==ee&&(D+=ee-Oe),f(ee)}(J||le)&&Rr()},e.onEnable=function(){Rd(c,n?!1:"x"),st.addEventListener("refresh",$),yn(ut,"resize",$),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=m.smooth=!1),M.enable()},e.onDisable=function(){Rd(c,!0),vn(ut,"resize",$),st.removeEventListener("refresh",$),M.kill()},e.lockAxis=e.lockAxis!==!1,a=new jt(e),a.iOS=ss,ss&&!f()&&f(1),ss&&Fe.ticker.add(ir),Y=a._dc,O=Fe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:$g(f,f(),function(){return O.pause()})},onUpdate:Rr,onComplete:Y.vars.onComplete}),a};st.sort=function(r){if(kn(r))return ct.sort(r);var e=ut.pageYOffset||0;return st.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ut.innerHeight}),ct.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};st.observe=function(r){return new jt(r)};st.normalizeScroll=function(r){if(typeof r>"u")return Jn;if(r===!0&&Jn)return Jn.enable();if(r===!1){Jn&&Jn.kill(),Jn=r;return}var e=r instanceof jt?r:rT(r);return Jn&&Jn.target===e.target&&Jn.kill(),zs(e.target)&&(Jn=e),e};st.core={_getVelocityProp:Uu,_inputObserver:Kg,_scrollers:at,_proxies:Hi,bridge:{ss:function(){Pi||Gs("scrollStart"),Pi=Bn()},ref:function(){return Un}}};Ug()&&Fe.registerPlugin(st);function sT(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function oT(r,e,t,n,i){let s={move:r,variations:i};return e&&(s.suffix=e),t&&(s.nag=t),n!==null&&(s.comment=n),s}function aT(...r){let[e,...t]=r,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function lT(r,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:r,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function cT(r,e){function t(){this.constructor=r}t.prototype=e.prototype,r.prototype=new t}function Vo(r,e,t,n){var i=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Vo.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}cT(Vo,Error);function Xd(r,e,t){return t=t||" ",r.length>e?r:(e-=r.length,t+=t.repeat(e),r+t.slice(0,e))}Vo.prototype.format=function(r){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<r.length;n++)if(r[n].source===this.location.source){t=r[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+s.line+":"+s.column;if(t){var a=this.location.end,l=Xd("",s.line.toString().length," "),c=t[i.line-1],u=i.line===a.line?a.column:c.length+1,d=u-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+s.line+" | "+c+`
`+l+" | "+Xd("",i.column-1," ")+Xd("",d,"^")}else e+=`
 at `+o}return e};Vo.buildMessage=function(r,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?s(d[0])+"-"+s(d[1]):s(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function s(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(r)+" but "+l(e)+" found."};function uT(r,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:$e},s=$e,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",m="$",_="{",p="}",g=";",v="(",T=")",y="1-0",M="0-1",w="1/2-1/2",x="*",S=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,F=/^[.]/,O=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,D=/^[!?]/,Y=/^[^}]/,$=/^[^\r\n]/,G=/^[ \t\r\n]/,le=Ge("tag pair"),J=ve("[",!1),I=ve('"',!1),ne=ve("]",!1),Re=Ge("tag name"),Oe=Ae([["a","z"],["A","Z"]],!1,!1),ee=Ge("tag value"),ge=Ae(['"'],!0,!1),be=Ge("move number"),Ce=Ae([["0","9"]],!1,!1),ye=ve(".",!1),De=Ae(["."],!1,!1),St=Ge("standard algebraic notation"),Ie=ve("O-O-O",!1),Ve=ve("O-O",!1),Ne=ve("0-0-0",!1),ke=ve("0-0",!1),ft=Ae([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ht=Ae(["+","#"],!1,!1),Q=Ge("suffix annotation"),je=Ae(["!","?"],!1,!1),Ut=Ge("NAG"),dt=ve("$",!1),it=Ge("brace comment"),At=ve("{",!1),Ct=Ae(["}"],!0,!1),z=ve("}",!1),pt=Ge("rest of line comment"),lt=ve(";",!1),He=Ae(["\r",`
`],!0,!1),Se=Ge("variation"),Ye=ve("(",!1),Le=ve(")",!1),ze=Ge("game termination marker"),R=ve("1-0",!1),b=ve("0-1",!1),W=ve("1/2-1/2",!1),fe=ve("*",!1),ue=Ge("whitespace"),_e=Ae([" ","	","\r",`
`],!1,!1),xe=function(A,k){return lT(A,k)},Z=function(A){return Object.fromEntries(A)},se=function(A,k){return[A,k]},me=function(A,k){return{root:A,marker:k}},N=function(A,k){return aT(sT(A),...k.flat())},re=function(A,k,H,oe,he){return oT(A,k,H,oe,he)},te=function(A){return A},Te=function(A){return A.replace(/[\r\n]+/g," ")},de=function(A){return A.trim()},Me=function(A){return A},pe=function(A,k){return{result:A,comment:k}},U=e.peg$currPos|0,ae=[{line:1,column:1}],ie=U,V=e.peg$maxFailExpected||[],L=e.peg$silentFails|0,ce;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=i[e.startRule]}function ve(A,k){return{type:"literal",text:A,ignoreCase:k}}function Ae(A,k,H){return{type:"class",parts:A,inverted:k,ignoreCase:H}}function We(){return{type:"end"}}function Ge(A){return{type:"other",description:A}}function et(A){var k=ae[A],H;if(k)return k;if(A>=ae.length)H=ae.length-1;else for(H=A;!ae[--H];);for(k=ae[H],k={line:k.line,column:k.column};H<A;)r.charCodeAt(H)===10?(k.line++,k.column=1):k.column++,H++;return ae[A]=k,k}function Je(A,k,H){var oe=et(A),he=et(k),Ee={source:n,start:{offset:A,line:oe.line,column:oe.column},end:{offset:k,line:he.line,column:he.column}};return Ee}function we(A){U<ie||(U>ie&&(ie=U,V=[]),V.push(A))}function mt(A,k,H){return new Vo(Vo.buildMessage(A,k),A,k,H)}function $e(){var A,k,H;return A=U,k=Mt(),H=Rt(),A=xe(k,H),A}function Mt(){var A,k,H;for(A=U,k=[],H=Bt();H!==t;)k.push(H),H=Bt();return H=X(),A=Z(k),A}function Bt(){var A,k,H,oe,he,Ee,Xe;return L++,A=U,X(),r.charCodeAt(U)===91?(k=o,U++):(k=t,L===0&&we(J)),k!==t?(X(),H=bt(),H!==t?(X(),r.charCodeAt(U)===34?(oe=a,U++):(oe=t,L===0&&we(I)),oe!==t?(he=zt(),r.charCodeAt(U)===34?(Ee=a,U++):(Ee=t,L===0&&we(I)),Ee!==t?(X(),r.charCodeAt(U)===93?(Xe=l,U++):(Xe=t,L===0&&we(ne)),Xe!==t?A=se(H,he):(U=A,A=t)):(U=A,A=t)):(U=A,A=t)):(U=A,A=t)):(U=A,A=t),L--,A===t&&L===0&&we(le),A}function bt(){var A,k,H;if(L++,A=U,k=[],H=r.charAt(U),S.test(H)?U++:(H=t,L===0&&we(Oe)),H!==t)for(;H!==t;)k.push(H),H=r.charAt(U),S.test(H)?U++:(H=t,L===0&&we(Oe));else k=t;return k!==t?A=r.substring(A,U):A=k,L--,A===t&&(k=t,L===0&&we(Re)),A}function zt(){var A,k,H;for(L++,A=U,k=[],H=r.charAt(U),P.test(H)?U++:(H=t,L===0&&we(ge));H!==t;)k.push(H),H=r.charAt(U),P.test(H)?U++:(H=t,L===0&&we(ge));return A=r.substring(A,U),L--,k=t,L===0&&we(ee),A}function Rt(){var A,k,H;return A=U,k=tn(),X(),H=j(),H===t&&(H=null),X(),A=me(k,H),A}function tn(){var A,k,H,oe;for(A=U,k=Ir(),k===t&&(k=null),H=[],oe=Di();oe!==t;)H.push(oe),oe=Di();return A=N(k,H),A}function Di(){var A,k,H,oe,he,Ee,Xe,rt;if(A=U,X(),Wt(),X(),k=Nt(),k!==t){for(H=ei(),H===t&&(H=null),oe=[],he=Pr();he!==t;)oe.push(he),he=Pr();for(he=X(),Ee=Ir(),Ee===t&&(Ee=null),Xe=[],rt=B();rt!==t;)Xe.push(rt),rt=B();A=re(k,H,oe,Ee,Xe)}else U=A,A=t;return A}function Wt(){var A,k,H,oe,he,Ee;for(L++,A=U,k=[],H=r.charAt(U),C.test(H)?U++:(H=t,L===0&&we(Ce));H!==t;)k.push(H),H=r.charAt(U),C.test(H)?U++:(H=t,L===0&&we(Ce));if(r.charCodeAt(U)===46?(H=c,U++):(H=t,L===0&&we(ye)),H!==t){for(oe=X(),he=[],Ee=r.charAt(U),F.test(Ee)?U++:(Ee=t,L===0&&we(De));Ee!==t;)he.push(Ee),Ee=r.charAt(U),F.test(Ee)?U++:(Ee=t,L===0&&we(De));k=[k,H,oe,he],A=k}else U=A,A=t;return L--,A===t&&(k=t,L===0&&we(be)),A}function Nt(){var A,k,H,oe,he,Ee;if(L++,A=U,k=U,r.substr(U,5)===u?(H=u,U+=5):(H=t,L===0&&we(Ie)),H===t&&(r.substr(U,3)===d?(H=d,U+=3):(H=t,L===0&&we(Ve)),H===t&&(r.substr(U,5)===h?(H=h,U+=5):(H=t,L===0&&we(Ne)),H===t&&(r.substr(U,3)===f?(H=f,U+=3):(H=t,L===0&&we(ke)),H===t))))if(H=U,oe=r.charAt(U),S.test(oe)?U++:(oe=t,L===0&&we(Oe)),oe!==t){if(he=[],Ee=r.charAt(U),O.test(Ee)?U++:(Ee=t,L===0&&we(ft)),Ee!==t)for(;Ee!==t;)he.push(Ee),Ee=r.charAt(U),O.test(Ee)?U++:(Ee=t,L===0&&we(ft));else he=t;he!==t?(oe=[oe,he],H=oe):(U=H,H=t)}else U=H,H=t;return H!==t?(oe=r.charAt(U),q.test(oe)?U++:(oe=t,L===0&&we(ht)),oe===t&&(oe=null),H=[H,oe],k=H):(U=k,k=t),k!==t?A=r.substring(A,U):A=k,L--,A===t&&(k=t,L===0&&we(St)),A}function ei(){var A,k,H;for(L++,A=U,k=[],H=r.charAt(U),D.test(H)?U++:(H=t,L===0&&we(je));H!==t;)k.push(H),k.length>=2?H=t:(H=r.charAt(U),D.test(H)?U++:(H=t,L===0&&we(je)));return k.length<1?(U=A,A=t):A=k,L--,A===t&&(k=t,L===0&&we(Q)),A}function Pr(){var A,k,H,oe,he;if(L++,A=U,X(),r.charCodeAt(U)===36?(k=m,U++):(k=t,L===0&&we(dt)),k!==t){if(H=U,oe=[],he=r.charAt(U),C.test(he)?U++:(he=t,L===0&&we(Ce)),he!==t)for(;he!==t;)oe.push(he),he=r.charAt(U),C.test(he)?U++:(he=t,L===0&&we(Ce));else oe=t;oe!==t?H=r.substring(H,U):H=oe,H!==t?A=te(H):(U=A,A=t)}else U=A,A=t;return L--,A===t&&L===0&&we(Ut),A}function Ir(){var A;return A=Xi(),A===t&&(A=E()),A}function Xi(){var A,k,H,oe,he;if(L++,A=U,r.charCodeAt(U)===123?(k=_,U++):(k=t,L===0&&we(At)),k!==t){for(H=U,oe=[],he=r.charAt(U),Y.test(he)?U++:(he=t,L===0&&we(Ct));he!==t;)oe.push(he),he=r.charAt(U),Y.test(he)?U++:(he=t,L===0&&we(Ct));H=r.substring(H,U),r.charCodeAt(U)===125?(oe=p,U++):(oe=t,L===0&&we(z)),oe!==t?A=Te(H):(U=A,A=t)}else U=A,A=t;return L--,A===t&&(k=t,L===0&&we(it)),A}function E(){var A,k,H,oe,he;if(L++,A=U,r.charCodeAt(U)===59?(k=g,U++):(k=t,L===0&&we(lt)),k!==t){for(H=U,oe=[],he=r.charAt(U),$.test(he)?U++:(he=t,L===0&&we(He));he!==t;)oe.push(he),he=r.charAt(U),$.test(he)?U++:(he=t,L===0&&we(He));H=r.substring(H,U),A=de(H)}else U=A,A=t;return L--,A===t&&(k=t,L===0&&we(pt)),A}function B(){var A,k,H,oe;return L++,A=U,X(),r.charCodeAt(U)===40?(k=v,U++):(k=t,L===0&&we(Ye)),k!==t?(H=tn(),H!==t?(X(),r.charCodeAt(U)===41?(oe=T,U++):(oe=t,L===0&&we(Le)),oe!==t?A=Me(H):(U=A,A=t)):(U=A,A=t)):(U=A,A=t),L--,A===t&&L===0&&we(Se),A}function j(){var A,k,H;return L++,A=U,r.substr(U,3)===y?(k=y,U+=3):(k=t,L===0&&we(R)),k===t&&(r.substr(U,3)===M?(k=M,U+=3):(k=t,L===0&&we(b)),k===t&&(r.substr(U,7)===w?(k=w,U+=7):(k=t,L===0&&we(W)),k===t&&(r.charCodeAt(U)===42?(k=x,U++):(k=t,L===0&&we(fe))))),k!==t?(X(),H=Ir(),H===t&&(H=null),A=pe(k,H)):(U=A,A=t),L--,A===t&&(k=t,L===0&&we(ze)),A}function X(){var A,k;for(L++,A=[],k=r.charAt(U),G.test(k)?U++:(k=t,L===0&&we(_e));k!==t;)A.push(k),k=r.charAt(U),G.test(k)?U++:(k=t,L===0&&we(_e));return L--,k=t,L===0&&we(ue),A}if(ce=s(),e.peg$library)return{peg$result:ce,peg$currPos:U,peg$FAILED:t,peg$maxFailExpected:V,peg$maxFailPos:ie};if(ce!==t&&U===r.length)return ce;throw ce!==t&&U<r.length&&we(We()),mt(V,ie<r.length?r.charAt(ie):null,ie<r.length?Je(ie,ie+1):Je(ie,ie))}var rh=0xffffffffffffffffn;function qd(r,e){return(r<<e|r>>64n-e)&0xffffffffffffffffn}function Zg(r,e){return r*e&rh}function hT(r){return function(){let e=BigInt(r&rh),t=BigInt(r>>64n&rh),n=Zg(qd(Zg(e,5n),7n),9n);return t^=e,e=(qd(e,24n)^t^t<<16n)&rh,t=qd(t,37n),r=t<<64n|e,n}}var ah=hT(0xa187eb39cdcaed8f31c4b365b102e01en),fT=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ah()))),dT=Array.from({length:8},()=>ah()),pT=Array.from({length:16},()=>ah()),Yd=ah(),zn="w",Mi="b",cn="p",Qd="n",sh="b",ol="r",cs="q",pn="k",$d="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",zo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:i,from:s,to:o,flags:a,captured:l,promotion:c}=t,u=Sn(s),d=Sn(o);this.color=n,this.piece=i,this.from=u,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in nt)nt[h]&a&&(this.flags+=Hs[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Hs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Hs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Hs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Hs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Hs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Hs.BIG_PAWN)>-1}},wn=-1,Hs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var nt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},jd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},mT={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},gT={...jd,...mT},Ze={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Kd={b:[16,32,17,15],w:[-16,-32,-17,-15]},Jg={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},_T=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],xT=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],vT={p:1,n:2,b:4,r:8,q:16,k:32},yT="pnbrqkPNBRQK",Qg=[Qd,sh,ol,cs],ST=7,MT=6,bT=1,TT=0,ih={[pn]:nt.KSIDE_CASTLE,[cs]:nt.QSIDE_CASTLE},as={w:[{square:Ze.a1,flag:nt.QSIDE_CASTLE},{square:Ze.h1,flag:nt.KSIDE_CASTLE}],b:[{square:Ze.a8,flag:nt.QSIDE_CASTLE},{square:Ze.h8,flag:nt.KSIDE_CASTLE}]},ET={b:bT,w:MT},Zd="--";function Ws(r){return r>>4}function al(r){return r&15}function e_(r){return"0123456789".indexOf(r)!==-1}function Sn(r){let e=al(r),t=Ws(r);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function sl(r){return r===zn?Mi:zn}function wT(r){let e=r.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(e_(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of s){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function AT(r,e){let t=r.from,n=r.to,i=r.piece,s=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,d=e[l].to,h=e[l].piece;i===h&&t!==u&&n===d&&(s++,Ws(t)===Ws(u)&&o++,al(t)===al(u)&&a++)}return s>0?o>0&&a>0?Sn(t):a>0?Sn(t).charAt(1):Sn(t).charAt(0):""}function ls(r,e,t,n,i,s=void 0,o=nt.NORMAL){let a=Ws(n);if(i===cn&&(a===ST||a===TT))for(let l=0;l<Qg.length;l++){let c=Qg[l];r.push({color:e,from:t,to:n,piece:i,captured:s,promotion:c,flags:o|nt.PROMOTION})}else r.push({color:e,from:t,to:n,piece:i,captured:s,flags:o})}function jg(r){let e=r.charAt(0);return e>="a"&&e<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:cn:(e=e.toLowerCase(),e==="o"?pn:e)}function Jd(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var oh=class{_board=new Array(128);_turn=zn;_header={};_kings={w:wn,b:wn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=$d,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:wn,b:wn},this._turn=zn,this._castling={w:0,b:0},this._epSquare=wn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...gT},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:a,error:l}=wT(e);if(!a)throw new Error(l)}let s=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<s.length;a++){let l=s.charAt(a);if(l==="/")o+=8;else if(e_(l))o+=parseInt(l,10);else{let c=l<"a"?zn:Mi;this._put({type:l.toLowerCase(),color:c},Sn(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=nt.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=nt.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=nt.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=nt.QSIDE_CASTLE),this._epSquare=i[3]==="-"?wn:Ze[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=Ze.a8;o<=Ze.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===zn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==Ze.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[zn]&nt.KSIDE_CASTLE&&(i+="K"),this._castling[zn]&nt.QSIDE_CASTLE&&(i+="Q"),this._castling[Mi]&nt.KSIDE_CASTLE&&(i+="k"),this._castling[Mi]&nt.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==wn)if(e)s=Sn(this._epSquare);else{let o=this._epSquare+(this._turn===zn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===cn){this._makeMove({color:c,from:l,to:this._epSquare,piece:cn,captured:cn,flags:nt.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){s=Sn(this._epSquare);break}}}}return[n,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return fT[i][s][e]}_epKey(){return this._epSquare===wn?0n:dT[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return pT[e]}_computeHash(){let e=0n;for(let t=Ze.a8;t<=Ze.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Yd),e}_updateSetup(e){this._history.length>0||(e!==$d?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load($d)}get(e){return this._board[Ze[e]]}findPiece(e){let t=[];for(let n=Ze.a8;n<=Ze.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Sn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(yT.indexOf(e.toLowerCase())===-1||!(n in Ze))return!1;let i=Ze[n];if(e==pn&&!(this._kings[t]==wn||this._kings[t]==i))return!1;let s=this._board[i];return s&&s.type===pn&&(this._kings[s.color]=wn),this._set(i,{type:e,color:t}),e===pn&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(Ze[e]),t&&t.type===pn&&(this._kings[t.color]=wn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[Ze.e1]?.type===pn&&this._board[Ze.e1]?.color===zn,t=this._board[Ze.e8]?.type===pn&&this._board[Ze.e8]?.color===Mi;(!e||this._board[Ze.a1]?.type!==ol||this._board[Ze.a1]?.color!==zn)&&(this._castling.w&=-65),(!e||this._board[Ze.h1]?.type!==ol||this._board[Ze.h1]?.color!==zn)&&(this._castling.w&=-33),(!t||this._board[Ze.a8]?.type!==ol||this._board[Ze.a8]?.color!==Mi)&&(this._castling.b&=-65),(!t||this._board[Ze.h8]?.type!==ol||this._board[Ze.h8]?.color!==Mi)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===wn)return;let e=this._epSquare+(this._turn===zn?-16:16),t=this._epSquare+(this._turn===zn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==sl(this._turn)||this._board[t]?.type!==cn){this._hash^=this._epKey(),this._epSquare=wn;return}let i=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===cn;n.some(i)||(this._hash^=this._epKey(),this._epSquare=wn)}_attacked(e,t,n){let i=[];for(let s=Ze.a8;s<=Ze.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;let o=this._board[s],a=s-t;if(a===0)continue;let l=a+119;if(_T[l]&vT[o.type]){if(o.type===cn){if(a>0&&o.color===zn||a<=0&&o.color===Mi)if(n)i.push(Sn(s));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(Sn(s));continue}else return!0;let c=xT[l],u=s+c,d=!1;for(;u!==t;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){i.push(Sn(s));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,Ze[e],!0):this._attacked(this._turn,Ze[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(sl(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ze[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let s=Ze.a8;s<=Ze.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}let o=this._board[s];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===sh&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[sh]===1||e[Qd]===1))return!0;if(n===e[sh]+2){let s=0,o=t.length;for(let a=0;a<o;a++)s+=t[a];if(s===0||s===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(s=>new zo(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,s=t?.toLowerCase(),o=[],a=this._turn,l=sl(a),c=Ze.a8,u=Ze.h1,d=!1;if(i)if(i in Ze)c=u=Ze[i],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:m}=this._board[f],_;if(m===cn){if(s&&s!==m)continue;_=f+Kd[a][0],this._board[_]||(ls(o,a,f,_,cn),_=f+Kd[a][1],ET[a]===Ws(f)&&!this._board[_]&&ls(o,a,f,_,cn,void 0,nt.BIG_PAWN));for(let p=2;p<4;p++)_=f+Kd[a][p],!(_&136)&&(this._board[_]?.color===l?ls(o,a,f,_,cn,this._board[_].type,nt.CAPTURE):_===this._epSquare&&ls(o,a,f,_,cn,cn,nt.EP_CAPTURE))}else{if(s&&s!==m)continue;for(let p=0,g=Jg[m].length;p<g;p++){let v=Jg[m][p];for(_=f;_+=v,!(_&136);){if(!this._board[_])ls(o,a,f,_,m);else{if(this._board[_].color===a)break;ls(o,a,f,_,m,this._board[_].type,nt.CAPTURE);break}if(m===Qd||m===pn)break}}}}if((s===void 0||s===pn)&&(!d||u===this._kings[a])){if(this._castling[a]&nt.KSIDE_CASTLE){let f=this._kings[a],m=f+2;!this._board[f+1]&&!this._board[m]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,m)&&ls(o,a,this._kings[a],m,pn,void 0,nt.KSIDE_CASTLE)}if(this._castling[a]&nt.QSIDE_CASTLE){let f=this._kings[a],m=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,m)&&ls(o,a,this._kings[a],m,pn,void 0,nt.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let h=[];for(let f=0,m=o.length;f<m;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Zd,t);else if(typeof e=="object"){let s=this._moves();for(let o=0,a=s.length;o<a;o++)if(e.from===Sn(s[o].from)&&e.to===Sn(s[o].to)&&(!("promotion"in s[o])||e.promotion===s[o].promotion)){n=s[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&nt.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new zo(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=sl(t);if(this._push(e),e.flags&nt.NULL_MOVE){t===Mi&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=wn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&nt.EP_CAPTURE&&(this._turn===Mi?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===pn){if(this._kings[t]=e.to,e.flags&nt.KSIDE_CASTLE){let i=e.to-1,s=e.to+1;this._movePiece(s,i)}else if(e.flags&nt.QSIDE_CASTLE){let i=e.to+1,s=e.to-2;this._movePiece(s,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,s=as[t].length;i<s;i++)if(e.from===as[t][i].square&&this._castling[t]&as[t][i].flag){this._castling[t]^=as[t][i].flag;break}}if(this._castling[n]){for(let i=0,s=as[n].length;i<s;i++)if(e.to===as[n][i].square&&this._castling[n]&as[n][i].flag){this._castling[n]^=as[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&nt.BIG_PAWN){let i;t===Mi?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===cn&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===cn&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=wn}else this._epSquare=wn;e.piece===cn?this._halfMoves=0:e.flags&(nt.CAPTURE|nt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Mi&&this._moveNumber++,this._turn=n,this._hash^=Yd}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new zo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Yd;let n=this._turn,i=sl(n);if(t.flags&nt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&nt.EP_CAPTURE){let s;n===Mi?s=t.to-16:s=t.to+16,this._set(s,{type:cn,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(nt.KSIDE_CASTLE|nt.QSIDE_CASTLE)){let s,o;t.flags&nt.KSIDE_CASTLE?(s=t.to+1,o=t.to-1):(s=t.to-2,o=t.to+1),this._movePiece(o,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let s=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let m=h.length>0?" ":"";h=`${h}${m}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(s(""));o.length>0;){l=s(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(s(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let m of f.split(" "))if(m){if(h+m.length>t){for(;c();)h--;n.push(e),h=0}n.push(m),h+=m.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>t&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>t&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??jd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=jd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=uT(e);this.reset();let s=i.headers,o="";for(let c in s)c.toLowerCase()==="fen"&&(o=s[c]),this.header(c,s[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&nt.KSIDE_CASTLE)n="O-O";else if(e.flags&nt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&nt.NULL_MOVE)return Zd;if(e.piece!==cn){let i=AT(e,t);n+=e.piece.toUpperCase()+i}e.flags&(nt.CAPTURE|nt.EP_CAPTURE)&&(e.piece===cn&&(n+=Sn(e.from)[0]),n+="x"),n+=Sn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Jd(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Zd)return{color:this._turn,from:0,to:0,piece:"k",flags:nt.NULL_MOVE};let i=jg(n),s=this._moves({legal:!0,piece:i});for(let h=0,f=s.length;h<f;h++)if(n===Jd(this._moveToSan(s[h],s)))return s[h];if(t)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),i=jg(n),s=this._moves({legal:!0,piece:o||i}),!c)return null;for(let h=0,f=s.length;h<f;h++)if(l){if((!o||o.toLowerCase()==s[h].piece)&&Ze[l]==s[h].from&&Ze[c]==s[h].to&&(!u||u.toLowerCase()==s[h].promotion))return s[h];if(d){let m=Sn(s[h].from);if((!o||o.toLowerCase()==s[h].piece)&&Ze[c]==s[h].to&&(l==m[0]||l==m[1])&&(!u||u.toLowerCase()==s[h].promotion))return s[h]}}else if(n===Jd(this._moveToSan(s[h],s)).replace("x",""))return s[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ze.a8;t<=Ze.h1;t++){if(al(t)===0&&(e+=" "+"87654321"[Ws(t)]+" |"),this._board[t]){let n=this._board[t].type,s=this._board[t].color===zn?n.toUpperCase():n.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let s=0,o=t.length;s<o;s++)this._makeMove(t[s]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=Ze.a8;n<=Ze.h1;n++)this._board[n]==null?t.push(null):t.push({square:Sn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ze){let t=Ze[e];return(Ws(t)+al(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new zo(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[pn,cs])t[i]!==void 0&&(t[i]?this._castling[e]|=ih[i]:this._castling[e]&=~ih[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[pn]===void 0||t[pn]===n[pn])&&(t[cs]===void 0||t[cs]===n[cs])}getCastlingRights(e){return{[pn]:(this._castling[e]&ih[pn])!==0,[cs]:(this._castling[e]&ih[cs])!==0}}moveNumber(){return this._moveNumber}};var CT=["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Be7","Nxd4","O-O","Nc3","Nxd4","Qxd4","d6","Bf4","Re8","Rad1","Nd7","Qd5","Nb6","Qxf7+","Kh8","Be5","dxe5","Rxd8","Rxd8","Qxe7","Bf5","exf5","Rd6","Be6","Rc6","f6","Rg8","fxg7+","Rxg7","Qe8+","Rg8","Qxg8#"],RT="abcdefgh";function t_(r=CT){let e=new oh,t=[],n={};for(let a of e.board())for(let l of a){if(!l)continue;let c=`${l.color}${l.type.toUpperCase()}-${l.square}`;t.push({id:c,type:l.type,color:l.color,start:l.square}),n[l.square]=c}let i=()=>{let a={};for(let l of t)a[l.id]=null;for(let[l,c]of Object.entries(n))a[c]=l;return a},s=[i()],o=[];for(let a of r){let l;try{l=e.move(a)}catch{throw new Error(`[blitz-chess] Illegal move "${a}" at ply ${o.length+1}`)}let c=[],u=null;if(l.captured){let h=l.flags.includes("e")?l.to[0]+l.from[1]:l.to;u=n[h],delete n[h]}let d=n[l.from];if(delete n[l.from],n[l.to]=d,c.push({id:d,from:l.from,to:l.to}),l.flags.includes("k")||l.flags.includes("q")){let h=l.from[1],[f,m]=l.flags.includes("k")?["h","f"]:["a","d"],_=n[f+h];delete n[f+h],n[m+h]=_,c.push({id:_,from:f+h,to:m+h})}l.promotion&&(c[0].promotion=l.promotion),o.push({san:l.san,piece:l.piece,color:l.color,movers:c,captured:u,check:e.inCheck(),mate:e.isCheckmate()}),s.push(i())}if(!e.isCheckmate())throw new Error("[blitz-chess] Game did not end in checkmate");return{pieces:t,states:s,plies:o}}function sr(r){let e=RT.indexOf(r[0]),t=parseInt(r[1],10)-1;return[e-3.5,3.5-t]}function uh(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var lh=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)};function s_(r,e=8,t=!1){let n=[],i=r.length,s=a=>t?r[(a+i)%i]:r[Math.max(0,Math.min(i-1,a))],o=t?i:i-1;for(let a=0;a<o;a++){let l=s(a-1),c=s(a),u=s(a+1),d=s(a+2);for(let h=0;h<e;h++){let f=h/e,m=f*f,_=m*f,p=g=>.5*(2*c[g]+(-l[g]+u[g])*f+(2*l[g]-5*c[g]+4*u[g]-d[g])*m+(-l[g]+3*c[g]-3*u[g]+d[g])*_);n.push([p(0),p(1)])}}return t||n.push(r[i-1]),n}function Ii(r,{sub:e=10,reject:t=null}={}){let n=s_(r,e),i=[],s=0;for(let o=0;o<n.length-1;o++){let[a,l]=n[o],[c,u]=n[o+1],d=c-a,h=u-l,f=Math.hypot(d,h)||1e-6,m=Math.PI*(l+u)*f+1e-7;s+=m,i.push({y0:a,r0:l,dy:d,dr:h,nR:d/f,nY:-h/f,acc:s})}return{kind:"lathe",prof:n,reject:t,area:()=>s,sample(o){let a=o()*s,l=0,c=i.length-1;for(;l<c;){let T=l+c>>1;i[T].acc<a?l=T+1:c=T}let u=i[l],d=o(),h=u.y0+u.dy*d,f=Math.max(0,u.r0+u.dr*d),m=o()*Math.PI*2,_=Math.cos(m),p=Math.sin(m),g=_*f,v=p*f;return t&&t(g,h,v)?null:[g,h,v,_*u.nR,u.nY,p*u.nR]}}}function PT(r,e,t,n=1){let i=Math.PI*(t*t-e*e);return{area:()=>i,sample(s){let o=Math.sqrt(e*e+s()*(t*t-e*e)),a=s()*Math.PI*2;return[Math.cos(a)*o,r,Math.sin(a)*o,0,n,0]}}}function ll(r,e,t,n,i,s,o=null){let a=4*Math.PI*Math.pow((Math.pow(n*i,1.6)+Math.pow(n*s,1.6)+Math.pow(i*s,1.6))/3,.625);return{kind:"ellipsoid",c:[r,e,t],r:[n,i,s],reject:o,area:()=>a,sample(l){let c=l()*2-1,u=l()*Math.PI*2,d=Math.sqrt(1-c*c),h=Math.cos(u)*d,f=c,m=Math.sin(u)*d,_=r+h*n,p=e+f*i,g=t+m*s;if(o&&o(_,p,g))return null;let v=new K(h/n,f/i,m/s).normalize();return[_,p,g,v.x,v.y,v.z]}}}function n_(r,e,t,n,i,s){let o=[i*s,i*s,n*s,n*s,n*i,n*i],a=o.reduce((l,c)=>l+c,0);return{area:()=>2*a,sample(l){let c=l()*a,u=0;for(;c>o[u];)c-=o[u],u++;let d=l()-.5,h=l()-.5,f=u%2?.5:-.5;return u<2?[r+f*n,e+d*i,t+h*s,Math.sign(f),0,0]:u<4?[r+d*n,e+f*i,t+h*s,0,Math.sign(f),0]:[r+d*n,e+h*i,t+f*s,0,0,Math.sign(f)]}}}function IT(r,e,t,n,i,s=5,o=.3){let a=h=>{let f=Math.PI*2/s;return(h%f+f)%f<o},l=2*Math.PI*(t+n)*(e-r),c=Math.PI*(n*n-t*t),u=s*2*(n-t)*(e-i),d=l+c+u;return{area:()=>d,sample(h){let f=h()*d;if(f<l){let M=h()<n/(t+n),w=M?n:t,x=h()*Math.PI*2,S=r+h()*(e-r);if(S>i&&a(x))return null;let P=M?1:-1;return[Math.cos(x)*w,S,Math.sin(x)*w,Math.cos(x)*P,0,Math.sin(x)*P]}if(f<l+c){let M=Math.sqrt(t*t+h()*(n*n-t*t)),w=h()*Math.PI*2,x=!a(w);return[Math.cos(w)*M,x?e:i,Math.sin(w)*M,0,1,0]}let m=Math.PI*2/s,_=Math.floor(h()*s),p=h()<.5?0:o,g=_*m+p,v=t+h()*(n-t),T=i+h()*(e-i),y=p===0?1:-1;return[Math.cos(g)*v,T,Math.sin(g)*v,-Math.sin(g)*y,0,Math.cos(g)*y]}}}function DT(r,e,{bevel:t=.1,reject:n=null,gradBias:i=!0}={}){let s=1/0,o=-1/0,a=1/0,l=-1/0;for(let[m,_]of r)s=Math.min(s,m),o=Math.max(o,m),a=Math.min(a,_),l=Math.max(l,_);let c=(m,_)=>{let p=!1;for(let g=0,v=r.length-1;g<r.length;v=g++){let[T,y]=r[g],[M,w]=r[v];y>_!=w>_&&m<(M-T)*(_-y)/(w-y)+T&&(p=!p)}return p},u=(m,_)=>{let p=1/0;for(let g=0,v=r.length-1;g<r.length;v=g++){let[T,y]=r[v],[M,w]=r[g],x=M-T,S=w-y,P=Math.max(0,Math.min(1,((m-T)*x+(_-y)*S)/(x*x+S*S)));p=Math.min(p,Math.hypot(m-T-x*P,_-y-S*P))}return p},d=(m,_)=>{let p=Math.min(1,u(m,_)/t);return e(m,_)*Math.sqrt(1-(1-p)*(1-p))},h=0;for(let m=0,_=r.length-1;m<r.length;_=m++)h+=(r[_][0]+r[m][0])*(r[_][1]-r[m][1]);h=Math.abs(h/2)*2.6;let f=.004;return{area:()=>h,h:d,inside:c,sample(m){for(let _=0;_<30;_++){let p=s+m()*(o-s),g=a+m()*(l-a);if(!c(p,g))continue;let v=d(p,g),T=(d(p+f,g)-d(p-f,g))/(2*f),y=(d(p,g+f)-d(p,g-f))/(2*f);if(i){let S=Math.sqrt(1+T*T+y*y);if(m()*4>S)continue}let M=m()<.5?1:-1,w=M*v;if(n&&n(p,g,w))continue;let x=new K(-T*M,-y*M,1*M).normalize();return[p,g,w,x.x*M*M,x.y,x.z]}return null}}}function ch(r,e,t=1,n=.002){return{area:()=>t,sample(i){let s=i(),[o,a]=r(s);if(!e.inside(o,a))return null;let l=i()<.5?1:-1,c=l*Math.max(0,e.h(o,a)-n);return[o+(i()-.5)*.004,a+(i()-.5)*.004,c,0,0,l]}}}function i_(r,e,t,n,i,s=0){return{area:()=>i,sample(o){let a=o()*Math.PI*2,l=r+Math.cos(a)*t,c=e+Math.sin(a)*t,u=s||(o()<.5?1:-1);return[l,c,u*n.h(l,c),0,0,u]}}}var Go=[[0,0],[0,.36],[.02,.385],[.045,.39],[.07,.375],[.09,.345],[.11,.33],[.13,.345],[.15,.345],[.17,.32],[.2,.28]],ep={p(){return[Ii([...Go,[.25,.22],[.32,.165],[.4,.125],[.46,.115],[.475,.17],[.495,.205],[.515,.2],[.53,.15],[.545,.1],[.56,.09]]),ll(0,.685,0,.148,.148,.148)]},r(){return[Ii([...Go,[.24,.27],[.32,.245],[.5,.228],[.66,.225],[.72,.24],[.76,.28],[.79,.305],[.81,.31]],{sub:12}),IT(.81,1,.235,.31,.91,5,.32),PT(.9,0,.235,1)]},b(){let r=new K(.75,.66,0).normalize(),e=(t,n)=>Math.abs((t-.02)*r.x+(n-1.02)*r.y)<.016&&t>-.03&&n>.86;return[Ii([...Go,[.25,.23],[.33,.18],[.45,.14],[.58,.115],[.66,.105],[.675,.17],[.7,.195],[.72,.19],[.74,.14],[.76,.1]],{sub:12}),Ii([[.76,.1],[.8,.14],[.87,.172],[.95,.176],[1.03,.15],[1.1,.105],[1.15,.06],[1.175,.02],[1.18,0]],{sub:14,reject:e}),Ii([[1.17,0],[1.18,.022],[1.19,.018],[1.2,0]],{sub:4}),ll(0,1.235,0,.038,.038,.038)]},q(r=!1){let e=[Ii([...Go,[.22,.265],[.28,.226],[.36,.19],[.48,.158],[.62,.136],[.76,.123],[.84,.122],[.858,.165],[.875,.205],[.895,.216],[.915,.205],[.93,.158],[.945,.198],[.96,.206],[.977,.19],[.995,.134]],{sub:r?16:10}),Ii([[.995,.134],[1.06,.152],[1.13,.192],[1.2,.232],[1.25,.258],[1.275,.268],[1.285,.256],[1.29,.238]],{sub:r?14:8}),Ii([[1.27,.222],[1.31,.185],[1.345,.125],[1.37,.065],[1.378,.03],[1.39,.032],[1.4,0]],{sub:r?10:6}),ll(0,1.452,0,.056,.056,.056)],t=9;for(let n=0;n<t;n++){let i=n/t*Math.PI*2+.17;e.push(ll(Math.cos(i)*.262,1.318,Math.sin(i)*.262,.03,.058,.03)),e.push(ll(Math.cos(i)*.272,1.39,Math.sin(i)*.272,.024,.024,.024))}if(r){let n=(s,o,a)=>({kind:"ring",y:s,r:o,area:()=>a,sample(l){let c=l()*Math.PI*2;return[Math.cos(c)*o,s,Math.sin(c)*o,Math.cos(c),0,Math.sin(c)]}});e.push(n(.858,.166,.01),n(.93,.16,.01),n(1.276,.27,.016),n(.22,.266,.014),n(.045,.392,.014),n(.995,.136,.01));let i=18;e.push({kind:"flutes",flutes:i,y0:1.005,y1:1.265,r0:.139,r1:.267,area:()=>.05,sample(s){let o=Math.floor(s()*i),a=o/i*Math.PI*2,l=s(),c=1.005+l*.26,u=.136+l*.128+.003;return[Math.cos(a)*u,c,Math.sin(a)*u,Math.cos(a),.4,Math.sin(a)]}})}return e},k(){return[Ii([...Go,[.26,.24],[.38,.185],[.58,.148],[.8,.128],[.9,.13],[.93,.2],[.96,.218],[.985,.212],[1.005,.155],[1.03,.14],[1.12,.18],[1.2,.225],[1.26,.25],[1.285,.252]],{sub:12}),Ii([[1.285,.252],[1.3,.215],[1.335,.17],[1.365,.105],[1.38,.05],[1.385,0]],{sub:8}),Ii([[1.38,0],[1.385,.04],[1.41,.034],[1.42,0]],{sub:4}),n_(0,1.55,0,.052,.26,.052),n_(0,1.585,0,.19,.052,.052)]},n(r=!1){let t=s_([[.27,.22],[.255,.33],[.2,.45],[.17,.55],[.2,.625],[.3,.665],[.44,.69],[.555,.722],[.6,.77],[.607,.83],[.578,.882],[.5,.918],[.4,.962],[.3,1.022],[.22,1.09],[.17,1.17],[.14,1.295],[.08,1.225],[.02,1.205],[-.03,1.285],[-.085,1.2],[-.16,1.1],[-.24,.96],[-.29,.8],[-.31,.62],[-.305,.45],[-.29,.31],[-.29,.22]],r?7:5,!0),n=(u,d)=>{let h=lh(.14,.6,u)*lh(.6,.8,d),f=lh(1.17,1.3,d);return .172-.08*h-.1*f+.01*lh(.9,.3,d)},i=[.29,.99],s=[.545,.865],a=DT(t,n,{bevel:.105,reject:(u,d)=>Math.hypot(u-i[0],d-i[1])<.024||Math.hypot(u-s[0],d-s[1])<.014||u>.42&&u<.61&&Math.abs(d-(.765+(u-.42)*.13))<.006}),l=(u,d,h)=>f=>[(1-f)*(1-f)*u[0]+2*(1-f)*f*d[0]+f*f*h[0],(1-f)*(1-f)*u[1]+2*(1-f)*f*d[1]+f*f*h[1]],c=[Ii([...Go,[.22,.27],[.24,.255]],{sub:10}),a,i_(i[0],i[1],.03,a,.012),i_(s[0],s[1],.019,a,.006),ch(l([.21,.64],[.27,.84],[.43,.9]),a,.014),ch(l([.2,1.07],[.27,1.03],[.36,1.035]),a,.008),ch(l([.21,.66],[.13,.75],[.07,.9]),a,.008)];for(let u=0;u<13;u++){let d=u/12,h=1.17-d*.78,f=-.1-.2*Math.sin(Math.PI*Math.min(1,d*1.3))-.02;c.push(ch(l([f,h],[f+.05,h-.02],[f+.1,h-.07]),a,.006))}return c}},r_={p:3300,r:4800,n:7600,b:4800,q:6200,k:6200,Q:4e4};function LT(r){let e=r();return e<.7?0:e<.9?1:e<.955?2:3}function o_(r,e,t){let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e),a=new Float32Array(e),l=new Float32Array(e),c=new K;for(let d=0;d<e;d++){let h=r[d],f=(t()-.5)*.006;n.set([h[0]+h[3]*f,h[1]+h[4]*f,h[2]+h[5]*f],d*3),i.set([h[3],h[4],h[5]],d*3),c.set(t()-.5,t()*.9+.1,t()-.5).normalize(),s.set([c.x,c.y,c.z,t()],d*4),o[d]=LT(t),a[d]=Math.min(1.7,.55+Math.pow(t(),2.2)*1.1),l[d]=t()}let u=new sn;return u.setAttribute("position",new Et(n,3)),u.setAttribute("normal",new Et(i,3)),u.setAttribute("aRand",new Et(s,4)),u.setAttribute("aKind",new Et(o,1)),u.setAttribute("aSize",new Et(a,1)),u.setAttribute("aTone",new Et(l,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1.5,u}var NT=Math.PI*(3-Math.sqrt(5));function FT(r,e,t,n){let i=r.prof,s=[0];for(let c=1;c<i.length;c++)s.push(s[c-1]+Math.hypot(i[c][0]-i[c-1][0],i[c][1]-i[c-1][1]));let o=s[s.length-1],a=Math.max(1,Math.round(o/(e*.88))),l=0;for(let c=0;c<=a;c++){let u=c/a*o;for(;l<i.length-2&&s[l+1]<u;)l++;let d=(u-s[l])/Math.max(1e-9,s[l+1]-s[l]),[h,f]=i[l],[m,_]=i[l+1],p=h+(m-h)*d,g=f+(_-f)*d,v=m-h,T=_-f,y=Math.hypot(v,T)||1,M=v/y,w=-T/y,x=Math.max(1,Math.round(2*Math.PI*g/e));if(g<e*.3){t.push([0,p,0,0,Math.sign(w)||1,0,0,1]);continue}let S=c%2*.5,P=Math.abs(T/Math.max(1e-6,Math.abs(v)+Math.abs(T)))>.55&&g>.15;for(let C=0;C<x;C++){let F=(C+S)/x*Math.PI*2+(n()-.5)*.08/x,O=Math.cos(F),q=Math.sin(F),D=O*g,Y=q*g;if(r.reject&&r.reject(D,p,Y))continue;let $=0;Math.abs(w)<.55&&C%4===0&&c%2===0?$=1:P&&C%6===0&&($=2),t.push([D,p,Y,O*M,w,q*M,$,1])}}}function OT(r,e,t){let[n,i,s]=r.c,[o,a,l]=r.r,c=Math.max(12,Math.round(r.area()/(e*e*.92)));for(let u=0;u<c;u++){let d=1-2*(u+.5)/c,h=Math.sqrt(1-d*d),f=NT*u,m=Math.cos(f)*h,_=Math.sin(f)*h,p=n+m*o,g=i+d*a,v=s+_*l;if(r.reject&&r.reject(p,g,v))continue;let T=new K(m/o,d/a,_/l).normalize();t.push([p,g,v,T.x,T.y,T.z,u%11===0?2:0,1])}}function UT(r,e,t){let n=Math.round(2*Math.PI*r.r/(e*.45));for(let i=0;i<n;i++){let s=i/n*Math.PI*2,o=Math.cos(s),a=Math.sin(s);t.push([o*r.r,r.y,a*r.r,o,0,a,0,.9])}}function BT(r,e,t){let n=Math.hypot(r.y1-r.y0,r.r1-r.r0),i=Math.round(n/(e*.5));for(let s=0;s<r.flutes;s++){let o=s/r.flutes*Math.PI*2,a=Math.cos(o),l=Math.sin(o);for(let c=0;c<=i;c++){let u=c/i,d=r.y0+(r.y1-r.y0)*u,h=r.r0+(r.r1-r.r0)*u+.003;t.push([a*h,d,l*h,a,.4,l,c%3===0?1:0,.9])}}}function kT(r,e){let t=ep.q(!0),n=_=>{let p=[];for(let g of t)g.kind==="lathe"?FT(g,_,p,e):g.kind==="ellipsoid"?OT(g,_,p):g.kind==="ring"?UT(g,_,p):g.kind==="flutes"&&BT(g,_,p);return p},i=.012,s=n(i);i*=Math.sqrt(s.length/r),s=n(i);let o=s.length,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Float32Array(o),d=new Float32Array(o),h=new Float32Array(o),f=new K;for(let _=0;_<o;_++){let p=s[_],g=(e()-.5)*i*.12;a.set([p[0]+p[3]*g,p[1]+p[4]*g,p[2]+p[5]*g],_*3),l.set([p[3],p[4],p[5]],_*3),f.set(e()-.5,e()*.9+.1,e()-.5).normalize(),c.set([f.x,f.y,f.z,e()],_*4),u[_]=p[6],d[_]=p[6]===1?.95:.9+e()*.14,h[_]=.7+.3*p[7]*e()}let m=new sn;return m.setAttribute("position",new Et(a,3)),m.setAttribute("normal",new Et(l,3)),m.setAttribute("aRand",new Et(c,4)),m.setAttribute("aKind",new Et(u,1)),m.setAttribute("aSize",new Et(d,1)),m.setAttribute("aTone",new Et(h,1)),m.computeBoundingSphere(),m.boundingSphere.radius+=1.5,m}function a_(r=1,e=1858){let t={},n=e;for(let i of["p","r","n","b","q","k","Q"]){let s=uh(n++*7919);if(i==="Q"){t.Q=kT(Math.round(r_.Q*r),s);continue}let o=ep[i](),a=o.map(h=>h.area()),l=a.reduce((h,f)=>h+f,0),c=Math.max(400,Math.round(r_[i]*r)),u=[],d=0;for(;u.length<c&&d++<c*40;){let h=s()*l,f=0;for(;h>a[f]&&f<o.length-1;)h-=a[f],f++;let m=o[f].sample(s);m&&u.push(m)}t[i]=o_(u,u.length,s)}return t}function l_(r,e=26e3,t=4242){let n=uh(t),i=ep[r](!0),s=i.map(d=>d.area()),o=s.reduce((d,h)=>d+h,0),a=[],l=0;for(;a.length<e&&l++<e*40;){let d=n()*o,h=0;for(;d>s[h]&&h<i.length-1;)d-=s[h],h++;let f=i[h].sample(n);f&&a.push(f)}let c=o_(a,a.length,n),u=c.getAttribute("aSize");for(let d=0;d<u.count;d++)u.array[d]=.85+n()*.2;return c}function c_(r=1,e=64){let t=uh(e),n=[],i=[],s=[],o=[],a=(h,f,m,_,p,g)=>{n.push(h,f,m),i.push(_),s.push(p),o.push(g)},l=Math.round(170*Math.sqrt(r));for(let h=0;h<l;h++)for(let f=0;f<l;f++){let m=-4+(h+t())/l*8,_=-4+(f+t())/l*8,p=Math.floor(m+4),g=Math.floor(4-_),v=(p+g)%2===0;!v&&t()<.78||a(m,0,_,0,v?.42:.16,.8+t()*.5)}let c=Math.round(5200*r);for(let h=0;h<c;h++){let f=Math.floor(t()*4),m=t()<.65?4:4.16,_=-m+t()*2*m,[p,g]=f===0?[_,m]:f===1?[_,-m]:f===2?[m,_]:[-m,_];a(p,0,g,0,m===4?.8:.42,.9)}for(let h=0;h<8;h++){let f=h-3.5;for(let m=0;m<40*r+10;m++){let _=4.24+t()*.14;a(f,0,_,0,.42,.7),a(f,0,-_,0,.42,.7),a(_,0,f,0,.42,.7),a(-_,0,f,0,.42,.7)}}let u=Math.round(42e3*r);for(let h=0;h<u;h++){let f=4.4+Math.pow(t(),1.6)*34,m=t()*Math.PI*2,_=Math.cos(m)*f,p=Math.sin(m)*f*.85;if(Math.abs(_)<4.35&&Math.abs(p)<4.35)continue;let g=.26*Math.exp(-(f-4.4)/13);a(_,(t()-.5)*.01,p,t()<.08?1:0,g,.6+t()*.6)}for(let h=-22;h<=22;h+=2)for(let f=-22;f<=22;f+=2){if(Math.abs(h)<=5&&Math.abs(f)<=5)continue;let m=Math.hypot(h,f);m>23||t()<.35||a(h,0,f,3,.4*Math.exp(-(m-5)/8),1.1)}let d=new sn;return d.setAttribute("position",new qt(n,3)),d.setAttribute("aKind",new qt(i,1)),d.setAttribute("aAlpha",new qt(s,1)),d.setAttribute("aSize",new qt(o,1)),d.computeBoundingSphere(),d}function u_(r=30){let e=[],t=[],n=[],i=[],s=(a,l)=>{if(Math.abs(a)<=4.001&&Math.abs(l)<=4.001)return .26;let u=Math.max(Math.abs(a),Math.abs(l))-4;return .17*Math.exp(-u/18)};for(let a=-r;a<=r;a++)for(let l=-r;l<r;l++){let c=Math.abs(a)<=4&&l>=-4&&l<4,u=c;e.push(a,.002,l,a,.002,l+1);let d=Math.abs(a)===4&&c?2.2:1;t.push(s(a,l)*d,s(a,l+1)*d),n.push(u?1:0,u?1:0),i.push(1,1);let h=Math.abs(a)<=4&&l>=-4&&l<4;e.push(l,.002,a,l+1,.002,a);let f=Math.abs(a)===4&&h?2.2:1;t.push(s(l,a)*f,s(l+1,a)*f),n.push(h?1:0,h?1:0),i.push(0,0)}let o=new sn;return o.setAttribute("position",new qt(e,3)),o.setAttribute("aAlpha",new qt(t,1)),o.setAttribute("aSolid",new qt(n,1)),o.setAttribute("aDir",new qt(i,1)),o}function h_(r){let n=document.createElement("canvas");n.width=128,n.height=80;let i=n.getContext("2d"),s=new ca(n);s.minFilter=xn,s.magFilter=xn,s.generateMipmaps=!1;let o=[],a="",l=-1,c=0,u="filter"in i;return{texture:s,collect(){o=r?Array.from(document.querySelectorAll(r)):[],a="",l=-1},update(){let d=performance.now();if(window.scrollY===l&&d-c<250)return!1;l=window.scrollY,c=d;let h=window.innerWidth,f=window.innerHeight,m=[];for(let g of o){let v=g.getBoundingClientRect();v.bottom<-40||v.top>f+40||v.width<2||m.push(v)}let _=m.map(g=>`${g.left|0},${g.top|0},${g.width|0},${g.height|0}`).join("|")+h+"x"+f;if(_===a)return!1;a=_,i.clearRect(0,0,128,80),i.fillStyle="#fff",u&&(i.filter="blur(2.5px)");let p=10;for(let g of m)i.fillRect((g.left-p)/h*128,(g.top-p)/f*80,(g.width+p*2)/h*128,(g.height+p*2)/f*80);return u&&(i.filter="none"),s.needsUpdate=!0,!0}}}var Vn=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform sampler2D uMask;   // soft screen-space mask of text blocks
  uniform vec2 uRes;
  uniform float uMaskAmt;
  float depthFade(float d) { return 1.0 - smoothstep(uFogNear, uFogFar, d); }
`,us=`
  float textClear() {
    vec2 uv = gl_FragCoord.xy / uRes;
    return 1.0 - uMaskAmt * texture2D(uMask, uv).r;
  }
`,tp=`
  float shape(float kind, vec2 c) {
    if (kind < 0.5) {                       // microscopic dot
      return 1.0 - smoothstep(0.28, 0.5, length(c));
    } else if (kind < 1.5) {                // short vertical dash
      return (1.0 - smoothstep(0.07, 0.15, abs(c.x))) * (1.0 - smoothstep(0.34, 0.47, abs(c.y)));
    } else if (kind < 2.5) {                // diamond fragment
      float d = abs(c.x) + abs(c.y);
      return 1.0 - smoothstep(0.05, 0.11, abs(d - 0.3));
    }
    float h = (1.0 - smoothstep(0.05, 0.1, abs(c.y))) * (1.0 - smoothstep(0.3, 0.42, abs(c.x)));
    float v = (1.0 - smoothstep(0.05, 0.1, abs(c.x))) * (1.0 - smoothstep(0.3, 0.42, abs(c.y)));
    return max(h, v);                       // registration cross
  }
`,f_=`
  attribute vec4 aRand;
  attribute float aKind;
  attribute float aSize;
  attribute float aTone;
  uniform float uTime;
  uniform float uIdle;
  uniform float uForm;       // 0 \u2192 scattered grain, 1 \u2192 assembled sculpture (intro)
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uDissolve;
  uniform float uEmph;       // active-piece emphasis (never changes team colour)
  uniform float uFocusDist;
  uniform float uDof;
  uniform vec3 uLight;
  varying float vAlpha;
  varying float vTone;
  varying float vKind;
  varying float vShade;
  varying float vRim;
  ${Vn}

  void main() {
    vec3 p = position;
    p += normal * sin(uTime * 0.65 + aRand.w * 6.2831) * 0.0022 * uIdle;

    float fade = 1.0;
    if (uForm < 1.0) {
      // assemble: each grain arrives from a soft orbit, bottom-up, staggered
      float local = clamp(uForm * 1.75 - aRand.w * 0.55 - p.y * 0.12, 0.0, 1.0);
      float e = 1.0 - pow(1.0 - local, 3.0);
      vec3 from = p + aRand.xyz * vec3(1.6, 1.1, 1.6) + vec3(0.0, 0.35, 0.0);
      p = mix(from, p, e);
      fade *= smoothstep(0.0, 0.35, local);
    }
    if (uDissolve > 0.0) {
      float local = clamp(uDissolve * 1.7 - aRand.w * 0.55 - (1.4 - p.y) * 0.22, 0.0, 1.0);
      float e = local * local * (3.0 - 2.0 * local);
      vec3 drift = aRand.xyz * vec3(0.55, 0.75, 0.55) * e;
      float sw = e * 1.6 + aRand.w * 6.2831;
      drift.xz += vec2(cos(sw), sin(sw)) * 0.07 * e;
      p += drift;
      fade *= 1.0 - e;
    }

    vec4 wp = modelMatrix * vec4(p, 1.0);
    vec3 N = normalize(mat3(modelMatrix) * normal);
    vec3 V = normalize(cameraPosition - wp.xyz);
    float ndv = dot(N, V);
    vShade = clamp(dot(N, uLight) * 0.5 + 0.5, 0.0, 1.0);
    vRim = 1.0 - abs(ndv);
    float facing = ndv > 0.0 ? 1.0 : 0.5;

    vec4 mv = viewMatrix * wp;
    float dist = -mv.z;
    float coc = clamp(abs(dist - uFocusDist) / max(uFocusDist, 0.001) * uDof, 0.0, 1.0);
    // gentle atmosphere: distant pieces recede but never vanish
    float atmo = mix(1.0, 0.68, 1.0 - depthFade(dist));

    vAlpha = fade * facing * atmo * smoothstep(0.3, 1.0, dist) / (1.0 + coc * 0.3);
    vTone = aTone;
    vKind = aKind;

    float sz = uSize * aSize * uPixelRatio * clamp(4.8 / dist, 0.6, 1.25) * (1.0 + coc * 0.35)
      * (1.0 - 0.4 * uDissolve) * (1.0 + 0.12 * uEmph);
    if (aKind > 0.5) sz *= 1.9;
    gl_PointSize = sz;
    gl_Position = projectionMatrix * mv;
  }
`,d_=`
  uniform vec3 uDark;
  uniform vec3 uMid;
  uniform vec3 uLightCol;
  uniform float uEmph;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vTone;
  varying float vKind;
  varying float vShade;
  varying float vRim;
  ${Vn}
  ${us}
  ${tp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    // three-stop team ramp: shadow \u2192 body \u2192 highlight
    // steeper light \u2192 shadow ramp: sculpted planes read clearly
    float sh = smoothstep(0.12, 0.92, vShade);
    vec3 col = sh < 0.5 ? mix(uDark, uMid, sh * 2.0) : mix(uMid, uLightCol, (sh - 0.5) * 2.0);
    col = mix(col, uLightCol, 0.18 * uEmph);
    float a = s * vAlpha * uOpacity
      * (0.72 + 0.55 * vRim * vRim)     // crisp silhouette edge
      * mix(1.22, 0.8, sh)              // shadow gathers ink, light thins
      * (0.84 + 0.16 * vTone)
      * (1.0 + 0.3 * uEmph)
      * textClear();
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, min(a, 1.0));
  }
`,p_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,m_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${us}
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = uStrength * (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * depthFade(vDepth)) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,g_=`
  attribute float aT;
  attribute vec3 aJ;
  uniform vec3 uFrom;
  uniform vec3 uTo;
  uniform float uArc;
  uniform float uProgress;
  uniform float uStrength;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  ${Vn}
  void main() {
    float t = aT * uProgress;
    vec3 p = mix(uFrom, uTo, t);
    p.y = 0.06 + sin(3.14159 * t) * uArc + aJ.y * 0.05;
    p.xz += aJ.xz * 0.05 * (1.0 - aT);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = -mv.z;
    vAlpha = uStrength * pow(aT, 1.6) * (0.5 + 0.5 * depthFade(dist));
    gl_PointSize = uSize * uPixelRatio * clamp(4.8 / dist, 0.6, 1.2) * (0.6 + 0.6 * aT);
    gl_Position = projectionMatrix * mv;
  }
`,__=`
  uniform vec3 uColor;
  varying float vAlpha;
  ${Vn}
  ${us}
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.25, 0.5, d)) * textClear();
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,x_=`
  attribute float aKind;
  attribute float aAlpha;
  attribute float aSize;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uTime;
  uniform float uIdle;
  uniform float uRipple;
  uniform vec2 uOrigin;
  uniform float uFocusDist;
  uniform float uDof;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Vn}

  void main() {
    vec3 p = position;
    float d0 = length(p.xz - uOrigin);
    float radius = uRipple * 15.0;
    float band = exp(-pow((d0 - radius) / 0.42, 2.0));
    float ring = band * pow(1.0 - uRipple, 1.4) * step(0.0005, uRipple);
    p.y += ring * 0.05 * sin((d0 - radius) * 9.0);
    vRing = ring;
    vKind = aKind;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = -mv.z;
    float coc = clamp(abs(dist - uFocusDist) / max(uFocusDist, 0.001) * uDof, 0.0, 1.2);
    vAlpha = aAlpha * depthFade(dist) / (1.0 + coc * 1.2);
    float sz = uSize * aSize * uPixelRatio * clamp(5.0 / dist, 0.45, 1.1) * (1.0 + ring * 1.1);
    if (aKind > 0.5) sz *= 2.2;
    gl_PointSize = sz;
    gl_Position = projectionMatrix * mv;
  }
`,v_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Vn}
  ${us}
  ${tp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    float r = clamp(vRing * 1.3, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, r);
    float a = s * uOpacity * clamp(vAlpha + vRing * 0.85, 0.0, 1.0) * textClear();
    if (a < 0.006) discard;
    gl_FragColor = vec4(col, a);
  }
`,y_=`
  attribute float aAlpha;
  attribute float aSolid;
  attribute float aDir;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Vn}
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vAlpha = aAlpha * mix(0.35, 1.0, depthFade(-mv.z));
    vSolid = aSolid;
    vDir = aDir;
    vXZ = position.xz;
    gl_Position = projectionMatrix * mv;
  }
`,S_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Vn}
  ${us}
  void main() {
    // fine dotted rule (the board frame stays a solid hairline)
    float along = vDir > 0.5 ? vXZ.y : vXZ.x;
    float dots = step(fract(along * 16.0), 0.42);
    float a = vAlpha * uOpacity * mix(dots, 1.0, vSolid) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,M_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,b_=`
  uniform vec3 uAccent;
  uniform float uStrength;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${us}
  void main() {
    vec2 q = abs(vUv - 0.5);
    float edge = max(q.x, q.y);
    float border = smoothstep(0.455, 0.465, edge) * (1.0 - smoothstep(0.475, 0.485, edge));
    // only the corners of the border: a precise bracket, not a box
    float bracket = border * step(0.3, min(q.x, q.y));
    float fill = 0.025 * (1.0 - smoothstep(0.2, 0.47, edge));
    float a = (bracket * 0.85 + fill) * uStrength * uOpacity * depthFade(vDepth) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uAccent, a);
  }
`,T_=`
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  void main() {
    vXZ = position.xz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,E_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  ${us}
  void main() {
    vec2 sq = floor(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float dark = 1.0 - mod(sq.x + sq.y, 2.0);
    vec2 f = fract(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float inset = step(0.035, f.x) * step(f.x, 0.965) * step(0.035, f.y) * step(f.y, 0.965);
    float a = (dark * 0.075 * inset + (1.0 - dark) * 0.012) * uOpacity * mix(0.5, 1.0, depthFade(vDepth)) * textClear();
    if (a < 0.002) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,w_=`
  attribute float aKind;
  attribute float aT;
  attribute float aW;
  uniform float uReveal;
  uniform float uSize;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vKind;
  ${Vn}
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    // grows out from the piece, square by square
    float grow = smoothstep(aT - 0.06, aT + 0.02, uReveal * 1.08);
    vAlpha = aW * grow * mix(0.5, 1.0, depthFade(dist));
    vKind = aKind;
    gl_PointSize = uSize * uPixelRatio * clamp(5.0 / dist, 0.7, 1.3) * (aKind > 0.5 ? 9.0 : 1.25);
    gl_Position = projectionMatrix * mv;
  }
`,A_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vAlpha;
  varying float vKind;
  ${Vn}
  ${us}
  ${tp}
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float s;
    if (vKind > 2.5) {   // fine registration cross, readable at small size
      float h = (1.0 - smoothstep(0.035, 0.07, abs(c.y))) * (1.0 - smoothstep(0.26, 0.34, abs(c.x)));
      float v = (1.0 - smoothstep(0.035, 0.07, abs(c.x))) * (1.0 - smoothstep(0.26, 0.34, abs(c.y)));
      s = max(h, v);
    } else s = 1.0 - smoothstep(0.3, 0.5, length(c));
    float a = s * vAlpha * uStrength * textClear();
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;var R_="abcdefgh",ul=(r,e)=>R_[r]+(e+1),Ho=r=>[R_.indexOf(r[0]),+r[1]-1];function C_(r,e){let t={};for(let m in r)r[m]&&(t[r[m]]=m);let n=r[e];if(!n)return[];let i=e[1].toLowerCase(),s=e[0],[o,a]=Ho(n),l=[],c=(m,_)=>m>=0&&m<8&&_>=0&&_<8,u=(m,_)=>{let p=o+m,g=a+_;for(;c(p,g)&&(l.push(ul(p,g)),!t[ul(p,g)]);)p+=m,g+=_},d=(m,_)=>{c(o+m,a+_)&&l.push(ul(o+m,a+_))},h=[[1,0],[-1,0],[0,1],[0,-1]],f=[[1,1],[1,-1],[-1,1],[-1,-1]];if((i==="r"||i==="q")&&h.forEach(([m,_])=>u(m,_)),(i==="b"||i==="q")&&f.forEach(([m,_])=>u(m,_)),i==="n"&&[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([m,_])=>d(m,_)),i==="k"&&[...h,...f].forEach(([m,_])=>d(m,_)),i==="p"){let m=s==="w"?1:-1;d(1,m),d(-1,m)}return l}var P_=[{from:14.9,to:16.8,state:15,type:"control",piece:"wQ-d1"},{from:20.9,to:22.9,state:21,type:"link",a:"wB-f1",b:"f7",also:"wQ-d1"},{from:25.5,to:27,state:26,type:"path",piece:"wR-a1",to_:"d8"},{from:32.9,to:34.8,state:33,type:"control",piece:"wB-f1"},{from:38.9,to:40.4,state:39,type:"path",piece:"wQ-d1",to_:"h8"}],zT={type:"mate",queen:"wQ-d1",support:"wB-f1"},cl=6e3;function I_(r,e){let t=new sn,n=new Float32Array(cl*3),i=new Float32Array(cl),s=new Float32Array(cl),o=new Float32Array(cl);t.setAttribute("position",new Et(n,3)),t.setAttribute("aKind",new Et(i,1)),t.setAttribute("aT",new Et(s,1)),t.setAttribute("aW",new Et(o,1)),t.setDrawRange(0,0);let a={...r,uReveal:{value:0},uStrength:{value:0},uColor:{value:new Ke},uSize:{value:2.9}},l=new mr(t,new on({uniforms:a,vertexShader:w_,fragmentShader:A_,transparent:!0,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=4;let c=0,u="",d=(p,g,v,T,y=1)=>{c>=cl||(n[c*3]=p,n[c*3+1]=.014,n[c*3+2]=g,i[c]=v,s[c]=T,o[c]=y,c++)},h=(p,g,v,T=0,y=.8,M=0,w=1)=>{let[x,S]=sr(p),[P,C]=sr(g),F=Math.hypot(P-x,C-S),O=Math.max(2,Math.round(F/v));for(let q=0;q<=O;q++){let D=q/O;d(x+(P-x)*D,S+(C-S)*D,T,M+(w-M)*D,y)}},f=(p,g,v=1)=>{let[T,y]=sr(p);d(T,y,3,g,v)},m=(p,g,v=.55)=>{let[T,y]=sr(p),M=.44;for(let w=0;w<=14;w++){let x=-M+2*M*w/14;d(T+x,y-M,0,g,v),d(T+x,y+M,0,g,v),d(T-M,y+x,0,g,v),d(T+M,y+x,0,g,v)}};function _(p,g){c=0;let v=g.states[p.state];if(p.type==="control"){let T=v[p.piece],y=Ho(T),M={};for(let w of C_(v,p.piece)){let x=Ho(w),S=Math.max(Math.abs(y[0]-x[0]),Math.abs(y[1]-x[1])),P=p.piece[1]==="N"?w:`${Math.sign(x[0]-y[0])},${Math.sign(x[1]-y[1])}`;(!M[P]||M[P].d<S)&&(M[P]={sq:w,d:S}),f(w,S/7,1),m(w,S/7+.05,.5)}for(let w in M)h(T,M[w].sq,.1,0,.75,0,M[w].d/7);a.uColor.value.set(p.piece[0]==="w"?e.blitz.mid:e.opponent.mid)}else if(p.type==="link"){let T=v[p.a],y=p.b.length===2?p.b:v[p.b];h(T,y,.06,0,1,0,1),p.also&&h(v[p.also],y,.06,0,1,0,1),m(y,1,.9),f(y,1,1),a.uColor.value.set(e.blitz.mid)}else if(p.type==="path"){let T=v[p.piece];h(T,p.to_,.07,0,.9,0,1);let[y,M]=Ho(T),[w,x]=Ho(p.to_),S=Math.max(Math.abs(w-y),Math.abs(x-M));for(let P=1;P<=S;P++){let C=ul(y+Math.sign(w-y)*P,M+Math.sign(x-M)*P);m(C,P/S,.45)}a.uColor.value.set(e.blitz.mid)}else if(p.type==="mate"){let T=v[p.queen],y=Object.keys(v).find(P=>P.startsWith("bK")&&v[P]),M=v[y],w=new Set(C_(v,p.queen)),[x,S]=Ho(M);for(let P=-1;P<=1;P++)for(let C=-1;C<=1;C++){if(!P&&!C)continue;let F=x+P,O=S+C;if(F<0||F>7||O<0||O>7)continue;let q=ul(F,O);(w.has(q)||q===T)&&(h(T,q,.07,0,.8,0,.6),f(q,.6),m(q,.8,.6))}m(M,1,.9),v[p.support]&&h(v[p.support],T,.06,0,1,.2,1),a.uColor.value.set(e.queen.mid)}for(let T of["position","aKind","aT","aW"])t.getAttribute(T).needsUpdate=!0;t.setDrawRange(0,c)}return{points:l,update(p,g,v,T,y){let M=null,w=0,x=0;if(T.length&&g>.02&&p>=v.plies.length){M=zT;let P=g;w=Math.min(1,P/.15)*(1-Math.min(1,Math.max(0,(P-.7)/.28))),x=Math.min(1,P/.35),M.state=v.plies.length}else for(let P of T)if(p>P.from&&p<P.to){let C=P.to-P.from,F=(p-P.from)/C;M=P,w=Math.min(1,F/.25)*Math.min(1,(1-F)/.3),x=Math.min(1,F/.45);break}y&&(x=1);let S=M?JSON.stringify(M):"";S!==u&&(u=S,M?_(M,v):t.setDrawRange(0,0)),a.uStrength.value=M?w:0,a.uReveal.value=x,l.visible=!!M&&w>.005}}}Du.registerPlugin(st);var Wi=r=>Math.min(1,Math.max(0,r)),Wo=r=>(r=Wi(r),r*r*(3-2*r)),D_=r=>{let n=1-r;return 3*n*n*r*-.05+3*n*r*r*1.07+r*r*r},np={sections:{hero:"#hero",services:"#services",workflow:"#workflow",portfolio:"#portfolio",contact:"#contact",footer:"footer"},sync:null,colors:{background:"#f4f2ee",blitz:{dark:"#A83C13",mid:"#E65D24",light:"#F58A52"},queen:{dark:"#8E2F0A",mid:"#EC5A1B",light:"#FF9A5E"},opponent:{dark:"#16181C",mid:"#30343A",light:"#6C727A"},field:"#2b2a28",accent:"#E65D24"},camera:rp,insights:P_,heroPiece:"wQ-d1",focusPiece:null,clearText:"h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]",textClearAmount:.7,scrub:.35,intro:!0,mode:"game",stillPly:null,quality:"auto",zIndex:-1,maxPixelRatio:2,parallax:!0,idle:!0,adaptiveResolution:!0,debug:!1,container:null};function VT(r){if(r!=="auto")return r;let e=window.matchMedia("(pointer: coarse)").matches,t=Math.min(screen.width,screen.height)<700,n=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||8;return e||t?"low":n<=4||i<=4?"medium":"high"}var GT={high:{density:1,dpr:2,field:1},medium:{density:.66,dpr:1.5,field:.75},low:{density:.42,dpr:1.75,field:.5}};function iR(r={}){let e={...np,...r,sections:{...np.sections,...r.sections},colors:{...np.colors,...r.colors}},t=window.matchMedia("(prefers-reduced-motion: reduce)"),n=t.matches,i=VT(e.quality),s=GT[i],o=i==="low",a=t_(e.moves),l=a.plies.length,c=a.plies[l-1],u=new cu({antialias:!1,alpha:!1,powerPreference:"high-performance"}),d=new Ke(e.colors.background);u.setClearColor(d,1);let h=Math.min(window.devicePixelRatio||1,e.maxPixelRatio,s.dpr),f=h;u.setPixelRatio(f);let m=u.domElement;m.setAttribute("aria-hidden","true"),m.setAttribute("role","presentation"),m.className="blitz-chess-canvas",Object.assign(m.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"block",zIndex:String(e.zIndex),pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.9s cubic-bezier(.2,.7,.2,1)"}),(e.container||document.body).prepend(m);let _=new ra,p=new Hn(30,1,.08,120),g=h_(e.clearText),v={uFogNear:{value:10},uFogFar:{value:30},uMask:{value:g.texture},uRes:{value:new vt(1,1)},uMaskAmt:{value:e.textClearAmount},uTime:{value:0},uIdle:{value:n||!e.idle?0:1},uForm:{value:1},uPixelRatio:{value:f},uFocusDist:{value:5},uDof:{value:.2},uAccent:{value:new Ke(e.colors.accent)}},T={...v,uSize:{value:o?2:1.75},uRipple:{value:0},uOrigin:{value:new vt(...sr(c.movers[0].to))},uColor:{value:new Ke(e.colors.field)},uOpacity:{value:1}},y=new mr(c_(s.field),new on({uniforms:T,vertexShader:x_,fragmentShader:v_,transparent:!0,depthWrite:!1}));y.frustumCulled=!1,_.add(y);let M={...v,uFogNear:{value:10},uFogFar:{value:80},uColor:{value:new Ke(e.colors.field)},uOpacity:{value:1}},w=new aa(u_(56),new on({uniforms:M,vertexShader:y_,fragmentShader:S_,transparent:!0,depthWrite:!1}));w.frustumCulled=!1,_.add(w);let x={...v,uColor:{value:new Ke(e.colors.field)},uOpacity:{value:1}},S=new ti(new Gr(8,8),new on({uniforms:x,vertexShader:T_,fragmentShader:E_,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.001,_.add(S);let P=new Gr(1,1),C=[0,1,2,3].map(()=>{let V=new ti(P,new on({uniforms:{...v,uStrength:{value:0},uOpacity:{value:1}},vertexShader:M_,fragmentShader:b_,transparent:!0,depthWrite:!1}));return V.rotation.x=-Math.PI/2,V.position.y=.006,V.visible=!1,V.renderOrder=1,_.add(V),V}),F=(V,L,ce)=>{let ve=C[V];if(!L||ce<.01){ve.visible=!1;return}let[Ae,We]=sr(L);ve.position.x=Ae,ve.position.z=We,ve.material.uniforms.uStrength.value=ce,ve.visible=!0},O=o?260:560,q=new sn,D=new Float32Array(O),Y=new Float32Array(O*3);for(let V=0;V<O;V++)D[V]=V/(O-1),Y.set([Math.random()-.5,Math.random()-.5,Math.random()-.5],V*3);q.setAttribute("position",new Et(new Float32Array(O*3),3)),q.setAttribute("aT",new Et(D,1)),q.setAttribute("aJ",new Et(Y,3));let $={...v,uFrom:{value:new K},uTo:{value:new K},uArc:{value:0},uProgress:{value:0},uStrength:{value:0},uSize:{value:2.2},uColor:{value:new Ke}},G=new mr(q,new on({uniforms:$,vertexShader:g_,fragmentShader:__,transparent:!0,depthWrite:!1}));G.frustumCulled=!1,G.renderOrder=3,_.add(G);let le=I_(v,e.colors);_.add(le.points);let J=a_(s.density),I=new K(-.62,.66,.42).normalize(),ne={},Re={},Oe=new Set([].concat(e.focusPiece||e.heroPiece||[])),ee=new Ke("#231e1b");for(let V of a.pieces){let L=V.color==="w",ce=V.id===e.heroPiece,ve=!!e.focusPiece&&Oe.has(V.id)&&!ce,Ae=ce||ve?e.colors.queen:L?e.colors.blitz:e.colors.opponent,We=new on({uniforms:{...v,uSize:{value:(ce?2.45:2.3)*(o?1.15:1)},uLight:{value:I},uDissolve:{value:0},uEmph:{value:0},uOpacity:{value:1},uDark:{value:new Ke(Ae.dark)},uMid:{value:new Ke(Ae.mid)},uLightCol:{value:new Ke(Ae.light)}},vertexShader:f_,fragmentShader:d_,transparent:!0,depthWrite:!1}),Ge=ce?J.Q:ve?l_(V.type,Math.round(26e3*s.density)):J[V.type];ve&&(We.uniforms.uSize.value=1.9*(o?1.15:1));let et=new mr(Ge,We);et.userData={...V,hero:ce,featured:ve,baseQ:new hi,palette:Ae},V.type==="n"&&et.userData.baseQ.setFromAxisAngle(In.DEFAULT_UP,L?Math.PI/2:-Math.PI/2),et.quaternion.copy(et.userData.baseQ),et.renderOrder=2,_.add(et),ne[V.id]=et;let Je=new ti(P,new on({uniforms:{...v,uColor:{value:ee},uStrength:{value:.2}},vertexShader:p_,fragmentShader:m_,transparent:!0,depthWrite:!1}));Je.rotation.x=-Math.PI/2,Je.position.y=.004,Je.scale.setScalar(V.type==="p"?.72:.86),Je.renderOrder=1,_.add(Je),Re[V.id]=Je}let ge=ne[e.heroPiece],be=!0,Ce=0,ye=[],De=0,St=-1,Ie=[],Ve=[],Ne=0,ke=V=>{let L=e.sections[V];return typeof L=="string"?document.querySelector(L):L||null};function ft(){return e.sync?e.sync.map(V=>({el:V.el||document.querySelector(V.selector),from:V.from,to:V.to,window:V.window||null})):Array.from(document.querySelectorAll("[data-chess-plies]")).map(V=>{let[L,ce]=V.dataset.chessPlies.split("-").map(Number),ve=V.dataset.chessWindow?V.dataset.chessWindow.split(",").map(Number):null;return{el:V,from:L,to:ce,window:ve}})}function ht(){let V=Math.max(1,st.maxScroll(window)),L=window.innerWidth/window.innerHeight;Ne=Wi((1-L)/.38),Ve=e.mode==="still"?[{p:0,ply:e.stillPly??l},{p:1,ply:e.stillPly??l}]:op(ft(),V,l),Ie=sp(e.camera,ke,V,Ne,ce=>fh(Ve,ce)),g.collect(),v.uMaskAmt.value=e.textClearAmount*(1-.25*Ne),be=!0}let Q={p:0},je=Du.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:n?!0:e.scrub,onRefresh:ht,onUpdate:()=>{be=!0}}});je.fromTo(Q,{p:0},{p:1,ease:"none",duration:1});let Ut=je.scrollTrigger;je.progress(Ut.progress);let dt=e.intro&&!n&&Ut.progress<.02?-1:null,it=new K,At=new K,Ct=new K,z=new K,pt=new hi,lt=(V,L)=>{let[ce,ve]=sr(V);return L.set(ce,0,ve)};function He(V,L){V=Math.min(l,Math.max(0,V)),n&&(V=Math.round(V));let ce=Math.min(l,Math.floor(V)),ve=ce>=l?0:V-ce,Ae=a.states[ce],We=a.plies[ce],Ge=a.plies[ce-1],et=Wi((ve-.08)/.84),Je=Wo(et),we=D_(Je);for(let mt in ne){let $e=ne[mt],Mt=$e.material.uniforms,Bt=Ae[mt];if(!Bt){$e.visible=!1,Re[mt].visible=!1;continue}$e.visible=!0,lt(Bt,$e.position),$e.quaternion.copy($e.userData.baseQ),Mt.uDissolve.value=0,Mt.uEmph.value=Ge?.check&&Ge.movers[0].id===mt?.6*(1-Je):0}if($.uStrength.value=0,ce>=l){let mt=ne[c.movers[0].id];mt.material.uniforms.uEmph.value=1,F(0,null,0),F(1,c.movers[0].to,.9),F(2,null,0),Ct.copy(mt.position)}else{if(We.movers.forEach((Mt,Bt)=>{let bt=ne[Mt.id],zt=Bt===0?we:D_(Wo((et-.3)/.7)),Rt=Bt===0?Je:Wo((et-.3)/.7);lt(Mt.from,it),lt(Mt.to,At);let tn=bt.userData.type==="n",Di=Math.sin(Math.PI*Rt)*(tn?.62:Bt===1?.32:.04);if(bt.position.lerpVectors(it,At,zt),bt.position.y=Di,z.set(At.z-it.z,0,-(At.x-it.x)),z.lengthSq()>0&&(z.normalize(),pt.setFromAxisAngle(z,Math.sin(Math.PI*Rt)*(tn?.16:.05)*(1-2*Rt)),bt.quaternion.copy(pt).multiply(bt.userData.baseQ)),Bt===0){let Wt=bt.material.uniforms;Wt.uEmph.value=We.mate?Rt:We.check?Math.max(Math.sin(Math.PI*Rt),.6*Rt):Math.sin(Math.PI*Rt);let Nt=bt.userData.hero||bt.userData.featured?1:We.captured||We.check?.45:0;Nt>0&&($.uFrom.value.copy(it),$.uTo.value.copy(At),$.uArc.value=tn?.62:.05,$.uProgress.value=Wi(zt),$.uStrength.value=Nt*Math.pow(Math.sin(Math.PI*Math.min(1,Rt*1.15)),.7)*(n?0:1),$.uColor.value.set(bt.userData.palette.mid))}}),We.captured){let Mt=ne[We.captured];Mt.material.uniforms.uDissolve.value=n?0:Wo((Je-.42)/.58),n&&ve>.5&&(Mt.visible=!1,Re[We.captured].visible=!1)}let mt=We.movers[0];F(0,mt.from,.85*(1-Je)*Wo(ve/.12)),F(1,mt.to,.85*Je),F(2,Ge?Ge.movers[0].to:null,Ge?.85*(1-Wo(ve/.5)):0);let $e=ne[mt.id].position;Ge?Ct.copy(ne[Ge.movers[0].id].visible?ne[Ge.movers[0].id].position:$e).lerp($e,Je):Ct.copy($e)}L>.01&&ce<l-1&&ge?(F(3,c.movers[0].to,.7*L),ge.material.uniforms.uEmph.value=Math.max(ge.material.uniforms.uEmph.value,.45*L)):F(3,null,0);for(let mt in ne){let $e=ne[mt],Mt=Re[mt];if(!$e.visible){Mt.visible=!1;continue}Mt.visible=!0,Mt.position.x=$e.position.x,Mt.position.z=$e.position.z;let Bt=Wi($e.position.y/.6);Mt.material.uniforms.uStrength.value=.12*(1-.7*Bt)*(1-$e.material.uniforms.uDissolve.value)*$e.material.uniforms.uOpacity.value}return Ct.y=.6,ce}let Se={},Ye={x:0,y:0,sx:0,sy:0},Le=new K,ze=new K,R=new K,b=new K(0,1,0),W=1,fe=1;function ue(V){if(Le.set(V.tx,V.ty,V.tz).lerp(Ct,Wi(V.follow)*.6),ze.set(V.cx,V.cy,V.cz),!n){let Ge=ze.distanceTo(Le);R.subVectors(Le,ze).cross(b).normalize(),ze.addScaledVector(R,Ye.sx*.04*Ge).addScaledVector(b,-Ye.sy*.025*Ge)}p.position.copy(ze),p.lookAt(Le),p.fov=V.fov,p.aspect=W/fe;let L=W/fe,ce=Math.abs(V.sx)>.1?V.sx+Math.sign(V.sx)*.08*Wi((1.65-L)/.45)*(1-Ne):V.sx;p.setViewOffset(W,fe,-ce*W,-V.sy*fe,W,fe),p.updateProjectionMatrix();let ve=ze.distanceTo(Le),Ae=Wi(V.focus);v.uFocusDist.value=ve,v.uDof.value=V.dof,v.uFogNear.value=ve+4-2.4*Ae,v.uFogFar.value=ve+30-16*Ae;let We=Wi(V.dim);T.uOpacity.value=(.6+.4*We)*(1-.12*Ae),M.uOpacity.value=(.6+.4*We)*(1-.12*Ae),x.uOpacity.value=.6+.4*We,M.uFogNear.value=ve+6,M.uFogFar.value=ve+85;for(let Ge of C)Ge.material.uniforms.uOpacity.value=.5+.5*We;for(let Ge in ne){let et=ne[Ge],Je=Oe.has(Ge)?1:1-.45*Ae;et.material.uniforms.uOpacity.value=(.68+.32*We)*Je}}let _e=performance.now(),xe=null;e.debug&&(xe=document.createElement("div"),Object.assign(xe.style,{position:"fixed",right:"16px",bottom:"14px",font:"11px/1 ui-monospace,monospace",color:"#777",zIndex:9999,pointerEvents:"none"}),document.body.appendChild(xe));function Z(V){if(!e.adaptiveResolution||(De&&ye.push(V-De),De=V,ye.length<45))return;ye.sort((ve,Ae)=>ve-Ae);let L=ye[22];ye=[];let ce=f;L>22&&f>.75?ce=Math.max(.75,f-.25):L<13&&f<h&&(ce=Math.min(h,f+.25)),ce!==f&&(f=ce,u.setPixelRatio(f),u.setSize(W,fe,!1),v.uPixelRatio.value=f,v.uRes.value.set(W*f,fe*f))}let se=null;function me(V){Ce=requestAnimationFrame(me),se!==null&&(V=se);let L=Ye.x-Ye.sx,ce=Ye.y-Ye.sy;if(Math.abs(L)+Math.abs(ce)>4e-4&&(Ye.sx+=L*.05,Ye.sy+=ce*.05,be=!0),g.update()&&(be=!0),dt!==null){dt<0&&(dt=V);let et=Wi((V-dt-250)/2600);v.uForm.value=Q.p>.03?1:et,v.uForm.value>=1&&(v.uForm.value=1,dt=null),be=!0}let ve=v.uIdle.value>0;if(!be&&!ve){De=0;return}be=!1,v.uTime.value=(V-_e)/1e3;let Ae=Q.p;n?lp(Ie,Ae,Se):ap(Ie,Ae,Se);let We=hh(Ve,Ae),Ge=Ve[Ve.length-1];if(T.uRipple.value=n?0:Wi((Ae-Ge.p)/Math.max(.001,1-Ge.p-.01)),He(We,Se.antic),le.update(We,T.uRipple.value,a,e.mode==="still"?[]:e.insights,n),ue(Se),u.render(_,p),xe&&Ae!==St){let et=Math.round(We);xe.textContent=`${i} \xB7 p ${Ae.toFixed(3)} \xB7 ply ${We.toFixed(2)} \xB7 ${et?a.plies[et-1].san:"start"}`}St=Ae,Z(V)}function N(){W=window.innerWidth,fe=window.innerHeight,u.setSize(W,fe,!1),v.uRes.value.set(W*f,fe*f),be=!0}function re(V){n||!e.parallax||V.pointerType==="touch"||(Ye.x=V.clientX/W*2-1,Ye.y=V.clientY/fe*2-1)}function te(V){n=V.matches,v.uIdle.value=n||!e.idle?0:1,n&&(Ye.x=Ye.y=Ye.sx=Ye.sy=0,v.uForm.value=1,dt=null),be=!0}function Te(){document.hidden||(De=0,be=!0)}m.addEventListener("webglcontextlost",V=>{V.preventDefault(),cancelAnimationFrame(Ce),m.dispatchEvent(new CustomEvent("blitzchess:contextlost",{bubbles:!0}))});let de=0,Me=0,pe=0,U=()=>{pe=performance.now()},ae=()=>{if(performance.now()-pe<200){de=setTimeout(ae,200);return}let V=document.documentElement.scrollHeight;V!==Me&&(Me=V,st.refresh())},ie=new ResizeObserver(()=>{clearTimeout(de),de=setTimeout(ae,180)});return N(),ht(),dt!==null&&(v.uForm.value=0),window.addEventListener("resize",N,{passive:!0}),window.addEventListener("scroll",U,{passive:!0}),window.addEventListener("pointermove",re,{passive:!0}),document.addEventListener("visibilitychange",Te),t.addEventListener?.("change",te),Me=document.documentElement.scrollHeight,ie.observe(document.body),Ce=requestAnimationFrame(me),requestAnimationFrame(()=>requestAnimationFrame(()=>{m.style.opacity="1"})),{canvas:m,game:a,quality:i,timeline:je,get progress(){return Q.p},get ply(){let V=hh(Ve,Q.p);return n?Math.round(V):V},boardSnapshot(){let V={};for(let L in ne){let ce=ne[L];if(!ce.visible||ce.material.uniforms.uDissolve.value>=1)continue;let ve="abcdefgh"[Math.round(ce.position.x+3.5)],Ae=Math.round(3.5-ce.position.z)+1;V[ve+Ae]=L}return V},get _insightPoints(){return le.points},get _camKeys(){return Ie},get _camera(){return p},_qaTime(V){se=V,be=!0},progressAtPly(V){return fh(Ve,V)},projectSquare(V,L=.5){let[ce,ve]=sr(V),Ae=new K(ce,L,ve).project(p);return{x:(Ae.x*.5+.5)*W,y:(-Ae.y*.5+.5)*fe,behind:Ae.z>1}},projectPiece(V,L=.5){let ce=ne[V];if(!ce)return null;let ve=new K(ce.position.x,ce.position.y+L,ce.position.z).project(p);return{x:(ve.x*.5+.5)*W,y:(-ve.y*.5+.5)*fe,behind:ve.z>1,visible:ce.visible&&ce.material.uniforms.uDissolve.value<.98}},projectPoint(V,L,ce){let ve=new K(V,L,ce).project(p);return{x:(ve.x*.5+.5)*W,y:(-ve.y*.5+.5)*fe,behind:ve.z>1}},snapshotAt(V){He(V,0);let L=this.boardSnapshot();return be=!0,L},refresh(){st.refresh()},destroy(){cancelAnimationFrame(Ce),ie.disconnect(),clearTimeout(de),window.removeEventListener("resize",N),window.removeEventListener("scroll",U),window.removeEventListener("pointermove",re),document.removeEventListener("visibilitychange",Te),t.removeEventListener?.("change",te),Ut.kill(),je.kill(),_.traverse(V=>{V.geometry?.dispose(),V.material?.dispose()}),g.texture.dispose(),u.dispose(),m.remove(),xe?.remove()}}}export{iR as createBlitzChess};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
