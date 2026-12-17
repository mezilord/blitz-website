(()=>{var fx=Object.defineProperty;var Hn=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var dx=(s,e)=>{for(var t in e)fx(s,t,{get:e[t],enumerable:!0})};function px(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function la(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pm(){let s=la("canvas");return s.style.display="block",s}function Tf(...s){let e="THREE."+s.shift();ho?ho("log",e,...s):console.log(e,...s)}function Im(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=Im(s);let e="THREE."+s.shift();if(ho)ho("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ke(...s){s=Im(s);let e="THREE."+s.shift();if(ho)ho("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ia(...s){let e=s.join(" ");e in wp||(wp[e]=!0,We(...s))}function Lm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ra(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function _t(s,e,t){return Math.max(e,Math.min(t,s))}function gx(s,e){return(s%e+e)%e}function bh(s,e,t){return(1-t)*s+t*e}function Nm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ef(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _x(s,e){if(e.constructor===Float32Array)return s;let t=Ef(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function xx(s,e){if(e.constructor===Float32Array)return s;let t=Ef(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function vx(){let s={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=co(i.r),i.g=co(i.g),i.b=co(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ms?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ra]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:Ep,fromXYZ:Ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Ep,fromXYZ:Ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),s}function ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Eh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ic.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}function Rh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Uh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){xr.fromArray(s,r);let a=i.x*Math.abs(xr.x)+i.y*Math.abs(xr.y)+i.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),u=n.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Fx(s,e,t,n,i,r,o,a){let l;if(e.side===qn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ks,a),l===null)return null;Nl.copy(a),Nl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Nl);return c<t.near||c>t.far?null:{distance:c,point:Nl.clone(),object:s}}function Fl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Pl),s.getVertexPosition(l,Il),s.getVertexPosition(c,Ll);let u=Fx(s,e,t,n,Pl,Il,Ll,Bp);if(u){let d=new Z;Vs.getBarycoord(Bp,Pl,Il,Ll,d),i&&(u.uv=Vs.getInterpolatedAttribute(i,a,l,c,d,new xt)),r&&(u.uv1=Vs.getInterpolatedAttribute(r,a,l,c,d,new xt)),o&&(u.normal=Vs.getInterpolatedAttribute(o,a,l,c,d,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Z,materialIndex:0};Vs.getNormal(Pl,Il,Ll,h.normal),u.face=h,u.barycoord=d}return u}function Bl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(uc.fromBufferAttribute(a,i),hc.fromBufferAttribute(a,r),t.distanceSqToSegment(uc,hc,Hh,Vp)>n)return;Hh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Hh);if(!(c<e.near||c>e.far))return{distance:c,point:Vp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Xp(s,e,t,n,i,r,o){let a=$h.distanceSqToPoint(s);if(a<t){let l=new Z;$h.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ar(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(qp(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(qp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ln(s){let e={};for(let t=0;t<s.length;t++){let n=Ar(s[t]);for(let i in n)e[i]=n[i]}return e}function qp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ux(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Af(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}function oo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Vl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Um(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function zx(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Vx(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Um(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=zx(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Yp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function $p(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function Pf(s,e,t,n){let i=Zx(n);switch(t){case _f:return s*e;case vf:return s*e/i.components*i.byteLength;case Fc:return s*e/i.components*i.byteLength;case Zs:return s*e*2/i.components*i.byteLength;case Oc:return s*e*2/i.components*i.byteLength;case xf:return s*e*3/i.components*i.byteLength;case Wi:return s*e*4/i.components*i.byteLength;case Uc:return s*e*4/i.components*i.byteLength;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:case Vc:return Math.max(s,16)*Math.max(e,8)/4;case Bc:case zc:return Math.max(s,8)*Math.max(e,8)/2;case Gc:case Hc:case Xc:case qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wc:case Aa:case Yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case uu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hu:case fu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ca:case du:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zx(s){switch(s){case gi:case df:return{byteLength:1,components:1};case So:case pf:case Hi:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case Vi:case Lc:case Gi:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Jp,Jh,Qp,Sa,jp,xo,Ks,qn,Qi,br,vo,Qh,jh,ef,em,wr,tm,nm,im,sm,rm,om,am,lm,tf,nf,cm,um,hm,fm,dm,pm,mm,gm,_m,ql,Yl,$l,uo,Kl,Zl,Jl,Ql,sf,xm,vm,ji,rf,of,af,lf,cf,uf,hf,ff,Tr,yo,Rc,Pc,jl,Zi,ec,_n,ym,Ma,xn,Ic,ys,gi,df,pf,So,Lc,Vi,Gi,Hi,Dc,Nc,Er,mf,gf,_f,xf,Wi,gs,Ss,vf,Fc,Zs,Oc,Uc,ba,wa,Ta,Ea,Bc,kc,zc,Vc,Gc,Hc,Wc,Xc,qc,Aa,Yc,$c,Kc,Zc,Jc,Qc,jc,eu,tu,nu,iu,su,ru,ou,au,lu,cu,uu,hu,fu,Ca,du,sa,tc,Wl,Wh,Xh,qh,Yh,Sm,yf,Mm,Ms,fi,ra,oa,At,Xl,bm,wm,Tm,Em,Sf,Am,Cm,Mf,bf,Rm,wf,Ai,aa,wp,ho,Dm,Ji,Rn,Mh,nc,xt,di,Z,wh,Tp,Je,Th,Ep,Ap,mt,Zr,ic,yx,fo,Sx,Ah,Xn,Xt,sc,pi,ca,rc,zt,Jr,Ui,Mx,bx,Os,yl,ui,Cp,Rp,Gs,ua,wx,Pp,Qr,us,Sl,Qo,Tx,Ex,Ip,Lp,Dp,Np,Ax,jr,Ch,In,Sr,Cx,po,Fm,Us,Ml,Ye,Pn,ha,Bi,hs,Ph,fs,eo,to,Fp,Ih,Lh,Dh,Nh,Fh,Oh,Vs,Hs,ds,ki,bl,no,io,so,Bs,ks,_r,jo,wl,Tl,xr,nn,El,Rx,Mt,fa,da,Wt,Px,ea,Bh,Ws,Ix,Ei,kh,ro,hi,ta,gn,sn,zh,Lx,Dx,zi,Nx,_s,ps,Vh,Al,Cl,mo,oc,Op,vr,Rl,Up,Pl,Il,Ll,Gh,Dl,Bp,Nl,ni,ac,yr,Ox,Ol,Mr,kp,lc,cc,uc,hc,zp,na,Ul,Hh,Vp,fc,Gp,Hp,pa,dc,Wp,$h,kl,zl,xs,ma,ga,vs,_a,xa,go,Xs,Om,Bx,kx,rn,pc,mc,gc,qs,_c,xc,vc,yc,mi,Ys,Sc,Mc,bc,va,$s,wc,Tc,Bm,Ec,Gl,Hl,Ki,ya,zs,Kp,Zp,Wn,Ac,ao,lo,_o,Cc,Cf,Gx,Rf,Hx,Wx,Xx,qx,Yx,$x,Kx,Kh,Ut,OT,Zh,If=Hn(()=>{Jp=0,Jh=1,Qp=2,Sa=1,jp=2,xo=3,Ks=0,qn=1,Qi=2,br=0,vo=1,Qh=2,jh=3,ef=4,em=5,wr=100,tm=101,nm=102,im=103,sm=104,rm=200,om=201,am=202,lm=203,tf=204,nf=205,cm=206,um=207,hm=208,fm=209,dm=210,pm=211,mm=212,gm=213,_m=214,ql=0,Yl=1,$l=2,uo=3,Kl=4,Zl=5,Jl=6,Ql=7,sf=0,xm=1,vm=2,ji=0,rf=1,of=2,af=3,lf=4,cf=5,uf=6,hf=7,ff=300,Tr=301,yo=302,Rc=303,Pc=304,jl=1e3,Zi=1001,ec=1002,_n=1003,ym=1004,Ma=1005,xn=1006,Ic=1007,ys=1008,gi=1009,df=1010,pf=1011,So=1012,Lc=1013,Vi=1014,Gi=1015,Hi=1016,Dc=1017,Nc=1018,Er=1020,mf=35902,gf=35899,_f=1021,xf=1022,Wi=1023,gs=1026,Ss=1027,vf=1028,Fc=1029,Zs=1030,Oc=1031,Uc=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,Bc=35840,kc=35841,zc=35842,Vc=35843,Gc=36196,Hc=37492,Wc=37496,Xc=37488,qc=37489,Aa=37490,Yc=37491,$c=37808,Kc=37809,Zc=37810,Jc=37811,Qc=37812,jc=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,lu=36492,cu=36494,uu=36495,hu=36283,fu=36284,Ca=36285,du=36286,sa=2300,tc=2301,Wl=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402,Sm=3200,yf=0,Mm=1,Ms="",fi="srgb",ra="srgb-linear",oa="linear",At="srgb",Xl=7680,bm=519,wm=512,Tm=513,Em=514,Sf=515,Am=516,Cm=517,Mf=518,bf=519,Rm=35044,wf="300 es",Ai=2e3,aa=2001;wp={},ho=null;Dm={[ql]:ql,[$l]:Jl,[Kl]:Kl,[uo]:Zl,[Yl]:Yl,[Jl]:$l,[Ql]:Ql,[Zl]:uo},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=Math.PI/180,nc=180/Math.PI;xt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);_=Math.sin(_*v)/w,a=Math.sin(a*v)/w,l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new Z,Tp=new di,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],g=i[0],m=i[3],_=i[6],v=i[1],w=i[4],y=i[7],b=i[2],S=i[5],x=i[8];return r[0]=o*g+a*v+l*b,r[3]=o*m+a*w+l*S,r[6]=o*_+a*y+l*x,r[1]=c*g+u*v+d*b,r[4]=c*m+u*w+d*S,r[7]=c*_+u*y+d*x,r[2]=h*g+f*v+p*b,r[5]=h*m+f*w+p*S,r[8]=h*_+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=h*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Je,Ep=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt=vx();ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zr===void 0&&(Zr=la("canvas")),Zr.width=e.width,Zr.height=e.height;let i=Zr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yx=0,fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Eh(i[o].image)):r.push(Eh(i[o]))}else r=Eh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Sx=0,Ah=new Z,Xn=class s extends Ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zi,i=Zi,r=xn,o=ys,a=Wi,l=gi,c=s.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Ra(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jl:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jl:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=ff;Xn.DEFAULT_ANISOTROPY=1;Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,b=(_+1)/2,S=(u+h)/4,x=(d+g)/4,M=(p+m)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=S/n,r=x/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rc=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},zt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,p,g,m)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h-g*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mx,e,bx)}lookAt(e,t,n){let i=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Os.crossVectors(n,ui),Os.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Os.crossVectors(n,ui)),Os.normalize(),yl.crossVectors(ui,Os),i[0]=Os.x,i[4]=yl.x,i[8]=ui.x,i[1]=Os.y,i[5]=yl.y,i[9]=ui.y,i[2]=Os.z,i[6]=yl.z,i[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],w=n[7],y=n[11],b=n[15],S=i[0],x=i[4],M=i[8],I=i[12],R=i[1],N=i[5],O=i[9],K=i[13],D=i[2],$=i[6],G=i[10],z=i[14],se=i[3],W=i[7],L=i[11],j=i[15];return r[0]=o*S+a*R+l*D+c*se,r[4]=o*x+a*N+l*$+c*W,r[8]=o*M+a*O+l*G+c*L,r[12]=o*I+a*K+l*z+c*j,r[1]=u*S+d*R+h*D+f*se,r[5]=u*x+d*N+h*$+f*W,r[9]=u*M+d*O+h*G+f*L,r[13]=u*I+d*K+h*z+f*j,r[2]=p*S+g*R+m*D+_*se,r[6]=p*x+g*N+m*$+_*W,r[10]=p*M+g*O+m*G+_*L,r[14]=p*I+g*K+m*z+_*j,r[3]=v*S+w*R+y*D+b*se,r[7]=v*x+w*N+y*$+b*W,r[11]=v*M+w*O+y*G+b*L,r[15]=v*I+w*K+y*z+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*f-c*h,w=a*f-c*d,y=a*h-l*d,b=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(g*v-m*w+_*y)-n*(p*v-m*b+_*S)+i*(p*w-g*b+_*x)-r*(p*y-g*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*a-n*o,w=t*l-i*o,y=t*c-r*o,b=n*l-i*a,S=n*c-r*a,x=i*c-r*l,M=u*g-d*p,I=u*m-h*p,R=u*_-f*p,N=d*m-h*g,O=d*_-f*g,K=h*_-f*m,D=v*K-w*O+y*N+b*R-S*I+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/D;return e[0]=(a*K-l*O+c*N)*$,e[1]=(i*O-n*K-r*N)*$,e[2]=(g*x-m*S+_*b)*$,e[3]=(h*S-d*x-f*b)*$,e[4]=(l*R-o*K-c*I)*$,e[5]=(t*K-i*R+r*I)*$,e[6]=(m*y-p*x-_*w)*$,e[7]=(u*x-h*y+f*w)*$,e[8]=(o*O-a*R+c*M)*$,e[9]=(n*R-t*O-r*M)*$,e[10]=(p*S-g*y+_*v)*$,e[11]=(d*y-u*S-f*v)*$,e[12]=(a*I-o*N-l*M)*$,e[13]=(t*N-n*I+i*M)*$,e[14]=(g*w-p*b-m*v)*$,e[15]=(u*b-d*w+h*v)*$,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,g=o*u,m=o*d,_=a*d,v=l*c,w=l*u,y=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(g+_))*b,i[1]=(f+y)*b,i[2]=(p-w)*b,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(h+_))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+w)*x,i[9]=(m-v)*x,i[10]=(1-(h+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Jr.set(i[0],i[1],i[2]).length(),a=Jr.set(i[4],i[5],i[6]).length(),l=Jr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,u=1/a,d=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Ai,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Ai)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===aa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ai,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Ai)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===aa)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Jr=new Z,Ui=new zt,Mx=new Z(0,0,0),bx=new Z(1,1,1),Os=new Z,yl=new Z,ui=new Z,Cp=new zt,Rp=new di,Gs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gs.DEFAULT_ORDER="XYZ";ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wx=0,Pp=new Z,Qr=new di,us=new zt,Sl=new Z,Qo=new Z,Tx=new Z,Ex=new di,Ip=new Z(1,0,0),Lp=new Z(0,1,0),Dp=new Z(0,0,1),Np={type:"added"},Ax={type:"removed"},jr={type:"childadded",child:null},Ch={type:"childremoved",child:null},In=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new Z,t=new Gs,n=new di,i=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Je}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Ip,e)}rotateY(e){return this.rotateOnAxis(Lp,e)}rotateZ(e){return this.rotateOnAxis(Dp,e)}translateOnAxis(e,t){return Pp.copy(e).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ip,e)}translateY(e){return this.translateOnAxis(Lp,e)}translateZ(e){return this.translateOnAxis(Dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sl.copy(e):Sl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Qo,Sl,this.up):us.lookAt(Sl,Qo,this.up),this.quaternion.setFromRotationMatrix(us),i&&(us.extractRotation(i.matrixWorld),Qr.setFromRotationMatrix(us),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Np),jr.child=e,this.dispatchEvent(jr),jr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Np),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new Z(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Sr=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Ml={h:0,s:0,l:0};Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=gx(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=fi){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let n=Fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return mt.workingToColorSpace(Pn.copy(this),e),Math.round(_t(Pn.r*255,0,255))*65536+Math.round(_t(Pn.g*255,0,255))*256+Math.round(_t(Pn.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,r=Pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=fi){mt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Ml);let n=bh(Us.h,Ml.h,t),i=bh(Us.s,Ml.s,t),r=bh(Us.l,Ml.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ye;Ye.NAMES=Fm;ha=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gs,this.environmentIntensity=1,this.environmentRotation=new Gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new Z,hs=new Z,Ph=new Z,fs=new Z,eo=new Z,to=new Z,Fp=new Z,Ih=new Z,Lh=new Z,Dh=new Z,Nh=new Xt,Fh=new Xt,Oh=new Xt,Vs=class s{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bi.subVectors(e,t),i.cross(Bi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Bi.subVectors(i,t),hs.subVectors(n,t),Ph.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(hs),l=Bi.dot(Ph),c=hs.dot(hs),u=hs.dot(Ph),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Nh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(e,t,n,i){return Bi.subVectors(n,t),hs.subVectors(e,t),Bi.cross(hs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Bi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;eo.subVectors(i,n),to.subVectors(r,n),Ih.subVectors(e,n);let l=eo.dot(Ih),c=to.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Lh.subVectors(e,i);let u=eo.dot(Lh),d=to.dot(Lh);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(eo,o);Dh.subVectors(e,r);let f=eo.dot(Dh),p=to.dot(Dh);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(to,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Fp.subVectors(r,i),a=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Fp,a);let _=1/(m+g+h);return o=g*_,a=h*_,t.copy(n).addScaledVector(eo,o).addScaledVector(to,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hs=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bl.copy(n.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),wl.subVectors(this.max,jo),no.subVectors(e.a,jo),io.subVectors(e.b,jo),so.subVectors(e.c,jo),Bs.subVectors(io,no),ks.subVectors(so,io),_r.subVectors(no,so);let t=[0,-Bs.z,Bs.y,0,-ks.z,ks.y,0,-_r.z,_r.y,Bs.z,0,-Bs.x,ks.z,0,-ks.x,_r.z,0,-_r.x,-Bs.y,Bs.x,0,-ks.y,ks.x,0,-_r.y,_r.x,0];return!Uh(t,no,io,so,wl)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,no,io,so,wl))?!1:(Tl.crossVectors(Bs,ks),t=[Tl.x,Tl.y,Tl.z],Uh(t,no,io,so,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ki=new Z,bl=new Hs,no=new Z,io=new Z,so=new Z,Bs=new Z,ks=new Z,_r=new Z,jo=new Z,wl=new Z,Tl=new Z,xr=new Z;nn=new Z,El=new xt,Rx=0,Mt=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rm,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?Ef(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_x(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xx(e,this.array)}},fa=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},da=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Wt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Px=new Hs,ea=new Z,Bh=new Z,Ws=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Px.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Bh)),this.expandByPoint(ea.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ix=0,Ei=new zt,kh=new In,ro=new Z,hi=new Hs,ta=new Hs,gn=new Z,sn=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(px(e)?da:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(hi.min,ta.min),hi.expandByPoint(gn),gn.addVectors(hi.max,ta.max),hi.expandByPoint(gn)):(hi.expandByPoint(ta.min),hi.expandByPoint(ta.max))}hi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)gn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(e,c),gn.add(ro)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new Z,l[I]=new Z;let u=new Z,d=new Z,h=new Z,f=new xt,p=new xt,g=new xt,m=new Z,_=new Z;function v(I,R,N){c[I]=c[R]=c[N]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,N),d.sub(u),h.sub(u),p.sub(f),g.sub(f);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(O),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(O),a[I].add(m),a[R].add(m),a[N].add(m),l[I].add(_),l[R].add(_),l[N].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],O=N.start,K=N.count;for(let D=O,$=O+K;D<$;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new Z,b=new Z,S=new Z,x=new Z;function M(I){S.fromBufferAttribute(i,I),x.copy(S);let R=a[I];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),b.crossVectors(x,R);let O=b.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)h[p++]=c[f++]}return new Mt(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new Z,Lx=new Z,Dx=new Je,zi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zh.subVectors(n,t).cross(Lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dx.getNormalMatrix(e),i=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nx=0,_s=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=vo,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=nf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ps=new Z,Vh=new Z,Al=new Z,Cl=new Z,mo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vh.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Al),a=Cl.dot(this.direction),l=-Cl.dot(Al),c=Cl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Vh).addScaledVector(Al,h),f}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),i=ps.dot(ps)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,M,I,R,N,O,K,D,$,G,z,se;if(y>=b&&y>=S?(I=l,O=d,$=p,se=_,l>=0?(x=c,M=u,R=h,N=f,K=g,D=m,G=v,z=w):(x=u,M=c,R=f,N=h,K=m,D=g,G=w,z=v)):b>=S?(I=c,O=h,$=g,se=v,c>=0?(x=u,M=l,R=f,N=d,K=m,D=p,G=w,z=_):(x=l,M=u,R=d,N=f,K=p,D=m,G=_,z=w)):(I=u,O=f,$=m,se=w,u>=0?(x=l,M=c,R=d,N=h,K=p,D=g,G=_,z=v):(x=c,M=l,R=h,N=d,K=g,D=p,G=v,z=_)),I===0)return null;let W=x/I,L=M/I,j=1/I,be=R-W*O,Fe=N-L*O,ne=K-W*$,_e=D-L*$,we=G-W*se,Ae=z-L*se,ye=we*_e-Ae*ne,Le=be*Ae-Fe*we,yt=ne*Fe-_e*be;if(i){if(ye<0||Le<0||yt<0)return null}else if((ye<0||Le<0||yt<0)&&(ye>0||Le>0||yt>0))return null;let Ie=ye+Le+yt;if(Ie===0)return null;let Ve=j*(ye*O+Le*$+yt*se);return(Ie>0?Ve<0:Ve>0)?null:this.at(Ve/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oc=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gs,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Op=new zt,vr=new mo,Rl=new Ws,Up=new Z,Pl=new Z,Il=new Z,Ll=new Z,Gh=new Z,Dl=new Z,Bp=new Z,Nl=new Z,ni=class extends In{constructor(e=new sn,t=new oc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Gh.fromBufferAttribute(d,e),o?Dl.addScaledVector(Gh,u):Dl.addScaledVector(Gh.sub(t),u))}t.add(Dl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(Rl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Rl,Up)===null||vr.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Op.copy(r).invert(),vr.copy(e.ray).applyMatrix4(Op),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=w;y<b;y+=3){let S=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);i=Fl(this,_,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);i=Fl(this,o,e,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=w;y<b;y+=3){let S=y,x=y+1,M=y+2;i=Fl(this,_,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=m,w=m+1,y=m+2;i=Fl(this,o,e,n,c,u,d,v,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};ac=class extends Xn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yr=new Ws,Ox=new xt(.5,.5),Ol=new Z,Mr=class{constructor(e=new zi,t=new zi,n=new zi,i=new zi,r=new zi,o=new zi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],v=r[12],w=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-o,f-u,_-p,b-v).normalize(),i[1].setComponents(c+o,f+u,_+p,b+v).normalize(),i[2].setComponents(c+a,f+d,_+g,b+w).normalize(),i[3].setComponents(c-a,f-d,_-g,b-w).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,_-m,b-y).normalize();else if(i[4].setComponents(c-l,f-h,_-m,b-y).normalize(),t===Ai)i[5].setComponents(c+l,f+h,_+m,b+y).normalize();else if(t===aa)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Ox.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ol.x=i.normal.x>0?e.max.x:e.min.x,Ol.y=i.normal.y>0?e.max.y:e.min.y,Ol.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kp=new zt,lc=class s{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Mr),n[i].setFromProjectionMatrix(kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Mr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},cc=class extends _s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new Z,hc=new Z,zp=new zt,na=new mo,Ul=new Ws,Hh=new Z,Vp=new Z,fc=class extends In{constructor(e=new sn,t=new cc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)uc.fromBufferAttribute(t,i-1),hc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=uc.distanceTo(hc);e.setAttribute("lineDistance",new Wt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(i),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;zp.copy(i).invert(),na.copy(e.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=u.getX(g),v=u.getX(g+1),w=Bl(this,e,na,l,_,v,g);w&&t.push(w)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(f),_=Bl(this,e,na,l,g,m,p-1);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=Bl(this,e,na,l,g,g+1,g);_&&t.push(_)}if(this.isLineLoop){let g=Bl(this,e,na,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Gp=new Z,Hp=new Z,pa=class extends fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gp.fromBufferAttribute(t,i),Hp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gp.distanceTo(Hp);e.setAttribute("lineDistance",new Wt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dc=class extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wp=new zt,$h=new mo,kl=new Ws,zl=new Z,xs=class extends In{constructor(e=new sn,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(i),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;Wp.copy(i).invert(),$h.copy(e.ray).applyMatrix4(Wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,g=f;p<g;p++){let m=c.getX(p);zl.fromBufferAttribute(d,m),Xp(zl,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,g=f;p<g;p++)zl.fromBufferAttribute(d,p),Xp(zl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ma=class extends Xn{constructor(e=[],t=Tr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Xn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vs=class extends Xn{constructor(e,t,n=Vi,i,r,o,a=_n,l=_n,c,u=gs,d=1){if(u!==gs&&u!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends vs{constructor(e,t=Vi,n=Tr,i,r,o=_n,a=_n,l,c=gs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},go=class s extends sn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function p(g,m,_,v,w,y,b,S,x,M,I){let R=y/x,N=b/M,O=y/2,K=b/2,D=S/2,$=x+1,G=M+1,z=0,se=0,W=new Z;for(let L=0;L<G;L++){let j=L*N-K;for(let be=0;be<$;be++){let Fe=be*R-O;W[g]=Fe*v,W[m]=j*w,W[_]=D,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[_]=S>0?1:-1,u.push(W.x,W.y,W.z),d.push(be/x),d.push(1-L/M),z+=1}}for(let L=0;L<M;L++)for(let j=0;j<x;j++){let be=h+j+$*L,Fe=h+j+$*(L+1),ne=h+(j+1)+$*(L+1),_e=h+(j+1)+$*L;l.push(be,Fe,_e),l.push(Fe,ne,_e),se+=6}a.addGroup(f,se,I),f+=se,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xs=class s extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let v=_*h-o;for(let w=0;w<c;w++){let y=w*d-r;p.push(y,-v,0),g.push(0,0,1),m.push(w/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let w=v+c*_,y=v+c*(_+1),b=v+1+c*(_+1),S=v+1+c*_;f.push(w,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};Om={clone:Ar,merge:Ln},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pc=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mc=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};qs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=e,a=2*t-n;break;case Yh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,l=2*n-t;break;case Yh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,_=-h*m+2*h*g-h*p,v=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,w=(-1-f)*m+(1.5+f)*g+.5*p,y=f*m-f*g;for(let b=0;b!==a;++b)r[b]=_*o[u+b]+v*o[c+b]+w*o[l+b]+y*o[d+b];return r}},xc=class extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},vc=class extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yc=class extends qs{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*h+p*2,v=d[_],w=d[_+1],y=e*h+p*2,b=u[y],S=u[y+1],x=Vx(n,t,v,b,i);r[p]=Um(x,g,w,S,m)}return r}};mi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Vl(e.settings)&&(n.settings={inTangents:oo(e.settings.inTangents,Array),outTangents:oo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case tc:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Vl(this.settings)&&(Yp(this.settings.inTangents,e),Yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Vl(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&mx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Vl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=tc;Ys=class extends mi{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=sa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;Sc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};Sc.prototype.ValueTypeName="color";Mc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};Mc.prototype.ValueTypeName="number";bc=class extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}},va=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;$s=class extends mi{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=sa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;wc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};wc.prototype.ValueTypeName="vector";Tc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bm=new Tc,Ec=class{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ec.DEFAULT_MATERIAL_NAME="__DEFAULT";Gl=new Z,Hl=new di,Ki=new Z,ya=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Hl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Hl,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gl,Hl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Hl,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new Z,Kp=new xt,Zp=new xt,Wn=class extends ya{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zs.x,zs.y).multiplyScalar(-e/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-e/zs.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,Zp),t.subVectors(Zp,Kp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mh*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ac=class extends ya{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ao=-90,lo=1,_o=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wn(ao,lo,e,t);i.layers=this.layers,this.add(i);let r=new Wn(ao,lo,e,t);r.layers=this.layers,this.add(r);let o=new Wn(ao,lo,e,t);o.layers=this.layers,this.add(o);let a=new Wn(ao,lo,e,t);a.layers=this.layers,this.add(a);let l=new Wn(ao,lo,e,t);l.layers=this.layers,this.add(l);let c=new Wn(ao,lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cf="\\[\\]\\.:\\/",Gx=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",Hx="[^"+Cf.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Xx=/(WCOD+)?/.source.replace("WCOD",Hx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),$x=new RegExp("^"+Wx+Xx+qx+Yx+"$"),Kx=["material","materials","bones","map"],Kh=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(e){let t=$x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Kh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];OT=new Float32Array(1),Zh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function o0(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qx(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function DS(s,e,t,n,i,r){let o=new Ye(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=e.get(w,y)}return w}function p(v){let w=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new ni(new go(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ar(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(LS.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=mt.getTransfer(y.colorSpace)!==At,(u!==y||d!==y.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ni(new Xs(2,2),new rn({name:"BackgroundMaterial",uniforms:Ar(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=mt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(pu,Af(s)),t.buffers.color.setClear(pu.r,pu.g,pu.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:g,dispose:_}}function NS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(N,O,K,D,$){let G=!1,z=d(N,D,K,O);r!==z&&(r=z,c(r.object)),G=f(N,D,K,$),G&&p(N,D,K,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(N,O,K,D),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function d(N,O,K,D){let $=D.wireframe===!0,G=n[O.id];G===void 0&&(G={},n[O.id]=G);let z=N.isInstancedMesh===!0?N.id:0,se=G[z];se===void 0&&(se={},G[z]=se);let W=se[K.id];W===void 0&&(W={},se[K.id]=W);let L=W[$];return L===void 0&&(L=h(l()),W[$]=L),L}function h(N){let O=[],K=[],D=[];for(let $=0;$<t;$++)O[$]=0,K[$]=0,D[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:K,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,O,K,D){let $=r.attributes,G=O.attributes,z=0,se=K.getAttributes();for(let W in se)if(se[W].location>=0){let j=$[W],be=G[W];if(be===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(be=N.instanceColor)),j===void 0||j.attribute!==be||be&&j.data!==be.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(N,O,K,D){let $={},G=O.attributes,z=0,se=K.getAttributes();for(let W in se)if(se[W].location>=0){let j=G[W];j===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let be={};be.attribute=j,j&&j.data&&(be.data=j.data),$[W]=be,z++}r.attributes=$,r.attributesNum=z,r.index=D}function g(){let N=r.newAttributes;for(let O=0,K=N.length;O<K;O++)N[O]=0}function m(N){_(N,0)}function _(N,O){let K=r.newAttributes,D=r.enabledAttributes,$=r.attributeDivisors;K[N]=1,D[N]===0&&(s.enableVertexAttribArray(N),D[N]=1),$[N]!==O&&(s.vertexAttribDivisor(N,O),$[N]=O)}function v(){let N=r.newAttributes,O=r.enabledAttributes;for(let K=0,D=O.length;K<D;K++)O[K]!==N[K]&&(s.disableVertexAttribArray(K),O[K]=0)}function w(N,O,K,D,$,G,z){z===!0?s.vertexAttribIPointer(N,O,K,$,G):s.vertexAttribPointer(N,O,K,D,$,G)}function y(N,O,K,D){g();let $=D.attributes,G=K.getAttributes(),z=O.defaultAttributeValues;for(let se in G){let W=G[se];if(W.location>=0){let L=$[se];if(L===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(L=N.instanceColor)),L!==void 0){let j=L.normalized,be=L.itemSize,Fe=e.get(L);if(Fe===void 0)continue;let ne=Fe.buffer,_e=Fe.type,we=Fe.bytesPerElement,Ae=_e===s.INT||_e===s.UNSIGNED_INT||L.gpuType===Lc;if(L.isInterleavedBufferAttribute){let ye=L.data,Le=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,yt=L.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)_(W.location+Ie,ye.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Ie=0;Ie<W.locationSize;Ie++)w(W.location+Ie,be/W.locationSize,_e,j,Le*we,(yt+be/W.locationSize*Ie)*we,Ae)}else{if(L.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)_(W.location+ye,L.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let ye=0;ye<W.locationSize;ye++)w(W.location+ye,be/W.locationSize,_e,j,be*we,be/W.locationSize*ye*we,Ae)}}else if(z!==void 0){let j=z[se];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}v()}function b(){I();for(let N in n){let O=n[N];for(let K in O){let D=O[K];for(let $ in D){let G=D[$];for(let z in G)u(G[z].object),delete G[z];delete D[$]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let K in O){let D=O[K];for(let $ in D){let G=D[$];for(let z in G)u(G[z].object),delete G[z];delete D[$]}}delete n[N.id]}function x(N){for(let O in n){let K=n[O];for(let D in K){let $=K[D];if($[N.id]===void 0)continue;let G=$[N.id];for(let z in G)u(G[z].object),delete G[z];delete $[N.id]}}}function M(N){for(let O in n){let K=n[O],D=N.isInstancedMesh===!0?N.id:0,$=K[D];if($!==void 0){for(let G in $){let z=$[G];for(let se in z)u(z[se].object),delete z[se];delete $[G]}delete K[D],Object.keys(K).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function FS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function OS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Wi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gi&&x!==Gi&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:b,samples:S}}function US(s){let e=this,t=null,n=0,i=!1,r=!1,o=new zi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,w=v*4,y=_.clippingState||null;l.value=y,y=u(p,h,w,f);for(let b=0;b!==w;++b)y[b]=t[b];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let w=0,y=f;w!==g;++w,y+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function zm(s,e,t){return new La(s,{minFilter:ys,generateMipmaps:e,type:Hi,colorSpace:ra,depthBuffer:t})}function Da(s,e,t){return new rn({name:s,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:qn,blending:br,depthTest:!1,depthWrite:!1})}function HS(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function WS(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function XS(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kS}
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
	`)}function Vm(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gm(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Rc||f===Pc)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new La(p.height);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Rc||f===Pc,g=f===Tr||f===yo;if(p||g){let m=t.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new gu(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new gu(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Rc?h.mapping=Tr:f===Pc&&(h.mapping=yo),h}function l(h){let f=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function YS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ia("WebGLRenderer: "+n+" extension not supported."),i}}}function $S(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,w=m.count>=65535?da:fa,y=new w(Math.ceil(v/3)*6,1),b=y.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,I=0;M<v;M+=3){let R=x[M+0],N=x[M+1],O=x[M+2];b[I++]=R,b[I++]=N,b[I++]=N,b[I++]=O,b[I++]=O,b[I++]=R}}else{_=m.version;for(let x=0,M=0;x<v;x+=3){let I=x+0,R=x+1,N=x+2;b[M++]=I,b[M++]=R,b[M++]=R,b[M++]=N,b[M++]=N,b[M++]=I}}y.version=_;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function h(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function KS(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ZS(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function JS(s,e,t){let n=new WeakMap,i=new Xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*d),x=new ca(S,y,b,d);x.type=Gi,x.needsUpdate=!0;let M=w*4;for(let R=0;R<d;R++){let N=m[R],O=_[R],K=v[R],D=y*b*4*R;for(let $=0;$<N.count;$++){let G=$*M;f===!0&&(i.fromBufferAttribute(N,$),S[D+G+0]=i.x,S[D+G+1]=i.y,S[D+G+2]=i.z,S[D+G+3]=0),p===!0&&(i.fromBufferAttribute(O,$),S[D+G+4]=i.x,S[D+G+5]=i.y,S[D+G+6]=i.z,S[D+G+7]=0),g===!0&&(i.fromBufferAttribute(K,$),S[D+G+8]=i.x,S[D+G+9]=i.y,S[D+G+10]=i.z,S[D+G+11]=K.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new xt(y,b)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function QS(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function eM(s,e,t,n,i,r){let o=new pi(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new sn;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ni(u,d),f=new Ac(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,w=[],y=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(b,S)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let S=o.width,x=o.height;w.length>0&&a===null&&(a=new pi(S,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(S,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&w.some(I=>I.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new vs(S,x),r===!0&&(c.format=Ss,c.type=Er)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let I=0;I<w.length;I++){let R=w[I];R.setSize&&R.setSize(S,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===ji&&w.length===0)return!1;if(v=S,S!==null){let x=S.width,M=S.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=ji,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=_,m=!0;let x=o,M=a;for(let I=0;I<w.length;I++){let R=w[I];R.enabled!==!1&&(R.render(b,M,x,S),R.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,d.defines={},mt.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");let I=jS[g];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function bo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hm[i];if(r===void 0&&(r=new Float32Array(i),Hm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function xu(s,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function tM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function nM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function iM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function sM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function rM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Ym.set(n),s.uniformMatrix2fv(this.addr,!1,Ym),hn(t,n)}}function oM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;qm.set(n),s.uniformMatrix3fv(this.addr,!1,qm),hn(t,n)}}function aM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Xm.set(n),s.uniformMatrix4fv(this.addr,!1,Xm),hn(t,n)}}function lM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function uM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function hM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function fM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function pM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function mM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function vu(s){return s.version===0&&(s.compareFunction=bf,s.needsUpdate=!0),s}function gM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=vu(h0):r=u0,t.setTexture2D(e||r,i)}function _M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||p0,i)}function xM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vu(f0):r=m0,t.setTextureCube(e||r,i)}function vM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||d0,i)}function yM(s){switch(s){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return oM;case 35676:return aM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return uM;case 35669:case 35673:return hM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return vM}}function SM(s,e){s.uniform1fv(this.addr,e)}function MM(s,e){let t=bo(e,this.size,2);s.uniform2fv(this.addr,t)}function bM(s,e){let t=bo(e,this.size,3);s.uniform3fv(this.addr,t)}function wM(s,e){let t=bo(e,this.size,4);s.uniform4fv(this.addr,t)}function TM(s,e){let t=bo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function EM(s,e){let t=bo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function AM(s,e){let t=bo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function CM(s,e){s.uniform1iv(this.addr,e)}function RM(s,e){s.uniform2iv(this.addr,e)}function PM(s,e){s.uniform3iv(this.addr,e)}function IM(s,e){s.uniform4iv(this.addr,e)}function LM(s,e){s.uniform1uiv(this.addr,e)}function DM(s,e){s.uniform2uiv(this.addr,e)}function NM(s,e){s.uniform3uiv(this.addr,e)}function FM(s,e){s.uniform4uiv(this.addr,e)}function OM(s,e,t){let n=this.cache,i=e.length,r=xu(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=vu(h0):o=u0;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function UM(s,e,t){let n=this.cache,i=e.length,r=xu(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||p0,r[o])}function BM(s,e,t){let n=this.cache,i=e.length,r=xu(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=vu(f0):o=m0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function kM(s,e,t){let n=this.cache,i=e.length,r=xu(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||d0,r[o])}function zM(s){switch(s){case 5126:return SM;case 35664:return MM;case 35665:return bM;case 35666:return wM;case 35674:return TM;case 35675:return EM;case 35676:return AM;case 5124:case 35670:return CM;case 35667:case 35671:return RM;case 35668:case 35672:return PM;case 35669:case 35673:return IM;case 5125:return LM;case 36294:return DM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return kM}}function $m(s,e){s.seq.push(e),s.map[e.id]=e}function VM(s,e,t){let n=s.name,i=n.length;for(Lf.lastIndex=0;;){let r=Lf.exec(n),o=Lf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){$m(t,c===void 0?new Nf(a,s,e):new Ff(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Of(a),$m(t,d)),t=d}}}function Km(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function WM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function XM(s){mt._getMatrix(Zm,mt.workingColorSpace,s);let e=`mat3( ${Zm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case oa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Jm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+WM(s.getShaderSource(e),a)}else return r}function qM(s,e){let t=XM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function $M(s,e){let t=YM[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function KM(){mt.getLuminanceCoefficients(mu);let s=mu.x.toFixed(4),e=mu.y.toFixed(4),t=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function JM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function QM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ia(s){return s!==""}function Qm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Uf(s){return s.replace(jM,e1)}function e1(s,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uf(t)}function e0(s){return s.replace(t1,n1)}function n1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function t0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s1(s){return i1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function o1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function l1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":a1[s.combine]||"ENVMAP_BLENDING_NONE"}function c1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=s1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=o1(t),d=l1(t),h=ZM(t),f=JM(r),p=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?rt.tonemapping_pars_fragment:"",t.toneMapping!==ji?$M("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,qM("linearToOutputTexel",t.outputColorSpace),KM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Uf(o),o=Qm(o,t),o=jm(o,t),a=Uf(a),a=Qm(a,t),a=jm(a,t),o=e0(o),a=e0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,w=_+m+a,y=Km(i,i.VERTEX_SHADER,v),b=Km(i,i.FRAGMENT_SHADER,w);i.attachShader(p,y),i.attachShader(p,b),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(y)||"",K=i.getShaderInfoLog(b)||"",D=N.trim(),$=O.trim(),G=K.trim(),z=!0,se=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,b);else{let W=Jm(i,y,"vertex"),L=Jm(i,b,"fragment");Ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+W+`
`+L)}else D!==""?We("WebGLProgram: Program Info Log:",D):($===""||G==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:$,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(y),i.deleteShader(b),x=new Mo(i,p),M=QM(i,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,GM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}function h1(s){return s===Zs||s===Aa||s===Ca}function f1(s,e,t,n,i,r){let o=new ua,a=new Bf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,R,N,O){let K=R.fog,D=N.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||$,G),se=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=L!==void 0?L.length:0,be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let Fe,ne,_e,we;if(se){let U=ts[se];Fe=U.vertexShader,ne=U.fragmentShader}else{Fe=x.vertexShader,ne=x.fragmentShader;let U=a.getVertexShaderStage(x),de=a.getFragmentShaderStage(x);a.update(x,U,de),_e=U.id,we=de.id}let Ae=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,Ie=!!x.map,Ve=!!x.matcap,Ne=!!z,ke=Ne&&z.isPMREMTexture===!0,ht=!!x.aoMap,ut=!!x.lightMap,ee=!!x.bumpMap&&x.wireframe===!1,Ze=!!x.normalMap,Nt=!!x.displacementMap,ft=!!x.emissiveMap,je=!!x.metalnessMap,Tt=!!x.roughnessMap,Et=x.anisotropy>0,V=x.clearcoat>0,dt=x.diffuseRoughness>0,at=x.dispersion>0,Ge=x.retroreflectivity>0,Se=x.iridescence>0,Xe=x.sheen>0,De=x.transmission>0,ze=Et&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,T=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,he=dt&&!!x.diffuseRoughnessMap,le=Se&&!!x.iridescenceMap,xe=Se&&!!x.iridescenceThicknessMap,ve=Xe&&!!x.sheenColorMap,J=Xe&&!!x.sheenRoughnessMap,oe=!!x.specularMap,ge=!!x.specularColorMap,F=!!x.specularIntensityMap,re=De&&!!x.transmissionMap,ie=De&&!!x.thicknessMap,Te=!!x.gradientMap,pe=!!x.alphaMap,Me=x.alphaTest>0,fe=!!x.alphaHash,A=!!x.extensions,Q=ji;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(Q=s.toneMapping);let X=ke?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ce={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:ne,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:Ve,envMap:Ne,envMapMode:Ne&&z.mapping,envMapPMREM:ke,envMapMaxLod:ke?X.length-1:null,envMapSize:ke?X[0].width:null,aoMap:ht,lightMap:ut,bumpMap:ee,normalMap:Ze,displacementMap:Nt,emissiveMap:ft,normalMapObjectSpace:Ze&&x.normalMapType===Mm,normalMapTangentSpace:Ze&&x.normalMapType===yf,packedNormalMap:Ze&&x.normalMapType===yf&&h1(x.normalMap.format),metalnessMap:je,roughnessMap:Tt,anisotropy:Et,anisotropyMap:ze,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:dt,diffuseRoughnessMap:he,dispersion:at,retroreflection:Ge,iridescence:Se,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:Xe,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:oe,specularColorMap:ge,specularIntensityMap:F,transmission:De,transmissionMap:re,thicknessMap:ie,gradientMap:Te,opaque:x.transparent===!1&&x.blending===vo&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Me,alphaHash:fe,combine:x.combine,mapUv:Ie&&f(x.map.channel),aoMapUv:ht&&f(x.aoMap.channel),lightMapUv:ut&&f(x.lightMap.channel),bumpMapUv:ee&&f(x.bumpMap.channel),normalMapUv:Ze&&f(x.normalMap.channel),displacementMapUv:Nt&&f(x.displacementMap.channel),emissiveMapUv:ft&&f(x.emissiveMap.channel),metalnessMapUv:je&&f(x.metalnessMap.channel),roughnessMapUv:Tt&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:re&&f(x.transmissionMap.channel),thicknessMapUv:ie&&f(x.thicknessMap.channel),alphaMapUv:pe&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ze||Et),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ie||pe),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(U=>U.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qi,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:A&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A&&x.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=h[x.type],I;if(M){let R=ts[M];I=Om.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new c1(s,M,x,i),c.push(I),u.set(M,I)),I}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function d1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function p1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function n0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function i0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,g,m,_){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},s[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=m,v.group=_),e++,v}function l(h,f,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let w=a(h,f,p,g,m,_);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):t.push(w)}function c(h,f,p,g,m,_){let v=a(h,f,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||p1),n.length>1&&n.sort(f||n0),i.length>1&&i.sort(f||n0)}function d(){for(let h=e,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function m1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new i0,s.set(n,[o])):i>=r.length?(o=new i0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function g1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Ye};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[e.id]=t,t}}}function _1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function v1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function y1(s){let e=new g1,t=_1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let i=new Z,r=new zt,o=new zt;function a(c){let u=0,d=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,g=0,m=0,_=0,v=0,w=0,y=0,b=0,S=0,x=0,M=0,I=0,R=0;c.sort(v1);for(let O=0,K=c.length;O<K;O++){let D=c[O],$=D.color,G=D.intensity,z=D.distance,se=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zs?se=D.shadow.map.texture:se=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=$.r*G,d+=$.g*G,h+=$.b*G;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],G);R++}else if(D.isSunLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,j=t.get(D);j.shadowIntensity=L.intensity,j.shadowBias=L.bias,j.shadowNormalBias=L.normalBias,j.shadowRadius=L.radius,j.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=se;let be=L.getViewportCount();for(let Fe=0;Fe<be;Fe++)n.sunShadowMatrix[g+Fe]=L.getMatrix(Fe),n.sunShadowCascade[g+Fe]=L._cascadeData[Fe];g+=be,p++}n.sun[f]=W,f++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,j=t.get(D);j.shadowIntensity=L.intensity,j.shadowBias=L.bias,j.shadowNormalBias=L.normalBias,j.shadowRadius=L.radius,j.shadowMapSize=L.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=W,m++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy($).multiplyScalar(G),W.distance=z,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[v]=W;let L=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,L.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=L.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=L.intensity,j.shadowBias=L.bias,j.shadowNormalBias=L.normalBias,j.shadowRadius=L.radius,j.shadowMapSize=L.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=se,x++}v++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy($).multiplyScalar(G),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=W,w++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let L=D.shadow,j=t.get(D);j.shadowIntensity=L.intensity,j.shadowBias=L.bias,j.shadowNormalBias=L.normalBias,j.shadowRadius=L.radius,j.shadowMapSize=L.mapSize,j.shadowCameraNear=L.camera.near,j.shadowCameraFar=L.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=se,n.pointShadowMatrix[_]=D.shadow.matrix,S++}n.point[_]=W,_++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(G),W.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[y]=W,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==_||N.spotLength!==v||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==S||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=_,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=_,N.spotLength=v,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=S,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=R,n.version=x1++)}function l(c,u){let d=0,h=0,f=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),h++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function s0(s){let e=new y1(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function S1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new s0(s),e.set(i,[a])):r>=o.length?(a=new s0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function E1(s,e,t){let n=new Mr,i=new xt,r=new xt,o=new Xt,a=new mc,l=new gc,c={},u=t.maxTextureSize,d={[Ks]:qn,[qn]:Ks,[Qi]:Qi},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:M1,fragmentShader:b1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ni(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let _=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===jp&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),O=s.state;O.setBlending(br),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let K=_!==this.type;K&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach($=>$.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,$=S.length;D<$;D++){let G=S[D],z=G.shadow;if(z===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let se=z.getFrameExtents();i.multiply(se),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/se.x),i.x=r.x*se.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/se.y),i.y=r.y*se.y,z.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||K===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===xo){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pi(i.x,i.y,{format:Zs,type:Hi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new vs(i.x,i.y,Gi),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=gs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n}else G.isPointLight?(z.map=new La(i.x),z.map.depthTexture=new _a(i.x,Vi)):(z.map=new pi(i.x,i.y),z.map.depthTexture=new vs(i.x,i.y,Vi)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=gs,this.type===Sa?(z.map.depthTexture.compareFunction=W?Mf:Sf,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,M);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let be=0;be<L;be++){let Fe=z.getCamera(be);if(G.isPointLight){let ne=z.camera,_e=z.matrix,we=G.distance||ne.far;we!==ne.far&&(ne.far=we,ne.updateProjectionMatrix()),Pa.setFromMatrixPosition(G.matrixWorld),ne.position.copy(Pa),Df.copy(ne.position),Df.add(w1[be]),ne.up.copy(T1[be]),ne.lookAt(Df),ne.updateMatrixWorld(),_e.makeTranslation(-Pa.x,-Pa.y,-Pa.z),r0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),z._frustum.setFromProjectionMatrix(r0,ne.coordinateSystem,ne.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,be),s.clear();else{be===0&&(s.setRenderTarget(z.map),s.clear());let ne=z.getViewport(be);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),O.viewport(o)}n=z.getFrustum(be),y(x,M,Fe,G,j,this.type)}z.isPointLightShadow!==!0&&this.type===xo&&v(z,M),z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,N)};function v(S,x){let M=e.update(g);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new pi(i.x,i.y,{format:Zs,type:Hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,h,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,f,g,null)}function w(S,x,M,I){let R=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,K=x.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let $=D[K];$===void 0&&($=R.clone(),D[K]=$,x.addEventListener("dispose",b)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,I===xo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=M}return R}function y(S,x,M,I,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===xo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=e.update(S),$=S.material;if(Array.isArray($)){let G=D.groups;for(let z=0,se=G.length;z<se;z++){let W=G[z],L=$[W.materialIndex];if(L&&L.visible){let j=w(S,L,I,N);S.onBeforeShadow(s,S,x,M,D,j,W),s.renderBufferDirect(M,null,D,j,S,W),S.onAfterShadow(s,S,x,M,D,j,W)}}}else if($.visible){let G=w(S,$,I,N);S.onBeforeShadow(s,S,x,M,D,G,null),s.renderBufferDirect(M,null,D,G,S,null),S.onAfterShadow(s,S,x,M,D,G,null)}}let K=S.children;for(let D=0,$=K.length;D<$;D++)y(K[D],x,M,I,R,N)}function b(S){S.target.removeEventListener("dispose",b);for(let M in c){let I=c[M],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function A1(s,e){function t(){let F=!1,re=new Xt,ie=null,Te=new Xt(0,0,0,0);return{setMask:function(pe){ie!==pe&&!F&&(s.colorMask(pe,pe,pe,pe),ie=pe)},setLocked:function(pe){F=pe},setClear:function(pe,Me,fe,A,Q){Q===!0&&(pe*=A,Me*=A,fe*=A),re.set(pe,Me,fe,A),Te.equals(re)===!1&&(s.clearColor(pe,Me,fe,A),Te.copy(re))},reset:function(){F=!1,ie=null,Te.set(-1,0,0,0)}}}function n(){let F=!1,re=!1,ie=null,Te=null,pe=null;return{setReversed:function(Me){if(re!==Me){let fe=e.get("EXT_clip_control");Me?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),re=Me;let A=pe;pe=null,this.setClear(A)}},getReversed:function(){return re},setTest:function(Me){Me?ye(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Me){ie!==Me&&!F&&(s.depthMask(Me),ie=Me)},setFunc:function(Me){if(re&&(Me=Dm[Me]),Te!==Me){switch(Me){case ql:s.depthFunc(s.NEVER);break;case Yl:s.depthFunc(s.ALWAYS);break;case $l:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case Kl:s.depthFunc(s.EQUAL);break;case Zl:s.depthFunc(s.GEQUAL);break;case Jl:s.depthFunc(s.GREATER);break;case Ql:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Me}},setLocked:function(Me){F=Me},setClear:function(Me){pe!==Me&&(pe=Me,re&&(Me=1-Me),s.clearDepth(Me))},reset:function(){F=!1,ie=null,Te=null,pe=null,re=!1}}}function i(){let F=!1,re=null,ie=null,Te=null,pe=null,Me=null,fe=null,A=null,Q=null;return{setTest:function(X){F||(X?ye(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(X){re!==X&&!F&&(s.stencilMask(X),re=X)},setFunc:function(X,ce,U){(ie!==X||Te!==ce||pe!==U)&&(s.stencilFunc(X,ce,U),ie=X,Te=ce,pe=U)},setOp:function(X,ce,U){(Me!==X||fe!==ce||A!==U)&&(s.stencilOp(X,ce,U),Me=X,fe=ce,A=U)},setLocked:function(X){F=X},setClear:function(X){Q!==X&&(s.clearStencil(X),Q=X)},reset:function(){F=!1,re=null,ie=null,Te=null,pe=null,Me=null,fe=null,A=null,Q=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,w=null,y=null,b=null,S=null,x=null,M=new Ye(0,0,0),I=0,R=!1,N=null,O=null,K=null,D=null,$=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,se=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=se>=2);let L=null,j={},be=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),ne=new Xt().fromArray(be),_e=new Xt().fromArray(Fe);function we(F,re,ie,Te){let pe=new Uint8Array(4),Me=s.createTexture();s.bindTexture(F,Me),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fe=0;fe<ie;fe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(re+fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return Me}let Ae={};Ae[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(s.DEPTH_TEST),o.setFunc(uo),ee(!1),Ze(Jh),ye(s.CULL_FACE),ht(br);function ye(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Le(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function yt(F,re){return h[F]!==re?(s.bindFramebuffer(F,re),h[F]=re,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=re),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=re),!0):!1}function Ie(F,re){let ie=p,Te=!1;if(F){ie=f.get(re),ie===void 0&&(ie=[],f.set(re,ie));let pe=F.textures;if(ie.length!==pe.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,fe=pe.length;Me<fe;Me++)ie[Me]=s.COLOR_ATTACHMENT0+Me;ie.length=pe.length,Te=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ie)}function Ve(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Ne={[wr]:s.FUNC_ADD,[tm]:s.FUNC_SUBTRACT,[nm]:s.FUNC_REVERSE_SUBTRACT};Ne[im]=s.MIN,Ne[sm]=s.MAX;let ke={[rm]:s.ZERO,[om]:s.ONE,[am]:s.SRC_COLOR,[tf]:s.SRC_ALPHA,[dm]:s.SRC_ALPHA_SATURATE,[hm]:s.DST_COLOR,[cm]:s.DST_ALPHA,[lm]:s.ONE_MINUS_SRC_COLOR,[nf]:s.ONE_MINUS_SRC_ALPHA,[fm]:s.ONE_MINUS_DST_COLOR,[um]:s.ONE_MINUS_DST_ALPHA,[pm]:s.CONSTANT_COLOR,[mm]:s.ONE_MINUS_CONSTANT_COLOR,[gm]:s.CONSTANT_ALPHA,[_m]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(F,re,ie,Te,pe,Me,fe,A,Q,X){if(F===br){m===!0&&(Le(s.BLEND),m=!1);return}if(m===!1&&(ye(s.BLEND),m=!0),F!==em){if(F!==_||X!==R){if((v!==wr||b!==wr)&&(s.blendEquation(s.FUNC_ADD),v=wr,b=wr),X)switch(F){case vo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qh:s.blendFunc(s.ONE,s.ONE);break;case jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ef:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case vo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ef:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}w=null,y=null,S=null,x=null,M.set(0,0,0),I=0,_=F,R=X}return}pe=pe||re,Me=Me||ie,fe=fe||Te,(re!==v||pe!==b)&&(s.blendEquationSeparate(Ne[re],Ne[pe]),v=re,b=pe),(ie!==w||Te!==y||Me!==S||fe!==x)&&(s.blendFuncSeparate(ke[ie],ke[Te],ke[Me],ke[fe]),w=ie,y=Te,S=Me,x=fe),(A.equals(M)===!1||Q!==I)&&(s.blendColor(A.r,A.g,A.b,Q),M.copy(A),I=Q),_=F,R=!1}function ut(F,re){F.side===Qi?Le(s.CULL_FACE):ye(s.CULL_FACE);let ie=F.side===qn;re&&(ie=!ie),ee(ie),F.blending===vo&&F.transparent===!1?ht(br):ht(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Te=F.stencilWrite;a.setTest(Te),Te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ft(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(F){N!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),N=F)}function Ze(F){F!==Jp?(ye(s.CULL_FACE),F!==O&&(F===Jh?s.cullFace(s.BACK):F===Qp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),O=F}function Nt(F){F!==K&&(z&&s.lineWidth(F),K=F)}function ft(F,re,ie){F?(ye(s.POLYGON_OFFSET_FILL),(D!==re||$!==ie)&&(D=re,$=ie,o.getReversed()&&(re=-re,ie=-ie),s.polygonOffset(re,ie))):Le(s.POLYGON_OFFSET_FILL)}function je(F){F?ye(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function Tt(F){F===void 0&&(F=s.TEXTURE0+G-1),L!==F&&(s.activeTexture(F),L=F)}function Et(F,re,ie){ie===void 0&&(L===null?ie=s.TEXTURE0+G-1:ie=L);let Te=j[ie];Te===void 0&&(Te={type:void 0,texture:void 0},j[ie]=Te),(Te.type!==F||Te.texture!==re)&&(L!==ie&&(s.activeTexture(ie),L=ie),s.bindTexture(F,re||Ae[F]),Te.type=F,Te.texture=re)}function V(){let F=j[L];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function dt(){try{s.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function at(){try{s.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Ge(){try{s.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Se(){try{s.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Xe(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function ze(){try{s.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function P(){try{s.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function T(){try{s.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Y(){try{s.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function he(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function le(F,re){d[F]!==re&&(s.pixelStorei(F,re),d[F]=re)}function xe(F){ne.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function ve(F){_e.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),_e.copy(F))}function J(F,re){let ie=c.get(re);ie===void 0&&(ie=new WeakMap,c.set(re,ie));let Te=ie.get(F);Te===void 0&&(Te=s.getUniformBlockIndex(re,F.name),s.uniformBlockBinding(re,Te,Te),ie.set(F,Te))}function oe(F,re,ie){let pe=c.get(re).get(F);l[pe]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,ie),l[pe]=ie)}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},L=null,j={},h={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,w=null,y=null,b=null,S=null,x=null,M=new Ye(0,0,0),I=0,R=!1,N=null,O=null,K=null,D=null,$=null,ne.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:Le,bindFramebuffer:yt,drawBuffers:Ie,useProgram:Ve,setBlending:ht,setMaterial:ut,setFlipSided:ee,setCullFace:Ze,setLineWidth:Nt,setPolygonOffset:ft,setScissorTest:je,activeTexture:Tt,bindTexture:Et,unbindTexture:V,compressedTexImage2D:dt,compressedTexImage3D:at,texImage2D:T,texImage3D:Y,pixelStorei:le,getParameter:he,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:ze,texStorage3D:P,texSubImage2D:Ge,texSubImage3D:Se,compressedTexSubImage2D:Xe,compressedTexSubImage3D:De,scissor:xe,viewport:ve,reset:ge}}function C1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,g=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return m?new OffscreenCanvas(P,T):la("canvas")}function v(P,T,Y){let he=1,le=ze(P);if((le.width>Y||le.height>Y)&&(he=Y/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xe=Math.floor(he*le.width),ve=Math.floor(he*le.height);h===void 0&&(h=_(xe,ve));let J=T?_(xe,ve):h;return J.width=xe,J.height=ve,J.getContext("2d").drawImage(P,0,0,xe,ve),We("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+ve+")."),J}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function w(P){return P.generateMipmaps}function y(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,Y,he,le,xe=!1){if(P!==null){if(s[P]!==void 0)return s[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(Y===s.FLOAT&&(J=s.R32F),Y===s.HALF_FLOAT&&(J=s.R16F),Y===s.UNSIGNED_BYTE&&(J=s.R8),Y===s.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),Y===s.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(J=s.R8UI),Y===s.UNSIGNED_SHORT&&(J=s.R16UI),Y===s.UNSIGNED_INT&&(J=s.R32UI),Y===s.BYTE&&(J=s.R8I),Y===s.SHORT&&(J=s.R16I),Y===s.INT&&(J=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(J=s.RG32F),Y===s.HALF_FLOAT&&(J=s.RG16F),Y===s.UNSIGNED_BYTE&&(J=s.RG8),Y===s.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),Y===s.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(J=s.RG8UI),Y===s.UNSIGNED_SHORT&&(J=s.RG16UI),Y===s.UNSIGNED_INT&&(J=s.RG32UI),Y===s.BYTE&&(J=s.RG8I),Y===s.SHORT&&(J=s.RG16I),Y===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(J=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(J=s.RGB16UI),Y===s.UNSIGNED_INT&&(J=s.RGB32UI),Y===s.BYTE&&(J=s.RGB8I),Y===s.SHORT&&(J=s.RGB16I),Y===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),Y===s.UNSIGNED_INT&&(J=s.RGBA32UI),Y===s.BYTE&&(J=s.RGBA8I),Y===s.SHORT&&(J=s.RGBA16I),Y===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(Y===s.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),Y===s.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let oe=xe?oa:mt.getTransfer(le);Y===s.FLOAT&&(J=s.RGBA32F),Y===s.HALF_FLOAT&&(J=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(J=oe===At?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),Y===s.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,T){let Y;return P?T===null||T===Vi||T===Er?Y=s.DEPTH24_STENCIL8:T===Gi?Y=s.DEPTH32F_STENCIL8:T===So&&(Y=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===Er?Y=s.DEPTH_COMPONENT24:T===Gi?Y=s.DEPTH_COMPONENT32F:T===So&&(Y=s.DEPTH_COMPONENT16),Y}function M(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),g.register(P,T,T)}function R(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function N(P){K(P.target)}function O(P){D(P.target)}function K(P){P.removeEventListener("dispose",N),R(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",O),R(P),se(P)}function $(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):K(T))}p.clear(),d.clear()}function G(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,he=f.get(Y);if(he){let le=he[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&z(P),Object.keys(he).length===0&&f.delete(Y)}n.remove(P)}function z(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let Y=P.source,he=f.get(Y);delete he[T.__cacheKey],o.memory.textures--}function se(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&K(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let xe=0;xe<T.__webglFramebuffer[le].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[le][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)s.deleteFramebuffer(T.__webglFramebuffer[le]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=P.textures;for(let le=0,xe=he.length;le<xe;le++){let ve=n.get(he[le]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(he[le])}n.remove(P)}let W=0;function L(){W=0}function j(){return W}function be(P){W=P}function Fe(){let P=W;return P>=i.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,P}function ne(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function _e(P,T){let Y=n.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let he=P.image;if(he===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function we(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ut(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function Ae(P,T){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ut(Y,P,T);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function ye(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ee(Y,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}let Le={[jl]:s.REPEAT,[Zi]:s.CLAMP_TO_EDGE,[ec]:s.MIRRORED_REPEAT},yt={[_n]:s.NEAREST,[ym]:s.NEAREST_MIPMAP_NEAREST,[Ma]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Ic]:s.LINEAR_MIPMAP_NEAREST,[ys]:s.LINEAR_MIPMAP_LINEAR},Ie={[wm]:s.NEVER,[bf]:s.ALWAYS,[Tm]:s.LESS,[Sf]:s.LEQUAL,[Em]:s.EQUAL,[Mf]:s.GEQUAL,[Am]:s.GREATER,[Cm]:s.NOTEQUAL};function Ve(P,T){if(T.type===Gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===Ic||T.magFilter===Ma||T.magFilter===ys||T.minFilter===xn||T.minFilter===Ic||T.minFilter===Ma||T.minFilter===ys)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Le[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Le[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Le[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,yt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Ma&&T.minFilter!==ys||T.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",N),I(T));let he=T.source,le=f.get(he);le===void 0&&(le={},f.set(he,le));let xe=ne(T);if(xe!==P.__cacheKey){le[xe]===void 0&&(le[xe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[xe].usedTimes++;let ve=le[P.__cacheKey];ve!==void 0&&(le[P.__cacheKey].usedTimes--,ve.usedTimes===0&&z(T)),P.__cacheKey=xe,P.__webglTexture=le[xe].texture}return Y}function ke(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function ht(P,T,Y,he){let xe=P.updateRanges;if(xe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Y,he,T.data);else{xe.sort((F,re)=>F.start-re.start);let ve=0;for(let F=1;F<xe.length;F++){let re=xe[ve],ie=xe[F],Te=re.start+re.count,pe=ke(ie.start,T.width,4),Me=ke(re.start,T.width,4);ie.start<=Te+1&&pe===Me&&ke(ie.start+ie.count-1,T.width,4)===pe?re.count=Math.max(re.count,ie.start+ie.count-re.start):(++ve,xe[ve]=ie)}xe.length=ve+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),ge=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let F=0,re=xe.length;F<re;F++){let ie=xe[F],Te=Math.floor(ie.start/4),pe=Math.ceil(ie.count/4),Me=Te%T.width,fe=Math.floor(Te/T.width),A=pe,Q=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(s.TEXTURE_2D,0,Me,fe,A,Q,Y,he,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function ut(P,T,Y){let he=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=s.TEXTURE_3D);let le=Ne(P,T),xe=T.source;t.bindTexture(he,P.__webglTexture,s.TEXTURE0+Y);let ve=n.get(xe);if(xe.version!==ve.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Q=mt.getPrimaries(mt.workingColorSpace),X=T.colorSpace===Ms?null:mt.getPrimaries(T.colorSpace),ce=T.colorSpace===Ms||Q===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=v(T.image,!1,i.maxTextureSize);oe=De(T,oe);let ge=r.convert(T.format,T.colorSpace),F=r.convert(T.type),re=S(T.internalFormat,ge,F,T.normalized,T.colorSpace,T.isVideoTexture);Ve(he,T);let ie,Te=T.mipmaps,pe=T.isVideoTexture!==!0,Me=ve.__version===void 0||le===!0,fe=xe.dataReady,A=M(T,oe);if(T.isDepthTexture)re=x(T.format===Ss,T.type),Me&&(pe?t.texStorage2D(s.TEXTURE_2D,1,re,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,re,oe.width,oe.height,0,ge,F,null));else if(T.isDataTexture)if(Te.length>0){pe&&Me&&t.texStorage2D(s.TEXTURE_2D,A,re,Te[0].width,Te[0].height);for(let Q=0,X=Te.length;Q<X;Q++)ie=Te[Q],pe?fe&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ie.width,ie.height,ge,F,ie.data):t.texImage2D(s.TEXTURE_2D,Q,re,ie.width,ie.height,0,ge,F,ie.data);T.generateMipmaps=!1}else pe?(Me&&t.texStorage2D(s.TEXTURE_2D,A,re,oe.width,oe.height),fe&&ht(T,oe,ge,F)):t.texImage2D(s.TEXTURE_2D,0,re,oe.width,oe.height,0,ge,F,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,A,re,Te[0].width,Te[0].height,oe.depth);for(let Q=0,X=Te.length;Q<X;Q++)if(ie=Te[Q],T.format!==Wi)if(ge!==null)if(pe){if(fe)if(T.layerUpdates.size>0){let ce=Pf(ie.width,ie.height,T.format,T.type);for(let U of T.layerUpdates){let de=ie.data.subarray(U*ce/ie.data.BYTES_PER_ELEMENT,(U+1)*ce/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,U,ie.width,ie.height,1,ge,de)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ie.width,ie.height,oe.depth,ge,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,re,ie.width,ie.height,oe.depth,0,ie.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ie.width,ie.height,oe.depth,ge,F,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,re,ie.width,ie.height,oe.depth,0,ge,F,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&Me&&t.texStorage2D(s.TEXTURE_2D,A,re,Te[0].width,Te[0].height);for(let Q=0,X=Te.length;Q<X;Q++)ie=Te[Q],T.format!==Wi?ge!==null?pe?fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ie.width,ie.height,ge,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,re,ie.width,ie.height,0,ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?fe&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ie.width,ie.height,ge,F,ie.data):t.texImage2D(s.TEXTURE_2D,Q,re,ie.width,ie.height,0,ge,F,ie.data)}else if(T.isDataArrayTexture)if(pe){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,A,re,oe.width,oe.height,oe.depth),fe)if(T.layerUpdates.size>0){let Q=Pf(oe.width,oe.height,T.format,T.type);for(let X of T.layerUpdates){let ce=oe.data.subarray(X*Q/oe.data.BYTES_PER_ELEMENT,(X+1)*Q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,X,oe.width,oe.height,1,ge,F,ce)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ge,F,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,re,oe.width,oe.height,oe.depth,0,ge,F,oe.data);else if(T.isData3DTexture)pe?(Me&&t.texStorage3D(s.TEXTURE_3D,A,re,oe.width,oe.height,oe.depth),fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ge,F,oe.data)):t.texImage3D(s.TEXTURE_3D,0,re,oe.width,oe.height,oe.depth,0,ge,F,oe.data);else if(T.isFramebufferTexture){if(Me)if(pe)t.texStorage2D(s.TEXTURE_2D,A,re,oe.width,oe.height);else{let Q=oe.width,X=oe.height;for(let ce=0;ce<A;ce++)t.texImage2D(s.TEXTURE_2D,ce,re,Q,X,0,ge,F,null),Q>>=1,X>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let Q=s.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),oe.parentNode!==Q){Q.appendChild(oe),d.add(T),Q.onpaint=X=>{let ce=X.changedElements;for(let U of d)ce.includes(U.image)&&(U.needsUpdate=!0)},Q.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,oe);else{let ce=s.RGBA,U=s.RGBA,de=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ce,U,de,oe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Te.length>0){if(pe&&Me){let Q=ze(Te[0]);t.texStorage2D(s.TEXTURE_2D,A,re,Q.width,Q.height)}for(let Q=0,X=Te.length;Q<X;Q++)ie=Te[Q],pe?fe&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ge,F,ie):t.texImage2D(s.TEXTURE_2D,Q,re,ge,F,ie);T.generateMipmaps=!1}else if(pe){if(Me){let Q=ze(oe);t.texStorage2D(s.TEXTURE_2D,A,re,Q.width,Q.height)}fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,F,oe)}else t.texImage2D(s.TEXTURE_2D,0,re,ge,F,oe);w(T)&&T.mipmapsAutoUpdate===!0&&y(he),ve.__version=xe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ee(P,T,Y){if(T.image.length!==6)return;let he=Ne(P,T),le=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+Y);let xe=n.get(le);if(le.version!==xe.__version||he===!0){t.activeTexture(s.TEXTURE0+Y);let ve=mt.getPrimaries(mt.workingColorSpace),J=T.colorSpace===Ms?null:mt.getPrimaries(T.colorSpace),oe=T.colorSpace===Ms||ve===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,re=[];for(let U=0;U<6;U++)!ge&&!F?re[U]=v(T.image[U],!0,i.maxCubemapSize):re[U]=F?T.image[U].image:T.image[U],re[U]=De(T,re[U]);let ie=re[0],Te=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),Me=S(T.internalFormat,Te,pe,T.normalized,T.colorSpace),fe=T.isVideoTexture!==!0,A=xe.__version===void 0||he===!0,Q=le.dataReady,X=M(T,ie);Ve(s.TEXTURE_CUBE_MAP,T);let ce;if(T.isDepthTexture){if(Me=x(T.format===Ss,T.type),A)if(fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let U=0;U<6;U++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Me,ie.width,ie.height,0,Te,pe,null)}else if(ge){fe&&A&&t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Me,ie.width,ie.height);for(let U=0;U<6;U++){ce=re[U].mipmaps;for(let de=0;de<ce.length;de++){let Ce=ce[de];T.format!==Wi?Te!==null?fe?Q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de,0,0,Ce.width,Ce.height,Te,Ce.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de,Me,Ce.width,Ce.height,0,Ce.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de,0,0,Ce.width,Ce.height,Te,pe,Ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de,Me,Ce.width,Ce.height,0,Te,pe,Ce.data)}}}else{if(ce=T.mipmaps,fe&&A){ce.length>0&&X++;let U=ze(re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,X,Me,U.width,U.height)}for(let U=0;U<6;U++)if(F){fe?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,re[U].width,re[U].height,Te,pe,re[U].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Me,re[U].width,re[U].height,0,Te,pe,re[U].data);for(let de=0;de<ce.length;de++){let Pe=ce[de].image[U].image;fe?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de+1,0,0,Pe.width,Pe.height,Te,pe,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de+1,Me,Pe.width,Pe.height,0,Te,pe,Pe.data)}}else{fe?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Te,pe,re[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Me,Te,pe,re[U]);for(let de=0;de<ce.length;de++){let Ce=ce[de];fe?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de+1,0,0,Te,pe,Ce.image[U]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+U,de+1,Me,Te,pe,Ce.image[U])}}}w(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),xe.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ze(P,T,Y,he,le,xe){let ve=r.convert(Y.format,Y.colorSpace),J=r.convert(Y.type),oe=S(Y.internalFormat,ve,J,Y.normalized,Y.colorSpace),ge=n.get(T),F=n.get(Y);if(F.__renderTarget=T,!ge.__hasExternalTextures){let re=Math.max(1,T.width>>xe),ie=Math.max(1,T.height>>xe);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,oe,re,ie,T.depth,0,ve,J,null):t.texImage2D(le,xe,oe,re,ie,0,ve,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Se(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,le,F.__webglTexture,0,Ge(T)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,le,F.__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(P,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let he=T.depthTexture,le=he&&he.isDepthTexture?he.type:null,xe=x(T.stencilBuffer,le),ve=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Se(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),xe,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),xe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,xe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,P)}else{let he=T.textures;for(let le=0;le<he.length;le++){let xe=he[le],ve=r.convert(xe.format,xe.colorSpace),J=r.convert(xe.type),oe=S(xe.internalFormat,ve,J,xe.normalized,xe.colorSpace);Se(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(T),oe,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(T),oe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,oe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(P,T,Y){let he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let xe=he?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),he?ye(T.depthTexture,0):_e(T.depthTexture,0);let ve=le.__webglTexture,J=Ge(T),oe=he?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,ge=T.depthTexture.format===Ss?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===gs)Se(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,oe,ve,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ge,oe,ve,0);else if(T.depthTexture.format===Ss)Se(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,oe,ve,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ge,oe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=he}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let he=0;he<6;he++)ft(T.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?ft(T.__webglFramebuffer[0],P,0):ft(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=s.createRenderbuffer(),Nt(T.__webglDepthbuffer[he],P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,xe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Nt(T.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(P,T,Y){let he=n.get(P);T!==void 0&&Ze(he.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&je(P)}function Et(P){let T=P.texture,Y=n.get(P),he=n.get(T);P.addEventListener("dispose",O),I(P);let le=P.textures,xe=P.isWebGLCubeRenderTarget===!0,ve=le.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=T.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let oe=0;oe<T.mipmaps.length;oe++)Y.__webglFramebuffer[J][oe]=s.createFramebuffer()}else Y.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)Y.__webglFramebuffer[J]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(ve)for(let J=0,oe=le.length;J<oe;J++){let ge=n.get(le[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<le.length;J++){let oe=le[J];Y.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);let ge=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),re=S(oe.internalFormat,ge,F,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ie=Ge(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,re,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ze(Y.__webglFramebuffer[J][oe],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,oe);else Ze(Y.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,oe=le.length;J<oe;J++){let ge=le[J],F=n.get(ge),re=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Ve(re,ge),Ze(Y.__webglFramebuffer,P,ge,s.COLOR_ATTACHMENT0+J,re,0),w(ge)&&y(re)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,he.__webglTexture),Ve(J,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)Ze(Y.__webglFramebuffer[oe],P,T,s.COLOR_ATTACHMENT0,J,oe);else Ze(Y.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,J,0);w(T)?y(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&je(P)}function V(P){let T=P.textures;for(let Y=0,he=T.length;Y<he;Y++){let le=T[Y];if(w(le)&&le.mipmapsAutoUpdate===!0){let xe=b(P),ve=n.get(le).__webglTexture;t.bindTexture(xe,ve),y(xe),t.unbindTexture()}}}let dt=[];function at(P){if(P.samples>0){if(Se(P)===!1){let T=P.textures,Y=P.width,he=P.height,le=s.COLOR_BUFFER_BIT,xe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(P),J=T.length>1;if(J)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let F=n.get(T[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,Y,he,0,0,Y,he,le,s.NEAREST),l===!0&&(dt.length=0,dt.push(s.COLOR_ATTACHMENT0+ge),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&dt.push(xe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let F=n.get(T[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ge(P){return Math.min(i.maxSamples,P.samples)}function Se(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xe(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function De(P,T){let Y=P.colorSpace,he=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ra&&Y!==Ms&&(mt.getTransfer(Y)===At?(he!==Wi||le!==gi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Y)),T}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=L,this.getTextureUnits=j,this.setTextureUnits=be,this.setTexture2D=_e,this.setTexture2DArray=we,this.setTexture3D=Ae,this.setTextureCube=ye,this.rebindTextures=Tt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Se,this.dispose=$}function R1(s,e){function t(n,i=Ms){let r,o=mt.getTransfer(i);if(n===gi)return s.UNSIGNED_BYTE;if(n===Dc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return s.BYTE;if(n===pf)return s.SHORT;if(n===So)return s.UNSIGNED_SHORT;if(n===Lc)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===Gi)return s.FLOAT;if(n===Hi)return s.HALF_FLOAT;if(n===_f)return s.ALPHA;if(n===xf)return s.RGB;if(n===Wi)return s.RGBA;if(n===gs)return s.DEPTH_COMPONENT;if(n===Ss)return s.DEPTH_STENCIL;if(n===vf)return s.RED;if(n===Fc)return s.RED_INTEGER;if(n===Zs)return s.RG;if(n===Oc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Ea)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Aa||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Hc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Kc||n===Zc||n===Jc||n===Qc||n===jc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===au)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lu)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===fu||n===Ca||n===du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function D1(s,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Af(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,w,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,y)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,w):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===qn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===qn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,w){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=w*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function N1(s,e,t,n){let i={},r={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,w){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(v,b);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let w=s.createBuffer(),y=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(v){let w=i[v.id],y=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)u(M[I],S,I,b);else u(M,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,w,y,b){if(h(v,w,y,b)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let R=x[I],N=g(R,!0);d(R,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function h(v,w,y,b){let S=v.value,x=w+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],I=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(I=!0);return I}return f(S,b,x)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let b=w[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,b=16;for(let x=0,M=w.length;x<M;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=I.length;R<N;R++){let O=I[R],K=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(w[x])||Array.isArray(O.value),$=y;for(let z=0,se=K.length;z<se;z++){let W=K[z],L=g(W,D),j=y%b,be=j%L.boundary,Fe=j+be;y+=be,Fe!==0&&b-Fe<L.storage&&(y+=b-Fe),z===0&&($=y),y+=L.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((y-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function g(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function _(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:_}}function O1(){return es===null&&(es=new ac(F1,16,16,Zs,Hi),es.name="DFG_LUT",es.minFilter=xn,es.magFilter=xn,es.wrapS=Zi,es.wrapT=Zi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var jx,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,uv,hv,fv,dv,pv,mv,gv,_v,xv,vv,yv,Sv,Mv,bv,wv,Tv,Ev,Av,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Fv,Ov,Uv,Bv,kv,zv,Vv,Gv,Hv,Wv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,jv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,_y,xy,vy,yy,Sy,My,by,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Oy,Uy,By,ky,zy,Vy,Gy,Hy,Wy,Xy,qy,Yy,$y,Ky,Zy,Jy,Qy,jy,eS,tS,nS,iS,sS,rS,oS,aS,lS,cS,uS,hS,fS,dS,pS,mS,gS,_S,xS,vS,yS,SS,MS,bS,wS,TS,ES,AS,CS,RS,PS,IS,rt,Re,ts,pu,LS,a0,La,km,BS,kS,l0,c0,zS,VS,GS,gu,jS,u0,h0,f0,d0,p0,m0,Hm,Wm,Xm,qm,Ym,Nf,Ff,Of,Lf,Mo,GM,HM,Zm,YM,mu,jM,t1,i1,r1,a1,u1,Bf,kf,x1,M1,b1,w1,T1,r0,Pa,Df,P1,I1,zf,Vf,L1,g0,F1,es,_u,Na=Hn(()=>{If();If();jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sy=`#ifdef USE_NORMALMAP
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,by=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform float backgroundBlurriness;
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
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sS=`#include <common>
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
}`,rS=`#if DEPTH_PACKING == 3200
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
}`,oS=`#define DISTANCE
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
}`,aS=`#define DISTANCE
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
}`,lS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uS=`uniform float scale;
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
}`,hS=`uniform vec3 diffuse;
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
}`,fS=`#include <common>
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#define LAMBERT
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
}`,mS=`#define LAMBERT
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
}`,gS=`#define MATCAP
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
}`,_S=`#define MATCAP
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
}`,xS=`#define NORMAL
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
}`,vS=`#define NORMAL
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
}`,yS=`#define PHONG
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
}`,SS=`#define PHONG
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
}`,MS=`#define STANDARD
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
}`,bS=`#define STANDARD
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
}`,wS=`#define TOON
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
}`,TS=`#define TOON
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
}`,ES=`uniform float size;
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
}`,AS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,RS=`uniform vec3 color;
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
}`,PS=`uniform float rotation;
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
}`,IS=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:jx,alphahash_pars_fragment:ev,alphamap_fragment:tv,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:sv,aomap_fragment:rv,aomap_pars_fragment:ov,batching_pars_vertex:av,batching_vertex:lv,begin_vertex:cv,beginnormal_vertex:uv,bsdfs:hv,iridescence_fragment:fv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:_v,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:yv,color_vertex:Sv,common:Mv,defaultnormal_vertex:bv,displacementmap_pars_vertex:wv,displacementmap_vertex:Tv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Av,colorspace_fragment:Cv,colorspace_pars_fragment:Rv,envmap_fragment:Pv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Wv,envmap_vertex:Nv,fog_vertex:Fv,fog_pars_vertex:Ov,fog_fragment:Uv,fog_pars_fragment:Bv,gradientmap_pars_fragment:kv,lightmap_pars_fragment:zv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Gv,lights_pars_begin:Hv,lights_toon_fragment:Xv,lights_toon_pars_fragment:qv,lights_phong_fragment:Yv,lights_phong_pars_fragment:$v,lights_physical_fragment:Kv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:Qv,lights_fragment_end:jv,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:uy,morphinstance_vertex:hy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:_y,normal_pars_fragment:xy,normal_pars_vertex:vy,normal_vertex:yy,normalmap_pars_fragment:Sy,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:by,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ty,opaque_fragment:Ey,packing:Ay,premultiplied_alpha_fragment:Cy,project_vertex:Ry,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Fy,shadowmap_vertex:Oy,shadowmask_pars_fragment:Uy,skinbase_vertex:By,skinning_pars_vertex:ky,skinning_vertex:zy,skinnormal_vertex:Vy,specularmap_fragment:Gy,specularmap_pars_fragment:Hy,tonemapping_fragment:Wy,tonemapping_pars_fragment:Xy,transmission_fragment:qy,transmission_pars_fragment:Yy,uv_pars_fragment:$y,uv_pars_vertex:Ky,uv_vertex:Zy,worldpos_vertex:Jy,background_vert:Qy,background_frag:jy,backgroundCube_vert:eS,backgroundCube_frag:tS,cube_vert:nS,cube_frag:iS,depth_vert:sS,depth_frag:rS,distance_vert:oS,distance_frag:aS,equirect_vert:lS,equirect_frag:cS,linedashed_vert:uS,linedashed_frag:hS,meshbasic_vert:fS,meshbasic_frag:dS,meshlambert_vert:pS,meshlambert_frag:mS,meshmatcap_vert:gS,meshmatcap_frag:_S,meshnormal_vert:xS,meshnormal_frag:vS,meshphong_vert:yS,meshphong_frag:SS,meshphysical_vert:MS,meshphysical_frag:bS,meshtoon_vert:wS,meshtoon_frag:TS,points_vert:ES,points_frag:AS,shadow_vert:CS,shadow_frag:RS,sprite_vert:PS,sprite_frag:IS},Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ts={basic:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Ln([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Ln([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Ln([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Ln([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Ln([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Ln([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Ln([Re.common,Re.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Ln([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ts.physical={uniforms:Ln([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};pu={r:0,b:0,g:0},LS=new zt,a0=new Je;a0.set(-1,0,0,0,1,0,0,0,1);La=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new go(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:br});r.uniforms.tEquirect.value=t;let o=new ni(i,r),a=t.minFilter;return t.minFilter===ys&&(t.minFilter=xn),new _o(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},km=256,BS=3,kS=20,l0=256,c0=16,zS=3,VS=new Z,GS=new Ye,gu=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _o(1,10,null),this._boxMesh=new ni(new go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=VS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(GS));let m=new _o(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(km,Nm(e))}_fromTexture(e,t){e.mapping===Tr||e.mapping===yo?this._setSize(e.image.length===0?km:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zm(e,!1,!1),n=Math.log2(e)-BS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Tr||e.mapping===yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=HS(),this._integrationMaterial=WS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-zS)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};jS={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[uf]:"AGX_TONE_MAPPING",[hf]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};u0=new Xn,h0=new vs(1,1),f0=new _a(1),d0=new ca,p0=new rc,m0=new ma,Hm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yM(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zM(t.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Lf=/(\w+)(\])?(\[|\.)?/g;Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);VM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};GM=37297,HM=0;Zm=new Je;YM={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[uf]:"AgX",[hf]:"Neutral",[cf]:"Custom"};mu=new Z;jM=/^[ \t]*#include +<([\w\d./]+)>/gm;t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;i1={[Sa]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};r1={[yo]:"ENVMAP_MODE_REFRACTION"};a1={[sf]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};u1=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kf(e),t.set(e,n)),n}},kf=class{constructor(e){this.id=u1++,this.code=e,this.usedTimes=0}};x1=0;M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`,w1=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],T1=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],r0=new zt,Pa=new Z,Df=new Z;P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`,zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:P1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ni(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends Ji{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new zf,_={},v=t.getContextAttributes(),w=null,y=null,b=[],S=[],x=new xt,M=null,I=null,R=new Wn;R.viewport=new Xt;let N=new Wn;N.viewport=new Xt;let O=[R,N],K=new Cc,D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let _e=b[ne];return _e===void 0&&(_e=new po,b[ne]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ne){let _e=b[ne];return _e===void 0&&(_e=new po,b[ne]=_e),_e.getGripSpace()},this.getHand=function(ne){let _e=b[ne];return _e===void 0&&(_e=new po,b[ne]=_e),_e.getHandSpace()};function G(ne){let _e=S.indexOf(ne.inputSource);if(_e===-1)return;let we=b[_e];we!==void 0&&(we.update(ne.inputSource,ne.frame,c||o),we.dispatchEvent({type:ne.type,data:ne.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",se);for(let ne=0;ne<b.length;ne++){let _e=S[ne];_e!==null&&(S[ne]=null,b[ne].disconnect(_e))}D=null,$=null,m.reset();for(let ne in _)delete _[ne];if(e.setRenderTarget(w),f=null,h=null,d=null,i=null,y=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){let ne=I.camera;ne.fov=I.fov,ne.zoom=I.zoom,ne.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ae=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Ss:gs,Ae=v.stencil?Er:Vi);let Le={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Le),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new pi(h.textureWidth,h.textureHeight,{format:Wi,type:gi,depthTexture:new vs(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:Wi,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(ne){for(let _e=0;_e<ne.removed.length;_e++){let we=ne.removed[_e],Ae=S.indexOf(we);Ae>=0&&(S[Ae]=null,b[Ae].disconnect(we))}for(let _e=0;_e<ne.added.length;_e++){let we=ne.added[_e],Ae=S.indexOf(we);if(Ae===-1){for(let Le=0;Le<b.length;Le++)if(Le>=S.length){S.push(we),Ae=Le;break}else if(S[Le]===null){S[Le]=we,Ae=Le;break}if(Ae===-1)break}let ye=b[Ae];ye&&ye.connect(we)}}function W(ne,_e){_e===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(_e.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let _e=ne.near,we=ne.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(we=m.depthFar)),K.near=N.near=R.near=_e,K.far=N.far=R.far=we,(D!==K.near||$!==K.far)&&(i.updateRenderState({depthNear:K.near,depthFar:K.far}),D=K.near,$=K.far),K.layers.mask=ne.layers.mask|6,R.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;let Ae=ne.parent,ye=K.cameras;W(K,Ae);for(let Le=0;Le<ye.length;Le++)W(ye[Le],Ae);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ne.isPerspectiveCamera&&(I={camera:ne,fov:ne.fov,zoom:ne.zoom}),L(ne,K,Ae)};function L(ne,_e,we){we===null?ne.matrix.copy(_e.matrixWorld):(ne.matrix.copy(we.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(_e.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(_e.projectionMatrix),ne.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=nc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(ne){return _[ne]};let j=null;function be(ne,_e){if(u=_e.getViewerPose(c||o),p=_e,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ae=!1;we.length!==K.cameras.length&&(K.cameras.length=0,Ae=!0);for(let Ie=0;Ie<we.length;Ie++){let Ve=we[Ie],Ne=null;if(f!==null)Ne=f.getViewport(Ve);else{let ht=d.getViewSubImage(h,Ve);Ne=ht.viewport,Ie===0&&(e.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(y))}let ke=O[Ie];ke===void 0&&(ke=new Wn,ke.layers.enable(Ie),ke.viewport=new Xt,O[Ie]=ke),ke.matrix.fromArray(Ve.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ve.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ie===0&&(K.matrix.copy(ke.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ae===!0&&K.cameras.push(ke)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Ie=d.getDepthInformation(we[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,i.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<we.length;Ie++){let Ve=we[Ie].camera;if(Ve){let Ne=_[Ve];Ne||(Ne=new xa,_[Ve]=Ne);let ke=d.getCameraImage(Ve);Ne.sourceTexture=ke}}}}for(let we=0;we<b.length;we++){let Ae=S[we],ye=b[we];Ae!==null&&ye!==void 0&&ye.update(Ae,_e,c||o)}j&&j(ne,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),p=null}let Fe=new o0;Fe.setAnimationLoop(be),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}},L1=new zt,g0=new Je;g0.set(-1,0,0,0,1,0,0,0,1);F1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;_u=class{constructor(e={}){let{canvas:t=Pm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Uc,Oc,Fc]),_=new Set([gi,Vi,So,Er,Dc,Nc]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,K=null,D=null,$=null;this._outputColorSpace=fi;let G=0,z=0,se=null,W=-1,L=null,j=new Xt,be=new Xt,Fe=null,ne=new Ye(0),_e=0,we=t.width,Ae=t.height,ye=1,Le=null,yt=null,Ie=new Xt(0,0,we,Ae),Ve=new Xt(0,0,we,Ae),Ne=!1,ke=new Mr,ht=new lc,ut=!1,ee=!1,Ze=new zt,Nt=new Z,ft=new Xt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Et(){return se===null?ye:1}let V=n;function dt(E,B){return t.getContext(E,B)}let at,Ge,Se,Xe,De,ze,P,T,Y,he,le,xe,ve,J,oe,ge,F,re,ie,Te,pe,Me,fe;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",U,!1),V===null){let B="webgl2";if(V=dt(B,E),V===null)throw dt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}A()}catch(E){throw t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Ke("WebGLRenderer: "+E.message),E}function A(){at=new YS(V),at.init(),pe=new R1(V,at),Ge=new OS(V,at,e,pe),Se=new A1(V,at),Ge.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),K=V.createFramebuffer(),D=V.createFramebuffer(),$=V.createFramebuffer(),Xe=new ZS(V),De=new d1,ze=new C1(V,at,Se,De,Ge,pe,Xe),P=new qS(R),T=new Qx(V),Me=new NS(V,T),Y=new $S(V,T,Xe,Me),he=new QS(V,Y,T,Me,Xe),re=new JS(V,Ge,ze),oe=new US(De),le=new f1(R,P,at,Ge,Me,oe),xe=new D1(R,De),ve=new m1,J=new S1(at),F=new DS(R,P,Se,he,p,l),ge=new E1(R,he,Ge),fe=new N1(V,Xe,Ge,Se),ie=new FS(V,at,Xe),Te=new KS(V,at,Xe),Xe.programs=le.programs,R.capabilities=Ge,R.extensions=at,R.properties=De,R.renderLists=ve,R.shadowMap=ge,R.state=Se,R.info=Xe}g!==gi&&(I=new eM(g,t.width,t.height,a,i,r));let Q=new Vf(R,V);this.xr=Q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(E){E!==void 0&&(ye=E,this.setSize(we,Ae,!1))},this.getSize=function(E){return E.set(we,Ae)},this.setSize=function(E,B,te=!0){if(Q.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ae=B,t.width=Math.floor(E*ye),t.height=Math.floor(B*ye),te===!0&&(t.style.width=E+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(we*ye,Ae*ye).floor()},this.setDrawingBufferSize=function(E,B,te){we=E,Ae=B,ye=te,t.width=Math.floor(E*te),t.height=Math.floor(B*te),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(g===gi){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,B,te,q){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,B,te,q),Se.viewport(j.copy(Ie).multiplyScalar(Et()).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,B,te,q){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,B,te,q),Se.scissor(be.copy(Ve).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){Se.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){yt=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,te=!0){let q=0;if(E){let C=!1;if(se!==null){let k=se.texture.format;C=m.has(k)}if(C){let k=se.texture.type,H=_.has(k),ae=F.getClearColor(),ue=F.getClearAlpha(),Ee=ae.r,He=ae.g,nt=ae.b;H?(v[0]=Ee,v[1]=He,v[2]=nt,v[3]=ue,V.clearBufferuiv(V.COLOR,0,v)):(w[0]=Ee,w[1]=He,w[2]=nt,w[3]=ue,V.clearBufferiv(V.COLOR,0,w))}else q|=V.COLOR_BUFFER_BIT}B&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",U,!1),F.dispose(),ve.dispose(),J.dispose(),ze.dispose(),De.dispose(),P.dispose(),he.dispose(),Y.dispose(),Me.dispose(),fe.dispose(),le.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",qe),Q.removeEventListener("sessionend",me),bt.stop()};function X(E){E.preventDefault(),Tf("WebGLRenderer: Context Lost."),N=!0}function ce(){Tf("WebGLRenderer: Context Restored."),N=!1;let E=Xe.autoReset,B=ge.enabled,te=ge.autoUpdate,q=ge.needsUpdate,C=ge.type;A(),Xe.autoReset=E,ge.enabled=B,ge.autoUpdate=te,ge.needsUpdate=q,ge.type=C}function U(E){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let B=E.target;B.removeEventListener("dispose",de),Ce(B)}function Ce(E){Pe(E),De.remove(E)}function Pe(E){let B=De.get(E).programs;B!==void 0&&(B.forEach(function(te){le.releaseProgram(te)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,te,q,C,k){B===null&&(B=je);let H=C.isMesh&&C.matrixWorld.determinantAffine()<0,ae=ti(E,B,te,q,C);Se.setMaterial(q,H);let ue=te.index,Ee=1;if(q.wireframe===!0){if(ue=Y.getWireframeAttribute(te),ue===void 0)return;Ee=2}let He=te.drawRange,nt=te.attributes.position,Ue=He.start*Ee,pt=(He.start+He.count)*Ee;k!==null&&(Ue=Math.max(Ue,k.start*Ee),pt=Math.min(pt,(k.start+k.count)*Ee)),ue!==null?(Ue=Math.max(Ue,0),pt=Math.min(pt,ue.count)):nt!=null&&(Ue=Math.max(Ue,0),pt=Math.min(pt,nt.count));let tn=pt-Ue;if(tn<0||tn===1/0)return;Me.setup(C,q,ae,te,ue);let Ft,Lt=ie;if(ue!==null&&(Ft=T.get(ue),Lt=Te,Lt.setIndex(Ft)),C.isMesh)q.wireframe===!0?(Se.setLineWidth(q.wireframeLinewidth*Et()),Lt.setMode(V.LINES)):Lt.setMode(V.TRIANGLES);else if(C.isLine){let An=q.linewidth;An===void 0&&(An=1),Se.setLineWidth(An*Et()),C.isLineSegments?Lt.setMode(V.LINES):C.isLineLoop?Lt.setMode(V.LINE_LOOP):Lt.setMode(V.LINE_STRIP)}else C.isPoints?Lt.setMode(V.POINTS):C.isSprite&&Lt.setMode(V.TRIANGLES);if(C.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Lt.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let An=C._multiDrawStarts,Be=C._multiDrawCounts,Gn=C._multiDrawCount,wt=ue?T.get(ue).bytesPerElement:1,mr=De.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)mr.setValue(V,"_gl_DrawID",Cn),Lt.render(An[Cn]/wt,Be[Cn])}else if(C.isInstancedMesh)Lt.renderInstances(Ue,tn,C.count);else if(te.isInstancedBufferGeometry){let An=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,An);Lt.renderInstances(Ue,tn,Be)}else Lt.render(Ue,tn)};function et(E,B,te,q){O!==null&&E.isNodeMaterial&&O.setObject(q,E),ut===!0&&oe.setState(E,te,!1),E.transparent===!0&&E.side===Qi&&E.forceSinglePass===!1?(E.side=qn,E.needsUpdate=!0,cn(E,B,q),E.side=Ks,E.needsUpdate=!0,cn(E,B,q),E.side=Qi):cn(E,B,q)}this.compile=function(E,B,te=null){te===null&&(te=E),O!==null&&O.renderStart(E,B,te),S=J.get(te),S.init(B),M.push(S),te.traverseVisible(function(C){C.isLight&&C.layers.test(B.layers)&&(S.pushLight(C),C.castShadow&&S.pushShadow(C))}),E!==te&&E.traverseVisible(function(C){C.isLight&&C.layers.test(B.layers)&&(S.pushLight(C),C.castShadow&&S.pushShadow(C))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),ee=this.localClippingEnabled,ut=oe.init(this.clippingPlanes,ee),ut===!0&&oe.setGlobalState(this.clippingPlanes,B),O!==null&&ge.render(S.state.shadowsArray,te,B);let q=new Set;return E.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let k=C.material;if(k)if(Array.isArray(k))for(let H=0;H<k.length;H++){let ae=k[H];et(ae,te,B,C),q.add(ae)}else et(k,te,B,C),q.add(k)}),S=M.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(E,B,te=null){let q=this.compile(E,B,te);return new Promise(C=>{function k(){if(q.forEach(function(H){let ue=De.get(H).currentProgram;(ue===void 0||ue.isReady())&&q.delete(H)}),q.size===0){C(E);return}setTimeout(k,10)}at.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let gt=null;function tt(E){gt&&gt(E)}function qe(){bt.stop()}function me(){bt.start()}let bt=new o0;bt.setAnimationLoop(tt),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(E){gt=E,Q.setAnimationLoop(E),E===null?bt.stop():bt.start()},Q.addEventListener("sessionstart",qe),Q.addEventListener("sessionend",me),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(E,B);let te=Q.enabled===!0&&Q.isPresenting===!0,q=I!==null&&(se===null||te)&&I.begin(R,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,se),S=J.get(E,M.length),S.init(B),S.state.textureUnits=ze.getTextureUnits(),M.push(S),Ze.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):ke.setFromProjectionMatrix(Ze,Ai,B.reversedDepth),ee=this.localClippingEnabled,ut=oe.init(this.clippingPlanes,ee),b=ve.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let H=R.xr.getDepthSensingMesh();H!==null&&st(H,B,-1/0,R.sortObjects)}st(E,B,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(Le,yt),Tt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Tt&&F.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&oe.beginShadows();let C=S.state.shadowsArray;if(ge.render(C,E,B),ut===!0&&oe.endShadows(),(q&&I.hasRenderPass())===!1){let H=b.opaque,ae=b.transmissive;if(S.setupLights(),B.isArrayCamera){let ue=B.cameras;if(ae.length>0)for(let Ee=0,He=ue.length;Ee<He;Ee++){let nt=ue[Ee];Ot(H,ae,E,nt)}Tt&&F.render(E);for(let Ee=0,He=ue.length;Ee<He;Ee++){let nt=ue[Ee];Qt(b,E,nt,nt.viewport)}}else ae.length>0&&Ot(H,ae,E,B),Tt&&F.render(E),Qt(b,E,B)}se!==null&&z===0&&(ze.updateMultisampleRenderTarget(se),ze.updateRenderTargetMipmap(se)),q&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),Me.resetDefaultState(),W=-1,L=null,M.pop(),M.length>0?(S=M[M.length-1],ze.setTextureUnits(S.state.textureUnits),ut===!0&&oe.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function st(E,B,te,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let H=B.isArrayCamera?ht:ke;if(!E.frustumCulled||E.intersectsFrustum(H)){q&&ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ze);let ae=he.update(E),ue=E.material;ue.visible&&b.push(E,ae,ue,te,ft.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let H=B.isArrayCamera?ht:ke;if(!E.frustumCulled||E.intersectsFrustum(H)){let ae=he.update(E),ue=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ft.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),ft.copy(ae.boundingSphere.center)),ft.applyMatrix4(E.matrixWorld).applyMatrix4(Ze)),Array.isArray(ue)){let Ee=ae.groups;for(let He=0,nt=Ee.length;He<nt;He++){let Ue=Ee[He],pt=ue[Ue.materialIndex];pt&&pt.visible&&b.push(E,ae,pt,te,ft.z,Ue,B)}}else ue.visible&&b.push(E,ae,ue,te,ft.z,null,B)}}}let k=E.children;for(let H=0,ae=k.length;H<ae;H++)st(k[H],B,te,q)}function Qt(E,B,te,q){let{opaque:C,transmissive:k,transparent:H}=E;S.setupLightsView(te),ut===!0&&oe.setGlobalState(R.clippingPlanes,te),q&&Se.viewport(j.copy(q)),C.length>0&&Pt(C,B,te),k.length>0&&Pt(k,B,te),H.length>0&&Pt(H,B,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ot(E,B,te,q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ue=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new pi(1,1,{generateMipmaps:!0,type:Ue?Hi:gi,minFilter:ys,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let k=S.state.transmissionRenderTarget[q.id],H=q.viewport||j;k.setSize(H.z*R.transmissionResolutionScale,H.w*R.transmissionResolutionScale);let ae=R.getRenderTarget(),ue=R.getActiveCubeFace(),Ee=R.getActiveMipmapLevel();R.setRenderTarget(k),R.getClearColor(ne),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&F.render(te);let He=R.toneMapping;R.toneMapping=ji;let nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),ut===!0&&oe.setGlobalState(R.clippingPlanes,q),Pt(E,te,q),ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let pt=0,tn=B.length;pt<tn;pt++){let Ft=B[pt],{object:Lt,geometry:An,material:Be,group:Gn}=Ft;if(Be.side===Qi&&Lt.layers.test(q.layers)){let wt=Be.side;Be.side=qn,Be.needsUpdate=!0,Bt(Lt,te,q,An,Be,Gn),Be.side=wt,Be.needsUpdate=!0,Ue=!0}}Ue===!0&&(ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k))}R.setRenderTarget(ae,ue,Ee),R.setClearColor(ne,_e),nt!==void 0&&(q.viewport=nt),R.toneMapping=He}function Pt(E,B,te){let q=B.isScene===!0?B.overrideMaterial:null;for(let C=0,k=E.length;C<k;C++){let H=E[C],{object:ae,geometry:ue,group:Ee}=H,He=H.material;He.allowOverride===!0&&q!==null&&(He=q),ae.layers.test(te.layers)&&Bt(ae,B,te,ue,He,Ee)}}function Bt(E,B,te,q,C,k){O!==null&&C.isNodeMaterial&&O.setObject(E,C),E.onBeforeRender(R,B,te,q,C,k),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),C.onBeforeRender(R,B,te,q,E,k),C.transparent===!0&&C.side===Qi&&C.forceSinglePass===!1?(C.side=qn,C.needsUpdate=!0,R.renderBufferDirect(te,B,q,C,E,k),C.side=Ks,C.needsUpdate=!0,R.renderBufferDirect(te,B,q,C,E,k),C.side=Qi):R.renderBufferDirect(te,B,q,C,E,k),E.onAfterRender(R,B,te,q,C,k)}function Gt(E){let B=0;for(let te of E)te.texture!==null&&B++;return B}function cn(E,B,te){B.isScene!==!0&&(B=je);let q=De.get(E),C=S.state.lights,k=S.state.shadowsArray,H=C.state.version,ae=le.getParameters(E,C.state,k,B,te,S.state.lightProbeGridArray),ue=le.getProgramCacheKey(ae),Ee=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let He=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,He),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ee===void 0&&(E.addEventListener("dispose",de),Ee=new Map,q.programs=Ee,q.programVariants=new Map);let nt=Ee.get(ue);if(nt!==void 0){if(q.currentProgram===nt&&q.lightsStateVersion===H)return kt(E,ae),nt}else ae.uniforms=le.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,te,ae),E.onBeforeCompile(ae,R),nt=le.acquireProgram(ae,ue),Ee.set(ue,nt),q.uniforms=ae.uniforms;let Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),kt(E,ae),q.needsLights=Ns(E),q.lightsStateVersion=H,q.needsLights&&(Ue.ambientLightColor.value=C.state.ambient,Ue.lightProbe.value=C.state.probe,Ue.sunLights.value=C.state.sun,Ue.sunLightShadows.value=C.state.sunShadow,Ue.directionalLights.value=C.state.directional,Ue.directionalLightShadows.value=C.state.directionalShadow,Ue.spotLights.value=C.state.spot,Ue.spotLightShadows.value=C.state.spotShadow,Ue.rectAreaLights.value=C.state.rectArea,Ue.ltc_1.value=C.state.rectAreaLTC1,Ue.ltc_2.value=C.state.rectAreaLTC2,Ue.pointLights.value=C.state.point,Ue.pointLightShadows.value=C.state.pointShadow,Ue.hemisphereLights.value=C.state.hemi,Ue.sunShadowMatrix.value=C.state.sunShadowMatrix,Ue.sunShadowCascade.value=C.state.sunShadowCascade,Ue.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Ue.spotLightMatrix.value=C.state.spotLightMatrix,Ue.spotLightMap.value=C.state.spotLightMap,Ue.pointShadowMatrix.value=C.state.pointShadowMatrix),q.numLightProbeGrids=Gt(S.state.lightProbeGridArray),q.currentProgram=nt,q.uniformsList=null,nt}function ls(E,B,te,q,C){let k=De.get(E),H=k.currentProgram.id+","+q+","+C,ae=k.programVariants.get(H);return ae===void 0?(ae=cn(E,B,te),k.programVariants.set(H,ae)):(k.currentProgram=ae,k.uniformsList=null,k.outputColorSpace=q,k.toneMapping=C),ae}function jt(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Mo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function kt(E,B){let te=De.get(E);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function ti(E,B,te,q,C){B.isScene!==!0&&(B=je),ze.resetTextureUnits();let k=B.fog,H=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,ae=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:mt.workingColorSpace,ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ee=P.get(q.envMap||H,ue),He=q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,nt=!!te.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!te.morphAttributes.position,pt=!!te.morphAttributes.normal,tn=!!te.morphAttributes.color,Ft=ji;q.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ft=R.toneMapping);let Lt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,An=Lt!==void 0?Lt.length:0,Be=De.get(q),Gn=S.state.lights;if(ut===!0&&(ee===!0||E!==L)){let Ht=E===L&&q.id===W;oe.setState(q,E,Ht)}let wt=!1,mr=!1;q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Gn.state.version||C.isBatchedMesh&&Be.batching===!1||!C.isBatchedMesh&&Be.batching===!0||C.isBatchedMesh&&Be.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&Be.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&Be.instancing===!1||!C.isInstancedMesh&&Be.instancing===!0||C.isSkinnedMesh&&Be.skinning===!1||!C.isSkinnedMesh&&Be.skinning===!0||C.isInstancedMesh&&Be.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Be.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Be.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Be.instancingMorph===!1&&C.morphTexture!==null||Be.envMap!==Ee||q.fog===!0&&Be.fog!==k||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==oe.numPlanes||Be.numIntersection!==oe.numIntersection)||Be.vertexAlphas!==He||Be.vertexTangents!==nt||Be.morphTargets!==Ue||Be.morphNormals!==pt||Be.morphColors!==tn||Be.morphTargetsCount!==An||Be.numLightProbeGrids!==Gt(S.state.lightProbeGridArray)?wt=!0:(Be.outputColorSpace!==ae||Be.toneMapping!==Ft)&&(mr=!0):(wt=!0,Be.__version=q.version);let Cn=Be.currentProgram;(wt===!0||mr===!0)&&(Cn=mr===!0?ls(q,B,C,ae,Ft):cn(q,B,C),O&&q.isNodeMaterial&&O.onUpdateProgram(q,Cn,Be));let vl=!1,Fs=!1,gr=!1,St=Cn.getUniforms(),Mn=Be.uniforms;if(Se.useProgram(Cn.program)&&(vl=!0,Fs=!0,gr=!0),q.id!==W&&(W=q.id,Fs=!0),vl||L!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(V,"projectionMatrix",E.projectionMatrix),St.setValue(V,"viewMatrix",E.matrixWorldInverse);let mn=St.map.cameraPosition;mn!==void 0&&mn.setValue(V,Nt.setFromMatrixPosition(E.matrixWorld)),Ge.logarithmicDepthBuffer&&St.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),L!==E&&(L=E,Fs=!0,gr=!0)}if(Be.needsLights&&(Gn.state.sunShadowMap.length>0&&St.setValue(V,"sunShadowMap",Gn.state.sunShadowMap,ze),Gn.state.directionalShadowMap.length>0&&St.setValue(V,"directionalShadowMap",Gn.state.directionalShadowMap,ze),Gn.state.spotShadowMap.length>0&&St.setValue(V,"spotShadowMap",Gn.state.spotShadowMap,ze),Gn.state.pointShadowMap.length>0&&St.setValue(V,"pointShadowMap",Gn.state.pointShadowMap,ze)),C.isSkinnedMesh){St.setOptional(V,C,"bindMatrix"),St.setOptional(V,C,"bindMatrixInverse");let Ht=C.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(V,"boneTexture",Ht.boneTexture,ze))}C.isBatchedMesh&&(St.setOptional(V,C,"batchingTexture"),St.setValue(V,"batchingTexture",C._matricesTexture,ze),St.setOptional(V,C,"batchingIdTexture"),St.setValue(V,"batchingIdTexture",C._indirectTexture,ze),St.setOptional(V,C,"batchingColorTexture"),C._colorsTexture!==null&&St.setValue(V,"batchingColorTexture",C._colorsTexture,ze));let Oi=te.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&re.update(C,te,Cn),(Fs||Be.receiveShadow!==C.receiveShadow)&&(Be.receiveShadow=C.receiveShadow,St.setValue(V,"receiveShadow",C.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=O1()),Fs){if(St.setValue(V,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Ds(Mn,gr),k&&q.fog===!0&&xe.refreshFogUniforms(Mn,k),xe.refreshMaterialUniforms(Mn,q,ye,Ae,S.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Ht=y,mn=0;for(let cs of S.state.lightProbeGridArray)cs.texture!==null&&(Ht.textures[mn]=cs.texture,Ht.min[mn]=cs.boundingBox.min,Ht.max[mn]=cs.boundingBox.max,Ht.resolution[mn]=cs.resolution,mn++);for(let cs in Ht)Ht[cs].length=mn;Mn.probesSH.value=Ht.textures,Mn.probesMin.value=Ht.min,Mn.probesMax.value=Ht.max,Mn.probesResolution.value=Ht.resolution}Mo.upload(V,jt(Be),Mn,ze)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Mo.upload(V,jt(Be),Mn,ze),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(V,"center",C.center),St.setValue(V,"modelViewMatrix",C.modelViewMatrix),St.setValue(V,"normalMatrix",C.normalMatrix),St.setValue(V,"modelMatrix",C.matrixWorld),q.uniformsGroups!==void 0){let Ht=q.uniformsGroups;for(let mn=0,cs=Ht.length;mn<cs;mn++){let bp=Ht[mn];fe.update(bp,Cn),fe.bind(bp,Cn)}}return Cn}function Ds(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Ns(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,B,te){let q=De.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),De.get(E.texture).__webglTexture=B,De.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:te,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let te=De.get(E);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,te=0){se=E,G=B,z=te;let q=null,C=!1,k=!1;if(E){let ae=De.get(E);if(ae.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(V.FRAMEBUFFER,ae.__webglFramebuffer),j.copy(E.viewport),be.copy(E.scissor),Fe=E.scissorTest,Se.viewport(j),Se.scissor(be),Se.setScissorTest(Fe),W=-1;return}else if(ae.__webglFramebuffer===void 0)ze.setupRenderTarget(E);else if(ae.__hasExternalTextures)ze.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(ae.__boundDepthTexture!==He){if(He!==null&&De.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(E)}}let ue=E.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(k=!0);let Ee=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ee[B])?q=Ee[B][te]:q=Ee[B],C=!0):E.samples>0&&ze.useMultisampledRTT(E)===!1?q=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ee)?q=Ee[te]:q=Ee,j.copy(E.viewport),be.copy(E.scissor),Fe=E.scissorTest}else j.copy(Ie).multiplyScalar(ye).floor(),be.copy(Ve).multiplyScalar(ye).floor(),Fe=Ne;if(te!==0&&(q=K),Se.bindFramebuffer(V.FRAMEBUFFER,q)&&Se.drawBuffers(E,q),Se.viewport(j),Se.scissor(be),Se.setScissorTest(Fe),C){let ae=De.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,ae.__webglTexture,te)}else if(k){let ae=B;for(let ue=0;ue<E.textures.length;ue++){let Ee=De.get(E.textures[ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ue,Ee.__webglTexture,te,ae)}}else if(E!==null&&te!==0){let ae=De.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,te)}W=-1};function $i(E){let B=De.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ge.textureFormatReadable(E.format),B.__typeReadable=Ge.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,te,q,C,k,H,ae=0){if(!(E&&E.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&H!==void 0&&(ue=ue[H],Array.isArray(ue)&&(ue=ue[0])),ue){Se.bindFramebuffer(V.FRAMEBUFFER,ue);try{let Ee=E.textures[ae],He=Ee.format,nt=Ee.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ae);let Ue=$i(Ee);if(Ue.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&te>=0&&te<=E.height-C&&V.readPixels(B,te,q,C,pe.convert(He),pe.convert(nt),k)}finally{let Ee=se!==null?De.get(se).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,B,te,q,C,k,H,ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&H!==void 0&&(ue=ue[H],Array.isArray(ue)&&(ue=ue[0])),ue)if(B>=0&&B<=E.width-q&&te>=0&&te<=E.height-C){Se.bindFramebuffer(V.FRAMEBUFFER,ue);let Ee=E.textures[ae],He=Ee.format,nt=Ee.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ae);let Ue=$i(Ee);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.bufferData(V.PIXEL_PACK_BUFFER,k.byteLength,V.STREAM_READ),V.readPixels(B,te,q,C,pe.convert(He),pe.convert(nt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let tn=se!==null?De.get(se).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,tn);let Ft=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Lm(V,Ft,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,k),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pt),V.deleteSync(Ft),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,te=0){let q=Math.pow(2,-te),C=Math.floor(E.image.width*q),k=Math.floor(E.image.height*q),H=B!==null?B.x:0,ae=B!==null?B.y:0;ze.setTexture2D(E,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,H,ae,C,k),Se.unbindTexture()},this.copyTextureToTexture=function(E,B,te=null,q=null,C=0,k=0){let H,ae,ue,Ee,He,nt,Ue,pt,tn,Ft=E.isCompressedTexture?E.mipmaps[k]:E.image;if(te!==null)H=te.max.x-te.min.x,ae=te.max.y-te.min.y,ue=te.isBox3?te.max.z-te.min.z:1,Ee=te.min.x,He=te.min.y,nt=te.isBox3?te.min.z:0;else{let St=Math.pow(2,-C);H=Math.floor(Ft.width*St),ae=Math.floor(Ft.height*St),E.isDataArrayTexture?ue=Ft.depth:E.isData3DTexture?ue=Math.floor(Ft.depth*St):ue=1,Ee=0,He=0,nt=0}q!==null?(Ue=q.x,pt=q.y,tn=q.z):(Ue=0,pt=0,tn=0);let Lt=pe.convert(B.format),An=pe.convert(B.type),Be;B.isData3DTexture?(ze.setTexture3D(B,0),Be=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Be=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Be=V.TEXTURE_2D),Se.activeTexture(V.TEXTURE0),Se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=Se.getParameter(V.UNPACK_ROW_LENGTH),wt=Se.getParameter(V.UNPACK_IMAGE_HEIGHT),mr=Se.getParameter(V.UNPACK_SKIP_PIXELS),Cn=Se.getParameter(V.UNPACK_SKIP_ROWS),vl=Se.getParameter(V.UNPACK_SKIP_IMAGES);Se.pixelStorei(V.UNPACK_ROW_LENGTH,Ft.width),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ft.height),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,Ee),Se.pixelStorei(V.UNPACK_SKIP_ROWS,He),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,nt);let Fs=E.isDataArrayTexture||E.isData3DTexture,gr=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let St=De.get(E),Mn=De.get(B),Oi=De.get(St.__renderTarget),Ht=De.get(Mn.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Oi.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let mn=0;mn<ue;mn++)Fs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,De.get(E).__webglTexture,C,nt+mn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,De.get(B).__webglTexture,k,tn+mn)),V.blitFramebuffer(Ee,He,Ee+H,He+ae,Ue,pt,Ue+H,pt+ae,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(C!==0||E.isRenderTargetTexture||De.has(E)){let St=De.get(E),Mn=De.get(B);Se.bindFramebuffer(V.READ_FRAMEBUFFER,D),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let Oi=0;Oi<ue;Oi++)Fs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,St.__webglTexture,C,nt+Oi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,C),gr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mn.__webglTexture,k,tn+Oi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mn.__webglTexture,k),C!==0?V.blitFramebuffer(Ee,He,Ee+H,He+ae,Ue,pt,Ue+H,pt+ae,V.COLOR_BUFFER_BIT,V.NEAREST):gr?V.copyTexSubImage3D(Be,k,Ue,pt,tn+Oi,Ee,He,H,ae):V.copyTexSubImage2D(Be,k,Ue,pt,Ee,He,H,ae);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gr?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Be,k,Ue,pt,tn,H,ae,ue,Lt,An,Ft.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,k,Ue,pt,tn,H,ae,ue,Lt,Ft.data):V.texSubImage3D(Be,k,Ue,pt,tn,H,ae,ue,Lt,An,Ft):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,k,Ue,pt,H,ae,Lt,An,Ft.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,k,Ue,pt,Ft.width,Ft.height,Lt,Ft.data):V.texSubImage2D(V.TEXTURE_2D,k,Ue,pt,H,ae,Lt,An,Ft);Se.pixelStorei(V.UNPACK_ROW_LENGTH,Gn),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,mr),Se.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,vl),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),Se.unbindTexture()},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ze.setTextureCube(E,0):E.isData3DTexture?ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ze.setTexture2DArray(E,0):ze.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){G=0,z=0,se=null,Se.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}});function bs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function T0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var oi,za,id,bn,Vt,Ri,It,Kf,U1,B1,E0,k1,z1,fn,Kt,Ts,Lu,ss,ri,sd,Su,A0,Nn,V1,G1,_0,rd,Ir,Gf,od,H1,W1,Yt,ns,Zf,ad,xi,Tu,C0,R0,Du,Va,P0,Ga,X1,Mu,q1,ld,Qs,Jf,I0,ii,Hf,x0,bu,cd,ud,js,hd,Yn,Zt,qt,Lr,Y1,Eu,fd,L0,D0,N0,vi,$1,To,v0,Au,Ua,K1,F0,Nu,er,Cr,Z1,Qf,J1,y0,Eo,Cu,Fu,Ou,O0,is,U0,B0,Q1,Ru,j1,eb,Ao,S0,tb,Ci,Ba,tr,qa,wn,nb,jf,k0,ib,Pi,ed,z0,V0,td,G0,H0,sb,rb,ob,W0,ab,lb,Ro,X0,cb,M0,_i,Fa,wo,q0,Y0,Dt,Oa,Wf,$0,K0,b0,ws,ub,dd,Ha,si,Co,vt,hb,fb,db,pb,mb,gb,Rr,Dr,Z0,Xf,qf,pd,Wa,Dn,_b,md,xb,gd,Js,nd,_d,vb,yb,Sb,ka,Pu,J0,en,xd,Q0,Mb,bb,Uu,j0,wb,vd,yd,Tb,Eb,Ab,Sd,$n,Pr,wu,Cb,w0,Rb,Yf,Xa,eg,Pb,Iu,Ib,Lb,$f,Fn,Db,Nb,Fb,Ob,Ub,Bb,kb,zb,Vb,Gb,Hb,Wb,Xb,qb,Yb,$b,Kb,Zb,Md=Hn(()=>{oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},za={duration:.5,overwrite:!1,delay:0},Ri=1e8,It=1/Ri,Kf=Math.PI*2,U1=Kf/4,B1=0,E0=Math.sqrt,k1=Math.cos,z1=Math.sin,fn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},Ts=function(e){return typeof e=="number"},Lu=function(e){return typeof e>"u"},ss=function(e){return typeof e=="object"},ri=function(e){return e!==!1},sd=function(){return typeof window<"u"},Su=function(e){return Kt(e)||fn(e)},A0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,V1=/random\([^)]+\)/g,G1=/,\s*/g,_0=/(?:-?\.?\d|\.)+/gi,rd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ir=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,od=/[+-]=-?[.\d]+/,H1=/[^,'"\[\]\s]+/gi,W1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,xi={},Tu={},R0=function(e){return(Tu=To(e,xi))&&Fn},Du=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Va=function(e,t){return!t&&console.warn(e)},P0=function(e,t){return e&&(xi[e]=t)&&Tu&&(Tu[e]=t)||xi},Ga=function(){return 0},X1={suppressEvents:!0,isStart:!0,kill:!1},Mu={suppressEvents:!0,kill:!1},q1={suppressEvents:!0},ld={},Qs=[],Jf={},ii={},Hf={},x0=30,bu=[],cd="",ud=function(e){var t=e[0],n,i;if(ss(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=bu.length;i--&&!bu[i].targetTest(t););n=bu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new pd(e[i],n)))||e.splice(i,1);return e},js=function(e){return e._gsap||ud(Pi(e))[0]._gsap},hd=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Lu(n)&&e.getAttribute&&e.getAttribute(t)||n},Yn=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},Lr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Y1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Eu=function(){var e=Qs.length,t=Qs.slice(0),n,i;for(Jf={},Qs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},fd=function(e){return!!(e._initted||e._startAt||e.add)},L0=function(e,t,n,i){Qs.length&&!bn&&Eu(),e.render(t,n,i||!!(bn&&t<0&&fd(e))),Qs.length&&!bn&&Eu()},D0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(H1).length<2?t:fn(e)?e.trim():e},N0=function(e){return e},vi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},To=function(e,t){for(var n in t)e[n]=t[n];return e},v0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ss(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Au=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ua=function(e){var t=e.parent||Yt,n=e.keyframes?$1(Nn(e.keyframes)):vi;if(ri(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},K1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},F0=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Nu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},er=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Cr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Z1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Qf=function(e,t,n,i){return e._startAt&&(bn?e._startAt.revert(Mu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},J1=function s(e){return!e||e._ts&&s(e.parent)},y0=function(e){return e._repeat?Eo(e._tTime,e=e.duration()+e._rDelay)*e:0},Eo=function(e,t){var n=Math.floor(e=qt(e/t));return e&&n===e?n-1:n},Cu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Fu=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},Ou=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=qt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Fu(e),n._dirty||Cr(n,e)),e},O0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Cu(e.rawTime(),t),(!t._dur||qa(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),Cr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},is=function(e,t,n,i){return t.parent&&er(t),t._start=qt((Ts(n)?n:!n&&Ru(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Yt?Ci(e,n,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),F0(e,t,"_first","_last",e._sort?"_start":0),Ru(t)||(e._recent=t),i||O0(e,t),e._ts<0&&Ou(e,e._tTime),e},U0=function(e,t){return(xi.ScrollTrigger||Du("scrollTrigger",t))&&xi.ScrollTrigger.create(t,e)},B0=function(e,t,n,i,r){if(_d(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!bn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&I0!==si.frame)return Qs.push(e),e._lazy=[r,i],1},Q1=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Ru=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},j1=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&Q1(e)&&!(!e._initted&&Ru(e))||(e._ts<0||e._dp._ts<0)&&!Ru(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=qa(0,e._tDur,t),u=Eo(l,a),e._yoyo&&u&1&&(o=1-o),u!==Eo(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||bn||i||e._zTime===It||!t&&e._zTime){if(!e._initted&&B0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Qf(e,t,n,!0),e._onUpdate&&!n&&_i(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&_i(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&er(e,1),!n&&!bn&&(_i(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},eb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Ao=function(e,t,n,i){var r=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:qt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Ou(e,e._tTime=e._tDur*a),e.parent&&Fu(e),n||Cr(e.parent,e),e},S0=function(e){return e instanceof Dn?Cr(e):Ao(e,e._dur)},tb={_start:0,endTime:Ga,totalDuration:Ga},Ci=function s(e,t,n){var i=e.labels,r=e._recent||tb,o=e.duration()>=Ri?r.endTime(!1):e._dur,a,l,c;return fn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Ba=function(e,t,n){var i=Ts(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new en(t[0],o,t[r+1])},tr=function(e,t){return e||e===0?t(e):t},qa=function(e,t,n){return n<e?e:n>t?t:n},wn=function(e,t){return!fn(e)||!(t=W1.exec(e))?"":t[1]},nb=function(e,t,n){return tr(n,function(i){return qa(e,t,i)})},jf=[].slice,k0=function(e,t){return e&&ss(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ss(e[0]))&&!e.nodeType&&e!==ns},ib=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return fn(i)&&!t||k0(i,1)?(r=n).push.apply(r,Pi(i)):n.push(i)})||n},Pi=function(e,t,n){return Vt&&!t&&Vt.selector?Vt.selector(e):fn(e)&&!n&&(Zf||!Co())?jf.call((t||ad).querySelectorAll(e),0):Nn(e)?ib(e,n):k0(e)?jf.call(e,0):e?[e]:[]},ed=function(e){return e=Pi(e)[0]||Va("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Pi(t,n.querySelectorAll?n:n===e?Va("Invalid scope")||ad.createElement("div"):e)}},z0=function(e){return e.sort(function(){return .5-Math.random()})},V0=function(e){if(Kt(e))return e;var t=ss(e)?e:{each:e},n=Rr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return fn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var g=(p||t).length,m=o[g],_,v,w,y,b,S,x,M,I;if(!m){if(I=t.grid==="auto"?0:(t.grid||[1,Ri])[1],!I){for(x=-Ri;x<(x=p[I++].getBoundingClientRect().left)&&I<g;);I<g&&I--}for(m=o[g]=[],_=l?Math.min(I,g)*u-.5:i%I,v=I===Ri?0:l?g*d/I-.5:i/I|0,x=0,M=Ri,S=0;S<g;S++)w=S%I-_,y=v-(S/I|0),m[S]=b=c?Math.abs(c==="y"?y:w):E0(w*w+y*y),b>x&&(x=b),b<M&&(M=b);i==="random"&&z0(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(I>g?g-1:c?c==="y"?g/I:I:Math.max(I,g/I))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=wn(t.amount||t.each)||0,n=n&&g<0?gb(n):n}return g=(m[h]-m.min)/m.max||0,qt(m.b+(n?n(g):g)*m.v)+m.u}},td=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=qt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ts(n)?0:wn(n))}},G0=function(e,t){var n=Nn(e),i,r;return!n&&ss(e)&&(i=n=e.radius||Ri,e.values?(e=Pi(e.values),(r=!Ts(e[0]))&&(i*=i)):e=td(e.increment)),tr(t,n?Kt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Ri,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-a,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:o,r||u===o||Ts(o)?u:u+wn(o)}:td(e))},H0=function(e,t,n,i){return tr(Nn(e)?!t:n===!0?!!(n=0):!i,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},sb=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},rb=function(e,t){return function(n){return e(parseFloat(n))+(t||wn(n))}},ob=function(e,t,n){return X0(e,t,0,1,n)},W0=function(e,t,n){return tr(n,function(i){return e[~~t(i)]})},ab=function s(e,t,n){var i=t-e;return Nn(e)?W0(e,s(0,e.length),t):tr(n,function(r){return(i+(r-e)%i)%i+e})},lb=function s(e,t,n){var i=t-e,r=i*2;return Nn(e)?W0(e,s(0,e.length-1),t):tr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Ro=function(e){return e.replace(V1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(G1);return H0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},X0=function(e,t,n,i,r){var o=t-e,a=i-n;return tr(r,function(l){return n+((l-e)/o*a||0)})},cb=function s(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var o=fn(e),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(p){p*=d;var g=Math.min(h,~~p);return u[g](p-g)},n=t}else i||(e=To(Nn(e)?[]:{},e));if(!u){for(l in t)md.call(a,e,l,"get",t[l]);r=function(p){return yd(p,a)||(o?e.p:e)}}}return tr(n,r)},M0=function(e,t,n){var i=e.labels,r=Ri,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},_i=function(e,t,n){var i=e.vars,r=i[t],o=Vt,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Qs.length&&Eu(),a&&(Vt=a),u=l?r.apply(c,l):r.call(c),Vt=o,u},Fa=function(e){return er(e),e.scrollTrigger&&e.scrollTrigger.kill(!!bn),e.progress()<1&&_i(e,"onInterrupt"),e},q0=[],Y0=function(e){if(e)if(e=!e.name&&e.default||e,sd()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Ga,render:yd,add:md,kill:Eb,modifier:Tb,rawVars:0},o={targetTest:0,get:0,getSetter:Uu,aliases:{},register:0};if(Co(),e!==i){if(ii[t])return;vi(i,vi(Au(e,r),o)),To(i.prototype,To(r,Au(e,o))),ii[i.prop=t]=i,e.targetTest&&(bu.push(i),ld[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}P0(t,i),e.register&&e.register(Fn,i,$n)}else q0.push(e)},Dt=255,Oa={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},Wf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},$0=function(e,t,n){var i=e?Ts(e)?[e>>16,e>>8&Dt,e&Dt]:0:Oa.black,r,o,a,l,c,u,d,h,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Oa[e])i=Oa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Dt,i&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(_0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=Wf(l+1/3,r,o),i[1]=Wf(l,r,o),i[2]=Wf(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(rd),n&&i.length<4&&(i[3]=1),i}else i=e.match(_0)||Oa.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Dt,o=i[1]/Dt,a=i[2]/Dt,d=Math.max(r,o,a),h=Math.min(r,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(o-a)/f+(o<a?6:0):d===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},K0=function(e){var t=[],n=[],i=-1;return e.split(ws).forEach(function(r){var o=r.match(Ir)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},b0=function(e,t,n){var i="",r=(e+i).match(ws),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=$0(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=K0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(ws,"1").split(Ir),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(ws),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},ws=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Oa)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),ub=/hsl[a]?\(/,dd=function(e){var t=e.join(" "),n;if(ws.lastIndex=0,ws.test(t))return n=ub.test(t),e[1]=b0(e[1],n),e[0]=b0(e[0],n,K0(e[1])),!0},si=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,d,h,f,p=function g(m){var _=s()-i,v=m===!0,w,y,b,S;if((_>e||_<0)&&(n+=_-t),i+=_,b=i-n,w=b-o,(w>0||v)&&(S=++d.frame,h=b-d.time*1e3,d.time=b=b/1e3,o+=w+(w>=r?0:r-w),y=1),v||(l=c(g)),y)for(f=0;f<a.length;f++)a[f](b,h,S,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){C0&&(!Zf&&sd()&&(ns=Zf=window,ad=ns.document||{},xi.gsap=Fn,(ns.gsapVersions||(ns.gsapVersions=[])).push(Fn.version),R0(Tu||ns.GreenSockGlobals||!ns.gsap&&ns||{}),q0.forEach(Y0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Ha=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ha=0,c=Ga},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,_,v){var w=_?function(y,b,S,x){m(y,b,S,x),d.remove(w)}:m;return d.remove(m),a[v?"unshift":"push"](w),Co(),w},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),Co=function(){return!Ha&&si.wake()},vt={},hb=/^[\d.\-M][\d.\-,\s]/,fb=/["']/g,db=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(fb,"").trim():+c,i=l.substr(a+1).trim();return t},pb=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},mb=function(e){var t=(e+"").split("("),n=vt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[db(t[1])]:pb(e).split(",").map(D0)):vt._CE&&hb.test(e)?vt._CE("",e):n},gb=function(e){return function(t){return 1-e(1-t)}},Rr=function(e,t){return e&&(Kt(e)?e:vt[e]||mb(e))||t},Dr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Yn(e,function(a){vt[a]=xi[a]=r,vt[o=a.toLowerCase()]=n;for(var l in r)vt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=vt[a+"."+l]=r[l]}),r},Z0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Kf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*z1((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Z0(a);return r=Kf/r,l.config=function(c,u){return s(e,c,u)},l},qf=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Z0(n);return i.config=function(r){return s(e,r)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Dr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});vt.Linear.easeNone=vt.none=vt.Linear.easeIn;Dr("Elastic",Xf("in"),Xf("out"),Xf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Dr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Dr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Dr("Circ",function(s){return-(E0(1-s*s)-1)});Dr("Sine",function(s){return s===1?1:-k1(s*U1)+1});Dr("Back",qf("in"),qf("out"),qf());vt.SteppedEase=vt.steps=xi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-It;return function(a){return((i*qa(0,o,a)|0)+r)*n}}};za.ease=vt["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return cd+=s+","+s+"Params,"});pd=function(e,t){this.id=B1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:hd,this.set=t?t.getSetter:Uu},Wa=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ao(this,+t.duration,1,1),this.data=t.data,Vt&&(this._ctx=Vt,Vt.data.push(this)),Ha||si.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Ao(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Co(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ou(this,n),!r._dp||r.parent||O0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&is(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),L0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+y0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+y0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Eo(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Cu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(qa(-Math.abs(this._delay),a,r),i!==!1),Fu(this),Z1(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Co(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(r)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+It){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=qt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&is(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Cu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=q1);var i=bn;return bn=n,fd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),bn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,S0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,S0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ci(this,n),ri(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-It),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-It)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Kt(n)?n:N0,l=function(){var u=i.then;i.then=null,r&&r(),Kt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Fa(this)},s})();vi(Wa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});Dn=(function(s){T0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ri(n.sortChildren),Yt&&is(n.parent||Yt,bs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&U0(bs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return Ba(0,arguments,this),this},t.from=function(i,r,o){return Ba(1,arguments,this),this},t.fromTo=function(i,r,o,a){return Ba(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,Ua(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new en(i,r,Ci(this,o),1),this},t.call=function(i,r,o){return is(this,en.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new en(i,o,Ci(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,Ua(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,d){return a.startAt=o,Ua(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,r,a,l,c,u,d)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qt(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,g,m,_,v,w,y,b,S,x;if(this!==Yt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,w=this._ts,_=!w,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(h=qt(u%m),u===l?(g=this._repeat,h=c):(b=qt(u/m),g=~~b,g&&g===b&&(h=c,g--),h>c&&(h=c)),b=Eo(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),S&&g&1&&(h=c-h,x=1),g!==b&&!this._lock){var M=S&&b&1,I=M===(S&&g&1);if(g<b&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:qt(g*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&_i(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=eb(this,qt(a),qt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!b&&(_i(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,o),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-It);break}}f=p}else{f=this._last;for(var R=i<0?i:h;f;){if(p=f._prev,(f._act||R<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,r,o||bn&&fd(f)),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=R?-It:It);break}}f=p}}if(v&&!r&&(this.pause(),v.render(h>=a?0:-It)._zTime=h>=a?1:-1,this._ts))return this._start=y,Fu(this),this.render(i,r,o);this._onUpdate&&!r&&_i(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&er(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(_i(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(Ts(r)||(r=Ci(this,r,i)),!(i instanceof Wa)){if(Nn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(fn(i))return this.addLabel(i,r);if(Kt(i))i=en.delayedCall(0,i);else return this}return this!==i?is(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ri);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return fn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&Nu(this,i),i===this._recent&&(this._recent=this._last),Cr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Ci(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=en.delayedCall(0,r||Ga,o);return a.data="isPause",this._hasPause=1,is(this,a,Ci(this,i))},t.removePause=function(i){var r=this._first;for(i=Ci(this,i);r;)r._start===i&&r.data==="isPause"&&er(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Js!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Pi(i),l=this._first,c=Ts(r),u;l;)l instanceof en?Y1(l._targets,a)&&(c?(!Js||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Ci(o,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=en.to(o,vi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Ao(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},r));return h?p.render(0):p},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,vi({startAt:{time:Ci(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),M0(this,Ci(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),M0(this,Ci(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=qt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Cr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Cr(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Ri,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,is(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Ao(o,o===Yt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Yt._ts&&(L0(Yt,Cu(i,Yt)),I0=si.frame),si.frame>=x0){x0+=oi.autoSleep||120;var r=Yt._first;if((!r||!r._ts)&&oi.autoSleep&&si._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||si.sleep()}}},e})(Wa);vi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});_b=function(e,t,n,i,r,o,a){var l=new $n(this._pt,e,t,0,1,vd,null,r),c=0,u=0,d,h,f,p,g,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Ro(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(Gf)||[];d=Gf.exec(i);)p=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Lr(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Gf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(od.test(i)||_)&&(l.e=0),this._pt=l,l},md=function(e,t,n,i,r,o,a,l,c,u){Kt(i)&&(i=i(r||0,e,o));var d=e[t],h=n!=="get"?n:Kt(d)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Kt(d)?c?Mb:Q0:xd,p;if(fn(i)&&(~i.indexOf("random(")&&(i=Ro(i)),i.charAt(1)==="="&&(p=Lr(h,i)+(wn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||nd)return!isNaN(h*i)&&i!==""?(p=new $n(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?wb:j0,0,f),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Du(t,i),_b.call(this,e,t,h,i,f,l||oi.stringFilter,c))},xb=function(e,t,n,i,r){if(Kt(e)&&(e=ka(e,r,t,n,i)),!ss(e)||e.style&&e.nodeType||Nn(e)||A0(e))return fn(e)?ka(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=ka(e[a],r,t,n,i);return o},gd=function(e,t,n,i,r,o){var a,l,c,u;if(ii[e]&&(a=new ii[e]).init(r,a.rawVars?t[e]:xb(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new $n(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==wo))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},_d=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:m,w=e._overwrite==="auto"&&!id,y=e.timeline,b=i.easeReverse||d,S,x,M,I,R,N,O,K,D,$,G,z,se;if(y&&(!h||!r)&&(r="none"),e._ease=Rr(r,za.ease),e._rEase=b&&(Rr(b)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(K=m[0]?js(m[0]).harness:0,z=K&&i[K.prop],S=Au(i,ld),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&p?Mu:X1),g._lazy=0),o){if(er(e._startAt=en.set(m,vi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return _i(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(bn||!a&&!f)&&e._startAt.revert(Mu),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(a=!1),M=vi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ri(l),immediateRender:a,stagger:0,parent:_},S),z&&(M[K.prop]=z),er(e._startAt=en.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(bn?e._startAt.revert(Mu):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&ri(l)||l&&!p,x=0;x<m.length;x++){if(R=m[x],O=R._gsap||ud(m)[x]._gsap,e._ptLookup[x]=$={},Jf[O.id]&&Qs.length&&Eu(),G=v===m?x:v.indexOf(R),K&&(D=new K).init(R,z||S,e,G,v)!==!1&&(e._pt=I=new $n(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(W){$[W]=I}),D.priority&&(N=1)),!K||z)for(M in S)ii[M]&&(D=gd(M,S,e,G,R,v))?D.priority&&(N=1):$[M]=I=md.call(e,R,M,"get",S[M],G,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(R,e._op[x]),w&&e._pt&&(Js=e,Yt.killTweensOf(R,$,e.globalTime(t)),se=!e.parent,Js=0),e._pt&&l&&(Jf[O.id]=1)}N&&Sd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!se,h&&t<=0&&y.render(Ri,!0,!0)},vb=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return nd=1,e.vars[t]="+=0",_d(e,a),nd=0,l?Va(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Zt(n)+wn(d.e)),d.b&&(d.b=u.s+wn(d.b))},yb=function(e,t){var n=e[0]?js(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=To({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Sb=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Nn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},ka=function(e,t,n,i,r){return Kt(e)?e.call(t,n,i,r):fn(e)&&~e.indexOf("random(")?Ro(e):e},Pu=cd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",J0={};Yn(Pu+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return J0[s]=1});Pu=Pu.split(",");en=(function(s){T0(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Ua(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||Yt,v=(Nn(n)||A0(n)?Ts(n[0]):"length"in i)?[n]:Pi(n),w,y,b,S,x,M,I,R;if(a._targets=v.length?ud(v):Va("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||Su(c)||Su(u)){i=a.vars;var N=i.easeReverse||i.yoyoEase;if(w=a.timeline=new Dn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),w.kill(),w.parent=w._dp=bs(a),w._start=0,h||Su(c)||Su(u)){if(S=v.length,I=h&&V0(h),ss(h))for(x in h)~Pu.indexOf(x)&&(R||(R={}),R[x]=h[x]);for(y=0;y<S;y++)b=Au(i,J0),b.stagger=0,N&&(b.easeReverse=N),R&&To(b,R),M=v[y],b.duration=+ka(c,bs(a),y,M,v),b.delay=(+ka(u,bs(a),y,M,v)||0)-a._delay,!h&&S===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),w.to(M,b,I?I(y,M,v):0),w._ease=vt.none;w.duration()?c=u=0:a.timeline=0}else if(p){Ua(vi(w.vars.defaults,{ease:"none"})),w._ease=Rr(p.ease||i.ease||"none");var O=0,K,D,$;if(Nn(p))p.forEach(function(G){return w.to(v,G,">")}),w.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||Sb(x,p[x],b,p.easeEach);for(x in b)for(K=b[x].sort(function(G,z){return G.t-z.t}),O=0,y=0;y<K.length;y++)D=K[y],$={ease:D.e,duration:(D.t-(y?K[y-1].t:0))/100*c},$[x]=D.v,w.to(v,$,O),O+=$.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return f===!0&&!id&&(Js=bs(a),Yt.killTweensOf(v),Js=0),is(_,bs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===qt(_._time)&&ri(d)&&J1(bs(a))&&_.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&U0(bs(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-It&&!u?l:i<It?0:i,h,f,p,g,m,_,v,w;if(!c)j1(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,w=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(h=qt(d%g),d===l?(p=this._repeat,h=c):(m=qt(d/g),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),_=this._yoyo&&p&1,_&&(h=c-h),m=Eo(this._tTime,g),h===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(qt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(B0(this,u?i:h,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var b=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(_i(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;w&&w.render(i<0?i:w._dur*w._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Qf(this,i,r,o),_i(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&_i(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Qf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&er(this,1),!r&&!(u&&!a)&&(d||a||_)&&(_i(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){Ha||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||_d(this,c),u=this._ease(c/this._dur),vb(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(Ou(this,0),this.parent||F0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!bn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Js&&Js.vars.overwrite!==!0)._first||Fa(this),this.parent&&o!==this.timeline.totalDuration()&&Ao(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Pi(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,g,m,_;if((!r||r==="all")&&K1(a,l))return r==="all"&&(this._pt=0),Fa(this);for(d=this._op=this._op||[],r!=="all"&&(fn(r)&&(g={},Yn(r,function(v){return g[v]=1}),r=g),r=yb(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],r==="all"?(d[_]=r,p=h,f={}):(f=d[_]=d[_]||{},p=r);for(g in p)m=h&&h[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Nu(this,m,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Fa(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Ba(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return Ba(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Yt.killTweensOf(i,r,o)},e})(Wa);vi(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(s){en[s]=function(){var e=new Dn,t=jf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});xd=function(e,t,n){return e[t]=n},Q0=function(e,t,n){return e[t](n)},Mb=function(e,t,n,i){return e[t](i.fp,n)},bb=function(e,t,n){return e.setAttribute(t,n)},Uu=function(e,t){return Kt(e[t])?Q0:Lu(e[t])&&e.setAttribute?bb:xd},j0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},wb=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},vd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},yd=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Tb=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},Eb=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Nu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Ab=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Sd=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},$n=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||j0,this.d=l||this,this.set=c||xd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Ab,this.m=n,this.mt=r,this.tween=i},s})();Yn(cd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ld[s]=1});xi.TweenMax=xi.TweenLite=en;xi.TimelineLite=xi.TimelineMax=Dn;Yt=new Dn({sortChildren:!1,defaults:za,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=dd;Pr=[],wu={},Cb=[],w0=0,Rb=0,Yf=function(e){return(wu[e]||Cb).map(function(t){return t()})},Xa=function(){var e=Date.now(),t=[];e-w0>2&&(Yf("matchMediaInit"),Pr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ns.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Yf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),w0=e,Yf("matchMedia"))},eg=(function(){function s(t,n){this.selector=n&&ed(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Rb++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Kt(n)&&(r=i,i=n,n=Kt);var o=this,a=function(){var c=Vt,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=ed(r)),Vt=o,d=i.apply(o,arguments),Kt(d)&&o._r.push(d),Vt=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Kt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Vt;Vt=null,n(this),Vt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof en&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Pr.length;o--;)Pr[o].id===this.id&&Pr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Xa):a.removeEventListener("change",Xa)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Pb=(function(){function s(t){this.contexts=[],this.scope=t,Vt&&Vt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){ss(n)||(n={matches:n});var o=new eg(0,r||this.scope),a=o.conditions={},l,c,u;Vt&&!o.selector&&(o.selector=Vt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ns.matchMedia(n[c]),l&&(Pr.indexOf(o)<0&&Pr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Xa):l.addEventListener("change",Xa),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Iu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Y0(i)})},timeline:function(e){return new Dn(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,n,i){fn(e)&&(e=Pi(e)[0]);var r=js(e||{}).get,o=n?N0:D0;return n==="native"&&(n=""),e&&(t?o((ii[t]&&ii[t].get||r)(e,t,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Pi(e),e.length>1){var i=e.map(function(u){return Fn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var o=ii[t],a=js(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;wo._pt=0,d.init(e,n?u+n:u,wo,0,[e]),d.render(1,d),wo._pt&&yd(1,wo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Fn.to(e,vi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Rr(e.ease,za.ease)),v0(za,e||{})},config:function(e){return v0(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!xi[a]&&Va(t+" effect requires "+a+" plugin.")}),Hf[t]=function(a,l,c){return n(Pi(a),vi(l||{},r),c)},o&&(Dn.prototype[t]=function(a,l,c){return this.add(Hf[t](a,ss(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){vt[e]=Rr(t)},parseEase:function(e,t){return arguments.length?Rr(e,t):vt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Dn(e),i,r;for(n.smoothChildTiming=ri(e.smoothChildTiming),Yt.remove(n),n._dp=0,n._time=n._tTime=Yt._time,i=Yt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof en&&i.vars.onComplete===i._targets[0]))&&is(n,i,i._start-i._delay),i=r;return is(Yt,n,0),n},context:function(e,t){return e?new eg(e,t):Vt},matchMedia:function(e){return new Pb(e)},matchMediaRefresh:function(){return Pr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Xa()},addEventListener:function(e,t){var n=wu[e]||(wu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=wu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:ab,wrapYoyo:lb,distribute:V0,random:H0,snap:G0,normalize:ob,getUnit:wn,clamp:nb,splitColor:$0,toArray:Pi,selector:ed,mapRange:X0,pipe:sb,unitize:rb,interpolate:cb,shuffle:z0},install:R0,effects:Hf,ticker:si,updateRoot:Dn.updateRoot,plugins:ii,globalTimeline:Yt,core:{PropTween:$n,globals:P0,Tween:en,Timeline:Dn,Animation:Wa,getCache:js,_removeLinkedListItem:Nu,reverting:function(){return bn},context:function(e){return e&&Vt&&(Vt.data.push(e),e._ctx=Vt),Vt},suppressOverwrites:function(e){return id=e}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Iu[s]=en[s]});si.add(Dn.updateRoot);wo=Iu.to({},{duration:0});Ib=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Lb=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Ib(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},$f=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(fn(r)&&(l={},Yn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Lb(a,r)}}}},Fn=Iu.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)bn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},$f("roundProps",td),$f("modifiers"),$f("snap",G0))||Iu;en.version=Dn.version=Fn.version="3.15.1";C0=1;sd()&&Co();Db=vt.Power0,Nb=vt.Power1,Fb=vt.Power2,Ob=vt.Power3,Ub=vt.Power4,Bb=vt.Linear,kb=vt.Quad,zb=vt.Cubic,Vb=vt.Quart,Gb=vt.Quint,Hb=vt.Strong,Wb=vt.Elastic,Xb=vt.Back,qb=vt.SteppedEase,Yb=vt.Bounce,$b=vt.Sine,Kb=vt.Expo,Zb=vt.Circ});var tg,nr,Io,Cd,Ur,Jb,ng,Rd,Qb,As,Or,Lo,Po,ig,Pd,jb,ew,rs,wd,tw,nw,iw,sw,hg,fg,rw,ow,aw,lw,cw,uw,$t,ai,hw,dg,fw,pg,mg,Td,yi,sg,Do,Ed,rg,og,gg,_g,sr,ir,ag,dw,rr,Es,pw,lg,mw,gw,Bu,$a,xg,vg,cg,Id,Ad,Ka,ku,bd,_w,Nr,Ya,Fr,yg,xw,vw,ug,yw,Ld,Sg=Hn(()=>{Md();Qb=function(){return typeof window<"u"},As={},Or=180/Math.PI,Lo=Math.PI/180,Po=Math.atan2,ig=1e8,Pd=/([A-Z])/g,jb=/(left|right|width|margin|padding|x)/i,ew=/[\s,\(]\S/,rs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},wd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},iw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},hg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},fg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},rw=function(e,t,n){return e.style[t]=n},ow=function(e,t,n){return e.style.setProperty(t,n)},aw=function(e,t,n){return e._gsap[t]=n},lw=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},cw=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},uw=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},$t="transform",ai=$t+"Origin",hw=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in As&&r){if(this.tfm=this.tfm||{},e!=="transform")e=rs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Es(i,a)}):this.tfm[e]=o.x?o[e]:Es(i,e),e===ai&&(this.tfm.zOrigin=o.zOrigin);else return rs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf($t)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,t,"")),e=$t}(r||t)&&this.props.push(e,t,r[e])},dg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},fw=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Pd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Rd(),(!r||!r.isStart)&&!n[$t]&&(dg(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},pg=function(e,t){var n={target:e,props:[],revert:fw,save:hw};return e._gsap||Fn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Td=function(e,t){var n=nr.createElementNS?nr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):nr.createElement(e);return n&&n.style?n:nr.createElement(e)},yi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Pd,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Do(t)||t,1)||""},sg="O,Moz,ms,Ms,Webkit".split(","),Do=function(e,t,n){var i=t||Ur,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(sg[o]+e in r););return o<0?null:(o===3?"ms":o>=0?sg[o]:"")+e},Ed=function(){Qb()&&window.document&&(tg=window,nr=tg.document,Io=nr.documentElement,Ur=Td("div")||{style:{}},Jb=Td("div"),$t=Do($t),ai=$t+"Origin",Ur.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",mg=!!Do("perspective"),Rd=Fn.core.reverting,Cd=1)},rg=function(e){var t=e.ownerSVGElement,n=Td("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Io.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Io.removeChild(n),r},og=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},gg=function(e){var t,n;try{t=e.getBBox()}catch{t=rg(e),n=1}return t&&(t.width||t.height)||n||(t=rg(e)),t&&!t.width&&!t.x&&!t.y?{x:+og(e,["x","cx","x1"])||0,y:+og(e,["y","cy","y1"])||0,width:0,height:0}:t},_g=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&gg(e))},sr=function(e,t){if(t){var n=e.style,i;t in As&&t!==ai&&(t=$t),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Pd,"-$1").toLowerCase())):n.removeAttribute(t)}},ir=function(e,t,n,i,r,o){var a=new $n(e._pt,t,n,0,1,o?fg:hg);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},ag={deg:1,rad:1,turn:1},dw={grid:1,flex:1},rr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Ur.style,l=jb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,g,m,_;if(i===o||!r||ag[i]||ag[o])return r;if(o!=="px"&&!h&&(r=s(e,t,n,"px")),_=e.getCTM&&_g(e),(f||o==="%")&&(As[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],Zt(f?r/p*d:r/100*p);if(a[l?"width":"height"]=d+(h?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===nr||!g.appendChild)&&(g=nr.body),m=g._gsap,m&&f&&m.width&&l&&m.time===si.time&&!m.uncache)return Zt(r/m.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,p=e[u],v?e.style[t]=v:sr(e,t)}else(f||o==="%")&&!dw[yi(g,"display")]&&(a.position=yi(e,"position")),g===e&&(a.position="static"),g.appendChild(Ur),p=Ur[u],g.removeChild(Ur),a.position="absolute";return l&&f&&(m=js(g),m.time=si.time,m.width=g[u]),Zt(h?p*r/d:p&&r?d/p*r:0)},Es=function(e,t,n,i){var r;return Cd||Ed(),t in rs&&t!=="transform"&&(t=rs[t],~t.indexOf(",")&&(t=t.split(",")[0])),As[t]&&t!=="transform"?(r=Ka(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ku(yi(e,ai))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Bu[t]&&Bu[t](e,t,n)||yi(e,t)||hd(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?rr(e,t,r,n)+n:r},pw=function(e,t,n,i){if(!n||n==="none"){var r=Do(t,e,1),o=r&&yi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=yi(e,"borderTopColor"))}var a=new $n(this._pt,e.style,t,0,1,vd),l=0,c=0,u,d,h,f,p,g,m,_,v,w,y,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=yi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=yi(e,t)||i,g?e.style[t]=g:sr(e,t)),u=[n,i],dd(u),n=u[0],i=u[1],h=n.match(Ir)||[],b=i.match(Ir)||[],b.length){for(;d=Ir.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=h[c++]||"")&&(f=parseFloat(g)||0,y=g.substr((f+"").length),m.charAt(1)==="="&&(m=Lr(f,m)+y),_=parseFloat(m),w=m.substr((_+"").length),l=Ir.lastIndex-w.length,w||(w=w||oi.units[t]||y,l===i.length&&(i+=w,a.e+=w)),y!==w&&(f=rr(e,t,g,w)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?fg:hg;return od.test(i)&&(a.e=0),this._pt=a,a},lg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},mw=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=lg[n]||n,t[1]=lg[i]||i,t.join(" ")},gw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],As[a]&&(l=1,a=a==="transformOrigin"?ai:$t),sr(n,a);l&&(sr(n,$t),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ka(n,1),o.uncache=1,dg(i)))}},Bu={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new $n(e._pt,t,n,0,0,gw);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},$a=[1,0,0,1,0,0],xg={},vg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},cg=function(e){var t=yi(e,$t);return vg(t)?$a:t.substr(7).match(rd).map(Zt)},Id=function(e,t){var n=e._gsap||js(e),i=e.style,r=cg(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?$a:r):(r===$a&&!e.offsetParent&&e!==Io&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Io.appendChild(e)),r=cg(e),l?i.display=l:sr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Io.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Ad=function(e,t,n,i,r,o){var a=e._gsap,l=r||Id(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],w=t.split(" "),y=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,x,M,I;n?l!==$a&&(x=f*m-p*g)&&(M=y*(m/x)+b*(-g/x)+(g*v-m*_)/x,I=y*(-p/x)+b*(f/x)-(f*v-p*_)/x,y=M,b=I):(S=gg(e),y=S.x+(~w[0].indexOf("%")?y/100*S.width:y),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(_=y-c,v=b-u,a.xOffset=d+(_*f+v*g)-_,a.yOffset=h+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ai]="0px 0px",o&&(ir(o,a,"xOrigin",c,y),ir(o,a,"yOrigin",u,b),ir(o,a,"xOffset",d,a.xOffset),ir(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+b)},Ka=function(e,t){var n=e._gsap||new pd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=yi(e,ai)||"0",u,d,h,f,p,g,m,_,v,w,y,b,S,x,M,I,R,N,O,K,D,$,G,z,se,W,L,j,be,Fe,ne,_e;return u=d=h=g=m=_=v=w=y=0,f=p=1,n.svg=!!(e.getCTM&&_g(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[$t]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$t]!=="none"?l[$t]:"")),i.scale=i.rotate=i.translate="none"),x=Id(e,n.svg),n.svg&&(n.uncache?(se=e.getBBox(),c=n.xOrigin-se.x+"px "+(n.yOrigin-se.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),Ad(e,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,x)),b=n.xOrigin||0,S=n.yOrigin||0,x!==$a&&(N=x[0],O=x[1],K=x[2],D=x[3],u=$=x[4],d=G=x[5],x.length===6?(f=Math.sqrt(N*N+O*O),p=Math.sqrt(D*D+K*K),g=N||O?Po(O,N)*Or:0,v=K||D?Po(K,D)*Or+g:0,v&&(p*=Math.abs(Math.cos(v*Lo))),n.svg&&(u-=b-(b*N+S*K),d-=S-(b*O+S*D))):(_e=x[6],Fe=x[7],L=x[8],j=x[9],be=x[10],ne=x[11],u=x[12],d=x[13],h=x[14],M=Po(_e,be),m=M*Or,M&&(I=Math.cos(-M),R=Math.sin(-M),z=$*I+L*R,se=G*I+j*R,W=_e*I+be*R,L=$*-R+L*I,j=G*-R+j*I,be=_e*-R+be*I,ne=Fe*-R+ne*I,$=z,G=se,_e=W),M=Po(-K,be),_=M*Or,M&&(I=Math.cos(-M),R=Math.sin(-M),z=N*I-L*R,se=O*I-j*R,W=K*I-be*R,ne=D*R+ne*I,N=z,O=se,K=W),M=Po(O,N),g=M*Or,M&&(I=Math.cos(M),R=Math.sin(M),z=N*I+O*R,se=$*I+G*R,O=O*I-N*R,G=G*I-$*R,N=z,$=se),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=Zt(Math.sqrt(N*N+O*O+K*K)),p=Zt(Math.sqrt(G*G+_e*_e)),M=Po($,G),v=Math.abs(M)>2e-4?M*Or:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(z=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!vg(yi(e,$t)),z&&e.setAttribute("transform",z))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Zt(f),n.scaleY=Zt(p),n.rotation=Zt(g)+a,n.rotationX=Zt(m)+a,n.rotationY=Zt(_)+a,n.skewX=v+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ai]=ku(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?xw:mg?yg:_w,n.uncache=0,n},ku=function(e){return(e=e.split(" "))[0]+" "+e[1]},bd=function(e,t,n){var i=wn(t);return Zt(parseFloat(t)+parseFloat(rr(e,"x",n+"px",i)))+i},_w=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,yg(e,t)},Nr="0deg",Ya="0px",Fr=") ",yg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,w=n.zOrigin,y="",b=_==="auto"&&e&&e!==1||_===!0;if(w&&(d!==Nr||u!==Nr)){var S=parseFloat(u)*Lo,x=Math.sin(S),M=Math.cos(S),I;S=parseFloat(d)*Lo,I=Math.cos(S),o=bd(v,o,x*I*-w),a=bd(v,a,-Math.sin(S)*-w),l=bd(v,l,M*I*-w+w)}m!==Ya&&(y+="perspective("+m+Fr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(b||o!==Ya||a!==Ya||l!==Ya)&&(y+=l!==Ya||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Fr),c!==Nr&&(y+="rotate("+c+Fr),u!==Nr&&(y+="rotateY("+u+Fr),d!==Nr&&(y+="rotateX("+d+Fr),(h!==Nr||f!==Nr)&&(y+="skew("+h+", "+f+Fr),(p!==1||g!==1)&&(y+="scale("+p+", "+g+Fr),v.style[$t]=y||"translate(0, 0)"},xw=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,w=parseFloat(o),y=parseFloat(a),b,S,x,M,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Lo,c*=Lo,b=Math.cos(l)*d,S=Math.sin(l)*d,x=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=Lo,I=Math.tan(c-u),I=Math.sqrt(1+I*I),x*=I,M*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),b*=I,S*=I)),b=Zt(b),S=Zt(S),x=Zt(x),M=Zt(M)):(b=d,M=h,S=x=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=rr(f,"x",o,"px"),y=rr(f,"y",a,"px")),(p||g||m||_)&&(w=Zt(w+p-(p*b+g*x)+m),y=Zt(y+g-(p*S+g*M)+_)),(i||r)&&(I=f.getBBox(),w=Zt(w+i/100*I.width),y=Zt(y+r/100*I.height)),I="matrix("+b+","+S+","+x+","+M+","+w+","+y+")",f.setAttribute("transform",I),v&&(f.style[$t]=I)},vw=function(e,t,n,i,r){var o=360,a=fn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Or:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*ig)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*ig)%o-~~(c/o)*o)),e._pt=h=new $n(e._pt,t,n,i,c,tw),h.e=u,h.u="deg",e._props.push(n),h},ug=function(e,t){for(var n in t)e[n]=t[n];return e},yw=function(e,t,n){var i=ug({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[$t]=t,a=Ka(n,1),sr(n,$t),n.setAttribute("transform",c)):(c=getComputedStyle(n)[$t],o[$t]=t,a=Ka(n,1),o[$t]=c);for(l in As)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(f=wn(c),p=wn(u),d=f!==p?rr(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new $n(e._pt,a,l,d,h-d,wd),e._pt.u=p||0,e._props.push(l));ug(a,i)};Yn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Bu[e>1?"border"+s:s]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return Es(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,g){return f[p]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,f,d)}});Ld={name:"css",register:Ed,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,h,f,p,g,m,_,v,w,y,b,S,x,M,I;Cd||Ed(),this.styles=this.styles||pg(e),M=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ii[g]&&gd(g,t,n,i,e,r)))){if(f=typeof u,p=Bu[g],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Ro(u)),p)p(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",ws.lastIndex=0,ws.test(c)||(m=wn(c),_=wn(u),_?m!==_&&(c=rr(e,g,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,i,r,0,0,g),o.push(g),M.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],fn(c)&&~c.indexOf("random(")&&(c=Ro(c)),wn(c+"")||c==="auto"||(c+=oi.units[g]||wn(Es(e,g))||""),(c+"").charAt(1)==="="&&(c=Es(e,g))):c=Es(e,g),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in rs&&(g==="autoAlpha"&&(h===1&&Es(e,"visibility")==="hidden"&&d&&(h=0),M.push("visibility",0,a.visibility),ir(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=rs[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in As,w){if(this.styles.save(g),I=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=yi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=yi(e,"perspective"),R?e.style.perspective=R:sr(e,"perspective")}d=parseFloat(u)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Ka(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new $n(this._pt,a,$t,0,1,b.renderTransform,b,0,-1),y.dep=1),g==="scale")this._pt=new $n(this._pt,b,"scaleY",b.scaleY,(v?Lr(b.scaleY,v+d):d)-b.scaleY||0,wd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(ai,0,a[ai]),u=mw(u),b.svg?Ad(e,u,0,S,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==b.zOrigin&&ir(this,b,"zOrigin",b.zOrigin,_),ir(this,a,g,ku(c),ku(u)));continue}else if(g==="svgOrigin"){Ad(e,u,1,S,0,this);continue}else if(g in xg){vw(this,b,g,h,v?Lr(h,v+u):u);continue}else if(g==="smoothOrigin"){ir(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){yw(this,u,e);continue}}else g in a||(g=Do(g)||g);if(w||(d||d===0)&&(h||h===0)&&!ew.test(u)&&g in a)m=(c+"").substr((h+"").length),d||(d=0),_=wn(u)||(g in oi.units?oi.units[g]:m),m!==_&&(h=rr(e,g,c,_)),this._pt=new $n(this._pt,w?b:a,g,h,(v?Lr(h,v+d):d)-h,!w&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?sw:wd),this._pt.u=_||0,w&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=iw):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=nw);else if(g in a)pw.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,i,r);else if(g!=="parseTransform"){Du(g,u);continue}w||(g in a?M.push(g,0,a[g]):typeof e[g]=="function"?M.push(g,2,e[g]()):M.push(g,1,c||e[g])),o.push(g)}}x&&Sd(this)},render:function(e,t){if(t.tween._time||!Rd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Es,aliases:rs,getSetter:function(e,t,n){var i=rs[t];return i&&i.indexOf(",")<0&&(t=i),t in As&&t!==ai&&(e._gsap.x||Es(e,"x"))?n&&ng===n?t==="scale"?lw:aw:(ng=n||{})&&(t==="scale"?cw:uw):e.style&&!Lu(e.style[t])?rw:~t.indexOf("-")?ow:Uu(e,t)},core:{_removeProperty:sr,_getMatrix:Id}};Fn.utils.checkPrefix=Do;Fn.core.getStyleSaver=pg;(function(s,e,t,n){var i=Yn(s+","+e+","+t,function(r){As[r]=1});Yn(e,function(r){oi.units[r]="deg",xg[r]=1}),rs[i[13]]=s+","+e,Yn(n,function(r){var o=r.split(":");rs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){oi.units[s]="px"});Fn.registerPlugin(Ld)});var zu,AR,Mg=Hn(()=>{Md();Sg();zu=Fn.registerPlugin(Ld)||Fn,AR=zu.core.Tween});function bg(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Sw(s,e,t){return e&&bg(s.prototype,e),t&&bg(s,t),s}var Tn,Hu,Mw,li,or,ar,Fo,Tg,Br,Oo,Eg,Cs,Xi,Ag,Cg,Rg,No,ot,qi,Ja,Dd,bw,Ps,Qa,Zn,Kn,Vu,Gu,Nd,Wu,On,on,Jn,ww,Rs,Xu,Za,wg,Pg,Ig,Jt,Lg=Hn(()=>{Cg=function(){return Tn||typeof window<"u"&&(Tn=window.gsap)&&Tn.registerPlugin&&Tn},Rg=1,No=[],ot=[],qi=[],Ja=Date.now,Dd=function(e,t){return t},bw=function(){var e=Oo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ot),i.push.apply(i,qi),ot=n,qi=i,Dd=function(o,a){return t[o](a)}},Ps=function(e,t){return~qi.indexOf(e)&&qi[qi.indexOf(e)+1][t]},Qa=function(e){return!!~Eg.indexOf(e)},Zn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Kn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Vu="scrollLeft",Gu="scrollTop",Nd=function(){return Cs&&Cs.isPressed||ot.cache++},Wu=function(e,t){var n=function i(r){if(r||r===0){Rg&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var o=Cs&&Cs.isPressed;r=i.v=Math.round(r)||(Cs&&Cs.iOS?1:0),e(r),i.cacheID=ot.cache,o&&Dd("ss",r)}else(t||ot.cache!==i.cacheID||Dd("ref"))&&(i.cacheID=ot.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:Vu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Wu(function(s){return arguments.length?li.scrollTo(s,on.sc()):li.pageXOffset||or[Vu]||ar[Vu]||Fo[Vu]||0})},on={s:Gu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Wu(function(s){return arguments.length?li.scrollTo(On.sc(),s):li.pageYOffset||or[Gu]||ar[Gu]||Fo[Gu]||0})},Jn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Tn.utils.toArray)(e)[0]||(typeof e=="string"&&Tn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},ww=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Rs=function(e,t){var n=t.s,i=t.sc;Qa(e)&&(e=or.scrollingElement||ar);var r=ot.indexOf(e),o=i===on.sc?1:2;!~r&&(r=ot.push(e)-1),ot[r+o]||Zn(e,"scroll",Nd);var a=ot[r+o],l=a||(ot[r+o]=Wu(Ps(e,n),!0)||(Qa(e)?i:Wu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Tn.getProperty(e,"scrollBehavior")==="smooth"),l},Xu=function(e,t,n){var i=e,r=e,o=Ja(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=Ja();g||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},h=function(p){var g=a,m=r,_=Ja();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:u,reset:d,getVelocity:h}},Za=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},wg=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Pg=function(){Oo=Tn.core.globals().ScrollTrigger,Oo&&Oo.core&&bw()},Ig=function(e){return Tn=e||Cg(),!Hu&&Tn&&typeof document<"u"&&document.body&&(li=window,or=document,ar=or.documentElement,Fo=or.body,Eg=[li,or,ar,Fo],Mw=Tn.utils.clamp,Ag=Tn.core.context||function(){},Br="onpointerenter"in Fo?"pointer":"mouse",Tg=Jt.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xi=Jt.eventTypes=("ontouchstart"in ar?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ar?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Rg=0},500),Hu=1),Oo||Pg(),Hu};On.op=on;ot.cache=0;Jt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){Hu||Ig(Tn)||console.warn("Please gsap.registerPlugin(Observer)"),Oo||Pg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,w=n.onPress,y=n.onRelease,b=n.onRight,S=n.onLeft,x=n.onUp,M=n.onDown,I=n.onChangeX,R=n.onChangeY,N=n.onChange,O=n.onToggleX,K=n.onToggleY,D=n.onHover,$=n.onHoverEnd,G=n.onMove,z=n.ignoreCheck,se=n.isNormalizer,W=n.onGestureStart,L=n.onGestureEnd,j=n.onWheel,be=n.onEnable,Fe=n.onDisable,ne=n.onClick,_e=n.scrollSpeed,we=n.capture,Ae=n.allowClicks,ye=n.lockAxis,Le=n.onLockAxis;this.target=a=Jn(a)||ar,this.vars=n,f&&(f=Tn.utils.toArray(f)),i=i||1e-9,r=r||0,p=p||1,_e=_e||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(Fo).lineHeight)||22);var yt,Ie,Ve,Ne,ke,ht,ut,ee=this,Ze=0,Nt=0,ft=n.passive||!u&&n.passive!==!1,je=Rs(a,On),Tt=Rs(a,on),Et=je(),V=Tt(),dt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Xi[0]==="pointerdown",at=Qa(a),Ge=a.ownerDocument||or,Se=[0,0,0],Xe=[0,0,0],De=0,ze=function(){return De=Ja()},P=function(A,Q){return(ee.event=A)&&f&&ww(A.target,f)||Q&&dt&&A.pointerType!=="touch"||z&&z(A,Q)},T=function(){ee._vx.reset(),ee._vy.reset(),Ie.pause(),d&&d(ee)},Y=function(){var A=ee.deltaX=wg(Se),Q=ee.deltaY=wg(Xe),X=Math.abs(A)>=i,ce=Math.abs(Q)>=i;N&&(X||ce)&&N(ee,A,Q,Se,Xe),X&&(b&&ee.deltaX>0&&b(ee),S&&ee.deltaX<0&&S(ee),I&&I(ee),O&&ee.deltaX<0!=Ze<0&&O(ee),Ze=ee.deltaX,Se[0]=Se[1]=Se[2]=0),ce&&(M&&ee.deltaY>0&&M(ee),x&&ee.deltaY<0&&x(ee),R&&R(ee),K&&ee.deltaY<0!=Nt<0&&K(ee),Nt=ee.deltaY,Xe[0]=Xe[1]=Xe[2]=0),(Ne||Ve)&&(G&&G(ee),Ve&&(m&&Ve===1&&m(ee),v&&v(ee),Ve=0),Ne=!1),ht&&!(ht=!1)&&Le&&Le(ee),ke&&(j(ee),ke=!1),yt=0},he=function(A,Q,X){Se[X]+=A,Xe[X]+=Q,ee._vx.update(A),ee._vy.update(Q),c?yt||(yt=requestAnimationFrame(Y)):Y()},le=function(A,Q){ye&&!ut&&(ee.axis=ut=Math.abs(A)>Math.abs(Q)?"x":"y",ht=!0),ut!=="y"&&(Se[2]+=A,ee._vx.update(A,!0)),ut!=="x"&&(Xe[2]+=Q,ee._vy.update(Q,!0)),c?yt||(yt=requestAnimationFrame(Y)):Y()},xe=function(A){if(!P(A,1)){A=Za(A,u);var Q=A.clientX,X=A.clientY,ce=Q-ee.x,U=X-ee.y,de=ee.isDragging;ee.x=Q,ee.y=X,(de||(ce||U)&&(Math.abs(ee.startX-Q)>=r||Math.abs(ee.startY-X)>=r))&&(Ve||(Ve=de?2:1),de||(ee.isDragging=!0),le(ce,U))}},ve=ee.onPress=function(fe){P(fe,1)||fe&&fe.button||(ee.axis=ut=null,Ie.pause(),ee.isPressed=!0,fe=Za(fe),Ze=Nt=0,ee.startX=ee.x=fe.clientX,ee.startY=ee.y=fe.clientY,ee._vx.reset(),ee._vy.reset(),Zn(se?a:Ge,Xi[1],xe,ft,!0),ee.deltaX=ee.deltaY=0,w&&w(ee))},J=ee.onRelease=function(fe){if(!P(fe,1)){Kn(se?a:Ge,Xi[1],xe,!0);var A=!isNaN(ee.y-ee.startY),Q=ee.isDragging,X=Q&&(Math.abs(ee.x-ee.startX)>3||Math.abs(ee.y-ee.startY)>3),ce=Za(fe);!X&&A&&(ee._vx.reset(),ee._vy.reset(),u&&Ae&&Tn.delayedCall(.08,function(){if(Ja()-De>300&&!fe.defaultPrevented){if(fe.target.click)fe.target.click();else if(Ge.createEvent){var U=Ge.createEvent("MouseEvents");U.initMouseEvent("click",!0,!0,li,1,ce.screenX,ce.screenY,ce.clientX,ce.clientY,!1,!1,!1,!1,0,null),fe.target.dispatchEvent(U)}}})),ee.isDragging=ee.isGesturing=ee.isPressed=!1,d&&Q&&!se&&Ie.restart(!0),Ve&&Y(),_&&Q&&_(ee),y&&y(ee,X)}},oe=function(A){return A.touches&&A.touches.length>1&&(ee.isGesturing=!0)&&W(A,ee.isDragging)},ge=function(){return(ee.isGesturing=!1)||L(ee)},F=function(A){if(!P(A)){var Q=je(),X=Tt();he((Q-Et)*_e,(X-V)*_e,1),Et=Q,V=X,d&&Ie.restart(!0)}},re=function(A){if(!P(A)){A=Za(A,u),j&&(ke=!0);var Q=(A.deltaMode===1?l:A.deltaMode===2?li.innerHeight:1)*p;he(A.deltaX*Q,A.deltaY*Q,0),d&&!se&&Ie.restart(!0)}},ie=function(A){if(!P(A)){var Q=A.clientX,X=A.clientY,ce=Q-ee.x,U=X-ee.y;ee.x=Q,ee.y=X,Ne=!0,d&&Ie.restart(!0),(ce||U)&&le(ce,U)}},Te=function(A){ee.event=A,D(ee)},pe=function(A){ee.event=A,$(ee)},Me=function(A){return P(A)||Za(A,u)&&ne(ee)};Ie=ee._dc=Tn.delayedCall(h||.25,T).pause(),ee.deltaX=ee.deltaY=0,ee._vx=Xu(0,50,!0),ee._vy=Xu(0,50,!0),ee.scrollX=je,ee.scrollY=Tt,ee.isDragging=ee.isGesturing=ee.isPressed=!1,Ag(this),ee.enable=function(fe){return ee.isEnabled||(Zn(at?Ge:a,"scroll",Nd),o.indexOf("scroll")>=0&&Zn(at?Ge:a,"scroll",F,ft,we),o.indexOf("wheel")>=0&&Zn(a,"wheel",re,ft,we),(o.indexOf("touch")>=0&&Tg||o.indexOf("pointer")>=0)&&(Zn(a,Xi[0],ve,ft,we),Zn(Ge,Xi[2],J),Zn(Ge,Xi[3],J),Ae&&Zn(a,"click",ze,!0,!0),ne&&Zn(a,"click",Me),W&&Zn(Ge,"gesturestart",oe),L&&Zn(Ge,"gestureend",ge),D&&Zn(a,Br+"enter",Te),$&&Zn(a,Br+"leave",pe),G&&Zn(a,Br+"move",ie)),ee.isEnabled=!0,ee.isDragging=ee.isGesturing=ee.isPressed=Ne=Ve=!1,ee._vx.reset(),ee._vy.reset(),Et=je(),V=Tt(),fe&&fe.type&&ve(fe),be&&be(ee)),ee},ee.disable=function(){ee.isEnabled&&(No.filter(function(fe){return fe!==ee&&Qa(fe.target)}).length||Kn(at?Ge:a,"scroll",Nd),ee.isPressed&&(ee._vx.reset(),ee._vy.reset(),Kn(se?a:Ge,Xi[1],xe,!0)),Kn(at?Ge:a,"scroll",F,we),Kn(a,"wheel",re,we),Kn(a,Xi[0],ve,we),Kn(Ge,Xi[2],J),Kn(Ge,Xi[3],J),Kn(a,"click",ze,!0),Kn(a,"click",Me),Kn(Ge,"gesturestart",oe),Kn(Ge,"gestureend",ge),Kn(a,Br+"enter",Te),Kn(a,Br+"leave",pe),Kn(a,Br+"move",ie),ee.isEnabled=ee.isPressed=ee.isDragging=!1,Fe&&Fe(ee))},ee.kill=ee.revert=function(){ee.disable();var fe=No.indexOf(ee);fe>=0&&No.splice(fe,1),Cs===ee&&(Cs=0)},No.push(ee),se&&Qa(a)&&(Cs=ee),ee.enable(g)},Sw(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Jt.version="3.15.1";Jt.create=function(s){return new Jt(s)};Jt.register=Ig;Jt.getAll=function(){return No.slice()};Jt.getById=function(s){return No.filter(function(e){return e.vars.id===s})[0]};Cg()&&Tn.registerPlugin(Jt)});var Oe,zo,ct,Rt,bi,Ct,$d,ah,hl,rl,el,qu,Un,uh,Vd,jn,Dg,Ng,Vo,Zg,Fd,Jg,Qn,Gd,Qg,jg,lr,Hd,Kd,Go,Zd,cr,Wd,Od,Yu,Bn,Ud,Di,tl,Fg,Og,Tw,Ug,Bg,os,nl,e_,t_,Wr,n_,i_,Ew,Aw,as,$u,Mi,kn,il,kr,ja,Uo,Bo,s_,r_,Jd,Qd,Vr,Gr,ol,al,ll,cl,an,Ii,Wo,jd,dn,Li,Cw,kg,Is,lh,o_,Rw,ep,Pw,Ku,yn,vn,Zu,zg,Ju,ch,nh,Qu,ih,lt,Xd,fl,Vg,ko,Bd,sl,Xr,Iw,a_,qr,Si,l_,c_,tp,u_,ei,Hr,Gg,Lw,h_,Hg,zr,qd,sh,ul,Ls,Yd,rh,Dw,kd,Nw,Ho,ju,Fw,oh,Wg,Ow,Xg,f_,eh,qg,it,Yg,zd,th,Uw,d_,Bw,$g,Kg,kw,p_=Hn(()=>{Lg();Yu=1,Bn=Date.now,Ud=Bn(),Di=0,tl=0,Fg=function(e,t,n){var i=Mi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Og=function(e,t){return t&&(!Mi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Tw=function s(){return tl&&requestAnimationFrame(s)},Ug=function(){return uh=1},Bg=function(){return uh=0},os=function(e){return e},nl=function(e){return Math.round(e*1e5)/1e5||0},e_=function(){return typeof window<"u"},t_=function(){return Oe||e_()&&(Oe=window.gsap)&&Oe.registerPlugin&&Oe},Wr=function(e){return!!~$d.indexOf(e)},n_=function(e){return(e==="Height"?Zd:ct["inner"+e])||bi["client"+e]||Ct["client"+e]},i_=function(e){return Ps(e,"getBoundingClientRect")||(Wr(e)?function(){return oh.width=ct.innerWidth,oh.height=Zd,oh}:function(){return Is(e)})},Ew=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Ps(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?n_(r):e["client"+r])||0}},Aw=function(e,t){return!t||~qi.indexOf(e)?i_(e):function(){return oh}},as=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ps(e,n))?o()-i_(e)()[r]:Wr(e)?(bi[n]||Ct[n])-n_(i):e[n]-e["offset"+i])},$u=function(e,t){for(var n=0;n<Vo.length;n+=3)(!t||~t.indexOf(Vo[n+1]))&&e(Vo[n],Vo[n+1],Vo[n+2])},Mi=function(e){return typeof e=="string"},kn=function(e){return typeof e=="function"},il=function(e){return typeof e=="number"},kr=function(e){return typeof e=="object"},ja=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Uo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Bo=Math.abs,s_="left",r_="top",Jd="right",Qd="bottom",Vr="width",Gr="height",ol="Right",al="Left",ll="Top",cl="Bottom",an="padding",Ii="margin",Wo="Width",jd="Height",dn="px",Li=function(e){return ct.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Cw=function(e){var t=Li(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},kg=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Is=function(e,t){var n=t&&Li(e)[Vd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},lh=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},o_=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Rw=function(e){return function(t){return Oe.utils.snap(o_(e),t)}},ep=function(e){var t=Oe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},Pw=function(e){return function(t,n){return ep(o_(e))(t,n.direction)}},Ku=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},yn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Zu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},zg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ju={toggleActions:"play",anticipatePin:0},ch={top:0,left:0,center:.5,bottom:1,right:1},nh=function(e,t){if(Mi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in ch?ch[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Qu=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,d=r.fontSize,h=r.indent,f=r.fontWeight,p=Rt.createElement("div"),g=Wr(n)||Ps(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Ct:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,w=v?c:u,y="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(i===on?Jd:Qd)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],ih(p,0,i,v),p},ih=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Wo]=1,r["border"+a+Wo]=0,r[n.p]=t+"px",Oe.set(e,r)},lt=[],Xd={},Vg=function(){return Bn()-Di>34&&(fl||(fl=requestAnimationFrame(Ls)))},ko=function(){(!Qn||!Qn.isPressed||Qn.startX>Ct.clientWidth)&&(ot.cache++,Qn?fl||(fl=requestAnimationFrame(Ls)):Ls(),Di||qr("scrollStart"),Di=Bn())},Bd=function(){jg=ct.innerWidth,Qg=ct.innerHeight},sl=function(e){ot.cache++,(e===!0||!Un&&!Jg&&!Rt.fullscreenElement&&!Rt.webkitFullscreenElement&&(!Gd||jg!==ct.innerWidth||Math.abs(ct.innerHeight-Qg)>ct.innerHeight*.25))&&ah.restart(!0)},Xr={},Iw=[],a_=function s(){return vn(it,"scrollEnd",s)||zr(!0)},qr=function(e){return Xr[e]&&Xr[e].map(function(t){return t()})||Iw},Si=[],l_=function(e){for(var t=0;t<Si.length;t+=5)(!e||Si[t+4]&&Si[t+4].query===e)&&(Si[t].style.cssText=Si[t+1],Si[t].getBBox&&Si[t].setAttribute("transform",Si[t+2]||""),Si[t+3].uncache=1)},c_=function(){ot.cache++,ot.forEach(function(e){return kn(e)&&(e.rec=e())})},tp=function(e,t){var n;for(jn=0;jn<lt.length;jn++)n=lt[jn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));cr=!0,t&&l_(t),t||qr("revert")},u_=function(e,t){ot.cache++,(t||!ei)&&ot.forEach(function(n){return kn(n)&&n.cacheID++&&(n.rec=0)}),Mi(e)&&(Kd=e,ct.history.scrollRestoration!==e&&(ct.history.scrollRestoration=e))},Hr=0,Lw=function(){if(Gg!==Hr){var e=Gg=Hr;requestAnimationFrame(function(){return e===Hr&&zr(!0)})}},h_=function(){Ct.appendChild(Go),Zd=!Qn&&Go.offsetHeight||ct.innerHeight,Ct.removeChild(Go)},Hg=function(e){return hl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},zr=function(e,t){if(bi=Rt.documentElement,Ct=Rt.body,$d=[ct,Rt,bi,Ct],Di&&!e&&!cr){yn(it,"scrollEnd",a_);return}h_(),ei=it.isRefreshing=!0,cr||c_();var n=qr("refreshInit");Zg&&it.sort(),t||tp(),ot.forEach(function(i){kn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),lt.slice(0).forEach(function(i){return i.refresh()}),cr=!1,lt.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Wd=1,Hg(!0),lt.forEach(function(i){var r=as(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Hg(!1),Wd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ot.forEach(function(i){kn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),u_(Kd,1),ah.pause(),Hr++,ei=2,Ls(2),lt.forEach(function(i){return kn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ei=it.isRefreshing=!1,qr("refresh")},qd=0,sh=1,Ls=function(e){if(e===2||!ei&&!cr){it.isUpdating=!0,ul&&ul.update(0);var t=lt.length,n=Bn(),i=n-Ud>=50,r=t&&lt[0].scroll();if(sh=qd>r?-1:1,ei||(qd=r),i&&(Di&&!uh&&n-Di>200&&(Di=0,qr("scrollEnd")),el=Ud,Ud=n),sh<0){for(jn=t;jn-- >0;)lt[jn]&&lt[jn].update(0,i);sh=1}else for(jn=0;jn<t;jn++)lt[jn]&&lt[jn].update(0,i);it.isUpdating=!1}fl=0},Yd=[s_,r_,Qd,Jd,Ii+cl,Ii+ol,Ii+ll,Ii+al,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],rh=Yd.concat([Vr,Gr,"boxSizing","max"+Wo,"max"+jd,"position",Ii,an,an+ll,an+ol,an+cl,an+al]),Dw=function(e,t,n){Ho(n);var i=e._gsap;if(i.spacerIsNative)Ho(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},kd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=Yd.length,o=t.style,a=e.style,l;r--;)l=Yd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Qd]=a[Jd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Vr]=lh(e,On)+dn,o[Gr]=lh(e,on)+dn,o[an]=a[Ii]=a[r_]=a[s_]="0",Ho(i),a[Vr]=a["max"+Wo]=n[Vr],a[Gr]=a["max"+jd]=n[Gr],a[an]=n[an],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Nw=/([A-Z])/g,Ho=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Oe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(Nw,"-$1").toLowerCase())}},ju=function(e){for(var t=rh.length,n=e.style,i=[],r=0;r<t;r++)i.push(rh[r],n[rh[r]]);return i.t=e,i},Fw=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},oh={left:0,top:0},Wg=function(e,t,n,i,r,o,a,l,c,u,d,h,f,p){kn(e)&&(e=e(l)),Mi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?nh("0"+e.substr(3),n):0));var g=f?f.time():0,m,_,v;if(f&&f.seek(0),isNaN(e)||(e=+e),il(e))f&&(e=Oe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&ih(a,n,i,!0);else{kn(t)&&(t=t(l));var w=(e||"0").split(" "),y,b,S,x;v=Jn(t,l)||Ct,y=Is(v)||{},(!y||!y.left&&!y.top)&&Li(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Is(v),x?v.style.display=x:v.style.removeProperty("display")),b=nh(w[0],y[i.d]),S=nh(w[1]||"0",n),e=y[i.p]-c[i.p]-u+b+r-S,a&&ih(a,S,i,n-S<20||a._isStart&&S>20),n-=n-S}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+n,I=o._isStart;m="scroll"+i.d2,ih(o,M,i,I&&M>20||!I&&(d?Math.max(Ct[m],bi[m]):o.parentNode[m])<=M+1),d&&(c=Is(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+dn))}return f&&v&&(m=Is(v),f.seek(h),_=Is(v),f._caScrollDist=m[i.p]-_[i.p],e=e/f._caScrollDist*h),f&&f.seek(g),f?e:Math.round(e)},Ow=/(webkit|moz|length|cssText|inset)/i,Xg=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Ct){e._stOrig=r.cssText,a=Li(e);for(o in a)!+o&&!Ow.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Oe.core.getCache(e).uncache=1,t.appendChild(e)}},f_=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},eh=function(e,t,n){var i={};i[t.p]="+="+n,Oe.set(e,i)},qg=function(e,t){var n=Rs(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var g=f_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){ot.cache++,o.tween&&Ls()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Oe.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},yn(e,"wheel",n.wheelHandler),it.isTouch&&yn(e,"touchmove",n.wheelHandler),r},it=(function(){function s(t,n){zo||s.register(Oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Hd(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!tl){this.update=this.refresh=this.kill=os;return}n=kg(Mi(n)||il(n)||n.nodeType?{trigger:n}:n,Ju);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,h=r.trigger,f=r.pin,p=r.pinSpacing,g=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,v=r.onSnapComplete,w=r.once,y=r.snap,b=r.pinReparent,S=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,I=r.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:on,N=!d&&d!==0,O=Jn(n.scroller||ct),K=Oe.core.getCache(O),D=Wr(O),$=("pinType"in n?n.pinType:Ps(O,"pinType")||D&&"fixed")==="fixed",G=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=N&&n.toggleActions.split(" "),se="markers"in n?n.markers:Ju.markers,W=D?0:parseFloat(Li(O)["border"+R.p2+Wo])||0,L=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(L)},be=Ew(O,D,R),Fe=Aw(O,D),ne=0,_e=0,we=0,Ae=Rs(O,R),ye,Le,yt,Ie,Ve,Ne,ke,ht,ut,ee,Ze,Nt,ft,je,Tt,Et,V,dt,at,Ge,Se,Xe,De,ze,P,T,Y,he,le,xe,ve,J,oe,ge,F,re,ie,Te,pe;if(L._startClamp=L._endClamp=!1,L._dir=R,m*=45,L.scroller=O,L.scroll=x?x.time.bind(x):Ae,Ie=Ae(),cr&&Ae.rec==null&&(Ae.rec=Ie),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(Zg=1,n.refreshPriority===-9999&&(ul=L)),K.tweenScroll=K.tweenScroll||{top:qg(O,on),left:qg(O,On)},L.tweenTo=ye=K.tweenScroll[R.p],L.scrubDuration=function(X){oe=il(X)&&X,oe?J?J.duration(X):J=Oe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:oe,paused:!0,onComplete:function(){return _&&_(L)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(d),xe=0,l||(l=i.vars.id)),y&&((!kr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Ct.style&&Oe.set(D?[Ct,bi]:O,{scrollBehavior:"auto"}),ot.forEach(function(X){return kn(X)&&X.target===(D?Rt.scrollingElement||bi:O)&&(X.smooth=!1)}),yt=kn(y.snapTo)?y.snapTo:y.snapTo==="labels"?Rw(i):y.snapTo==="labelsDirectional"?Pw(i):y.directional!==!1?function(X,ce){return ep(y.snapTo)(X,Bn()-_e<500?0:ce.direction)}:Oe.utils.snap(y.snapTo),ge=y.duration||{min:.1,max:2},ge=kr(ge)?rl(ge.min,ge.max):rl(ge,ge),F=Oe.delayedCall(y.delay||oe/2||.1,function(){var X=Ae(),ce=Bn()-_e<500,U=ye.tween;if((ce||Math.abs(L.getVelocity())<10)&&!U&&!uh&&ne!==X){var de=(X-Ne)/je,Ce=i&&!N?i.totalProgress():de,Pe=ce?0:(Ce-ve)/(Bn()-el)*1e3||0,et=Oe.utils.clamp(-de,1-de,Bo(Pe/2)*Pe/.185),gt=de+(y.inertia===!1?0:et),tt,qe,me=y,bt=me.onStart,st=me.onInterrupt,Qt=me.onComplete;if(tt=yt(gt,L),il(tt)||(tt=gt),qe=Math.max(0,Math.round(Ne+tt*je)),X<=ke&&X>=Ne&&qe!==X){if(U&&!U._initted&&U.data<=Bo(qe-X))return;y.inertia===!1&&(et=tt-de),ye(qe,{duration:ge(Bo(Math.max(Bo(gt-Ce),Bo(tt-Ce))*.185/Pe/.05||0)),ease:y.ease||"power3",data:Bo(qe-X),onInterrupt:function(){return F.restart(!0)&&st&&Uo(L,st)},onComplete:function(){L.update(),ne=Ae(),i&&!N&&(J?J.resetTo("totalProgress",tt,i._tTime/i._tDur):i.progress(tt)),xe=ve=i&&!N?i.totalProgress():L.progress,v&&v(L),Qt&&Uo(L,Qt)}},X,et*je,qe-X-et*je),bt&&Uo(L,bt,ye.tween)}}else L.isActive&&ne!==X&&F.restart(!0)}).pause()),l&&(Xd[l]=L),h=L.trigger=Jn(h||f!==!0&&f),pe=h&&h._gsap&&h._gsap.stRevert,pe&&(pe=pe(L)),f=f===!0?h:Jn(f),Mi(a)&&(a={targets:h,className:a}),f&&(p===!1||p===Ii||(p=!p&&f.parentNode&&f.parentNode.style&&Li(f.parentNode).display==="flex"?!1:an),L.pin=f,Le=Oe.core.getCache(f),Le.spacer?Tt=Le.pinState:(S&&(S=Jn(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),Le.spacerIsNative=!!S,S&&(Le.spacerState=ju(S))),Le.spacer=dt=S||Rt.createElement("div"),dt.classList.add("pin-spacer"),l&&dt.classList.add("pin-spacer-"+l),Le.pinState=Tt=ju(f)),n.force3D!==!1&&Oe.set(f,{force3D:!0}),L.spacer=dt=Le.spacer,le=Li(f),ze=le[p+R.os2],Ge=Oe.getProperty(f),Se=Oe.quickSetter(f,R.a,dn),kd(f,dt,le),V=ju(f)),se){Nt=kr(se)?kg(se,zg):zg,ee=Qu("scroller-start",l,O,R,Nt,0),Ze=Qu("scroller-end",l,O,R,Nt,0,ee),at=ee["offset"+R.op.d2];var Me=Jn(Ps(O,"content")||O);ht=this.markerStart=Qu("start",l,Me,R,Nt,at,0,x),ut=this.markerEnd=Qu("end",l,Me,R,Nt,at,0,x),x&&(Te=Oe.quickSetter([ht,ut],R.a,dn)),!$&&!(qi.length&&Ps(O,"fixedMarkers")===!0)&&(Cw(D?Ct:O),Oe.set([ee,Ze],{force3D:!0}),T=Oe.quickSetter(ee,R.a,dn),he=Oe.quickSetter(Ze,R.a,dn))}if(x){var fe=x.vars.onUpdate,A=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){L.update(0,0,1),fe&&fe.apply(x,A||[])})}if(L.previous=function(){return lt[lt.indexOf(L)-1]},L.next=function(){return lt[lt.indexOf(L)+1]},L.revert=function(X,ce){if(!ce)return L.kill(!0);var U=X!==!1||!L.enabled,de=Un;U!==L.isReverted&&(U&&(re=Math.max(Ae(),L.scroll.rec||0),we=L.progress,ie=i&&i.progress()),ht&&[ht,ut,ee,Ze].forEach(function(Ce){return Ce.style.display=U?"none":"block"}),U&&(Un=L,L.update(U)),f&&(!b||!L.isActive)&&(U?Dw(f,dt,Tt):kd(f,dt,Li(f),P)),U||L.update(U),Un=de,L.isReverted=U)},L.refresh=function(X,ce,U,de){if(!((Un||!L.enabled)&&!ce)){if(f&&X&&Di){yn(s,"scrollEnd",a_);return}!ei&&j&&j(L),Un=L,ye.tween&&!U&&(ye.tween.kill(),ye.tween=0),J&&J.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Ce=be(),Pe=Fe(),et=x?x.duration():as(O,R),gt=je<=.01||!je,tt=0,qe=de||0,me=kr(U)?U.end:n.end,bt=n.endTrigger||h,st=kr(U)?U.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Qt=L.pinnedContainer=n.pinnedContainer&&Jn(n.pinnedContainer,L),Ot=h&&Math.max(0,lt.indexOf(L))||0,Pt=Ot,Bt,Gt,cn,ls,jt,kt,ti,Ds,Ns,$i,E,B,te;for(se&&kr(U)&&(B=Oe.getProperty(ee,R.p),te=Oe.getProperty(Ze,R.p));Pt-- >0;)kt=lt[Pt],kt.end||kt.refresh(0,1)||(Un=L),ti=kt.pin,ti&&(ti===h||ti===f||ti===Qt)&&!kt.isReverted&&($i||($i=[]),$i.unshift(kt),kt.revert(!0,!0)),kt!==lt[Pt]&&(Ot--,Pt--);for(kn(st)&&(st=st(L)),st=Fg(st,"start",L),Ne=Wg(st,h,Ce,R,Ae(),ht,ee,L,Pe,W,$,et,x,L._startClamp&&"_startClamp")||(f?-.001:0),kn(me)&&(me=me(L)),Mi(me)&&!me.indexOf("+=")&&(~me.indexOf(" ")?me=(Mi(st)?st.split(" ")[0]:"")+me:(tt=nh(me.substr(2),Ce),me=Mi(st)?st:(x?Oe.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ne):Ne)+tt,bt=h)),me=Fg(me,"end",L),ke=Math.max(Ne,Wg(me||(bt?"100% 0":et),bt,Ce,R,Ae()+tt,ut,Ze,L,Pe,W,$,et,x,L._endClamp&&"_endClamp"))||-.001,tt=0,Pt=Ot;Pt--;)kt=lt[Pt]||{},ti=kt.pin,ti&&kt.start-kt._pinPush<=Ne&&!x&&kt.end>0&&(Bt=kt.end-(L._startClamp?Math.max(0,kt.start):kt.start),(ti===h&&kt.start-kt._pinPush<Ne||ti===Qt)&&isNaN(st)&&(tt+=Bt*(1-kt.progress)),ti===f&&(qe+=Bt));if(Ne+=tt,ke+=tt,L._startClamp&&(L._startClamp+=tt),L._endClamp&&!ei&&(L._endClamp=ke||-.001,ke=Math.min(ke,as(O,R))),je=ke-Ne||(Ne-=.01)&&.001,gt&&(we=Oe.utils.clamp(0,1,Oe.utils.normalize(Ne,ke,re))),L._pinPush=qe,ht&&tt&&(Bt={},Bt[R.a]="+="+tt,Qt&&(Bt[R.p]="-="+Ae()),Oe.set([ht,ut],Bt)),f&&!(Wd&&L.end>=as(O,R)))Bt=Li(f),ls=R===on,cn=Ae(),Xe=parseFloat(Ge(R.a))+qe,!et&&ke>1&&(E=(D?Rt.scrollingElement||bi:O).style,E={style:E,value:E["overflow"+R.a.toUpperCase()]},D&&Li(Ct)["overflow"+R.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+R.a.toUpperCase()]="scroll")),kd(f,dt,Bt),V=ju(f),Gt=Is(f,!0),Ds=$&&Rs(O,ls?On:on)(),p?(P=[p+R.os2,je+qe+dn],P.t=dt,Pt=p===an?lh(f,R)+je+qe:0,Pt&&(P.push(R.d,Pt+dn),dt.style.flexBasis!=="auto"&&(dt.style.flexBasis=Pt+dn)),Ho(P),Qt&&lt.forEach(function(q){q.pin===Qt&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),$&&Ae(re)):(Pt=lh(f,R),Pt&&dt.style.flexBasis!=="auto"&&(dt.style.flexBasis=Pt+dn)),$&&(jt={top:Gt.top+(ls?cn-Ne:Ds)+dn,left:Gt.left+(ls?Ds:cn-Ne)+dn,boxSizing:"border-box",position:"fixed"},jt[Vr]=jt["max"+Wo]=Math.ceil(Gt.width)+dn,jt[Gr]=jt["max"+jd]=Math.ceil(Gt.height)+dn,jt[Ii]=jt[Ii+ll]=jt[Ii+ol]=jt[Ii+cl]=jt[Ii+al]="0",jt[an]=Bt[an],jt[an+ll]=Bt[an+ll],jt[an+ol]=Bt[an+ol],jt[an+cl]=Bt[an+cl],jt[an+al]=Bt[an+al],Et=Fw(Tt,jt,b),ei&&Ae(0)),i?(Ns=i._initted,Fd(1),i.render(i.duration(),!0,!0),De=Ge(R.a)-Xe+je+qe,Y=Math.abs(je-De)>1,$&&Y&&Et.splice(Et.length-2,2),i.render(0,!0,!0),Ns||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Fd(0)):De=je,E&&(E.value?E.style["overflow"+R.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+R.a));else if(h&&Ae()&&!x)for(Gt=h.parentNode;Gt&&Gt!==Ct;)Gt._pinOffset&&(Ne-=Gt._pinOffset,ke-=Gt._pinOffset),Gt=Gt.parentNode;$i&&$i.forEach(function(q){return q.revert(!1,!0)}),L.start=Ne,L.end=ke,Ie=Ve=ei?re:Ae(),!x&&!ei&&!cr&&(Ie<re&&Ae(re),L.scroll.rec=0),L.revert(!1,!0),_e=Bn(),F&&(ne=-1,F.restart(!0)),Un=0,i&&N&&(i._initted||ie)&&i.progress()!==ie&&i.progress(ie||0,!0).render(i.time(),!0,!0),(gt||we!==L.progress||x||g||i&&!i._initted)&&(i&&!N&&(i._initted||we||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ne<-.001&&!we?Oe.utils.normalize(Ne,ke,0):we,!0),L.progress=gt||(Ie-Ne)/je===we?0:we),f&&p&&(dt._pinOffset=Math.round(L.progress*De)),J&&J.invalidate(),isNaN(B)||(B-=Oe.getProperty(ee,R.p),te-=Oe.getProperty(Ze,R.p),eh(ee,R,B),eh(ht,R,B-(de||0)),eh(Ze,R,te),eh(ut,R,te-(de||0))),gt&&!ei&&L.update(),u&&!ei&&!ft&&(ft=!0,u(L),ft=!1)}},L.getVelocity=function(){return(Ae()-Ve)/(Bn()-el)*1e3||0},L.endAnimation=function(){ja(L.callbackAnimation),i&&(J?J.progress(1):i.paused()?N||ja(i,L.direction<0,1):ja(i,i.reversed()))},L.labelToScroll=function(X){return i&&i.labels&&(Ne||L.refresh()||Ne)+i.labels[X]/i.duration()*je||0},L.getTrailing=function(X){var ce=lt.indexOf(L),U=L.direction>0?lt.slice(0,ce).reverse():lt.slice(ce+1);return(Mi(X)?U.filter(function(de){return de.vars.preventOverlaps===X}):U).filter(function(de){return L.direction>0?de.end<=Ne:de.start>=ke})},L.update=function(X,ce,U){if(!(x&&!U&&!X)){var de=ei===!0?re:L.scroll(),Ce=X?0:(de-Ne)/je,Pe=Ce<0?0:Ce>1?1:Ce||0,et=L.progress,gt,tt,qe,me,bt,st,Qt,Ot;if(ce&&(Ve=Ie,Ie=x?Ae():de,y&&(ve=xe,xe=i&&!N?i.totalProgress():Pe)),m&&f&&!Un&&!Yu&&Di&&(!Pe&&Ne<de+(de-Ve)/(Bn()-el)*m?Pe=1e-4:Pe===1&&ke>de+(de-Ve)/(Bn()-el)*m&&(Pe=.9999)),Pe!==et&&L.enabled){if(gt=L.isActive=!!Pe&&Pe<1,tt=!!et&&et<1,st=gt!==tt,bt=st||!!Pe!=!!et,L.direction=Pe>et?1:-1,L.progress=Pe,bt&&!Un&&(qe=Pe&&!et?0:Pe===1?1:et===1?2:3,N&&(me=!st&&z[qe+1]!=="none"&&z[qe+1]||z[qe],Ot=i&&(me==="complete"||me==="reset"||me in i))),I&&(st||Ot)&&(Ot||d||!i)&&(kn(I)?I(L):L.getTrailing(I).forEach(function(cn){return cn.endAnimation()})),N||(J&&!Un&&!Yu?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",Pe,i._tTime/i._tDur):(J.vars.totalProgress=Pe,J.invalidate().restart())):i&&i.totalProgress(Pe,!!(Un&&(_e||X)))),f){if(X&&p&&(dt.style[p+R.os2]=ze),!$)Se(nl(Xe+De*Pe));else if(bt){if(Qt=!X&&Pe>et&&ke+1>de&&de+1>=as(O,R),b)if(!X&&(gt||Qt)){var Pt=Is(f,!0),Bt=de-Ne;Xg(f,Ct,Pt.top+(R===on?Bt:0)+dn,Pt.left+(R===on?0:Bt)+dn)}else Xg(f,dt);Ho(gt||Qt?Et:V),Y&&Pe<1&&gt||Se(Xe+(Pe===1&&!Qt?De:0))}}y&&!ye.tween&&!Un&&!Yu&&F.restart(!0),a&&(st||w&&Pe&&(Pe<1||!Od))&&hl(a.targets).forEach(function(cn){return cn.classList[gt||w?"add":"remove"](a.className)}),o&&!N&&!X&&o(L),bt&&!Un?(N&&(Ot&&(me==="complete"?i.pause().totalProgress(1):me==="reset"?i.restart(!0).pause():me==="restart"?i.restart(!0):i[me]()),o&&o(L)),(st||!Od)&&(c&&st&&Uo(L,c),G[qe]&&Uo(L,G[qe]),w&&(Pe===1?L.kill(!1,1):G[qe]=0),st||(qe=Pe===1?1:3,G[qe]&&Uo(L,G[qe]))),M&&!gt&&Math.abs(L.getVelocity())>(il(M)?M:2500)&&(ja(L.callbackAnimation),J?J.progress(1):ja(i,me==="reverse"?1:!Pe,1))):N&&o&&!Un&&o(L)}if(he){var Gt=x?de/x.duration()*(x._caScrollDist||0):de;T(Gt+(ee._isFlipped?1:0)),he(Gt)}Te&&Te(-de/x.duration()*(x._caScrollDist||0))}},L.enable=function(X,ce){L.enabled||(L.enabled=!0,yn(O,"resize",sl),D||yn(O,"scroll",ko),j&&yn(s,"refreshInit",j),X!==!1&&(L.progress=we=0,Ie=Ve=ne=Ae()),ce!==!1&&L.refresh())},L.getTween=function(X){return X&&ye?ye.tween:J},L.setPositions=function(X,ce,U,de){if(x){var Ce=x.scrollTrigger,Pe=x.duration(),et=Ce.end-Ce.start;X=Ce.start+et*X/Pe,ce=Ce.start+et*ce/Pe}L.refresh(!1,!1,{start:Og(X,U&&!!L._startClamp),end:Og(ce,U&&!!L._endClamp)},de),L.update()},L.adjustPinSpacing=function(X){if(P&&X){var ce=P.indexOf(R.d)+1;P[ce]=parseFloat(P[ce])+X+dn,P[1]=parseFloat(P[1])+X+dn,Ho(P)}},L.disable=function(X,ce){if(X!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,ce||J&&J.pause(),re=0,Le&&(Le.uncache=1),j&&vn(s,"refreshInit",j),F&&(F.pause(),ye.tween&&ye.tween.kill()&&(ye.tween=0)),!D)){for(var U=lt.length;U--;)if(lt[U].scroller===O&&lt[U]!==L)return;vn(O,"resize",sl),D||vn(O,"scroll",ko)}},L.kill=function(X,ce){L.disable(X,ce),J&&!ce&&J.kill(),l&&delete Xd[l];var U=lt.indexOf(L);U>=0&&lt.splice(U,1),U===jn&&sh>0&&jn--,U=0,lt.forEach(function(de){return de.scroller===L.scroller&&(U=1)}),U||ei||cr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,X&&i.revert({kill:!1}),ce||i.kill()),ht&&[ht,ut,ee,Ze].forEach(function(de){return de.parentNode&&de.parentNode.removeChild(de)}),ul===L&&(ul=0),f&&(Le&&(Le.uncache=1),U=0,lt.forEach(function(de){return de.pin===f&&U++}),U||(Le.spacer=0)),n.onKill&&n.onKill(L)},lt.push(L),L.enable(!1,!1),pe&&pe(L),i&&i.add&&!je){var Q=L.update;L.update=function(){L.update=Q,ot.cache++,Ne||ke||L.refresh()},Oe.delayedCall(.01,L.update),je=.01,Ne=ke=0}else L.refresh();f&&Lw()},s.register=function(n){return zo||(Oe=n||t_(),e_()&&window.document&&s.enable(),zo=tl),zo},s.defaults=function(n){if(n)for(var i in n)Ju[i]=n[i];return Ju},s.disable=function(n,i){tl=0,lt.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(ct,"wheel",ko),vn(Rt,"scroll",ko),clearInterval(qu),vn(Rt,"touchcancel",os),vn(Ct,"touchstart",os),Ku(vn,Rt,"pointerdown,touchstart,mousedown",Ug),Ku(vn,Rt,"pointerup,touchend,mouseup",Bg),ah.kill(),$u(vn);for(var r=0;r<ot.length;r+=3)Zu(vn,ot[r],ot[r+1]),Zu(vn,ot[r],ot[r+2])},s.enable=function(){if(ct=window,Rt=document,bi=Rt.documentElement,Ct=Rt.body,Oe){if(hl=Oe.utils.toArray,rl=Oe.utils.clamp,Hd=Oe.core.context||os,Fd=Oe.core.suppressOverwrites||os,Kd=ct.history.scrollRestoration||"auto",qd=ct.pageYOffset||0,Oe.core.globals("ScrollTrigger",s),Ct){tl=1,Go=document.createElement("div"),Go.style.height="100vh",Go.style.position="absolute",h_(),Tw(),Jt.register(Oe),s.isTouch=Jt.isTouch,lr=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Gd=Jt.isTouch===1,yn(ct,"wheel",ko),$d=[ct,Rt,bi,Ct],Oe.matchMedia?(s.matchMedia=function(u){var d=Oe.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Oe.addEventListener("matchMediaInit",function(){c_(),tp()}),Oe.addEventListener("matchMediaRevert",function(){return l_()}),Oe.addEventListener("matchMedia",function(){zr(0,1),qr("matchMedia")}),Oe.matchMedia().add("(orientation: portrait)",function(){return Bd(),Bd})):console.warn("Requires GSAP 3.11.0 or later"),Bd(),yn(Rt,"scroll",ko);var n=Ct.hasAttribute("style"),i=Ct.style,r=i.borderTopStyle,o=Oe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Is(Ct),on.m=Math.round(a.top+on.sc())||0,On.m=Math.round(a.left+On.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),qu=setInterval(Vg,250),Oe.delayedCall(.5,function(){return Yu=0}),yn(Rt,"touchcancel",os),yn(Ct,"touchstart",os),Ku(yn,Rt,"pointerdown,touchstart,mousedown",Ug),Ku(yn,Rt,"pointerup,touchend,mouseup",Bg),Vd=Oe.utils.checkPrefix("transform"),rh.push(Vd),zo=Bn(),ah=Oe.delayedCall(.2,zr).pause(),Vo=[Rt,"visibilitychange",function(){var u=ct.innerWidth,d=ct.innerHeight;Rt.hidden?(Dg=u,Ng=d):(Dg!==u||Ng!==d)&&sl()},Rt,"DOMContentLoaded",zr,ct,"load",zr,ct,"resize",sl],$u(yn),lt.forEach(function(u){return u.enable(0,1)}),l=0;l<ot.length;l+=3)Zu(vn,ot[l],ot[l+1]),Zu(vn,ot[l],ot[l+2])}else if(Rt){var c=function u(){s.enable(),Rt.removeEventListener("DOMContentLoaded",u)};Rt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Od=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(qu)||(qu=i)&&setInterval(Vg,i),"ignoreMobileResize"in n&&(Gd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&($u(vn)||$u(yn,n.autoRefreshEvents||"none"),Jg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Jn(n),o=ot.indexOf(r),a=Wr(r);~o&&ot.splice(o,a?6:2),i&&(a?qi.unshift(ct,i,Ct,i,bi,i):qi.unshift(r,i))},s.clearMatchMedia=function(n){lt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Mi(n)?Jn(n):n).getBoundingClientRect(),a=o[r?Vr:Gr]*i||0;return r?o.right-a>0&&o.left+a<ct.innerWidth:o.bottom-a>0&&o.top+a<ct.innerHeight},s.positionInViewport=function(n,i,r){Mi(n)&&(n=Jn(n));var o=n.getBoundingClientRect(),a=o[r?Vr:Gr],l=i==null?a/2:i in ch?ch[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ct.innerWidth:(o.top+l)/ct.innerHeight},s.killAll=function(n){if(lt.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Xr.killAll||[];Xr={},i.forEach(function(r){return r()})}},s})();it.version="3.15.1";it.saveStyles=function(s){return s?hl(s).forEach(function(e){if(e&&e.style){var t=Si.indexOf(e);t>=0&&Si.splice(t,5),Si.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Oe.core.getCache(e),Hd())}}):Si};it.revert=function(s,e){return tp(!s,e)};it.create=function(s,e){return new it(s,e)};it.refresh=function(s){return s?sl(!0):(zo||it.register())&&zr(!0)};it.update=function(s){return++ot.cache&&Ls(s===!0?2:0)};it.clearScrollMemory=u_;it.maxScroll=function(s,e){return as(s,e?On:on)};it.getScrollFunc=function(s,e){return Rs(Jn(s),e?On:on)};it.getById=function(s){return Xd[s]};it.getAll=function(){return lt.filter(function(s){return s.vars.id!=="ScrollSmoother"})};it.isScrolling=function(){return!!Di};it.snapDirectional=ep;it.addEventListener=function(s,e){var t=Xr[s]||(Xr[s]=[]);~t.indexOf(e)||t.push(e)};it.removeEventListener=function(s,e){var t=Xr[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};it.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Oe.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),r<=d.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&kn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return kn(r)&&(r=r(),yn(it,"refresh",function(){return r=e.batchMax()})),hl(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(it.create(c))}),t};Yg=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},zd=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===bi&&s(Ct,t)},th={auto:1,scroll:1},Uw=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Oe.core.getCache(r),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Ct&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(th[(l=Li(r)).overflowY]||th[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Wr(r)&&(th[(l=Li(r)).overflowY]||th[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},d_=function(e,t,n,i){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Uw,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Rt,Jt.eventTypes[0],Kg,!1,!0)},onDisable:function(){return vn(Rt,Jt.eventTypes[0],Kg,!0)}})},Bw=/(input|label|select|textarea)/i,Kg=function(e){var t=Bw.test(e.target.tagName);(t||$g)&&(e._gsapAllow=!0,$g=t)},kw=function(e){kr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Jn(e.target)||bi,u=Oe.core.globals().ScrollSmoother,d=u&&u.get(),h=lr&&(e.content&&Jn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Rs(c,on),p=Rs(c,On),g=1,m=(Jt.isTouch&&ct.visualViewport?ct.visualViewport.scale*ct.visualViewport.width:ct.outerWidth)/ct.innerWidth,_=0,v=kn(i)?function(){return i(a)}:function(){return i||2.8},w,y,b=d_(c,e.type,!0,r),S=function(){return y=!1},x=os,M=os,I=function(){l=as(c,on),M=rl(lr?1:0,l),n&&(x=rl(0,as(c,On))),w=Hr},R=function(){h._gsap.y=nl(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},N=function(){if(y){requestAnimationFrame(S);var se=nl(a.deltaY/2),W=M(f.v-se);if(h&&W!==f.v+f.offset){f.offset=W-f.v;var L=nl((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",h._gsap.y=L+"px",f.cacheID=ot.cache,Ls()}return!0}f.offset&&R(),y=!0},O,K,D,$,G=function(){I(),O.isActive()&&O.vars.scrollY>l&&(f()>l?O.progress(1)&&f(l):O.resetTo("scrollY",l))};return h&&Oe.set(h,{y:"+=0"}),e.ignoreCheck=function(z){return lr&&z.type==="touchmove"&&N(z)||g>1.05&&z.type!=="touchstart"||a.isGesturing||z.touches&&z.touches.length>1},e.onPress=function(){y=!1;var z=g;g=nl((ct.visualViewport&&ct.visualViewport.scale||1)/m),O.pause(),z!==g&&zd(c,g>1.01?!0:n?!1:"x"),K=p(),D=f(),I(),w=Hr},e.onRelease=e.onGestureStart=function(z,se){if(f.offset&&R(),!se)$.restart(!0);else{ot.cache++;var W=v(),L,j;n&&(L=p(),j=L+W*.05*-z.velocityX/.227,W*=Yg(p,L,j,as(c,On)),O.vars.scrollX=x(j)),L=f(),j=L+W*.05*-z.velocityY/.227,W*=Yg(f,L,j,as(c,on)),O.vars.scrollY=M(j),O.invalidate().duration(W).play(.01),(lr&&O.vars.scrollY>=l||L>=l-1)&&Oe.to({},{onUpdate:G,duration:W})}o&&o(z)},e.onWheel=function(){O._ts&&O.pause(),Bn()-_>1e3&&(w=0,_=Bn())},e.onChange=function(z,se,W,L,j){if(Hr!==w&&I(),se&&n&&p(x(L[2]===se?K+(z.startX-z.x):p()+se-L[1])),W){f.offset&&R();var be=j[2]===W,Fe=be?D+z.startY-z.y:f()+W-j[1],ne=M(Fe);be&&Fe!==ne&&(D+=ne-Fe),f(ne)}(W||se)&&Ls()},e.onEnable=function(){zd(c,n?!1:"x"),it.addEventListener("refresh",G),yn(ct,"resize",G),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){zd(c,!0),vn(ct,"resize",G),it.removeEventListener("refresh",G),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new Jt(e),a.iOS=lr,lr&&!f()&&f(1),lr&&Oe.ticker.add(os),$=a._dc,O=Oe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:f_(f,f(),function(){return O.pause()})},onUpdate:Ls,onComplete:$.vars.onComplete}),a};it.sort=function(s){if(kn(s))return lt.sort(s);var e=ct.pageYOffset||0;return it.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ct.innerHeight}),lt.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};it.observe=function(s){return new Jt(s)};it.normalizeScroll=function(s){if(typeof s>"u")return Qn;if(s===!0&&Qn)return Qn.enable();if(s===!1){Qn&&Qn.kill(),Qn=s;return}var e=s instanceof Jt?s:kw(s);return Qn&&Qn.target===e.target&&Qn.kill(),Wr(e.target)&&(Qn=e),e};it.core={_getVelocityProp:Xu,_inputObserver:d_,_scrollers:ot,_proxies:qi,bridge:{ss:function(){Di||qr("scrollStart"),Di=Bn()},ref:function(){return Un}}};t_()&&Oe.registerPlugin(it)});function zw(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function Vw(s,e,t,n,i){let r={move:s,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function Gw(...s){let[e,...t]=s,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function Hw(s,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:s,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Ww(s,e){function t(){this.constructor=s}t.prototype=e.prototype,s.prototype=new t}function qo(s,e,t,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,qo.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}function np(s,e,t){return t=t||" ",s.length>e?s:(e-=s.length,t+=t.repeat(e),s+t.slice(0,e))}function Xw(s,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:st},r=st,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",p="$",g="{",m="}",_=";",v="(",w=")",y="1-0",b="0-1",S="1/2-1/2",x="*",M=/^[a-zA-Z]/,I=/^[^"]/,R=/^[0-9]/,N=/^[.]/,O=/^[a-zA-Z1-8\-=]/,K=/^[+#]/,D=/^[!?]/,$=/^[^}]/,G=/^[^\r\n]/,z=/^[ \t\r\n]/,se=gt("tag pair"),W=Ce("[",!1),L=Ce('"',!1),j=Ce("]",!1),be=gt("tag name"),Fe=Pe([["a","z"],["A","Z"]],!1,!1),ne=gt("tag value"),_e=Pe(['"'],!0,!1),we=gt("move number"),Ae=Pe([["0","9"]],!1,!1),ye=Ce(".",!1),Le=Pe(["."],!1,!1),yt=gt("standard algebraic notation"),Ie=Ce("O-O-O",!1),Ve=Ce("O-O",!1),Ne=Ce("0-0-0",!1),ke=Ce("0-0",!1),ht=Pe([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),ut=Pe(["+","#"],!1,!1),ee=gt("suffix annotation"),Ze=Pe(["!","?"],!1,!1),Nt=gt("NAG"),ft=Ce("$",!1),je=gt("brace comment"),Tt=Ce("{",!1),Et=Pe(["}"],!0,!1),V=Ce("}",!1),dt=gt("rest of line comment"),at=Ce(";",!1),Ge=Pe(["\r",`
`],!0,!1),Se=gt("variation"),Xe=Ce("(",!1),De=Ce(")",!1),ze=gt("game termination marker"),P=Ce("1-0",!1),T=Ce("0-1",!1),Y=Ce("1/2-1/2",!1),he=Ce("*",!1),le=gt("whitespace"),xe=Pe([" ","	","\r",`
`],!1,!1),ve=function(C,k){return Hw(C,k)},J=function(C){return Object.fromEntries(C)},oe=function(C,k){return[C,k]},ge=function(C,k){return{root:C,marker:k}},F=function(C,k){return Gw(zw(C),...k.flat())},re=function(C,k,H,ae,ue){return Vw(C,k,H,ae,ue)},ie=function(C){return C},Te=function(C){return C.replace(/[\r\n]+/g," ")},pe=function(C){return C.trim()},Me=function(C){return C},fe=function(C,k){return{result:C,comment:k}},A=e.peg$currPos|0,Q=[{line:1,column:1}],X=A,ce=e.peg$maxFailExpected||[],U=e.peg$silentFails|0,de;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function Ce(C,k){return{type:"literal",text:C,ignoreCase:k}}function Pe(C,k,H){return{type:"class",parts:C,inverted:k,ignoreCase:H}}function et(){return{type:"end"}}function gt(C){return{type:"other",description:C}}function tt(C){var k=Q[C],H;if(k)return k;if(C>=Q.length)H=Q.length-1;else for(H=C;!Q[--H];);for(k=Q[H],k={line:k.line,column:k.column};H<C;)s.charCodeAt(H)===10?(k.line++,k.column=1):k.column++,H++;return Q[C]=k,k}function qe(C,k,H){var ae=tt(C),ue=tt(k),Ee={source:n,start:{offset:C,line:ae.line,column:ae.column},end:{offset:k,line:ue.line,column:ue.column}};return Ee}function me(C){A<X||(A>X&&(X=A,ce=[]),ce.push(C))}function bt(C,k,H){return new qo(qo.buildMessage(C,k),C,k,H)}function st(){var C,k,H;return C=A,k=Qt(),H=Gt(),C=ve(k,H),C}function Qt(){var C,k,H;for(C=A,k=[],H=Ot();H!==t;)k.push(H),H=Ot();return H=q(),C=J(k),C}function Ot(){var C,k,H,ae,ue,Ee,He;return U++,C=A,q(),s.charCodeAt(A)===91?(k=o,A++):(k=t,U===0&&me(W)),k!==t?(q(),H=Pt(),H!==t?(q(),s.charCodeAt(A)===34?(ae=a,A++):(ae=t,U===0&&me(L)),ae!==t?(ue=Bt(),s.charCodeAt(A)===34?(Ee=a,A++):(Ee=t,U===0&&me(L)),Ee!==t?(q(),s.charCodeAt(A)===93?(He=l,A++):(He=t,U===0&&me(j)),He!==t?C=oe(H,ue):(A=C,C=t)):(A=C,C=t)):(A=C,C=t)):(A=C,C=t)):(A=C,C=t),U--,C===t&&U===0&&me(se),C}function Pt(){var C,k,H;if(U++,C=A,k=[],H=s.charAt(A),M.test(H)?A++:(H=t,U===0&&me(Fe)),H!==t)for(;H!==t;)k.push(H),H=s.charAt(A),M.test(H)?A++:(H=t,U===0&&me(Fe));else k=t;return k!==t?C=s.substring(C,A):C=k,U--,C===t&&(k=t,U===0&&me(be)),C}function Bt(){var C,k,H;for(U++,C=A,k=[],H=s.charAt(A),I.test(H)?A++:(H=t,U===0&&me(_e));H!==t;)k.push(H),H=s.charAt(A),I.test(H)?A++:(H=t,U===0&&me(_e));return C=s.substring(C,A),U--,k=t,U===0&&me(ne),C}function Gt(){var C,k,H;return C=A,k=cn(),q(),H=te(),H===t&&(H=null),q(),C=ge(k,H),C}function cn(){var C,k,H,ae;for(C=A,k=Ns(),k===t&&(k=null),H=[],ae=ls();ae!==t;)H.push(ae),ae=ls();return C=F(k,H),C}function ls(){var C,k,H,ae,ue,Ee,He,nt;if(C=A,q(),jt(),q(),k=kt(),k!==t){for(H=ti(),H===t&&(H=null),ae=[],ue=Ds();ue!==t;)ae.push(ue),ue=Ds();for(ue=q(),Ee=Ns(),Ee===t&&(Ee=null),He=[],nt=B();nt!==t;)He.push(nt),nt=B();C=re(k,H,ae,Ee,He)}else A=C,C=t;return C}function jt(){var C,k,H,ae,ue,Ee;for(U++,C=A,k=[],H=s.charAt(A),R.test(H)?A++:(H=t,U===0&&me(Ae));H!==t;)k.push(H),H=s.charAt(A),R.test(H)?A++:(H=t,U===0&&me(Ae));if(s.charCodeAt(A)===46?(H=c,A++):(H=t,U===0&&me(ye)),H!==t){for(ae=q(),ue=[],Ee=s.charAt(A),N.test(Ee)?A++:(Ee=t,U===0&&me(Le));Ee!==t;)ue.push(Ee),Ee=s.charAt(A),N.test(Ee)?A++:(Ee=t,U===0&&me(Le));k=[k,H,ae,ue],C=k}else A=C,C=t;return U--,C===t&&(k=t,U===0&&me(we)),C}function kt(){var C,k,H,ae,ue,Ee;if(U++,C=A,k=A,s.substr(A,5)===u?(H=u,A+=5):(H=t,U===0&&me(Ie)),H===t&&(s.substr(A,3)===d?(H=d,A+=3):(H=t,U===0&&me(Ve)),H===t&&(s.substr(A,5)===h?(H=h,A+=5):(H=t,U===0&&me(Ne)),H===t&&(s.substr(A,3)===f?(H=f,A+=3):(H=t,U===0&&me(ke)),H===t))))if(H=A,ae=s.charAt(A),M.test(ae)?A++:(ae=t,U===0&&me(Fe)),ae!==t){if(ue=[],Ee=s.charAt(A),O.test(Ee)?A++:(Ee=t,U===0&&me(ht)),Ee!==t)for(;Ee!==t;)ue.push(Ee),Ee=s.charAt(A),O.test(Ee)?A++:(Ee=t,U===0&&me(ht));else ue=t;ue!==t?(ae=[ae,ue],H=ae):(A=H,H=t)}else A=H,H=t;return H!==t?(ae=s.charAt(A),K.test(ae)?A++:(ae=t,U===0&&me(ut)),ae===t&&(ae=null),H=[H,ae],k=H):(A=k,k=t),k!==t?C=s.substring(C,A):C=k,U--,C===t&&(k=t,U===0&&me(yt)),C}function ti(){var C,k,H;for(U++,C=A,k=[],H=s.charAt(A),D.test(H)?A++:(H=t,U===0&&me(Ze));H!==t;)k.push(H),k.length>=2?H=t:(H=s.charAt(A),D.test(H)?A++:(H=t,U===0&&me(Ze)));return k.length<1?(A=C,C=t):C=k,U--,C===t&&(k=t,U===0&&me(ee)),C}function Ds(){var C,k,H,ae,ue;if(U++,C=A,q(),s.charCodeAt(A)===36?(k=p,A++):(k=t,U===0&&me(ft)),k!==t){if(H=A,ae=[],ue=s.charAt(A),R.test(ue)?A++:(ue=t,U===0&&me(Ae)),ue!==t)for(;ue!==t;)ae.push(ue),ue=s.charAt(A),R.test(ue)?A++:(ue=t,U===0&&me(Ae));else ae=t;ae!==t?H=s.substring(H,A):H=ae,H!==t?C=ie(H):(A=C,C=t)}else A=C,C=t;return U--,C===t&&U===0&&me(Nt),C}function Ns(){var C;return C=$i(),C===t&&(C=E()),C}function $i(){var C,k,H,ae,ue;if(U++,C=A,s.charCodeAt(A)===123?(k=g,A++):(k=t,U===0&&me(Tt)),k!==t){for(H=A,ae=[],ue=s.charAt(A),$.test(ue)?A++:(ue=t,U===0&&me(Et));ue!==t;)ae.push(ue),ue=s.charAt(A),$.test(ue)?A++:(ue=t,U===0&&me(Et));H=s.substring(H,A),s.charCodeAt(A)===125?(ae=m,A++):(ae=t,U===0&&me(V)),ae!==t?C=Te(H):(A=C,C=t)}else A=C,C=t;return U--,C===t&&(k=t,U===0&&me(je)),C}function E(){var C,k,H,ae,ue;if(U++,C=A,s.charCodeAt(A)===59?(k=_,A++):(k=t,U===0&&me(at)),k!==t){for(H=A,ae=[],ue=s.charAt(A),G.test(ue)?A++:(ue=t,U===0&&me(Ge));ue!==t;)ae.push(ue),ue=s.charAt(A),G.test(ue)?A++:(ue=t,U===0&&me(Ge));H=s.substring(H,A),C=pe(H)}else A=C,C=t;return U--,C===t&&(k=t,U===0&&me(dt)),C}function B(){var C,k,H,ae;return U++,C=A,q(),s.charCodeAt(A)===40?(k=v,A++):(k=t,U===0&&me(Xe)),k!==t?(H=cn(),H!==t?(q(),s.charCodeAt(A)===41?(ae=w,A++):(ae=t,U===0&&me(De)),ae!==t?C=Me(H):(A=C,C=t)):(A=C,C=t)):(A=C,C=t),U--,C===t&&U===0&&me(Se),C}function te(){var C,k,H;return U++,C=A,s.substr(A,3)===y?(k=y,A+=3):(k=t,U===0&&me(P)),k===t&&(s.substr(A,3)===b?(k=b,A+=3):(k=t,U===0&&me(T)),k===t&&(s.substr(A,7)===S?(k=S,A+=7):(k=t,U===0&&me(Y)),k===t&&(s.charCodeAt(A)===42?(k=x,A++):(k=t,U===0&&me(he))))),k!==t?(q(),H=Ns(),H===t&&(H=null),C=fe(k,H)):(A=C,C=t),U--,C===t&&(k=t,U===0&&me(ze)),C}function q(){var C,k;for(U++,C=[],k=s.charAt(A),z.test(k)?A++:(k=t,U===0&&me(xe));k!==t;)C.push(k),k=s.charAt(A),z.test(k)?A++:(k=t,U===0&&me(xe));return U--,k=t,U===0&&me(le),C}if(de=r(),e.peg$library)return{peg$result:de,peg$currPos:A,peg$FAILED:t,peg$maxFailExpected:ce,peg$maxFailPos:X};if(de!==t&&A===s.length)return de;throw de!==t&&A<s.length&&me(et()),bt(ce,X<s.length?s.charAt(X):null,X<s.length?qe(X,X+1):qe(X,X))}function ip(s,e){return(s<<e|s>>64n-e)&0xffffffffffffffffn}function m_(s,e){return s*e&fh}function qw(s){return function(){let e=BigInt(s&fh),t=BigInt(s>>64n&fh),n=m_(ip(m_(e,5n),7n),9n);return t^=e,e=(ip(e,24n)^t^t<<16n)&fh,t=ip(t,37n),s=t<<64n|e,n}}function $r(s){return s>>4}function ml(s){return s&15}function v_(s){return"0123456789".indexOf(s)!==-1}function Sn(s){let e=ml(s),t=$r(s);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function dl(s){return s===zn?wi:zn}function aT(s){let e=s.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(v_(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function lT(s,e){let t=s.from,n=s.to,i=s.piece,r=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,d=e[l].to,h=e[l].piece;i===h&&t!==u&&n===d&&(r++,$r(t)===$r(u)&&o++,ml(t)===ml(u)&&a++)}return r>0?o>0&&a>0?Sn(t):a>0?Sn(t).charAt(1):Sn(t).charAt(0):""}function hr(s,e,t,n,i,r=void 0,o=Qe.NORMAL){let a=$r(n);if(i===ln&&(a===nT||a===rT))for(let l=0;l<__.length;l++){let c=__[l];s.push({color:e,from:t,to:n,piece:i,captured:r,promotion:c,flags:o|Qe.PROMOTION})}else s.push({color:e,from:t,to:n,piece:i,captured:r,flags:o})}function x_(s){let e=s.charAt(0);return e>="a"&&e<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:ln:(e=e.toLowerCase(),e==="o"?pn:e)}function lp(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var fh,mh,Yw,$w,Kw,sp,zn,wi,ln,cp,dh,pl,fr,pn,rp,Xo,En,Yr,Qe,up,Zw,Jw,$e,op,g_,Qw,jw,eT,tT,__,nT,iT,sT,rT,hh,ur,oT,ap,ph,y_=Hn(()=>{Ww(qo,Error);qo.prototype.format=function(s){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){t=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+r.line+":"+r.column;if(t){var a=this.location.end,l=np("",r.line.toString().length," "),c=t[i.line-1],u=i.line===a.line?a.column:c.length+1,d=u-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+np("",i.column-1," ")+np("",d,"^")}else e+=`
 at `+o}return e};qo.buildMessage=function(s,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(s)+" but "+l(e)+" found."};fh=0xffffffffffffffffn;mh=qw(0xa187eb39cdcaed8f31c4b365b102e01en),Yw=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>mh()))),$w=Array.from({length:8},()=>mh()),Kw=Array.from({length:16},()=>mh()),sp=mh(),zn="w",wi="b",ln="p",cp="n",dh="b",pl="r",fr="q",pn="k",rp="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Xo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:i,from:r,to:o,flags:a,captured:l,promotion:c}=t,u=Sn(r),d=Sn(o);this.color=n,this.piece=i,this.from=u,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in Qe)Qe[h]&a&&(this.flags+=Yr[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Yr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Yr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Yr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Yr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Yr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Yr.BIG_PAWN)>-1}},En=-1,Yr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Qe={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},up={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Zw={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Jw={...up,...Zw},$e={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},op={b:[16,32,17,15],w:[-16,-32,-17,-15]},g_={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Qw=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],jw=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],eT={p:1,n:2,b:4,r:8,q:16,k:32},tT="pnbrqkPNBRQK",__=[cp,dh,pl,fr],nT=7,iT=6,sT=1,rT=0,hh={[pn]:Qe.KSIDE_CASTLE,[fr]:Qe.QSIDE_CASTLE},ur={w:[{square:$e.a1,flag:Qe.QSIDE_CASTLE},{square:$e.h1,flag:Qe.KSIDE_CASTLE}],b:[{square:$e.a8,flag:Qe.QSIDE_CASTLE},{square:$e.h8,flag:Qe.KSIDE_CASTLE}]},oT={b:sT,w:iT},ap="--";ph=class{_board=new Array(128);_turn=zn;_header={};_kings={w:En,b:En};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=rp,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:En,b:En},this._turn=zn,this._castling={w:0,b:0},this._epSquare=En,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Jw},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:a,error:l}=aT(e);if(!a)throw new Error(l)}let r=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(v_(l))o+=parseInt(l,10);else{let c=l<"a"?zn:wi;this._put({type:l.toLowerCase(),color:c},Sn(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=Qe.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=Qe.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=Qe.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=Qe.QSIDE_CASTLE),this._epSquare=i[3]==="-"?En:$e[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=$e.a8;o<=$e.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===zn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==$e.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[zn]&Qe.KSIDE_CASTLE&&(i+="K"),this._castling[zn]&Qe.QSIDE_CASTLE&&(i+="Q"),this._castling[wi]&Qe.KSIDE_CASTLE&&(i+="k"),this._castling[wi]&Qe.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==En)if(e)r=Sn(this._epSquare);else{let o=this._epSquare+(this._turn===zn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===ln){this._makeMove({color:c,from:l,to:this._epSquare,piece:ln,captured:ln,flags:Qe.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=Sn(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Yw[i][r][e]}_epKey(){return this._epSquare===En?0n:$w[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return Kw[e]}_computeHash(){let e=0n;for(let t=$e.a8;t<=$e.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=sp),e}_updateSetup(e){this._history.length>0||(e!==rp?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(rp)}get(e){return this._board[$e[e]]}findPiece(e){let t=[];for(let n=$e.a8;n<=$e.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Sn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(tT.indexOf(e.toLowerCase())===-1||!(n in $e))return!1;let i=$e[n];if(e==pn&&!(this._kings[t]==En||this._kings[t]==i))return!1;let r=this._board[i];return r&&r.type===pn&&(this._kings[r.color]=En),this._set(i,{type:e,color:t}),e===pn&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear($e[e]),t&&t.type===pn&&(this._kings[t.color]=En),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[$e.e1]?.type===pn&&this._board[$e.e1]?.color===zn,t=this._board[$e.e8]?.type===pn&&this._board[$e.e8]?.color===wi;(!e||this._board[$e.a1]?.type!==pl||this._board[$e.a1]?.color!==zn)&&(this._castling.w&=-65),(!e||this._board[$e.h1]?.type!==pl||this._board[$e.h1]?.color!==zn)&&(this._castling.w&=-33),(!t||this._board[$e.a8]?.type!==pl||this._board[$e.a8]?.color!==wi)&&(this._castling.b&=-65),(!t||this._board[$e.h8]?.type!==pl||this._board[$e.h8]?.color!==wi)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===En)return;let e=this._epSquare+(this._turn===zn?-16:16),t=this._epSquare+(this._turn===zn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==dl(this._turn)||this._board[t]?.type!==ln){this._hash^=this._epKey(),this._epSquare=En;return}let i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===ln;n.some(i)||(this._hash^=this._epKey(),this._epSquare=En)}_attacked(e,t,n){let i=[];for(let r=$e.a8;r<=$e.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let o=this._board[r],a=r-t;if(a===0)continue;let l=a+119;if(Qw[l]&eT[o.type]){if(o.type===ln){if(a>0&&o.color===zn||a<=0&&o.color===wi)if(n)i.push(Sn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(Sn(r));continue}else return!0;let c=jw[l],u=r+c,d=!1;for(;u!==t;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){i.push(Sn(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,$e[e],!0):this._attacked(this._turn,$e[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(dl(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,$e[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let r=$e.a8;r<=$e.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===dh&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[dh]===1||e[cp]===1))return!0;if(n===e[dh]+2){let r=0,o=t.length;for(let a=0;a<o;a++)r+=t[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(r=>new Xo(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,r=t?.toLowerCase(),o=[],a=this._turn,l=dl(a),c=$e.a8,u=$e.h1,d=!1;if(i)if(i in $e)c=u=$e[i],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:p}=this._board[f],g;if(p===ln){if(r&&r!==p)continue;g=f+op[a][0],this._board[g]||(hr(o,a,f,g,ln),g=f+op[a][1],oT[a]===$r(f)&&!this._board[g]&&hr(o,a,f,g,ln,void 0,Qe.BIG_PAWN));for(let m=2;m<4;m++)g=f+op[a][m],!(g&136)&&(this._board[g]?.color===l?hr(o,a,f,g,ln,this._board[g].type,Qe.CAPTURE):g===this._epSquare&&hr(o,a,f,g,ln,ln,Qe.EP_CAPTURE))}else{if(r&&r!==p)continue;for(let m=0,_=g_[p].length;m<_;m++){let v=g_[p][m];for(g=f;g+=v,!(g&136);){if(!this._board[g])hr(o,a,f,g,p);else{if(this._board[g].color===a)break;hr(o,a,f,g,p,this._board[g].type,Qe.CAPTURE);break}if(p===cp||p===pn)break}}}}if((r===void 0||r===pn)&&(!d||u===this._kings[a])){if(this._castling[a]&Qe.KSIDE_CASTLE){let f=this._kings[a],p=f+2;!this._board[f+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,p)&&hr(o,a,this._kings[a],p,pn,void 0,Qe.KSIDE_CASTLE)}if(this._castling[a]&Qe.QSIDE_CASTLE){let f=this._kings[a],p=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,p)&&hr(o,a,this._kings[a],p,pn,void 0,Qe.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let h=[];for(let f=0,p=o.length;f<p;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(ap,t);else if(typeof e=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(e.from===Sn(r[o].from)&&e.to===Sn(r[o].to)&&(!("promotion"in r[o])||e.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Qe.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Xo(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=dl(t);if(this._push(e),e.flags&Qe.NULL_MOVE){t===wi&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=En;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Qe.EP_CAPTURE&&(this._turn===wi?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===pn){if(this._kings[t]=e.to,e.flags&Qe.KSIDE_CASTLE){let i=e.to-1,r=e.to+1;this._movePiece(r,i)}else if(e.flags&Qe.QSIDE_CASTLE){let i=e.to+1,r=e.to-2;this._movePiece(r,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,r=ur[t].length;i<r;i++)if(e.from===ur[t][i].square&&this._castling[t]&ur[t][i].flag){this._castling[t]^=ur[t][i].flag;break}}if(this._castling[n]){for(let i=0,r=ur[n].length;i<r;i++)if(e.to===ur[n][i].square&&this._castling[n]&ur[n][i].flag){this._castling[n]^=ur[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Qe.BIG_PAWN){let i;t===wi?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===ln&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===ln&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=En}else this._epSquare=En;e.piece===ln?this._halfMoves=0:e.flags&(Qe.CAPTURE|Qe.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===wi&&this._moveNumber++,this._turn=n,this._hash^=sp}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Xo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sp;let n=this._turn,i=dl(n);if(t.flags&Qe.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Qe.EP_CAPTURE){let r;n===wi?r=t.to-16:r=t.to+16,this._set(r,{type:ln,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(Qe.KSIDE_CASTLE|Qe.QSIDE_CASTLE)){let r,o;t.flags&Qe.KSIDE_CASTLE?(r=t.to+1,o=t.to-1):(r=t.to-2,o=t.to+1),this._movePiece(o,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let r=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let p=h.length>0?" ":"";h=`${h}${p}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let p of f.split(" "))if(p){if(h+p.length>t){for(;c();)h--;n.push(e),h=0}n.push(p),h+=p.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>t&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>t&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??up[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=up[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=Xw(e);this.reset();let r=i.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Qe.KSIDE_CASTLE)n="O-O";else if(e.flags&Qe.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Qe.NULL_MOVE)return ap;if(e.piece!==ln){let i=lT(e,t);n+=e.piece.toUpperCase()+i}e.flags&(Qe.CAPTURE|Qe.EP_CAPTURE)&&(e.piece===ln&&(n+=Sn(e.from)[0]),n+="x"),n+=Sn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=lp(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==ap)return{color:this._turn,from:0,to:0,piece:"k",flags:Qe.NULL_MOVE};let i=x_(n),r=this._moves({legal:!0,piece:i});for(let h=0,f=r.length;h<f;h++)if(n===lp(this._moveToSan(r[h],r)))return r[h];if(t)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),i=x_(n),r=this._moves({legal:!0,piece:o||i}),!c)return null;for(let h=0,f=r.length;h<f;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&$e[l]==r[h].from&&$e[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(d){let p=Sn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&$e[c]==r[h].to&&(l==p[0]||l==p[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(n===lp(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=$e.a8;t<=$e.h1;t++){if(ml(t)===0&&(e+=" "+"87654321"[$r(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===zn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let r=0,o=t.length;r<o;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=$e.a8;n<=$e.h1;n++)this._board[n]==null?t.push(null):t.push({square:Sn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in $e){let t=$e[e];return($r(t)+ml(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new Xo(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[pn,fr])t[i]!==void 0&&(t[i]?this._castling[e]|=hh[i]:this._castling[e]&=~hh[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[pn]===void 0||t[pn]===n[pn])&&(t[fr]===void 0||t[fr]===n[fr])}getCastlingRights(e){return{[pn]:(this._castling[e]&hh[pn])!==0,[fr]:(this._castling[e]&hh[fr])!==0}}moveNumber(){return this._moveNumber}}});function S_(s=cT){let e=new ph,t=[],n={};for(let a of e.board())for(let l of a){if(!l)continue;let c=`${l.color}${l.type.toUpperCase()}-${l.square}`;t.push({id:c,type:l.type,color:l.color,start:l.square}),n[l.square]=c}let i=()=>{let a={};for(let l of t)a[l.id]=null;for(let[l,c]of Object.entries(n))a[c]=l;return a},r=[i()],o=[];for(let a of s){let l;try{l=e.move(a)}catch{throw new Error(`[blitz-chess] Illegal move "${a}" at ply ${o.length+1}`)}let c=[],u=null;if(l.captured){let h=l.flags.includes("e")?l.to[0]+l.from[1]:l.to;u=n[h],delete n[h]}let d=n[l.from];if(delete n[l.from],n[l.to]=d,c.push({id:d,from:l.from,to:l.to}),l.flags.includes("k")||l.flags.includes("q")){let h=l.from[1],[f,p]=l.flags.includes("k")?["h","f"]:["a","d"],g=n[f+h];delete n[f+h],n[p+h]=g,c.push({id:g,from:f+h,to:p+h})}l.promotion&&(c[0].promotion=l.promotion),o.push({san:l.san,piece:l.piece,color:l.color,movers:c,captured:u,check:e.inCheck(),mate:e.isCheckmate()}),r.push(i())}if(!e.isCheckmate())throw new Error("[blitz-chess] Game did not end in checkmate");return{pieces:t,states:r,plies:o}}function Ni(s){let e=uT.indexOf(s[0]),t=parseInt(s[1],10)-1;return[e-3.5,3.5-t]}var cT,uT,gh=Hn(()=>{y_();cT=["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Be7","Nxd4","O-O","Nc3","Nxd4","Qxd4","d6","Bf4","Re8","Rad1","Nd7","Qd5","Nb6","Qxf7+","Kh8","Be5","dxe5","Rxd8","Rxd8","Qxe7","Bf5","exf5","Rd6","Be6","Rc6","f6","Rg8","fxg7+","Rxg7","Qe8+","Rg8","Qxg8#"],uT="abcdefgh"});function vh(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function T_(s,e=8,t=!1){let n=[],i=s.length,r=a=>t?s[(a+i)%i]:s[Math.max(0,Math.min(i-1,a))],o=t?i:i-1;for(let a=0;a<o;a++){let l=r(a-1),c=r(a),u=r(a+1),d=r(a+2);for(let h=0;h<e;h++){let f=h/e,p=f*f,g=p*f,m=_=>.5*(2*c[_]+(-l[_]+u[_])*f+(2*l[_]-5*c[_]+4*u[_]-d[_])*p+(-l[_]+3*c[_]-3*u[_]+d[_])*g);n.push([m(0),m(1)])}}return t||n.push(s[i-1]),n}function Fi(s,{sub:e=10,reject:t=null}={}){let n=T_(s,e),i=[],r=0;for(let o=0;o<n.length-1;o++){let[a,l]=n[o],[c,u]=n[o+1],d=c-a,h=u-l,f=Math.hypot(d,h)||1e-6,p=Math.PI*(l+u)*f+1e-7;r+=p,i.push({y0:a,r0:l,dy:d,dr:h,nR:d/f,nY:-h/f,acc:r})}return{kind:"lathe",prof:n,reject:t,area:()=>r,sample(o){let a=o()*r,l=0,c=i.length-1;for(;l<c;){let w=l+c>>1;i[w].acc<a?l=w+1:c=w}let u=i[l],d=o(),h=u.y0+u.dy*d,f=Math.max(0,u.r0+u.dr*d),p=o()*Math.PI*2,g=Math.cos(p),m=Math.sin(p),_=g*f,v=m*f;return t&&t(_,h,v)?null:[_,h,v,g*u.nR,u.nY,m*u.nR]}}}function hT(s,e,t,n=1){let i=Math.PI*(t*t-e*e);return{area:()=>i,sample(r){let o=Math.sqrt(e*e+r()*(t*t-e*e)),a=r()*Math.PI*2;return[Math.cos(a)*o,s,Math.sin(a)*o,0,n,0]}}}function gl(s,e,t,n,i,r,o=null){let a=4*Math.PI*Math.pow((Math.pow(n*i,1.6)+Math.pow(n*r,1.6)+Math.pow(i*r,1.6))/3,.625);return{kind:"ellipsoid",c:[s,e,t],r:[n,i,r],reject:o,area:()=>a,sample(l){let c=l()*2-1,u=l()*Math.PI*2,d=Math.sqrt(1-c*c),h=Math.cos(u)*d,f=c,p=Math.sin(u)*d,g=s+h*n,m=e+f*i,_=t+p*r;if(o&&o(g,m,_))return null;let v=new Z(h/n,f/i,p/r).normalize();return[g,m,_,v.x,v.y,v.z]}}}function M_(s,e,t,n,i,r){let o=[i*r,i*r,n*r,n*r,n*i,n*i],a=o.reduce((l,c)=>l+c,0);return{area:()=>2*a,sample(l){let c=l()*a,u=0;for(;c>o[u];)c-=o[u],u++;let d=l()-.5,h=l()-.5,f=u%2?.5:-.5;return u<2?[s+f*n,e+d*i,t+h*r,Math.sign(f),0,0]:u<4?[s+d*n,e+f*i,t+h*r,0,Math.sign(f),0]:[s+d*n,e+h*i,t+f*r,0,0,Math.sign(f)]}}}function fT(s,e,t,n,i,r=5,o=.3){let a=h=>{let f=Math.PI*2/r;return(h%f+f)%f<o},l=2*Math.PI*(t+n)*(e-s),c=Math.PI*(n*n-t*t),u=r*2*(n-t)*(e-i),d=l+c+u;return{area:()=>d,sample(h){let f=h()*d;if(f<l){let b=h()<n/(t+n),S=b?n:t,x=h()*Math.PI*2,M=s+h()*(e-s);if(M>i&&a(x))return null;let I=b?1:-1;return[Math.cos(x)*S,M,Math.sin(x)*S,Math.cos(x)*I,0,Math.sin(x)*I]}if(f<l+c){let b=Math.sqrt(t*t+h()*(n*n-t*t)),S=h()*Math.PI*2,x=!a(S);return[Math.cos(S)*b,x?e:i,Math.sin(S)*b,0,1,0]}let p=Math.PI*2/r,g=Math.floor(h()*r),m=h()<.5?0:o,_=g*p+m,v=t+h()*(n-t),w=i+h()*(e-i),y=m===0?1:-1;return[Math.cos(_)*v,w,Math.sin(_)*v,-Math.sin(_)*y,0,Math.cos(_)*y]}}}function dT(s,e,{bevel:t=.1,reject:n=null,gradBias:i=!0}={}){let r=1/0,o=-1/0,a=1/0,l=-1/0;for(let[p,g]of s)r=Math.min(r,p),o=Math.max(o,p),a=Math.min(a,g),l=Math.max(l,g);let c=(p,g)=>{let m=!1;for(let _=0,v=s.length-1;_<s.length;v=_++){let[w,y]=s[_],[b,S]=s[v];y>g!=S>g&&p<(b-w)*(g-y)/(S-y)+w&&(m=!m)}return m},u=(p,g)=>{let m=1/0;for(let _=0,v=s.length-1;_<s.length;v=_++){let[w,y]=s[v],[b,S]=s[_],x=b-w,M=S-y,I=Math.max(0,Math.min(1,((p-w)*x+(g-y)*M)/(x*x+M*M)));m=Math.min(m,Math.hypot(p-w-x*I,g-y-M*I))}return m},d=(p,g)=>{let m=Math.min(1,u(p,g)/t);return e(p,g)*Math.sqrt(1-(1-m)*(1-m))},h=0;for(let p=0,g=s.length-1;p<s.length;g=p++)h+=(s[g][0]+s[p][0])*(s[g][1]-s[p][1]);h=Math.abs(h/2)*2.6;let f=.004;return{area:()=>h,h:d,inside:c,sample(p){for(let g=0;g<30;g++){let m=r+p()*(o-r),_=a+p()*(l-a);if(!c(m,_))continue;let v=d(m,_),w=(d(m+f,_)-d(m-f,_))/(2*f),y=(d(m,_+f)-d(m,_-f))/(2*f);if(i){let M=Math.sqrt(1+w*w+y*y);if(p()*4>M)continue}let b=p()<.5?1:-1,S=b*v;if(n&&n(m,_,S))continue;let x=new Z(-w*b,-y*b,1*b).normalize();return[m,_,S,x.x*b*b,x.y,x.z]}return null}}}function xh(s,e,t=1,n=.002){return{area:()=>t,sample(i){let r=i(),[o,a]=s(r);if(!e.inside(o,a))return null;let l=i()<.5?1:-1,c=l*Math.max(0,e.h(o,a)-n);return[o+(i()-.5)*.004,a+(i()-.5)*.004,c,0,0,l]}}}function b_(s,e,t,n,i,r=0){return{area:()=>i,sample(o){let a=o()*Math.PI*2,l=s+Math.cos(a)*t,c=e+Math.sin(a)*t,u=r||(o()<.5?1:-1);return[l,c,u*n.h(l,c),0,0,u]}}}function pT(s){let e=s();return e<.7?0:e<.9?1:e<.955?2:3}function E_(s,e,t){let n=new Float32Array(e*3),i=new Float32Array(e*3),r=new Float32Array(e*4),o=new Float32Array(e),a=new Float32Array(e),l=new Float32Array(e),c=new Z;for(let d=0;d<e;d++){let h=s[d],f=(t()-.5)*.006;n.set([h[0]+h[3]*f,h[1]+h[4]*f,h[2]+h[5]*f],d*3),i.set([h[3],h[4],h[5]],d*3),c.set(t()-.5,t()*.9+.1,t()-.5).normalize(),r.set([c.x,c.y,c.z,t()],d*4),o[d]=pT(t),a[d]=Math.min(1.7,.55+Math.pow(t(),2.2)*1.1),l[d]=t()}let u=new sn;return u.setAttribute("position",new Mt(n,3)),u.setAttribute("normal",new Mt(i,3)),u.setAttribute("aRand",new Mt(r,4)),u.setAttribute("aKind",new Mt(o,1)),u.setAttribute("aSize",new Mt(a,1)),u.setAttribute("aTone",new Mt(l,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1.5,u}function gT(s,e,t,n){let i=s.prof,r=[0];for(let c=1;c<i.length;c++)r.push(r[c-1]+Math.hypot(i[c][0]-i[c-1][0],i[c][1]-i[c-1][1]));let o=r[r.length-1],a=Math.max(1,Math.round(o/(e*.88))),l=0;for(let c=0;c<=a;c++){let u=c/a*o;for(;l<i.length-2&&r[l+1]<u;)l++;let d=(u-r[l])/Math.max(1e-9,r[l+1]-r[l]),[h,f]=i[l],[p,g]=i[l+1],m=h+(p-h)*d,_=f+(g-f)*d,v=p-h,w=g-f,y=Math.hypot(v,w)||1,b=v/y,S=-w/y,x=Math.max(1,Math.round(2*Math.PI*_/e));if(_<e*.3){t.push([0,m,0,0,Math.sign(S)||1,0,0,1]);continue}let M=c%2*.5,I=Math.abs(w/Math.max(1e-6,Math.abs(v)+Math.abs(w)))>.55&&_>.15;for(let R=0;R<x;R++){let N=(R+M)/x*Math.PI*2+(n()-.5)*.08/x,O=Math.cos(N),K=Math.sin(N),D=O*_,$=K*_;if(s.reject&&s.reject(D,m,$))continue;let G=0;Math.abs(S)<.55&&R%4===0&&c%2===0?G=1:I&&R%6===0&&(G=2),t.push([D,m,$,O*b,S,K*b,G,1])}}}function _T(s,e,t){let[n,i,r]=s.c,[o,a,l]=s.r,c=Math.max(12,Math.round(s.area()/(e*e*.92)));for(let u=0;u<c;u++){let d=1-2*(u+.5)/c,h=Math.sqrt(1-d*d),f=mT*u,p=Math.cos(f)*h,g=Math.sin(f)*h,m=n+p*o,_=i+d*a,v=r+g*l;if(s.reject&&s.reject(m,_,v))continue;let w=new Z(p/o,d/a,g/l).normalize();t.push([m,_,v,w.x,w.y,w.z,u%11===0?2:0,1])}}function xT(s,e,t){let n=Math.round(2*Math.PI*s.r/(e*.45));for(let i=0;i<n;i++){let r=i/n*Math.PI*2,o=Math.cos(r),a=Math.sin(r);t.push([o*s.r,s.y,a*s.r,o,0,a,0,.9])}}function vT(s,e,t){let n=Math.hypot(s.y1-s.y0,s.r1-s.r0),i=Math.round(n/(e*.5));for(let r=0;r<s.flutes;r++){let o=r/s.flutes*Math.PI*2,a=Math.cos(o),l=Math.sin(o);for(let c=0;c<=i;c++){let u=c/i,d=s.y0+(s.y1-s.y0)*u,h=s.r0+(s.r1-s.r0)*u+.003;t.push([a*h,d,l*h,a,.4,l,c%3===0?1:0,.9])}}}function yT(s,e){let t=hp.q(!0),n=g=>{let m=[];for(let _ of t)_.kind==="lathe"?gT(_,g,m,e):_.kind==="ellipsoid"?_T(_,g,m):_.kind==="ring"?xT(_,g,m):_.kind==="flutes"&&vT(_,g,m);return m},i=.012,r=n(i);i*=Math.sqrt(r.length/s),r=n(i);let o=r.length,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Float32Array(o),d=new Float32Array(o),h=new Float32Array(o),f=new Z;for(let g=0;g<o;g++){let m=r[g],_=(e()-.5)*i*.12;a.set([m[0]+m[3]*_,m[1]+m[4]*_,m[2]+m[5]*_],g*3),l.set([m[3],m[4],m[5]],g*3),f.set(e()-.5,e()*.9+.1,e()-.5).normalize(),c.set([f.x,f.y,f.z,e()],g*4),u[g]=m[6],d[g]=m[6]===1?.95:.9+e()*.14,h[g]=.7+.3*m[7]*e()}let p=new sn;return p.setAttribute("position",new Mt(a,3)),p.setAttribute("normal",new Mt(l,3)),p.setAttribute("aRand",new Mt(c,4)),p.setAttribute("aKind",new Mt(u,1)),p.setAttribute("aSize",new Mt(d,1)),p.setAttribute("aTone",new Mt(h,1)),p.computeBoundingSphere(),p.boundingSphere.radius+=1.5,p}function A_(s=1,e=1858){let t={},n=e;for(let i of["p","r","n","b","q","k","Q"]){let r=vh(n++*7919);if(i==="Q"){t.Q=yT(Math.round(w_.Q*s),r);continue}let o=hp[i](),a=o.map(h=>h.area()),l=a.reduce((h,f)=>h+f,0),c=Math.max(400,Math.round(w_[i]*s)),u=[],d=0;for(;u.length<c&&d++<c*40;){let h=r()*l,f=0;for(;h>a[f]&&f<o.length-1;)h-=a[f],f++;let p=o[f].sample(r);p&&u.push(p)}t[i]=E_(u,u.length,r)}return t}function C_(s,e=26e3,t=4242){let n=vh(t),i=hp[s](!0),r=i.map(d=>d.area()),o=r.reduce((d,h)=>d+h,0),a=[],l=0;for(;a.length<e&&l++<e*40;){let d=n()*o,h=0;for(;d>r[h]&&h<i.length-1;)d-=r[h],h++;let f=i[h].sample(n);f&&a.push(f)}let c=E_(a,a.length,n),u=c.getAttribute("aSize");for(let d=0;d<u.count;d++)u.array[d]=.85+n()*.2;return c}var _h,Yo,hp,w_,mT,fp=Hn(()=>{Na();_h=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};Yo=[[0,0],[0,.36],[.02,.385],[.045,.39],[.07,.375],[.09,.345],[.11,.33],[.13,.345],[.15,.345],[.17,.32],[.2,.28]],hp={p(){return[Fi([...Yo,[.25,.22],[.32,.165],[.4,.125],[.46,.115],[.475,.17],[.495,.205],[.515,.2],[.53,.15],[.545,.1],[.56,.09]]),gl(0,.685,0,.148,.148,.148)]},r(){return[Fi([...Yo,[.24,.27],[.32,.245],[.5,.228],[.66,.225],[.72,.24],[.76,.28],[.79,.305],[.81,.31]],{sub:12}),fT(.81,1,.235,.31,.91,5,.32),hT(.9,0,.235,1)]},b(){let s=new Z(.75,.66,0).normalize(),e=(t,n)=>Math.abs((t-.02)*s.x+(n-1.02)*s.y)<.016&&t>-.03&&n>.86;return[Fi([...Yo,[.25,.23],[.33,.18],[.45,.14],[.58,.115],[.66,.105],[.675,.17],[.7,.195],[.72,.19],[.74,.14],[.76,.1]],{sub:12}),Fi([[.76,.1],[.8,.14],[.87,.172],[.95,.176],[1.03,.15],[1.1,.105],[1.15,.06],[1.175,.02],[1.18,0]],{sub:14,reject:e}),Fi([[1.17,0],[1.18,.022],[1.19,.018],[1.2,0]],{sub:4}),gl(0,1.235,0,.038,.038,.038)]},q(s=!1){let e=[Fi([...Yo,[.22,.265],[.28,.226],[.36,.19],[.48,.158],[.62,.136],[.76,.123],[.84,.122],[.858,.165],[.875,.205],[.895,.216],[.915,.205],[.93,.158],[.945,.198],[.96,.206],[.977,.19],[.995,.134]],{sub:s?16:10}),Fi([[.995,.134],[1.06,.152],[1.13,.192],[1.2,.232],[1.25,.258],[1.275,.268],[1.285,.256],[1.29,.238]],{sub:s?14:8}),Fi([[1.27,.222],[1.31,.185],[1.345,.125],[1.37,.065],[1.378,.03],[1.39,.032],[1.4,0]],{sub:s?10:6}),gl(0,1.452,0,.056,.056,.056)],t=9;for(let n=0;n<t;n++){let i=n/t*Math.PI*2+.17;e.push(gl(Math.cos(i)*.262,1.318,Math.sin(i)*.262,.03,.058,.03)),e.push(gl(Math.cos(i)*.272,1.39,Math.sin(i)*.272,.024,.024,.024))}if(s){let n=(r,o,a)=>({kind:"ring",y:r,r:o,area:()=>a,sample(l){let c=l()*Math.PI*2;return[Math.cos(c)*o,r,Math.sin(c)*o,Math.cos(c),0,Math.sin(c)]}});e.push(n(.858,.166,.01),n(.93,.16,.01),n(1.276,.27,.016),n(.22,.266,.014),n(.045,.392,.014),n(.995,.136,.01));let i=18;e.push({kind:"flutes",flutes:i,y0:1.005,y1:1.265,r0:.139,r1:.267,area:()=>.05,sample(r){let o=Math.floor(r()*i),a=o/i*Math.PI*2,l=r(),c=1.005+l*.26,u=.136+l*.128+.003;return[Math.cos(a)*u,c,Math.sin(a)*u,Math.cos(a),.4,Math.sin(a)]}})}return e},k(){return[Fi([...Yo,[.26,.24],[.38,.185],[.58,.148],[.8,.128],[.9,.13],[.93,.2],[.96,.218],[.985,.212],[1.005,.155],[1.03,.14],[1.12,.18],[1.2,.225],[1.26,.25],[1.285,.252]],{sub:12}),Fi([[1.285,.252],[1.3,.215],[1.335,.17],[1.365,.105],[1.38,.05],[1.385,0]],{sub:8}),Fi([[1.38,0],[1.385,.04],[1.41,.034],[1.42,0]],{sub:4}),M_(0,1.55,0,.052,.26,.052),M_(0,1.585,0,.19,.052,.052)]},n(s=!1){let t=T_([[.27,.22],[.255,.33],[.2,.45],[.17,.55],[.2,.625],[.3,.665],[.44,.69],[.555,.722],[.6,.77],[.607,.83],[.578,.882],[.5,.918],[.4,.962],[.3,1.022],[.22,1.09],[.17,1.17],[.14,1.295],[.08,1.225],[.02,1.205],[-.03,1.285],[-.085,1.2],[-.16,1.1],[-.24,.96],[-.29,.8],[-.31,.62],[-.305,.45],[-.29,.31],[-.29,.22]],s?7:5,!0),n=(u,d)=>{let h=_h(.14,.6,u)*_h(.6,.8,d),f=_h(1.17,1.3,d);return .172-.08*h-.1*f+.01*_h(.9,.3,d)},i=[.29,.99],r=[.545,.865],a=dT(t,n,{bevel:.105,reject:(u,d)=>Math.hypot(u-i[0],d-i[1])<.024||Math.hypot(u-r[0],d-r[1])<.014||u>.42&&u<.61&&Math.abs(d-(.765+(u-.42)*.13))<.006}),l=(u,d,h)=>f=>[(1-f)*(1-f)*u[0]+2*(1-f)*f*d[0]+f*f*h[0],(1-f)*(1-f)*u[1]+2*(1-f)*f*d[1]+f*f*h[1]],c=[Fi([...Yo,[.22,.27],[.24,.255]],{sub:10}),a,b_(i[0],i[1],.03,a,.012),b_(r[0],r[1],.019,a,.006),xh(l([.21,.64],[.27,.84],[.43,.9]),a,.014),xh(l([.2,1.07],[.27,1.03],[.36,1.035]),a,.008),xh(l([.21,.66],[.13,.75],[.07,.9]),a,.008)];for(let u=0;u<13;u++){let d=u/12,h=1.17-d*.78,f=-.1-.2*Math.sin(Math.PI*Math.min(1,d*1.3))-.02;c.push(xh(l([f,h],[f+.05,h-.02],[f+.1,h-.07]),a,.006))}return c}},w_={p:3300,r:4800,n:7600,b:4800,q:6200,k:6200,Q:4e4};mT=Math.PI*(3-Math.sqrt(5))});function R_(s=1,e=64){let t=vh(e),n=[],i=[],r=[],o=[],a=(h,f,p,g,m,_)=>{n.push(h,f,p),i.push(g),r.push(m),o.push(_)},l=Math.round(170*Math.sqrt(s));for(let h=0;h<l;h++)for(let f=0;f<l;f++){let p=-4+(h+t())/l*8,g=-4+(f+t())/l*8,m=Math.floor(p+4),_=Math.floor(4-g),v=(m+_)%2===0;!v&&t()<.78||a(p,0,g,0,v?.42:.16,.8+t()*.5)}let c=Math.round(5200*s);for(let h=0;h<c;h++){let f=Math.floor(t()*4),p=t()<.65?4:4.16,g=-p+t()*2*p,[m,_]=f===0?[g,p]:f===1?[g,-p]:f===2?[p,g]:[-p,g];a(m,0,_,0,p===4?.8:.42,.9)}for(let h=0;h<8;h++){let f=h-3.5;for(let p=0;p<40*s+10;p++){let g=4.24+t()*.14;a(f,0,g,0,.42,.7),a(f,0,-g,0,.42,.7),a(g,0,f,0,.42,.7),a(-g,0,f,0,.42,.7)}}let u=Math.round(42e3*s);for(let h=0;h<u;h++){let f=4.4+Math.pow(t(),1.6)*34,p=t()*Math.PI*2,g=Math.cos(p)*f,m=Math.sin(p)*f*.85;if(Math.abs(g)<4.35&&Math.abs(m)<4.35)continue;let _=.26*Math.exp(-(f-4.4)/13);a(g,(t()-.5)*.01,m,t()<.08?1:0,_,.6+t()*.6)}for(let h=-22;h<=22;h+=2)for(let f=-22;f<=22;f+=2){if(Math.abs(h)<=5&&Math.abs(f)<=5)continue;let p=Math.hypot(h,f);p>23||t()<.35||a(h,0,f,3,.4*Math.exp(-(p-5)/8),1.1)}let d=new sn;return d.setAttribute("position",new Wt(n,3)),d.setAttribute("aKind",new Wt(i,1)),d.setAttribute("aAlpha",new Wt(r,1)),d.setAttribute("aSize",new Wt(o,1)),d.computeBoundingSphere(),d}function P_(s=30){let e=[],t=[],n=[],i=[],r=(a,l)=>{if(Math.abs(a)<=4.001&&Math.abs(l)<=4.001)return .26;let u=Math.max(Math.abs(a),Math.abs(l))-4;return .17*Math.exp(-u/18)};for(let a=-s;a<=s;a++)for(let l=-s;l<s;l++){let c=Math.abs(a)<=4&&l>=-4&&l<4,u=c;e.push(a,.002,l,a,.002,l+1);let d=Math.abs(a)===4&&c?2.2:1;t.push(r(a,l)*d,r(a,l+1)*d),n.push(u?1:0,u?1:0),i.push(1,1);let h=Math.abs(a)<=4&&l>=-4&&l<4;e.push(l,.002,a,l+1,.002,a);let f=Math.abs(a)===4&&h?2.2:1;t.push(r(l,a)*f,r(l+1,a)*f),n.push(h?1:0,h?1:0),i.push(0,0)}let o=new sn;return o.setAttribute("position",new Wt(e,3)),o.setAttribute("aAlpha",new Wt(t,1)),o.setAttribute("aSolid",new Wt(n,1)),o.setAttribute("aDir",new Wt(i,1)),o}function I_(s){let n=document.createElement("canvas");n.width=128,n.height=80;let i=n.getContext("2d"),r=new ga(n);r.minFilter=xn,r.magFilter=xn,r.generateMipmaps=!1;let o=[],a="",l="filter"in i;return{texture:r,collect(){o=s?Array.from(document.querySelectorAll(s)):[],a=""},update(){let c=window.innerWidth,u=window.innerHeight,d=[];for(let p of o){let g=p.getBoundingClientRect();g.bottom<-40||g.top>u+40||g.width===0||d.push(g)}let h=d.map(p=>`${p.left|0},${p.top|0},${p.width|0},${p.height|0}`).join("|")+c+"x"+u;if(h===a)return!1;a=h,i.clearRect(0,0,128,80),i.fillStyle="#fff",l&&(i.filter="blur(2.5px)");let f=10;for(let p of d)i.fillRect((p.left-f)/c*128,(p.top-f)/u*80,(p.width+f*2)/c*128,(p.height+f*2)/u*80);return l&&(i.filter="none"),r.needsUpdate=!0,!0}}}var L_=Hn(()=>{Na();fp()});var Vn,dr,dp,D_,N_,F_,O_,U_,B_,k_,z_,V_,G_,H_,W_,X_,q_,Y_,$_,pp=Hn(()=>{Vn=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform sampler2D uMask;   // soft screen-space mask of text blocks
  uniform vec2 uRes;
  uniform float uMaskAmt;
  float depthFade(float d) { return 1.0 - smoothstep(uFogNear, uFogFar, d); }
`,dr=`
  float textClear() {
    vec2 uv = gl_FragCoord.xy / uRes;
    return 1.0 - uMaskAmt * texture2D(uMask, uv).r;
  }
`,dp=`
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
`,D_=`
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
`,N_=`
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
  ${dr}
  ${dp}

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
`,F_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,O_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${dr}
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = uStrength * (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * depthFade(vDepth)) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,U_=`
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
`,B_=`
  uniform vec3 uColor;
  varying float vAlpha;
  ${Vn}
  ${dr}
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.25, 0.5, d)) * textClear();
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,k_=`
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
`,z_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Vn}
  ${dr}
  ${dp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    float r = clamp(vRing * 1.3, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, r);
    float a = s * uOpacity * clamp(vAlpha + vRing * 0.85, 0.0, 1.0) * textClear();
    if (a < 0.006) discard;
    gl_FragColor = vec4(col, a);
  }
`,V_=`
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
`,G_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Vn}
  ${dr}
  void main() {
    // fine dotted rule (the board frame stays a solid hairline)
    float along = vDir > 0.5 ? vXZ.y : vXZ.x;
    float dots = step(fract(along * 16.0), 0.42);
    float a = vAlpha * uOpacity * mix(dots, 1.0, vSolid) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,H_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,W_=`
  uniform vec3 uAccent;
  uniform float uStrength;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${dr}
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
`,X_=`
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  void main() {
    vXZ = position.xz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,q_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  ${dr}
  void main() {
    vec2 sq = floor(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float dark = 1.0 - mod(sq.x + sq.y, 2.0);
    vec2 f = fract(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float inset = step(0.035, f.x) * step(f.x, 0.965) * step(0.035, f.y) * step(f.y, 0.965);
    float a = (dark * 0.075 * inset + (1.0 - dark) * 0.012) * uOpacity * mix(0.5, 1.0, depthFade(vDepth)) * textClear();
    if (a < 0.002) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,Y_=`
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
`,$_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vAlpha;
  varying float vKind;
  ${Vn}
  ${dr}
  ${dp}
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
`});function K_(s,e){let t={};for(let p in s)s[p]&&(t[s[p]]=p);let n=s[e];if(!n)return[];let i=e[1].toLowerCase(),r=e[0],[o,a]=$o(n),l=[],c=(p,g)=>p>=0&&p<8&&g>=0&&g<8,u=(p,g)=>{let m=o+p,_=a+g;for(;c(m,_)&&(l.push(xl(m,_)),!t[xl(m,_)]);)m+=p,_+=g},d=(p,g)=>{c(o+p,a+g)&&l.push(xl(o+p,a+g))},h=[[1,0],[-1,0],[0,1],[0,-1]],f=[[1,1],[1,-1],[-1,1],[-1,-1]];if((i==="r"||i==="q")&&h.forEach(([p,g])=>u(p,g)),(i==="b"||i==="q")&&f.forEach(([p,g])=>u(p,g)),i==="n"&&[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([p,g])=>d(p,g)),i==="k"&&[...h,...f].forEach(([p,g])=>d(p,g)),i==="p"){let p=r==="w"?1:-1;d(1,p),d(-1,p)}return l}function Q_(s,e){let t=new sn,n=new Float32Array(_l*3),i=new Float32Array(_l),r=new Float32Array(_l),o=new Float32Array(_l);t.setAttribute("position",new Mt(n,3)),t.setAttribute("aKind",new Mt(i,1)),t.setAttribute("aT",new Mt(r,1)),t.setAttribute("aW",new Mt(o,1)),t.setDrawRange(0,0);let a={...s,uReveal:{value:0},uStrength:{value:0},uColor:{value:new Ye},uSize:{value:2.9}},l=new xs(t,new rn({uniforms:a,vertexShader:Y_,fragmentShader:$_,transparent:!0,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=4;let c=0,u="",d=(m,_,v,w,y=1)=>{c>=_l||(n[c*3]=m,n[c*3+1]=.014,n[c*3+2]=_,i[c]=v,r[c]=w,o[c]=y,c++)},h=(m,_,v,w=0,y=.8,b=0,S=1)=>{let[x,M]=Ni(m),[I,R]=Ni(_),N=Math.hypot(I-x,R-M),O=Math.max(2,Math.round(N/v));for(let K=0;K<=O;K++){let D=K/O;d(x+(I-x)*D,M+(R-M)*D,w,b+(S-b)*D,y)}},f=(m,_,v=1)=>{let[w,y]=Ni(m);d(w,y,3,_,v)},p=(m,_,v=.55)=>{let[w,y]=Ni(m),b=.44;for(let S=0;S<=14;S++){let x=-b+2*b*S/14;d(w+x,y-b,0,_,v),d(w+x,y+b,0,_,v),d(w-b,y+x,0,_,v),d(w+b,y+x,0,_,v)}};function g(m,_){c=0;let v=_.states[m.state];if(m.type==="control"){let w=v[m.piece],y=$o(w),b={};for(let S of K_(v,m.piece)){let x=$o(S),M=Math.max(Math.abs(y[0]-x[0]),Math.abs(y[1]-x[1])),I=m.piece[1]==="N"?S:`${Math.sign(x[0]-y[0])},${Math.sign(x[1]-y[1])}`;(!b[I]||b[I].d<M)&&(b[I]={sq:S,d:M}),f(S,M/7,1),p(S,M/7+.05,.5)}for(let S in b)h(w,b[S].sq,.1,0,.75,0,b[S].d/7);a.uColor.value.set(m.piece[0]==="w"?e.blitz.mid:e.opponent.mid)}else if(m.type==="link"){let w=v[m.a],y=m.b.length===2?m.b:v[m.b];h(w,y,.06,0,1,0,1),m.also&&h(v[m.also],y,.06,0,1,0,1),p(y,1,.9),f(y,1,1),a.uColor.value.set(e.blitz.mid)}else if(m.type==="path"){let w=v[m.piece];h(w,m.to_,.07,0,.9,0,1);let[y,b]=$o(w),[S,x]=$o(m.to_),M=Math.max(Math.abs(S-y),Math.abs(x-b));for(let I=1;I<=M;I++){let R=xl(y+Math.sign(S-y)*I,b+Math.sign(x-b)*I);p(R,I/M,.45)}a.uColor.value.set(e.blitz.mid)}else if(m.type==="mate"){let w=v[m.queen],y=Object.keys(v).find(I=>I.startsWith("bK")&&v[I]),b=v[y],S=new Set(K_(v,m.queen)),[x,M]=$o(b);for(let I=-1;I<=1;I++)for(let R=-1;R<=1;R++){if(!I&&!R)continue;let N=x+I,O=M+R;if(N<0||N>7||O<0||O>7)continue;let K=xl(N,O);(S.has(K)||K===w)&&(h(w,K,.07,0,.8,0,.6),f(K,.6),p(K,.8,.6))}p(b,1,.9),v[m.support]&&h(v[m.support],w,.06,0,1,.2,1),a.uColor.value.set(e.queen.mid)}for(let w of["position","aKind","aT","aW"])t.getAttribute(w).needsUpdate=!0;t.setDrawRange(0,c)}return{points:l,update(m,_,v,w,y){let b=null,S=0,x=0;if(w.length&&_>.02&&m>=v.plies.length){b=ST;let I=_;S=Math.min(1,I/.15)*(1-Math.min(1,Math.max(0,(I-.7)/.28))),x=Math.min(1,I/.35),b.state=v.plies.length}else for(let I of w)if(m>I.from&&m<I.to){let R=I.to-I.from,N=(m-I.from)/R;b=I,S=Math.min(1,N/.25)*Math.min(1,(1-N)/.3),x=Math.min(1,N/.45);break}y&&(x=1);let M=b?JSON.stringify(b):"";M!==u&&(u=M,b?g(b,v):t.setDrawRange(0,0)),a.uStrength.value=b?S:0,a.uReveal.value=x,l.visible=!!b&&S>.005}}}var Z_,xl,$o,J_,ST,_l,j_=Hn(()=>{Na();gh();pp();Z_="abcdefgh",xl=(s,e)=>Z_[s]+(e+1),$o=s=>[Z_.indexOf(s[0]),+s[1]-1];J_=[{from:14.9,to:16.8,state:15,type:"control",piece:"wQ-d1"},{from:20.9,to:22.9,state:21,type:"link",a:"wB-f1",b:"f7",also:"wQ-d1"},{from:25.5,to:27,state:26,type:"path",piece:"wR-a1",to_:"d8"},{from:32.9,to:34.8,state:33,type:"control",piece:"wB-f1"},{from:38.9,to:40.4,state:39,type:"path",piece:"wQ-d1",to_:"h8"}],ST={type:"mate",queen:"wQ-d1",support:"wB-f1"},_l=6e3});function bT(s){let e={...ex,...s};return{cx:e.cam[0],cy:e.cam[1],cz:e.cam[2],tx:e.target[0],ty:e.target[1],tz:e.target[2],fov:e.fov,sx:e.sx,sy:e.sy,follow:e.follow,dim:e.dim,focus:e.focus,antic:e.antic,dof:e.dof}}function wT(s,e){let t={...ex,...s.shot},n=1+.42*e,i=t.cam.map((l,c)=>t.target[c]+(l-t.target[c])*n);i[1]+=.9*e;let r={...t,cam:i,fov:t.fov+5*e,sx:t.sx*(1-e),sy:t.sy*(1-e)-.16*e,dim:t.dim*(1-.1*e)};if(!s.mobile)return r;let o=Math.min(1,e*2),a={...r};for(let[l,c]of Object.entries(s.mobile)){let u=r[l];a[l]=Array.isArray(c)?c.map((d,h)=>u[h]+(d-u[h])*o):u+(c-u)*o}return a}function TT(s,e,t){if(e==="end")return 1;if(!s)return null;let n=s.getBoundingClientRect(),r=n.top+window.scrollY+e*n.height-window.innerHeight*.5;return Math.min(1,Math.max(0,r/t))}function tx(s,e=.003,t=1){if(!s.length)return s;s[s.length-1].p=Math.min(s[s.length-1].p,t);for(let n=s.length-2;n>=0;n--)s[n].p=Math.min(s[n].p,s[n+1].p-e);for(let n=1;n<s.length;n++)s[n].p=Math.max(s[n].p,s[n-1].p+e);return s}function nx(s,e,t,n,i=null){let r=[];for(let o of s){let a=o.ply!=null?i?i(o.ply):null:TT(e(o.section),o.at,t);a!==null&&r.push({p:a,v:bT(n>0?wT(o,n):o.shot)})}return r.sort((o,a)=>o.p-a.p),r[0].p=0,tx(r,.004)}function ix(s,e,t,n=.05){let i=[{p:0,ply:0}],r=window.innerHeight,o=s.filter(a=>a.el).sort((a,l)=>a.from-l.from);for(let a of o){let l=a.el.getBoundingClientRect(),c=l.top+window.scrollY,u=a.window,d=Math.min(1,Math.max(0,(u?c-r*u[0]:c-r*.88)/e)),h=Math.min(1,Math.max(0,(u?c-r*u[1]:c+l.height*.5-r*.5)/e));i.push({p:d,ply:a.from},{p:Math.max(h,d+.002),ply:a.to})}return i[i.length-1].ply<t&&i.push({p:1-n,ply:t}),i.slice(1).forEach(a=>{a.p=Math.max(a.p,.001)}),tx(i,.002,1-n)}function mp(s,e){if(e<=s[0].p)return s[0].ply;for(let t=1;t<s.length;t++)if(e<=s[t].p){let n=s[t-1],i=s[t];return n.ply+(i.ply-n.ply)*((e-n.p)/(i.p-n.p))}return s[s.length-1].ply}function sx(s,e,t){let n=s.length;if(e<=s[0].p)return Object.assign(t,s[0].v),t;if(e>=s[n-1].p)return Object.assign(t,s[n-1].v),t;let i=0;for(;i<n-2&&e>s[i+1].p;)i++;let r=s[i],o=s[i+1],a=o.p-r.p,l=(e-r.p)/a,c=l*l,u=c*l,d=2*u-3*c+1,h=u-2*c+l,f=-2*u+3*c,p=u-c;for(let g of MT){let m=v=>{if(v<=0||v>=n-1)return 0;let w=s[v-1],y=s[v+1],b=s[v],S=b.p-w.p,x=y.p-b.p,M=(b.v[g]-w.v[g])/S,I=(y.v[g]-b.v[g])/x;if(M*I<=0)return 0;let R=2*x+S,N=x+2*S;return(R+N)/(R/M+N/I)},_=d*r.v[g]+h*a*m(i)+f*o.v[g]+p*a*m(i+1);t[g]=_}return t}function rx(s,e,t){let n=s[0];for(let i of s)Math.abs(i.p-e)<Math.abs(n.p-e)&&(n=i);return Object.assign(t,n.v)}function gp(s,e){for(let t=1;t<s.length;t++){let n=s[t-1],i=s[t];if(e<=i.ply&&i.ply>n.ply)return n.p+(i.p-n.p)*Math.max(0,(e-n.ply)/(i.ply-n.ply))}return s[s.length-1].p}var MT,yh,ex,_p=Hn(()=>{MT=["cx","cy","cz","tx","ty","tz","fov","sx","sy","follow","dim","focus","antic","dof"],yh=[{section:"hero",at:0,shot:{cam:[1.1,1.16,7.3],target:[-.5,.76,3.5],fov:27,sx:.21,sy:0,focus:1,dof:.3},mobile:{cam:[2,1.62,9.7],target:[-.5,.8,3.5],fov:30,sx:0,sy:.21}},{section:"hero",at:.85,shot:{cam:[-1.7,1.8,7.7],target:[-.2,.5,2.2],fov:31,sx:.2,focus:.15,dof:.22}},{section:"services",at:.25,shot:{cam:[-3.7,2.7,6.5],target:[.1,.35,.6],fov:33,sx:.2,follow:.35,dof:.18}},{section:"services",at:.9,shot:{cam:[2.4,3.6,7.6],target:[.8,.3,1.4],fov:33,sx:.24,follow:.3,dof:.18}},{section:"workflow",at:.14,shot:{cam:[8.8,7.2,1],target:[0,.2,.4],fov:33,sx:-.25,follow:.3,dof:.12}},{ply:15,shot:{cam:[4.9,2.2,2.1],target:[-.6,.6,.3],fov:31,sx:-.27,follow:.4,dof:.22}},{section:"portfolio",at:.04,shot:{cam:[2.2,5.8,8.2],target:[-.3,.2,0],fov:34,sx:.22,follow:.35,dim:.9,dof:.12}},{section:"portfolio",at:.45,shot:{cam:[.8,9.2,7.2],target:[.2,0,-.6],fov:36,sx:0,follow:.3,dim:.62,dof:.08}},{section:"portfolio",at:.88,shot:{cam:[3.8,8.2,5.2],target:[.9,0,-1.6],fov:36,sx:0,follow:.35,dim:.62,dof:.08}},{ply:22.6,shot:{cam:[4.6,3.8,3.4],target:[1.7,.45,-2.2],fov:33,sx:.13,sy:.12,follow:.4,dof:.18}},{section:"contact",at:.35,shot:{cam:[4,2.8,4.4],target:[.4,.35,-1.8],fov:33,sx:.2,follow:.4,dof:.18}},{section:"contact",at:.8,shot:{cam:[3.3,2.2,1.9],target:[1.3,.6,-2.9],fov:31,sx:.22,antic:1,follow:.25,dof:.22}},{ply:36.5,shot:{cam:[4.8,2.6,-.2],target:[2,.5,-3],fov:32,sx:.18,follow:.45,dof:.18},mobile:{sy:.18}},{ply:39.4,shot:{cam:[6,1.7,-1.6],target:[1.8,.6,-3.4],fov:30,sx:.22,follow:.35,dof:.2},mobile:{sy:.18}},{ply:40.97,shot:{cam:[5.2,1.75,-.7],target:[2.95,.65,-3.45],fov:30,sx:.25,follow:.2,dof:.12},mobile:{sy:.18}},{section:"footer",at:"end",shot:{cam:[5.4,3.5,1.9],target:[2.9,.5,-3.3],fov:31,sx:.2,sy:-.04,dof:.06},mobile:{sy:.2}}],ex={fov:34,sx:0,sy:0,follow:0,dim:1,focus:0,antic:0,dof:.18}});var ax={};dx(ax,{createBlitzChess:()=>CT});function ET(s){if(s!=="auto")return s;let e=window.matchMedia("(pointer: coarse)").matches,t=Math.min(screen.width,screen.height)<700,n=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||8;return e||t?"low":n<=4||i<=4?"medium":"high"}function CT(s={}){let e={...xp,...s,sections:{...xp.sections,...s.sections},colors:{...xp.colors,...s.colors}},t=window.matchMedia("(prefers-reduced-motion: reduce)"),n=t.matches,i=ET(e.quality),r=AT[i],o=i==="low",a=S_(e.moves),l=a.plies.length,c=a.plies[l-1],u=new _u({antialias:!1,alpha:!1,powerPreference:"high-performance"}),d=new Ye(e.colors.background);u.setClearColor(d,1);let h=Math.min(window.devicePixelRatio||1,e.maxPixelRatio,r.dpr),f=h;u.setPixelRatio(f);let p=u.domElement;p.setAttribute("aria-hidden","true"),p.setAttribute("role","presentation"),p.className="blitz-chess-canvas",Object.assign(p.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"block",zIndex:String(e.zIndex),pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.9s cubic-bezier(.2,.7,.2,1)"}),(e.container||document.body).prepend(p);let g=new ha,m=new Wn(30,1,.08,120),_=I_(e.clearText),v={uFogNear:{value:10},uFogFar:{value:30},uMask:{value:_.texture},uRes:{value:new xt(1,1)},uMaskAmt:{value:e.textClearAmount},uTime:{value:0},uIdle:{value:n||!e.idle?0:1},uForm:{value:1},uPixelRatio:{value:f},uFocusDist:{value:5},uDof:{value:.2},uAccent:{value:new Ye(e.colors.accent)}},w={...v,uSize:{value:o?2:1.75},uRipple:{value:0},uOrigin:{value:new xt(...Ni(c.movers[0].to))},uColor:{value:new Ye(e.colors.field)},uOpacity:{value:1}},y=new xs(R_(r.field),new rn({uniforms:w,vertexShader:k_,fragmentShader:z_,transparent:!0,depthWrite:!1}));y.frustumCulled=!1,g.add(y);let b={...v,uFogNear:{value:10},uFogFar:{value:80},uColor:{value:new Ye(e.colors.field)},uOpacity:{value:1}},S=new pa(P_(56),new rn({uniforms:b,vertexShader:V_,fragmentShader:G_,transparent:!0,depthWrite:!1}));S.frustumCulled=!1,g.add(S);let x={...v,uColor:{value:new Ye(e.colors.field)},uOpacity:{value:1}},M=new ni(new Xs(8,8),new rn({uniforms:x,vertexShader:X_,fragmentShader:q_,transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.y=.001,g.add(M);let I=new Xs(1,1),R=[0,1,2,3].map(()=>{let A=new ni(I,new rn({uniforms:{...v,uStrength:{value:0},uOpacity:{value:1}},vertexShader:H_,fragmentShader:W_,transparent:!0,depthWrite:!1}));return A.rotation.x=-Math.PI/2,A.position.y=.006,A.visible=!1,A.renderOrder=1,g.add(A),A}),N=(A,Q,X)=>{let ce=R[A];if(!Q||X<.01){ce.visible=!1;return}let[U,de]=Ni(Q);ce.position.x=U,ce.position.z=de,ce.material.uniforms.uStrength.value=X,ce.visible=!0},O=o?260:560,K=new sn,D=new Float32Array(O),$=new Float32Array(O*3);for(let A=0;A<O;A++)D[A]=A/(O-1),$.set([Math.random()-.5,Math.random()-.5,Math.random()-.5],A*3);K.setAttribute("position",new Mt(new Float32Array(O*3),3)),K.setAttribute("aT",new Mt(D,1)),K.setAttribute("aJ",new Mt($,3));let G={...v,uFrom:{value:new Z},uTo:{value:new Z},uArc:{value:0},uProgress:{value:0},uStrength:{value:0},uSize:{value:2.2},uColor:{value:new Ye}},z=new xs(K,new rn({uniforms:G,vertexShader:U_,fragmentShader:B_,transparent:!0,depthWrite:!1}));z.frustumCulled=!1,z.renderOrder=3,g.add(z);let se=Q_(v,e.colors);g.add(se.points);let W=A_(r.density),L=new Z(-.62,.66,.42).normalize(),j={},be={},Fe=new Set([].concat(e.focusPiece||e.heroPiece||[])),ne=new Ye("#231e1b");for(let A of a.pieces){let Q=A.color==="w",X=A.id===e.heroPiece,ce=!!e.focusPiece&&Fe.has(A.id)&&!X,U=X||ce?e.colors.queen:Q?e.colors.blitz:e.colors.opponent,de=new rn({uniforms:{...v,uSize:{value:(X?2.45:2.3)*(o?1.15:1)},uLight:{value:L},uDissolve:{value:0},uEmph:{value:0},uOpacity:{value:1},uDark:{value:new Ye(U.dark)},uMid:{value:new Ye(U.mid)},uLightCol:{value:new Ye(U.light)}},vertexShader:D_,fragmentShader:N_,transparent:!0,depthWrite:!1}),Ce=X?W.Q:ce?C_(A.type,Math.round(26e3*r.density)):W[A.type];ce&&(de.uniforms.uSize.value=1.9*(o?1.15:1));let Pe=new xs(Ce,de);Pe.userData={...A,hero:X,featured:ce,baseQ:new di,palette:U},A.type==="n"&&Pe.userData.baseQ.setFromAxisAngle(In.DEFAULT_UP,Q?Math.PI/2:-Math.PI/2),Pe.quaternion.copy(Pe.userData.baseQ),Pe.renderOrder=2,g.add(Pe),j[A.id]=Pe;let et=new ni(I,new rn({uniforms:{...v,uColor:{value:ne},uStrength:{value:.2}},vertexShader:F_,fragmentShader:O_,transparent:!0,depthWrite:!1}));et.rotation.x=-Math.PI/2,et.position.y=.004,et.scale.setScalar(A.type==="p"?.72:.86),et.renderOrder=1,g.add(et),be[A.id]=et}let _e=j[e.heroPiece],we=!0,Ae=0,ye=[],Le=0,yt=-1,Ie=[],Ve=[],Ne=0,ke=A=>{let Q=e.sections[A];return typeof Q=="string"?document.querySelector(Q):Q||null};function ht(){return e.sync?e.sync.map(A=>({el:A.el||document.querySelector(A.selector),from:A.from,to:A.to,window:A.window||null})):Array.from(document.querySelectorAll("[data-chess-plies]")).map(A=>{let[Q,X]=A.dataset.chessPlies.split("-").map(Number),ce=A.dataset.chessWindow?A.dataset.chessWindow.split(",").map(Number):null;return{el:A,from:Q,to:X,window:ce}})}function ut(){let A=Math.max(1,it.maxScroll(window)),Q=window.innerWidth/window.innerHeight;Ne=Yi((1-Q)/.38),Ve=e.mode==="still"?[{p:0,ply:e.stillPly??l},{p:1,ply:e.stillPly??l}]:ix(ht(),A,l),Ie=nx(e.camera,ke,A,Ne,X=>gp(Ve,X)),_.collect(),v.uMaskAmt.value=e.textClearAmount*(1-.25*Ne),we=!0}let ee={p:0},Ze=zu.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:n?!0:e.scrub,onRefresh:ut,onUpdate:()=>{we=!0}}});Ze.fromTo(ee,{p:0},{p:1,ease:"none",duration:1});let Nt=Ze.scrollTrigger;Ze.progress(Nt.progress);let ft=e.intro&&!n&&Nt.progress<.02?-1:null,je=new Z,Tt=new Z,Et=new Z,V=new Z,dt=new di,at=(A,Q)=>{let[X,ce]=Ni(A);return Q.set(X,0,ce)};function Ge(A,Q){A=Math.min(l,Math.max(0,A)),n&&(A=Math.round(A));let X=Math.min(l,Math.floor(A)),ce=X>=l?0:A-X,U=a.states[X],de=a.plies[X],Ce=a.plies[X-1],Pe=Yi((ce-.08)/.84),et=Ko(Pe),gt=ox(et);for(let tt in j){let qe=j[tt],me=qe.material.uniforms,bt=U[tt];if(!bt){qe.visible=!1,be[tt].visible=!1;continue}qe.visible=!0,at(bt,qe.position),qe.quaternion.copy(qe.userData.baseQ),me.uDissolve.value=0,me.uEmph.value=Ce?.check&&Ce.movers[0].id===tt?.6*(1-et):0}if(G.uStrength.value=0,X>=l){let tt=j[c.movers[0].id];tt.material.uniforms.uEmph.value=1,N(0,null,0),N(1,c.movers[0].to,.9),N(2,null,0),Et.copy(tt.position)}else{if(de.movers.forEach((me,bt)=>{let st=j[me.id],Qt=bt===0?gt:ox(Ko((Pe-.3)/.7)),Ot=bt===0?et:Ko((Pe-.3)/.7);at(me.from,je),at(me.to,Tt);let Pt=st.userData.type==="n",Bt=Math.sin(Math.PI*Ot)*(Pt?.62:bt===1?.32:.04);if(st.position.lerpVectors(je,Tt,Qt),st.position.y=Bt,V.set(Tt.z-je.z,0,-(Tt.x-je.x)),V.lengthSq()>0&&(V.normalize(),dt.setFromAxisAngle(V,Math.sin(Math.PI*Ot)*(Pt?.16:.05)*(1-2*Ot)),st.quaternion.copy(dt).multiply(st.userData.baseQ)),bt===0){let Gt=st.material.uniforms;Gt.uEmph.value=de.mate?Ot:de.check?Math.max(Math.sin(Math.PI*Ot),.6*Ot):Math.sin(Math.PI*Ot);let cn=st.userData.hero||st.userData.featured?1:de.captured||de.check?.45:0;cn>0&&(G.uFrom.value.copy(je),G.uTo.value.copy(Tt),G.uArc.value=Pt?.62:.05,G.uProgress.value=Yi(Qt),G.uStrength.value=cn*Math.pow(Math.sin(Math.PI*Math.min(1,Ot*1.15)),.7)*(n?0:1),G.uColor.value.set(st.userData.palette.mid))}}),de.captured){let me=j[de.captured];me.material.uniforms.uDissolve.value=n?0:Ko((et-.42)/.58),n&&ce>.5&&(me.visible=!1,be[de.captured].visible=!1)}let tt=de.movers[0];N(0,tt.from,.85*(1-et)*Ko(ce/.12)),N(1,tt.to,.85*et),N(2,Ce?Ce.movers[0].to:null,Ce?.85*(1-Ko(ce/.5)):0);let qe=j[tt.id].position;Ce?Et.copy(j[Ce.movers[0].id].visible?j[Ce.movers[0].id].position:qe).lerp(qe,et):Et.copy(qe)}Q>.01&&X<l-1&&_e?(N(3,c.movers[0].to,.7*Q),_e.material.uniforms.uEmph.value=Math.max(_e.material.uniforms.uEmph.value,.45*Q)):N(3,null,0);for(let tt in j){let qe=j[tt],me=be[tt];if(!qe.visible){me.visible=!1;continue}me.visible=!0,me.position.x=qe.position.x,me.position.z=qe.position.z;let bt=Yi(qe.position.y/.6);me.material.uniforms.uStrength.value=.12*(1-.7*bt)*(1-qe.material.uniforms.uDissolve.value)*qe.material.uniforms.uOpacity.value}return Et.y=.6,X}let Se={},Xe={x:0,y:0,sx:0,sy:0},De=new Z,ze=new Z,P=new Z,T=new Z(0,1,0),Y=1,he=1;function le(A){if(De.set(A.tx,A.ty,A.tz).lerp(Et,Yi(A.follow)*.6),ze.set(A.cx,A.cy,A.cz),!n){let Ce=ze.distanceTo(De);P.subVectors(De,ze).cross(T).normalize(),ze.addScaledVector(P,Xe.sx*.04*Ce).addScaledVector(T,-Xe.sy*.025*Ce)}m.position.copy(ze),m.lookAt(De),m.fov=A.fov,m.aspect=Y/he;let Q=Y/he,X=Math.abs(A.sx)>.1?A.sx+Math.sign(A.sx)*.08*Yi((1.65-Q)/.45)*(1-Ne):A.sx;m.setViewOffset(Y,he,-X*Y,-A.sy*he,Y,he),m.updateProjectionMatrix();let ce=ze.distanceTo(De),U=Yi(A.focus);v.uFocusDist.value=ce,v.uDof.value=A.dof,v.uFogNear.value=ce+4-2.4*U,v.uFogFar.value=ce+30-16*U;let de=Yi(A.dim);w.uOpacity.value=(.6+.4*de)*(1-.12*U),b.uOpacity.value=(.6+.4*de)*(1-.12*U),x.uOpacity.value=.6+.4*de,b.uFogNear.value=ce+6,b.uFogFar.value=ce+85;for(let Ce of R)Ce.material.uniforms.uOpacity.value=.5+.5*de;for(let Ce in j){let Pe=j[Ce],et=Fe.has(Ce)?1:1-.45*U;Pe.material.uniforms.uOpacity.value=(.68+.32*de)*et}}let xe=performance.now(),ve=null;e.debug&&(ve=document.createElement("div"),Object.assign(ve.style,{position:"fixed",right:"16px",bottom:"14px",font:"11px/1 ui-monospace,monospace",color:"#777",zIndex:9999,pointerEvents:"none"}),document.body.appendChild(ve));function J(A){if(!e.adaptiveResolution||(Le&&ye.push(A-Le),Le=A,ye.length<45))return;ye.sort((ce,U)=>ce-U);let Q=ye[22];ye=[];let X=f;Q>22&&f>.75?X=Math.max(.75,f-.25):Q<13&&f<h&&(X=Math.min(h,f+.25)),X!==f&&(f=X,u.setPixelRatio(f),u.setSize(Y,he,!1),v.uPixelRatio.value=f,v.uRes.value.set(Y*f,he*f))}let oe=null;function ge(A){Ae=requestAnimationFrame(ge),oe!==null&&(A=oe);let Q=Xe.x-Xe.sx,X=Xe.y-Xe.sy;if(Math.abs(Q)+Math.abs(X)>4e-4&&(Xe.sx+=Q*.05,Xe.sy+=X*.05,we=!0),_.update()&&(we=!0),ft!==null){ft<0&&(ft=A);let Pe=Yi((A-ft-250)/2600);v.uForm.value=ee.p>.03?1:Pe,v.uForm.value>=1&&(v.uForm.value=1,ft=null),we=!0}let ce=v.uIdle.value>0;if(!we&&!ce){Le=0;return}we=!1,v.uTime.value=(A-xe)/1e3;let U=ee.p;n?rx(Ie,U,Se):sx(Ie,U,Se);let de=mp(Ve,U),Ce=Ve[Ve.length-1];if(w.uRipple.value=n?0:Yi((U-Ce.p)/Math.max(.001,1-Ce.p-.01)),Ge(de,Se.antic),se.update(de,w.uRipple.value,a,e.mode==="still"?[]:e.insights,n),le(Se),u.render(g,m),ve&&U!==yt){let Pe=Math.round(de);ve.textContent=`${i} \xB7 p ${U.toFixed(3)} \xB7 ply ${de.toFixed(2)} \xB7 ${Pe?a.plies[Pe-1].san:"start"}`}yt=U,J(A)}function F(){Y=window.innerWidth,he=window.innerHeight,u.setSize(Y,he,!1),v.uRes.value.set(Y*f,he*f),we=!0}function re(A){n||!e.parallax||A.pointerType==="touch"||(Xe.x=A.clientX/Y*2-1,Xe.y=A.clientY/he*2-1)}function ie(A){n=A.matches,v.uIdle.value=n||!e.idle?0:1,n&&(Xe.x=Xe.y=Xe.sx=Xe.sy=0,v.uForm.value=1,ft=null),we=!0}function Te(){document.hidden||(Le=0,we=!0)}p.addEventListener("webglcontextlost",A=>{A.preventDefault(),cancelAnimationFrame(Ae),p.dispatchEvent(new CustomEvent("blitzchess:contextlost",{bubbles:!0}))});let pe=0,Me=0,fe=new ResizeObserver(()=>{clearTimeout(pe),pe=setTimeout(()=>{let A=document.documentElement.scrollHeight;A!==Me&&(Me=A,it.refresh())},180)});return F(),ut(),ft!==null&&(v.uForm.value=0),window.addEventListener("resize",F,{passive:!0}),window.addEventListener("pointermove",re,{passive:!0}),document.addEventListener("visibilitychange",Te),t.addEventListener?.("change",ie),Me=document.documentElement.scrollHeight,fe.observe(document.body),Ae=requestAnimationFrame(ge),requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.opacity="1"})),{canvas:p,game:a,quality:i,timeline:Ze,get progress(){return ee.p},get ply(){let A=mp(Ve,ee.p);return n?Math.round(A):A},boardSnapshot(){let A={};for(let Q in j){let X=j[Q];if(!X.visible||X.material.uniforms.uDissolve.value>=1)continue;let ce="abcdefgh"[Math.round(X.position.x+3.5)],U=Math.round(3.5-X.position.z)+1;A[ce+U]=Q}return A},get _insightPoints(){return se.points},get _camKeys(){return Ie},get _camera(){return m},_qaTime(A){oe=A,we=!0},progressAtPly(A){return gp(Ve,A)},projectSquare(A,Q=.5){let[X,ce]=Ni(A),U=new Z(X,Q,ce).project(m);return{x:(U.x*.5+.5)*Y,y:(-U.y*.5+.5)*he,behind:U.z>1}},projectPiece(A,Q=.5){let X=j[A];if(!X)return null;let ce=new Z(X.position.x,X.position.y+Q,X.position.z).project(m);return{x:(ce.x*.5+.5)*Y,y:(-ce.y*.5+.5)*he,behind:ce.z>1,visible:X.visible&&X.material.uniforms.uDissolve.value<.98}},snapshotAt(A){Ge(A,0);let Q=this.boardSnapshot();return we=!0,Q},refresh(){it.refresh()},destroy(){cancelAnimationFrame(Ae),fe.disconnect(),window.removeEventListener("resize",F),window.removeEventListener("pointermove",re),document.removeEventListener("visibilitychange",Te),t.removeEventListener?.("change",ie),Nt.kill(),Ze.kill(),g.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()}),_.texture.dispose(),u.dispose(),p.remove(),ve?.remove()}}}var Yi,Ko,ox,xp,AT,lx=Hn(()=>{Na();Mg();p_();gh();fp();L_();j_();_p();pp();zu.registerPlugin(it);Yi=s=>Math.min(1,Math.max(0,s)),Ko=s=>(s=Yi(s),s*s*(3-2*s)),ox=s=>{let n=1-s;return 3*n*n*s*-.05+3*n*s*s*1.07+s*s*s},xp={sections:{hero:"#hero",services:"#services",workflow:"#workflow",portfolio:"#portfolio",contact:"#contact",footer:"footer"},sync:null,colors:{background:"#f4f2ee",blitz:{dark:"#A83C13",mid:"#E65D24",light:"#F58A52"},queen:{dark:"#8E2F0A",mid:"#EC5A1B",light:"#FF9A5E"},opponent:{dark:"#16181C",mid:"#30343A",light:"#6C727A"},field:"#2b2a28",accent:"#E65D24"},camera:yh,insights:J_,heroPiece:"wQ-d1",focusPiece:null,clearText:"h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]",textClearAmount:.7,scrub:.35,intro:!0,mode:"game",stillPly:null,quality:"auto",zIndex:-1,maxPixelRatio:2,parallax:!0,idle:!0,adaptiveResolution:!0,debug:!1,container:null};AT={high:{density:1,dpr:2,field:1},medium:{density:.66,dpr:1.5,field:.75},low:{density:.42,dpr:1.75,field:.5}}});function RT(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}var PT=()=>new Promise(s=>{let e=()=>window.requestIdleCallback?requestIdleCallback(s,{timeout:1200}):setTimeout(s,150);document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})});function vp({fallbackImage:s,colors:e={},zIndex:t=-1}={}){if(!s||document.querySelector(".blitz-chess-fallback"))return null;let n=document.createElement("div");return n.className="blitz-chess-fallback",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"fixed",inset:"0",zIndex:String(t),pointerEvents:"none",background:`${e.background||"#f4f2ee"} url("${s}") no-repeat right center / cover`}),document.body.prepend(n),n}async function cx(s={}){if(typeof window>"u")return null;let e=navigator.connection?.saveData&&!s.ignoreSaveData;if(s.forceFallback||!RT()||e)return vp(s),null;await PT();try{let{createBlitzChess:t}=await Promise.resolve().then(()=>(lx(),ax)),n=t(s);return n.canvas.addEventListener("blitzchess:contextlost",()=>{n.canvas.style.opacity="0",vp(s)}),n}catch(t){return console.warn("[blitz-chess] falling back to static image",t),vp(s),null}}_p();gh();var Ti=window.BLITZ_PAGE||{variant:"home",assets:"assets/"},Zo=new URLSearchParams(location.search),pr=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Mp=[{section:"hero",at:0,shot:{cam:[.7,1.35,.6],target:[2.85,.72,-3.45],fov:27,sx:.25,focus:.3,dof:.12},mobile:{cam:[-.4,2,2.9],target:[2.85,.8,-3.45],fov:32,sx:0,sy:.38}},{section:"hero",at:1,shot:{cam:[-.8,3.6,2.6],target:[2,.4,-2.8],fov:31,sx:.2,dof:.1}},{section:"footer",at:"end",shot:{cam:[-4.2,8.6,6.8],target:[.6,0,-1.2],fov:35,sx:0,dim:.6,dof:.06}}],IT=yh.map((s,e,t)=>{let n={...s.shot};return s.section==="workflow"&&s.at<.5&&(n.cam=n.cam.map((i,r)=>n.target[r]+(i-n.target[r])*1.16)),s.ply===22.6&&(n.sx=.2),s.section==="contact"&&(n.sx=.28),s.ply===36.5&&(n.sx=.27),e===t.length-1&&(n.sy=.2),{...s,shot:n}});function hx({square:s,height:e,dir:t=[.3,.2,.93]}){let[n,i]=Ni(s),r=[n,e*.5,i],o=e*2.75+.95,a=Math.hypot(...t),l=r.map((u,d)=>u+t[d]/a*o),c=r.map((u,d)=>u+t[d]/a*o*1.9+(d===1?1.6:0));return[{section:"hero",at:0,shot:{cam:l,target:r,fov:27,sx:.25,focus:.9,dof:.1},mobile:{cam:l.map((u,d)=>u+t[d]/a*1.2),target:r,fov:32,sx:0,sy:.36}},{section:"hero",at:1,shot:{cam:c,target:[r[0],.3,r[2]],fov:31,sx:.2,focus:.2,dof:.1}},Mp[2]]}var LT=[{section:"hero",at:0,shot:{cam:[4.4,4.6,3.6],target:[2.4,.4,-2.9],fov:32,sx:0,dim:.55,dof:.06}},{section:"footer",at:"end",shot:{cam:[-4.2,9.2,7.2],target:[.6,0,-1.2],fov:35,sx:0,dim:.5,dof:.05}}];function DT(s){let e=hx(s),t=(n,i,r={})=>({cam:n,target:i,fov:56,sx:0,sy:-.2,...r});return[e[0],{section:"hero",at:1,shot:{cam:[6.2,5.6,9.6],target:[.6,.2,.6],fov:30,sx:.2,dof:.06},mobile:t([.8,12.6,9.2],[.3,0,-.2])},{ply:.3,shot:{cam:[4.5,8.4,9.4],target:[.6,0,-.3],fov:30,sx:.24,dof:.05},mobile:t([.7,11.6,8.2],[.3,0,-.4])},{ply:7.6,shot:{cam:[4.1,7,7.9],target:[.7,0,-.6],fov:29,sx:.24,dof:.06},mobile:t([.7,10.8,7.4],[.4,0,-.6])},{ply:10.4,shot:{cam:[3.7,6,6.3],target:[.6,.1,-1.2],fov:28,sx:.24,dof:.07},mobile:t([.6,9.8,6],[.4,0,-1.2])},{ply:12.9,shot:{cam:[1.3,5.9,3.6],target:[.4,.35,-2],fov:29,sx:.24,focus:.15,dof:.08},mobile:t([.6,8.6,4.2],[.3,.2,-1.6],{fov:50})},Mp[2]]}var yp=Ti.variant==="home",Jo=Ti.variant==="ai"&&Ti.game;cx({mode:yp||Jo?"game":"still",camera:yp?IT:Jo?DT(Ti.focus):Ti.focus?hx(Ti.focus):Ti.variant==="legal"?LT:Mp,stillPly:Ti.focus&&!Jo?0:null,focusPiece:Jo?["wN-g1","wN-b1"]:Ti.focus?Ti.focus.id:null,...Jo?{moves:Ti.game.moves,insights:[]}:{},sections:yp?void 0:{hero:"[data-chess-hero]",footer:"footer"},fallbackImage:Ti.assets+"fallback.webp",debug:Zo.has("debug"),adaptiveResolution:!Zo.has("noadapt"),...Zo.has("scrub")?{scrub:Zo.get("scrub")==="0"?!0:+Zo.get("scrub")}:{},forceFallback:Zo.has("nowebgl"),ignoreSaveData:!0}).then(s=>{window.__blitzChess=s,document.documentElement.dataset.chess=s?"live":"fallback",s&&Jo&&NT(s,Ti.game)});function NT(s,e){let t=document.querySelector("[data-chess-agents]");if(!t)return;let n=document.documentElement,i=s.game.plies,r=i.length-1,o={p:.84,r:1,n:1.28,b:1.27,q:1.51,k:1.68},a={p:"Pawn",r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King"},l=S=>S[1].toLowerCase(),c=S=>(S=Math.min(1,Math.max(0,S)),S*S*(3-2*S)),u=(S,x,M)=>({x:S.x+(x.x-S.x)*M,y:S.y+(x.y-S.y)*M}),d=()=>window.innerWidth<700,h=e.agents.map(S=>({...S,plies:e.steps.filter(x=>x[1]===S.key).map(x=>x[0])}));h.find(S=>S.key==="integrate")?.plies.push(r),h.push({key:"bw",name:"Busywork",color:"#8a857d",ink:"#fff",plies:i.map((S,x)=>x).filter(S=>S%2===1)});let f={chat:[30,22],support:[34,26],docs:[-96,20],integrate:[-104,-8],auto:[-118,34],train:[40,-26],bw:[34,-24]},p=document.createElement("div");p.className="agents-layer",p.setAttribute("aria-hidden","true");let g='<svg viewBox="0 0 12 14"><path d="M1 1l9.5 6.2-4.3.8-2.2 4.4z"/></svg>';for(let S of h)S.el=document.createElement("div"),S.el.className="ac"+(S.key==="bw"?" ac-bw":""),S.el.style.setProperty("--c",S.color),S.el.style.setProperty("--ci",S.ink),S.el.innerHTML=`${g}<span class="ac-label">${S.name}</span>`,S.pos=null,S.seed=Math.random()*6.28,p.appendChild(S.el);let m=document.createElement("div");m.className="sel",m.innerHTML='<i></i><i></i><i></i><i></i><span class="sel-tag"></span>',p.appendChild(m);let _=m.querySelector(".sel-tag");document.body.appendChild(p);let v=(S,x)=>s.projectPiece(S,x),w=(S,x,M)=>{let I=v(S,o[l(S)]*.55);return I&&{x:I.x+x[0]*M,y:I.y+x[1]*M,ok:I.visible&&!I.behind}},y=performance.now();function b(S){requestAnimationFrame(b);let x=Math.min(.05,(S-y)/1e3);y=S;let M=t.getBoundingClientRect(),I=window.innerHeight,R=M.top<I*.7&&M.bottom>I*.35&&!n.classList.contains("drop-open");if(p.classList.toggle("on",R),!R){for(let D of h)D.pos=null;return}let N=s.ply,O=d()?.62:1,K=null;for(let D of h){let $=D.plies.find(W=>N>=W-.55&&N<=W+1.3),G=null,z=!1,se=1;if($!=null){let W=i[$].movers[0],L=o[l(W.id)],j=v(W.id,L*.62),be=w(W.id,f[D.key],O);N<$+.06?G=u(be,j,c((N-($-.55))/.61)):N<=$+.94?(G=j,z=!0,K={a:D,id:W.id,mv:W,t:(N-$-.06)/.88}):G=u(j,w(W.id,f[D.key],O),c((N-$-.94)/.36))}else{let W=D.plies.find(be=>be>N),L=[...D.plies].reverse().find(be=>be<N),j=W!=null&&(L==null||W-N<3)?i[W].movers[0].id:i[L??W].movers[0].id;G=w(j,f[D.key],O),G&&!G.ok&&(se=0)}if(N>r+.55){let W=c((N-r-.55)/.4),L=v("bK-e8",1.15);if(L)if(D.key==="bw")G=u(G,{x:L.x+320*O,y:L.y+200*O},W),se=1-W;else{let j=h.indexOf(D),be=-2.5+j*.86,Fe={x:L.x+Math.cos(be)*120*O-30*O,y:L.y+Math.sin(be)*78*O-6};G=u(G,Fe,W)}}if(!G){D.el.style.opacity=0;continue}if(!z&&!pr){let W=S/1e3+D.seed;G={x:G.x+Math.sin(W*.9)*6+Math.sin(W*2.3)*2,y:G.y+Math.cos(W*.7)*5}}if(G={x:Math.min(window.innerWidth-150*O,Math.max(10,G.x)),y:Math.min(I-36,Math.max(78,G.y))},!D.pos||pr)D.pos={...G};else{let W=z?1:1-Math.exp(-x*10);D.pos.x+=(G.x-D.pos.x)*W,D.pos.y+=(G.y-D.pos.y)*W}D.el.style.transform=`translate3d(${D.pos.x.toFixed(1)}px, ${D.pos.y.toFixed(1)}px, 0)`,D.el.style.opacity=se,D.el.classList.toggle("grab",z)}if(K){let{id:D,mv:$,a:G,t:z}=K,se=o[l(D)],W=v(D,-.02),L=v(D,se+.06),j=Math.max(12,W.y-L.y),be=j*(l(D)==="n"?.78:l(D)==="p"?.8:.6);m.style.cssText=`--c:${G.color};--ci:${G.ink};opacity:${Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,z))),.35)};transform:translate3d(${((W.x+L.x)/2-be/2).toFixed(1)}px, ${L.y.toFixed(1)}px, 0);width:${be.toFixed(1)}px;height:${j.toFixed(1)}px`,_.textContent=`${a[l(D)]} ${$.from} \u2192 ${$.to}`}else m.style.opacity=0}requestAnimationFrame(b)}var ux=document.querySelector("[data-rotator]");if(ux&&!pr){let s=ux.querySelectorAll(".w"),e=0;setInterval(()=>{s[e].classList.remove("on"),e=(e+1)%s.length,s[e].classList.add("on")},2600)}var Sp=document.querySelector("[data-cal-inline]");if(Sp){let s=Sp.querySelector(".cal-inline"),e=()=>Sp.classList.add("cal-ready");new MutationObserver(()=>{let t=s.querySelector("iframe");t&&t.addEventListener("load",e,{once:!0})}).observe(s,{childList:!0,subtree:!0});try{(function(n,i,r){let o=(l,c)=>l.q.push(c),a=n.document;n.Cal=n.Cal||function(){let l=n.Cal,c=arguments;if(l.loaded||(l.ns={},l.q=l.q||[],a.head.appendChild(a.createElement("script")).src=i,l.loaded=!0),c[0]===r){let u=function(){o(u,arguments)},d=c[1];u.q=u.q||[],typeof d=="string"?(l.ns[d]=l.ns[d]||u,o(l.ns[d],c),o(l,["initNamespace",d])):o(l,c);return}o(l,c)}})(window,"https://app.cal.com/embed/embed.js","init");let t=window.Cal;t("init","30min",{origin:"https://app.cal.com"}),t.config=t.config||{},t.config.forwardQueryParams=!0,t.ns["30min"]("inline",{elementOrSelector:"#my-cal-inline-30min",config:{layout:"month_view",useSlotsViewOnSmallScreen:"true",theme:"light"},calLink:"blitz-creative/30min"}),t.ns["30min"]("ui",{hideEventTypeDetails:!1,layout:"month_view",theme:"light",styles:{branding:{brandColor:"#161616"}},cssVarsPerTheme:{light:{"cal-brand":"#161616","cal-brand-emphasis":"#E65D24","cal-brand-text":"#ffffff","cal-bg":"#faf9f6","cal-bg-emphasis":"#efece6","cal-bg-subtle":"#f4f2ee","cal-bg-muted":"#f4f2ee","cal-border":"rgba(22,22,22,0.12)","cal-border-subtle":"rgba(22,22,22,0.08)","cal-text":"#161616","cal-text-emphasis":"#161616","cal-text-subtle":"#66625c","cal-text-muted":"#8a857d"}}})}catch{}}var Sh=document.querySelector("[data-nav]"),Kr=document.querySelector("[data-drop]"),ci=document.querySelector("[data-page]");if(Sh){let l=function(c,{focus:u=!0}={}){if(!(!Kr||c===i)){if(i=c,clearTimeout(o),c){r=document.activeElement;let d=window.scrollY;ci&&(ci.style.transition="none",ci.style.transformOrigin=`50% ${d}px`,ci.style.clipPath=`inset(${d}px 0 0 0 round 0px)`,ci.offsetWidth,ci.style.transition="",ci.style.clipPath=`inset(${d}px 0 0 0 round 24px)`),Kr.inert=!1,Kr.scrollTop=0;let h=Kr.querySelector(".drop-cards");h&&(h.scrollLeft=0),s.classList.add("drop-open"),u&&setTimeout(()=>{let f=Kr.querySelector(".dcard");f&&f.focus({preventScroll:!0})},pr?0:380)}else s.classList.remove("drop-open"),ci&&(ci.style.clipPath=`inset(${window.scrollY}px 0 0 0 round 0px)`),Kr.inert=!0,o=setTimeout(()=>{ci&&!i&&(ci.style.clipPath="",ci.style.transformOrigin="")},a),u&&r&&document.contains(r)&&r.focus({preventScroll:!0});t.forEach(d=>d.setAttribute("aria-expanded",String(c)))}},s=document.documentElement,e=()=>Sh.classList.toggle("scrolled",window.scrollY>24);e(),window.addEventListener("scroll",e,{passive:!0});let t=[...document.querySelectorAll("[data-drop-btn]")],n=document.querySelector("[data-drop-scrim]"),i=!1,r=null,o=0,a=pr?20:820;t.forEach(c=>c.addEventListener("click",()=>l(!i))),n&&(n.addEventListener("click",()=>l(!1)),n.addEventListener("touchmove",c=>c.preventDefault(),{passive:!1}),Sh.addEventListener("touchmove",c=>{i&&c.preventDefault()},{passive:!1})),document.addEventListener("keydown",c=>{if(i){if(c.key==="Escape"){c.preventDefault(),l(!1);return}if(c.key==="Tab"){let u=[...Sh.querySelectorAll("a,button"),...Kr.querySelectorAll("a,button")].filter(h=>h.offsetParent!==null),d=u.indexOf(document.activeElement);c.shiftKey&&d<=0?(c.preventDefault(),u[u.length-1].focus()):!c.shiftKey&&d===u.length-1&&(c.preventDefault(),u[0].focus())}}}),document.querySelectorAll("[data-drop] a, [data-drop-close]").forEach(c=>c.addEventListener("click",u=>{if(!i)return;let d=new URL(c.href,location.href);d.pathname.replace(/index\.html$/,"")===location.pathname.replace(/index\.html$/,"")&&d.hash&&(u.preventDefault(),l(!1,{focus:!1}),setTimeout(()=>{let f=document.querySelector(d.hash);f&&f.scrollIntoView({behavior:pr?"auto":"smooth",block:"start"}),history.pushState(null,"",d.hash)},pr?0:a-120))})),window.addEventListener("pageshow",c=>{c.persisted&&i&&l(!1,{focus:!1})}),window.addEventListener("resize",()=>{i&&ci&&(ci.style.transformOrigin=`50% ${window.scrollY}px`)})}(function(){let e=navigator.modelContext;if(!e||typeof e.registerTool!="function"&&typeof e.provideContext!="function")return;let t=null,n=()=>t||=fetch("/agent/site.json").then(a=>a.json()),i=a=>({content:[{type:"text",text:JSON.stringify(a,null,2)}],structuredContent:a}),r=a=>({content:[{type:"text",text:a}],isError:!0}),o=[{name:"list_services",description:"List every service Blitz Creative offers, with summary, starting price, timeline and page URL.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({services:a.services.map(({slug:l,name:c,summary:u,price:d,timeline:h,url:f})=>({slug:l,name:c,summary:u,price:d,timeline:h,url:f}))})}},{name:"get_service",description:"Full details for one service (what's included, process, pricing, FAQs). Use a slug from list_services.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Service slug, e.g. ai-solutions"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.services.find(u=>u.slug===a);return c?i(c):r("Unknown slug. Valid: "+l.services.map(u=>u.slug).join(", "))}},{name:"list_case_studies",description:"List Blitz Creative's case studies. Optional service keyword filter (e.g. 'logo', 'web').",inputSchema:{type:"object",properties:{service:{type:"string",description:"Optional service keyword"}}},annotations:{readOnlyHint:!0},async execute({service:a=""}={}){let l=await n(),c=a.toLowerCase();return i({caseStudies:l.caseStudies.filter(u=>!c||u.services.join(" ").toLowerCase().includes(c)).map(({slug:u,title:d,client:h,year:f,services:p,summary:g,url:m})=>({slug:u,title:d,client:h,year:f,services:p,summary:g,url:m}))})}},{name:"get_case_study",description:"Brief, approach, services and live link for one case study. Use a slug from list_case_studies.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Case study slug"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.caseStudies.find(u=>u.slug===a);return c?i(c):r("Unknown slug. Valid: "+l.caseStudies.map(u=>u.slug).join(", "))}},{name:"get_contact",description:"Email, free 30-minute call booking link (MS Teams), response time and locations for Blitz Creative.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({email:a.email,bookCall:a.booking,responseTime:a.responseTime,locations:a.locations,website:a.url})}},{name:"open_booking_calendar",description:"Scroll this page to the booking calendar so the visitor can pick a time for a free 30-minute call. Doesn't book anything by itself.",inputSchema:{type:"object",properties:{}},async execute(){let a=document.getElementById("book");return a?(a.scrollIntoView({behavior:pr?"auto":"smooth",block:"start"}),i({shown:!0,bookCall:"https://cal.com/blitz-creative/30min"})):i({shown:!1,bookCall:"https://cal.com/blitz-creative/30min"})}}];try{typeof e.registerTool=="function"?o.forEach(a=>e.registerTool(a)):e.provideContext({tools:o})}catch{}})();})();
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
