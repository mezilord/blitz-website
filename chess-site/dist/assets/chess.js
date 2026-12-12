(()=>{var ux=Object.defineProperty;var Hn=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var hx=(r,e)=>{for(var t in e)ux(r,t,{get:e[t],enumerable:!0})};function fx(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function dx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function aa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cm(){let r=aa("canvas");return r.style.display="block",r}function Tf(...r){let e="THREE."+r.shift();uo?uo("log",e,...r):console.log(e,...r)}function Rm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=Rm(r);let e="THREE."+r.shift();if(uo)uo("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function $e(...r){r=Rm(r);let e="THREE."+r.shift();if(uo)uo("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function na(...r){let e=r.join(" ");e in Mp||(Mp[e]=!0,We(...r))}function Pm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Ca(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function gt(r,e,t){return Math.max(e,Math.min(t,r))}function px(r,e){return(r%e+e)%e}function Mh(r,e,t){return(1-t)*r+t*e}function Lm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function wf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mx(r,e){if(e.constructor===Float32Array)return r;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function gx(r,e){if(e.constructor===Float32Array)return r;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function _x(){let r={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=lo(i.r),i.g=lo(i.g),i.b=lo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Sr?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ra]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),r}function pr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function lo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function wh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}function Ch(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Oh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){_s.fromArray(r,s);let a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Dx(r,e,t,n,i,s,o,a){let l;if(e.side===qn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===$r,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:r}}function Nl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Rl),r.getVertexPosition(l,Pl),r.getVertexPosition(c,Il);let u=Dx(r,e,t,n,Rl,Pl,Il,Op);if(u){let d=new Q;zr.getBarycoord(Op,Rl,Pl,Il,d),i&&(u.uv=zr.getInterpolatedAttribute(i,a,l,c,d,new _t)),s&&(u.uv1=zr.getInterpolatedAttribute(s,a,l,c,d,new _t)),o&&(u.normal=zr.getInterpolatedAttribute(o,a,l,c,d,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Q,materialIndex:0};zr.getNormal(Rl,Pl,Il,h.normal),u.face=h,u.barycoord=d}return u}function Ul(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(cc.fromBufferAttribute(a,i),uc.fromBufferAttribute(a,s),t.distanceSqToSegment(cc,uc,Gh,kp)>n)return;Gh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:kp.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}function Hp(r,e,t,n,i,s,o){let a=Yh.distanceSqToPoint(r);if(a<t){let l=new Q;Yh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Es(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Wp(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Wp(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ln(r){let e={};for(let t=0;t<r.length;t++){let n=Es(r[t]);for(let i in n)e[i]=n[i]}return e}function Wp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Fx(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ef(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function so(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function zl(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Fm(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Bx(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function kx(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Fm(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Bx(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function Xp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function qp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}function Rf(r,e,t,n){let i=$x(n);switch(t){case gf:return r*e;case xf:return r*e/i.components*i.byteLength;case Nc:return r*e/i.components*i.byteLength;case Kr:return r*e*2/i.components*i.byteLength;case Fc:return r*e*2/i.components*i.byteLength;case _f:return r*e*3/i.components*i.byteLength;case Hi:return r*e*4/i.components*i.byteLength;case Oc:return r*e*4/i.components*i.byteLength;case Ma:case ba:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ta:case wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bc:case zc:return Math.max(r,16)*Math.max(e,8)/4;case Uc:case kc:return Math.max(r,8)*Math.max(e,8)/2;case Vc:case Gc:case Wc:case Xc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Ea:case qc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case eu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case tu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case nu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case iu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case su:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case au:case lu:case cu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case uu:case hu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Aa:case fu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $x(r){switch(r){case gi:case ff:return{byteLength:1,components:1};case yo:case df:case Gi:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case zi:case Ic:case Vi:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Kp,Zh,Zp,ya,Jp,_o,$r,qn,Ji,Ms,xo,Jh,Qh,jh,Qp,bs,jp,em,tm,nm,im,rm,sm,om,ef,tf,am,lm,cm,um,hm,fm,dm,pm,mm,Xl,ql,Yl,co,$l,Kl,Zl,Jl,nf,gm,_m,Qi,rf,sf,of,af,lf,cf,uf,hf,Ts,vo,Cc,Rc,Ql,Ki,jl,gn,xm,Sa,_n,Pc,vr,gi,ff,df,yo,Ic,zi,Vi,Gi,Lc,Dc,ws,pf,mf,gf,_f,Hi,mr,yr,xf,Nc,Kr,Fc,Oc,Ma,ba,Ta,wa,Uc,Bc,kc,zc,Vc,Gc,Hc,Wc,Xc,Ea,qc,Yc,$c,Kc,Zc,Jc,Qc,jc,eu,tu,nu,iu,ru,su,ou,au,lu,cu,uu,hu,Aa,fu,ia,ec,Hl,Hh,Wh,Xh,qh,vm,vf,ym,Sr,fi,ra,sa,Et,Wl,Sm,Mm,bm,Tm,yf,wm,Em,Sf,Mf,Am,bf,Ei,oa,Mp,uo,Im,Zi,Rn,Sh,tc,_t,di,Q,bh,bp,Ze,Th,Tp,wp,pt,Ks,nc,xx,ho,vx,Eh,Xn,Xt,ic,pi,la,rc,Vt,Zs,Oi,yx,Sx,Fr,vl,ui,Ep,Ap,Vr,ca,Mx,Cp,Js,cr,yl,Jo,bx,Tx,Rp,Pp,Ip,Lp,wx,Qs,Ah,In,ys,Ex,fo,Dm,Or,Sl,qe,Pn,ua,Ui,ur,Rh,hr,js,eo,Dp,Ph,Ih,Lh,Dh,Nh,Fh,zr,Gr,fr,Bi,Ml,to,no,io,Ur,Br,gs,Qo,bl,Tl,_s,nn,wl,Ax,St,ha,fa,Wt,Cx,jo,Uh,Hr,Rx,wi,Bh,ro,hi,ea,mn,rn,kh,Px,Ix,ki,Lx,gr,dr,zh,El,Al,po,sc,Np,xs,Cl,Fp,Rl,Pl,Il,Vh,Ll,Op,Dl,ni,oc,vs,Nx,Fl,Ss,Up,ac,lc,cc,uc,Bp,ta,Ol,Gh,kp,hc,zp,Vp,da,fc,Gp,Yh,Bl,kl,_r,pa,ma,xr,ga,_a,mo,Wr,Nm,Ox,Ux,sn,dc,pc,mc,Xr,gc,_c,xc,vc,mi,qr,yc,Sc,Mc,xa,Yr,bc,Tc,Om,wc,Vl,Gl,$i,va,kr,Yp,$p,Wn,Ec,oo,ao,go,Ac,Af,zx,Cf,Vx,Gx,Hx,Wx,Xx,qx,Yx,$h,Ut,Dw,Kh,Pf=Hn(()=>{Kp=0,Zh=1,Zp=2,ya=1,Jp=2,_o=3,$r=0,qn=1,Ji=2,Ms=0,xo=1,Jh=2,Qh=3,jh=4,Qp=5,bs=100,jp=101,em=102,tm=103,nm=104,im=200,rm=201,sm=202,om=203,ef=204,tf=205,am=206,lm=207,cm=208,um=209,hm=210,fm=211,dm=212,pm=213,mm=214,Xl=0,ql=1,Yl=2,co=3,$l=4,Kl=5,Zl=6,Jl=7,nf=0,gm=1,_m=2,Qi=0,rf=1,sf=2,of=3,af=4,lf=5,cf=6,uf=7,hf=300,Ts=301,vo=302,Cc=303,Rc=304,Ql=1e3,Ki=1001,jl=1002,gn=1003,xm=1004,Sa=1005,_n=1006,Pc=1007,vr=1008,gi=1009,ff=1010,df=1011,yo=1012,Ic=1013,zi=1014,Vi=1015,Gi=1016,Lc=1017,Dc=1018,ws=1020,pf=35902,mf=35899,gf=1021,_f=1022,Hi=1023,mr=1026,yr=1027,xf=1028,Nc=1029,Kr=1030,Fc=1031,Oc=1033,Ma=33776,ba=33777,Ta=33778,wa=33779,Uc=35840,Bc=35841,kc=35842,zc=35843,Vc=36196,Gc=37492,Hc=37496,Wc=37488,Xc=37489,Ea=37490,qc=37491,Yc=37808,$c=37809,Kc=37810,Zc=37811,Jc=37812,Qc=37813,jc=37814,eu=37815,tu=37816,nu=37817,iu=37818,ru=37819,su=37820,ou=37821,au=36492,lu=36494,cu=36495,uu=36283,hu=36284,Aa=36285,fu=36286,ia=2300,ec=2301,Hl=2302,Hh=2303,Wh=2400,Xh=2401,qh=2402,vm=3200,vf=0,ym=1,Sr="",fi="srgb",ra="srgb-linear",sa="linear",Et="srgb",Wl=7680,Sm=519,Mm=512,bm=513,Tm=514,yf=515,wm=516,Em=517,Sf=518,Mf=519,Am=35044,bf="300 es",Ei=2e3,oa=2001;Mp={},uo=null;Im={[Xl]:Xl,[Yl]:Zl,[$l]:$l,[co]:Kl,[ql]:ql,[Zl]:Yl,[Jl]:Jl,[Kl]:co},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,tc=180/Math.PI;_t=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(d!==g||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*g;m<0&&(h=-h,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T,l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+p*a,d=d*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new Q,bp=new di,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],g=i[0],m=i[3],_=i[6],v=i[1],T=i[4],y=i[7],M=i[2],E=i[5],x=i[8];return s[0]=o*g+a*v+l*M,s[3]=o*m+a*T+l*E,s[6]=o*_+a*y+l*x,s[1]=c*g+u*v+d*M,s[4]=c*m+u*T+d*E,s[7]=c*_+u*y+d*x,s[2]=h*g+f*v+p*M,s[5]=h*m+f*T+p*E,s[8]=h*_+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=h*g,e[4]=(u*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Ze,Tp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt=_x();nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=aa("canvas")),Ks.width=e.width,Ks.height=e.height;let i=Ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=pr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pr(t[n]/255)*255):t[n]=pr(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xx=0,ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(wh(i[o].image)):s.push(wh(i[o]))}else s=wh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};vx=0,Eh=new Q,Xn=class r extends Zi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Ki,i=Ki,s=_n,o=vr,a=Hi,l=gi,c=r.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=Ca(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ql:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ql:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=hf;Xn.DEFAULT_ANISOTROPY=1;Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(f+1)/2,M=(_+1)/2,E=(u+h)/4,x=(d+g)/4,S=(p+m)/4;return T>y&&T>M?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=E/n,s=x/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=E/i,s=S/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=x/s,i=S/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rc=class extends Xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Vt=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,d,h,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,g,m)}set(e,t,n,i,s,o,a,l,c,u,d,h,f,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-g*c,t[9]=-a*l,t[2]=g-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=g+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;t[0]=h-g*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,g=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yx,e,Sx)}lookAt(e,t,n){let i=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Fr.crossVectors(n,ui),Fr.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Fr.crossVectors(n,ui)),Fr.normalize(),vl.crossVectors(ui,Fr),i[0]=Fr.x,i[4]=vl.x,i[8]=ui.x,i[1]=Fr.y,i[5]=vl.y,i[9]=ui.y,i[2]=Fr.z,i[6]=vl.z,i[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],T=n[7],y=n[11],M=n[15],E=i[0],x=i[4],S=i[8],P=i[12],C=i[1],F=i[5],U=i[9],q=i[13],D=i[2],Y=i[6],$=i[10],G=i[14],le=i[3],j=i[7],I=i[11],re=i[15];return s[0]=o*E+a*C+l*D+c*le,s[4]=o*x+a*F+l*Y+c*j,s[8]=o*S+a*U+l*$+c*I,s[12]=o*P+a*q+l*G+c*re,s[1]=u*E+d*C+h*D+f*le,s[5]=u*x+d*F+h*Y+f*j,s[9]=u*S+d*U+h*$+f*I,s[13]=u*P+d*q+h*G+f*re,s[2]=p*E+g*C+m*D+_*le,s[6]=p*x+g*F+m*Y+_*j,s[10]=p*S+g*U+m*$+_*I,s[14]=p*P+g*q+m*G+_*re,s[3]=v*E+T*C+y*D+M*le,s[7]=v*x+T*F+y*Y+M*j,s[11]=v*S+T*U+y*$+M*I,s[15]=v*P+T*q+y*G+M*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*f-c*h,T=a*f-c*d,y=a*h-l*d,M=o*f-c*u,E=o*h-l*u,x=o*d-a*u;return t*(g*v-m*T+_*y)-n*(p*v-m*M+_*E)+i*(p*T-g*M+_*x)-s*(p*y-g*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*a-n*o,T=t*l-i*o,y=t*c-s*o,M=n*l-i*a,E=n*c-s*a,x=i*c-s*l,S=u*g-d*p,P=u*m-h*p,C=u*_-f*p,F=d*m-h*g,U=d*_-f*g,q=h*_-f*m,D=v*q-T*U+y*F+M*C-E*P+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return e[0]=(a*q-l*U+c*F)*Y,e[1]=(i*U-n*q-s*F)*Y,e[2]=(g*x-m*E+_*M)*Y,e[3]=(h*E-d*x-f*M)*Y,e[4]=(l*C-o*q-c*P)*Y,e[5]=(t*q-i*C+s*P)*Y,e[6]=(m*y-p*x-_*T)*Y,e[7]=(u*x-h*y+f*T)*Y,e[8]=(o*U-a*C+c*S)*Y,e[9]=(n*C-t*U-s*S)*Y,e[10]=(p*E-g*y+_*v)*Y,e[11]=(d*y-u*E-f*v)*Y,e[12]=(a*P-o*F-l*S)*Y,e[13]=(t*F-n*P+i*S)*Y,e[14]=(g*T-p*M-m*v)*Y,e[15]=(u*M-d*T+h*v)*Y,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,g=o*u,m=o*d,_=a*d,v=l*c,T=l*u,y=l*d,M=n.x,E=n.y,x=n.z;return i[0]=(1-(g+_))*M,i[1]=(f+y)*M,i[2]=(p-T)*M,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(h+_))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(p+T)*x,i[9]=(m-v)*x,i[10]=(1-(h+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(i[0],i[1],i[2]).length(),a=Zs.set(i[4],i[5],i[6]).length(),l=Zs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Oi.copy(this);let c=1/o,u=1/a,d=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,t.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Ei,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Ei)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===oa)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Ei,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Ei)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===oa)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new Q,Oi=new Vt,yx=new Q(0,0,0),Sx=new Q(1,1,1),Fr=new Q,vl=new Q,ui=new Q,Ep=new Vt,Ap=new di,Vr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vr.DEFAULT_ORDER="XYZ";ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mx=0,Cp=new Q,Js=new di,cr=new Vt,yl=new Q,Jo=new Q,bx=new Q,Tx=new di,Rp=new Q(1,0,0),Pp=new Q(0,1,0),Ip=new Q(0,0,1),Lp={type:"added"},wx={type:"removed"},Qs={type:"childadded",child:null},Ah={type:"childremoved",child:null},In=class r extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new Q,t=new Vr,n=new di,i=new Q(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Ze}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Cp.copy(e).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(Jo,yl,this.up):cr.lookAt(yl,Jo,this.up),this.quaternion.setFromRotationMatrix(cr),i&&(cr.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(cr),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lp),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wx),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lp),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new Q(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ys=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ys;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Sl={h:0,s:0,l:0};qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=px(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=fi){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let n=Dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return pt.workingToColorSpace(Pn.copy(this),e),Math.round(gt(Pn.r*255,0,255))*65536+Math.round(gt(Pn.g*255,0,255))*256+Math.round(gt(Pn.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,i=Pn.g,s=Pn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=fi){pt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,i=Pn.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Sl);let n=Mh(Or.h,Sl.h,t),i=Mh(Or.s,Sl.s,t),s=Mh(Or.l,Sl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new qe;qe.NAMES=Dm;ua=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new Q,ur=new Q,Rh=new Q,hr=new Q,js=new Q,eo=new Q,Dp=new Q,Ph=new Q,Ih=new Q,Lh=new Q,Dh=new Xt,Nh=new Xt,Fh=new Xt,zr=class r{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ui.subVectors(e,t),i.cross(Ui);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ui.subVectors(i,t),ur.subVectors(n,t),Rh.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(ur),l=Ui.dot(Rh),c=ur.dot(ur),u=ur.dot(Rh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(o,hr.y),l.addScaledVector(a,hr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Dh.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),Dh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Dh,s.x),o.addScaledVector(Nh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,n,i){return Ui.subVectors(n,t),ur.subVectors(e,t),Ui.cross(ur).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ui.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;js.subVectors(i,n),eo.subVectors(s,n),Ph.subVectors(e,n);let l=js.dot(Ph),c=eo.dot(Ph);if(l<=0&&c<=0)return t.copy(n);Ih.subVectors(e,i);let u=js.dot(Ih),d=eo.dot(Ih);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(js,o);Lh.subVectors(e,s);let f=js.dot(Lh),p=eo.dot(Lh);if(p>=0&&f<=p)return t.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(eo,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Dp.subVectors(s,i),a=(d-u)/(d-u+(f-p)),t.copy(i).addScaledVector(Dp,a);let _=1/(m+g+h);return o=g*_,a=h*_,t.copy(n).addScaledVector(js,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gr=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(s,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ml.copy(n.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),bl.subVectors(this.max,Qo),to.subVectors(e.a,Qo),no.subVectors(e.b,Qo),io.subVectors(e.c,Qo),Ur.subVectors(no,to),Br.subVectors(io,no),gs.subVectors(to,io);let t=[0,-Ur.z,Ur.y,0,-Br.z,Br.y,0,-gs.z,gs.y,Ur.z,0,-Ur.x,Br.z,0,-Br.x,gs.z,0,-gs.x,-Ur.y,Ur.x,0,-Br.y,Br.x,0,-gs.y,gs.x,0];return!Oh(t,to,no,io,bl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,to,no,io,bl))?!1:(Tl.crossVectors(Ur,Br),t=[Tl.x,Tl.y,Tl.z],Oh(t,to,no,io,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Bi=new Q,Ml=new Gr,to=new Q,no=new Q,io=new Q,Ur=new Q,Br=new Q,gs=new Q,Qo=new Q,bl=new Q,Tl=new Q,_s=new Q;nn=new Q,wl=new _t,Ax=0,St=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Am,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gx(e,this.array)}},ha=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fa=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Wt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cx=new Gr,jo=new Q,Uh=new Q,Hr=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(jo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(Uh)),this.expandByPoint(jo.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rx=0,wi=new Vt,Bh=new In,ro=new Q,hi=new Gr,ea=new Gr,mn=new Q,rn=class r extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fx(e)?fa:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(hi.min,ea.min),hi.expandByPoint(mn),mn.addVectors(hi.max,ea.max),hi.expandByPoint(mn)):(hi.expandByPoint(ea.min),hi.expandByPoint(ea.max))}hi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(e,c),mn.add(ro)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new Q,l[P]=new Q;let u=new Q,d=new Q,h=new Q,f=new _t,p=new _t,g=new _t,m=new Q,_=new Q;function v(P,C,F){c[P]=c[C]=c[F]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,F),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,F),d.sub(u),h.sub(u),p.sub(f),g.sub(f);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(U),a[P].add(m),a[C].add(m),a[F].add(m),l[P].add(_),l[C].add(_),l[F].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let F=T[P],U=F.start,q=F.count;for(let D=U,Y=U+q;D<Y;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new Q,M=new Q,E=new Q,x=new Q;function S(P){E.fromBufferAttribute(i,P),x.copy(E);let C=a[P];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),M.crossVectors(x,C);let U=M.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new Q,s=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)h[p++]=c[f++]}return new St(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kh=new Q,Px=new Q,Ix=new Ze,ki=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kh.subVectors(n,t).cross(Px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ix.getNormalMatrix(e),i=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lx=0,gr=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=xo,this.side=$r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=tf,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ki().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=new Q,zh=new Q,El=new Q,Al=new Q,po=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zh.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),Al.copy(this.origin).sub(zh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(El),a=Al.dot(this.direction),l=-Al.dot(El),c=Al.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zh).addScaledVector(El,h),f}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),i=dr.dot(dr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=n.x-o.x,v=n.y-o.y,T=n.z-o.z,y=Math.abs(l),M=Math.abs(c),E=Math.abs(u),x,S,P,C,F,U,q,D,Y,$,G,le;if(y>=M&&y>=E?(P=l,U=d,Y=p,le=_,l>=0?(x=c,S=u,C=h,F=f,q=g,D=m,$=v,G=T):(x=u,S=c,C=f,F=h,q=m,D=g,$=T,G=v)):M>=E?(P=c,U=h,Y=g,le=v,c>=0?(x=u,S=l,C=f,F=d,q=m,D=p,$=T,G=_):(x=l,S=u,C=d,F=f,q=p,D=m,$=_,G=T)):(P=u,U=f,Y=m,le=T,u>=0?(x=l,S=c,C=d,F=h,q=p,D=g,$=_,G=v):(x=c,S=l,C=h,F=d,q=g,D=p,$=v,G=_)),P===0)return null;let j=x/P,I=S/P,re=1/P,Ae=C-j*U,Be=F-I*U,ne=q-j*Y,fe=D-I*Y,we=$-j*le,Ee=G-I*le,ve=we*fe-Ee*ne,De=Ae*Ee-Be*we,ft=ne*Be-fe*Ae;if(i){if(ve<0||De<0||ft<0)return null}else if((ve<0||De<0||ft<0)&&(ve>0||De>0||ft>0))return null;let Ce=ve+De+ft;if(Ce===0)return null;let Ge=re*(ve*U+De*Y+ft*le);return(Ce>0?Ge<0:Ge>0)?null:this.at(Ge/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Np=new Vt,xs=new po,Cl=new Hr,Fp=new Q,Rl=new Q,Pl=new Q,Il=new Q,Vh=new Q,Ll=new Q,Op=new Q,Dl=new Q,ni=class extends In{constructor(e=new rn,t=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ll.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Vh.fromBufferAttribute(d,e),o?Ll.addScaledVector(Vh,u):Ll.addScaledVector(Vh.sub(t),u))}t.add(Ll)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),xs.copy(e.ray).recast(e.near),!(Cl.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Cl,Fp)===null||xs.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Np.copy(s).invert(),xs.copy(e.ray).applyMatrix4(Np),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let E=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);i=Nl(this,_,e,n,c,u,d,E,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);i=Nl(this,o,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){let m=h[p],_=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=T;y<M;y+=3){let E=y,x=y+1,S=y+2;i=Nl(this,_,e,n,c,u,d,E,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let v=m,T=m+1,y=m+2;i=Nl(this,o,e,n,c,u,d,v,T,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};oc=class extends Xn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=gn,u=gn,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vs=new Hr,Nx=new _t(.5,.5),Fl=new Q,Ss=class{constructor(e=new ki,t=new ki,n=new ki,i=new ki,s=new ki,o=new ki){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],g=s[9],m=s[10],_=s[11],v=s[12],T=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-o,f-u,_-p,M-v).normalize(),i[1].setComponents(c+o,f+u,_+p,M+v).normalize(),i[2].setComponents(c+a,f+d,_+g,M+T).normalize(),i[3].setComponents(c-a,f-d,_-g,M-T).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,f-h,_-m,M-y).normalize();else if(i[4].setComponents(c-l,f-h,_-m,M-y).normalize(),t===Ei)i[5].setComponents(c+l,f+h,_+m,M+y).normalize();else if(t===oa)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=Nx.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fl.x=i.normal.x>0?e.max.x:e.min.x,Fl.y=i.normal.y>0?e.max.y:e.min.y,Fl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Up=new Vt,ac=class r{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Up.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ss),n[i].setFromProjectionMatrix(Up,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ss),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}},lc=class extends gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new Q,uc=new Q,Bp=new Vt,ta=new po,Ol=new Hr,Gh=new Q,kp=new Q,hc=class extends In{constructor(e=new rn,t=new lc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)cc.fromBufferAttribute(t,i-1),uc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cc.distanceTo(uc);e.setAttribute("lineDistance",new Wt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(i),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;Bp.copy(i).invert(),ta.copy(e.ray).applyMatrix4(Bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=u.getX(g),v=u.getX(g+1),T=Ul(this,e,ta,l,_,v,g);T&&t.push(T)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(f),_=Ul(this,e,ta,l,g,m,p-1);_&&t.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let _=Ul(this,e,ta,l,g,g+1,g);_&&t.push(_)}if(this.isLineLoop){let g=Ul(this,e,ta,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};zp=new Q,Vp=new Q,da=class extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)zp.fromBufferAttribute(t,i),Vp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zp.distanceTo(Vp);e.setAttribute("lineDistance",new Wt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fc=class extends gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new Vt,Yh=new po,Bl=new Hr,kl=new Q,_r=class extends In{constructor(e=new rn,t=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(i),Bl.radius+=s,e.ray.intersectsSphere(Bl)===!1)return;Gp.copy(i).invert(),Yh.copy(e.ray).applyMatrix4(Gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,g=f;p<g;p++){let m=c.getX(p);kl.fromBufferAttribute(d,m),Hp(kl,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,g=f;p<g;p++)kl.fromBufferAttribute(d,p),Hp(kl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};pa=class extends Xn{constructor(e=[],t=Ts,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ma=class extends Xn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xr=class extends Xn{constructor(e,t,n=zi,i,s,o,a=gn,l=gn,c,u=mr,d=1){if(u!==mr&&u!==yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends xr{constructor(e,t=zi,n=Ts,i,s,o=gn,a=gn,l,c=mr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_a=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mo=class r extends rn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function p(g,m,_,v,T,y,M,E,x,S,P){let C=y/x,F=M/S,U=y/2,q=M/2,D=E/2,Y=x+1,$=S+1,G=0,le=0,j=new Q;for(let I=0;I<$;I++){let re=I*F-q;for(let Ae=0;Ae<Y;Ae++){let Be=Ae*C-U;j[g]=Be*v,j[m]=re*T,j[_]=D,c.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[_]=E>0?1:-1,u.push(j.x,j.y,j.z),d.push(Ae/x),d.push(1-I/S),G+=1}}for(let I=0;I<S;I++)for(let re=0;re<x;re++){let Ae=h+re+Y*I,Be=h+re+Y*(I+1),ne=h+(re+1)+Y*(I+1),fe=h+(re+1)+Y*I;l.push(Ae,Be,fe),l.push(Be,ne,fe),le+=6}a.addGroup(f,le,P),f+=le,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wr=class r extends rn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let v=_*h-o;for(let T=0;T<c;T++){let y=T*d-s;p.push(y,-v,0),g.push(0,0,1),m.push(T/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let T=v+c*_,y=v+c*(_+1),M=v+1+c*(_+1),E=v+1+c*_;f.push(T,y,E),f.push(y,M,E)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};Nm={clone:Es,merge:Ln},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dc=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pc=class extends gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Xr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends Xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:s=e,a=2*t-n;break;case qh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,l=2*n-t;break;case qh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,_=-h*m+2*h*g-h*p,v=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*g+.5*p,y=f*m-f*g;for(let M=0;M!==a;++M)s[M]=_*o[u+M]+v*o[c+M]+T*o[l+M]+y*o[d+M];return s}},_c=class extends Xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},xc=class extends Xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends Xr{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*h+p*2,v=d[_],T=d[_+1],y=e*h+p*2,M=u[y],E=u[y+1],x=kx(n,t,v,M,i);s[p]=Fm(x,g,T,E,m)}return s}};mi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),zl(e.settings)&&(n.settings={inTangents:so(e.settings.inTangents,Array),outTangents:so(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;zl(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;zl(this.settings)&&(qp(this.settings.inTangents,e),qp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&dx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,zl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ec;qr=class extends mi{constructor(e,t,n){super(e,t,n)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=ia;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;yc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};yc.prototype.ValueTypeName="color";Sc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};Sc.prototype.ValueTypeName="number";Mc=class extends Xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)di.slerpFlat(s,0,o,c-a,o,c,l);return s}},xa=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;Yr=class extends mi{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=ia;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;bc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}};bc.prototype.ValueTypeName="vector";Tc=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Om=new Tc,wc=class{constructor(e){this.manager=e!==void 0?e:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";Vl=new Q,Gl=new di,$i=new Q,va=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vl,Gl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Vl,Gl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kr=new Q,Yp=new _t,$p=new _t,Wn=class extends va{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,$p),t.subVectors($p,Yp)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ec=class extends va{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oo=-90,ao=1,go=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wn(oo,ao,e,t);i.layers=this.layers,this.add(i);let s=new Wn(oo,ao,e,t);s.layers=this.layers,this.add(s);let o=new Wn(oo,ao,e,t);o.layers=this.layers,this.add(o);let a=new Wn(oo,ao,e,t);a.layers=this.layers,this.add(a);let l=new Wn(oo,ao,e,t);l.layers=this.layers,this.add(l);let c=new Wn(oo,ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ac=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Af="\\[\\]\\.:\\/",zx=new RegExp("["+Af+"]","g"),Cf="[^"+Af+"]",Vx="[^"+Af.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",Cf),Hx=/(WCOD+)?/.source.replace("WCOD",Vx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),qx=new RegExp("^"+Gx+Hx+Wx+Xx+"$"),Yx=["material","materials","bones","map"],$h=class{constructor(e,t,n){let i=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(e){let t=qx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Yx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=$h;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Dw=new Float32Array(1),Kh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function r0(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Zx(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let g=d[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}function IS(r,e,t,n,i,s){let o=new qe(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=e.get(T,y)}return T}function p(v){let T=!1,y=f(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),T=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,T){let y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new ni(new mo(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Es(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PS.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s0),c.material.toneMapped=pt.getTransfer(y.colorSpace)!==Et,(u!==y||d!==y.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ni(new Wr(2,2),new sn({name:"BackgroundMaterial",uniforms:Es(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(du,Ef(r)),t.buffers.color.setClear(du.r,du.g,du.b,T,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:g,dispose:_}}function LS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(F,U,q,D,Y){let $=!1,G=d(F,D,q,U);s!==G&&(s=G,c(s.object)),$=f(F,D,q,Y),$&&p(F,D,q,Y),Y!==null&&e.update(Y,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(F,U,q,D),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return r.createVertexArray()}function c(F){return r.bindVertexArray(F)}function u(F){return r.deleteVertexArray(F)}function d(F,U,q,D){let Y=D.wireframe===!0,$=n[U.id];$===void 0&&($={},n[U.id]=$);let G=F.isInstancedMesh===!0?F.id:0,le=$[G];le===void 0&&(le={},$[G]=le);let j=le[q.id];j===void 0&&(j={},le[q.id]=j);let I=j[Y];return I===void 0&&(I=h(l()),j[Y]=I),I}function h(F){let U=[],q=[],D=[];for(let Y=0;Y<t;Y++)U[Y]=0,q[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:D,object:F,attributes:{},index:null}}function f(F,U,q,D){let Y=s.attributes,$=U.attributes,G=0,le=q.getAttributes();for(let j in le)if(le[j].location>=0){let re=Y[j],Ae=$[j];if(Ae===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),re===void 0||re.attribute!==Ae||Ae&&re.data!==Ae.data)return!0;G++}return s.attributesNum!==G||s.index!==D}function p(F,U,q,D){let Y={},$=U.attributes,G=0,le=q.getAttributes();for(let j in le)if(le[j].location>=0){let re=$[j];re===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(re=F.instanceColor));let Ae={};Ae.attribute=re,re&&re.data&&(Ae.data=re.data),Y[j]=Ae,G++}s.attributes=Y,s.attributesNum=G,s.index=D}function g(){let F=s.newAttributes;for(let U=0,q=F.length;U<q;U++)F[U]=0}function m(F){_(F,0)}function _(F,U){let q=s.newAttributes,D=s.enabledAttributes,Y=s.attributeDivisors;q[F]=1,D[F]===0&&(r.enableVertexAttribArray(F),D[F]=1),Y[F]!==U&&(r.vertexAttribDivisor(F,U),Y[F]=U)}function v(){let F=s.newAttributes,U=s.enabledAttributes;for(let q=0,D=U.length;q<D;q++)U[q]!==F[q]&&(r.disableVertexAttribArray(q),U[q]=0)}function T(F,U,q,D,Y,$,G){G===!0?r.vertexAttribIPointer(F,U,q,Y,$):r.vertexAttribPointer(F,U,q,D,Y,$)}function y(F,U,q,D){g();let Y=D.attributes,$=q.getAttributes(),G=U.defaultAttributeValues;for(let le in $){let j=$[le];if(j.location>=0){let I=Y[le];if(I===void 0&&(le==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),le==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){let re=I.normalized,Ae=I.itemSize,Be=e.get(I);if(Be===void 0)continue;let ne=Be.buffer,fe=Be.type,we=Be.bytesPerElement,Ee=fe===r.INT||fe===r.UNSIGNED_INT||I.gpuType===Ic;if(I.isInterleavedBufferAttribute){let ve=I.data,De=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ft=I.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ce=0;Ce<j.locationSize;Ce++)_(j.location+Ce,ve.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)m(j.location+Ce);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let Ce=0;Ce<j.locationSize;Ce++)T(j.location+Ce,Ae/j.locationSize,fe,re,De*we,(ft+Ae/j.locationSize*Ce)*we,Ee)}else{if(I.isInstancedBufferAttribute){for(let ve=0;ve<j.locationSize;ve++)_(j.location+ve,I.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ve=0;ve<j.locationSize;ve++)m(j.location+ve);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let ve=0;ve<j.locationSize;ve++)T(j.location+ve,Ae/j.locationSize,fe,re,Ae*we,Ae/j.locationSize*ve*we,Ee)}}else if(G!==void 0){let re=G[le];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(j.location,re);break;case 3:r.vertexAttrib3fv(j.location,re);break;case 4:r.vertexAttrib4fv(j.location,re);break;default:r.vertexAttrib1fv(j.location,re)}}}}v()}function M(){P();for(let F in n){let U=n[F];for(let q in U){let D=U[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let U=n[F.id];for(let q in U){let D=U[q];for(let Y in D){let $=D[Y];for(let G in $)u($[G].object),delete $[G];delete D[Y]}}delete n[F.id]}function x(F){for(let U in n){let q=n[U];for(let D in q){let Y=q[D];if(Y[F.id]===void 0)continue;let $=Y[F.id];for(let G in $)u($[G].object),delete $[G];delete Y[F.id]}}}function S(F){for(let U in n){let q=n[U],D=F.isInstancedMesh===!0?F.id:0,Y=q[D];if(Y!==void 0){for(let $ in Y){let G=Y[$];for(let le in G)u(G[le].object),delete G[le];delete Y[$]}delete q[D],Object.keys(q).length===0&&delete n[U]}}}function P(){C(),o=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function DS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function NS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Hi&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gi&&x!==Vi&&!S&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:M,samples:E}}function FS(r){let e=this,t=null,n=0,i=!1,s=!1,o=new ki,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,T=v*4,y=_.clippingState||null;l.value=y,y=u(p,h,T,f);for(let M=0;M!==T;++M)y[M]=t[M];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let T=0,y=f;T!==g;++T,y+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Bm(r,e,t){return new Ia(r,{minFilter:vr,generateMipmaps:e,type:Gi,colorSpace:ra,depthBuffer:t})}function La(r,e,t){return new sn({name:r,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:qn,blending:Ms,depthTest:!1,depthWrite:!1})}function VS(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function GS(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function HS(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${US}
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
	`)}function km(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zm(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function WS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Cc||f===Rc)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new Ia(p.height);return g.fromEquirectangularTexture(r,h),e.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Cc||f===Rc,g=f===Ts||f===vo;if(p||g){let m=t.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new mu(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new mu(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Cc?h.mapping=Ts:f===Rc&&(h.mapping=vo),h}function l(h){let f=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function XS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&na("WebGLRenderer: "+n+" extension not supported."),i}}}function qS(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,T=m.count>=65535?fa:ha,y=new T(Math.ceil(v/3)*6,1),M=y.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,P=0;S<v;S+=3){let C=x[S+0],F=x[S+1],U=x[S+2];M[P++]=C,M[P++]=F,M[P++]=F,M[P++]=U,M[P++]=U,M[P++]=C}}else{_=m.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,C=x+1,F=x+2;M[S++]=P,M[S++]=C,M[S++]=C,M[S++]=F,M[S++]=F,M[S++]=P}}y.version=_;let E=s.get(p);E&&e.remove(E),s.set(p,y)}function h(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function YS(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $S(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function KS(r,e,t){let n=new WeakMap,i=new Xt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let y=a.attributes.position.count*T,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*M*4*d),x=new la(E,y,M,d);x.type=Vi,x.needsUpdate=!0;let S=T*4;for(let C=0;C<d;C++){let F=m[C],U=_[C],q=v[C],D=y*M*4*C;for(let Y=0;Y<F.count;Y++){let $=Y*S;f===!0&&(i.fromBufferAttribute(F,Y),E[D+$+0]=i.x,E[D+$+1]=i.y,E[D+$+2]=i.z,E[D+$+3]=0),p===!0&&(i.fromBufferAttribute(U,Y),E[D+$+4]=i.x,E[D+$+5]=i.y,E[D+$+6]=i.z,E[D+$+7]=0),g===!0&&(i.fromBufferAttribute(q,Y),E[D+$+8]=i.x,E[D+$+9]=i.y,E[D+$+10]=i.z,E[D+$+11]=q.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new _t(y,M)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function ZS(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function QS(r,e,t,n,i,s){let o=new pi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new rn;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ni(u,d),f=new Ec(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,T=[],y=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<T.length;x++){let S=T[x];S.setSize&&S.setSize(M,E)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;let E=o.width,x=o.height;T.length>0&&a===null&&(a=new pi(E,x,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(E,x,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&T.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new xr(E,x),s===!0&&(c.format=yr,c.type=ws)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<T.length;P++){let C=T[P];C.setSize&&C.setSize(E,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,E){if(m||M.toneMapping===Qi&&T.length===0)return!1;if(v=E,E!==null){let x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return y},this.end=function(M,E){M.toneMapping=_,m=!0;let x=o,S=a;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(M,S,x,E),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==M.outputColorSpace||g!==M.toneMapping){p=M.outputColorSpace,g=M.toneMapping,d.defines={},pt.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let P=JS[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function Mo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Vm[i];if(s===void 0&&(s=new Float32Array(i),Vm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function cn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function _u(r,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function eM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2fv(this.addr,e),un(t,e)}}function tM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;r.uniform3fv(this.addr,e),un(t,e)}}function nM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4fv(this.addr,e),un(t,e)}}function iM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Xm.set(n),r.uniformMatrix2fv(this.addr,!1,Xm),un(t,n)}}function rM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Wm.set(n),r.uniformMatrix3fv(this.addr,!1,Wm),un(t,n)}}function sM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Hm.set(n),r.uniformMatrix4fv(this.addr,!1,Hm),un(t,n)}}function oM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function aM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2iv(this.addr,e),un(t,e)}}function lM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3iv(this.addr,e),un(t,e)}}function cM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4iv(this.addr,e),un(t,e)}}function uM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function hM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2uiv(this.addr,e),un(t,e)}}function fM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3uiv(this.addr,e),un(t,e)}}function dM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4uiv(this.addr,e),un(t,e)}}function xu(r){return r.version===0&&(r.compareFunction=Mf,r.needsUpdate=!0),r}function pM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=xu(c0):s=l0,t.setTexture2D(e||s,i)}function mM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||f0,i)}function gM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=xu(u0):s=d0,t.setTextureCube(e||s,i)}function _M(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||h0,i)}function xM(r){switch(r){case 5126:return jS;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return rM;case 35676:return sM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return uM;case 36294:return hM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return _M}}function vM(r,e){r.uniform1fv(this.addr,e)}function yM(r,e){let t=Mo(e,this.size,2);r.uniform2fv(this.addr,t)}function SM(r,e){let t=Mo(e,this.size,3);r.uniform3fv(this.addr,t)}function MM(r,e){let t=Mo(e,this.size,4);r.uniform4fv(this.addr,t)}function bM(r,e){let t=Mo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function TM(r,e){let t=Mo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function wM(r,e){let t=Mo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function EM(r,e){r.uniform1iv(this.addr,e)}function AM(r,e){r.uniform2iv(this.addr,e)}function CM(r,e){r.uniform3iv(this.addr,e)}function RM(r,e){r.uniform4iv(this.addr,e)}function PM(r,e){r.uniform1uiv(this.addr,e)}function IM(r,e){r.uniform2uiv(this.addr,e)}function LM(r,e){r.uniform3uiv(this.addr,e)}function DM(r,e){r.uniform4uiv(this.addr,e)}function NM(r,e,t){let n=this.cache,i=e.length,s=_u(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=xu(c0):o=l0;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function FM(r,e,t){let n=this.cache,i=e.length,s=_u(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||f0,s[o])}function OM(r,e,t){let n=this.cache,i=e.length,s=_u(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=xu(u0):o=d0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function UM(r,e,t){let n=this.cache,i=e.length,s=_u(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||h0,s[o])}function BM(r){switch(r){case 5126:return vM;case 35664:return yM;case 35665:return SM;case 35666:return MM;case 35674:return bM;case 35675:return TM;case 35676:return wM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return CM;case 35669:case 35673:return RM;case 5125:return PM;case 36294:return IM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return UM}}function qm(r,e){r.seq.push(e),r.map[e.id]=e}function kM(r,e,t){let n=r.name,i=n.length;for(If.lastIndex=0;;){let s=If.exec(n),o=If.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qm(t,c===void 0?new Df(a,r,e):new Nf(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Ff(a),qm(t,d)),t=d}}}function Ym(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function GM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function HM(r){pt._getMatrix($m,pt.workingColorSpace,r);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(r)){case sa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Km(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+GM(r.getShaderSource(e),a)}else return s}function WM(r,e){let t=HM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function qM(r,e){let t=XM[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function YM(){pt.getLuminanceCoefficients(pu);let r=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $M(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function KM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Pa(r){return r!==""}function Zm(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jm(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Of(r){return r.replace(JM,QM)}function QM(r,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Of(t)}function Qm(r){return r.replace(jM,eb)}function eb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jm(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function nb(r){return tb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function rb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ob(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":sb[r.combine]||"ENVMAP_BLENDING_NONE"}function ab(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rb(t),d=ob(t),h=$M(t),f=KM(s),p=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(g=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?st.tonemapping_pars_fragment:"",t.toneMapping!==Qi?qM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,WM("linearToOutputTexel",t.outputColorSpace),YM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=Of(o),o=Zm(o,t),o=Jm(o,t),a=Of(a),a=Zm(a,t),a=Jm(a,t),o=Qm(o),a=Qm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,T=_+m+a,y=Ym(i,i.VERTEX_SHADER,v),M=Ym(i,i.FRAGMENT_SHADER,T);i.attachShader(p,y),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(y)||"",q=i.getShaderInfoLog(M)||"",D=F.trim(),Y=U.trim(),$=q.trim(),G=!0,le=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,M);else{let j=Km(i,y,"vertex"),I=Km(i,M,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+j+`
`+I)}else D!==""?We("WebGLProgram: Program Info Log:",D):(Y===""||$==="")&&(le=!1);le&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:Y,prefix:g},fragmentShader:{log:$,prefix:m}})}i.deleteShader(y),i.deleteShader(M),x=new So(i,p),S=ZM(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,zM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}function cb(r){return r===Kr||r===Ea||r===Aa}function ub(r,e,t,n,i,s){let o=new ca,a=new Uf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,C,F,U){let q=C.fog,D=F.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||Y,$),le=h[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let I=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,re=I!==void 0?I.length:0,Ae=0;D.morphAttributes.position!==void 0&&(Ae=1),D.morphAttributes.normal!==void 0&&(Ae=2),D.morphAttributes.color!==void 0&&(Ae=3);let Be,ne,fe,we;if(le){let O=er[le];Be=O.vertexShader,ne=O.fragmentShader}else{Be=x.vertexShader,ne=x.fragmentShader;let O=a.getVertexShaderStage(x),xe=a.getFragmentShaderStage(x);a.update(x,O,xe),fe=O.id,we=xe.id}let Ee=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),De=F.isInstancedMesh===!0,ft=F.isBatchedMesh===!0,Ce=!!x.map,Ge=!!x.matcap,Ne=!!G,ke=Ne&&G.isPMREMTexture===!0,ct=!!x.aoMap,tt=!!x.lightMap,ee=!!x.bumpMap&&x.wireframe===!1,je=!!x.normalMap,bt=!!x.displacementMap,mt=!!x.emissiveMap,et=!!x.metalnessMap,Tt=!!x.roughnessMap,Ct=x.anisotropy>0,V=x.clearcoat>0,ht=x.diffuseRoughness>0,ut=x.dispersion>0,Ve=x.retroreflectivity>0,de=x.iridescence>0,rt=x.sheen>0,Le=x.transmission>0,ze=Ct&&!!x.anisotropyMap,R=V&&!!x.clearcoatMap,b=V&&!!x.clearcoatNormalMap,X=V&&!!x.clearcoatRoughnessMap,pe=ht&&!!x.diffuseRoughnessMap,ce=de&&!!x.iridescenceMap,ge=de&&!!x.iridescenceThicknessMap,be=rt&&!!x.sheenColorMap,J=rt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,_e=!!x.specularColorMap,N=!!x.specularIntensityMap,se=Le&&!!x.transmissionMap,ie=Le&&!!x.thicknessMap,ye=!!x.gradientMap,me=!!x.alphaMap,Se=x.alphaTest>0,z=!!x.alphaHash,L=!!x.extensions,Z=Qi;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Z=r.toneMapping);let K=ke?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,he={shaderID:le,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:ne,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ft,batchingColor:ft&&F._colorsTexture!==null,instancing:De,instancingColor:De&&F.instanceColor!==null,instancingMorph:De&&F.morphTexture!==null,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Ge,envMap:Ne,envMapMode:Ne&&G.mapping,envMapPMREM:ke,envMapMaxLod:ke?K.length-1:null,envMapSize:ke?K[0].width:null,aoMap:ct,lightMap:tt,bumpMap:ee,normalMap:je,displacementMap:bt,emissiveMap:mt,normalMapObjectSpace:je&&x.normalMapType===ym,normalMapTangentSpace:je&&x.normalMapType===vf,packedNormalMap:je&&x.normalMapType===vf&&cb(x.normalMap.format),metalnessMap:et,roughnessMap:Tt,anisotropy:Ct,anisotropyMap:ze,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:ht,diffuseRoughnessMap:pe,dispersion:ut,retroreflection:Ve,iridescence:de,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:rt,sheenColorMap:be,sheenRoughnessMap:J,specularMap:oe,specularColorMap:_e,specularIntensityMap:N,transmission:Le,transmissionMap:se,thicknessMap:ie,gradientMap:ye,opaque:x.transparent===!1&&x.blending===xo&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:z,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:tt&&f(x.lightMap.channel),bumpMapUv:ee&&f(x.bumpMap.channel),normalMapUv:je&&f(x.normalMap.channel),displacementMapUv:bt&&f(x.displacementMap.channel),emissiveMapUv:mt&&f(x.emissiveMap.channel),metalnessMapUv:et&&f(x.metalnessMap.channel),roughnessMapUv:Tt&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:se&&f(x.transmissionMap.channel),thicknessMapUv:ie&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(je||Ct),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(Ce||me),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&je===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(O=>O.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Z,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ji,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:L&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(L&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),_(S,x),S.push(r.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=h[x.type],P;if(S){let C=er[S];P=Nm.clone(C.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new ab(r,S,x,i),c.push(P),u.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:E}}function hb(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function fb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function e0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function t0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,g,m,_){let v=r[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},r[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=m,v.group=_),e++,v}function l(h,f,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,g,m,_);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(h,f,p,g,m,_){let v=a(h,f,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||fb),n.length>1&&n.sort(f||e0),i.length>1&&i.sort(f||e0)}function d(){for(let h=e,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function db(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new t0,r.set(n,[o])):i>=s.length?(o=new t0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function pb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new qe};break;case"SpotLight":t={position:new Q,direction:new Q,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function mb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function _b(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xb(r){let e=new pb,t=mb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let i=new Q,s=new Vt,o=new Vt;function a(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,g=0,m=0,_=0,v=0,T=0,y=0,M=0,E=0,x=0,S=0,P=0,C=0;c.sort(_b);for(let U=0,q=c.length;U<q;U++){let D=c[U],Y=D.color,$=D.intensity,G=D.distance,le=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Kr?le=D.shadow.map.texture:le=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=Y.r*$,d+=Y.g*$,h+=Y.b*$;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],$);C++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,re=t.get(D);re.shadowIntensity=I.intensity,re.shadowBias=I.bias,re.shadowNormalBias=I.normalBias,re.shadowRadius=I.radius,re.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=re,n.sunShadowMap[p]=le;let Ae=I.getViewportCount();for(let Be=0;Be<Ae;Be++)n.sunShadowMatrix[g+Be]=I.getMatrix(Be),n.sunShadowCascade[g+Be]=I._cascadeData[Be];g+=Ae,p++}n.sun[f]=j,f++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,re=t.get(D);re.shadowIntensity=I.intensity,re.shadowBias=I.bias,re.shadowNormalBias=I.normalBias,re.shadowRadius=I.radius,re.shadowMapSize=I.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(Y).multiplyScalar($),j.distance=G,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;let I=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,I.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=I.matrix,D.castShadow){let re=t.get(D);re.shadowIntensity=I.intensity,re.shadowBias=I.bias,re.shadowNormalBias=I.normalBias,re.shadowRadius=I.radius,re.shadowMapSize=I.mapSize,n.spotShadow[v]=re,n.spotShadowMap[v]=le,x++}v++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(Y).multiplyScalar($),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=j,T++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let I=D.shadow,re=t.get(D);re.shadowIntensity=I.intensity,re.shadowBias=I.bias,re.shadowNormalBias=I.normalBias,re.shadowRadius=I.radius,re.shadowMapSize=I.mapSize,re.shadowCameraNear=I.camera.near,re.shadowCameraFar=I.camera.far,n.pointShadow[_]=re,n.pointShadowMap[_]=le,n.pointShadowMatrix[_]=D.shadow.matrix,E++}n.point[_]=j,_++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar($),j.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[y]=j,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==_||F.spotLength!==v||F.rectAreaLength!==T||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==M||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==S||F.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=_,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,F.sunLength=f,F.directionalLength=m,F.pointLength=_,F.spotLength=v,F.rectAreaLength=T,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=M,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=S,F.numLightProbes=C,n.version=gb++)}function l(c,u){let d=0,h=0,f=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),h++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),o.identity(),s.copy(y.matrixWorld),s.premultiply(_),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function n0(r){let e=new xb(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vb(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new n0(r),e.set(i,[a])):s>=o.length?(a=new n0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tb(r,e,t){let n=new Ss,i=new _t,s=new _t,o=new Xt,a=new pc,l=new mc,c={},u=t.maxTextureSize,d={[$r]:qn,[qn]:$r,[Ji]:Ji},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:yb,fragmentShader:Sb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new rn;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ni(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let _=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Jp&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ms),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=_!==this.type;q&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=E.length;D<Y;D++){let $=E[D],G=$.shadow;if(G===void 0){We("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let le=G.getFrameExtents();i.multiply(le),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/le.x),i.x=s.x*le.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/le.y),i.y=s.y*le.y,G.mapSize.y=s.y));let j=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===_o){if($.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new pi(i.x,i.y,{format:Kr,type:Gi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new xr(i.x,i.y,Vi),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=mr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn}else $.isPointLight?(G.map=new Ia(i.x),G.map.depthTexture=new ga(i.x,zi)):(G.map=new pi(i.x,i.y),G.map.depthTexture=new xr(i.x,i.y,zi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=mr,this.type===ya?(G.map.depthTexture.compareFunction=j?Sf:yf,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let I=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);let re=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Ae=0;Ae<I;Ae++){let Be=G.getCamera(Ae);if($.isPointLight){let ne=G.camera,fe=G.matrix,we=$.distance||ne.far;we!==ne.far&&(ne.far=we,ne.updateProjectionMatrix()),Ra.setFromMatrixPosition($.matrixWorld),ne.position.copy(Ra),Lf.copy(ne.position),Lf.add(Mb[Ae]),ne.up.copy(bb[Ae]),ne.lookAt(Lf),ne.updateMatrixWorld(),fe.makeTranslation(-Ra.x,-Ra.y,-Ra.z),i0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(i0,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,Ae),r.clear();else{Ae===0&&(r.setRenderTarget(G.map),r.clear());let ne=G.getViewport(Ae);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),U.viewport(o)}n=G.getFrustum(Ae),y(x,S,Be,$,re,this.type)}G.isPointLightShadow!==!0&&this.type===_o&&v(G,S),G.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(P,C,F)};function v(E,x){let S=e.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new pi(i.x,i.y,{format:Kr,type:Gi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,S,h,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,S,f,g,null)}function T(E,x,S,P){let C=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,q=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let Y=D[q];Y===void 0&&(Y=C.clone(),D[q]=Y,x.addEventListener("dispose",M)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,P===_o?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=r.properties.get(C);U.light=S}return C}function y(E,x,S,P,C,F){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===_o)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=e.update(E),Y=E.material;if(Array.isArray(Y)){let $=D.groups;for(let G=0,le=$.length;G<le;G++){let j=$[G],I=Y[j.materialIndex];if(I&&I.visible){let re=T(E,I,P,F);E.onBeforeShadow(r,E,x,S,D,re,j),r.renderBufferDirect(S,null,D,re,E,j),E.onAfterShadow(r,E,x,S,D,re,j)}}}else if(Y.visible){let $=T(E,Y,P,F);E.onBeforeShadow(r,E,x,S,D,$,null),r.renderBufferDirect(S,null,D,$,E,null),E.onAfterShadow(r,E,x,S,D,$,null)}}let q=E.children;for(let D=0,Y=q.length;D<Y;D++)y(q[D],x,S,P,C,F)}function M(E){E.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function wb(r,e){function t(){let N=!1,se=new Xt,ie=null,ye=new Xt(0,0,0,0);return{setMask:function(me){ie!==me&&!N&&(r.colorMask(me,me,me,me),ie=me)},setLocked:function(me){N=me},setClear:function(me,Se,z,L,Z){Z===!0&&(me*=L,Se*=L,z*=L),se.set(me,Se,z,L),ye.equals(se)===!1&&(r.clearColor(me,Se,z,L),ye.copy(se))},reset:function(){N=!1,ie=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ie=null,ye=null,me=null;return{setReversed:function(Se){if(se!==Se){let z=e.get("EXT_clip_control");Se?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),se=Se;let L=me;me=null,this.setClear(L)}},getReversed:function(){return se},setTest:function(Se){Se?ve(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!N&&(r.depthMask(Se),ie=Se)},setFunc:function(Se){if(se&&(Se=Im[Se]),ye!==Se){switch(Se){case Xl:r.depthFunc(r.NEVER);break;case ql:r.depthFunc(r.ALWAYS);break;case Yl:r.depthFunc(r.LESS);break;case co:r.depthFunc(r.LEQUAL);break;case $l:r.depthFunc(r.EQUAL);break;case Kl:r.depthFunc(r.GEQUAL);break;case Zl:r.depthFunc(r.GREATER);break;case Jl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ye=Se}},setLocked:function(Se){N=Se},setClear:function(Se){me!==Se&&(me=Se,se&&(Se=1-Se),r.clearDepth(Se))},reset:function(){N=!1,ie=null,ye=null,me=null,se=!1}}}function i(){let N=!1,se=null,ie=null,ye=null,me=null,Se=null,z=null,L=null,Z=null;return{setTest:function(K){N||(K?ve(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(K){se!==K&&!N&&(r.stencilMask(K),se=K)},setFunc:function(K,he,O){(ie!==K||ye!==he||me!==O)&&(r.stencilFunc(K,he,O),ie=K,ye=he,me=O)},setOp:function(K,he,O){(Se!==K||z!==he||L!==O)&&(r.stencilOp(K,he,O),Se=K,z=he,L=O)},setLocked:function(K){N=K},setClear:function(K){Z!==K&&(r.clearStencil(K),Z=K)},reset:function(){N=!1,se=null,ie=null,ye=null,me=null,Se=null,z=null,L=null,Z=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,T=null,y=null,M=null,E=null,x=null,S=new qe(0,0,0),P=0,C=!1,F=null,U=null,q=null,D=null,Y=null,$=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,le=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=le>=2);let I=null,re={},Ae=r.getParameter(r.SCISSOR_BOX),Be=r.getParameter(r.VIEWPORT),ne=new Xt().fromArray(Ae),fe=new Xt().fromArray(Be);function we(N,se,ie,ye){let me=new Uint8Array(4),Se=r.createTexture();r.bindTexture(N,Se),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let z=0;z<ie;z++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,ye,0,r.RGBA,r.UNSIGNED_BYTE,me):r.texImage2D(se+z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,me);return Se}let Ee={};Ee[r.TEXTURE_2D]=we(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=we(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=we(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=we(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(r.DEPTH_TEST),o.setFunc(co),ee(!1),je(Zh),ve(r.CULL_FACE),ct(Ms);function ve(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function De(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function ft(N,se){return h[N]!==se?(r.bindFramebuffer(N,se),h[N]=se,N===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=se),N===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(N,se){let ie=p,ye=!1;if(N){ie=f.get(se),ie===void 0&&(ie=[],f.set(se,ie));let me=N.textures;if(ie.length!==me.length||ie[0]!==r.COLOR_ATTACHMENT0){for(let Se=0,z=me.length;Se<z;Se++)ie[Se]=r.COLOR_ATTACHMENT0+Se;ie.length=me.length,ye=!0}}else ie[0]!==r.BACK&&(ie[0]=r.BACK,ye=!0);ye&&r.drawBuffers(ie)}function Ge(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let Ne={[bs]:r.FUNC_ADD,[jp]:r.FUNC_SUBTRACT,[em]:r.FUNC_REVERSE_SUBTRACT};Ne[tm]=r.MIN,Ne[nm]=r.MAX;let ke={[im]:r.ZERO,[rm]:r.ONE,[sm]:r.SRC_COLOR,[ef]:r.SRC_ALPHA,[hm]:r.SRC_ALPHA_SATURATE,[cm]:r.DST_COLOR,[am]:r.DST_ALPHA,[om]:r.ONE_MINUS_SRC_COLOR,[tf]:r.ONE_MINUS_SRC_ALPHA,[um]:r.ONE_MINUS_DST_COLOR,[lm]:r.ONE_MINUS_DST_ALPHA,[fm]:r.CONSTANT_COLOR,[dm]:r.ONE_MINUS_CONSTANT_COLOR,[pm]:r.CONSTANT_ALPHA,[mm]:r.ONE_MINUS_CONSTANT_ALPHA};function ct(N,se,ie,ye,me,Se,z,L,Z,K){if(N===Ms){m===!0&&(De(r.BLEND),m=!1);return}if(m===!1&&(ve(r.BLEND),m=!0),N!==Qp){if(N!==_||K!==C){if((v!==bs||M!==bs)&&(r.blendEquation(r.FUNC_ADD),v=bs,M=bs),K)switch(N){case xo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jh:r.blendFunc(r.ONE,r.ONE);break;case Qh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case jh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:$e("WebGLState: Invalid blending: ",N);break}else switch(N){case xo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Jh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Qh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",N);break}T=null,y=null,E=null,x=null,S.set(0,0,0),P=0,_=N,C=K}return}me=me||se,Se=Se||ie,z=z||ye,(se!==v||me!==M)&&(r.blendEquationSeparate(Ne[se],Ne[me]),v=se,M=me),(ie!==T||ye!==y||Se!==E||z!==x)&&(r.blendFuncSeparate(ke[ie],ke[ye],ke[Se],ke[z]),T=ie,y=ye,E=Se,x=z),(L.equals(S)===!1||Z!==P)&&(r.blendColor(L.r,L.g,L.b,Z),S.copy(L),P=Z),_=N,C=!1}function tt(N,se){N.side===Ji?De(r.CULL_FACE):ve(r.CULL_FACE);let ie=N.side===qn;se&&(ie=!ie),ee(ie),N.blending===xo&&N.transparent===!1?ct(Ms):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let ye=N.stencilWrite;a.setTest(ye),ye&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),mt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function ee(N){F!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),F=N)}function je(N){N!==Kp?(ve(r.CULL_FACE),N!==U&&(N===Zh?r.cullFace(r.BACK):N===Zp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),U=N}function bt(N){N!==q&&(G&&r.lineWidth(N),q=N)}function mt(N,se,ie){N?(ve(r.POLYGON_OFFSET_FILL),(D!==se||Y!==ie)&&(D=se,Y=ie,o.getReversed()&&(se=-se,ie=-ie),r.polygonOffset(se,ie))):De(r.POLYGON_OFFSET_FILL)}function et(N){N?ve(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function Tt(N){N===void 0&&(N=r.TEXTURE0+$-1),I!==N&&(r.activeTexture(N),I=N)}function Ct(N,se,ie){ie===void 0&&(I===null?ie=r.TEXTURE0+$-1:ie=I);let ye=re[ie];ye===void 0&&(ye={type:void 0,texture:void 0},re[ie]=ye),(ye.type!==N||ye.texture!==se)&&(I!==ie&&(r.activeTexture(ie),I=ie),r.bindTexture(N,se||Ee[N]),ye.type=N,ye.texture=se)}function V(){let N=re[I];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ht(){try{r.compressedTexImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function ut(){try{r.compressedTexImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function Ve(){try{r.texSubImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function de(){try{r.texSubImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function rt(){try{r.compressedTexSubImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function Le(){try{r.compressedTexSubImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function ze(){try{r.texStorage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function R(){try{r.texStorage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function b(){try{r.texImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function X(){try{r.texImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function pe(N){return d[N]!==void 0?d[N]:r.getParameter(N)}function ce(N,se){d[N]!==se&&(r.pixelStorei(N,se),d[N]=se)}function ge(N){ne.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function be(N){fe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),fe.copy(N))}function J(N,se){let ie=c.get(se);ie===void 0&&(ie=new WeakMap,c.set(se,ie));let ye=ie.get(N);ye===void 0&&(ye=r.getUniformBlockIndex(se,N.name),r.uniformBlockBinding(se,ye,ye),ie.set(N,ye))}function oe(N,se,ie){let me=c.get(se).get(N);l[me]!==ie&&(r.bindBufferBase(r.UNIFORM_BUFFER,me,ie),l[me]=ie)}function _e(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,re={},h={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,v=null,T=null,y=null,M=null,E=null,x=null,S=new qe(0,0,0),P=0,C=!1,F=null,U=null,q=null,D=null,Y=null,ne.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:De,bindFramebuffer:ft,drawBuffers:Ce,useProgram:Ge,setBlending:ct,setMaterial:tt,setFlipSided:ee,setCullFace:je,setLineWidth:bt,setPolygonOffset:mt,setScissorTest:et,activeTexture:Tt,bindTexture:Ct,unbindTexture:V,compressedTexImage2D:ht,compressedTexImage3D:ut,texImage2D:b,texImage3D:X,pixelStorei:ce,getParameter:pe,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:ze,texStorage3D:R,texSubImage2D:Ve,texSubImage3D:de,compressedTexSubImage2D:rt,compressedTexSubImage3D:Le,scissor:ge,viewport:be,reset:_e}}function Eb(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return m?new OffscreenCanvas(R,b):aa("canvas")}function v(R,b,X){let pe=1,ce=ze(R);if((ce.width>X||ce.height>X)&&(pe=X/Math.max(ce.width,ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(pe*ce.width),be=Math.floor(pe*ce.height);h===void 0&&(h=_(ge,be));let J=b?_(ge,be):h;return J.width=ge,J.height=be,J.getContext("2d").drawImage(R,0,0,ge,be),We("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+be+")."),J}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function T(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(R,b,X,pe,ce,ge=!1){if(R!==null){if(r[R]!==void 0)return r[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===r.RED&&(X===r.FLOAT&&(J=r.R32F),X===r.HALF_FLOAT&&(J=r.R16F),X===r.UNSIGNED_BYTE&&(J=r.R8),X===r.UNSIGNED_SHORT&&be&&(J=be.R16_EXT),X===r.SHORT&&be&&(J=be.R16_SNORM_EXT)),b===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.R8UI),X===r.UNSIGNED_SHORT&&(J=r.R16UI),X===r.UNSIGNED_INT&&(J=r.R32UI),X===r.BYTE&&(J=r.R8I),X===r.SHORT&&(J=r.R16I),X===r.INT&&(J=r.R32I)),b===r.RG&&(X===r.FLOAT&&(J=r.RG32F),X===r.HALF_FLOAT&&(J=r.RG16F),X===r.UNSIGNED_BYTE&&(J=r.RG8),X===r.UNSIGNED_SHORT&&be&&(J=be.RG16_EXT),X===r.SHORT&&be&&(J=be.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RG8UI),X===r.UNSIGNED_SHORT&&(J=r.RG16UI),X===r.UNSIGNED_INT&&(J=r.RG32UI),X===r.BYTE&&(J=r.RG8I),X===r.SHORT&&(J=r.RG16I),X===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGB8UI),X===r.UNSIGNED_SHORT&&(J=r.RGB16UI),X===r.UNSIGNED_INT&&(J=r.RGB32UI),X===r.BYTE&&(J=r.RGB8I),X===r.SHORT&&(J=r.RGB16I),X===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),X===r.UNSIGNED_INT&&(J=r.RGBA32UI),X===r.BYTE&&(J=r.RGBA8I),X===r.SHORT&&(J=r.RGBA16I),X===r.INT&&(J=r.RGBA32I)),b===r.RGB&&(X===r.UNSIGNED_SHORT&&be&&(J=be.RGB16_EXT),X===r.SHORT&&be&&(J=be.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),b===r.RGBA){let oe=ge?sa:pt.getTransfer(ce);X===r.FLOAT&&(J=r.RGBA32F),X===r.HALF_FLOAT&&(J=r.RGBA16F),X===r.UNSIGNED_BYTE&&(J=oe===Et?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&be&&(J=be.RGBA16_EXT),X===r.SHORT&&be&&(J=be.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,b){let X;return R?b===null||b===zi||b===ws?X=r.DEPTH24_STENCIL8:b===Vi?X=r.DEPTH32F_STENCIL8:b===yo&&(X=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===ws?X=r.DEPTH_COMPONENT24:b===Vi?X=r.DEPTH_COMPONENT32F:b===yo&&(X=r.DEPTH_COMPONENT16),X}function S(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),g.register(R,b,b)}function C(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),g.unregister(b))}function F(R){q(R.target)}function U(R){D(R.target)}function q(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",U),C(R),le(R)}function Y(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):q(b))}p.clear(),d.clear()}function $(R){let b=n.get(R);if(b.__webglInit===void 0)return;let X=R.source,pe=f.get(X);if(pe){let ce=pe[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&G(R),Object.keys(pe).length===0&&f.delete(X)}n.remove(R)}function G(R){let b=n.get(R);r.deleteTexture(b.__webglTexture);let X=R.source,pe=f.get(X);delete pe[b.__cacheKey],o.memory.textures--}function le(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&q(X),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ge=0;ge<b.__webglFramebuffer[ce].length;ge++)r.deleteFramebuffer(b.__webglFramebuffer[ce][ge]);else r.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)r.deleteFramebuffer(b.__webglFramebuffer[ce]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pe=R.textures;for(let ce=0,ge=pe.length;ce<ge;ce++){let be=n.get(pe[ce]);be.__webglTexture&&(r.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(pe[ce])}n.remove(R)}let j=0;function I(){j=0}function re(){return j}function Ae(R){j=R}function Be(){let R=j;return R>=i.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,R}function ne(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function fe(R,b){let X=n.get(R);if(R.isVideoTexture&&rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let pe=R.image;if(pe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+b)}function we(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){tt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+b)}function Ee(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){tt(X,R,b);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+b)}function ve(R,b){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ee(X,R,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+b)}let De={[Ql]:r.REPEAT,[Ki]:r.CLAMP_TO_EDGE,[jl]:r.MIRRORED_REPEAT},ft={[gn]:r.NEAREST,[xm]:r.NEAREST_MIPMAP_NEAREST,[Sa]:r.NEAREST_MIPMAP_LINEAR,[_n]:r.LINEAR,[Pc]:r.LINEAR_MIPMAP_NEAREST,[vr]:r.LINEAR_MIPMAP_LINEAR},Ce={[Mm]:r.NEVER,[Mf]:r.ALWAYS,[bm]:r.LESS,[yf]:r.LEQUAL,[Tm]:r.EQUAL,[Sf]:r.GEQUAL,[wm]:r.GREATER,[Em]:r.NOTEQUAL};function Ge(R,b){if(b.type===Vi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Pc||b.magFilter===Sa||b.magFilter===vr||b.minFilter===_n||b.minFilter===Pc||b.minFilter===Sa||b.minFilter===vr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,De[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,De[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,De[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ft[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Sa&&b.minFilter!==vr||b.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let pe=b.source,ce=f.get(pe);ce===void 0&&(ce={},f.set(pe,ce));let ge=ne(b);if(ge!==R.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[ge].usedTimes++;let be=ce[R.__cacheKey];be!==void 0&&(ce[R.__cacheKey].usedTimes--,be.usedTimes===0&&G(b)),R.__cacheKey=ge,R.__webglTexture=ce[ge].texture}return X}function ke(R,b,X){return Math.floor(Math.floor(R/X)/b)}function ct(R,b,X,pe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,X,pe,b.data);else{ge.sort((N,se)=>N.start-se.start);let be=0;for(let N=1;N<ge.length;N++){let se=ge[be],ie=ge[N],ye=se.start+se.count,me=ke(ie.start,b.width,4),Se=ke(se.start,b.width,4);ie.start<=ye+1&&me===Se&&ke(ie.start+ie.count-1,b.width,4)===me?se.count=Math.max(se.count,ie.start+ie.count-se.start):(++be,ge[be]=ie)}ge.length=be+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),oe=t.getParameter(r.UNPACK_SKIP_PIXELS),_e=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let N=0,se=ge.length;N<se;N++){let ie=ge[N],ye=Math.floor(ie.start/4),me=Math.ceil(ie.count/4),Se=ye%b.width,z=Math.floor(ye/b.width),L=me,Z=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(r.UNPACK_SKIP_ROWS,z),t.texSubImage2D(r.TEXTURE_2D,0,Se,z,L,Z,X,pe,b.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function tt(R,b,X){let pe=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=r.TEXTURE_3D);let ce=Ne(R,b),ge=b.source;t.bindTexture(pe,R.__webglTexture,r.TEXTURE0+X);let be=n.get(ge);if(ge.version!==be.__version||ce===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Z=pt.getPrimaries(pt.workingColorSpace),K=b.colorSpace===Sr?null:pt.getPrimaries(b.colorSpace),he=b.colorSpace===Sr||Z===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let oe=v(b.image,!1,i.maxTextureSize);oe=Le(b,oe);let _e=s.convert(b.format,b.colorSpace),N=s.convert(b.type),se=E(b.internalFormat,_e,N,b.normalized,b.colorSpace,b.isVideoTexture);Ge(pe,b);let ie,ye=b.mipmaps,me=b.isVideoTexture!==!0,Se=be.__version===void 0||ce===!0,z=ge.dataReady,L=S(b,oe);if(b.isDepthTexture)se=x(b.format===yr,b.type),Se&&(me?t.texStorage2D(r.TEXTURE_2D,1,se,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,se,oe.width,oe.height,0,_e,N,null));else if(b.isDataTexture)if(ye.length>0){me&&Se&&t.texStorage2D(r.TEXTURE_2D,L,se,ye[0].width,ye[0].height);for(let Z=0,K=ye.length;Z<K;Z++)ie=ye[Z],me?z&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,ie.width,ie.height,_e,N,ie.data):t.texImage2D(r.TEXTURE_2D,Z,se,ie.width,ie.height,0,_e,N,ie.data);b.generateMipmaps=!1}else me?(Se&&t.texStorage2D(r.TEXTURE_2D,L,se,oe.width,oe.height),z&&ct(b,oe,_e,N)):t.texImage2D(r.TEXTURE_2D,0,se,oe.width,oe.height,0,_e,N,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,L,se,ye[0].width,ye[0].height,oe.depth);for(let Z=0,K=ye.length;Z<K;Z++)if(ie=ye[Z],b.format!==Hi)if(_e!==null)if(me){if(z)if(b.layerUpdates.size>0){let he=Rf(ie.width,ie.height,b.format,b.type);for(let O of b.layerUpdates){let xe=ie.data.subarray(O*he/ie.data.BYTES_PER_ELEMENT,(O+1)*he/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,O,ie.width,ie.height,1,_e,xe)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,ie.width,ie.height,oe.depth,_e,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Z,se,ie.width,ie.height,oe.depth,0,ie.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?z&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Z,0,0,0,ie.width,ie.height,oe.depth,_e,N,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Z,se,ie.width,ie.height,oe.depth,0,_e,N,ie.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(r.TEXTURE_2D,L,se,ye[0].width,ye[0].height);for(let Z=0,K=ye.length;Z<K;Z++)ie=ye[Z],b.format!==Hi?_e!==null?me?z&&t.compressedTexSubImage2D(r.TEXTURE_2D,Z,0,0,ie.width,ie.height,_e,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,Z,se,ie.width,ie.height,0,ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?z&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,ie.width,ie.height,_e,N,ie.data):t.texImage2D(r.TEXTURE_2D,Z,se,ie.width,ie.height,0,_e,N,ie.data)}else if(b.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,L,se,oe.width,oe.height,oe.depth),z)if(b.layerUpdates.size>0){let Z=Rf(oe.width,oe.height,b.format,b.type);for(let K of b.layerUpdates){let he=oe.data.subarray(K*Z/oe.data.BYTES_PER_ELEMENT,(K+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,oe.width,oe.height,1,_e,N,he)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,N,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,se,oe.width,oe.height,oe.depth,0,_e,N,oe.data);else if(b.isData3DTexture)me?(Se&&t.texStorage3D(r.TEXTURE_3D,L,se,oe.width,oe.height,oe.depth),z&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,N,oe.data)):t.texImage3D(r.TEXTURE_3D,0,se,oe.width,oe.height,oe.depth,0,_e,N,oe.data);else if(b.isFramebufferTexture){if(Se)if(me)t.texStorage2D(r.TEXTURE_2D,L,se,oe.width,oe.height);else{let Z=oe.width,K=oe.height;for(let he=0;he<L;he++)t.texImage2D(r.TEXTURE_2D,he,se,Z,K,0,_e,N,null),Z>>=1,K>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in r){let Z=r.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),oe.parentNode!==Z){Z.appendChild(oe),d.add(b),Z.onpaint=K=>{let he=K.changedElements;for(let O of d)he.includes(O.image)&&(O.needsUpdate=!0)},Z.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,oe);else{let he=r.RGBA,O=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,he,O,xe,oe)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ye.length>0){if(me&&Se){let Z=ze(ye[0]);t.texStorage2D(r.TEXTURE_2D,L,se,Z.width,Z.height)}for(let Z=0,K=ye.length;Z<K;Z++)ie=ye[Z],me?z&&t.texSubImage2D(r.TEXTURE_2D,Z,0,0,_e,N,ie):t.texImage2D(r.TEXTURE_2D,Z,se,_e,N,ie);b.generateMipmaps=!1}else if(me){if(Se){let Z=ze(oe);t.texStorage2D(r.TEXTURE_2D,L,se,Z.width,Z.height)}z&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,N,oe)}else t.texImage2D(r.TEXTURE_2D,0,se,_e,N,oe);T(b)&&b.mipmapsAutoUpdate===!0&&y(pe),be.__version=ge.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ee(R,b,X){if(b.image.length!==6)return;let pe=Ne(R,b),ce=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let ge=n.get(ce);if(ce.version!==ge.__version||pe===!0){t.activeTexture(r.TEXTURE0+X);let be=pt.getPrimaries(pt.workingColorSpace),J=b.colorSpace===Sr?null:pt.getPrimaries(b.colorSpace),oe=b.colorSpace===Sr||be===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,se=[];for(let O=0;O<6;O++)!_e&&!N?se[O]=v(b.image[O],!0,i.maxCubemapSize):se[O]=N?b.image[O].image:b.image[O],se[O]=Le(b,se[O]);let ie=se[0],ye=s.convert(b.format,b.colorSpace),me=s.convert(b.type),Se=E(b.internalFormat,ye,me,b.normalized,b.colorSpace),z=b.isVideoTexture!==!0,L=ge.__version===void 0||pe===!0,Z=ce.dataReady,K=S(b,ie);Ge(r.TEXTURE_CUBE_MAP,b);let he;if(b.isDepthTexture){if(Se=x(b.format===yr,b.type),L)if(z)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Se,ie.width,ie.height);else for(let O=0;O<6;O++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Se,ie.width,ie.height,0,ye,me,null)}else if(_e){z&&L&&t.texStorage2D(r.TEXTURE_CUBE_MAP,K,Se,ie.width,ie.height);for(let O=0;O<6;O++){he=se[O].mipmaps;for(let xe=0;xe<he.length;xe++){let Re=he[xe];b.format!==Hi?ye!==null?z?Z&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe,0,0,Re.width,Re.height,ye,Re.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe,Se,Re.width,Re.height,0,Re.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe,0,0,Re.width,Re.height,ye,me,Re.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe,Se,Re.width,Re.height,0,ye,me,Re.data)}}}else{if(he=b.mipmaps,z&&L){he.length>0&&K++;let O=ze(se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,K,Se,O.width,O.height)}for(let O=0;O<6;O++)if(N){z?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,se[O].width,se[O].height,ye,me,se[O].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Se,se[O].width,se[O].height,0,ye,me,se[O].data);for(let xe=0;xe<he.length;xe++){let Ie=he[xe].image[O].image;z?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe+1,0,0,Ie.width,Ie.height,ye,me,Ie.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe+1,Se,Ie.width,Ie.height,0,ye,me,Ie.data)}}else{z?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,ye,me,se[O]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,Se,ye,me,se[O]);for(let xe=0;xe<he.length;xe++){let Re=he[xe];z?Z&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe+1,0,0,ye,me,Re.image[O]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe+1,Se,ye,me,Re.image[O])}}}T(b)&&b.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),ge.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function je(R,b,X,pe,ce,ge){let be=s.convert(X.format,X.colorSpace),J=s.convert(X.type),oe=E(X.internalFormat,be,J,X.normalized,X.colorSpace),_e=n.get(b),N=n.get(X);if(N.__renderTarget=b,!_e.__hasExternalTextures){let se=Math.max(1,b.width>>ge),ie=Math.max(1,b.height>>ge);ce===r.TEXTURE_3D||ce===r.TEXTURE_2D_ARRAY?t.texImage3D(ce,ge,oe,se,ie,b.depth,0,be,J,null):t.texImage2D(ce,ge,oe,se,ie,0,be,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),de(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,ce,N.__webglTexture,0,Ve(b)):(ce===r.TEXTURE_2D||ce>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,ce,N.__webglTexture,ge),t.bindFramebuffer(r.FRAMEBUFFER,null)}function bt(R,b,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){let pe=b.depthTexture,ce=pe&&pe.isDepthTexture?pe.type:null,ge=x(b.stencilBuffer,ce),be=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;de(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve(b),ge,b.width,b.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve(b),ge,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ge,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,be,r.RENDERBUFFER,R)}else{let pe=b.textures;for(let ce=0;ce<pe.length;ce++){let ge=pe[ce],be=s.convert(ge.format,ge.colorSpace),J=s.convert(ge.type),oe=E(ge.internalFormat,be,J,ge.normalized,ge.colorSpace);de(b)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ve(b),oe,b.width,b.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ve(b),oe,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,oe,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function mt(R,b,X){let pe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(b.depthTexture);ce.__renderTarget=b;let ge=pe?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),pe?ve(b.depthTexture,0):fe(b.depthTexture,0);let be=ce.__webglTexture,J=Ve(b),oe=pe?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,_e=b.depthTexture.format===yr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===mr)de(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,oe,be,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,_e,oe,be,0);else if(b.depthTexture.format===yr)de(b)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,oe,be,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,_e,oe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(R){let b=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pe){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pe.removeEventListener("dispose",ce)};pe.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=pe}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let pe=0;pe<6;pe++)mt(b.__webglFramebuffer[pe],R,pe);else R.texture.mipmaps.length>0?mt(b.__webglFramebuffer[0],R,0):mt(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]===void 0)b.__webglDepthbuffer[pe]=r.createRenderbuffer(),bt(b.__webglDepthbuffer[pe],R,!1);else{let ce=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),bt(b.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,ge)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Tt(R,b,X){let pe=n.get(R);b!==void 0&&je(pe.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&et(R)}function Ct(R){let b=R.texture,X=n.get(R),pe=n.get(b);R.addEventListener("dispose",U),P(R);let ce=R.textures,ge=R.isWebGLCubeRenderTarget===!0,be=ce.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=b.version,o.memory.textures++),ge){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let oe=0;oe<b.mipmaps.length;oe++)X.__webglFramebuffer[J][oe]=r.createFramebuffer()}else X.__webglFramebuffer[J]=r.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)X.__webglFramebuffer[J]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(be)for(let J=0,oe=ce.length;J<oe;J++){let _e=n.get(ce[J]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&de(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<ce.length;J++){let oe=ce[J];X.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let _e=s.convert(oe.format,oe.colorSpace),N=s.convert(oe.type),se=E(oe.internalFormat,_e,N,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),ie=Ve(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,se,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,X.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),bt(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){t.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),Ge(r.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)je(X.__webglFramebuffer[J][oe],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,oe);else je(X.__webglFramebuffer[J],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(b)?y(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let J=0,oe=ce.length;J<oe;J++){let _e=ce[J],N=n.get(_e),se=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,N.__webglTexture),Ge(se,_e),je(X.__webglFramebuffer,R,_e,r.COLOR_ATTACHMENT0+J,se,0),T(_e)&&y(se)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,pe.__webglTexture),Ge(J,b),b.mipmaps.length>0)for(let oe=0;oe<b.mipmaps.length;oe++)je(X.__webglFramebuffer[oe],R,b,r.COLOR_ATTACHMENT0,J,oe);else je(X.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,J,0);T(b)?y(J):b.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&et(R)}function V(R){let b=R.textures;for(let X=0,pe=b.length;X<pe;X++){let ce=b[X];if(T(ce)&&ce.mipmapsAutoUpdate===!0){let ge=M(R),be=n.get(ce).__webglTexture;t.bindTexture(ge,be),y(ge),t.unbindTexture()}}}let ht=[];function ut(R){if(R.samples>0){if(de(R)===!1){let b=R.textures,X=R.width,pe=R.height,ce=r.COLOR_BUFFER_BIT,ge=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=n.get(R),J=b.length>1;if(J)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let N=n.get(b[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,X,pe,0,0,X,pe,ce,r.NEAREST),l===!0&&(ht.length=0,ht.push(r.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ht.push(ge),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let N=n.get(b[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,N,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ve(R){return Math.min(i.maxSamples,R.samples)}function de(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function rt(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Le(R,b){let X=R.colorSpace,pe=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ra&&X!==Sr&&(pt.getTransfer(X)===Et?(pe!==Hi||ce!==gi)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",X)),b}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=I,this.getTextureUnits=re,this.setTextureUnits=Ae,this.setTexture2D=fe,this.setTexture2DArray=we,this.setTexture3D=Ee,this.setTextureCube=ve,this.rebindTextures=Tt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=je,this.useMultisampledRTT=de,this.dispose=Y}function Ab(r,e){function t(n,i=Sr){let s,o=pt.getTransfer(i);if(n===gi)return r.UNSIGNED_BYTE;if(n===Lc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return r.BYTE;if(n===df)return r.SHORT;if(n===yo)return r.UNSIGNED_SHORT;if(n===Ic)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===Vi)return r.FLOAT;if(n===Gi)return r.HALF_FLOAT;if(n===gf)return r.ALPHA;if(n===_f)return r.RGB;if(n===Hi)return r.RGBA;if(n===mr)return r.DEPTH_COMPONENT;if(n===yr)return r.DEPTH_STENCIL;if(n===xf)return r.RED;if(n===Nc)return r.RED_INTEGER;if(n===Kr)return r.RG;if(n===Fc)return r.RG_INTEGER;if(n===Oc)return r.RGBA_INTEGER;if(n===Ma||n===ba||n===Ta||n===wa)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Bc||n===kc||n===zc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===Ea||n===qc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vc||n===Gc)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return s.COMPRESSED_R11_EAC;if(n===Xc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return s.COMPRESSED_RG11_EAC;if(n===qc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===Qc||n===jc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===su)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===au||n===lu||n===cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===au)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===hu||n===Aa||n===fu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}function Ib(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Ef(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,T,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),d(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),h(m,_),_.isMeshPhysicalMaterial&&f(m,_,y)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,T):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===qn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===qn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),T=v.envMap,y=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(p0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,T){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=T*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lb(r,e,t,n){let i={},s={};function o(v,T){let y=T.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,T){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let M=T.program;n.updateUBOMapping(v,M);let E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let T=r.createBuffer(),y=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=i[v.id],y=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let E=0,x=y.length;E<x;E++){let S=y[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],E,P,M);else u(S,E,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,T,y,M){if(h(v,T,y,M)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],F=g(C,!0);d(C,v.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function d(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function h(v,T,y,M){let E=v.value,x=T+"_"+y;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);let S=M[x],P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,M,x)}function f(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let M=T[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let T=v.uniforms,y=0,M=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let C=0,F=P.length;C<F;C++){let U=P[C],q=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(T[x])||Array.isArray(U.value),Y=y;for(let G=0,le=q.length;G<le;G++){let j=q[G],I=g(j,D),re=y%M,Ae=re%I.boundary,Be=re+Ae;y+=Ae,Be!==0&&M-Be<I.storage&&(y+=M-Be),G===0&&(Y=y),y+=I.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((y-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let E=y%M;return E>0&&(y+=M-E),v.__size=y,v.__cache={},this}function g(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let T=v.target;T.removeEventListener("dispose",m),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function _(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:_}}function Nb(){return ji===null&&(ji=new oc(Db,16,16,Kr,Gi),ji.name="DFG_LUT",ji.minFilter=_n,ji.magFilter=_n,ji.wrapS=Ki,ji.wrapT=Ki,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Jx,Qx,jx,ev,tv,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,fv,dv,pv,mv,gv,_v,xv,vv,yv,Sv,Mv,bv,Tv,wv,Ev,Av,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Fv,Ov,Uv,Bv,kv,zv,Vv,Gv,Hv,Wv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,jv,ey,ty,ny,iy,ry,sy,oy,ay,ly,cy,uy,hy,fy,dy,py,my,gy,_y,xy,vy,yy,Sy,My,by,Ty,wy,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Oy,Uy,By,ky,zy,Vy,Gy,Hy,Wy,Xy,qy,Yy,$y,Ky,Zy,Jy,Qy,jy,eS,tS,nS,iS,rS,sS,oS,aS,lS,cS,uS,hS,fS,dS,pS,mS,gS,_S,xS,vS,yS,SS,MS,bS,TS,wS,ES,AS,CS,RS,st,Pe,er,du,PS,s0,Ia,Um,OS,US,o0,a0,BS,kS,zS,mu,JS,l0,c0,u0,h0,f0,d0,Vm,Gm,Hm,Wm,Xm,Df,Nf,Ff,If,So,zM,VM,$m,XM,pu,JM,jM,tb,ib,sb,lb,Uf,Bf,gb,yb,Sb,Mb,bb,i0,Ra,Lf,Cb,Rb,kf,zf,Pb,p0,Db,ji,gu,Da=Hn(()=>{Pf();Pf();Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uv=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,$v=`uniform sampler2D dfgLUT;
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
}`,Kv=`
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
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
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform float backgroundBlurriness;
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`#include <common>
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
}`,iS=`#if DEPTH_PACKING == 3200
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
}`,rS=`#define DISTANCE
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
}`,sS=`#define DISTANCE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`uniform float scale;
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
}`,cS=`uniform vec3 diffuse;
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
}`,uS=`#include <common>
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
}`,hS=`uniform vec3 diffuse;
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
}`,fS=`#define LAMBERT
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
}`,dS=`#define LAMBERT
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
}`,pS=`#define MATCAP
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
}`,mS=`#define MATCAP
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
}`,gS=`#define NORMAL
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
}`,_S=`#define NORMAL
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
}`,xS=`#define PHONG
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
}`,vS=`#define PHONG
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
}`,yS=`#define STANDARD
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
}`,SS=`#define STANDARD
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
}`,MS=`#define TOON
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
}`,bS=`#define TOON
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
}`,TS=`uniform float size;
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
}`,wS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,AS=`uniform vec3 color;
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
}`,CS=`uniform float rotation;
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
}`,RS=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Jx,alphahash_pars_fragment:Qx,alphamap_fragment:jx,alphamap_pars_fragment:ev,alphatest_fragment:tv,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:rv,batching_pars_vertex:sv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:uv,bumpmap_pars_fragment:hv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:_v,color_pars_vertex:xv,color_vertex:vv,common:yv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:Mv,displacementmap_vertex:bv,emissivemap_fragment:Tv,emissivemap_pars_fragment:wv,colorspace_fragment:Ev,colorspace_pars_fragment:Av,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Gv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Nv,fog_fragment:Fv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Uv,lightmap_pars_fragment:Bv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:zv,lights_pars_begin:Vv,lights_toon_fragment:Hv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:$v,lights_fragment_begin:Kv,lights_fragment_maps:Zv,lights_fragment_end:Jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:ry,map_particle_fragment:sy,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:uy,morphnormal_vertex:hy,morphtarget_pars_vertex:fy,morphtarget_vertex:dy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:_y,normal_vertex:xy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Ty,packing:wy,premultiplied_alpha_fragment:Ey,project_vertex:Ay,dithering_fragment:Cy,dithering_pars_fragment:Ry,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Iy,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Dy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Fy,skinbase_vertex:Oy,skinning_pars_vertex:Uy,skinning_vertex:By,skinnormal_vertex:ky,specularmap_fragment:zy,specularmap_pars_fragment:Vy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Hy,transmission_fragment:Wy,transmission_pars_fragment:Xy,uv_pars_fragment:qy,uv_pars_vertex:Yy,uv_vertex:$y,worldpos_vertex:Ky,background_vert:Zy,background_frag:Jy,backgroundCube_vert:Qy,backgroundCube_frag:jy,cube_vert:eS,cube_frag:tS,depth_vert:nS,depth_frag:iS,distance_vert:rS,distance_frag:sS,equirect_vert:oS,equirect_frag:aS,linedashed_vert:lS,linedashed_frag:cS,meshbasic_vert:uS,meshbasic_frag:hS,meshlambert_vert:fS,meshlambert_frag:dS,meshmatcap_vert:pS,meshmatcap_frag:mS,meshnormal_vert:gS,meshnormal_frag:_S,meshphong_vert:xS,meshphong_frag:vS,meshphysical_vert:yS,meshphysical_frag:SS,meshtoon_vert:MS,meshtoon_frag:bS,points_vert:TS,points_frag:wS,shadow_vert:ES,shadow_frag:AS,sprite_vert:CS,sprite_frag:RS},Pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},er={basic:{uniforms:Ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Ln([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Ln([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Ln([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Ln([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Ln([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Ln([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Ln([Pe.common,Pe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Ln([Pe.lights,Pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};er.physical={uniforms:Ln([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};du={r:0,b:0,g:0},PS=new Vt,s0=new Ze;s0.set(-1,0,0,0,1,0,0,0,1);Ia=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new pa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mo(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ms});s.uniforms.tEquirect.value=t;let o=new ni(i,s),a=t.minFilter;return t.minFilter===vr&&(t.minFilter=_n),new go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Um=256,OS=3,US=20,o0=256,a0=16,BS=3,kS=new Q,zS=new qe,mu=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new go(1,10,null),this._boxMesh=new ni(new mo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=kS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(zS));let m=new go(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Um,Lm(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===vo?this._setSize(e.image.length===0?Um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bm(e,!1,!1),n=Math.log2(e)-OS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=km()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VS(),this._integrationMaterial=GS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/a0);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-BS)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=HS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};JS={[rf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[cf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[lf]:"CUSTOM_TONE_MAPPING"};l0=new Xn,c0=new xr(1,1),u0=new ga(1),h0=new la,f0=new rc,d0=new pa,Vm=[],Gm=[],Hm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);Df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BM(t.type)}},Ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},If=/(\w+)(\])?(\[|\.)?/g;So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kM(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};zM=37297,VM=0;$m=new Ze;XM={[rf]:"Linear",[sf]:"Reinhard",[of]:"Cineon",[af]:"ACESFilmic",[cf]:"AgX",[uf]:"Neutral",[lf]:"Custom"};pu=new Q;JM=/^[ \t]*#include +<([\w\d./]+)>/gm;jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;tb={[ya]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};ib={[vo]:"ENVMAP_MODE_REFRACTION"};sb={[nf]:"ENVMAP_BLENDING_MULTIPLY",[gm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};lb=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bf(e),t.set(e,n)),n}},Bf=class{constructor(e){this.id=lb++,this.code=e,this.usedTimes=0}};gb=0;yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
}`,Mb=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],bb=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],i0=new Vt,Ra=new Q,Lf=new Q;Cb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rb=`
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

}`,kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sn({vertexShader:Cb,fragmentShader:Rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ni(new Wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Zi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new kf,_={},v=t.getContextAttributes(),T=null,y=null,M=[],E=[],x=new _t,S=null,P=null,C=new Wn;C.viewport=new Xt;let F=new Wn;F.viewport=new Xt;let U=[C,F],q=new Ac,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let fe=M[ne];return fe===void 0&&(fe=new fo,M[ne]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ne){let fe=M[ne];return fe===void 0&&(fe=new fo,M[ne]=fe),fe.getGripSpace()},this.getHand=function(ne){let fe=M[ne];return fe===void 0&&(fe=new fo,M[ne]=fe),fe.getHandSpace()};function $(ne){let fe=E.indexOf(ne.inputSource);if(fe===-1)return;let we=M[fe];we!==void 0&&(we.update(ne.inputSource,ne.frame,c||o),we.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",le);for(let ne=0;ne<M.length;ne++){let fe=E[ne];fe!==null&&(E[ne]=null,M[ne].disconnect(fe))}D=null,Y=null,m.reset();for(let ne in _)delete _[ne];if(e.setRenderTarget(T),f=null,h=null,d=null,i=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let ne=P.camera;ne.fov=P.fov,ne.zoom=P.zoom,ne.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ee=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?yr:mr,Ee=v.stencil?ws:zi);let De={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(De),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new pi(h.textureWidth,h.textureHeight,{format:Hi,type:gi,depthTexture:new xr(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pi(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(ne){for(let fe=0;fe<ne.removed.length;fe++){let we=ne.removed[fe],Ee=E.indexOf(we);Ee>=0&&(E[Ee]=null,M[Ee].disconnect(we))}for(let fe=0;fe<ne.added.length;fe++){let we=ne.added[fe],Ee=E.indexOf(we);if(Ee===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(we),Ee=De;break}else if(E[De]===null){E[De]=we,Ee=De;break}if(Ee===-1)break}let ve=M[Ee];ve&&ve.connect(we)}}function j(ne,fe){fe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(fe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let fe=ne.near,we=ne.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),q.near=F.near=C.near=fe,q.far=F.far=C.far=we,(D!==q.near||Y!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,Y=q.far),q.layers.mask=ne.layers.mask|6,C.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Ee=ne.parent,ve=q.cameras;j(q,Ee);for(let De=0;De<ve.length;De++)j(ve[De],Ee);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&ne.isPerspectiveCamera&&(P={camera:ne,fov:ne.fov,zoom:ne.zoom}),I(ne,q,Ee)};function I(ne,fe,we){we===null?ne.matrix.copy(fe.matrixWorld):(ne.matrix.copy(we.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(fe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(fe.projectionMatrix),ne.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=tc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(ne){return _[ne]};let re=null;function Ae(ne,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ee=!1;we.length!==q.cameras.length&&(q.cameras.length=0,Ee=!0);for(let Ce=0;Ce<we.length;Ce++){let Ge=we[Ce],Ne=null;if(f!==null)Ne=f.getViewport(Ge);else{let ct=d.getViewSubImage(h,Ge);Ne=ct.viewport,Ce===0&&(e.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(y))}let ke=U[Ce];ke===void 0&&(ke=new Wn,ke.layers.enable(Ce),ke.viewport=new Xt,U[Ce]=ke),ke.matrix.fromArray(Ge.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ge.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ce===0&&(q.matrix.copy(ke.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ee===!0&&q.cameras.push(ke)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Ce=d.getDepthInformation(we[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,i.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<we.length;Ce++){let Ge=we[Ce].camera;if(Ge){let Ne=_[Ge];Ne||(Ne=new _a,_[Ge]=Ne);let ke=d.getCameraImage(Ge);Ne.sourceTexture=ke}}}}for(let we=0;we<M.length;we++){let Ee=E[we],ve=M[we];Ee!==null&&ve!==void 0&&ve.update(Ee,fe,c||o)}re&&re(ne,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Be=new r0;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(ne){re=ne},this.dispose=function(){}}},Pb=new Vt,p0=new Ze;p0.set(-1,0,0,0,1,0,0,0,1);Db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;gu=class{constructor(e={}){let{canvas:t=Cm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Oc,Fc,Nc]),_=new Set([gi,zi,yo,ws,Lc,Dc]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,E=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,U=null,q=null,D=null,Y=null;this._outputColorSpace=fi;let $=0,G=0,le=null,j=-1,I=null,re=new Xt,Ae=new Xt,Be=null,ne=new qe(0),fe=0,we=t.width,Ee=t.height,ve=1,De=null,ft=null,Ce=new Xt(0,0,we,Ee),Ge=new Xt(0,0,we,Ee),Ne=!1,ke=new Ss,ct=new ac,tt=!1,ee=!1,je=new Vt,bt=new Q,mt=new Xt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Ct(){return le===null?ve:1}let V=n;function ht(w,B){return t.getContext(w,B)}let ut,Ve,de,rt,Le,ze,R,b,X,pe,ce,ge,be,J,oe,_e,N,se,ie,ye,me,Se,z;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",O,!1),V===null){let B="webgl2";if(V=ht(B,w),V===null)throw ht(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}L()}catch(w){throw t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",O,!1),$e("WebGLRenderer: "+w.message),w}function L(){ut=new XS(V),ut.init(),me=new Ab(V,ut),Ve=new NS(V,ut,e,me),de=new wb(V,ut),Ve.reversedDepthBuffer&&h&&de.buffers.depth.setReversed(!0),q=V.createFramebuffer(),D=V.createFramebuffer(),Y=V.createFramebuffer(),rt=new $S(V),Le=new hb,ze=new Eb(V,ut,de,Le,Ve,me,rt),R=new WS(C),b=new Zx(V),Se=new LS(V,b),X=new qS(V,b,rt,Se),pe=new ZS(V,X,b,Se,rt),se=new KS(V,Ve,ze),oe=new FS(Le),ce=new ub(C,R,ut,Ve,Se,oe),ge=new Ib(C,Le),be=new db,J=new vb(ut),N=new IS(C,R,de,pe,p,l),_e=new Tb(C,pe,Ve),z=new Lb(V,rt,Ve,de),ie=new DS(V,ut,rt),ye=new YS(V,ut,rt),rt.programs=ce.programs,C.capabilities=Ve,C.extensions=ut,C.properties=Le,C.renderLists=be,C.shadowMap=_e,C.state=de,C.info=rt}g!==gi&&(P=new QS(g,t.width,t.height,a,i,s));let Z=new zf(C,V);this.xr=Z,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w!==void 0&&(ve=w,this.setSize(we,Ee,!1))},this.getSize=function(w){return w.set(we,Ee)},this.setSize=function(w,B,te=!0){if(Z.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Ee=B,t.width=Math.floor(w*ve),t.height=Math.floor(B*ve),te===!0&&(t.style.width=w+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(we*ve,Ee*ve).floor()},this.setDrawingBufferSize=function(w,B,te){we=w,Ee=B,ve=te,t.width=Math.floor(w*te),t.height=Math.floor(B*te),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(g===gi){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(re)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,B,te,W){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,B,te,W),de.viewport(re.copy(Ce).multiplyScalar(Ct()).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,B,te,W){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,B,te,W),de.scissor(Ae.copy(Ge).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){de.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){De=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,te=!0){let W=0;if(w){let A=!1;if(le!==null){let k=le.texture.format;A=m.has(k)}if(A){let k=le.texture.type,H=_.has(k),ae=N.getClearColor(),ue=N.getClearAlpha(),Te=ae.r,He=ae.g,nt=ae.b;H?(v[0]=Te,v[1]=He,v[2]=nt,v[3]=ue,V.clearBufferuiv(V.COLOR,0,v)):(T[0]=Te,T[1]=He,T[2]=nt,T[3]=ue,V.clearBufferiv(V.COLOR,0,T))}else W|=V.COLOR_BUFFER_BIT}B&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",O,!1),N.dispose(),be.dispose(),J.dispose(),ze.dispose(),Le.dispose(),R.dispose(),pe.dispose(),X.dispose(),Se.dispose(),z.dispose(),ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ke),Z.removeEventListener("sessionend",Me),wt.stop()};function K(w){w.preventDefault(),Tf("WebGLRenderer: Context Lost."),F=!0}function he(){Tf("WebGLRenderer: Context Restored."),F=!1;let w=rt.autoReset,B=_e.enabled,te=_e.autoUpdate,W=_e.needsUpdate,A=_e.type;L(),rt.autoReset=w,_e.enabled=B,_e.autoUpdate=te,_e.needsUpdate=W,_e.type=A}function O(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xe(w){let B=w.target;B.removeEventListener("dispose",xe),Re(B)}function Re(w){Ie(w),Le.remove(w)}function Ie(w){let B=Le.get(w).programs;B!==void 0&&(B.forEach(function(te){ce.releaseProgram(te)}),w.isShaderMaterial&&ce.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,te,W,A,k){B===null&&(B=et);let H=A.isMesh&&A.matrixWorld.determinantAffine()<0,ae=ti(w,B,te,W,A);de.setMaterial(W,H);let ue=te.index,Te=1;if(W.wireframe===!0){if(ue=X.getWireframeAttribute(te),ue===void 0)return;Te=2}let He=te.drawRange,nt=te.attributes.position,Oe=He.start*Te,dt=(He.start+He.count)*Te;k!==null&&(Oe=Math.max(Oe,k.start*Te),dt=Math.min(dt,(k.start+k.count)*Te)),ue!==null?(Oe=Math.max(Oe,0),dt=Math.min(dt,ue.count)):nt!=null&&(Oe=Math.max(Oe,0),dt=Math.min(dt,nt.count));let tn=dt-Oe;if(tn<0||tn===1/0)return;Se.setup(A,W,ae,te,ue);let Ot,Dt=ie;if(ue!==null&&(Ot=b.get(ue),Dt=ye,Dt.setIndex(Ot)),A.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*Ct()),Dt.setMode(V.LINES)):Dt.setMode(V.TRIANGLES);else if(A.isLine){let An=W.linewidth;An===void 0&&(An=1),de.setLineWidth(An*Ct()),A.isLineSegments?Dt.setMode(V.LINES):A.isLineLoop?Dt.setMode(V.LINE_LOOP):Dt.setMode(V.LINE_STRIP)}else A.isPoints?Dt.setMode(V.POINTS):A.isSprite&&Dt.setMode(V.TRIANGLES);if(A.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Dt.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let An=A._multiDrawStarts,Ue=A._multiDrawCounts,Gn=A._multiDrawCount,Mt=ue?b.get(ue).bytesPerElement:1,ps=Le.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)ps.setValue(V,"_gl_DrawID",Cn),Dt.render(An[Cn]/Mt,Ue[Cn])}else if(A.isInstancedMesh)Dt.renderInstances(Oe,tn,A.count);else if(te.isInstancedBufferGeometry){let An=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ue=Math.min(te.instanceCount,An);Dt.renderInstances(Oe,tn,Ue)}else Dt.render(Oe,tn)};function Pt(w,B,te,W){U!==null&&w.isNodeMaterial&&U.setObject(W,w),tt===!0&&oe.setState(w,te,!1),w.transparent===!0&&w.side===Ji&&w.forceSinglePass===!1?(w.side=qn,w.needsUpdate=!0,En(w,B,W),w.side=$r,w.needsUpdate=!0,En(w,B,W),w.side=Ji):En(w,B,W)}this.compile=function(w,B,te=null){te===null&&(te=w),U!==null&&U.renderStart(w,B,te),E=J.get(te),E.init(B),S.push(E),te.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),w!==te&&w.traverseVisible(function(A){A.isLight&&A.layers.test(B.layers)&&(E.pushLight(A),A.castShadow&&E.pushShadow(A))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ee=this.localClippingEnabled,tt=oe.init(this.clippingPlanes,ee),tt===!0&&oe.setGlobalState(this.clippingPlanes,B),U!==null&&_e.render(E.state.shadowsArray,te,B);let W=new Set;return w.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let k=A.material;if(k)if(Array.isArray(k))for(let H=0;H<k.length;H++){let ae=k[H];Pt(ae,te,B,A),W.add(ae)}else Pt(k,te,B,A),W.add(k)}),E=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(w,B,te=null){let W=this.compile(w,B,te);return new Promise(A=>{function k(){if(W.forEach(function(H){let ue=Le.get(H).currentProgram;(ue===void 0||ue.isReady())&&W.delete(H)}),W.size===0){A(w);return}setTimeout(k,10)}ut.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let Xe=null;function Qe(w){Xe&&Xe(w)}function Ke(){wt.stop()}function Me(){wt.start()}let wt=new r0;wt.setAnimationLoop(Qe),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(w){Xe=w,Z.setAnimationLoop(w),w===null?wt.stop():wt.start()},Z.addEventListener("sessionstart",Ke),Z.addEventListener("sessionend",Me),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(w,B);let te=Z.enabled===!0&&Z.isPresenting===!0,W=P!==null&&(le===null||te)&&P.begin(C,le);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,B,le),E=J.get(w,S.length),E.init(B),E.state.textureUnits=ze.getTextureUnits(),S.push(E),je.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ct.setFromArrayCamera(B):ke.setFromProjectionMatrix(je,Ei,B.reversedDepth),ee=this.localClippingEnabled,tt=oe.init(this.clippingPlanes,ee),M=be.get(w,x.length),M.init(),x.push(M),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let H=C.xr.getDepthSensingMesh();H!==null&&vt(H,B,-1/0,C.sortObjects)}vt(w,B,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(De,ft),Tt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Tt&&N.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),tt===!0&&oe.beginShadows();let A=E.state.shadowsArray;if(_e.render(A,w,B),tt===!0&&oe.endShadows(),(W&&P.hasRenderPass())===!1){let H=M.opaque,ae=M.transmissive;if(E.setupLights(),B.isArrayCamera){let ue=B.cameras;if(ae.length>0)for(let Te=0,He=ue.length;Te<He;Te++){let nt=ue[Te];en(H,ae,w,nt)}Tt&&N.render(w);for(let Te=0,He=ue.length;Te<He;Te++){let nt=ue[Te];Lt(M,w,nt,nt.viewport)}}else ae.length>0&&en(H,ae,w,B),Tt&&N.render(w),Lt(M,w,B)}le!==null&&G===0&&(ze.updateMultisampleRenderTarget(le),ze.updateRenderTargetMipmap(le)),W&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,B),Se.resetDefaultState(),j=-1,I=null,S.pop(),S.length>0?(E=S[S.length-1],ze.setTextureUnits(E.state.textureUnits),tt===!0&&oe.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function vt(w,B,te,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let H=B.isArrayCamera?ct:ke;if(!w.frustumCulled||w.intersectsFrustum(H)){W&&mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(je);let ae=pe.update(w),ue=w.material;ue.visible&&M.push(w,ae,ue,te,mt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let H=B.isArrayCamera?ct:ke;if(!w.frustumCulled||w.intersectsFrustum(H)){let ae=pe.update(w),ue=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),mt.copy(w.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),mt.copy(ae.boundingSphere.center)),mt.applyMatrix4(w.matrixWorld).applyMatrix4(je)),Array.isArray(ue)){let Te=ae.groups;for(let He=0,nt=Te.length;He<nt;He++){let Oe=Te[He],dt=ue[Oe.materialIndex];dt&&dt.visible&&M.push(w,ae,dt,te,mt.z,Oe,B)}}else ue.visible&&M.push(w,ae,ue,te,mt.z,null,B)}}}let k=w.children;for(let H=0,ae=k.length;H<ae;H++)vt(k[H],B,te,W)}function Lt(w,B,te,W){let{opaque:A,transmissive:k,transparent:H}=w;E.setupLightsView(te),tt===!0&&oe.setGlobalState(C.clippingPlanes,te),W&&de.viewport(re.copy(W)),A.length>0&&Ft(A,B,te),k.length>0&&Ft(k,B,te),H.length>0&&Ft(H,B,te),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function en(w,B,te,W){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Oe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new pi(1,1,{generateMipmaps:!0,type:Oe?Gi:gi,minFilter:vr,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let k=E.state.transmissionRenderTarget[W.id],H=W.viewport||re;k.setSize(H.z*C.transmissionResolutionScale,H.w*C.transmissionResolutionScale);let ae=C.getRenderTarget(),ue=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(ne),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&N.render(te);let He=C.toneMapping;C.toneMapping=Qi;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),tt===!0&&oe.setGlobalState(C.clippingPlanes,W),Ft(w,te,W),ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let dt=0,tn=B.length;dt<tn;dt++){let Ot=B[dt],{object:Dt,geometry:An,material:Ue,group:Gn}=Ot;if(Ue.side===Ji&&Dt.layers.test(W.layers)){let Mt=Ue.side;Ue.side=qn,Ue.needsUpdate=!0,Bt(Dt,te,W,An,Ue,Gn),Ue.side=Mt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k))}C.setRenderTarget(ae,ue,Te),C.setClearColor(ne,fe),nt!==void 0&&(W.viewport=nt),C.toneMapping=He}function Ft(w,B,te){let W=B.isScene===!0?B.overrideMaterial:null;for(let A=0,k=w.length;A<k;A++){let H=w[A],{object:ae,geometry:ue,group:Te}=H,He=H.material;He.allowOverride===!0&&W!==null&&(He=W),ae.layers.test(te.layers)&&Bt(ae,B,te,ue,He,Te)}}function Bt(w,B,te,W,A,k){U!==null&&A.isNodeMaterial&&U.setObject(w,A),w.onBeforeRender(C,B,te,W,A,k),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),A.onBeforeRender(C,B,te,W,w,k),A.transparent===!0&&A.side===Ji&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,C.renderBufferDirect(te,B,W,A,w,k),A.side=$r,A.needsUpdate=!0,C.renderBufferDirect(te,B,W,A,w,k),A.side=Ji):C.renderBufferDirect(te,B,W,A,w,k),w.onAfterRender(C,B,te,W,A,k)}function kt(w){let B=0;for(let te of w)te.texture!==null&&B++;return B}function En(w,B,te){B.isScene!==!0&&(B=et);let W=Le.get(w),A=E.state.lights,k=E.state.shadowsArray,H=A.state.version,ae=ce.getParameters(w,A.state,k,B,te,E.state.lightProbeGridArray),ue=ce.getProgramCacheKey(ae),Te=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,He),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Te===void 0&&(w.addEventListener("dispose",xe),Te=new Map,W.programs=Te,W.programVariants=new Map);let nt=Te.get(ue);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===H)return zt(w,ae),nt}else ae.uniforms=ce.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,te,ae),w.onBeforeCompile(ae,C),nt=ce.acquireProgram(ae,ue),Te.set(ue,nt),W.uniforms=ae.uniforms;let Oe=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=oe.uniform),zt(w,ae),W.needsLights=Dr(w),W.lightsStateVersion=H,W.needsLights&&(Oe.ambientLightColor.value=A.state.ambient,Oe.lightProbe.value=A.state.probe,Oe.sunLights.value=A.state.sun,Oe.sunLightShadows.value=A.state.sunShadow,Oe.directionalLights.value=A.state.directional,Oe.directionalLightShadows.value=A.state.directionalShadow,Oe.spotLights.value=A.state.spot,Oe.spotLightShadows.value=A.state.spotShadow,Oe.rectAreaLights.value=A.state.rectArea,Oe.ltc_1.value=A.state.rectAreaLTC1,Oe.ltc_2.value=A.state.rectAreaLTC2,Oe.pointLights.value=A.state.point,Oe.pointLightShadows.value=A.state.pointShadow,Oe.hemisphereLights.value=A.state.hemi,Oe.sunShadowMatrix.value=A.state.sunShadowMatrix,Oe.sunShadowCascade.value=A.state.sunShadowCascade,Oe.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Oe.spotLightMatrix.value=A.state.spotLightMatrix,Oe.spotLightMap.value=A.state.spotLightMap,Oe.pointShadowMatrix.value=A.state.pointShadowMatrix),W.numLightProbeGrids=kt(E.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function ar(w,B,te,W,A){let k=Le.get(w),H=k.currentProgram.id+","+W+","+A,ae=k.programVariants.get(H);return ae===void 0?(ae=En(w,B,te),k.programVariants.set(H,ae)):(k.currentProgram=ae,k.uniformsList=null,k.outputColorSpace=W,k.toneMapping=A),ae}function Qt(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=So.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function zt(w,B){let te=Le.get(w);te.outputColorSpace=B.outputColorSpace,te.batching=B.batching,te.batchingColor=B.batchingColor,te.instancing=B.instancing,te.instancingColor=B.instancingColor,te.instancingMorph=B.instancingMorph,te.skinning=B.skinning,te.morphTargets=B.morphTargets,te.morphNormals=B.morphNormals,te.morphColors=B.morphColors,te.morphTargetsCount=B.morphTargetsCount,te.numClippingPlanes=B.numClippingPlanes,te.numIntersection=B.numClipIntersection,te.vertexAlphas=B.vertexAlphas,te.vertexTangents=B.vertexTangents,te.toneMapping=B.toneMapping}function ti(w,B,te,W,A){B.isScene!==!0&&(B=et),ze.resetTextureUnits();let k=B.fog,H=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,ae=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:pt.workingColorSpace,ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Te=R.get(W.envMap||H,ue),He=W.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,nt=!!te.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!te.morphAttributes.position,dt=!!te.morphAttributes.normal,tn=!!te.morphAttributes.color,Ot=Qi;W.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ot=C.toneMapping);let Dt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,An=Dt!==void 0?Dt.length:0,Ue=Le.get(W),Gn=E.state.lights;if(tt===!0&&(ee===!0||w!==I)){let Ht=w===I&&W.id===j;oe.setState(W,w,Ht)}let Mt=!1,ps=!1;W.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Gn.state.version||A.isBatchedMesh&&Ue.batching===!1||!A.isBatchedMesh&&Ue.batching===!0||A.isBatchedMesh&&Ue.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Ue.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Ue.instancing===!1||!A.isInstancedMesh&&Ue.instancing===!0||A.isSkinnedMesh&&Ue.skinning===!1||!A.isSkinnedMesh&&Ue.skinning===!0||A.isInstancedMesh&&Ue.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Ue.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Ue.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Ue.instancingMorph===!1&&A.morphTexture!==null||Ue.envMap!==Te||W.fog===!0&&Ue.fog!==k||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==He||Ue.vertexTangents!==nt||Ue.morphTargets!==Oe||Ue.morphNormals!==dt||Ue.morphColors!==tn||Ue.morphTargetsCount!==An||Ue.numLightProbeGrids!==kt(E.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==ae||Ue.toneMapping!==Ot)&&(ps=!0):(Mt=!0,Ue.__version=W.version);let Cn=Ue.currentProgram;(Mt===!0||ps===!0)&&(Cn=ps===!0?ar(W,B,A,ae,Ot):En(W,B,A),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Cn,Ue));let xl=!1,Nr=!1,ms=!1,yt=Cn.getUniforms(),Sn=Ue.uniforms;if(de.useProgram(Cn.program)&&(xl=!0,Nr=!0,ms=!0),W.id!==j&&(j=W.id,Nr=!0),xl||I!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(V,"projectionMatrix",w.projectionMatrix),yt.setValue(V,"viewMatrix",w.matrixWorldInverse);let pn=yt.map.cameraPosition;pn!==void 0&&pn.setValue(V,bt.setFromMatrixPosition(w.matrixWorld)),Ve.logarithmicDepthBuffer&&yt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),I!==w&&(I=w,Nr=!0,ms=!0)}if(Ue.needsLights&&(Gn.state.sunShadowMap.length>0&&yt.setValue(V,"sunShadowMap",Gn.state.sunShadowMap,ze),Gn.state.directionalShadowMap.length>0&&yt.setValue(V,"directionalShadowMap",Gn.state.directionalShadowMap,ze),Gn.state.spotShadowMap.length>0&&yt.setValue(V,"spotShadowMap",Gn.state.spotShadowMap,ze),Gn.state.pointShadowMap.length>0&&yt.setValue(V,"pointShadowMap",Gn.state.pointShadowMap,ze)),A.isSkinnedMesh){yt.setOptional(V,A,"bindMatrix"),yt.setOptional(V,A,"bindMatrixInverse");let Ht=A.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(V,"boneTexture",Ht.boneTexture,ze))}A.isBatchedMesh&&(yt.setOptional(V,A,"batchingTexture"),yt.setValue(V,"batchingTexture",A._matricesTexture,ze),yt.setOptional(V,A,"batchingIdTexture"),yt.setValue(V,"batchingIdTexture",A._indirectTexture,ze),yt.setOptional(V,A,"batchingColorTexture"),A._colorsTexture!==null&&yt.setValue(V,"batchingColorTexture",A._colorsTexture,ze));let Fi=te.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&se.update(A,te,Cn),(Nr||Ue.receiveShadow!==A.receiveShadow)&&(Ue.receiveShadow=A.receiveShadow,yt.setValue(V,"receiveShadow",A.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Nb()),Nr){if(yt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&Lr(Sn,ms),k&&W.fog===!0&&ge.refreshFogUniforms(Sn,k),ge.refreshMaterialUniforms(Sn,W,ve,Ee,E.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ht=y,pn=0;for(let lr of E.state.lightProbeGridArray)lr.texture!==null&&(Ht.textures[pn]=lr.texture,Ht.min[pn]=lr.boundingBox.min,Ht.max[pn]=lr.boundingBox.max,Ht.resolution[pn]=lr.resolution,pn++);for(let lr in Ht)Ht[lr].length=pn;Sn.probesSH.value=Ht.textures,Sn.probesMin.value=Ht.min,Sn.probesMax.value=Ht.max,Sn.probesResolution.value=Ht.resolution}So.upload(V,Qt(Ue),Sn,ze)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(So.upload(V,Qt(Ue),Sn,ze),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(V,"center",A.center),yt.setValue(V,"modelViewMatrix",A.modelViewMatrix),yt.setValue(V,"normalMatrix",A.normalMatrix),yt.setValue(V,"modelMatrix",A.matrixWorld),W.uniformsGroups!==void 0){let Ht=W.uniformsGroups;for(let pn=0,lr=Ht.length;pn<lr;pn++){let Sp=Ht[pn];z.update(Sp,Cn),z.bind(Sp,Cn)}}return Cn}function Lr(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Dr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(w,B,te){let W=Le.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=B,Le.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:te,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let te=Le.get(w);te.__webglFramebuffer=B,te.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,te=0){le=w,$=B,G=te;let W=null,A=!1,k=!1;if(w){let ae=Le.get(w);if(ae.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(V.FRAMEBUFFER,ae.__webglFramebuffer),re.copy(w.viewport),Ae.copy(w.scissor),Be=w.scissorTest,de.viewport(re),de.scissor(Ae),de.setScissorTest(Be),j=-1;return}else if(ae.__webglFramebuffer===void 0)ze.setupRenderTarget(w);else if(ae.__hasExternalTextures)ze.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(ae.__boundDepthTexture!==He){if(He!==null&&Le.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(w)}}let ue=w.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(k=!0);let Te=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Te[B])?W=Te[B][te]:W=Te[B],A=!0):w.samples>0&&ze.useMultisampledRTT(w)===!1?W=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Te)?W=Te[te]:W=Te,re.copy(w.viewport),Ae.copy(w.scissor),Be=w.scissorTest}else re.copy(Ce).multiplyScalar(ve).floor(),Ae.copy(Ge).multiplyScalar(ve).floor(),Be=Ne;if(te!==0&&(W=q),de.bindFramebuffer(V.FRAMEBUFFER,W)&&de.drawBuffers(w,W),de.viewport(re),de.scissor(Ae),de.setScissorTest(Be),A){let ae=Le.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,ae.__webglTexture,te)}else if(k){let ae=B;for(let ue=0;ue<w.textures.length;ue++){let Te=Le.get(w.textures[ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ue,Te.__webglTexture,te,ae)}}else if(w!==null&&te!==0){let ae=Le.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ae.__webglTexture,te)}j=-1};function Yi(w){let B=Le.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=Ve.textureFormatReadable(w.format),B.__typeReadable=Ve.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,te,W,A,k,H,ae=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&H!==void 0&&(ue=ue[H],Array.isArray(ue)&&(ue=ue[0])),ue){de.bindFramebuffer(V.FRAMEBUFFER,ue);try{let Te=w.textures[ae],He=Te.format,nt=Te.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ae);let Oe=Yi(Te);if(Oe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&te>=0&&te<=w.height-A&&V.readPixels(B,te,W,A,me.convert(He),me.convert(nt),k)}finally{let Te=le!==null?Le.get(le).__webglFramebuffer:null;de.bindFramebuffer(V.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,B,te,W,A,k,H,ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&H!==void 0&&(ue=ue[H],Array.isArray(ue)&&(ue=ue[0])),ue)if(B>=0&&B<=w.width-W&&te>=0&&te<=w.height-A){de.bindFramebuffer(V.FRAMEBUFFER,ue);let Te=w.textures[ae],He=Te.format,nt=Te.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ae);let Oe=Yi(Te);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,dt),V.bufferData(V.PIXEL_PACK_BUFFER,k.byteLength,V.STREAM_READ),V.readPixels(B,te,W,A,me.convert(He),me.convert(nt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let tn=le!==null?Le.get(le).__webglFramebuffer:null;de.bindFramebuffer(V.FRAMEBUFFER,tn);let Ot=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Pm(V,Ot,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,k),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(dt),V.deleteSync(Ot),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,te=0){let W=Math.pow(2,-te),A=Math.floor(w.image.width*W),k=Math.floor(w.image.height*W),H=B!==null?B.x:0,ae=B!==null?B.y:0;ze.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,H,ae,A,k),de.unbindTexture()},this.copyTextureToTexture=function(w,B,te=null,W=null,A=0,k=0){let H,ae,ue,Te,He,nt,Oe,dt,tn,Ot=w.isCompressedTexture?w.mipmaps[k]:w.image;if(te!==null)H=te.max.x-te.min.x,ae=te.max.y-te.min.y,ue=te.isBox3?te.max.z-te.min.z:1,Te=te.min.x,He=te.min.y,nt=te.isBox3?te.min.z:0;else{let yt=Math.pow(2,-A);H=Math.floor(Ot.width*yt),ae=Math.floor(Ot.height*yt),w.isDataArrayTexture?ue=Ot.depth:w.isData3DTexture?ue=Math.floor(Ot.depth*yt):ue=1,Te=0,He=0,nt=0}W!==null?(Oe=W.x,dt=W.y,tn=W.z):(Oe=0,dt=0,tn=0);let Dt=me.convert(B.format),An=me.convert(B.type),Ue;B.isData3DTexture?(ze.setTexture3D(B,0),Ue=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Ue=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Ue=V.TEXTURE_2D),de.activeTexture(V.TEXTURE0),de.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),de.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),de.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=de.getParameter(V.UNPACK_ROW_LENGTH),Mt=de.getParameter(V.UNPACK_IMAGE_HEIGHT),ps=de.getParameter(V.UNPACK_SKIP_PIXELS),Cn=de.getParameter(V.UNPACK_SKIP_ROWS),xl=de.getParameter(V.UNPACK_SKIP_IMAGES);de.pixelStorei(V.UNPACK_ROW_LENGTH,Ot.width),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot.height),de.pixelStorei(V.UNPACK_SKIP_PIXELS,Te),de.pixelStorei(V.UNPACK_SKIP_ROWS,He),de.pixelStorei(V.UNPACK_SKIP_IMAGES,nt);let Nr=w.isDataArrayTexture||w.isData3DTexture,ms=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let yt=Le.get(w),Sn=Le.get(B),Fi=Le.get(yt.__renderTarget),Ht=Le.get(Sn.__renderTarget);de.bindFramebuffer(V.READ_FRAMEBUFFER,Fi.__webglFramebuffer),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let pn=0;pn<ue;pn++)Nr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,A,nt+pn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,k,tn+pn)),V.blitFramebuffer(Te,He,Te+H,He+ae,Oe,dt,Oe+H,dt+ae,V.DEPTH_BUFFER_BIT,V.NEAREST);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(A!==0||w.isRenderTargetTexture||Le.has(w)){let yt=Le.get(w),Sn=Le.get(B);de.bindFramebuffer(V.READ_FRAMEBUFFER,D),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,Y);for(let Fi=0;Fi<ue;Fi++)Nr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yt.__webglTexture,A,nt+Fi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,A),ms?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Sn.__webglTexture,k,tn+Fi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Sn.__webglTexture,k),A!==0?V.blitFramebuffer(Te,He,Te+H,He+ae,Oe,dt,Oe+H,dt+ae,V.COLOR_BUFFER_BIT,V.NEAREST):ms?V.copyTexSubImage3D(Ue,k,Oe,dt,tn+Fi,Te,He,H,ae):V.copyTexSubImage2D(Ue,k,Oe,dt,Te,He,H,ae);de.bindFramebuffer(V.READ_FRAMEBUFFER,null),de.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ms?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Ue,k,Oe,dt,tn,H,ae,ue,Dt,An,Ot.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Ue,k,Oe,dt,tn,H,ae,ue,Dt,Ot.data):V.texSubImage3D(Ue,k,Oe,dt,tn,H,ae,ue,Dt,An,Ot):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,k,Oe,dt,H,ae,Dt,An,Ot.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,k,Oe,dt,Ot.width,Ot.height,Dt,Ot.data):V.texSubImage2D(V.TEXTURE_2D,k,Oe,dt,H,ae,Dt,An,Ot);de.pixelStorei(V.UNPACK_ROW_LENGTH,Gn),de.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt),de.pixelStorei(V.UNPACK_SKIP_PIXELS,ps),de.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),de.pixelStorei(V.UNPACK_SKIP_IMAGES,xl),k===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Ue),de.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ze.setTextureCube(w,0):w.isData3DTexture?ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ze.setTexture2DArray(w,0):ze.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){$=0,G=0,le=null,de.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}});function Mr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function b0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var oi,ka,nd,Mn,Gt,Ci,It,$f,Fb,Ob,T0,Ub,Bb,hn,Kt,Tr,Iu,ir,si,id,yu,w0,Nn,kb,zb,m0,rd,Ps,Vf,sd,Vb,Gb,Yt,tr,Kf,od,xi,Tu,E0,A0,Lu,za,C0,Va,Hb,Su,Wb,ad,Jr,Zf,R0,ii,Gf,g0,Mu,ld,cd,Qr,ud,Yn,Zt,qt,Is,Xb,wu,hd,P0,I0,L0,vi,qb,To,_0,Eu,Oa,Yb,D0,Du,jr,As,$b,Jf,Kb,x0,wo,Au,Nu,Fu,N0,nr,F0,O0,Zb,Cu,Jb,Qb,Eo,v0,jb,Ai,Ua,es,Xa,bn,e1,Qf,U0,t1,Ri,jf,B0,k0,ed,z0,V0,n1,i1,r1,G0,s1,o1,Co,H0,a1,y0,_i,Na,bo,W0,X0,Nt,Fa,Hf,q0,Y0,S0,br,l1,fd,Ga,ri,Ao,xt,c1,u1,h1,f1,d1,p1,Cs,Ls,$0,Wf,Xf,dd,Ha,Dn,m1,pd,g1,md,Zr,td,gd,_1,x1,v1,Ba,Ru,K0,jt,_d,Z0,y1,S1,Ou,J0,M1,xd,vd,b1,T1,w1,yd,$n,Rs,bu,E1,M0,A1,qf,Wa,Q0,C1,Pu,R1,P1,Yf,Fn,I1,L1,D1,N1,F1,O1,U1,B1,k1,z1,V1,G1,H1,W1,X1,q1,Y1,$1,Sd=Hn(()=>{oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ka={duration:.5,overwrite:!1,delay:0},Ci=1e8,It=1/Ci,$f=Math.PI*2,Fb=$f/4,Ob=0,T0=Math.sqrt,Ub=Math.cos,Bb=Math.sin,hn=function(e){return typeof e=="string"},Kt=function(e){return typeof e=="function"},Tr=function(e){return typeof e=="number"},Iu=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},si=function(e){return e!==!1},id=function(){return typeof window<"u"},yu=function(e){return Kt(e)||hn(e)},w0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,kb=/random\([^)]+\)/g,zb=/,\s*/g,m0=/(?:-?\.?\d|\.)+/gi,rd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ps=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,sd=/[+-]=-?[.\d]+/,Vb=/[^,'"\[\]\s]+/gi,Gb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,xi={},Tu={},A0=function(e){return(Tu=To(e,xi))&&Fn},Lu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},za=function(e,t){return!t&&console.warn(e)},C0=function(e,t){return e&&(xi[e]=t)&&Tu&&(Tu[e]=t)||xi},Va=function(){return 0},Hb={suppressEvents:!0,isStart:!0,kill:!1},Su={suppressEvents:!0,kill:!1},Wb={suppressEvents:!0},ad={},Jr=[],Zf={},ii={},Gf={},g0=30,Mu=[],ld="",cd=function(e){var t=e[0],n,i;if(ir(t)||Kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Mu.length;i--&&!Mu[i].targetTest(t););n=Mu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new dd(e[i],n)))||e.splice(i,1);return e},Qr=function(e){return e._gsap||cd(Ri(e))[0]._gsap},ud=function(e,t,n){return(n=e[t])&&Kt(n)?e[t]():Iu(n)&&e.getAttribute&&e.getAttribute(t)||n},Yn=function(e,t){return(e=e.split(",")).forEach(t)||e},Zt=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},Is=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Xb=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},wu=function(){var e=Jr.length,t=Jr.slice(0),n,i;for(Zf={},Jr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},hd=function(e){return!!(e._initted||e._startAt||e.add)},P0=function(e,t,n,i){Jr.length&&!Mn&&wu(),e.render(t,n,i||!!(Mn&&t<0&&hd(e))),Jr.length&&!Mn&&wu()},I0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Vb).length<2?t:hn(e)?e.trim():e},L0=function(e){return e},vi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},qb=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},To=function(e,t){for(var n in t)e[n]=t[n];return e},_0=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ir(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Eu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Oa=function(e){var t=e.parent||Yt,n=e.keyframes?qb(Nn(e.keyframes)):vi;if(si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Yb=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},D0=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Du=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},jr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},As=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},$b=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Jf=function(e,t,n,i){return e._startAt&&(Mn?e._startAt.revert(Su):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Kb=function r(e){return!e||e._ts&&r(e.parent)},x0=function(e){return e._repeat?wo(e._tTime,e=e.duration()+e._rDelay)*e:0},wo=function(e,t){var n=Math.floor(e=qt(e/t));return e&&n===e?n-1:n},Au=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Nu=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},Fu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=qt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Nu(e),n._dirty||As(n,e)),e},N0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Au(e.rawTime(),t),(!t._dur||Xa(0,t.totalDuration(),n)-t._tTime>It)&&t.render(n,!0)),As(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-It}},nr=function(e,t,n,i){return t.parent&&jr(t),t._start=qt((Tr(n)?n:!n&&Cu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Yt?Ai(e,n,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),D0(e,t,"_first","_last",e._sort?"_start":0),Cu(t)||(e._recent=t),i||N0(e,t),e._ts<0&&Fu(e,e._tTime),e},F0=function(e,t){return(xi.ScrollTrigger||Lu("scrollTrigger",t))&&xi.ScrollTrigger.create(t,e)},O0=function(e,t,n,i,s){if(gd(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&R0!==ri.frame)return Jr.push(e),e._lazy=[s,i],1},Zb=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Cu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Jb=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&Zb(e)&&!(!e._initted&&Cu(e))||(e._ts<0||e._dp._ts<0)&&!Cu(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=Xa(0,e._tDur,t),u=wo(l,a),e._yoyo&&u&1&&(o=1-o),u!==wo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Mn||i||e._zTime===It||!t&&e._zTime){if(!e._initted&&O0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?It:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Jf(e,t,n,!0),e._onUpdate&&!n&&_i(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&_i(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&jr(e,1),!n&&!Mn&&(_i(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Qb=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Eo=function(e,t,n,i){var s=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:qt(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Fu(e,e._tTime=e._tDur*a),e.parent&&Nu(e),n||As(e.parent,e),e},v0=function(e){return e instanceof Dn?As(e):Eo(e,e._dur)},jb={_start:0,endTime:Va,totalDuration:Va},Ai=function r(e,t,n){var i=e.labels,s=e._recent||jb,o=e.duration()>=Ci?s.endTime(!1):e._dur,a,l,c;return hn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Ua=function(e,t,n){var i=Tr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new jt(t[0],o,t[s+1])},es=function(e,t){return e||e===0?t(e):t},Xa=function(e,t,n){return n<e?e:n>t?t:n},bn=function(e,t){return!hn(e)||!(t=Gb.exec(e))?"":t[1]},e1=function(e,t,n){return es(n,function(i){return Xa(e,t,i)})},Qf=[].slice,U0=function(e,t){return e&&ir(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==tr},t1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return hn(i)&&!t||U0(i,1)?(s=n).push.apply(s,Ri(i)):n.push(i)})||n},Ri=function(e,t,n){return Gt&&!t&&Gt.selector?Gt.selector(e):hn(e)&&!n&&(Kf||!Ao())?Qf.call((t||od).querySelectorAll(e),0):Nn(e)?t1(e,n):U0(e)?Qf.call(e,0):e?[e]:[]},jf=function(e){return e=Ri(e)[0]||za("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ri(t,n.querySelectorAll?n:n===e?za("Invalid scope")||od.createElement("div"):e)}},B0=function(e){return e.sort(function(){return .5-Math.random()})},k0=function(e){if(Kt(e))return e;var t=ir(e)?e:{each:e},n=Cs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return hn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var g=(p||t).length,m=o[g],_,v,T,y,M,E,x,S,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,Ci])[1],!P){for(x=-Ci;x<(x=p[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=o[g]=[],_=l?Math.min(P,g)*u-.5:i%P,v=P===Ci?0:l?g*d/P-.5:i/P|0,x=0,S=Ci,E=0;E<g;E++)T=E%P-_,y=v-(E/P|0),m[E]=M=c?Math.abs(c==="y"?y:T):T0(T*T+y*y),M>x&&(x=M),M<S&&(S=M);i==="random"&&B0(m),m.max=x-S,m.min=S,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=bn(t.amount||t.each)||0,n=n&&g<0?p1(n):n}return g=(m[h]-m.min)/m.max||0,qt(m.b+(n?n(g):g)*m.v)+m.u}},ed=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=qt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Tr(n)?0:bn(n))}},z0=function(e,t){var n=Nn(e),i,s;return!n&&ir(e)&&(i=n=e.radius||Ci,e.values?(e=Ri(e.values),(s=!Tr(e[0]))&&(i*=i)):e=ed(e.increment)),es(t,n?Kt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ci,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-a,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:o,s||u===o||Tr(o)?u:u+bn(o)}:ed(e))},V0=function(e,t,n,i){return es(Nn(e)?!t:n===!0?!!(n=0):!i,function(){return Nn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},n1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},i1=function(e,t){return function(n){return e(parseFloat(n))+(t||bn(n))}},r1=function(e,t,n){return H0(e,t,0,1,n)},G0=function(e,t,n){return es(n,function(i){return e[~~t(i)]})},s1=function r(e,t,n){var i=t-e;return Nn(e)?G0(e,r(0,e.length),t):es(n,function(s){return(i+(s-e)%i)%i+e})},o1=function r(e,t,n){var i=t-e,s=i*2;return Nn(e)?G0(e,r(0,e.length-1),t):es(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},Co=function(e){return e.replace(kb,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(zb);return V0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},H0=function(e,t,n,i,s){var o=t-e,a=i-n;return es(s,function(l){return n+((l-e)/o*a||0)})},a1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=hn(e),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Nn(e)&&!Nn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var g=Math.min(h,~~p);return u[g](p-g)},n=t}else i||(e=To(Nn(e)?[]:{},e));if(!u){for(l in t)pd.call(a,e,l,"get",t[l]);s=function(p){return vd(p,a)||(o?e.p:e)}}}return es(n,s)},y0=function(e,t,n){var i=e.labels,s=Ci,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},_i=function(e,t,n){var i=e.vars,s=i[t],o=Gt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Jr.length&&wu(),a&&(Gt=a),u=l?s.apply(c,l):s.call(c),Gt=o,u},Na=function(e){return jr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Mn),e.progress()<1&&_i(e,"onInterrupt"),e},W0=[],X0=function(e){if(e)if(e=!e.name&&e.default||e,id()||e.headless){var t=e.name,n=Kt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Va,render:vd,add:pd,kill:T1,modifier:b1,rawVars:0},o={targetTest:0,get:0,getSetter:Ou,aliases:{},register:0};if(Ao(),e!==i){if(ii[t])return;vi(i,vi(Eu(e,s),o)),To(i.prototype,To(s,Eu(e,o))),ii[i.prop=t]=i,e.targetTest&&(Mu.push(i),ad[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}C0(t,i),e.register&&e.register(Fn,i,$n)}else W0.push(e)},Nt=255,Fa={aqua:[0,Nt,Nt],lime:[0,Nt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Nt],navy:[0,0,128],white:[Nt,Nt,Nt],olive:[128,128,0],yellow:[Nt,Nt,0],orange:[Nt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Nt,0,0],pink:[Nt,192,203],cyan:[0,Nt,Nt],transparent:[Nt,Nt,Nt,0]},Hf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Nt+.5|0},q0=function(e,t,n){var i=e?Tr(e)?[e>>16,e>>8&Nt,e&Nt]:0:Fa.black,s,o,a,l,c,u,d,h,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Fa[e])i=Fa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Nt,i&Nt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Nt,e&Nt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(m0),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Hf(l+1/3,s,o),i[1]=Hf(l,s,o),i[2]=Hf(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(rd),n&&i.length<4&&(i[3]=1),i}else i=e.match(m0)||Fa.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/Nt,o=i[1]/Nt,a=i[2]/Nt,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Y0=function(e){var t=[],n=[],i=-1;return e.split(br).forEach(function(s){var o=s.match(Ps)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},S0=function(e,t,n){var i="",s=(e+i).match(br),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=q0(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Y0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(br,"1").split(Ps),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(br),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},br=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Fa)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),l1=/hsl[a]?\(/,fd=function(e){var t=e.join(" "),n;if(br.lastIndex=0,br.test(t))return n=l1.test(t),e[1]=S0(e[1],n),e[0]=S0(e[0],n,Y0(e[1])),!0},ri=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,p=function g(m){var _=r()-i,v=m===!0,T,y,M,E;if((_>e||_<0)&&(n+=_-t),i+=_,M=i-n,T=M-o,(T>0||v)&&(E=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,o+=T+(T>=s?0:s-T),y=1),v||(l=c(g)),y)for(f=0;f<a.length;f++)a[f](M,h,E,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){E0&&(!Kf&&id()&&(tr=Kf=window,od=tr.document||{},xi.gsap=Fn,(tr.gsapVersions||(tr.gsapVersions=[])).push(Fn.version),A0(Tu||tr.GreenSockGlobals||!tr.gsap&&tr||{}),W0.forEach(X0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Ga=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ga=0,c=Va},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,_,v){var T=_?function(y,M,E,x){m(y,M,E,x),d.remove(T)}:m;return d.remove(m),a[v?"unshift":"push"](T),Ao(),T},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),Ao=function(){return!Ga&&ri.wake()},xt={},c1=/^[\d.\-M][\d.\-,\s]/,u1=/["']/g,h1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(u1,"").trim():+c,i=l.substr(a+1).trim();return t},f1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},d1=function(e){var t=(e+"").split("("),n=xt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[h1(t[1])]:f1(e).split(",").map(I0)):xt._CE&&c1.test(e)?xt._CE("",e):n},p1=function(e){return function(t){return 1-e(1-t)}},Cs=function(e,t){return e&&(Kt(e)?e:xt[e]||d1(e))||t},Ls=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Yn(e,function(a){xt[a]=xi[a]=s,xt[o=a.toLowerCase()]=n;for(var l in s)xt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xt[a+"."+l]=s[l]}),s},$0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Wf=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/$f*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Bb((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:$0(a);return s=$f/s,l.config=function(c,u){return r(e,c,u)},l},Xf=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:$0(n);return i.config=function(s){return r(e,s)},i};Yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ls(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});xt.Linear.easeNone=xt.none=xt.Linear.easeIn;Ls("Elastic",Wf("in"),Wf("out"),Wf());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ls("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ls("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ls("Circ",function(r){return-(T0(1-r*r)-1)});Ls("Sine",function(r){return r===1?1:-Ub(r*Fb)+1});Ls("Back",Xf("in"),Xf("out"),Xf());xt.SteppedEase=xt.steps=xi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((i*Xa(0,o,a)|0)+s)*n}}};ka.ease=xt["quad.out"];Yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return ld+=r+","+r+"Params,"});dd=function(e,t){this.id=Ob++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ud,this.set=t?t.getSetter:Ou},Ha=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Eo(this,+t.duration,1,1),this.data=t.data,Gt&&(this._ctx=Gt,Gt.data.push(this)),Ga||ri.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Eo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ao(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Fu(this,n),!s._dp||s.parent||N0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&nr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),P0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+x0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+x0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?wo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Au(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Xa(-Math.abs(this._delay),a,s),i!==!1),Nu(this),$b(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ao(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+It){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=qt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&nr(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Au(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Wb);var i=Mn;return Mn=n,hd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Mn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,v0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,v0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ai(this,n),si(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,si(i)),this._dur||(this._zTime=-It),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-It)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Kt(n)?n:L0,l=function(){var u=i.then;i.then=null,s&&s(),Kt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Na(this)},r})();vi(Ha.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});Dn=(function(r){b0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Yt&&nr(n.parent||Yt,Mr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&F0(Mr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Ua(0,arguments,this),this},t.from=function(i,s,o){return Ua(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Ua(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Oa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new jt(i,s,Ai(this,o),1),this},t.call=function(i,s,o){return nr(this,jt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new jt(i,o,Ai(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Oa(o).immediateRender=si(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Oa(a).immediateRender=si(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qt(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,g,m,_,v,T,y,M,E,x;if(this!==Yt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,y=this._start,T=this._ts,_=!T,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(h=qt(u%m),u===l?(g=this._repeat,h=c):(M=qt(u/m),g=~~M,g&&g===M&&(h=c,g--),h>c&&(h=c)),M=wo(this._tTime,m),!a&&this._tTime&&M!==g&&this._tTime-M*m-this._dur<=0&&(M=g),E&&g&1&&(h=c-h,x=1),g!==M&&!this._lock){var S=E&&M&1,P=S===(E&&g&1);if(g<M&&(S=!S),a=S?0:u%c?c:u,this._lock=1,this.render(a||(x?0:qt(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&_i(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,M=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Qb(this,qt(a),qt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!M&&(_i(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-It);break}}f=p}else{f=this._last;for(var C=i<0?i:h;f;){if(p=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,s,o||Mn&&hd(f)),h!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=C?-It:It);break}}f=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-It)._zTime=h>=a?1:-1,this._ts))return this._start=y,Nu(this),this.render(i,s,o);this._onUpdate&&!s&&_i(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&jr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(_i(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Tr(s)||(s=Ai(this,s,i)),!(i instanceof Ha)){if(Nn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(hn(i))return this.addLabel(i,s);if(Kt(i))i=jt.delayedCall(0,i);else return this}return this!==i?nr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof jt?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return hn(i)?this.removeLabel(i):Kt(i)?this.killTweensOf(i):(i.parent===this&&Du(this,i),i===this._recent&&(this._recent=this._last),As(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ai(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=jt.delayedCall(0,s||Va,o);return a.data="isPause",this._hasPause=1,nr(this,a,Ai(this,i))},t.removePause=function(i){var s=this._first;for(i=Ai(this,i);s;)s._start===i&&s.data==="isPause"&&jr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Zr!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ri(i),l=this._first,c=Tr(s),u;l;)l instanceof jt?Xb(l._targets,a)&&(c?(!Zr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ai(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=jt.to(o,vi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Eo(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},s));return h?p.render(0):p},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,vi({startAt:{time:Ai(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),y0(this,Ai(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),y0(this,Ai(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=qt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return As(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),As(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ci,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,nr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Eo(o,o===Yt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Yt._ts&&(P0(Yt,Au(i,Yt)),R0=ri.frame),ri.frame>=g0){g0+=oi.autoSleep||120;var s=Yt._first;if((!s||!s._ts)&&oi.autoSleep&&ri._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ri.sleep()}}},e})(Ha);vi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});m1=function(e,t,n,i,s,o,a){var l=new $n(this._pt,e,t,0,1,xd,null,s),c=0,u=0,d,h,f,p,g,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Co(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(Vf)||[];d=Vf.exec(i);)p=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Is(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Vf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(sd.test(i)||_)&&(l.e=0),this._pt=l,l},pd=function(e,t,n,i,s,o,a,l,c,u){Kt(i)&&(i=i(s||0,e,o));var d=e[t],h=n!=="get"?n:Kt(d)?c?e[t.indexOf("set")||!Kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Kt(d)?c?y1:Z0:_d,p;if(hn(i)&&(~i.indexOf("random(")&&(i=Co(i)),i.charAt(1)==="="&&(p=Is(h,i)+(bn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||td)return!isNaN(h*i)&&i!==""?(p=new $n(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?M1:J0,0,f),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Lu(t,i),m1.call(this,e,t,h,i,f,l||oi.stringFilter,c))},g1=function(e,t,n,i,s){if(Kt(e)&&(e=Ba(e,s,t,n,i)),!ir(e)||e.style&&e.nodeType||Nn(e)||w0(e))return hn(e)?Ba(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Ba(e[a],s,t,n,i);return o},md=function(e,t,n,i,s,o){var a,l,c,u;if(ii[e]&&(a=new ii[e]).init(s,a.rawVars?t[e]:g1(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new $n(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==bo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},gd=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:m,T=e._overwrite==="auto"&&!nd,y=e.timeline,M=i.easeReverse||d,E,x,S,P,C,F,U,q,D,Y,$,G,le;if(y&&(!h||!s)&&(s="none"),e._ease=Cs(s,ka.ease),e._rEase=M&&(Cs(M)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||h&&!i.stagger){if(q=m[0]?Qr(m[0]).harness:0,G=q&&i[q.prop],E=Eu(i,ad),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&p?Su:Hb),g._lazy=0),o){if(jr(e._startAt=jt.set(m,vi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return _i(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Mn||!a&&!f)&&e._startAt.revert(Su),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(a=!1),S=vi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&si(l),immediateRender:a,stagger:0,parent:_},E),G&&(S[q.prop]=G),jr(e._startAt=jt.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Mn?e._startAt.revert(Su):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&si(l)||l&&!p,x=0;x<m.length;x++){if(C=m[x],U=C._gsap||cd(m)[x]._gsap,e._ptLookup[x]=Y={},Zf[U.id]&&Jr.length&&wu(),$=v===m?x:v.indexOf(C),q&&(D=new q).init(C,G||E,e,$,v)!==!1&&(e._pt=P=new $n(e._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(j){Y[j]=P}),D.priority&&(F=1)),!q||G)for(S in E)ii[S]&&(D=md(S,E,e,$,C,v))?D.priority&&(F=1):Y[S]=P=pd.call(e,C,S,"get",E[S],$,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(C,e._op[x]),T&&e._pt&&(Zr=e,Yt.killTweensOf(C,Y,e.globalTime(t)),le=!e.parent,Zr=0),e._pt&&l&&(Zf[U.id]=1)}F&&yd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!le,h&&t<=0&&y.render(Ci,!0,!0)},_1=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return td=1,e.vars[t]="+=0",gd(e,a),td=0,l?za(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Zt(n)+bn(d.e)),d.b&&(d.b=u.s+bn(d.b))},x1=function(e,t){var n=e[0]?Qr(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=To({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},v1=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Nn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ba=function(e,t,n,i,s){return Kt(e)?e.call(t,n,i,s):hn(e)&&~e.indexOf("random(")?Co(e):e},Ru=ld+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",K0={};Yn(Ru+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return K0[r]=1});Ru=Ru.split(",");jt=(function(r){b0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Oa(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||Yt,v=(Nn(n)||w0(n)?Tr(n[0]):"length"in i)?[n]:Ri(n),T,y,M,E,x,S,P,C;if(a._targets=v.length?cd(v):za("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||yu(c)||yu(u)){i=a.vars;var F=i.easeReverse||i.yoyoEase;if(T=a.timeline=new Dn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),T.kill(),T.parent=T._dp=Mr(a),T._start=0,h||yu(c)||yu(u)){if(E=v.length,P=h&&k0(h),ir(h))for(x in h)~Ru.indexOf(x)&&(C||(C={}),C[x]=h[x]);for(y=0;y<E;y++)M=Eu(i,K0),M.stagger=0,F&&(M.easeReverse=F),C&&To(M,C),S=v[y],M.duration=+Ba(c,Mr(a),y,S,v),M.delay=(+Ba(u,Mr(a),y,S,v)||0)-a._delay,!h&&E===1&&M.delay&&(a._delay=u=M.delay,a._start+=u,M.delay=0),T.to(S,M,P?P(y,S,v):0),T._ease=xt.none;T.duration()?c=u=0:a.timeline=0}else if(p){Oa(vi(T.vars.defaults,{ease:"none"})),T._ease=Cs(p.ease||i.ease||"none");var U=0,q,D,Y;if(Nn(p))p.forEach(function($){return T.to(v,$,">")}),T.duration();else{M={};for(x in p)x==="ease"||x==="easeEach"||v1(x,p[x],M,p.easeEach);for(x in M)for(q=M[x].sort(function($,G){return $.t-G.t}),U=0,y=0;y<q.length;y++)D=q[y],Y={ease:D.e,duration:(D.t-(y?q[y-1].t:0))/100*c},Y[x]=D.v,T.to(v,Y,U),U+=Y.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return f===!0&&!nd&&(Zr=Mr(a),Yt.killTweensOf(v),Zr=0),nr(_,Mr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===qt(_._time)&&si(d)&&Kb(Mr(a))&&_.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&F0(Mr(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-It&&!u?l:i<It?0:i,h,f,p,g,m,_,v,T;if(!c)Jb(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,T=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(h=qt(d%g),d===l?(p=this._repeat,h=c):(m=qt(d/g),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),_=this._yoyo&&p&1,_&&(h=c-h),m=wo(this._tTime,g),h===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==g&&this._initted&&(this._lock=o=1,this.render(qt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(O0(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=h<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(_i(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;T&&T.render(i<0?i:T._dur*T._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Jf(this,i,s,o),_i(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&_i(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Jf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&jr(this,1),!s&&!(u&&!a)&&(d||a||_)&&(_i(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Ga||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||gd(this,c),u=this._ease(c/this._dur),_1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Fu(this,0),this.parent||D0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Na(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Zr&&Zr.vars.overwrite!==!0)._first||Na(this),this.parent&&o!==this.timeline.totalDuration()&&Eo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ri(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,g,m,_;if((!s||s==="all")&&Yb(a,l))return s==="all"&&(this._pt=0),Na(this);for(d=this._op=this._op||[],s!=="all"&&(hn(s)&&(g={},Yn(s,function(v){return g[v]=1}),s=g),s=x1(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(d[_]=s,p=h,f={}):(f=d[_]=d[_]||{},p=s);for(g in p)m=h&&h[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Du(this,m,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Na(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Ua(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Ua(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Yt.killTweensOf(i,s,o)},e})(Ha);vi(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Yn("staggerTo,staggerFrom,staggerFromTo",function(r){jt[r]=function(){var e=new Dn,t=Qf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});_d=function(e,t,n){return e[t]=n},Z0=function(e,t,n){return e[t](n)},y1=function(e,t,n,i){return e[t](i.fp,n)},S1=function(e,t,n){return e.setAttribute(t,n)},Ou=function(e,t){return Kt(e[t])?Z0:Iu(e[t])&&e.setAttribute?S1:_d},J0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},M1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},xd=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},vd=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},b1=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},T1=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Du(this,t,"_pt"):t.dep||(n=1),t=i;return!n},w1=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},yd=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},$n=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||J0,this.d=l||this,this.set=c||_d,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=w1,this.m=n,this.mt=s,this.tween=i},r})();Yn(ld+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return ad[r]=1});xi.TweenMax=xi.TweenLite=jt;xi.TimelineLite=xi.TimelineMax=Dn;Yt=new Dn({sortChildren:!1,defaults:ka,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=fd;Rs=[],bu={},E1=[],M0=0,A1=0,qf=function(e){return(bu[e]||E1).map(function(t){return t()})},Wa=function(){var e=Date.now(),t=[];e-M0>2&&(qf("matchMediaInit"),Rs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=tr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),qf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),M0=e,qf("matchMedia"))},Q0=(function(){function r(t,n){this.selector=n&&jf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=A1++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Kt(n)&&(s=i,i=n,n=Kt);var o=this,a=function(){var c=Gt,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=jf(s)),Gt=o,d=i.apply(o,arguments),Kt(d)&&o._r.push(d),Gt=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Kt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Gt;Gt=null,n(this),Gt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Rs.length;o--;)Rs[o].id===this.id&&Rs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Wa):a.removeEventListener("change",Wa)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),C1=(function(){function r(t){this.contexts=[],this.scope=t,Gt&&Gt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){ir(n)||(n={matches:n});var o=new Q0(0,s||this.scope),a=o.conditions={},l,c,u;Gt&&!o.selector&&(o.selector=Gt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=tr.matchMedia(n[c]),l&&(Rs.indexOf(o)<0&&Rs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Wa):l.addEventListener("change",Wa),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Pu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return X0(i)})},timeline:function(e){return new Dn(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,n,i){hn(e)&&(e=Ri(e)[0]);var s=Qr(e||{}).get,o=n?L0:I0;return n==="native"&&(n=""),e&&(t?o((ii[t]&&ii[t].get||s)(e,t,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ri(e),e.length>1){var i=e.map(function(u){return Fn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var o=ii[t],a=Qr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;bo._pt=0,d.init(e,n?u+n:u,bo,0,[e]),d.render(1,d),bo._pt&&vd(1,bo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Fn.to(e,vi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Cs(e.ease,ka.ease)),_0(ka,e||{})},config:function(e){return _0(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!xi[a]&&za(t+" effect requires "+a+" plugin.")}),Gf[t]=function(a,l,c){return n(Ri(a),vi(l||{},s),c)},o&&(Dn.prototype[t]=function(a,l,c){return this.add(Gf[t](a,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){xt[e]=Cs(t)},parseEase:function(e,t){return arguments.length?Cs(e,t):xt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Dn(e),i,s;for(n.smoothChildTiming=si(e.smoothChildTiming),Yt.remove(n),n._dp=0,n._time=n._tTime=Yt._time,i=Yt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof jt&&i.vars.onComplete===i._targets[0]))&&nr(n,i,i._start-i._delay),i=s;return nr(Yt,n,0),n},context:function(e,t){return e?new Q0(e,t):Gt},matchMedia:function(e){return new C1(e)},matchMediaRefresh:function(){return Rs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Wa()},addEventListener:function(e,t){var n=bu[e]||(bu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=bu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:s1,wrapYoyo:o1,distribute:k0,random:V0,snap:z0,normalize:r1,getUnit:bn,clamp:e1,splitColor:q0,toArray:Ri,selector:jf,mapRange:H0,pipe:n1,unitize:i1,interpolate:a1,shuffle:B0},install:A0,effects:Gf,ticker:ri,updateRoot:Dn.updateRoot,plugins:ii,globalTimeline:Yt,core:{PropTween:$n,globals:C0,Tween:jt,Timeline:Dn,Animation:Ha,getCache:Qr,_removeLinkedListItem:Du,reverting:function(){return Mn},context:function(e){return e&&Gt&&(Gt.data.push(e),e._ctx=Gt),Gt},suppressOverwrites:function(e){return nd=e}}};Yn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Pu[r]=jt[r]});ri.add(Dn.updateRoot);bo=Pu.to({},{duration:0});R1=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},P1=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=R1(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Yf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(hn(s)&&(l={},Yn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}P1(a,s)}}}},Fn=Pu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Mn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Yf("roundProps",ed),Yf("modifiers"),Yf("snap",z0))||Pu;jt.version=Dn.version=Fn.version="3.15.1";E0=1;id()&&Ao();I1=xt.Power0,L1=xt.Power1,D1=xt.Power2,N1=xt.Power3,F1=xt.Power4,O1=xt.Linear,U1=xt.Quad,B1=xt.Cubic,k1=xt.Quart,z1=xt.Quint,V1=xt.Strong,G1=xt.Elastic,H1=xt.Back,W1=xt.SteppedEase,X1=xt.Bounce,q1=xt.Sine,Y1=xt.Expo,$1=xt.Circ});var j0,ts,Po,Ad,Os,K1,eg,Cd,Z1,Er,Fs,Io,Ro,tg,Rd,J1,Q1,rr,bd,j1,eT,tT,nT,cg,ug,iT,rT,sT,oT,aT,lT,$t,ai,cT,hg,uT,fg,dg,Td,yi,ng,Lo,wd,ig,rg,pg,mg,is,ns,sg,hT,rs,wr,fT,og,dT,pT,Uu,Ya,gg,_g,ag,Pd,Ed,$a,Bu,Md,mT,Ds,qa,Ns,xg,gT,_T,lg,xT,Id,vg=Hn(()=>{Sd();Z1=function(){return typeof window<"u"},Er={},Fs=180/Math.PI,Io=Math.PI/180,Ro=Math.atan2,tg=1e8,Rd=/([A-Z])/g,J1=/(left|right|width|margin|padding|x)/i,Q1=/[\s,\(]\S/,rr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},bd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},j1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},eT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},tT=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},cg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ug=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},iT=function(e,t,n){return e.style[t]=n},rT=function(e,t,n){return e.style.setProperty(t,n)},sT=function(e,t,n){return e._gsap[t]=n},oT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},aT=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},lT=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},$t="transform",ai=$t+"Origin",cT=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Er&&s){if(this.tfm=this.tfm||{},e!=="transform")e=rr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=wr(i,a)}):this.tfm[e]=o.x?o[e]:wr(i,e),e===ai&&(this.tfm.zOrigin=o.zOrigin);else return rr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf($t)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,t,"")),e=$t}(s||t)&&this.props.push(e,t,s[e])},hg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},uT=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Rd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Cd(),(!s||!s.isStart)&&!n[$t]&&(hg(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},fg=function(e,t){var n={target:e,props:[],revert:uT,save:cT};return e._gsap||Fn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Td=function(e,t){var n=ts.createElementNS?ts.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ts.createElement(e);return n&&n.style?n:ts.createElement(e)},yi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Rd,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Lo(t)||t,1)||""},ng="O,Moz,ms,Ms,Webkit".split(","),Lo=function(e,t,n){var i=t||Os,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(ng[o]+e in s););return o<0?null:(o===3?"ms":o>=0?ng[o]:"")+e},wd=function(){Z1()&&window.document&&(j0=window,ts=j0.document,Po=ts.documentElement,Os=Td("div")||{style:{}},K1=Td("div"),$t=Lo($t),ai=$t+"Origin",Os.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",dg=!!Lo("perspective"),Cd=Fn.core.reverting,Ad=1)},ig=function(e){var t=e.ownerSVGElement,n=Td("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Po.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Po.removeChild(n),s},rg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},pg=function(e){var t,n;try{t=e.getBBox()}catch{t=ig(e),n=1}return t&&(t.width||t.height)||n||(t=ig(e)),t&&!t.width&&!t.x&&!t.y?{x:+rg(e,["x","cx","x1"])||0,y:+rg(e,["y","cy","y1"])||0,width:0,height:0}:t},mg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&pg(e))},is=function(e,t){if(t){var n=e.style,i;t in Er&&t!==ai&&(t=$t),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Rd,"-$1").toLowerCase())):n.removeAttribute(t)}},ns=function(e,t,n,i,s,o){var a=new $n(e._pt,t,n,0,1,o?ug:cg);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},sg={deg:1,rad:1,turn:1},hT={grid:1,flex:1},rs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Os.style,l=J1.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,g,m,_;if(i===o||!s||sg[i]||sg[o])return s;if(o!=="px"&&!h&&(s=r(e,t,n,"px")),_=e.getCTM&&mg(e),(f||o==="%")&&(Er[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],Zt(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(h?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===ts||!g.appendChild)&&(g=ts.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ri.time&&!m.uncache)return Zt(s/m.width*d);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,p=e[u],v?e.style[t]=v:is(e,t)}else(f||o==="%")&&!hT[yi(g,"display")]&&(a.position=yi(e,"position")),g===e&&(a.position="static"),g.appendChild(Os),p=Os[u],g.removeChild(Os),a.position="absolute";return l&&f&&(m=Qr(g),m.time=ri.time,m.width=g[u]),Zt(h?p*s/d:p&&s?d/p*s:0)},wr=function(e,t,n,i){var s;return Ad||wd(),t in rr&&t!=="transform"&&(t=rr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(s=$a(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Bu(yi(e,ai))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Uu[t]&&Uu[t](e,t,n)||yi(e,t)||ud(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?rs(e,t,s,n)+n:s},fT=function(e,t,n,i){if(!n||n==="none"){var s=Lo(t,e,1),o=s&&yi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=yi(e,"borderTopColor"))}var a=new $n(this._pt,e.style,t,0,1,xd),l=0,c=0,u,d,h,f,p,g,m,_,v,T,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=yi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=yi(e,t)||i,g?e.style[t]=g:is(e,t)),u=[n,i],fd(u),n=u[0],i=u[1],h=n.match(Ps)||[],M=i.match(Ps)||[],M.length){for(;d=Ps.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=h[c++]||"")&&(f=parseFloat(g)||0,y=g.substr((f+"").length),m.charAt(1)==="="&&(m=Is(f,m)+y),_=parseFloat(m),T=m.substr((_+"").length),l=Ps.lastIndex-T.length,T||(T=T||oi.units[t]||y,l===i.length&&(i+=T,a.e+=T)),y!==T&&(f=rs(e,t,g,T)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?ug:cg;return sd.test(i)&&(a.e=0),this._pt=a,a},og={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},dT=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=og[n]||n,t[1]=og[i]||i,t.join(" ")},pT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Er[a]&&(l=1,a=a==="transformOrigin"?ai:$t),is(n,a);l&&(is(n,$t),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",$a(n,1),o.uncache=1,hg(i)))}},Uu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new $n(e._pt,t,n,0,0,pT);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Ya=[1,0,0,1,0,0],gg={},_g=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ag=function(e){var t=yi(e,$t);return _g(t)?Ya:t.substr(7).match(rd).map(Zt)},Pd=function(e,t){var n=e._gsap||Qr(e),i=e.style,s=ag(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ya:s):(s===Ya&&!e.offsetParent&&e!==Po&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Po.appendChild(e)),s=ag(e),l?i.display=l:is(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Po.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ed=function(e,t,n,i,s,o){var a=e._gsap,l=s||Pd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],T=t.split(" "),y=parseFloat(T[0])||0,M=parseFloat(T[1])||0,E,x,S,P;n?l!==Ya&&(x=f*m-p*g)&&(S=y*(m/x)+M*(-g/x)+(g*v-m*_)/x,P=y*(-p/x)+M*(f/x)-(f*v-p*_)/x,y=S,M=P):(E=pg(e),y=E.x+(~T[0].indexOf("%")?y/100*E.width:y),M=E.y+(~(T[1]||T[0]).indexOf("%")?M/100*E.height:M)),i||i!==!1&&a.smooth?(_=y-c,v=M-u,a.xOffset=d+(_*f+v*g)-_,a.yOffset=h+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ai]="0px 0px",o&&(ns(o,a,"xOrigin",c,y),ns(o,a,"yOrigin",u,M),ns(o,a,"xOffset",d,a.xOffset),ns(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+M)},$a=function(e,t){var n=e._gsap||new dd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=yi(e,ai)||"0",u,d,h,f,p,g,m,_,v,T,y,M,E,x,S,P,C,F,U,q,D,Y,$,G,le,j,I,re,Ae,Be,ne,fe;return u=d=h=g=m=_=v=T=y=0,f=p=1,n.svg=!!(e.getCTM&&mg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[$t]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$t]!=="none"?l[$t]:"")),i.scale=i.rotate=i.translate="none"),x=Pd(e,n.svg),n.svg&&(n.uncache?(le=e.getBBox(),c=n.xOrigin-le.x+"px "+(n.yOrigin-le.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),Ed(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,x)),M=n.xOrigin||0,E=n.yOrigin||0,x!==Ya&&(F=x[0],U=x[1],q=x[2],D=x[3],u=Y=x[4],d=$=x[5],x.length===6?(f=Math.sqrt(F*F+U*U),p=Math.sqrt(D*D+q*q),g=F||U?Ro(U,F)*Fs:0,v=q||D?Ro(q,D)*Fs+g:0,v&&(p*=Math.abs(Math.cos(v*Io))),n.svg&&(u-=M-(M*F+E*q),d-=E-(M*U+E*D))):(fe=x[6],Be=x[7],I=x[8],re=x[9],Ae=x[10],ne=x[11],u=x[12],d=x[13],h=x[14],S=Ro(fe,Ae),m=S*Fs,S&&(P=Math.cos(-S),C=Math.sin(-S),G=Y*P+I*C,le=$*P+re*C,j=fe*P+Ae*C,I=Y*-C+I*P,re=$*-C+re*P,Ae=fe*-C+Ae*P,ne=Be*-C+ne*P,Y=G,$=le,fe=j),S=Ro(-q,Ae),_=S*Fs,S&&(P=Math.cos(-S),C=Math.sin(-S),G=F*P-I*C,le=U*P-re*C,j=q*P-Ae*C,ne=D*C+ne*P,F=G,U=le,q=j),S=Ro(U,F),g=S*Fs,S&&(P=Math.cos(S),C=Math.sin(S),G=F*P+U*C,le=Y*P+$*C,U=U*P-F*C,$=$*P-Y*C,F=G,Y=le),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=Zt(Math.sqrt(F*F+U*U+q*q)),p=Zt(Math.sqrt($*$+fe*fe)),S=Ro(Y,$),v=Math.abs(S)>2e-4?S*Fs:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!_g(yi(e,$t)),G&&e.setAttribute("transform",G))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Zt(f),n.scaleY=Zt(p),n.rotation=Zt(g)+a,n.rotationX=Zt(m)+a,n.rotationY=Zt(_)+a,n.skewX=v+a,n.skewY=T+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ai]=Bu(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?gT:dg?xg:mT,n.uncache=0,n},Bu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Md=function(e,t,n){var i=bn(t);return Zt(parseFloat(t)+parseFloat(rs(e,"x",n+"px",i)))+i},mT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,xg(e,t)},Ds="0deg",qa="0px",Ns=") ",xg=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,T=n.zOrigin,y="",M=_==="auto"&&e&&e!==1||_===!0;if(T&&(d!==Ds||u!==Ds)){var E=parseFloat(u)*Io,x=Math.sin(E),S=Math.cos(E),P;E=parseFloat(d)*Io,P=Math.cos(E),o=Md(v,o,x*P*-T),a=Md(v,a,-Math.sin(E)*-T),l=Md(v,l,S*P*-T+T)}m!==qa&&(y+="perspective("+m+Ns),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(M||o!==qa||a!==qa||l!==qa)&&(y+=l!==qa||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ns),c!==Ds&&(y+="rotate("+c+Ns),u!==Ds&&(y+="rotateY("+u+Ns),d!==Ds&&(y+="rotateX("+d+Ns),(h!==Ds||f!==Ds)&&(y+="skew("+h+", "+f+Ns),(p!==1||g!==1)&&(y+="scale("+p+", "+g+Ns),v.style[$t]=y||"translate(0, 0)"},gT=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,T=parseFloat(o),y=parseFloat(a),M,E,x,S,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Io,c*=Io,M=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-h,S=Math.cos(l-c)*h,c&&(u*=Io,P=Math.tan(c-u),P=Math.sqrt(1+P*P),x*=P,S*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),M*=P,E*=P)),M=Zt(M),E=Zt(E),x=Zt(x),S=Zt(S)):(M=d,S=h,E=x=0),(T&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(T=rs(f,"x",o,"px"),y=rs(f,"y",a,"px")),(p||g||m||_)&&(T=Zt(T+p-(p*M+g*x)+m),y=Zt(y+g-(p*E+g*S)+_)),(i||s)&&(P=f.getBBox(),T=Zt(T+i/100*P.width),y=Zt(y+s/100*P.height)),P="matrix("+M+","+E+","+x+","+S+","+T+","+y+")",f.setAttribute("transform",P),v&&(f.style[$t]=P)},_T=function(e,t,n,i,s){var o=360,a=hn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Fs:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*tg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*tg)%o-~~(c/o)*o)),e._pt=h=new $n(e._pt,t,n,i,c,j1),h.e=u,h.u="deg",e._props.push(n),h},lg=function(e,t){for(var n in t)e[n]=t[n];return e},xT=function(e,t,n){var i=lg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[$t]=t,a=$a(n,1),is(n,$t),n.setAttribute("transform",c)):(c=getComputedStyle(n)[$t],o[$t]=t,a=$a(n,1),o[$t]=c);for(l in Er)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=bn(c),p=bn(u),d=f!==p?rs(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new $n(e._pt,a,l,d,h-d,bd),e._pt.u=p||0,e._props.push(l));lg(a,i)};Yn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Uu[e>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return wr(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,g){return f[p]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,f,d)}});Id={name:"css",register:wd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,h,f,p,g,m,_,v,T,y,M,E,x,S,P;Ad||wd(),this.styles=this.styles||fg(e),S=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ii[g]&&md(g,t,n,i,e,s)))){if(f=typeof u,p=Uu[g],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Co(u)),p)p(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",br.lastIndex=0,br.test(c)||(m=bn(c),_=bn(u),_?m!==_&&(c=rs(e,g,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),S.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,s):l[g],hn(c)&&~c.indexOf("random(")&&(c=Co(c)),bn(c+"")||c==="auto"||(c+=oi.units[g]||bn(wr(e,g))||""),(c+"").charAt(1)==="="&&(c=wr(e,g))):c=wr(e,g),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in rr&&(g==="autoAlpha"&&(h===1&&wr(e,"visibility")==="hidden"&&d&&(h=0),S.push("visibility",0,a.visibility),ns(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=rr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),T=g in Er,T){if(this.styles.save(g),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=yi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=yi(e,"perspective"),C?e.style.perspective=C:is(e,"perspective")}d=parseFloat(u)}if(y||(M=e._gsap,M.renderTransform&&!t.parseTransform||$a(e,t.parseTransform),E=t.smoothOrigin!==!1&&M.smooth,y=this._pt=new $n(this._pt,a,$t,0,1,M.renderTransform,M,0,-1),y.dep=1),g==="scale")this._pt=new $n(this._pt,M,"scaleY",M.scaleY,(v?Is(M.scaleY,v+d):d)-M.scaleY||0,bd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(ai,0,a[ai]),u=dT(u),M.svg?Ed(e,u,0,E,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==M.zOrigin&&ns(this,M,"zOrigin",M.zOrigin,_),ns(this,a,g,Bu(c),Bu(u)));continue}else if(g==="svgOrigin"){Ed(e,u,1,E,0,this);continue}else if(g in gg){_T(this,M,g,h,v?Is(h,v+u):u);continue}else if(g==="smoothOrigin"){ns(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){xT(this,u,e);continue}}else g in a||(g=Lo(g)||g);if(T||(d||d===0)&&(h||h===0)&&!Q1.test(u)&&g in a)m=(c+"").substr((h+"").length),d||(d=0),_=bn(u)||(g in oi.units?oi.units[g]:m),m!==_&&(h=rs(e,g,c,_)),this._pt=new $n(this._pt,T?M:a,g,h,(v?Is(h,v+d):d)-h,!T&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?nT:bd),this._pt.u=_||0,T&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=tT):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=eT);else if(g in a)fT.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,i,s);else if(g!=="parseTransform"){Lu(g,u);continue}T||(g in a?S.push(g,0,a[g]):typeof e[g]=="function"?S.push(g,2,e[g]()):S.push(g,1,c||e[g])),o.push(g)}}x&&yd(this)},render:function(e,t){if(t.tween._time||!Cd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:wr,aliases:rr,getSetter:function(e,t,n){var i=rr[t];return i&&i.indexOf(",")<0&&(t=i),t in Er&&t!==ai&&(e._gsap.x||wr(e,"x"))?n&&eg===n?t==="scale"?oT:sT:(eg=n||{})&&(t==="scale"?aT:lT):e.style&&!Iu(e.style[t])?iT:~t.indexOf("-")?rT:Ou(e,t)},core:{_removeProperty:is,_getMatrix:Pd}};Fn.utils.checkPrefix=Lo;Fn.core.getStyleSaver=fg;(function(r,e,t,n){var i=Yn(r+","+e+","+t,function(s){Er[s]=1});Yn(e,function(s){oi.units[s]="deg",gg[s]=1}),rr[i[13]]=r+","+e,Yn(n,function(s){var o=s.split(":");rr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Fn.registerPlugin(Id)});var ku,TR,yg=Hn(()=>{Sd();vg();ku=Fn.registerPlugin(Id)||Fn,TR=ku.core.Tween});function Sg(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function vT(r,e,t){return e&&Sg(r.prototype,e),t&&Sg(r,t),r}var Tn,Gu,yT,li,ss,os,No,bg,Us,Fo,Tg,Ar,Wi,wg,Eg,Ag,Do,ot,Xi,Za,Ld,ST,Rr,Ja,Zn,Kn,zu,Vu,Dd,Hu,On,on,Jn,MT,Cr,Wu,Ka,Mg,Cg,Rg,Jt,Pg=Hn(()=>{Eg=function(){return Tn||typeof window<"u"&&(Tn=window.gsap)&&Tn.registerPlugin&&Tn},Ag=1,Do=[],ot=[],Xi=[],Za=Date.now,Ld=function(e,t){return t},ST=function(){var e=Fo.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ot),i.push.apply(i,Xi),ot=n,Xi=i,Ld=function(o,a){return t[o](a)}},Rr=function(e,t){return~Xi.indexOf(e)&&Xi[Xi.indexOf(e)+1][t]},Ja=function(e){return!!~Tg.indexOf(e)},Zn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Kn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},zu="scrollLeft",Vu="scrollTop",Dd=function(){return Ar&&Ar.isPressed||ot.cache++},Hu=function(e,t){var n=function i(s){if(s||s===0){Ag&&li.history.scrollRestoration!=="manual"&&(li.history.scrollRestoration="manual");var o=Ar&&Ar.isPressed;s=i.v=Math.round(s)||(Ar&&Ar.iOS?1:0),e(s),i.cacheID=ot.cache,o&&Ld("ss",s)}else(t||ot.cache!==i.cacheID||Ld("ref"))&&(i.cacheID=ot.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:zu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Hu(function(r){return arguments.length?li.scrollTo(r,on.sc()):li.pageXOffset||ss[zu]||os[zu]||No[zu]||0})},on={s:Vu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Hu(function(r){return arguments.length?li.scrollTo(On.sc(),r):li.pageYOffset||ss[Vu]||os[Vu]||No[Vu]||0})},Jn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Tn.utils.toArray)(e)[0]||(typeof e=="string"&&Tn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},MT=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Cr=function(e,t){var n=t.s,i=t.sc;Ja(e)&&(e=ss.scrollingElement||os);var s=ot.indexOf(e),o=i===on.sc?1:2;!~s&&(s=ot.push(e)-1),ot[s+o]||Zn(e,"scroll",Dd);var a=ot[s+o],l=a||(ot[s+o]=Hu(Rr(e,n),!0)||(Ja(e)?i:Hu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Tn.getProperty(e,"scrollBehavior")==="smooth"),l},Wu=function(e,t,n){var i=e,s=e,o=Za(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=Za();g||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(p){var g=a,m=s,_=Za();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:u,reset:d,getVelocity:h}},Ka=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Mg=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Cg=function(){Fo=Tn.core.globals().ScrollTrigger,Fo&&Fo.core&&ST()},Rg=function(e){return Tn=e||Eg(),!Gu&&Tn&&typeof document<"u"&&document.body&&(li=window,ss=document,os=ss.documentElement,No=ss.body,Tg=[li,ss,os,No],yT=Tn.utils.clamp,wg=Tn.core.context||function(){},Us="onpointerenter"in No?"pointer":"mouse",bg=Jt.isTouch=li.matchMedia&&li.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in li||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wi=Jt.eventTypes=("ontouchstart"in os?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in os?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Ag=0},500),Gu=1),Fo||Cg(),Gu};On.op=on;ot.cache=0;Jt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Gu||Rg(Tn)||console.warn("Please gsap.registerPlugin(Observer)"),Fo||Cg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,T=n.onPress,y=n.onRelease,M=n.onRight,E=n.onLeft,x=n.onUp,S=n.onDown,P=n.onChangeX,C=n.onChangeY,F=n.onChange,U=n.onToggleX,q=n.onToggleY,D=n.onHover,Y=n.onHoverEnd,$=n.onMove,G=n.ignoreCheck,le=n.isNormalizer,j=n.onGestureStart,I=n.onGestureEnd,re=n.onWheel,Ae=n.onEnable,Be=n.onDisable,ne=n.onClick,fe=n.scrollSpeed,we=n.capture,Ee=n.allowClicks,ve=n.lockAxis,De=n.onLockAxis;this.target=a=Jn(a)||os,this.vars=n,f&&(f=Tn.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,fe=fe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(li.getComputedStyle(No).lineHeight)||22);var ft,Ce,Ge,Ne,ke,ct,tt,ee=this,je=0,bt=0,mt=n.passive||!u&&n.passive!==!1,et=Cr(a,On),Tt=Cr(a,on),Ct=et(),V=Tt(),ht=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Wi[0]==="pointerdown",ut=Ja(a),Ve=a.ownerDocument||ss,de=[0,0,0],rt=[0,0,0],Le=0,ze=function(){return Le=Za()},R=function(L,Z){return(ee.event=L)&&f&&MT(L.target,f)||Z&&ht&&L.pointerType!=="touch"||G&&G(L,Z)},b=function(){ee._vx.reset(),ee._vy.reset(),Ce.pause(),d&&d(ee)},X=function(){var L=ee.deltaX=Mg(de),Z=ee.deltaY=Mg(rt),K=Math.abs(L)>=i,he=Math.abs(Z)>=i;F&&(K||he)&&F(ee,L,Z,de,rt),K&&(M&&ee.deltaX>0&&M(ee),E&&ee.deltaX<0&&E(ee),P&&P(ee),U&&ee.deltaX<0!=je<0&&U(ee),je=ee.deltaX,de[0]=de[1]=de[2]=0),he&&(S&&ee.deltaY>0&&S(ee),x&&ee.deltaY<0&&x(ee),C&&C(ee),q&&ee.deltaY<0!=bt<0&&q(ee),bt=ee.deltaY,rt[0]=rt[1]=rt[2]=0),(Ne||Ge)&&($&&$(ee),Ge&&(m&&Ge===1&&m(ee),v&&v(ee),Ge=0),Ne=!1),ct&&!(ct=!1)&&De&&De(ee),ke&&(re(ee),ke=!1),ft=0},pe=function(L,Z,K){de[K]+=L,rt[K]+=Z,ee._vx.update(L),ee._vy.update(Z),c?ft||(ft=requestAnimationFrame(X)):X()},ce=function(L,Z){ve&&!tt&&(ee.axis=tt=Math.abs(L)>Math.abs(Z)?"x":"y",ct=!0),tt!=="y"&&(de[2]+=L,ee._vx.update(L,!0)),tt!=="x"&&(rt[2]+=Z,ee._vy.update(Z,!0)),c?ft||(ft=requestAnimationFrame(X)):X()},ge=function(L){if(!R(L,1)){L=Ka(L,u);var Z=L.clientX,K=L.clientY,he=Z-ee.x,O=K-ee.y,xe=ee.isDragging;ee.x=Z,ee.y=K,(xe||(he||O)&&(Math.abs(ee.startX-Z)>=s||Math.abs(ee.startY-K)>=s))&&(Ge||(Ge=xe?2:1),xe||(ee.isDragging=!0),ce(he,O))}},be=ee.onPress=function(z){R(z,1)||z&&z.button||(ee.axis=tt=null,Ce.pause(),ee.isPressed=!0,z=Ka(z),je=bt=0,ee.startX=ee.x=z.clientX,ee.startY=ee.y=z.clientY,ee._vx.reset(),ee._vy.reset(),Zn(le?a:Ve,Wi[1],ge,mt,!0),ee.deltaX=ee.deltaY=0,T&&T(ee))},J=ee.onRelease=function(z){if(!R(z,1)){Kn(le?a:Ve,Wi[1],ge,!0);var L=!isNaN(ee.y-ee.startY),Z=ee.isDragging,K=Z&&(Math.abs(ee.x-ee.startX)>3||Math.abs(ee.y-ee.startY)>3),he=Ka(z);!K&&L&&(ee._vx.reset(),ee._vy.reset(),u&&Ee&&Tn.delayedCall(.08,function(){if(Za()-Le>300&&!z.defaultPrevented){if(z.target.click)z.target.click();else if(Ve.createEvent){var O=Ve.createEvent("MouseEvents");O.initMouseEvent("click",!0,!0,li,1,he.screenX,he.screenY,he.clientX,he.clientY,!1,!1,!1,!1,0,null),z.target.dispatchEvent(O)}}})),ee.isDragging=ee.isGesturing=ee.isPressed=!1,d&&Z&&!le&&Ce.restart(!0),Ge&&X(),_&&Z&&_(ee),y&&y(ee,K)}},oe=function(L){return L.touches&&L.touches.length>1&&(ee.isGesturing=!0)&&j(L,ee.isDragging)},_e=function(){return(ee.isGesturing=!1)||I(ee)},N=function(L){if(!R(L)){var Z=et(),K=Tt();pe((Z-Ct)*fe,(K-V)*fe,1),Ct=Z,V=K,d&&Ce.restart(!0)}},se=function(L){if(!R(L)){L=Ka(L,u),re&&(ke=!0);var Z=(L.deltaMode===1?l:L.deltaMode===2?li.innerHeight:1)*p;pe(L.deltaX*Z,L.deltaY*Z,0),d&&!le&&Ce.restart(!0)}},ie=function(L){if(!R(L)){var Z=L.clientX,K=L.clientY,he=Z-ee.x,O=K-ee.y;ee.x=Z,ee.y=K,Ne=!0,d&&Ce.restart(!0),(he||O)&&ce(he,O)}},ye=function(L){ee.event=L,D(ee)},me=function(L){ee.event=L,Y(ee)},Se=function(L){return R(L)||Ka(L,u)&&ne(ee)};Ce=ee._dc=Tn.delayedCall(h||.25,b).pause(),ee.deltaX=ee.deltaY=0,ee._vx=Wu(0,50,!0),ee._vy=Wu(0,50,!0),ee.scrollX=et,ee.scrollY=Tt,ee.isDragging=ee.isGesturing=ee.isPressed=!1,wg(this),ee.enable=function(z){return ee.isEnabled||(Zn(ut?Ve:a,"scroll",Dd),o.indexOf("scroll")>=0&&Zn(ut?Ve:a,"scroll",N,mt,we),o.indexOf("wheel")>=0&&Zn(a,"wheel",se,mt,we),(o.indexOf("touch")>=0&&bg||o.indexOf("pointer")>=0)&&(Zn(a,Wi[0],be,mt,we),Zn(Ve,Wi[2],J),Zn(Ve,Wi[3],J),Ee&&Zn(a,"click",ze,!0,!0),ne&&Zn(a,"click",Se),j&&Zn(Ve,"gesturestart",oe),I&&Zn(Ve,"gestureend",_e),D&&Zn(a,Us+"enter",ye),Y&&Zn(a,Us+"leave",me),$&&Zn(a,Us+"move",ie)),ee.isEnabled=!0,ee.isDragging=ee.isGesturing=ee.isPressed=Ne=Ge=!1,ee._vx.reset(),ee._vy.reset(),Ct=et(),V=Tt(),z&&z.type&&be(z),Ae&&Ae(ee)),ee},ee.disable=function(){ee.isEnabled&&(Do.filter(function(z){return z!==ee&&Ja(z.target)}).length||Kn(ut?Ve:a,"scroll",Dd),ee.isPressed&&(ee._vx.reset(),ee._vy.reset(),Kn(le?a:Ve,Wi[1],ge,!0)),Kn(ut?Ve:a,"scroll",N,we),Kn(a,"wheel",se,we),Kn(a,Wi[0],be,we),Kn(Ve,Wi[2],J),Kn(Ve,Wi[3],J),Kn(a,"click",ze,!0),Kn(a,"click",Se),Kn(Ve,"gesturestart",oe),Kn(Ve,"gestureend",_e),Kn(a,Us+"enter",ye),Kn(a,Us+"leave",me),Kn(a,Us+"move",ie),ee.isEnabled=ee.isPressed=ee.isDragging=!1,Be&&Be(ee))},ee.kill=ee.revert=function(){ee.disable();var z=Do.indexOf(ee);z>=0&&Do.splice(z,1),Ar===ee&&(Ar=0)},Do.push(ee),le&&Ja(a)&&(Ar=ee),ee.enable(g)},vT(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Jt.version="3.15.1";Jt.create=function(r){return new Jt(r)};Jt.register=Rg;Jt.getAll=function(){return Do.slice()};Jt.getById=function(r){return Do.filter(function(e){return e.vars.id===r})[0]};Eg()&&Tn.registerPlugin(Jt)});var Fe,ko,lt,Rt,bi,At,Yd,oh,ul,rl,ja,Xu,Un,ch,zd,jn,Ig,Lg,zo,$g,Nd,Kg,Qn,Vd,Zg,Jg,as,Gd,$d,Vo,Kd,ls,Hd,Fd,qu,Bn,Od,Li,el,Dg,Ng,bT,Fg,Og,sr,tl,Qg,jg,Hs,e_,t_,TT,wT,or,Yu,Mi,kn,nl,Bs,Qa,Oo,Uo,n_,i_,Zd,Jd,zs,Vs,sl,ol,al,ll,an,Pi,Ho,Qd,fn,Ii,ET,Ug,Pr,ah,r_,AT,jd,CT,$u,vn,xn,Ku,Bg,Zu,lh,th,Ju,nh,at,Wd,hl,kg,Bo,Ud,il,Ws,RT,s_,Xs,Si,o_,a_,ep,l_,ei,Gs,zg,PT,c_,Vg,ks,Xd,ih,cl,Ir,qd,rh,IT,Bd,LT,Go,Qu,DT,sh,Gg,NT,Hg,u_,ju,Wg,it,Xg,kd,eh,FT,h_,OT,qg,Yg,UT,f_=Hn(()=>{Pg();qu=1,Bn=Date.now,Od=Bn(),Li=0,el=0,Dg=function(e,t,n){var i=Mi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Ng=function(e,t){return t&&(!Mi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bT=function r(){return el&&requestAnimationFrame(r)},Fg=function(){return ch=1},Og=function(){return ch=0},sr=function(e){return e},tl=function(e){return Math.round(e*1e5)/1e5||0},Qg=function(){return typeof window<"u"},jg=function(){return Fe||Qg()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},Hs=function(e){return!!~Yd.indexOf(e)},e_=function(e){return(e==="Height"?Kd:lt["inner"+e])||bi["client"+e]||At["client"+e]},t_=function(e){return Rr(e,"getBoundingClientRect")||(Hs(e)?function(){return sh.width=lt.innerWidth,sh.height=Kd,sh}:function(){return Pr(e)})},TT=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Rr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?e_(s):e["client"+s])||0}},wT=function(e,t){return!t||~Xi.indexOf(e)?t_(e):function(){return sh}},or=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Rr(e,n))?o()-t_(e)()[s]:Hs(e)?(bi[n]||At[n])-e_(i):e[n]-e["offset"+i])},Yu=function(e,t){for(var n=0;n<zo.length;n+=3)(!t||~t.indexOf(zo[n+1]))&&e(zo[n],zo[n+1],zo[n+2])},Mi=function(e){return typeof e=="string"},kn=function(e){return typeof e=="function"},nl=function(e){return typeof e=="number"},Bs=function(e){return typeof e=="object"},Qa=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Oo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Uo=Math.abs,n_="left",i_="top",Zd="right",Jd="bottom",zs="width",Vs="height",sl="Right",ol="Left",al="Top",ll="Bottom",an="padding",Pi="margin",Ho="Width",Qd="Height",fn="px",Ii=function(e){return lt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},ET=function(e){var t=Ii(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Ug=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Pr=function(e,t){var n=t&&Ii(e)[zd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},ah=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},r_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},AT=function(e){return function(t){return Fe.utils.snap(r_(e),t)}},jd=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},CT=function(e){return function(t,n){return jd(r_(e))(t,n.direction)}},$u=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},vn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},xn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ku=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Bg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Zu={toggleActions:"play",anticipatePin:0},lh={top:0,left:0,center:.5,bottom:1,right:1},th=function(e,t){if(Mi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in lh?lh[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Ju=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,p=Rt.createElement("div"),g=Hs(n)||Rr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?At:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+d+";color:"+T+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(i===on?Zd:Jd)+":"+(o+parseFloat(h))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],nh(p,0,i,v),p},nh=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ho]=1,s["border"+a+Ho]=0,s[n.p]=t+"px",Fe.set(e,s)},at=[],Wd={},kg=function(){return Bn()-Li>34&&(hl||(hl=requestAnimationFrame(Ir)))},Bo=function(){(!Qn||!Qn.isPressed||Qn.startX>At.clientWidth)&&(ot.cache++,Qn?hl||(hl=requestAnimationFrame(Ir)):Ir(),Li||Xs("scrollStart"),Li=Bn())},Ud=function(){Jg=lt.innerWidth,Zg=lt.innerHeight},il=function(e){ot.cache++,(e===!0||!Un&&!Kg&&!Rt.fullscreenElement&&!Rt.webkitFullscreenElement&&(!Vd||Jg!==lt.innerWidth||Math.abs(lt.innerHeight-Zg)>lt.innerHeight*.25))&&oh.restart(!0)},Ws={},RT=[],s_=function r(){return xn(it,"scrollEnd",r)||ks(!0)},Xs=function(e){return Ws[e]&&Ws[e].map(function(t){return t()})||RT},Si=[],o_=function(e){for(var t=0;t<Si.length;t+=5)(!e||Si[t+4]&&Si[t+4].query===e)&&(Si[t].style.cssText=Si[t+1],Si[t].getBBox&&Si[t].setAttribute("transform",Si[t+2]||""),Si[t+3].uncache=1)},a_=function(){ot.cache++,ot.forEach(function(e){return kn(e)&&(e.rec=e())})},ep=function(e,t){var n;for(jn=0;jn<at.length;jn++)n=at[jn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));ls=!0,t&&o_(t),t||Xs("revert")},l_=function(e,t){ot.cache++,(t||!ei)&&ot.forEach(function(n){return kn(n)&&n.cacheID++&&(n.rec=0)}),Mi(e)&&($d=e,lt.history.scrollRestoration!==e&&(lt.history.scrollRestoration=e))},Gs=0,PT=function(){if(zg!==Gs){var e=zg=Gs;requestAnimationFrame(function(){return e===Gs&&ks(!0)})}},c_=function(){At.appendChild(Vo),Kd=!Qn&&Vo.offsetHeight||lt.innerHeight,At.removeChild(Vo)},Vg=function(e){return ul(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ks=function(e,t){if(bi=Rt.documentElement,At=Rt.body,Yd=[lt,Rt,bi,At],Li&&!e&&!ls){vn(it,"scrollEnd",s_);return}c_(),ei=it.isRefreshing=!0,ls||a_();var n=Xs("refreshInit");$g&&it.sort(),t||ep(),ot.forEach(function(i){kn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),at.slice(0).forEach(function(i){return i.refresh()}),ls=!1,at.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Hd=1,Vg(!0),at.forEach(function(i){var s=or(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Vg(!1),Hd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ot.forEach(function(i){kn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),l_($d,1),oh.pause(),Gs++,ei=2,Ir(2),at.forEach(function(i){return kn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ei=it.isRefreshing=!1,Xs("refresh")},Xd=0,ih=1,Ir=function(e){if(e===2||!ei&&!ls){it.isUpdating=!0,cl&&cl.update(0);var t=at.length,n=Bn(),i=n-Od>=50,s=t&&at[0].scroll();if(ih=Xd>s?-1:1,ei||(Xd=s),i&&(Li&&!ch&&n-Li>200&&(Li=0,Xs("scrollEnd")),ja=Od,Od=n),ih<0){for(jn=t;jn-- >0;)at[jn]&&at[jn].update(0,i);ih=1}else for(jn=0;jn<t;jn++)at[jn]&&at[jn].update(0,i);it.isUpdating=!1}hl=0},qd=[n_,i_,Jd,Zd,Pi+ll,Pi+sl,Pi+al,Pi+ol,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],rh=qd.concat([zs,Vs,"boxSizing","max"+Ho,"max"+Qd,"position",Pi,an,an+al,an+sl,an+ll,an+ol]),IT=function(e,t,n){Go(n);var i=e._gsap;if(i.spacerIsNative)Go(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Bd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=qd.length,o=t.style,a=e.style,l;s--;)l=qd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Jd]=a[Zd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[zs]=ah(e,On)+fn,o[Vs]=ah(e,on)+fn,o[an]=a[Pi]=a[i_]=a[n_]="0",Go(i),a[zs]=a["max"+Ho]=n[zs],a[Vs]=a["max"+Qd]=n[Vs],a[an]=n[an],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},LT=/([A-Z])/g,Go=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(LT,"-$1").toLowerCase())}},Qu=function(e){for(var t=rh.length,n=e.style,i=[],s=0;s<t;s++)i.push(rh[s],n[rh[s]]);return i.t=e,i},DT=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},sh={left:0,top:0},Gg=function(e,t,n,i,s,o,a,l,c,u,d,h,f,p){kn(e)&&(e=e(l)),Mi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?th("0"+e.substr(3),n):0));var g=f?f.time():0,m,_,v;if(f&&f.seek(0),isNaN(e)||(e=+e),nl(e))f&&(e=Fe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),a&&nh(a,n,i,!0);else{kn(t)&&(t=t(l));var T=(e||"0").split(" "),y,M,E,x;v=Jn(t,l)||At,y=Pr(v)||{},(!y||!y.left&&!y.top)&&Ii(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Pr(v),x?v.style.display=x:v.style.removeProperty("display")),M=th(T[0],y[i.d]),E=th(T[1]||"0",n),e=y[i.p]-c[i.p]-u+M+s-E,a&&nh(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var S=e+n,P=o._isStart;m="scroll"+i.d2,nh(o,S,i,P&&S>20||!P&&(d?Math.max(At[m],bi[m]):o.parentNode[m])<=S+1),d&&(c=Pr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+fn))}return f&&v&&(m=Pr(v),f.seek(h),_=Pr(v),f._caScrollDist=m[i.p]-_[i.p],e=e/f._caScrollDist*h),f&&f.seek(g),f?e:Math.round(e)},NT=/(webkit|moz|length|cssText|inset)/i,Hg=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===At){e._stOrig=s.cssText,a=Ii(e);for(o in a)!+o&&!NT.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},u_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},ju=function(e,t,n){var i={};i[t.p]="+="+n,Fe.set(e,i)},Wg=function(e,t){var n=Cr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var g=u_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){ot.cache++,o.tween&&Ir()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Fe.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},vn(e,"wheel",n.wheelHandler),it.isTouch&&vn(e,"touchmove",n.wheelHandler),s},it=(function(){function r(t,n){ko||r.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Gd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!el){this.update=this.refresh=this.kill=sr;return}n=Ug(Mi(n)||nl(n)||n.nodeType?{trigger:n}:n,Zu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,M=s.pinReparent,E=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,P=s.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:on,F=!d&&d!==0,U=Jn(n.scroller||lt),q=Fe.core.getCache(U),D=Hs(U),Y=("pinType"in n?n.pinType:Rr(U,"pinType")||D&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=F&&n.toggleActions.split(" "),le="markers"in n?n.markers:Zu.markers,j=D?0:parseFloat(Ii(U)["border"+C.p2+Ho])||0,I=this,re=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Ae=TT(U,D,C),Be=wT(U,D),ne=0,fe=0,we=0,Ee=Cr(U,C),ve,De,ft,Ce,Ge,Ne,ke,ct,tt,ee,je,bt,mt,et,Tt,Ct,V,ht,ut,Ve,de,rt,Le,ze,R,b,X,pe,ce,ge,be,J,oe,_e,N,se,ie,ye,me;if(I._startClamp=I._endClamp=!1,I._dir=C,m*=45,I.scroller=U,I.scroll=x?x.time.bind(x):Ee,Ce=Ee(),ls&&Ee.rec==null&&(Ee.rec=Ce),I.vars=n,i=i||n.animation,"refreshPriority"in n&&($g=1,n.refreshPriority===-9999&&(cl=I)),q.tweenScroll=q.tweenScroll||{top:Wg(U,on),left:Wg(U,On)},I.tweenTo=ve=q.tweenScroll[C.p],I.scrubDuration=function(K){oe=nl(K)&&K,oe?J?J.duration(K):J=Fe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:oe,paused:!0,onComplete:function(){return _&&_(I)}}):(J&&J.progress(1).kill(),J=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(d),ge=0,l||(l=i.vars.id)),y&&((!Bs(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in At.style&&Fe.set(D?[At,bi]:U,{scrollBehavior:"auto"}),ot.forEach(function(K){return kn(K)&&K.target===(D?Rt.scrollingElement||bi:U)&&(K.smooth=!1)}),ft=kn(y.snapTo)?y.snapTo:y.snapTo==="labels"?AT(i):y.snapTo==="labelsDirectional"?CT(i):y.directional!==!1?function(K,he){return jd(y.snapTo)(K,Bn()-fe<500?0:he.direction)}:Fe.utils.snap(y.snapTo),_e=y.duration||{min:.1,max:2},_e=Bs(_e)?rl(_e.min,_e.max):rl(_e,_e),N=Fe.delayedCall(y.delay||oe/2||.1,function(){var K=Ee(),he=Bn()-fe<500,O=ve.tween;if((he||Math.abs(I.getVelocity())<10)&&!O&&!ch&&ne!==K){var xe=(K-Ne)/et,Re=i&&!F?i.totalProgress():xe,Ie=he?0:(Re-be)/(Bn()-ja)*1e3||0,Pt=Fe.utils.clamp(-xe,1-xe,Uo(Ie/2)*Ie/.185),Xe=xe+(y.inertia===!1?0:Pt),Qe,Ke,Me=y,wt=Me.onStart,vt=Me.onInterrupt,Lt=Me.onComplete;if(Qe=ft(Xe,I),nl(Qe)||(Qe=Xe),Ke=Math.max(0,Math.round(Ne+Qe*et)),K<=ke&&K>=Ne&&Ke!==K){if(O&&!O._initted&&O.data<=Uo(Ke-K))return;y.inertia===!1&&(Pt=Qe-xe),ve(Ke,{duration:_e(Uo(Math.max(Uo(Xe-Re),Uo(Qe-Re))*.185/Ie/.05||0)),ease:y.ease||"power3",data:Uo(Ke-K),onInterrupt:function(){return N.restart(!0)&&vt&&Oo(I,vt)},onComplete:function(){I.update(),ne=Ee(),i&&!F&&(J?J.resetTo("totalProgress",Qe,i._tTime/i._tDur):i.progress(Qe)),ge=be=i&&!F?i.totalProgress():I.progress,v&&v(I),Lt&&Oo(I,Lt)}},K,Pt*et,Ke-K-Pt*et),wt&&Oo(I,wt,ve.tween)}}else I.isActive&&ne!==K&&N.restart(!0)}).pause()),l&&(Wd[l]=I),h=I.trigger=Jn(h||f!==!0&&f),me=h&&h._gsap&&h._gsap.stRevert,me&&(me=me(I)),f=f===!0?h:Jn(f),Mi(a)&&(a={targets:h,className:a}),f&&(p===!1||p===Pi||(p=!p&&f.parentNode&&f.parentNode.style&&Ii(f.parentNode).display==="flex"?!1:an),I.pin=f,De=Fe.core.getCache(f),De.spacer?Tt=De.pinState:(E&&(E=Jn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),De.spacerIsNative=!!E,E&&(De.spacerState=Qu(E))),De.spacer=ht=E||Rt.createElement("div"),ht.classList.add("pin-spacer"),l&&ht.classList.add("pin-spacer-"+l),De.pinState=Tt=Qu(f)),n.force3D!==!1&&Fe.set(f,{force3D:!0}),I.spacer=ht=De.spacer,ce=Ii(f),ze=ce[p+C.os2],Ve=Fe.getProperty(f),de=Fe.quickSetter(f,C.a,fn),Bd(f,ht,ce),V=Qu(f)),le){bt=Bs(le)?Ug(le,Bg):Bg,ee=Ju("scroller-start",l,U,C,bt,0),je=Ju("scroller-end",l,U,C,bt,0,ee),ut=ee["offset"+C.op.d2];var Se=Jn(Rr(U,"content")||U);ct=this.markerStart=Ju("start",l,Se,C,bt,ut,0,x),tt=this.markerEnd=Ju("end",l,Se,C,bt,ut,0,x),x&&(ye=Fe.quickSetter([ct,tt],C.a,fn)),!Y&&!(Xi.length&&Rr(U,"fixedMarkers")===!0)&&(ET(D?At:U),Fe.set([ee,je],{force3D:!0}),b=Fe.quickSetter(ee,C.a,fn),pe=Fe.quickSetter(je,C.a,fn))}if(x){var z=x.vars.onUpdate,L=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){I.update(0,0,1),z&&z.apply(x,L||[])})}if(I.previous=function(){return at[at.indexOf(I)-1]},I.next=function(){return at[at.indexOf(I)+1]},I.revert=function(K,he){if(!he)return I.kill(!0);var O=K!==!1||!I.enabled,xe=Un;O!==I.isReverted&&(O&&(se=Math.max(Ee(),I.scroll.rec||0),we=I.progress,ie=i&&i.progress()),ct&&[ct,tt,ee,je].forEach(function(Re){return Re.style.display=O?"none":"block"}),O&&(Un=I,I.update(O)),f&&(!M||!I.isActive)&&(O?IT(f,ht,Tt):Bd(f,ht,Ii(f),R)),O||I.update(O),Un=xe,I.isReverted=O)},I.refresh=function(K,he,O,xe){if(!((Un||!I.enabled)&&!he)){if(f&&K&&Li){vn(r,"scrollEnd",s_);return}!ei&&re&&re(I),Un=I,ve.tween&&!O&&(ve.tween.kill(),ve.tween=0),J&&J.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Re=Ae(),Ie=Be(),Pt=x?x.duration():or(U,C),Xe=et<=.01||!et,Qe=0,Ke=xe||0,Me=Bs(O)?O.end:n.end,wt=n.endTrigger||h,vt=Bs(O)?O.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),Lt=I.pinnedContainer=n.pinnedContainer&&Jn(n.pinnedContainer,I),en=h&&Math.max(0,at.indexOf(I))||0,Ft=en,Bt,kt,En,ar,Qt,zt,ti,Lr,Dr,Yi,w,B,te;for(le&&Bs(O)&&(B=Fe.getProperty(ee,C.p),te=Fe.getProperty(je,C.p));Ft-- >0;)zt=at[Ft],zt.end||zt.refresh(0,1)||(Un=I),ti=zt.pin,ti&&(ti===h||ti===f||ti===Lt)&&!zt.isReverted&&(Yi||(Yi=[]),Yi.unshift(zt),zt.revert(!0,!0)),zt!==at[Ft]&&(en--,Ft--);for(kn(vt)&&(vt=vt(I)),vt=Dg(vt,"start",I),Ne=Gg(vt,h,Re,C,Ee(),ct,ee,I,Ie,j,Y,Pt,x,I._startClamp&&"_startClamp")||(f?-.001:0),kn(Me)&&(Me=Me(I)),Mi(Me)&&!Me.indexOf("+=")&&(~Me.indexOf(" ")?Me=(Mi(vt)?vt.split(" ")[0]:"")+Me:(Qe=th(Me.substr(2),Re),Me=Mi(vt)?vt:(x?Fe.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ne):Ne)+Qe,wt=h)),Me=Dg(Me,"end",I),ke=Math.max(Ne,Gg(Me||(wt?"100% 0":Pt),wt,Re,C,Ee()+Qe,tt,je,I,Ie,j,Y,Pt,x,I._endClamp&&"_endClamp"))||-.001,Qe=0,Ft=en;Ft--;)zt=at[Ft]||{},ti=zt.pin,ti&&zt.start-zt._pinPush<=Ne&&!x&&zt.end>0&&(Bt=zt.end-(I._startClamp?Math.max(0,zt.start):zt.start),(ti===h&&zt.start-zt._pinPush<Ne||ti===Lt)&&isNaN(vt)&&(Qe+=Bt*(1-zt.progress)),ti===f&&(Ke+=Bt));if(Ne+=Qe,ke+=Qe,I._startClamp&&(I._startClamp+=Qe),I._endClamp&&!ei&&(I._endClamp=ke||-.001,ke=Math.min(ke,or(U,C))),et=ke-Ne||(Ne-=.01)&&.001,Xe&&(we=Fe.utils.clamp(0,1,Fe.utils.normalize(Ne,ke,se))),I._pinPush=Ke,ct&&Qe&&(Bt={},Bt[C.a]="+="+Qe,Lt&&(Bt[C.p]="-="+Ee()),Fe.set([ct,tt],Bt)),f&&!(Hd&&I.end>=or(U,C)))Bt=Ii(f),ar=C===on,En=Ee(),rt=parseFloat(Ve(C.a))+Ke,!Pt&&ke>1&&(w=(D?Rt.scrollingElement||bi:U).style,w={style:w,value:w["overflow"+C.a.toUpperCase()]},D&&Ii(At)["overflow"+C.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+C.a.toUpperCase()]="scroll")),Bd(f,ht,Bt),V=Qu(f),kt=Pr(f,!0),Lr=Y&&Cr(U,ar?On:on)(),p?(R=[p+C.os2,et+Ke+fn],R.t=ht,Ft=p===an?ah(f,C)+et+Ke:0,Ft&&(R.push(C.d,Ft+fn),ht.style.flexBasis!=="auto"&&(ht.style.flexBasis=Ft+fn)),Go(R),Lt&&at.forEach(function(W){W.pin===Lt&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),Y&&Ee(se)):(Ft=ah(f,C),Ft&&ht.style.flexBasis!=="auto"&&(ht.style.flexBasis=Ft+fn)),Y&&(Qt={top:kt.top+(ar?En-Ne:Lr)+fn,left:kt.left+(ar?Lr:En-Ne)+fn,boxSizing:"border-box",position:"fixed"},Qt[zs]=Qt["max"+Ho]=Math.ceil(kt.width)+fn,Qt[Vs]=Qt["max"+Qd]=Math.ceil(kt.height)+fn,Qt[Pi]=Qt[Pi+al]=Qt[Pi+sl]=Qt[Pi+ll]=Qt[Pi+ol]="0",Qt[an]=Bt[an],Qt[an+al]=Bt[an+al],Qt[an+sl]=Bt[an+sl],Qt[an+ll]=Bt[an+ll],Qt[an+ol]=Bt[an+ol],Ct=DT(Tt,Qt,M),ei&&Ee(0)),i?(Dr=i._initted,Nd(1),i.render(i.duration(),!0,!0),Le=Ve(C.a)-rt+et+Ke,X=Math.abs(et-Le)>1,Y&&X&&Ct.splice(Ct.length-2,2),i.render(0,!0,!0),Dr||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Nd(0)):Le=et,w&&(w.value?w.style["overflow"+C.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+C.a));else if(h&&Ee()&&!x)for(kt=h.parentNode;kt&&kt!==At;)kt._pinOffset&&(Ne-=kt._pinOffset,ke-=kt._pinOffset),kt=kt.parentNode;Yi&&Yi.forEach(function(W){return W.revert(!1,!0)}),I.start=Ne,I.end=ke,Ce=Ge=ei?se:Ee(),!x&&!ei&&!ls&&(Ce<se&&Ee(se),I.scroll.rec=0),I.revert(!1,!0),fe=Bn(),N&&(ne=-1,N.restart(!0)),Un=0,i&&F&&(i._initted||ie)&&i.progress()!==ie&&i.progress(ie||0,!0).render(i.time(),!0,!0),(Xe||we!==I.progress||x||g||i&&!i._initted)&&(i&&!F&&(i._initted||we||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Ne<-.001&&!we?Fe.utils.normalize(Ne,ke,0):we,!0),I.progress=Xe||(Ce-Ne)/et===we?0:we),f&&p&&(ht._pinOffset=Math.round(I.progress*Le)),J&&J.invalidate(),isNaN(B)||(B-=Fe.getProperty(ee,C.p),te-=Fe.getProperty(je,C.p),ju(ee,C,B),ju(ct,C,B-(xe||0)),ju(je,C,te),ju(tt,C,te-(xe||0))),Xe&&!ei&&I.update(),u&&!ei&&!mt&&(mt=!0,u(I),mt=!1)}},I.getVelocity=function(){return(Ee()-Ge)/(Bn()-ja)*1e3||0},I.endAnimation=function(){Qa(I.callbackAnimation),i&&(J?J.progress(1):i.paused()?F||Qa(i,I.direction<0,1):Qa(i,i.reversed()))},I.labelToScroll=function(K){return i&&i.labels&&(Ne||I.refresh()||Ne)+i.labels[K]/i.duration()*et||0},I.getTrailing=function(K){var he=at.indexOf(I),O=I.direction>0?at.slice(0,he).reverse():at.slice(he+1);return(Mi(K)?O.filter(function(xe){return xe.vars.preventOverlaps===K}):O).filter(function(xe){return I.direction>0?xe.end<=Ne:xe.start>=ke})},I.update=function(K,he,O){if(!(x&&!O&&!K)){var xe=ei===!0?se:I.scroll(),Re=K?0:(xe-Ne)/et,Ie=Re<0?0:Re>1?1:Re||0,Pt=I.progress,Xe,Qe,Ke,Me,wt,vt,Lt,en;if(he&&(Ge=Ce,Ce=x?Ee():xe,y&&(be=ge,ge=i&&!F?i.totalProgress():Ie)),m&&f&&!Un&&!qu&&Li&&(!Ie&&Ne<xe+(xe-Ge)/(Bn()-ja)*m?Ie=1e-4:Ie===1&&ke>xe+(xe-Ge)/(Bn()-ja)*m&&(Ie=.9999)),Ie!==Pt&&I.enabled){if(Xe=I.isActive=!!Ie&&Ie<1,Qe=!!Pt&&Pt<1,vt=Xe!==Qe,wt=vt||!!Ie!=!!Pt,I.direction=Ie>Pt?1:-1,I.progress=Ie,wt&&!Un&&(Ke=Ie&&!Pt?0:Ie===1?1:Pt===1?2:3,F&&(Me=!vt&&G[Ke+1]!=="none"&&G[Ke+1]||G[Ke],en=i&&(Me==="complete"||Me==="reset"||Me in i))),P&&(vt||en)&&(en||d||!i)&&(kn(P)?P(I):I.getTrailing(P).forEach(function(En){return En.endAnimation()})),F||(J&&!Un&&!qu?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",Ie,i._tTime/i._tDur):(J.vars.totalProgress=Ie,J.invalidate().restart())):i&&i.totalProgress(Ie,!!(Un&&(fe||K)))),f){if(K&&p&&(ht.style[p+C.os2]=ze),!Y)de(tl(rt+Le*Ie));else if(wt){if(Lt=!K&&Ie>Pt&&ke+1>xe&&xe+1>=or(U,C),M)if(!K&&(Xe||Lt)){var Ft=Pr(f,!0),Bt=xe-Ne;Hg(f,At,Ft.top+(C===on?Bt:0)+fn,Ft.left+(C===on?0:Bt)+fn)}else Hg(f,ht);Go(Xe||Lt?Ct:V),X&&Ie<1&&Xe||de(rt+(Ie===1&&!Lt?Le:0))}}y&&!ve.tween&&!Un&&!qu&&N.restart(!0),a&&(vt||T&&Ie&&(Ie<1||!Fd))&&ul(a.targets).forEach(function(En){return En.classList[Xe||T?"add":"remove"](a.className)}),o&&!F&&!K&&o(I),wt&&!Un?(F&&(en&&(Me==="complete"?i.pause().totalProgress(1):Me==="reset"?i.restart(!0).pause():Me==="restart"?i.restart(!0):i[Me]()),o&&o(I)),(vt||!Fd)&&(c&&vt&&Oo(I,c),$[Ke]&&Oo(I,$[Ke]),T&&(Ie===1?I.kill(!1,1):$[Ke]=0),vt||(Ke=Ie===1?1:3,$[Ke]&&Oo(I,$[Ke]))),S&&!Xe&&Math.abs(I.getVelocity())>(nl(S)?S:2500)&&(Qa(I.callbackAnimation),J?J.progress(1):Qa(i,Me==="reverse"?1:!Ie,1))):F&&o&&!Un&&o(I)}if(pe){var kt=x?xe/x.duration()*(x._caScrollDist||0):xe;b(kt+(ee._isFlipped?1:0)),pe(kt)}ye&&ye(-xe/x.duration()*(x._caScrollDist||0))}},I.enable=function(K,he){I.enabled||(I.enabled=!0,vn(U,"resize",il),D||vn(U,"scroll",Bo),re&&vn(r,"refreshInit",re),K!==!1&&(I.progress=we=0,Ce=Ge=ne=Ee()),he!==!1&&I.refresh())},I.getTween=function(K){return K&&ve?ve.tween:J},I.setPositions=function(K,he,O,xe){if(x){var Re=x.scrollTrigger,Ie=x.duration(),Pt=Re.end-Re.start;K=Re.start+Pt*K/Ie,he=Re.start+Pt*he/Ie}I.refresh(!1,!1,{start:Ng(K,O&&!!I._startClamp),end:Ng(he,O&&!!I._endClamp)},xe),I.update()},I.adjustPinSpacing=function(K){if(R&&K){var he=R.indexOf(C.d)+1;R[he]=parseFloat(R[he])+K+fn,R[1]=parseFloat(R[1])+K+fn,Go(R)}},I.disable=function(K,he){if(K!==!1&&I.revert(!0,!0),I.enabled&&(I.enabled=I.isActive=!1,he||J&&J.pause(),se=0,De&&(De.uncache=1),re&&xn(r,"refreshInit",re),N&&(N.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!D)){for(var O=at.length;O--;)if(at[O].scroller===U&&at[O]!==I)return;xn(U,"resize",il),D||xn(U,"scroll",Bo)}},I.kill=function(K,he){I.disable(K,he),J&&!he&&J.kill(),l&&delete Wd[l];var O=at.indexOf(I);O>=0&&at.splice(O,1),O===jn&&ih>0&&jn--,O=0,at.forEach(function(xe){return xe.scroller===I.scroller&&(O=1)}),O||ei||ls||(I.scroll.rec=0),i&&(i.scrollTrigger=null,K&&i.revert({kill:!1}),he||i.kill()),ct&&[ct,tt,ee,je].forEach(function(xe){return xe.parentNode&&xe.parentNode.removeChild(xe)}),cl===I&&(cl=0),f&&(De&&(De.uncache=1),O=0,at.forEach(function(xe){return xe.pin===f&&O++}),O||(De.spacer=0)),n.onKill&&n.onKill(I)},at.push(I),I.enable(!1,!1),me&&me(I),i&&i.add&&!et){var Z=I.update;I.update=function(){I.update=Z,ot.cache++,Ne||ke||I.refresh()},Fe.delayedCall(.01,I.update),et=.01,Ne=ke=0}else I.refresh();f&&PT()},r.register=function(n){return ko||(Fe=n||jg(),Qg()&&window.document&&r.enable(),ko=el),ko},r.defaults=function(n){if(n)for(var i in n)Zu[i]=n[i];return Zu},r.disable=function(n,i){el=0,at.forEach(function(o){return o[i?"kill":"disable"](n)}),xn(lt,"wheel",Bo),xn(Rt,"scroll",Bo),clearInterval(Xu),xn(Rt,"touchcancel",sr),xn(At,"touchstart",sr),$u(xn,Rt,"pointerdown,touchstart,mousedown",Fg),$u(xn,Rt,"pointerup,touchend,mouseup",Og),oh.kill(),Yu(xn);for(var s=0;s<ot.length;s+=3)Ku(xn,ot[s],ot[s+1]),Ku(xn,ot[s],ot[s+2])},r.enable=function(){if(lt=window,Rt=document,bi=Rt.documentElement,At=Rt.body,Fe){if(ul=Fe.utils.toArray,rl=Fe.utils.clamp,Gd=Fe.core.context||sr,Nd=Fe.core.suppressOverwrites||sr,$d=lt.history.scrollRestoration||"auto",Xd=lt.pageYOffset||0,Fe.core.globals("ScrollTrigger",r),At){el=1,Vo=document.createElement("div"),Vo.style.height="100vh",Vo.style.position="absolute",c_(),bT(),Jt.register(Fe),r.isTouch=Jt.isTouch,as=Jt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Vd=Jt.isTouch===1,vn(lt,"wheel",Bo),Yd=[lt,Rt,bi,At],Fe.matchMedia?(r.matchMedia=function(u){var d=Fe.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Fe.addEventListener("matchMediaInit",function(){a_(),ep()}),Fe.addEventListener("matchMediaRevert",function(){return o_()}),Fe.addEventListener("matchMedia",function(){ks(0,1),Xs("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return Ud(),Ud})):console.warn("Requires GSAP 3.11.0 or later"),Ud(),vn(Rt,"scroll",Bo);var n=At.hasAttribute("style"),i=At.style,s=i.borderTopStyle,o=Fe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Pr(At),on.m=Math.round(a.top+on.sc())||0,On.m=Math.round(a.left+On.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(At.setAttribute("style",""),At.removeAttribute("style")),Xu=setInterval(kg,250),Fe.delayedCall(.5,function(){return qu=0}),vn(Rt,"touchcancel",sr),vn(At,"touchstart",sr),$u(vn,Rt,"pointerdown,touchstart,mousedown",Fg),$u(vn,Rt,"pointerup,touchend,mouseup",Og),zd=Fe.utils.checkPrefix("transform"),rh.push(zd),ko=Bn(),oh=Fe.delayedCall(.2,ks).pause(),zo=[Rt,"visibilitychange",function(){var u=lt.innerWidth,d=lt.innerHeight;Rt.hidden?(Ig=u,Lg=d):(Ig!==u||Lg!==d)&&il()},Rt,"DOMContentLoaded",ks,lt,"load",ks,lt,"resize",il],Yu(vn),at.forEach(function(u){return u.enable(0,1)}),l=0;l<ot.length;l+=3)Ku(xn,ot[l],ot[l+1]),Ku(xn,ot[l],ot[l+2])}else if(Rt){var c=function u(){r.enable(),Rt.removeEventListener("DOMContentLoaded",u)};Rt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Fd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Xu)||(Xu=i)&&setInterval(kg,i),"ignoreMobileResize"in n&&(Vd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Yu(xn)||Yu(vn,n.autoRefreshEvents||"none"),Kg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Jn(n),o=ot.indexOf(s),a=Hs(s);~o&&ot.splice(o,a?6:2),i&&(a?Xi.unshift(lt,i,At,i,bi,i):Xi.unshift(s,i))},r.clearMatchMedia=function(n){at.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Mi(n)?Jn(n):n).getBoundingClientRect(),a=o[s?zs:Vs]*i||0;return s?o.right-a>0&&o.left+a<lt.innerWidth:o.bottom-a>0&&o.top+a<lt.innerHeight},r.positionInViewport=function(n,i,s){Mi(n)&&(n=Jn(n));var o=n.getBoundingClientRect(),a=o[s?zs:Vs],l=i==null?a/2:i in lh?lh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/lt.innerWidth:(o.top+l)/lt.innerHeight},r.killAll=function(n){if(at.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ws.killAll||[];Ws={},i.forEach(function(s){return s()})}},r})();it.version="3.15.1";it.saveStyles=function(r){return r?ul(r).forEach(function(e){if(e&&e.style){var t=Si.indexOf(e);t>=0&&Si.splice(t,5),Si.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),Gd())}}):Si};it.revert=function(r,e){return ep(!r,e)};it.create=function(r,e){return new it(r,e)};it.refresh=function(r){return r?il(!0):(ko||it.register())&&ks(!0)};it.update=function(r){return++ot.cache&&Ir(r===!0?2:0)};it.clearScrollMemory=l_;it.maxScroll=function(r,e){return or(r,e?On:on)};it.getScrollFunc=function(r,e){return Cr(Jn(r),e?On:on)};it.getById=function(r){return Wd[r]};it.getAll=function(){return at.filter(function(r){return r.vars.id!=="ScrollSmoother"})};it.isScrolling=function(){return!!Li};it.snapDirectional=jd;it.addEventListener=function(r,e){var t=Ws[r]||(Ws[r]=[]);~t.indexOf(e)||t.push(e)};it.removeEventListener=function(r,e){var t=Ws[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};it.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Fe.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),s<=d.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&kn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return kn(s)&&(s=s(),vn(it,"refresh",function(){return s=e.batchMax()})),ul(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(it.create(c))}),t};Xg=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},kd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Jt.isTouch?" pinch-zoom":""):"none",e===bi&&r(At,t)},eh={auto:1,scroll:1},FT=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Fe.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==At&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(eh[(l=Ii(s)).overflowY]||eh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Hs(s)&&(eh[(l=Ii(s)).overflowY]||eh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},h_=function(e,t,n,i){return Jt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&FT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&vn(Rt,Jt.eventTypes[0],Yg,!1,!0)},onDisable:function(){return xn(Rt,Jt.eventTypes[0],Yg,!0)}})},OT=/(input|label|select|textarea)/i,Yg=function(e){var t=OT.test(e.target.tagName);(t||qg)&&(e._gsapAllow=!0,qg=t)},UT=function(e){Bs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Jn(e.target)||bi,u=Fe.core.globals().ScrollSmoother,d=u&&u.get(),h=as&&(e.content&&Jn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Cr(c,on),p=Cr(c,On),g=1,m=(Jt.isTouch&&lt.visualViewport?lt.visualViewport.scale*lt.visualViewport.width:lt.outerWidth)/lt.innerWidth,_=0,v=kn(i)?function(){return i(a)}:function(){return i||2.8},T,y,M=h_(c,e.type,!0,s),E=function(){return y=!1},x=sr,S=sr,P=function(){l=or(c,on),S=rl(as?1:0,l),n&&(x=rl(0,or(c,On))),T=Gs},C=function(){h._gsap.y=tl(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},F=function(){if(y){requestAnimationFrame(E);var le=tl(a.deltaY/2),j=S(f.v-le);if(h&&j!==f.v+f.offset){f.offset=j-f.v;var I=tl((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=ot.cache,Ir()}return!0}f.offset&&C(),y=!0},U,q,D,Y,$=function(){P(),U.isActive()&&U.vars.scrollY>l&&(f()>l?U.progress(1)&&f(l):U.resetTo("scrollY",l))};return h&&Fe.set(h,{y:"+=0"}),e.ignoreCheck=function(G){return as&&G.type==="touchmove"&&F(G)||g>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){y=!1;var G=g;g=tl((lt.visualViewport&&lt.visualViewport.scale||1)/m),U.pause(),G!==g&&kd(c,g>1.01?!0:n?!1:"x"),q=p(),D=f(),P(),T=Gs},e.onRelease=e.onGestureStart=function(G,le){if(f.offset&&C(),!le)Y.restart(!0);else{ot.cache++;var j=v(),I,re;n&&(I=p(),re=I+j*.05*-G.velocityX/.227,j*=Xg(p,I,re,or(c,On)),U.vars.scrollX=x(re)),I=f(),re=I+j*.05*-G.velocityY/.227,j*=Xg(f,I,re,or(c,on)),U.vars.scrollY=S(re),U.invalidate().duration(j).play(.01),(as&&U.vars.scrollY>=l||I>=l-1)&&Fe.to({},{onUpdate:$,duration:j})}o&&o(G)},e.onWheel=function(){U._ts&&U.pause(),Bn()-_>1e3&&(T=0,_=Bn())},e.onChange=function(G,le,j,I,re){if(Gs!==T&&P(),le&&n&&p(x(I[2]===le?q+(G.startX-G.x):p()+le-I[1])),j){f.offset&&C();var Ae=re[2]===j,Be=Ae?D+G.startY-G.y:f()+j-re[1],ne=S(Be);Ae&&Be!==ne&&(D+=ne-Be),f(ne)}(j||le)&&Ir()},e.onEnable=function(){kd(c,n?!1:"x"),it.addEventListener("refresh",$),vn(lt,"resize",$),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),M.enable()},e.onDisable=function(){kd(c,!0),xn(lt,"resize",$),it.removeEventListener("refresh",$),M.kill()},e.lockAxis=e.lockAxis!==!1,a=new Jt(e),a.iOS=as,as&&!f()&&f(1),as&&Fe.ticker.add(sr),Y=a._dc,U=Fe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:u_(f,f(),function(){return U.pause()})},onUpdate:Ir,onComplete:Y.vars.onComplete}),a};it.sort=function(r){if(kn(r))return at.sort(r);var e=lt.pageYOffset||0;return it.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+lt.innerHeight}),at.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};it.observe=function(r){return new Jt(r)};it.normalizeScroll=function(r){if(typeof r>"u")return Qn;if(r===!0&&Qn)return Qn.enable();if(r===!1){Qn&&Qn.kill(),Qn=r;return}var e=r instanceof Jt?r:UT(r);return Qn&&Qn.target===e.target&&Qn.kill(),Hs(e.target)&&(Qn=e),e};it.core={_getVelocityProp:Wu,_inputObserver:h_,_scrollers:ot,_proxies:Xi,bridge:{ss:function(){Li||Xs("scrollStart"),Li=Bn()},ref:function(){return Un}}};jg()&&Fe.registerPlugin(it)});function BT(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function kT(r,e,t,n,i){let s={move:r,variations:i};return e&&(s.suffix=e),t&&(s.nag=t),n!==null&&(s.comment=n),s}function zT(...r){let[e,...t]=r,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function VT(r,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:r,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function GT(r,e){function t(){this.constructor=r}t.prototype=e.prototype,r.prototype=new t}function Xo(r,e,t,n){var i=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Xo.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}function tp(r,e,t){return t=t||" ",r.length>e?r:(e-=r.length,t+=t.repeat(e),r+t.slice(0,e))}function HT(r,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:vt},s=vt,o="[",a='"',l="]",c=".",u="O-O-O",d="O-O",h="0-0-0",f="0-0",p="$",g="{",m="}",_=";",v="(",T=")",y="1-0",M="0-1",E="1/2-1/2",x="*",S=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,F=/^[.]/,U=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,D=/^[!?]/,Y=/^[^}]/,$=/^[^\r\n]/,G=/^[ \t\r\n]/,le=Xe("tag pair"),j=Re("[",!1),I=Re('"',!1),re=Re("]",!1),Ae=Xe("tag name"),Be=Ie([["a","z"],["A","Z"]],!1,!1),ne=Xe("tag value"),fe=Ie(['"'],!0,!1),we=Xe("move number"),Ee=Ie([["0","9"]],!1,!1),ve=Re(".",!1),De=Ie(["."],!1,!1),ft=Xe("standard algebraic notation"),Ce=Re("O-O-O",!1),Ge=Re("O-O",!1),Ne=Re("0-0-0",!1),ke=Re("0-0",!1),ct=Ie([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),tt=Ie(["+","#"],!1,!1),ee=Xe("suffix annotation"),je=Ie(["!","?"],!1,!1),bt=Xe("NAG"),mt=Re("$",!1),et=Xe("brace comment"),Tt=Re("{",!1),Ct=Ie(["}"],!0,!1),V=Re("}",!1),ht=Xe("rest of line comment"),ut=Re(";",!1),Ve=Ie(["\r",`
`],!0,!1),de=Xe("variation"),rt=Re("(",!1),Le=Re(")",!1),ze=Xe("game termination marker"),R=Re("1-0",!1),b=Re("0-1",!1),X=Re("1/2-1/2",!1),pe=Re("*",!1),ce=Xe("whitespace"),ge=Ie([" ","	","\r",`
`],!1,!1),be=function(A,k){return VT(A,k)},J=function(A){return Object.fromEntries(A)},oe=function(A,k){return[A,k]},_e=function(A,k){return{root:A,marker:k}},N=function(A,k){return zT(BT(A),...k.flat())},se=function(A,k,H,ae,ue){return kT(A,k,H,ae,ue)},ie=function(A){return A},ye=function(A){return A.replace(/[\r\n]+/g," ")},me=function(A){return A.trim()},Se=function(A){return A},z=function(A,k){return{result:A,comment:k}},L=e.peg$currPos|0,Z=[{line:1,column:1}],K=L,he=e.peg$maxFailExpected||[],O=e.peg$silentFails|0,xe;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=i[e.startRule]}function Re(A,k){return{type:"literal",text:A,ignoreCase:k}}function Ie(A,k,H){return{type:"class",parts:A,inverted:k,ignoreCase:H}}function Pt(){return{type:"end"}}function Xe(A){return{type:"other",description:A}}function Qe(A){var k=Z[A],H;if(k)return k;if(A>=Z.length)H=Z.length-1;else for(H=A;!Z[--H];);for(k=Z[H],k={line:k.line,column:k.column};H<A;)r.charCodeAt(H)===10?(k.line++,k.column=1):k.column++,H++;return Z[A]=k,k}function Ke(A,k,H){var ae=Qe(A),ue=Qe(k),Te={source:n,start:{offset:A,line:ae.line,column:ae.column},end:{offset:k,line:ue.line,column:ue.column}};return Te}function Me(A){L<K||(L>K&&(K=L,he=[]),he.push(A))}function wt(A,k,H){return new Xo(Xo.buildMessage(A,k),A,k,H)}function vt(){var A,k,H;return A=L,k=Lt(),H=kt(),A=be(k,H),A}function Lt(){var A,k,H;for(A=L,k=[],H=en();H!==t;)k.push(H),H=en();return H=W(),A=J(k),A}function en(){var A,k,H,ae,ue,Te,He;return O++,A=L,W(),r.charCodeAt(L)===91?(k=o,L++):(k=t,O===0&&Me(j)),k!==t?(W(),H=Ft(),H!==t?(W(),r.charCodeAt(L)===34?(ae=a,L++):(ae=t,O===0&&Me(I)),ae!==t?(ue=Bt(),r.charCodeAt(L)===34?(Te=a,L++):(Te=t,O===0&&Me(I)),Te!==t?(W(),r.charCodeAt(L)===93?(He=l,L++):(He=t,O===0&&Me(re)),He!==t?A=oe(H,ue):(L=A,A=t)):(L=A,A=t)):(L=A,A=t)):(L=A,A=t)):(L=A,A=t),O--,A===t&&O===0&&Me(le),A}function Ft(){var A,k,H;if(O++,A=L,k=[],H=r.charAt(L),S.test(H)?L++:(H=t,O===0&&Me(Be)),H!==t)for(;H!==t;)k.push(H),H=r.charAt(L),S.test(H)?L++:(H=t,O===0&&Me(Be));else k=t;return k!==t?A=r.substring(A,L):A=k,O--,A===t&&(k=t,O===0&&Me(Ae)),A}function Bt(){var A,k,H;for(O++,A=L,k=[],H=r.charAt(L),P.test(H)?L++:(H=t,O===0&&Me(fe));H!==t;)k.push(H),H=r.charAt(L),P.test(H)?L++:(H=t,O===0&&Me(fe));return A=r.substring(A,L),O--,k=t,O===0&&Me(ne),A}function kt(){var A,k,H;return A=L,k=En(),W(),H=te(),H===t&&(H=null),W(),A=_e(k,H),A}function En(){var A,k,H,ae;for(A=L,k=Dr(),k===t&&(k=null),H=[],ae=ar();ae!==t;)H.push(ae),ae=ar();return A=N(k,H),A}function ar(){var A,k,H,ae,ue,Te,He,nt;if(A=L,W(),Qt(),W(),k=zt(),k!==t){for(H=ti(),H===t&&(H=null),ae=[],ue=Lr();ue!==t;)ae.push(ue),ue=Lr();for(ue=W(),Te=Dr(),Te===t&&(Te=null),He=[],nt=B();nt!==t;)He.push(nt),nt=B();A=se(k,H,ae,Te,He)}else L=A,A=t;return A}function Qt(){var A,k,H,ae,ue,Te;for(O++,A=L,k=[],H=r.charAt(L),C.test(H)?L++:(H=t,O===0&&Me(Ee));H!==t;)k.push(H),H=r.charAt(L),C.test(H)?L++:(H=t,O===0&&Me(Ee));if(r.charCodeAt(L)===46?(H=c,L++):(H=t,O===0&&Me(ve)),H!==t){for(ae=W(),ue=[],Te=r.charAt(L),F.test(Te)?L++:(Te=t,O===0&&Me(De));Te!==t;)ue.push(Te),Te=r.charAt(L),F.test(Te)?L++:(Te=t,O===0&&Me(De));k=[k,H,ae,ue],A=k}else L=A,A=t;return O--,A===t&&(k=t,O===0&&Me(we)),A}function zt(){var A,k,H,ae,ue,Te;if(O++,A=L,k=L,r.substr(L,5)===u?(H=u,L+=5):(H=t,O===0&&Me(Ce)),H===t&&(r.substr(L,3)===d?(H=d,L+=3):(H=t,O===0&&Me(Ge)),H===t&&(r.substr(L,5)===h?(H=h,L+=5):(H=t,O===0&&Me(Ne)),H===t&&(r.substr(L,3)===f?(H=f,L+=3):(H=t,O===0&&Me(ke)),H===t))))if(H=L,ae=r.charAt(L),S.test(ae)?L++:(ae=t,O===0&&Me(Be)),ae!==t){if(ue=[],Te=r.charAt(L),U.test(Te)?L++:(Te=t,O===0&&Me(ct)),Te!==t)for(;Te!==t;)ue.push(Te),Te=r.charAt(L),U.test(Te)?L++:(Te=t,O===0&&Me(ct));else ue=t;ue!==t?(ae=[ae,ue],H=ae):(L=H,H=t)}else L=H,H=t;return H!==t?(ae=r.charAt(L),q.test(ae)?L++:(ae=t,O===0&&Me(tt)),ae===t&&(ae=null),H=[H,ae],k=H):(L=k,k=t),k!==t?A=r.substring(A,L):A=k,O--,A===t&&(k=t,O===0&&Me(ft)),A}function ti(){var A,k,H;for(O++,A=L,k=[],H=r.charAt(L),D.test(H)?L++:(H=t,O===0&&Me(je));H!==t;)k.push(H),k.length>=2?H=t:(H=r.charAt(L),D.test(H)?L++:(H=t,O===0&&Me(je)));return k.length<1?(L=A,A=t):A=k,O--,A===t&&(k=t,O===0&&Me(ee)),A}function Lr(){var A,k,H,ae,ue;if(O++,A=L,W(),r.charCodeAt(L)===36?(k=p,L++):(k=t,O===0&&Me(mt)),k!==t){if(H=L,ae=[],ue=r.charAt(L),C.test(ue)?L++:(ue=t,O===0&&Me(Ee)),ue!==t)for(;ue!==t;)ae.push(ue),ue=r.charAt(L),C.test(ue)?L++:(ue=t,O===0&&Me(Ee));else ae=t;ae!==t?H=r.substring(H,L):H=ae,H!==t?A=ie(H):(L=A,A=t)}else L=A,A=t;return O--,A===t&&O===0&&Me(bt),A}function Dr(){var A;return A=Yi(),A===t&&(A=w()),A}function Yi(){var A,k,H,ae,ue;if(O++,A=L,r.charCodeAt(L)===123?(k=g,L++):(k=t,O===0&&Me(Tt)),k!==t){for(H=L,ae=[],ue=r.charAt(L),Y.test(ue)?L++:(ue=t,O===0&&Me(Ct));ue!==t;)ae.push(ue),ue=r.charAt(L),Y.test(ue)?L++:(ue=t,O===0&&Me(Ct));H=r.substring(H,L),r.charCodeAt(L)===125?(ae=m,L++):(ae=t,O===0&&Me(V)),ae!==t?A=ye(H):(L=A,A=t)}else L=A,A=t;return O--,A===t&&(k=t,O===0&&Me(et)),A}function w(){var A,k,H,ae,ue;if(O++,A=L,r.charCodeAt(L)===59?(k=_,L++):(k=t,O===0&&Me(ut)),k!==t){for(H=L,ae=[],ue=r.charAt(L),$.test(ue)?L++:(ue=t,O===0&&Me(Ve));ue!==t;)ae.push(ue),ue=r.charAt(L),$.test(ue)?L++:(ue=t,O===0&&Me(Ve));H=r.substring(H,L),A=me(H)}else L=A,A=t;return O--,A===t&&(k=t,O===0&&Me(ht)),A}function B(){var A,k,H,ae;return O++,A=L,W(),r.charCodeAt(L)===40?(k=v,L++):(k=t,O===0&&Me(rt)),k!==t?(H=En(),H!==t?(W(),r.charCodeAt(L)===41?(ae=T,L++):(ae=t,O===0&&Me(Le)),ae!==t?A=Se(H):(L=A,A=t)):(L=A,A=t)):(L=A,A=t),O--,A===t&&O===0&&Me(de),A}function te(){var A,k,H;return O++,A=L,r.substr(L,3)===y?(k=y,L+=3):(k=t,O===0&&Me(R)),k===t&&(r.substr(L,3)===M?(k=M,L+=3):(k=t,O===0&&Me(b)),k===t&&(r.substr(L,7)===E?(k=E,L+=7):(k=t,O===0&&Me(X)),k===t&&(r.charCodeAt(L)===42?(k=x,L++):(k=t,O===0&&Me(pe))))),k!==t?(W(),H=Dr(),H===t&&(H=null),A=z(k,H)):(L=A,A=t),O--,A===t&&(k=t,O===0&&Me(ze)),A}function W(){var A,k;for(O++,A=[],k=r.charAt(L),G.test(k)?L++:(k=t,O===0&&Me(ge));k!==t;)A.push(k),k=r.charAt(L),G.test(k)?L++:(k=t,O===0&&Me(ge));return O--,k=t,O===0&&Me(ce),A}if(xe=s(),e.peg$library)return{peg$result:xe,peg$currPos:L,peg$FAILED:t,peg$maxFailExpected:he,peg$maxFailPos:K};if(xe!==t&&L===r.length)return xe;throw xe!==t&&L<r.length&&Me(Pt()),wt(he,K<r.length?r.charAt(K):null,K<r.length?Ke(K,K+1):Ke(K,K))}function np(r,e){return(r<<e|r>>64n-e)&0xffffffffffffffffn}function d_(r,e){return r*e&hh}function WT(r){return function(){let e=BigInt(r&hh),t=BigInt(r>>64n&hh),n=d_(np(d_(e,5n),7n),9n);return t^=e,e=(np(e,24n)^t^t<<16n)&hh,t=np(t,37n),r=t<<64n|e,n}}function Ys(r){return r>>4}function pl(r){return r&15}function __(r){return"0123456789".indexOf(r)!==-1}function yn(r){let e=pl(r),t=Ys(r);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function fl(r){return r===zn?Ti:zn}function sw(r){let e=r.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<i.length;o++){let a=0,l=!1;for(let c=0;c<i[o].length;c++)if(__(i[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(i[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of s){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(i[0]+i[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function ow(r,e){let t=r.from,n=r.to,i=r.piece,s=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,d=e[l].to,h=e[l].piece;i===h&&t!==u&&n===d&&(s++,Ys(t)===Ys(u)&&o++,pl(t)===pl(u)&&a++)}return s>0?o>0&&a>0?yn(t):a>0?yn(t).charAt(1):yn(t).charAt(0):""}function us(r,e,t,n,i,s=void 0,o=Je.NORMAL){let a=Ys(n);if(i===ln&&(a===ew||a===iw))for(let l=0;l<m_.length;l++){let c=m_[l];r.push({color:e,from:t,to:n,piece:i,captured:s,promotion:c,flags:o|Je.PROMOTION})}else r.push({color:e,from:t,to:n,piece:i,captured:s,flags:o})}function g_(r){let e=r.charAt(0);return e>="a"&&e<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:ln:(e=e.toLowerCase(),e==="o"?dn:e)}function ap(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var hh,ph,XT,qT,YT,ip,zn,Ti,ln,lp,fh,dl,hs,dn,rp,Wo,wn,qs,Je,cp,$T,KT,Ye,sp,p_,ZT,JT,QT,jT,m_,ew,tw,nw,iw,uh,cs,rw,op,dh,x_=Hn(()=>{GT(Xo,Error);Xo.prototype.format=function(r){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<r.length;n++)if(r[n].source===this.location.source){t=r[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,o=this.location.source+":"+s.line+":"+s.column;if(t){var a=this.location.end,l=tp("",s.line.toString().length," "),c=t[i.line-1],u=i.line===a.line?a.column:c.length+1,d=u-i.column||1;e+=`
 --> `+o+`
`+l+` |
`+s.line+" | "+c+`
`+l+" | "+tp("",i.column-1," ")+tp("",d,"^")}else e+=`
 at `+o}return e};Xo.buildMessage=function(r,e){var t={literal:function(c){return'"'+i(c.text)+'"'},class:function(c){var u=c.parts.map(function(d){return Array.isArray(d)?s(d[0])+"-"+s(d[1]):s(d)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function i(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function s(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),d,h;if(u.sort(),u.length>0){for(d=1,h=1;d<u.length;d++)u[d-1]!==u[d]&&(u[h]=u[d],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+i(c)+'"':"end of input"}return"Expected "+a(r)+" but "+l(e)+" found."};hh=0xffffffffffffffffn;ph=WT(0xa187eb39cdcaed8f31c4b365b102e01en),XT=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ph()))),qT=Array.from({length:8},()=>ph()),YT=Array.from({length:16},()=>ph()),ip=ph(),zn="w",Ti="b",ln="p",lp="n",fh="b",dl="r",hs="q",dn="k",rp="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Wo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:i,from:s,to:o,flags:a,captured:l,promotion:c}=t,u=yn(s),d=yn(o);this.color=n,this.piece=i,this.from=u,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in Je)Je[h]&a&&(this.flags+=qs[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(qs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(qs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(qs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(qs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(qs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(qs.BIG_PAWN)>-1}},wn=-1,qs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Je={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},cp={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},$T={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},KT={...cp,...$T},Ye={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},sp={b:[16,32,17,15],w:[-16,-32,-17,-15]},p_={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},ZT=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],JT=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],QT={p:1,n:2,b:4,r:8,q:16,k:32},jT="pnbrqkPNBRQK",m_=[lp,fh,dl,hs],ew=7,tw=6,nw=1,iw=0,uh={[dn]:Je.KSIDE_CASTLE,[hs]:Je.QSIDE_CASTLE},cs={w:[{square:Ye.a1,flag:Je.QSIDE_CASTLE},{square:Ye.h1,flag:Je.KSIDE_CASTLE}],b:[{square:Ye.a8,flag:Je.QSIDE_CASTLE},{square:Ye.h8,flag:Je.KSIDE_CASTLE}]},rw={b:nw,w:tw},op="--";dh=class{_board=new Array(128);_turn=zn;_header={};_kings={w:wn,b:wn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=rp,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:wn,b:wn},this._turn=zn,this._castling={w:0,b:0},this._epSquare=wn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...KT},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let a=["-","-","0","1"];e=i.concat(a.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:a,error:l}=sw(e);if(!a)throw new Error(l)}let s=i[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<s.length;a++){let l=s.charAt(a);if(l==="/")o+=8;else if(__(l))o+=parseInt(l,10);else{let c=l<"a"?zn:Ti;this._put({type:l.toLowerCase(),color:c},yn(o)),o++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=Je.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=Je.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=Je.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=Je.QSIDE_CASTLE),this._epSquare=i[3]==="-"?wn:Ye[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=Ye.a8;o<=Ye.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===zn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==Ye.h1&&(n+="/"),t=0,o+=8)}let i="";this._castling[zn]&Je.KSIDE_CASTLE&&(i+="K"),this._castling[zn]&Je.QSIDE_CASTLE&&(i+="Q"),this._castling[Ti]&Je.KSIDE_CASTLE&&(i+="k"),this._castling[Ti]&Je.QSIDE_CASTLE&&(i+="q"),i=i||"-";let s="-";if(this._epSquare!==wn)if(e)s=yn(this._epSquare);else{let o=this._epSquare+(this._turn===zn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===ln){this._makeMove({color:c,from:l,to:this._epSquare,piece:ln,captured:ln,flags:Je.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){s=yn(this._epSquare);break}}}}return[n,this._turn,i,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return XT[i][s][e]}_epKey(){return this._epSquare===wn?0n:qT[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return YT[e]}_computeHash(){let e=0n;for(let t=Ye.a8;t<=Ye.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ip),e}_updateSetup(e){this._history.length>0||(e!==rp?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(rp)}get(e){return this._board[Ye[e]]}findPiece(e){let t=[];for(let n=Ye.a8;n<=Ye.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(yn(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(jT.indexOf(e.toLowerCase())===-1||!(n in Ye))return!1;let i=Ye[n];if(e==dn&&!(this._kings[t]==wn||this._kings[t]==i))return!1;let s=this._board[i];return s&&s.type===dn&&(this._kings[s.color]=wn),this._set(i,{type:e,color:t}),e===dn&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(Ye[e]),t&&t.type===dn&&(this._kings[t.color]=wn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[Ye.e1]?.type===dn&&this._board[Ye.e1]?.color===zn,t=this._board[Ye.e8]?.type===dn&&this._board[Ye.e8]?.color===Ti;(!e||this._board[Ye.a1]?.type!==dl||this._board[Ye.a1]?.color!==zn)&&(this._castling.w&=-65),(!e||this._board[Ye.h1]?.type!==dl||this._board[Ye.h1]?.color!==zn)&&(this._castling.w&=-33),(!t||this._board[Ye.a8]?.type!==dl||this._board[Ye.a8]?.color!==Ti)&&(this._castling.b&=-65),(!t||this._board[Ye.h8]?.type!==dl||this._board[Ye.h8]?.color!==Ti)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===wn)return;let e=this._epSquare+(this._turn===zn?-16:16),t=this._epSquare+(this._turn===zn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==fl(this._turn)||this._board[t]?.type!==ln){this._hash^=this._epKey(),this._epSquare=wn;return}let i=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===ln;n.some(i)||(this._hash^=this._epKey(),this._epSquare=wn)}_attacked(e,t,n){let i=[];for(let s=Ye.a8;s<=Ye.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;let o=this._board[s],a=s-t;if(a===0)continue;let l=a+119;if(ZT[l]&QT[o.type]){if(o.type===ln){if(a>0&&o.color===zn||a<=0&&o.color===Ti)if(n)i.push(yn(s));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){i.push(yn(s));continue}else return!0;let c=JT[l],u=s+c,d=!1;for(;u!==t;){if(this._board[u]!=null){d=!0;break}u+=c}if(!d)if(n){i.push(yn(s));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,Ye[e],!0):this._attacked(this._turn,Ye[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(fl(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ye[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let s=Ye.a8;s<=Ye.h1;s++){if(i=(i+1)%2,s&136){s+=7;continue}let o=this._board[s];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===fh&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[fh]===1||e[lp]===1))return!0;if(n===e[fh]+2){let s=0,o=t.length;for(let a=0;a<o;a++)s+=t[a];if(s===0||s===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(s=>new Wo(this,s)):i.map(s=>this._moveToSan(s,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,s=t?.toLowerCase(),o=[],a=this._turn,l=fl(a),c=Ye.a8,u=Ye.h1,d=!1;if(i)if(i in Ye)c=u=Ye[i],d=!0;else return[];for(let f=c;f<=u;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:p}=this._board[f],g;if(p===ln){if(s&&s!==p)continue;g=f+sp[a][0],this._board[g]||(us(o,a,f,g,ln),g=f+sp[a][1],rw[a]===Ys(f)&&!this._board[g]&&us(o,a,f,g,ln,void 0,Je.BIG_PAWN));for(let m=2;m<4;m++)g=f+sp[a][m],!(g&136)&&(this._board[g]?.color===l?us(o,a,f,g,ln,this._board[g].type,Je.CAPTURE):g===this._epSquare&&us(o,a,f,g,ln,ln,Je.EP_CAPTURE))}else{if(s&&s!==p)continue;for(let m=0,_=p_[p].length;m<_;m++){let v=p_[p][m];for(g=f;g+=v,!(g&136);){if(!this._board[g])us(o,a,f,g,p);else{if(this._board[g].color===a)break;us(o,a,f,g,p,this._board[g].type,Je.CAPTURE);break}if(p===lp||p===dn)break}}}}if((s===void 0||s===dn)&&(!d||u===this._kings[a])){if(this._castling[a]&Je.KSIDE_CASTLE){let f=this._kings[a],p=f+2;!this._board[f+1]&&!this._board[p]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f+1)&&!this._attacked(l,p)&&us(o,a,this._kings[a],p,dn,void 0,Je.KSIDE_CASTLE)}if(this._castling[a]&Je.QSIDE_CASTLE){let f=this._kings[a],p=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,f-1)&&!this._attacked(l,p)&&us(o,a,this._kings[a],p,dn,void 0,Je.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let h=[];for(let f=0,p=o.length;f<p;f++)this._makeMove(o[f]),this._isKingAttacked(a)||h.push(o[f]),this._undoMove();return h}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(op,t);else if(typeof e=="object"){let s=this._moves();for(let o=0,a=s.length;o<a;o++)if(e.from===yn(s[o].from)&&e.to===yn(s[o].to)&&(!("promotion"in s[o])||e.promotion===s[o].promotion)){n=s[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&Je.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Wo(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=fl(t);if(this._push(e),e.flags&Je.NULL_MOVE){t===Ti&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=wn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&Je.EP_CAPTURE&&(this._turn===Ti?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===dn){if(this._kings[t]=e.to,e.flags&Je.KSIDE_CASTLE){let i=e.to-1,s=e.to+1;this._movePiece(s,i)}else if(e.flags&Je.QSIDE_CASTLE){let i=e.to+1,s=e.to-2;this._movePiece(s,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,s=cs[t].length;i<s;i++)if(e.from===cs[t][i].square&&this._castling[t]&cs[t][i].flag){this._castling[t]^=cs[t][i].flag;break}}if(this._castling[n]){for(let i=0,s=cs[n].length;i<s;i++)if(e.to===cs[n][i].square&&this._castling[n]&cs[n][i].flag){this._castling[n]^=cs[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&Je.BIG_PAWN){let i;t===Ti?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===ln&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===ln&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=wn}else this._epSquare=wn;e.piece===ln?this._halfMoves=0:e.flags&(Je.CAPTURE|Je.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Ti&&this._moveNumber++,this._turn=n,this._hash^=ip}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Wo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ip;let n=this._turn,i=fl(n);if(t.flags&Je.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&Je.EP_CAPTURE){let s;n===Ti?s=t.to-16:s=t.to+16,this._set(s,{type:ln,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(Je.KSIDE_CASTLE|Je.QSIDE_CASTLE)){let s,o;t.flags&Je.KSIDE_CASTLE?(s=t.to+1,o=t.to-1):(s=t.to-2,o=t.to+1),this._movePiece(o,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let s=h=>{let f=this._comments[this.fen()];if(typeof f<"u"){let p=h.length>0?" ":"";h=`${h}${p}{${f}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(s(""));o.length>0;){l=s(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(s(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,f){for(let p of f.split(" "))if(p){if(h+p.length>t){for(;c();)h--;n.push(e),h=0}n.push(p),h+=p.length,n.push(" "),h++}return c()&&h--,h},d=0;for(let h=0;h<a.length;h++){if(d+a[h].length>t&&a[h].includes("{")){d=u(d,a[h]);continue}d+a[h].length>t&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):h!==0&&(n.push(" "),d++),n.push(a[h]),d+=a[h].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??cp[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=cp[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=HT(e);this.reset();let s=i.headers,o="";for(let c in s)c.toLowerCase()==="fen"&&(o=s[c]),this.header(c,s[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let a=i.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=i.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&Je.KSIDE_CASTLE)n="O-O";else if(e.flags&Je.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&Je.NULL_MOVE)return op;if(e.piece!==ln){let i=ow(e,t);n+=e.piece.toUpperCase()+i}e.flags&(Je.CAPTURE|Je.EP_CAPTURE)&&(e.piece===ln&&(n+=yn(e.from)[0]),n+="x"),n+=yn(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=ap(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==op)return{color:this._turn,from:0,to:0,piece:"k",flags:Je.NULL_MOVE};let i=g_(n),s=this._moves({legal:!0,piece:i});for(let h=0,f=s.length;h<f;h++)if(n===ap(this._moveToSan(s[h],s)))return s[h];if(t)return null;let o,a,l,c,u,d=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(d=!0))),i=g_(n),s=this._moves({legal:!0,piece:o||i}),!c)return null;for(let h=0,f=s.length;h<f;h++)if(l){if((!o||o.toLowerCase()==s[h].piece)&&Ye[l]==s[h].from&&Ye[c]==s[h].to&&(!u||u.toLowerCase()==s[h].promotion))return s[h];if(d){let p=yn(s[h].from);if((!o||o.toLowerCase()==s[h].piece)&&Ye[c]==s[h].to&&(l==p[0]||l==p[1])&&(!u||u.toLowerCase()==s[h].promotion))return s[h]}}else if(n===ap(this._moveToSan(s[h],s)).replace("x",""))return s[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ye.a8;t<=Ye.h1;t++){if(pl(t)===0&&(e+=" "+"87654321"[Ys(t)]+" |"),this._board[t]){let n=this._board[t].type,s=this._board[t].color===zn?n.toUpperCase():n.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let s=0,o=t.length;s<o;s++)this._makeMove(t[s]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=Ye.a8;n<=Ye.h1;n++)this._board[n]==null?t.push(null):t.push({square:yn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ye){let t=Ye[e];return(Ys(t)+pl(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new Wo(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[dn,hs])t[i]!==void 0&&(t[i]?this._castling[e]|=uh[i]:this._castling[e]&=~uh[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[dn]===void 0||t[dn]===n[dn])&&(t[hs]===void 0||t[hs]===n[hs])}getCastlingRights(e){return{[dn]:(this._castling[e]&uh[dn])!==0,[hs]:(this._castling[e]&uh[hs])!==0}}moveNumber(){return this._moveNumber}}});function v_(r=aw){let e=new dh,t=[],n={};for(let a of e.board())for(let l of a){if(!l)continue;let c=`${l.color}${l.type.toUpperCase()}-${l.square}`;t.push({id:c,type:l.type,color:l.color,start:l.square}),n[l.square]=c}let i=()=>{let a={};for(let l of t)a[l.id]=null;for(let[l,c]of Object.entries(n))a[c]=l;return a},s=[i()],o=[];for(let a of r){let l;try{l=e.move(a)}catch{throw new Error(`[blitz-chess] Illegal move "${a}" at ply ${o.length+1}`)}let c=[],u=null;if(l.captured){let h=l.flags.includes("e")?l.to[0]+l.from[1]:l.to;u=n[h],delete n[h]}let d=n[l.from];if(delete n[l.from],n[l.to]=d,c.push({id:d,from:l.from,to:l.to}),l.flags.includes("k")||l.flags.includes("q")){let h=l.from[1],[f,p]=l.flags.includes("k")?["h","f"]:["a","d"],g=n[f+h];delete n[f+h],n[p+h]=g,c.push({id:g,from:f+h,to:p+h})}l.promotion&&(c[0].promotion=l.promotion),o.push({san:l.san,piece:l.piece,color:l.color,movers:c,captured:u,check:e.inCheck(),mate:e.isCheckmate()}),s.push(i())}if(!e.isCheckmate())throw new Error("[blitz-chess] Game did not end in checkmate");return{pieces:t,states:s,plies:o}}function Di(r){let e=lw.indexOf(r[0]),t=parseInt(r[1],10)-1;return[e-3.5,3.5-t]}var aw,lw,mh=Hn(()=>{x_();aw=["e4","e5","Nf3","Nc6","Bc4","Nf6","d4","exd4","O-O","Be7","Nxd4","O-O","Nc3","Nxd4","Qxd4","d6","Bf4","Re8","Rad1","Nd7","Qd5","Nb6","Qxf7+","Kh8","Be5","dxe5","Rxd8","Rxd8","Qxe7","Bf5","exf5","Rd6","Be6","Rc6","f6","Rg8","fxg7+","Rxg7","Qe8+","Rg8","Qxg8#"],lw="abcdefgh"});function xh(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function b_(r,e=8,t=!1){let n=[],i=r.length,s=a=>t?r[(a+i)%i]:r[Math.max(0,Math.min(i-1,a))],o=t?i:i-1;for(let a=0;a<o;a++){let l=s(a-1),c=s(a),u=s(a+1),d=s(a+2);for(let h=0;h<e;h++){let f=h/e,p=f*f,g=p*f,m=_=>.5*(2*c[_]+(-l[_]+u[_])*f+(2*l[_]-5*c[_]+4*u[_]-d[_])*p+(-l[_]+3*c[_]-3*u[_]+d[_])*g);n.push([m(0),m(1)])}}return t||n.push(r[i-1]),n}function Ni(r,{sub:e=10,reject:t=null}={}){let n=b_(r,e),i=[],s=0;for(let o=0;o<n.length-1;o++){let[a,l]=n[o],[c,u]=n[o+1],d=c-a,h=u-l,f=Math.hypot(d,h)||1e-6,p=Math.PI*(l+u)*f+1e-7;s+=p,i.push({y0:a,r0:l,dy:d,dr:h,nR:d/f,nY:-h/f,acc:s})}return{kind:"lathe",prof:n,reject:t,area:()=>s,sample(o){let a=o()*s,l=0,c=i.length-1;for(;l<c;){let T=l+c>>1;i[T].acc<a?l=T+1:c=T}let u=i[l],d=o(),h=u.y0+u.dy*d,f=Math.max(0,u.r0+u.dr*d),p=o()*Math.PI*2,g=Math.cos(p),m=Math.sin(p),_=g*f,v=m*f;return t&&t(_,h,v)?null:[_,h,v,g*u.nR,u.nY,m*u.nR]}}}function cw(r,e,t,n=1){let i=Math.PI*(t*t-e*e);return{area:()=>i,sample(s){let o=Math.sqrt(e*e+s()*(t*t-e*e)),a=s()*Math.PI*2;return[Math.cos(a)*o,r,Math.sin(a)*o,0,n,0]}}}function ml(r,e,t,n,i,s,o=null){let a=4*Math.PI*Math.pow((Math.pow(n*i,1.6)+Math.pow(n*s,1.6)+Math.pow(i*s,1.6))/3,.625);return{kind:"ellipsoid",c:[r,e,t],r:[n,i,s],reject:o,area:()=>a,sample(l){let c=l()*2-1,u=l()*Math.PI*2,d=Math.sqrt(1-c*c),h=Math.cos(u)*d,f=c,p=Math.sin(u)*d,g=r+h*n,m=e+f*i,_=t+p*s;if(o&&o(g,m,_))return null;let v=new Q(h/n,f/i,p/s).normalize();return[g,m,_,v.x,v.y,v.z]}}}function y_(r,e,t,n,i,s){let o=[i*s,i*s,n*s,n*s,n*i,n*i],a=o.reduce((l,c)=>l+c,0);return{area:()=>2*a,sample(l){let c=l()*a,u=0;for(;c>o[u];)c-=o[u],u++;let d=l()-.5,h=l()-.5,f=u%2?.5:-.5;return u<2?[r+f*n,e+d*i,t+h*s,Math.sign(f),0,0]:u<4?[r+d*n,e+f*i,t+h*s,0,Math.sign(f),0]:[r+d*n,e+h*i,t+f*s,0,0,Math.sign(f)]}}}function uw(r,e,t,n,i,s=5,o=.3){let a=h=>{let f=Math.PI*2/s;return(h%f+f)%f<o},l=2*Math.PI*(t+n)*(e-r),c=Math.PI*(n*n-t*t),u=s*2*(n-t)*(e-i),d=l+c+u;return{area:()=>d,sample(h){let f=h()*d;if(f<l){let M=h()<n/(t+n),E=M?n:t,x=h()*Math.PI*2,S=r+h()*(e-r);if(S>i&&a(x))return null;let P=M?1:-1;return[Math.cos(x)*E,S,Math.sin(x)*E,Math.cos(x)*P,0,Math.sin(x)*P]}if(f<l+c){let M=Math.sqrt(t*t+h()*(n*n-t*t)),E=h()*Math.PI*2,x=!a(E);return[Math.cos(E)*M,x?e:i,Math.sin(E)*M,0,1,0]}let p=Math.PI*2/s,g=Math.floor(h()*s),m=h()<.5?0:o,_=g*p+m,v=t+h()*(n-t),T=i+h()*(e-i),y=m===0?1:-1;return[Math.cos(_)*v,T,Math.sin(_)*v,-Math.sin(_)*y,0,Math.cos(_)*y]}}}function hw(r,e,{bevel:t=.1,reject:n=null,gradBias:i=!0}={}){let s=1/0,o=-1/0,a=1/0,l=-1/0;for(let[p,g]of r)s=Math.min(s,p),o=Math.max(o,p),a=Math.min(a,g),l=Math.max(l,g);let c=(p,g)=>{let m=!1;for(let _=0,v=r.length-1;_<r.length;v=_++){let[T,y]=r[_],[M,E]=r[v];y>g!=E>g&&p<(M-T)*(g-y)/(E-y)+T&&(m=!m)}return m},u=(p,g)=>{let m=1/0;for(let _=0,v=r.length-1;_<r.length;v=_++){let[T,y]=r[v],[M,E]=r[_],x=M-T,S=E-y,P=Math.max(0,Math.min(1,((p-T)*x+(g-y)*S)/(x*x+S*S)));m=Math.min(m,Math.hypot(p-T-x*P,g-y-S*P))}return m},d=(p,g)=>{let m=Math.min(1,u(p,g)/t);return e(p,g)*Math.sqrt(1-(1-m)*(1-m))},h=0;for(let p=0,g=r.length-1;p<r.length;g=p++)h+=(r[g][0]+r[p][0])*(r[g][1]-r[p][1]);h=Math.abs(h/2)*2.6;let f=.004;return{area:()=>h,h:d,inside:c,sample(p){for(let g=0;g<30;g++){let m=s+p()*(o-s),_=a+p()*(l-a);if(!c(m,_))continue;let v=d(m,_),T=(d(m+f,_)-d(m-f,_))/(2*f),y=(d(m,_+f)-d(m,_-f))/(2*f);if(i){let S=Math.sqrt(1+T*T+y*y);if(p()*4>S)continue}let M=p()<.5?1:-1,E=M*v;if(n&&n(m,_,E))continue;let x=new Q(-T*M,-y*M,1*M).normalize();return[m,_,E,x.x*M*M,x.y,x.z]}return null}}}function _h(r,e,t=1,n=.002){return{area:()=>t,sample(i){let s=i(),[o,a]=r(s);if(!e.inside(o,a))return null;let l=i()<.5?1:-1,c=l*Math.max(0,e.h(o,a)-n);return[o+(i()-.5)*.004,a+(i()-.5)*.004,c,0,0,l]}}}function S_(r,e,t,n,i,s=0){return{area:()=>i,sample(o){let a=o()*Math.PI*2,l=r+Math.cos(a)*t,c=e+Math.sin(a)*t,u=s||(o()<.5?1:-1);return[l,c,u*n.h(l,c),0,0,u]}}}function fw(r){let e=r();return e<.7?0:e<.9?1:e<.955?2:3}function T_(r,e,t){let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*4),o=new Float32Array(e),a=new Float32Array(e),l=new Float32Array(e),c=new Q;for(let d=0;d<e;d++){let h=r[d],f=(t()-.5)*.006;n.set([h[0]+h[3]*f,h[1]+h[4]*f,h[2]+h[5]*f],d*3),i.set([h[3],h[4],h[5]],d*3),c.set(t()-.5,t()*.9+.1,t()-.5).normalize(),s.set([c.x,c.y,c.z,t()],d*4),o[d]=fw(t),a[d]=Math.min(1.7,.55+Math.pow(t(),2.2)*1.1),l[d]=t()}let u=new rn;return u.setAttribute("position",new St(n,3)),u.setAttribute("normal",new St(i,3)),u.setAttribute("aRand",new St(s,4)),u.setAttribute("aKind",new St(o,1)),u.setAttribute("aSize",new St(a,1)),u.setAttribute("aTone",new St(l,1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1.5,u}function pw(r,e,t,n){let i=r.prof,s=[0];for(let c=1;c<i.length;c++)s.push(s[c-1]+Math.hypot(i[c][0]-i[c-1][0],i[c][1]-i[c-1][1]));let o=s[s.length-1],a=Math.max(1,Math.round(o/(e*.88))),l=0;for(let c=0;c<=a;c++){let u=c/a*o;for(;l<i.length-2&&s[l+1]<u;)l++;let d=(u-s[l])/Math.max(1e-9,s[l+1]-s[l]),[h,f]=i[l],[p,g]=i[l+1],m=h+(p-h)*d,_=f+(g-f)*d,v=p-h,T=g-f,y=Math.hypot(v,T)||1,M=v/y,E=-T/y,x=Math.max(1,Math.round(2*Math.PI*_/e));if(_<e*.3){t.push([0,m,0,0,Math.sign(E)||1,0,0,1]);continue}let S=c%2*.5,P=Math.abs(T/Math.max(1e-6,Math.abs(v)+Math.abs(T)))>.55&&_>.15;for(let C=0;C<x;C++){let F=(C+S)/x*Math.PI*2+(n()-.5)*.08/x,U=Math.cos(F),q=Math.sin(F),D=U*_,Y=q*_;if(r.reject&&r.reject(D,m,Y))continue;let $=0;Math.abs(E)<.55&&C%4===0&&c%2===0?$=1:P&&C%6===0&&($=2),t.push([D,m,Y,U*M,E,q*M,$,1])}}}function mw(r,e,t){let[n,i,s]=r.c,[o,a,l]=r.r,c=Math.max(12,Math.round(r.area()/(e*e*.92)));for(let u=0;u<c;u++){let d=1-2*(u+.5)/c,h=Math.sqrt(1-d*d),f=dw*u,p=Math.cos(f)*h,g=Math.sin(f)*h,m=n+p*o,_=i+d*a,v=s+g*l;if(r.reject&&r.reject(m,_,v))continue;let T=new Q(p/o,d/a,g/l).normalize();t.push([m,_,v,T.x,T.y,T.z,u%11===0?2:0,1])}}function gw(r,e,t){let n=Math.round(2*Math.PI*r.r/(e*.45));for(let i=0;i<n;i++){let s=i/n*Math.PI*2,o=Math.cos(s),a=Math.sin(s);t.push([o*r.r,r.y,a*r.r,o,0,a,0,.9])}}function _w(r,e,t){let n=Math.hypot(r.y1-r.y0,r.r1-r.r0),i=Math.round(n/(e*.5));for(let s=0;s<r.flutes;s++){let o=s/r.flutes*Math.PI*2,a=Math.cos(o),l=Math.sin(o);for(let c=0;c<=i;c++){let u=c/i,d=r.y0+(r.y1-r.y0)*u,h=r.r0+(r.r1-r.r0)*u+.003;t.push([a*h,d,l*h,a,.4,l,c%3===0?1:0,.9])}}}function xw(r,e){let t=up.q(!0),n=g=>{let m=[];for(let _ of t)_.kind==="lathe"?pw(_,g,m,e):_.kind==="ellipsoid"?mw(_,g,m):_.kind==="ring"?gw(_,g,m):_.kind==="flutes"&&_w(_,g,m);return m},i=.012,s=n(i);i*=Math.sqrt(s.length/r),s=n(i);let o=s.length,a=new Float32Array(o*3),l=new Float32Array(o*3),c=new Float32Array(o*4),u=new Float32Array(o),d=new Float32Array(o),h=new Float32Array(o),f=new Q;for(let g=0;g<o;g++){let m=s[g],_=(e()-.5)*i*.12;a.set([m[0]+m[3]*_,m[1]+m[4]*_,m[2]+m[5]*_],g*3),l.set([m[3],m[4],m[5]],g*3),f.set(e()-.5,e()*.9+.1,e()-.5).normalize(),c.set([f.x,f.y,f.z,e()],g*4),u[g]=m[6],d[g]=m[6]===1?.95:.9+e()*.14,h[g]=.7+.3*m[7]*e()}let p=new rn;return p.setAttribute("position",new St(a,3)),p.setAttribute("normal",new St(l,3)),p.setAttribute("aRand",new St(c,4)),p.setAttribute("aKind",new St(u,1)),p.setAttribute("aSize",new St(d,1)),p.setAttribute("aTone",new St(h,1)),p.computeBoundingSphere(),p.boundingSphere.radius+=1.5,p}function w_(r=1,e=1858){let t={},n=e;for(let i of["p","r","n","b","q","k","Q"]){let s=xh(n++*7919);if(i==="Q"){t.Q=xw(Math.round(M_.Q*r),s);continue}let o=up[i](),a=o.map(h=>h.area()),l=a.reduce((h,f)=>h+f,0),c=Math.max(400,Math.round(M_[i]*r)),u=[],d=0;for(;u.length<c&&d++<c*40;){let h=s()*l,f=0;for(;h>a[f]&&f<o.length-1;)h-=a[f],f++;let p=o[f].sample(s);p&&u.push(p)}t[i]=T_(u,u.length,s)}return t}function E_(r,e=26e3,t=4242){let n=xh(t),i=up[r](!0),s=i.map(d=>d.area()),o=s.reduce((d,h)=>d+h,0),a=[],l=0;for(;a.length<e&&l++<e*40;){let d=n()*o,h=0;for(;d>s[h]&&h<i.length-1;)d-=s[h],h++;let f=i[h].sample(n);f&&a.push(f)}let c=T_(a,a.length,n),u=c.getAttribute("aSize");for(let d=0;d<u.count;d++)u.array[d]=.85+n()*.2;return c}var gh,qo,up,M_,dw,hp=Hn(()=>{Da();gh=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)};qo=[[0,0],[0,.36],[.02,.385],[.045,.39],[.07,.375],[.09,.345],[.11,.33],[.13,.345],[.15,.345],[.17,.32],[.2,.28]],up={p(){return[Ni([...qo,[.25,.22],[.32,.165],[.4,.125],[.46,.115],[.475,.17],[.495,.205],[.515,.2],[.53,.15],[.545,.1],[.56,.09]]),ml(0,.685,0,.148,.148,.148)]},r(){return[Ni([...qo,[.24,.27],[.32,.245],[.5,.228],[.66,.225],[.72,.24],[.76,.28],[.79,.305],[.81,.31]],{sub:12}),uw(.81,1,.235,.31,.91,5,.32),cw(.9,0,.235,1)]},b(){let r=new Q(.75,.66,0).normalize(),e=(t,n)=>Math.abs((t-.02)*r.x+(n-1.02)*r.y)<.016&&t>-.03&&n>.86;return[Ni([...qo,[.25,.23],[.33,.18],[.45,.14],[.58,.115],[.66,.105],[.675,.17],[.7,.195],[.72,.19],[.74,.14],[.76,.1]],{sub:12}),Ni([[.76,.1],[.8,.14],[.87,.172],[.95,.176],[1.03,.15],[1.1,.105],[1.15,.06],[1.175,.02],[1.18,0]],{sub:14,reject:e}),Ni([[1.17,0],[1.18,.022],[1.19,.018],[1.2,0]],{sub:4}),ml(0,1.235,0,.038,.038,.038)]},q(r=!1){let e=[Ni([...qo,[.22,.265],[.28,.226],[.36,.19],[.48,.158],[.62,.136],[.76,.123],[.84,.122],[.858,.165],[.875,.205],[.895,.216],[.915,.205],[.93,.158],[.945,.198],[.96,.206],[.977,.19],[.995,.134]],{sub:r?16:10}),Ni([[.995,.134],[1.06,.152],[1.13,.192],[1.2,.232],[1.25,.258],[1.275,.268],[1.285,.256],[1.29,.238]],{sub:r?14:8}),Ni([[1.27,.222],[1.31,.185],[1.345,.125],[1.37,.065],[1.378,.03],[1.39,.032],[1.4,0]],{sub:r?10:6}),ml(0,1.452,0,.056,.056,.056)],t=9;for(let n=0;n<t;n++){let i=n/t*Math.PI*2+.17;e.push(ml(Math.cos(i)*.262,1.318,Math.sin(i)*.262,.03,.058,.03)),e.push(ml(Math.cos(i)*.272,1.39,Math.sin(i)*.272,.024,.024,.024))}if(r){let n=(s,o,a)=>({kind:"ring",y:s,r:o,area:()=>a,sample(l){let c=l()*Math.PI*2;return[Math.cos(c)*o,s,Math.sin(c)*o,Math.cos(c),0,Math.sin(c)]}});e.push(n(.858,.166,.01),n(.93,.16,.01),n(1.276,.27,.016),n(.22,.266,.014),n(.045,.392,.014),n(.995,.136,.01));let i=18;e.push({kind:"flutes",flutes:i,y0:1.005,y1:1.265,r0:.139,r1:.267,area:()=>.05,sample(s){let o=Math.floor(s()*i),a=o/i*Math.PI*2,l=s(),c=1.005+l*.26,u=.136+l*.128+.003;return[Math.cos(a)*u,c,Math.sin(a)*u,Math.cos(a),.4,Math.sin(a)]}})}return e},k(){return[Ni([...qo,[.26,.24],[.38,.185],[.58,.148],[.8,.128],[.9,.13],[.93,.2],[.96,.218],[.985,.212],[1.005,.155],[1.03,.14],[1.12,.18],[1.2,.225],[1.26,.25],[1.285,.252]],{sub:12}),Ni([[1.285,.252],[1.3,.215],[1.335,.17],[1.365,.105],[1.38,.05],[1.385,0]],{sub:8}),Ni([[1.38,0],[1.385,.04],[1.41,.034],[1.42,0]],{sub:4}),y_(0,1.55,0,.052,.26,.052),y_(0,1.585,0,.19,.052,.052)]},n(r=!1){let t=b_([[.27,.22],[.255,.33],[.2,.45],[.17,.55],[.2,.625],[.3,.665],[.44,.69],[.555,.722],[.6,.77],[.607,.83],[.578,.882],[.5,.918],[.4,.962],[.3,1.022],[.22,1.09],[.17,1.17],[.14,1.295],[.08,1.225],[.02,1.205],[-.03,1.285],[-.085,1.2],[-.16,1.1],[-.24,.96],[-.29,.8],[-.31,.62],[-.305,.45],[-.29,.31],[-.29,.22]],r?7:5,!0),n=(u,d)=>{let h=gh(.14,.6,u)*gh(.6,.8,d),f=gh(1.17,1.3,d);return .172-.08*h-.1*f+.01*gh(.9,.3,d)},i=[.29,.99],s=[.545,.865],a=hw(t,n,{bevel:.105,reject:(u,d)=>Math.hypot(u-i[0],d-i[1])<.024||Math.hypot(u-s[0],d-s[1])<.014||u>.42&&u<.61&&Math.abs(d-(.765+(u-.42)*.13))<.006}),l=(u,d,h)=>f=>[(1-f)*(1-f)*u[0]+2*(1-f)*f*d[0]+f*f*h[0],(1-f)*(1-f)*u[1]+2*(1-f)*f*d[1]+f*f*h[1]],c=[Ni([...qo,[.22,.27],[.24,.255]],{sub:10}),a,S_(i[0],i[1],.03,a,.012),S_(s[0],s[1],.019,a,.006),_h(l([.21,.64],[.27,.84],[.43,.9]),a,.014),_h(l([.2,1.07],[.27,1.03],[.36,1.035]),a,.008),_h(l([.21,.66],[.13,.75],[.07,.9]),a,.008)];for(let u=0;u<13;u++){let d=u/12,h=1.17-d*.78,f=-.1-.2*Math.sin(Math.PI*Math.min(1,d*1.3))-.02;c.push(_h(l([f,h],[f+.05,h-.02],[f+.1,h-.07]),a,.006))}return c}},M_={p:3300,r:4800,n:7600,b:4800,q:6200,k:6200,Q:4e4};dw=Math.PI*(3-Math.sqrt(5))});function A_(r=1,e=64){let t=xh(e),n=[],i=[],s=[],o=[],a=(h,f,p,g,m,_)=>{n.push(h,f,p),i.push(g),s.push(m),o.push(_)},l=Math.round(170*Math.sqrt(r));for(let h=0;h<l;h++)for(let f=0;f<l;f++){let p=-4+(h+t())/l*8,g=-4+(f+t())/l*8,m=Math.floor(p+4),_=Math.floor(4-g),v=(m+_)%2===0;!v&&t()<.78||a(p,0,g,0,v?.42:.16,.8+t()*.5)}let c=Math.round(5200*r);for(let h=0;h<c;h++){let f=Math.floor(t()*4),p=t()<.65?4:4.16,g=-p+t()*2*p,[m,_]=f===0?[g,p]:f===1?[g,-p]:f===2?[p,g]:[-p,g];a(m,0,_,0,p===4?.8:.42,.9)}for(let h=0;h<8;h++){let f=h-3.5;for(let p=0;p<40*r+10;p++){let g=4.24+t()*.14;a(f,0,g,0,.42,.7),a(f,0,-g,0,.42,.7),a(g,0,f,0,.42,.7),a(-g,0,f,0,.42,.7)}}let u=Math.round(42e3*r);for(let h=0;h<u;h++){let f=4.4+Math.pow(t(),1.6)*34,p=t()*Math.PI*2,g=Math.cos(p)*f,m=Math.sin(p)*f*.85;if(Math.abs(g)<4.35&&Math.abs(m)<4.35)continue;let _=.26*Math.exp(-(f-4.4)/13);a(g,(t()-.5)*.01,m,t()<.08?1:0,_,.6+t()*.6)}for(let h=-22;h<=22;h+=2)for(let f=-22;f<=22;f+=2){if(Math.abs(h)<=5&&Math.abs(f)<=5)continue;let p=Math.hypot(h,f);p>23||t()<.35||a(h,0,f,3,.4*Math.exp(-(p-5)/8),1.1)}let d=new rn;return d.setAttribute("position",new Wt(n,3)),d.setAttribute("aKind",new Wt(i,1)),d.setAttribute("aAlpha",new Wt(s,1)),d.setAttribute("aSize",new Wt(o,1)),d.computeBoundingSphere(),d}function C_(r=30){let e=[],t=[],n=[],i=[],s=(a,l)=>{if(Math.abs(a)<=4.001&&Math.abs(l)<=4.001)return .26;let u=Math.max(Math.abs(a),Math.abs(l))-4;return .17*Math.exp(-u/18)};for(let a=-r;a<=r;a++)for(let l=-r;l<r;l++){let c=Math.abs(a)<=4&&l>=-4&&l<4,u=c;e.push(a,.002,l,a,.002,l+1);let d=Math.abs(a)===4&&c?2.2:1;t.push(s(a,l)*d,s(a,l+1)*d),n.push(u?1:0,u?1:0),i.push(1,1);let h=Math.abs(a)<=4&&l>=-4&&l<4;e.push(l,.002,a,l+1,.002,a);let f=Math.abs(a)===4&&h?2.2:1;t.push(s(l,a)*f,s(l+1,a)*f),n.push(h?1:0,h?1:0),i.push(0,0)}let o=new rn;return o.setAttribute("position",new Wt(e,3)),o.setAttribute("aAlpha",new Wt(t,1)),o.setAttribute("aSolid",new Wt(n,1)),o.setAttribute("aDir",new Wt(i,1)),o}function R_(r){let n=document.createElement("canvas");n.width=128,n.height=80;let i=n.getContext("2d"),s=new ma(n);s.minFilter=_n,s.magFilter=_n,s.generateMipmaps=!1;let o=[],a="",l="filter"in i;return{texture:s,collect(){o=r?Array.from(document.querySelectorAll(r)):[],a=""},update(){let c=window.innerWidth,u=window.innerHeight,d=[];for(let p of o){let g=p.getBoundingClientRect();g.bottom<-40||g.top>u+40||g.width===0||d.push(g)}let h=d.map(p=>`${p.left|0},${p.top|0},${p.width|0},${p.height|0}`).join("|")+c+"x"+u;if(h===a)return!1;a=h,i.clearRect(0,0,128,80),i.fillStyle="#fff",l&&(i.filter="blur(2.5px)");let f=10;for(let p of d)i.fillRect((p.left-f)/c*128,(p.top-f)/u*80,(p.width+f*2)/c*128,(p.height+f*2)/u*80);return l&&(i.filter="none"),s.needsUpdate=!0,!0}}}var P_=Hn(()=>{Da();hp()});var Vn,fs,fp,I_,L_,D_,N_,F_,O_,U_,B_,k_,z_,V_,G_,H_,W_,X_,q_,dp=Hn(()=>{Vn=`
  uniform float uFogNear;
  uniform float uFogFar;
  uniform sampler2D uMask;   // soft screen-space mask of text blocks
  uniform vec2 uRes;
  uniform float uMaskAmt;
  float depthFade(float d) { return 1.0 - smoothstep(uFogNear, uFogFar, d); }
`,fs=`
  float textClear() {
    vec2 uv = gl_FragCoord.xy / uRes;
    return 1.0 - uMaskAmt * texture2D(uMask, uv).r;
  }
`,fp=`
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
`,I_=`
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
`,L_=`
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
  ${fs}
  ${fp}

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
`,D_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,N_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${fs}
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = uStrength * (1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.45 * depthFade(vDepth)) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,F_=`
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
`,O_=`
  uniform vec3 uColor;
  varying float vAlpha;
  ${Vn}
  ${fs}
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = vAlpha * (1.0 - smoothstep(0.25, 0.5, d)) * textClear();
    if (a < 0.008) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,U_=`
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
`,B_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vRing;
  varying float vKind;
  ${Vn}
  ${fs}
  ${fp}

  void main() {
    float s = shape(vKind, gl_PointCoord - 0.5);
    if (s < 0.02) discard;
    float r = clamp(vRing * 1.3, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, r);
    float a = s * uOpacity * clamp(vAlpha + vRing * 0.85, 0.0, 1.0) * textClear();
    if (a < 0.006) discard;
    gl_FragColor = vec4(col, a);
  }
`,k_=`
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
`,z_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSolid;
  varying float vDir;
  varying vec2 vXZ;
  ${Vn}
  ${fs}
  void main() {
    // fine dotted rule (the board frame stays a solid hairline)
    float along = vDir > 0.5 ? vXZ.y : vXZ.x;
    float dots = step(fract(along * 16.0), 0.42);
    float a = vAlpha * uOpacity * mix(dots, 1.0, vSolid) * textClear();
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,V_=`
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,G_=`
  uniform vec3 uAccent;
  uniform float uStrength;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vDepth;
  ${Vn}
  ${fs}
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
`,H_=`
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  void main() {
    vXZ = position.xz;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,W_=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vXZ;
  varying float vDepth;
  ${Vn}
  ${fs}
  void main() {
    vec2 sq = floor(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float dark = 1.0 - mod(sq.x + sq.y, 2.0);
    vec2 f = fract(vec2(vXZ.x + 4.0, 4.0 - vXZ.y));
    float inset = step(0.035, f.x) * step(f.x, 0.965) * step(0.035, f.y) * step(f.y, 0.965);
    float a = (dark * 0.075 * inset + (1.0 - dark) * 0.012) * uOpacity * mix(0.5, 1.0, depthFade(vDepth)) * textClear();
    if (a < 0.002) discard;
    gl_FragColor = vec4(uColor, a);
  }
`,X_=`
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
`,q_=`
  uniform vec3 uColor;
  uniform float uStrength;
  varying float vAlpha;
  varying float vKind;
  ${Vn}
  ${fs}
  ${fp}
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
`});function Y_(r,e){let t={};for(let p in r)r[p]&&(t[r[p]]=p);let n=r[e];if(!n)return[];let i=e[1].toLowerCase(),s=e[0],[o,a]=Yo(n),l=[],c=(p,g)=>p>=0&&p<8&&g>=0&&g<8,u=(p,g)=>{let m=o+p,_=a+g;for(;c(m,_)&&(l.push(_l(m,_)),!t[_l(m,_)]);)m+=p,_+=g},d=(p,g)=>{c(o+p,a+g)&&l.push(_l(o+p,a+g))},h=[[1,0],[-1,0],[0,1],[0,-1]],f=[[1,1],[1,-1],[-1,1],[-1,-1]];if((i==="r"||i==="q")&&h.forEach(([p,g])=>u(p,g)),(i==="b"||i==="q")&&f.forEach(([p,g])=>u(p,g)),i==="n"&&[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([p,g])=>d(p,g)),i==="k"&&[...h,...f].forEach(([p,g])=>d(p,g)),i==="p"){let p=s==="w"?1:-1;d(1,p),d(-1,p)}return l}function Z_(r,e){let t=new rn,n=new Float32Array(gl*3),i=new Float32Array(gl),s=new Float32Array(gl),o=new Float32Array(gl);t.setAttribute("position",new St(n,3)),t.setAttribute("aKind",new St(i,1)),t.setAttribute("aT",new St(s,1)),t.setAttribute("aW",new St(o,1)),t.setDrawRange(0,0);let a={...r,uReveal:{value:0},uStrength:{value:0},uColor:{value:new qe},uSize:{value:2.9}},l=new _r(t,new sn({uniforms:a,vertexShader:X_,fragmentShader:q_,transparent:!0,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=4;let c=0,u="",d=(m,_,v,T,y=1)=>{c>=gl||(n[c*3]=m,n[c*3+1]=.014,n[c*3+2]=_,i[c]=v,s[c]=T,o[c]=y,c++)},h=(m,_,v,T=0,y=.8,M=0,E=1)=>{let[x,S]=Di(m),[P,C]=Di(_),F=Math.hypot(P-x,C-S),U=Math.max(2,Math.round(F/v));for(let q=0;q<=U;q++){let D=q/U;d(x+(P-x)*D,S+(C-S)*D,T,M+(E-M)*D,y)}},f=(m,_,v=1)=>{let[T,y]=Di(m);d(T,y,3,_,v)},p=(m,_,v=.55)=>{let[T,y]=Di(m),M=.44;for(let E=0;E<=14;E++){let x=-M+2*M*E/14;d(T+x,y-M,0,_,v),d(T+x,y+M,0,_,v),d(T-M,y+x,0,_,v),d(T+M,y+x,0,_,v)}};function g(m,_){c=0;let v=_.states[m.state];if(m.type==="control"){let T=v[m.piece],y=Yo(T),M={};for(let E of Y_(v,m.piece)){let x=Yo(E),S=Math.max(Math.abs(y[0]-x[0]),Math.abs(y[1]-x[1])),P=m.piece[1]==="N"?E:`${Math.sign(x[0]-y[0])},${Math.sign(x[1]-y[1])}`;(!M[P]||M[P].d<S)&&(M[P]={sq:E,d:S}),f(E,S/7,1),p(E,S/7+.05,.5)}for(let E in M)h(T,M[E].sq,.1,0,.75,0,M[E].d/7);a.uColor.value.set(m.piece[0]==="w"?e.blitz.mid:e.opponent.mid)}else if(m.type==="link"){let T=v[m.a],y=m.b.length===2?m.b:v[m.b];h(T,y,.06,0,1,0,1),m.also&&h(v[m.also],y,.06,0,1,0,1),p(y,1,.9),f(y,1,1),a.uColor.value.set(e.blitz.mid)}else if(m.type==="path"){let T=v[m.piece];h(T,m.to_,.07,0,.9,0,1);let[y,M]=Yo(T),[E,x]=Yo(m.to_),S=Math.max(Math.abs(E-y),Math.abs(x-M));for(let P=1;P<=S;P++){let C=_l(y+Math.sign(E-y)*P,M+Math.sign(x-M)*P);p(C,P/S,.45)}a.uColor.value.set(e.blitz.mid)}else if(m.type==="mate"){let T=v[m.queen],y=Object.keys(v).find(P=>P.startsWith("bK")&&v[P]),M=v[y],E=new Set(Y_(v,m.queen)),[x,S]=Yo(M);for(let P=-1;P<=1;P++)for(let C=-1;C<=1;C++){if(!P&&!C)continue;let F=x+P,U=S+C;if(F<0||F>7||U<0||U>7)continue;let q=_l(F,U);(E.has(q)||q===T)&&(h(T,q,.07,0,.8,0,.6),f(q,.6),p(q,.8,.6))}p(M,1,.9),v[m.support]&&h(v[m.support],T,.06,0,1,.2,1),a.uColor.value.set(e.queen.mid)}for(let T of["position","aKind","aT","aW"])t.getAttribute(T).needsUpdate=!0;t.setDrawRange(0,c)}return{points:l,update(m,_,v,T,y){let M=null,E=0,x=0;if(_>.02&&m>=v.plies.length){M=vw;let P=_;E=Math.min(1,P/.15)*(1-Math.min(1,Math.max(0,(P-.7)/.28))),x=Math.min(1,P/.35),M.state=v.plies.length}else for(let P of T)if(m>P.from&&m<P.to){let C=P.to-P.from,F=(m-P.from)/C;M=P,E=Math.min(1,F/.25)*Math.min(1,(1-F)/.3),x=Math.min(1,F/.45);break}y&&(x=1);let S=M?JSON.stringify(M):"";S!==u&&(u=S,M?g(M,v):t.setDrawRange(0,0)),a.uStrength.value=M?E:0,a.uReveal.value=x,l.visible=!!M&&E>.005}}}var $_,_l,Yo,K_,vw,gl,J_=Hn(()=>{Da();mh();dp();$_="abcdefgh",_l=(r,e)=>$_[r]+(e+1),Yo=r=>[$_.indexOf(r[0]),+r[1]-1];K_=[{from:14.9,to:16.8,state:15,type:"control",piece:"wQ-d1"},{from:20.9,to:22.9,state:21,type:"link",a:"wB-f1",b:"f7",also:"wQ-d1"},{from:25.5,to:27,state:26,type:"path",piece:"wR-a1",to_:"d8"},{from:32.9,to:34.8,state:33,type:"control",piece:"wB-f1"},{from:38.9,to:40.4,state:39,type:"path",piece:"wQ-d1",to_:"h8"}],vw={type:"mate",queen:"wQ-d1",support:"wB-f1"},gl=6e3});function Sw(r){let e={...Q_,...r};return{cx:e.cam[0],cy:e.cam[1],cz:e.cam[2],tx:e.target[0],ty:e.target[1],tz:e.target[2],fov:e.fov,sx:e.sx,sy:e.sy,follow:e.follow,dim:e.dim,focus:e.focus,antic:e.antic,dof:e.dof}}function Mw(r,e){let t={...Q_,...r.shot},n=1+.42*e,i=t.cam.map((l,c)=>t.target[c]+(l-t.target[c])*n);i[1]+=.9*e;let s={...t,cam:i,fov:t.fov+5*e,sx:t.sx*(1-e),sy:t.sy*(1-e)-.16*e,dim:t.dim*(1-.1*e)};if(!r.mobile)return s;let o=Math.min(1,e*2),a={...s};for(let[l,c]of Object.entries(r.mobile)){let u=s[l];a[l]=Array.isArray(c)?c.map((d,h)=>u[h]+(d-u[h])*o):u+(c-u)*o}return a}function bw(r,e,t){if(e==="end")return 1;if(!r)return null;let n=r.getBoundingClientRect(),s=n.top+window.scrollY+e*n.height-window.innerHeight*.5;return Math.min(1,Math.max(0,s/t))}function j_(r,e=.003,t=1){if(!r.length)return r;r[r.length-1].p=Math.min(r[r.length-1].p,t);for(let n=r.length-2;n>=0;n--)r[n].p=Math.min(r[n].p,r[n+1].p-e);for(let n=1;n<r.length;n++)r[n].p=Math.max(r[n].p,r[n-1].p+e);return r}function ex(r,e,t,n,i=null){let s=[];for(let o of r){let a=o.ply!=null?i?i(o.ply):null:bw(e(o.section),o.at,t);a!==null&&s.push({p:a,v:Sw(n>0?Mw(o,n):o.shot)})}return s.sort((o,a)=>o.p-a.p),s[0].p=0,j_(s,.004)}function tx(r,e,t,n=.05){let i=[{p:0,ply:0}],s=window.innerHeight,o=r.filter(a=>a.el).sort((a,l)=>a.from-l.from);for(let a of o){let l=a.el.getBoundingClientRect(),c=l.top+window.scrollY,u=a.window,d=Math.min(1,Math.max(0,(u?c-s*u[0]:c-s*.88)/e)),h=Math.min(1,Math.max(0,(u?c-s*u[1]:c+l.height*.5-s*.5)/e));i.push({p:d,ply:a.from},{p:Math.max(h,d+.002),ply:a.to})}return i[i.length-1].ply<t&&i.push({p:1-n,ply:t}),i.slice(1).forEach(a=>{a.p=Math.max(a.p,.001)}),j_(i,.002,1-n)}function pp(r,e){if(e<=r[0].p)return r[0].ply;for(let t=1;t<r.length;t++)if(e<=r[t].p){let n=r[t-1],i=r[t];return n.ply+(i.ply-n.ply)*((e-n.p)/(i.p-n.p))}return r[r.length-1].ply}function nx(r,e,t){let n=r.length;if(e<=r[0].p)return Object.assign(t,r[0].v),t;if(e>=r[n-1].p)return Object.assign(t,r[n-1].v),t;let i=0;for(;i<n-2&&e>r[i+1].p;)i++;let s=r[i],o=r[i+1],a=o.p-s.p,l=(e-s.p)/a,c=l*l,u=c*l,d=2*u-3*c+1,h=u-2*c+l,f=-2*u+3*c,p=u-c;for(let g of yw){let m=v=>{if(v<=0||v>=n-1)return 0;let T=r[v-1],y=r[v+1],M=r[v],E=M.p-T.p,x=y.p-M.p,S=(M.v[g]-T.v[g])/E,P=(y.v[g]-M.v[g])/x;if(S*P<=0)return 0;let C=2*x+E,F=x+2*E;return(C+F)/(C/S+F/P)},_=d*s.v[g]+h*a*m(i)+f*o.v[g]+p*a*m(i+1);t[g]=_}return t}function ix(r,e,t){let n=r[0];for(let i of r)Math.abs(i.p-e)<Math.abs(n.p-e)&&(n=i);return Object.assign(t,n.v)}function mp(r,e){for(let t=1;t<r.length;t++){let n=r[t-1],i=r[t];if(e<=i.ply&&i.ply>n.ply)return n.p+(i.p-n.p)*Math.max(0,(e-n.ply)/(i.ply-n.ply))}return r[r.length-1].p}var yw,vh,Q_,gp=Hn(()=>{yw=["cx","cy","cz","tx","ty","tz","fov","sx","sy","follow","dim","focus","antic","dof"],vh=[{section:"hero",at:0,shot:{cam:[1.1,1.16,7.3],target:[-.5,.76,3.5],fov:27,sx:.21,sy:0,focus:1,dof:.3},mobile:{cam:[2,1.62,9.7],target:[-.5,.8,3.5],fov:30,sx:0,sy:.21}},{section:"hero",at:.85,shot:{cam:[-1.7,1.8,7.7],target:[-.2,.5,2.2],fov:31,sx:.2,focus:.15,dof:.22}},{section:"services",at:.25,shot:{cam:[-3.7,2.7,6.5],target:[.1,.35,.6],fov:33,sx:.2,follow:.35,dof:.18}},{section:"services",at:.9,shot:{cam:[2.4,3.6,7.6],target:[.8,.3,1.4],fov:33,sx:.24,follow:.3,dof:.18}},{section:"workflow",at:.14,shot:{cam:[8.8,7.2,1],target:[0,.2,.4],fov:33,sx:-.25,follow:.3,dof:.12}},{ply:15,shot:{cam:[4.9,2.2,2.1],target:[-.6,.6,.3],fov:31,sx:-.27,follow:.4,dof:.22}},{section:"portfolio",at:.04,shot:{cam:[2.2,5.8,8.2],target:[-.3,.2,0],fov:34,sx:.22,follow:.35,dim:.9,dof:.12}},{section:"portfolio",at:.45,shot:{cam:[.8,9.2,7.2],target:[.2,0,-.6],fov:36,sx:0,follow:.3,dim:.62,dof:.08}},{section:"portfolio",at:.88,shot:{cam:[3.8,8.2,5.2],target:[.9,0,-1.6],fov:36,sx:0,follow:.35,dim:.62,dof:.08}},{ply:22.6,shot:{cam:[4.6,3.8,3.4],target:[1.7,.45,-2.2],fov:33,sx:.13,sy:.12,follow:.4,dof:.18}},{section:"contact",at:.35,shot:{cam:[4,2.8,4.4],target:[.4,.35,-1.8],fov:33,sx:.2,follow:.4,dof:.18}},{section:"contact",at:.8,shot:{cam:[3.3,2.2,1.9],target:[1.3,.6,-2.9],fov:31,sx:.22,antic:1,follow:.25,dof:.22}},{ply:36.5,shot:{cam:[4.8,2.6,-.2],target:[2,.5,-3],fov:32,sx:.18,follow:.45,dof:.18},mobile:{sy:.18}},{ply:39.4,shot:{cam:[6,1.7,-1.6],target:[1.8,.6,-3.4],fov:30,sx:.22,follow:.35,dof:.2},mobile:{sy:.18}},{ply:40.97,shot:{cam:[5.2,1.75,-.7],target:[2.95,.65,-3.45],fov:30,sx:.25,follow:.2,dof:.12},mobile:{sy:.18}},{section:"footer",at:"end",shot:{cam:[5.4,3.5,1.9],target:[2.9,.5,-3.3],fov:31,sx:.2,sy:-.04,dof:.06},mobile:{sy:.2}}],Q_={fov:34,sx:0,sy:0,follow:0,dim:1,focus:0,antic:0,dof:.18}});var sx={};hx(sx,{createBlitzChess:()=>Ew});function Tw(r){if(r!=="auto")return r;let e=window.matchMedia("(pointer: coarse)").matches,t=Math.min(screen.width,screen.height)<700,n=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||8;return e||t?"low":n<=4||i<=4?"medium":"high"}function Ew(r={}){let e={..._p,...r,sections:{..._p.sections,...r.sections},colors:{..._p.colors,...r.colors}},t=window.matchMedia("(prefers-reduced-motion: reduce)"),n=t.matches,i=Tw(e.quality),s=ww[i],o=i==="low",a=v_(e.moves),l=a.plies.length,c=a.plies[l-1],u=new gu({antialias:!1,alpha:!1,powerPreference:"high-performance"}),d=new qe(e.colors.background);u.setClearColor(d,1);let h=Math.min(window.devicePixelRatio||1,e.maxPixelRatio,s.dpr),f=h;u.setPixelRatio(f);let p=u.domElement;p.setAttribute("aria-hidden","true"),p.setAttribute("role","presentation"),p.className="blitz-chess-canvas",Object.assign(p.style,{position:"fixed",inset:"0",width:"100%",height:"100%",display:"block",zIndex:String(e.zIndex),pointerEvents:"none",userSelect:"none",opacity:"0",transition:"opacity 0.9s cubic-bezier(.2,.7,.2,1)"}),(e.container||document.body).prepend(p);let g=new ua,m=new Wn(30,1,.08,120),_=R_(e.clearText),v={uFogNear:{value:10},uFogFar:{value:30},uMask:{value:_.texture},uRes:{value:new _t(1,1)},uMaskAmt:{value:e.textClearAmount},uTime:{value:0},uIdle:{value:n||!e.idle?0:1},uForm:{value:1},uPixelRatio:{value:f},uFocusDist:{value:5},uDof:{value:.2},uAccent:{value:new qe(e.colors.accent)}},T={...v,uSize:{value:o?2:1.75},uRipple:{value:0},uOrigin:{value:new _t(...Di(c.movers[0].to))},uColor:{value:new qe(e.colors.field)},uOpacity:{value:1}},y=new _r(A_(s.field),new sn({uniforms:T,vertexShader:U_,fragmentShader:B_,transparent:!0,depthWrite:!1}));y.frustumCulled=!1,g.add(y);let M={...v,uFogNear:{value:10},uFogFar:{value:80},uColor:{value:new qe(e.colors.field)},uOpacity:{value:1}},E=new da(C_(56),new sn({uniforms:M,vertexShader:k_,fragmentShader:z_,transparent:!0,depthWrite:!1}));E.frustumCulled=!1,g.add(E);let x={...v,uColor:{value:new qe(e.colors.field)},uOpacity:{value:1}},S=new ni(new Wr(8,8),new sn({uniforms:x,vertexShader:H_,fragmentShader:W_,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.001,g.add(S);let P=new Wr(1,1),C=[0,1,2,3].map(()=>{let z=new ni(P,new sn({uniforms:{...v,uStrength:{value:0},uOpacity:{value:1}},vertexShader:V_,fragmentShader:G_,transparent:!0,depthWrite:!1}));return z.rotation.x=-Math.PI/2,z.position.y=.006,z.visible=!1,z.renderOrder=1,g.add(z),z}),F=(z,L,Z)=>{let K=C[z];if(!L||Z<.01){K.visible=!1;return}let[he,O]=Di(L);K.position.x=he,K.position.z=O,K.material.uniforms.uStrength.value=Z,K.visible=!0},U=o?260:560,q=new rn,D=new Float32Array(U),Y=new Float32Array(U*3);for(let z=0;z<U;z++)D[z]=z/(U-1),Y.set([Math.random()-.5,Math.random()-.5,Math.random()-.5],z*3);q.setAttribute("position",new St(new Float32Array(U*3),3)),q.setAttribute("aT",new St(D,1)),q.setAttribute("aJ",new St(Y,3));let $={...v,uFrom:{value:new Q},uTo:{value:new Q},uArc:{value:0},uProgress:{value:0},uStrength:{value:0},uSize:{value:2.2},uColor:{value:new qe}},G=new _r(q,new sn({uniforms:$,vertexShader:F_,fragmentShader:O_,transparent:!0,depthWrite:!1}));G.frustumCulled=!1,G.renderOrder=3,g.add(G);let le=Z_(v,e.colors);g.add(le.points);let j=w_(s.density),I=new Q(-.62,.66,.42).normalize(),re={},Ae={},Be=new qe("#231e1b");for(let z of a.pieces){let L=z.color==="w",Z=z.id===e.heroPiece,K=!!e.focusPiece&&z.id===e.focusPiece&&!Z,he=Z||K?e.colors.queen:L?e.colors.blitz:e.colors.opponent,O=new sn({uniforms:{...v,uSize:{value:(Z?2.45:2.3)*(o?1.15:1)},uLight:{value:I},uDissolve:{value:0},uEmph:{value:0},uOpacity:{value:1},uDark:{value:new qe(he.dark)},uMid:{value:new qe(he.mid)},uLightCol:{value:new qe(he.light)}},vertexShader:I_,fragmentShader:L_,transparent:!0,depthWrite:!1}),xe=Z?j.Q:K?E_(z.type,Math.round(26e3*s.density)):j[z.type];K&&(O.uniforms.uSize.value=1.9*(o?1.15:1));let Re=new _r(xe,O);Re.userData={...z,hero:Z,baseQ:new di,palette:he},z.type==="n"&&Re.userData.baseQ.setFromAxisAngle(In.DEFAULT_UP,L?Math.PI/2:-Math.PI/2),Re.quaternion.copy(Re.userData.baseQ),Re.renderOrder=2,g.add(Re),re[z.id]=Re;let Ie=new ni(P,new sn({uniforms:{...v,uColor:{value:Be},uStrength:{value:.2}},vertexShader:D_,fragmentShader:N_,transparent:!0,depthWrite:!1}));Ie.rotation.x=-Math.PI/2,Ie.position.y=.004,Ie.scale.setScalar(z.type==="p"?.72:.86),Ie.renderOrder=1,g.add(Ie),Ae[z.id]=Ie}let ne=re[e.heroPiece],fe=!0,we=0,Ee=[],ve=0,De=-1,ft=[],Ce=[],Ge=0,Ne=z=>{let L=e.sections[z];return typeof L=="string"?document.querySelector(L):L||null};function ke(){return e.sync?e.sync.map(z=>({el:z.el||document.querySelector(z.selector),from:z.from,to:z.to,window:z.window||null})):Array.from(document.querySelectorAll("[data-chess-plies]")).map(z=>{let[L,Z]=z.dataset.chessPlies.split("-").map(Number),K=z.dataset.chessWindow?z.dataset.chessWindow.split(",").map(Number):null;return{el:z,from:L,to:Z,window:K}})}function ct(){let z=Math.max(1,it.maxScroll(window)),L=window.innerWidth/window.innerHeight;Ge=qi((1-L)/.38),Ce=e.mode==="still"?[{p:0,ply:e.stillPly??l},{p:1,ply:e.stillPly??l}]:tx(ke(),z,l),ft=ex(e.camera,Ne,z,Ge,Z=>mp(Ce,Z)),_.collect(),v.uMaskAmt.value=e.textClearAmount*(1-.25*Ge),fe=!0}let tt={p:0},ee=ku.timeline({scrollTrigger:{trigger:document.documentElement,start:0,end:"max",scrub:n?!0:e.scrub,onRefresh:ct,onUpdate:()=>{fe=!0}}});ee.fromTo(tt,{p:0},{p:1,ease:"none",duration:1});let je=ee.scrollTrigger;ee.progress(je.progress);let bt=e.intro&&!n&&je.progress<.02?-1:null,mt=new Q,et=new Q,Tt=new Q,Ct=new Q,V=new di,ht=(z,L)=>{let[Z,K]=Di(z);return L.set(Z,0,K)};function ut(z,L){z=Math.min(l,Math.max(0,z)),n&&(z=Math.round(z));let Z=Math.min(l,Math.floor(z)),K=Z>=l?0:z-Z,he=a.states[Z],O=a.plies[Z],xe=a.plies[Z-1],Re=qi((K-.08)/.84),Ie=$o(Re),Pt=rx(Ie);for(let Xe in re){let Qe=re[Xe],Ke=Qe.material.uniforms,Me=he[Xe];if(!Me){Qe.visible=!1,Ae[Xe].visible=!1;continue}Qe.visible=!0,ht(Me,Qe.position),Qe.quaternion.copy(Qe.userData.baseQ),Ke.uDissolve.value=0,Ke.uEmph.value=xe?.check&&xe.movers[0].id===Xe?.6*(1-Ie):0}if($.uStrength.value=0,Z>=l){let Xe=re[c.movers[0].id];Xe.material.uniforms.uEmph.value=1,F(0,null,0),F(1,c.movers[0].to,.9),F(2,null,0),Tt.copy(Xe.position)}else{if(O.movers.forEach((Ke,Me)=>{let wt=re[Ke.id],vt=Me===0?Pt:rx($o((Re-.3)/.7)),Lt=Me===0?Ie:$o((Re-.3)/.7);ht(Ke.from,mt),ht(Ke.to,et);let en=wt.userData.type==="n",Ft=Math.sin(Math.PI*Lt)*(en?.62:Me===1?.32:.04);if(wt.position.lerpVectors(mt,et,vt),wt.position.y=Ft,Ct.set(et.z-mt.z,0,-(et.x-mt.x)),Ct.lengthSq()>0&&(Ct.normalize(),V.setFromAxisAngle(Ct,Math.sin(Math.PI*Lt)*(en?.16:.05)*(1-2*Lt)),wt.quaternion.copy(V).multiply(wt.userData.baseQ)),Me===0){let Bt=wt.material.uniforms;Bt.uEmph.value=O.mate?Lt:O.check?Math.max(Math.sin(Math.PI*Lt),.6*Lt):Math.sin(Math.PI*Lt);let kt=wt.userData.hero?1:O.captured||O.check?.45:0;kt>0&&($.uFrom.value.copy(mt),$.uTo.value.copy(et),$.uArc.value=en?.62:.05,$.uProgress.value=qi(vt),$.uStrength.value=kt*Math.pow(Math.sin(Math.PI*Math.min(1,Lt*1.15)),.7)*(n?0:1),$.uColor.value.set(wt.userData.palette.mid))}}),O.captured){let Ke=re[O.captured];Ke.material.uniforms.uDissolve.value=n?0:$o((Ie-.42)/.58),n&&K>.5&&(Ke.visible=!1,Ae[O.captured].visible=!1)}let Xe=O.movers[0];F(0,Xe.from,.85*(1-Ie)*$o(K/.12)),F(1,Xe.to,.85*Ie),F(2,xe?xe.movers[0].to:null,xe?.85*(1-$o(K/.5)):0);let Qe=re[Xe.id].position;xe?Tt.copy(re[xe.movers[0].id].visible?re[xe.movers[0].id].position:Qe).lerp(Qe,Ie):Tt.copy(Qe)}L>.01&&Z<l-1?(F(3,c.movers[0].to,.7*L),ne.material.uniforms.uEmph.value=Math.max(ne.material.uniforms.uEmph.value,.45*L)):F(3,null,0);for(let Xe in re){let Qe=re[Xe],Ke=Ae[Xe];if(!Qe.visible){Ke.visible=!1;continue}Ke.visible=!0,Ke.position.x=Qe.position.x,Ke.position.z=Qe.position.z;let Me=qi(Qe.position.y/.6);Ke.material.uniforms.uStrength.value=.12*(1-.7*Me)*(1-Qe.material.uniforms.uDissolve.value)*Qe.material.uniforms.uOpacity.value}return Tt.y=.6,Z}let Ve={},de={x:0,y:0,sx:0,sy:0},rt=new Q,Le=new Q,ze=new Q,R=new Q(0,1,0),b=1,X=1;function pe(z){if(rt.set(z.tx,z.ty,z.tz).lerp(Tt,qi(z.follow)*.6),Le.set(z.cx,z.cy,z.cz),!n){let xe=Le.distanceTo(rt);ze.subVectors(rt,Le).cross(R).normalize(),Le.addScaledVector(ze,de.sx*.04*xe).addScaledVector(R,-de.sy*.025*xe)}m.position.copy(Le),m.lookAt(rt),m.fov=z.fov,m.aspect=b/X;let L=b/X,Z=Math.abs(z.sx)>.1?z.sx+Math.sign(z.sx)*.08*qi((1.65-L)/.45)*(1-Ge):z.sx;m.setViewOffset(b,X,-Z*b,-z.sy*X,b,X),m.updateProjectionMatrix();let K=Le.distanceTo(rt),he=qi(z.focus);v.uFocusDist.value=K,v.uDof.value=z.dof,v.uFogNear.value=K+4-2.4*he,v.uFogFar.value=K+30-16*he;let O=qi(z.dim);T.uOpacity.value=(.6+.4*O)*(1-.12*he),M.uOpacity.value=(.6+.4*O)*(1-.12*he),x.uOpacity.value=.6+.4*O,M.uFogNear.value=K+6,M.uFogFar.value=K+85;for(let xe of C)xe.material.uniforms.uOpacity.value=.5+.5*O;for(let xe in re){let Re=re[xe],Ie=xe===(e.focusPiece||e.heroPiece)?1:1-.45*he;Re.material.uniforms.uOpacity.value=(.68+.32*O)*Ie}}let ce=performance.now(),ge=null;e.debug&&(ge=document.createElement("div"),Object.assign(ge.style,{position:"fixed",right:"16px",bottom:"14px",font:"11px/1 ui-monospace,monospace",color:"#777",zIndex:9999,pointerEvents:"none"}),document.body.appendChild(ge));function be(z){if(!e.adaptiveResolution||(ve&&Ee.push(z-ve),ve=z,Ee.length<45))return;Ee.sort((K,he)=>K-he);let L=Ee[22];Ee=[];let Z=f;L>22&&f>.75?Z=Math.max(.75,f-.25):L<13&&f<h&&(Z=Math.min(h,f+.25)),Z!==f&&(f=Z,u.setPixelRatio(f),u.setSize(b,X,!1),v.uPixelRatio.value=f,v.uRes.value.set(b*f,X*f))}let J=null;function oe(z){we=requestAnimationFrame(oe),J!==null&&(z=J);let L=de.x-de.sx,Z=de.y-de.sy;if(Math.abs(L)+Math.abs(Z)>4e-4&&(de.sx+=L*.05,de.sy+=Z*.05,fe=!0),_.update()&&(fe=!0),bt!==null){bt<0&&(bt=z);let Re=qi((z-bt-250)/2600);v.uForm.value=tt.p>.03?1:Re,v.uForm.value>=1&&(v.uForm.value=1,bt=null),fe=!0}let K=v.uIdle.value>0;if(!fe&&!K){ve=0;return}fe=!1,v.uTime.value=(z-ce)/1e3;let he=tt.p;n?ix(ft,he,Ve):nx(ft,he,Ve);let O=pp(Ce,he),xe=Ce[Ce.length-1];if(T.uRipple.value=n?0:qi((he-xe.p)/Math.max(.001,1-xe.p-.01)),ut(O,Ve.antic),le.update(O,T.uRipple.value,a,e.mode==="still"?[]:e.insights,n),pe(Ve),u.render(g,m),ge&&he!==De){let Re=Math.round(O);ge.textContent=`${i} \xB7 p ${he.toFixed(3)} \xB7 ply ${O.toFixed(2)} \xB7 ${Re?a.plies[Re-1].san:"start"}`}De=he,be(z)}function _e(){b=window.innerWidth,X=window.innerHeight,u.setSize(b,X,!1),v.uRes.value.set(b*f,X*f),fe=!0}function N(z){n||!e.parallax||z.pointerType==="touch"||(de.x=z.clientX/b*2-1,de.y=z.clientY/X*2-1)}function se(z){n=z.matches,v.uIdle.value=n||!e.idle?0:1,n&&(de.x=de.y=de.sx=de.sy=0,v.uForm.value=1,bt=null),fe=!0}function ie(){document.hidden||(ve=0,fe=!0)}p.addEventListener("webglcontextlost",z=>{z.preventDefault(),cancelAnimationFrame(we),p.dispatchEvent(new CustomEvent("blitzchess:contextlost",{bubbles:!0}))});let ye=0,me=0,Se=new ResizeObserver(()=>{clearTimeout(ye),ye=setTimeout(()=>{let z=document.documentElement.scrollHeight;z!==me&&(me=z,it.refresh())},180)});return _e(),ct(),bt!==null&&(v.uForm.value=0),window.addEventListener("resize",_e,{passive:!0}),window.addEventListener("pointermove",N,{passive:!0}),document.addEventListener("visibilitychange",ie),t.addEventListener?.("change",se),me=document.documentElement.scrollHeight,Se.observe(document.body),we=requestAnimationFrame(oe),requestAnimationFrame(()=>requestAnimationFrame(()=>{p.style.opacity="1"})),{canvas:p,game:a,quality:i,timeline:ee,get progress(){return tt.p},get ply(){let z=pp(Ce,tt.p);return n?Math.round(z):z},boardSnapshot(){let z={};for(let L in re){let Z=re[L];if(!Z.visible||Z.material.uniforms.uDissolve.value>=1)continue;let K="abcdefgh"[Math.round(Z.position.x+3.5)],he=Math.round(3.5-Z.position.z)+1;z[K+he]=L}return z},get _insightPoints(){return le.points},get _camKeys(){return ft},get _camera(){return m},_qaTime(z){J=z,fe=!0},progressAtPly(z){return mp(Ce,z)},projectSquare(z,L=.5){let[Z,K]=Di(z),he=new Q(Z,L,K).project(m);return{x:(he.x*.5+.5)*b,y:(-he.y*.5+.5)*X,behind:he.z>1}},snapshotAt(z){ut(z,0);let L=this.boardSnapshot();return fe=!0,L},refresh(){it.refresh()},destroy(){cancelAnimationFrame(we),Se.disconnect(),window.removeEventListener("resize",_e),window.removeEventListener("pointermove",N),document.removeEventListener("visibilitychange",ie),t.removeEventListener?.("change",se),je.kill(),ee.kill(),g.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()}),_.texture.dispose(),u.dispose(),p.remove(),ge?.remove()}}}var qi,$o,rx,_p,ww,ox=Hn(()=>{Da();yg();f_();mh();hp();P_();J_();gp();dp();ku.registerPlugin(it);qi=r=>Math.min(1,Math.max(0,r)),$o=r=>(r=qi(r),r*r*(3-2*r)),rx=r=>{let n=1-r;return 3*n*n*r*-.05+3*n*r*r*1.07+r*r*r},_p={sections:{hero:"#hero",services:"#services",workflow:"#workflow",portfolio:"#portfolio",contact:"#contact",footer:"footer"},sync:null,colors:{background:"#f4f2ee",blitz:{dark:"#A83C13",mid:"#E65D24",light:"#F58A52"},queen:{dark:"#8E2F0A",mid:"#EC5A1B",light:"#FF9A5E"},opponent:{dark:"#16181C",mid:"#30343A",light:"#6C727A"},field:"#2b2a28",accent:"#E65D24"},camera:vh,insights:K_,heroPiece:"wQ-d1",focusPiece:null,clearText:"h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]",textClearAmount:.7,scrub:.35,intro:!0,mode:"game",stillPly:null,quality:"auto",zIndex:-1,maxPixelRatio:2,parallax:!0,idle:!0,adaptiveResolution:!0,debug:!1,container:null};ww={high:{density:1,dpr:2,field:1},medium:{density:.66,dpr:1.5,field:.75},low:{density:.42,dpr:1.75,field:.5}}});function Aw(){try{let r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}var Cw=()=>new Promise(r=>{let e=()=>window.requestIdleCallback?requestIdleCallback(r,{timeout:1200}):setTimeout(r,150);document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})});function xp({fallbackImage:r,colors:e={},zIndex:t=-1}={}){if(!r||document.querySelector(".blitz-chess-fallback"))return null;let n=document.createElement("div");return n.className="blitz-chess-fallback",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"fixed",inset:"0",zIndex:String(t),pointerEvents:"none",background:`${e.background||"#f4f2ee"} url("${r}") no-repeat right center / cover`}),document.body.prepend(n),n}async function ax(r={}){if(typeof window>"u")return null;let e=navigator.connection?.saveData&&!r.ignoreSaveData;if(r.forceFallback||!Aw()||e)return xp(r),null;await Cw();try{let{createBlitzChess:t}=await Promise.resolve().then(()=>(ox(),sx)),n=t(r);return n.canvas.addEventListener("blitzchess:contextlost",()=>{n.canvas.style.opacity="0",xp(r)}),n}catch(t){return console.warn("[blitz-chess] falling back to static image",t),xp(r),null}}gp();mh();var ds=window.BLITZ_PAGE||{variant:"home",assets:"assets/"},Ko=new URLSearchParams(location.search),Zo=window.matchMedia("(prefers-reduced-motion: reduce)").matches,cx=[{section:"hero",at:0,shot:{cam:[.7,1.35,.6],target:[2.85,.72,-3.45],fov:27,sx:.25,focus:.3,dof:.12},mobile:{cam:[-.4,2,2.9],target:[2.85,.8,-3.45],fov:32,sx:0,sy:.38}},{section:"hero",at:1,shot:{cam:[-.8,3.6,2.6],target:[2,.4,-2.8],fov:31,sx:.2,dof:.1}},{section:"footer",at:"end",shot:{cam:[-4.2,8.6,6.8],target:[.6,0,-1.2],fov:35,sx:0,dim:.6,dof:.06}}],Rw=vh.map((r,e,t)=>{let n={...r.shot};return r.section==="workflow"&&r.at<.5&&(n.cam=n.cam.map((i,s)=>n.target[s]+(i-n.target[s])*1.16)),r.ply===22.6&&(n.sx=.2),r.section==="contact"&&(n.sx=.28),r.ply===36.5&&(n.sx=.27),e===t.length-1&&(n.sy=.2),{...r,shot:n}});function Pw({square:r,height:e,dir:t=[.3,.2,.93]}){let[n,i]=Di(r),s=[n,e*.5,i],o=e*2.75+.95,a=Math.hypot(...t),l=s.map((u,d)=>u+t[d]/a*o),c=s.map((u,d)=>u+t[d]/a*o*1.9+(d===1?1.6:0));return[{section:"hero",at:0,shot:{cam:l,target:s,fov:27,sx:.25,focus:.9,dof:.1},mobile:{cam:l.map((u,d)=>u+t[d]/a*1.2),target:s,fov:32,sx:0,sy:.36}},{section:"hero",at:1,shot:{cam:c,target:[s[0],.3,s[2]],fov:31,sx:.2,focus:.2,dof:.1}},cx[2]]}var Iw=[{section:"hero",at:0,shot:{cam:[4.4,4.6,3.6],target:[2.4,.4,-2.9],fov:32,sx:0,dim:.55,dof:.06}},{section:"footer",at:"end",shot:{cam:[-4.2,9.2,7.2],target:[.6,0,-1.2],fov:35,sx:0,dim:.5,dof:.05}}],vp=ds.variant==="home";ax({mode:vp?"game":"still",camera:vp?Rw:ds.focus?Pw(ds.focus):ds.variant==="legal"?Iw:cx,stillPly:ds.focus?0:null,focusPiece:ds.focus?ds.focus.id:null,sections:vp?void 0:{hero:"[data-chess-hero]",footer:"footer"},fallbackImage:ds.assets+"fallback.webp",debug:Ko.has("debug"),adaptiveResolution:!Ko.has("noadapt"),...Ko.has("scrub")?{scrub:Ko.get("scrub")==="0"?!0:+Ko.get("scrub")}:{},forceFallback:Ko.has("nowebgl"),ignoreSaveData:!0}).then(r=>{window.__blitzChess=r,document.documentElement.dataset.chess=r?"live":"fallback"});var lx=document.querySelector("[data-rotator]");if(lx&&!Zo){let r=lx.querySelectorAll(".w"),e=0;setInterval(()=>{r[e].classList.remove("on"),e=(e+1)%r.length,r[e].classList.add("on")},2600)}var yp=document.querySelector("[data-cal-inline]");if(yp){let r=yp.querySelector(".cal-inline"),e=()=>yp.classList.add("cal-ready");new MutationObserver(()=>{let t=r.querySelector("iframe");t&&t.addEventListener("load",e,{once:!0})}).observe(r,{childList:!0,subtree:!0});try{(function(n,i,s){let o=(l,c)=>l.q.push(c),a=n.document;n.Cal=n.Cal||function(){let l=n.Cal,c=arguments;if(l.loaded||(l.ns={},l.q=l.q||[],a.head.appendChild(a.createElement("script")).src=i,l.loaded=!0),c[0]===s){let u=function(){o(u,arguments)},d=c[1];u.q=u.q||[],typeof d=="string"?(l.ns[d]=l.ns[d]||u,o(l.ns[d],c),o(l,["initNamespace",d])):o(l,c);return}o(l,c)}})(window,"https://app.cal.com/embed/embed.js","init");let t=window.Cal;t("init","30min",{origin:"https://app.cal.com"}),t.config=t.config||{},t.config.forwardQueryParams=!0,t.ns["30min"]("inline",{elementOrSelector:"#my-cal-inline-30min",config:{layout:"month_view",useSlotsViewOnSmallScreen:"true",theme:"light"},calLink:"blitz-creative/30min"}),t.ns["30min"]("ui",{hideEventTypeDetails:!1,layout:"month_view",theme:"light",styles:{branding:{brandColor:"#161616"}},cssVarsPerTheme:{light:{"cal-brand":"#161616","cal-brand-emphasis":"#E65D24","cal-brand-text":"#ffffff","cal-bg":"#faf9f6","cal-bg-emphasis":"#efece6","cal-bg-subtle":"#f4f2ee","cal-bg-muted":"#f4f2ee","cal-border":"rgba(22,22,22,0.12)","cal-border-subtle":"rgba(22,22,22,0.08)","cal-text":"#161616","cal-text-emphasis":"#161616","cal-text-subtle":"#66625c","cal-text-muted":"#8a857d"}}})}catch{}}var yh=document.querySelector("[data-nav]"),$s=document.querySelector("[data-drop]"),ci=document.querySelector("[data-page]");if(yh){let l=function(c,{focus:u=!0}={}){if(!(!$s||c===i)){if(i=c,clearTimeout(o),c){s=document.activeElement;let d=window.scrollY;ci&&(ci.style.transition="none",ci.style.transformOrigin=`50% ${d}px`,ci.style.clipPath=`inset(${d}px 0 0 0 round 0px)`,ci.offsetWidth,ci.style.transition="",ci.style.clipPath=`inset(${d}px 0 0 0 round 24px)`),$s.inert=!1,$s.scrollTop=0;let h=$s.querySelector(".drop-cards");h&&(h.scrollLeft=0),r.classList.add("drop-open"),u&&setTimeout(()=>{let f=$s.querySelector(".dcard");f&&f.focus({preventScroll:!0})},Zo?0:380)}else r.classList.remove("drop-open"),ci&&(ci.style.clipPath=`inset(${window.scrollY}px 0 0 0 round 0px)`),$s.inert=!0,o=setTimeout(()=>{ci&&!i&&(ci.style.clipPath="",ci.style.transformOrigin="")},a),u&&s&&document.contains(s)&&s.focus({preventScroll:!0});t.forEach(d=>d.setAttribute("aria-expanded",String(c)))}},r=document.documentElement,e=()=>yh.classList.toggle("scrolled",window.scrollY>24);e(),window.addEventListener("scroll",e,{passive:!0});let t=[...document.querySelectorAll("[data-drop-btn]")],n=document.querySelector("[data-drop-scrim]"),i=!1,s=null,o=0,a=Zo?20:820;t.forEach(c=>c.addEventListener("click",()=>l(!i))),n&&(n.addEventListener("click",()=>l(!1)),n.addEventListener("touchmove",c=>c.preventDefault(),{passive:!1}),yh.addEventListener("touchmove",c=>{i&&c.preventDefault()},{passive:!1})),document.addEventListener("keydown",c=>{if(i){if(c.key==="Escape"){c.preventDefault(),l(!1);return}if(c.key==="Tab"){let u=[...yh.querySelectorAll("a,button"),...$s.querySelectorAll("a,button")].filter(h=>h.offsetParent!==null),d=u.indexOf(document.activeElement);c.shiftKey&&d<=0?(c.preventDefault(),u[u.length-1].focus()):!c.shiftKey&&d===u.length-1&&(c.preventDefault(),u[0].focus())}}}),document.querySelectorAll("[data-drop] a, [data-drop-close]").forEach(c=>c.addEventListener("click",u=>{if(!i)return;let d=new URL(c.href,location.href);d.pathname.replace(/index\.html$/,"")===location.pathname.replace(/index\.html$/,"")&&d.hash&&(u.preventDefault(),l(!1,{focus:!1}),setTimeout(()=>{let f=document.querySelector(d.hash);f&&f.scrollIntoView({behavior:Zo?"auto":"smooth",block:"start"}),history.pushState(null,"",d.hash)},Zo?0:a-120))})),window.addEventListener("pageshow",c=>{c.persisted&&i&&l(!1,{focus:!1})}),window.addEventListener("resize",()=>{i&&ci&&(ci.style.transformOrigin=`50% ${window.scrollY}px`)})}(function(){let e=navigator.modelContext;if(!e||typeof e.registerTool!="function"&&typeof e.provideContext!="function")return;let t=null,n=()=>t||=fetch("/agent/site.json").then(a=>a.json()),i=a=>({content:[{type:"text",text:JSON.stringify(a,null,2)}],structuredContent:a}),s=a=>({content:[{type:"text",text:a}],isError:!0}),o=[{name:"list_services",description:"List every service Blitz Creative offers, with summary, starting price, timeline and page URL.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({services:a.services.map(({slug:l,name:c,summary:u,price:d,timeline:h,url:f})=>({slug:l,name:c,summary:u,price:d,timeline:h,url:f}))})}},{name:"get_service",description:"Full details for one service (what's included, process, pricing, FAQs). Use a slug from list_services.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Service slug, e.g. ai-solutions"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.services.find(u=>u.slug===a);return c?i(c):s("Unknown slug. Valid: "+l.services.map(u=>u.slug).join(", "))}},{name:"list_case_studies",description:"List Blitz Creative's case studies. Optional service keyword filter (e.g. 'logo', 'web').",inputSchema:{type:"object",properties:{service:{type:"string",description:"Optional service keyword"}}},annotations:{readOnlyHint:!0},async execute({service:a=""}={}){let l=await n(),c=a.toLowerCase();return i({caseStudies:l.caseStudies.filter(u=>!c||u.services.join(" ").toLowerCase().includes(c)).map(({slug:u,title:d,client:h,year:f,services:p,summary:g,url:m})=>({slug:u,title:d,client:h,year:f,services:p,summary:g,url:m}))})}},{name:"get_case_study",description:"Brief, approach, services and live link for one case study. Use a slug from list_case_studies.",inputSchema:{type:"object",properties:{slug:{type:"string",description:"Case study slug"}},required:["slug"]},annotations:{readOnlyHint:!0},async execute({slug:a}={}){let l=await n(),c=l.caseStudies.find(u=>u.slug===a);return c?i(c):s("Unknown slug. Valid: "+l.caseStudies.map(u=>u.slug).join(", "))}},{name:"get_contact",description:"Email, free 30-minute call booking link (MS Teams), response time and locations for Blitz Creative.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0},async execute(){let a=await n();return i({email:a.email,bookCall:a.booking,responseTime:a.responseTime,locations:a.locations,website:a.url})}},{name:"open_booking_calendar",description:"Scroll this page to the booking calendar so the visitor can pick a time for a free 30-minute call. Doesn't book anything by itself.",inputSchema:{type:"object",properties:{}},async execute(){let a=document.getElementById("book");return a?(a.scrollIntoView({behavior:Zo?"auto":"smooth",block:"start"}),i({shown:!0,bookCall:"https://cal.com/blitz-creative/30min"})):i({shown:!1,bookCall:"https://cal.com/blitz-creative/30min"})}}];try{typeof e.registerTool=="function"?o.forEach(a=>e.registerTool(a)):e.provideContext({tools:o})}catch{}})();})();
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
